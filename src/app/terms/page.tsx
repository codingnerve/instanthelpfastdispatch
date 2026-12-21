import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Terms", description: "What we do, what we don’t, and who you have a contract with." };

export default function Terms() {
  return (
    <LegalPage
      title="Terms"
      intro="What you can expect from us, and what’s between you and the person who does the work."
      sections={[
        {
          title: "What we do",
          body: [
            "InstantHelp FastDispatch is an independent referral and dispatch assistance service, run by [registered company name and number].",
            "We connect you with independent local providers. We are not a trade contractor, a Gas Safe firm or a manufacturer, and we don’t carry out the work.",
          ],
        },
        {
          title: "Your agreement with the provider",
          body: [
            "If you go ahead, your contract for the work is with the provider. They decide their prices, arrival times and guarantees, and they are responsible for their qualifications and insurance.",
            "Ask for the price before you agree, and for proof of registration where it’s needed, such as a Gas Safe ID card.",
          ],
        },
        {
          title: "What it costs to use us",
          body: ["[Explain whether customers pay anything for the referral, and how the service is funded.]"],
        },
        {
          title: "Availability",
          body: ["We can’t promise that a provider will be free in your area, or how quickly they can reach you."],
        },
        {
          title: "If something goes wrong",
          body: [
            `Speak to the provider first about the work itself. If your complaint is about us, contact ${EMAIL}.`,
            "Nothing in these terms limits rights you have by law. [Liability wording to be added by your legal adviser.]",
          ],
        },
      ]}
    />
  );
}
