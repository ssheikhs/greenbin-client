import type { Metadata } from "next"
import { LegalPage } from "@/components/site/legal-page"

export const metadata: Metadata = { title: "Privacy Policy" }

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 2026"
      sections={[
        { heading: "Information we collect", body: "We collect your name, email address, phone number and pickup addresses when you create an account or request a collection. If you log in with Google we receive your name, email and profile picture." },
        { heading: "How we use it", body: "Your information is used to schedule and complete pickups, contact you about your requests, process payments and send in-app notifications. Operators only see the details of requests assigned to them." },
        { heading: "Payments", body: "Card payments are processed by Stripe. GreenBin never sees or stores your full card number. We keep a record of the transaction ID, amount and status." },
        { heading: "Data sharing", body: "We do not sell your personal data. We share only what is needed with our operators and payment provider to deliver the service." },
        { heading: "Your choices", body: "You can update your profile at any time from your dashboard. To delete your account, contact us at support@greenbin.com." },
      ]}
    />
  )
}
