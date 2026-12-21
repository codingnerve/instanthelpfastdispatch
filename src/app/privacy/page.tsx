import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy", description: "What we collect, why, and who we share it with." };

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy"
      intro="We ask for as little as we can: enough to find you the right person and for them to reach you."
      sections={[
        {
          title: "Who is responsible for your information",
          body: [`[Registered company name, company number and address] runs InstantHelpFastDispatch.com. Contact us about privacy at ${EMAIL}.`],
        },
        {
          title: "What we collect",
          body: [
            "When you call, we ask for your phone number, your postcode or location, and what’s gone wrong. [State whether calls are recorded.]",
            "The callback form on this site isn’t switched on yet. Nothing you type into it is sent or stored.",
          ],
        },
        {
          title: "Why we use it",
          body: ["To find an available local provider, pass on your request, and deal with any questions afterwards. [Confirm the lawful basis for each use.]"],
        },
        {
          title: "Who we share it with",
          body: [
            "The independent provider who may take your job. They are responsible for how they use your details after that.",
            "[List any phone, hosting or analytics companies that handle information for you.]",
          ],
        },
        { title: "How long we keep it", body: ["[State how long call and request details are kept.]"] },
        {
          title: "Your rights",
          body: [
            "You can ask to see the information we hold about you, have it corrected or deleted, or object to how we use it.",
            "If you’re unhappy with how we’ve handled it, you can complain to the Information Commissioner’s Office at ico.org.uk.",
          ],
        },
      ]}
    />
  );
}
