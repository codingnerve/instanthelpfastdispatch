import type { Metadata } from "next";
import Image from "next/image";
import { CallButton } from "@/components/call-button";
import terrace from "@/photos/terrace.jpg";

export const metadata: Metadata = {
  title: "How it works",
  description: "What happens when you ring, who does the work, who you pay, and what we don’t do.",
};

const steps = [
  {
    title: "You ring and tell us what’s happened",
    text: "Have your postcode ready. If you’ve broken down, look for a road sign or a marker post. Tell us if anyone is hurt, trapped or in danger, because that may need 999 first.",
  },
  {
    title: "We look for someone near you",
    text: "We check which independent local specialists cover your area and are free to take the job, then put you in touch. If nobody’s available, we’ll tell you so you can try elsewhere.",
  },
  {
    title: "They tell you the price and when they can come",
    text: "The specialist explains their call-out fee or hourly rate before you agree. Ask what’s included, and whether there’s extra for nights, weekends or parts.",
  },
  {
    title: "You decide",
    text: "If you’re happy, they come out and do the work. If you’re not, say no. There’s no obligation.",
  },
];

const straightAnswers = [
  {
    title: "Who does the work?",
    text: "An independent local business. They don’t work for us, and they’re responsible for the job, their qualifications and any guarantee.",
  },
  {
    title: "Who do I pay?",
    text: "The person who does the work. Agree the price with them and ask for a receipt.",
  },
  {
    title: "What should I check at the door?",
    text: "Ask for their name, company and ID. For any gas work, ask to see their Gas Safe ID card and check both sides.",
  },
];

export default function HowItWorks() {
  return (
    <>
      <section className="wrap pt-10 md:pt-14">
        <h1 className="max-w-[16ch] text-[clamp(2.2rem,1.5rem+2.9vw,3.75rem)] leading-[1.06] text-navy">
          One call, then a local tradesperson
        </h1>
        <p className="mt-4 max-w-[60ch] text-lg">
          We don&rsquo;t fix pipes or tow cars ourselves. We find the person near you who does, at any time of day or
          night, so you don&rsquo;t have to ring round.
        </p>
      </section>

      <div className="relative mt-8 h-[clamp(13rem,26vw,22rem)] md:mt-10">
        <Image
          src={terrace}
          alt="A row of brick terraced houses with blue, yellow and red front doors"
          fill
          preload
          sizes="100vw"
          placeholder="blur"
          className="object-cover object-[50%_88%]"
        />
      </div>

      <section className="wrap py-12 md:py-16">
        <h2 className="text-3xl leading-tight text-navy md:text-4xl">What happens, step by step</h2>
        <ol className="mt-7 border-t-2 border-navy">
          {steps.map(({ title, text }, i) => (
            <li
              key={title}
              className="grid grid-cols-[3rem_1fr] gap-x-4 gap-y-2 border-b border-navy/35 py-5 lg:grid-cols-[4rem_1fr_1.3fr] lg:gap-x-8"
            >
              <span aria-hidden className="font-sign text-4xl leading-none text-orange-deep">
                {i + 1}
              </span>
              <h3 className="text-xl leading-tight">{title}</h3>
              <p className="max-w-[56ch] max-lg:col-start-2">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-navy py-12 text-white md:py-14">
        <div className="wrap">
          <h2 className="text-3xl leading-tight md:text-4xl">Worth knowing</h2>
          <dl className="mt-7 grid gap-8 md:grid-cols-3">
            {straightAnswers.map(({ title, text }) => (
              <div key={title}>
                <dt className="text-lg font-bold">{title}</dt>
                <dd className="mt-2 text-mist">{text}</dd>
              </div>
            ))}
          </dl>
          <CallButton size="large" label="Call us" className="mt-9 max-md:hidden!" />
        </div>
      </section>
    </>
  );
}
