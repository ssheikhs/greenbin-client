import type { Metadata } from "next"
import { LegalPage } from "@/components/site/legal-page"

export const metadata: Metadata = { title: "Terms and Conditions" }

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and Conditions"
      updated="December 2026"
      sections={[
        { heading: "Using GreenBin", body: "By creating an account you agree to provide accurate information and to use the platform only for legal waste collection requests within our active service areas." },
        { heading: "Requests and pricing", body: "The fee shown when you submit a request is an estimate. The final fee is calculated from the actual weight recorded by the operator multiplied by the price per kg saved in your request." },
        { heading: "Cancellations", body: "You may cancel a request while it is Requested, Approved or Scheduled. After collection has started, requests cannot be cancelled by the customer." },
        { heading: "Accepted waste", body: "Only waste in our active categories is collected. Hazardous, medical or chemical waste is not accepted unless a matching category is listed." },
        { heading: "Payments", body: "Final fees must be paid online after collection. Requests are marked paid only after the payment is verified with our payment provider." },
      ]}
    />
  )
}
