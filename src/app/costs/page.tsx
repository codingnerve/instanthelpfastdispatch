import type { Metadata } from "next";
import Image from "next/image";
import { CallButton } from "@/components/call-button";
import workshop from "@/photos/workshop.jpg";

export const metadata: Metadata = {
  title: "What it costs",
  description: "How emergency call-outs are priced, what to ask before you agree, and when to say no.",
};

const charges = [
  ["Call-out fee", "Covers travel, and sometimes the first part of the job. Ask whether it includes any labour."],
  ["Labour", "Charged by the hour or as a fixed price. For hourly rates, ask what the shortest charge is."],
  ["Parts", "Anything that’s fitted or replaced. Ask for the cost before it goes in."],
  ["Nights, weekends and bank holidays", "Usually dearer. If it’s safe to wait until morning, ask what you’d save."],
  ["VAT", "Ask if the price you’ve been given includes it."],
];

const questions = [
  "What’s the total, including the call-out and VAT?",
  "What do I pay if you can’t fix it today?",
  "Is the work guaranteed, and for how long?",
  "How can I pay, and will I get a written receipt?",
];

const sayNo = [
  "They won’t give a price, or a clear hourly rate, before starting.",
  "The price jumps once they’ve arrived and they can’t explain why.",
  "They push you to pay the full amount in cash up front.",
  "For gas work, they won’t show a Gas Safe ID card.",
];

const heading = "text-3xl leading-tight text-navy md:text-4xl";

function Lines({ items }: { items: string[] }) {
  return (
    <ul className="mt-5">
      {items.map((item) => (
        <li key={item} className="border-t border-navy/30 py-3 text-lg leading-snug">
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function Costs() {
  return (
    <>
      <section className="bg-navy text-white lg:grid lg:min-h-[26rem] lg:grid-cols-[1.15fr_1fr]">
        <div className="coachline flex flex-col justify-center px-9 py-10 lg:py-14 lg:pr-12 lg:pl-[max(3rem,calc((100vw-76rem)/2+2rem))]">
          <h1 className="dropshade text-[clamp(2.2rem,1.5rem+2.9vw,3.75rem)] leading-[1.08]">What it costs</h1>
          <p className="mt-4 max-w-[52ch] text-lg leading-normal">
            The person who does the work sets the price, not us. They should tell you what it is before they start. This
            page will help you ask the right questions.
          </p>
        </div>
        <div className="relative min-h-56 sm:min-h-72">
          <Image
            src={workshop}
            alt="Pliers and cutters lined up in a workshop rack"
            fill
            preload
            sizes="(min-width: 64rem) 47vw, 100vw"
            placeholder="blur"
            className="object-cover object-[60%_60%]"
          />
        </div>
      </section>

      <section className="wrap py-12 md:py-16">
        <h2 className={heading}>What you might be charged for</h2>
        <dl className="mt-6 border-b border-navy/30">
          {charges.map(([name, text]) => (
            <div key={name} className="grid gap-x-8 gap-y-1 border-t border-navy/30 py-4 md:grid-cols-[1fr_2fr]">
              <dt className="text-lg font-bold">{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-cloud py-12 md:py-16">
        <div className="wrap grid gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <h2 className={heading}>Ask before you agree</h2>
            <Lines items={questions} />
          </div>
          <div>
            <h2 className={heading}>When to say no</h2>
            <Lines items={sayNo} />
          </div>
        </div>
      </section>

      <section className="wrap grid gap-8 py-12 md:grid-cols-2 md:gap-14 md:py-16">
        <div>
          <h2 className="text-2xl text-navy">You may not need to pay at all</h2>
          <p className="mt-3 max-w-[58ch]">
            Check your home insurance for emergency cover, and your car insurance for glass or breakdown cover. If you
            rent, speak to your landlord or letting agent first. If a shared sewer is blocked, try your water company.
          </p>
        </div>
        <div>
          <h2 className="text-2xl text-navy">Ready to talk to someone?</h2>
          <p className="mt-3 max-w-[58ch]">
            Tell us what&rsquo;s happened and where. There&rsquo;s no obligation to go ahead.
          </p>
          <CallButton size="large" label="Call us" className="mt-5 max-md:hidden!" />
        </div>
      </section>
    </>
  );
}
