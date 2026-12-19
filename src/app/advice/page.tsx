import type { Metadata } from "next";
import Link from "next/link";
import { CallButton } from "@/components/call-button";
import { EmergencyNumbers } from "@/components/emergency-numbers";
import { serviceDetails } from "@/lib/service-details";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Emergency advice",
  description:
    "What to do in the first few minutes of a leak, lockout, boiler fault, breakdown and more, and how to avoid it next time.",
};

const list = "mt-2 grid list-disc gap-2 pl-5 marker:text-orange";

export default function Advice() {
  return (
    <>
      <section className="wrap py-10 md:py-14">
        <h1 className="max-w-[18ch] text-[clamp(2.2rem,1.5rem+2.9vw,3.75rem)] leading-[1.08] text-navy">
          What to do in the first few minutes
        </h1>
        <p className="mt-4 max-w-[60ch] text-lg">
          Most of this takes a minute or two, and it can save you a lot of damage. Only do what&rsquo;s safe.
        </p>
        <nav aria-label="On this page" className="mt-5">
          <ul className="flex flex-wrap gap-x-6 gap-y-1 font-semibold">
            {services.map((s) => (
              <li key={s.slug}>
                <a href={`#${s.slug}`} className="textlink inline-block py-1">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      <EmergencyNumbers />

      <div className="wrap py-4 md:py-8">
        {services.map((s) => (
          <section
            key={s.slug}
            id={s.slug}
            className="grid gap-x-12 gap-y-6 border-b border-navy/30 py-9 last:border-0 lg:grid-cols-[0.8fr_1.4fr_1.2fr]"
          >
            <div>
              <h2 className="text-2xl leading-tight text-navy md:text-3xl">{s.name}</h2>
              <Link href={`/services/${s.slug}`} className="textlink mt-2 inline-block py-1 font-bold">
                Get {s.who}
              </Link>
            </div>
            <div>
              <h3 className="text-lg">Right now</h3>
              <ul className={list}>
                {s.meanwhile.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
              {s.meanwhile.danger && (
                <p className="mt-4 rounded-[5px] border-2 border-danger bg-white p-4 font-bold">{s.meanwhile.danger}</p>
              )}
            </div>
            <div>
              <h3 className="text-lg">For next time</h3>
              <ul className={list}>
                {serviceDetails[s.slug].prevent.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      <section className="bg-navy py-12 text-white max-md:hidden">
        <div className="wrap flex flex-wrap items-center justify-between gap-6">
          <h2 className="text-3xl">Done that? Now ring us.</h2>
          <CallButton size="large" label="Call us" />
        </div>
      </section>
    </>
  );
}
