import { betterAuth } from "better-auth"
import { APIError, createAuthMiddleware } from "better-auth/api"
import { jwt } from "better-auth/plugins"
import { nextCookies } from "better-auth/next-js"
import { MongoClient } from "mongodb"
import { attachDatabasePool } from "@vercel/functions"
import { mongodbAdapter } from "@better-auth/mongo-adapter"
import { PASSWORD_HINT, PASSWORD_RULE, PHONE_RULE } from "@/lib/constants"

const client = new MongoClient(process.env.MONGODB_URI as string, {
  maxIdleTimeMS: 5000,
})
// lets Vercel close idle connections cleanly between requests
attachDatabasePool(client)

// If the first connection fails (slow cold start) the driver keeps a closed
// topology, so connect() is called again before each auth request.
let connecting: Promise<MongoClient> | null = null
client.on("topologyClosed", () => {
  connecting = null
})
export const ensureDb = () => {
  connecting ??= client.connect().catch((err) => {
    connecting = null
    throw err
  })
  return connecting
}

const db = client.db(process.env.DB_NAME || "greenbin")

const baseURL = (process.env.BETTER_AUTH_URL || "http://localhost:3000").replace(/\/$/, "")

// only the server (admin pages or setup scripts) can change these
const PROTECTED_FIELDS = ["role", "status"]

export const auth = betterAuth({
  appName: "GreenBin",
  baseURL,
  secret: process.env.BETTER_AUTH_SECRET,
  trustedOrigins: [baseURL],

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
    autoSignIn: true,
  },
  user: {
    additionalFields: {
      // public sign-up always creates customers; this can never come from the client
      role: { type: "string", required: false, defaultValue: "CUSTOMER", input: false },
      status: { type: "string", required: false, defaultValue: "ACTIVE", input: false },
      phone: { type: "string", required: false, defaultValue: "", input: true },
      address: { type: "string", required: false, defaultValue: "", input: false },
      city: { type: "string", required: false, defaultValue: "", input: false },
    },
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
      prompt: "select_account",
    },
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7,
    updateAge: 60 * 60 * 24,
  },
  database: mongodbAdapter(db, { client }),

  // validate the sign-up form on the server too
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/sign-up/email") return
      const body = (ctx.body ?? {}) as { name?: string; password?: string; phone?: string }
      if (!body.name || body.name.trim().length < 2) {
        throw new APIError("BAD_REQUEST", { message: "Full name must have at least 2 characters" })
      }
      if (!body.phone || !PHONE_RULE.test(body.phone)) {
        throw new APIError("BAD_REQUEST", { message: "Enter a valid phone number" })
      }
      if (!body.password || !PASSWORD_RULE.test(body.password)) {
        throw new APIError("BAD_REQUEST", { message: `Password needs ${PASSWORD_HINT.toLowerCase()}` })
      }
    }),
  },

  databaseHooks: {
    user: {
      create: {
        // email and Google sign-ups can only ever create active customers
        before: async (user) => ({
          data: { ...user, role: "CUSTOMER", status: "ACTIVE", address: "", city: "" },
        }),
      },
      update: {
        before: async (data) => {
          const clean = { ...data }
          for (const key of PROTECTED_FIELDS) delete clean[key]
          return { data: clean }
        },
      },
    },
    session: {
      create: {
        // deactivated accounts can't sign in
        before: async (session, ctx) => {
          const user = await ctx?.context.internalAdapter.findUserById(session.userId)
          if (user && (user as Record<string, unknown>).status === "INACTIVE") {
            throw new APIError("FORBIDDEN", {
              message: "Your account is deactivated. Please contact the GreenBin admin.",
            })
          }
        },
      },
    },
  },

  plugins: [
    // short-lived JWT that the Express API verifies with our public keys (/api/auth/jwks)
    jwt({
      jwt: {
        issuer: baseURL,
        audience: baseURL,
        expirationTime: "15m",
        definePayload: ({ user }) => ({ email: user.email, role: user.role }),
      },
    }),
    nextCookies(),
  ],
})

export type Session = typeof auth.$Infer.Session
