import { toNextJsHandler } from "better-auth/next-js"
import { auth, ensureDb } from "@/lib/auth"

const handler = toNextJsHandler(auth)

// make sure MongoDB is connected before Better Auth handles the request
export const GET = async (req: Request) => {
  await ensureDb()
  return handler.GET(req)
}

export const POST = async (req: Request) => {
  await ensureDb()
  return handler.POST(req)
}
