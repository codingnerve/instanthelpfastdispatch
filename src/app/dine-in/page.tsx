import type { Metadata } from "next";
import Image from "next/image";
import { DealList } from "@/components/deal-list";
import { Faqs } from "@/components/faqs";
import { hasSamples } from "@/lib/deals";
import restaurant from "@/photos/dine-in/restaurant.jpg";

export const metadata: Metadata = {
  title: "Dine-in deals",
  description: "Restaurant dine-in deals with the price in pounds, what’s included and how much you save.",
  // Sample deals shouldn't turn up in search results as if they were real offers.
  robots: hasSamples ? { index: false } : undefined,
};

const steps = [
  ["Pick a deal", "Check who it’s for, what’s included and the price."],
  ["Ring us", "Tell us the deal, the day you’d like and how many of you are coming."],
  ["Eat in", "The restaurant serves your meal. Agree how you’ll pay when you book."],
];

const faqs = [
  { q: "Is the price per person?", a: "No. It’s the total for the number of people shown on the deal." },
  { q: "Can I pay online?", a: "Not on this site. Ring us to book, and ask how you’ll pay before you agree." },
  {
    q: "What if someone has a food allergy?",
    a: "Say so when you ring, then tell the restaurant again before you order. They can tell you what’s in each dish.",
  },
  {
    q: "Are drinks and service included?",
    a: "Drinks are included only if the deal says so. Ask about any service charge when you book.",
  },
];

const heading = "text-3xl leading-tight text-navy md:text-4xl";

export default function DineIn() {
  return (
    <>
      <section className="bg-navy text-white lg:grid lg:min-h-[24rem] lg:grid-cols-[1.15fr_1fr]">
        <div className="coachline flex flex-col justify-center px-9 py-10 lg:py-14 lg:pr-12 lg:pl-[max(3rem,calc((100vw-76rem)/2+2rem))]">
          <h1 className="dropshade text-[clamp(2.2rem,1.5rem+2.9vw,3.75rem)] leading-[1.08]">Dine in for less</h1>
          <p className="mt-4 max-w-[48ch] text-lg leading-normal">
            Roasts, curries, pasta and afternoon tea. See what&rsquo;s included and the full price before you ring.
          </p>
        </div>
        <div className="relative min-h-56 sm:min-h-72">
          <Image
            src={restaurant}
            alt="A restaurant table laid with glasses and folded red napkins"
            fill
            preload
            sizes="(min-width: 64rem) 47vw, 100vw"
            placeholder="blur"
            className="object-cover"
          />
        </div>
      </section>

      <section className="wrap py-12 md:py-16">
        <h2 className={heading}>Choose a deal</h2>
        {hasSamples && (
          <p className="mt-4 max-w-[66ch] rounded-[5px] border-2 border-navy bg-white p-4">
            <strong>Deals marked &ldquo;Sample&rdquo; aren&rsquo;t live yet.</strong> They show how offers will look, and
            can&rsquo;t be booked.
          </p>
        )}
        <DealList />
      </section>

      <section className="bg-navy py-12 text-white md:py-14">
        <div className="wrap">
          <h2 className="text-3xl leading-tight md:text-4xl">How it works</h2>
          <ol className="mt-7 grid gap-6 md:grid-cols-3 md:gap-8">
            {steps.map(([title, text], i) => (
              <li key={title} className="grid grid-cols-[2.25rem_1fr] gap-x-4">
                <span aria-hidden className="font-sign text-4xl leading-none text-orange">
                  {i + 1}
                </span>
                <div>
                  <p className="text-lg font-bold">{title}</p>
                  <p className="text-mist">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap grid gap-7 py-12 md:py-16 lg:grid-cols-[1fr_2fr] lg:gap-14">
        <h2 className={heading}>Before you book</h2>
        <Faqs items={faqs} />
      </section>
    </>
  );
}
