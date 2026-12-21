import type { Metadata } from "next";
import Image from "next/image";
import { CallbackSection } from "@/components/callback-section";
import { EMAIL, GAS_EMERGENCY, PHONE_DISPLAY, telHref } from "@/lib/site";
import duskStreet from "@/photos/dusk-street.jpg";

export const metadata: Metadata = {
  title: "Contact",
  description: "Ring us at any hour, or leave your number for a callback.",
};

export default function Contact() {
  const tel = telHref(PHONE_DISPLAY);
  const number = "font-sign text-[clamp(2.2rem,1.2rem+4.6vw,4.5rem)] leading-tight whitespace-nowrap";

  return (
    <>
      <section className="relative isolate bg-navy-deep text-white">
        <Image
          src={duskStreet}
          alt="A quiet residential street at dusk after rain"
          fill
          preload
          sizes="100vw"
          placeholder="blur"
          className="-z-20 object-cover object-[50%_60%]"
        />
        <div className="absolute inset-0 -z-10 bg-navy-deep/55" />
        <div className="wrap flex min-h-[21rem] flex-col justify-end pt-14 pb-10 md:min-h-[25rem] md:pb-12">
          <h1 className="text-3xl md:text-4xl">Ring us, any time</h1>
          {tel ? (
            <a href={tel} className={`${number} dropshade mt-2 self-start text-orange`}>
              {PHONE_DISPLAY}
            </a>
          ) : (
            <>
              <p className={`${number} dropshade mt-2 text-orange`}>{PHONE_DISPLAY}</p>
              <p className="mt-3 self-start bg-white px-4 py-2 font-bold text-ink">
                Our phone line isn&rsquo;t open yet. The number will appear here.
              </p>
            </>
          )}
          {tel && (
            <p className="mt-5 max-w-[46ch] text-xl">Open 24 hours a day, including weekends and bank holidays.</p>
          )}
          <p className="mt-3 text-lg">
            Not urgent? Email us at
            <a href={`mailto:${EMAIL}`} className="block font-bold wrap-anywhere underline decoration-2 underline-offset-4">
              {EMAIL}
            </a>
          </p>
        </div>
      </section>

      <section className="wrap grid gap-10 py-12 md:grid-cols-2 md:gap-14 md:py-16">
        <div>
          <h2 className="text-3xl leading-tight text-navy md:text-4xl">Have these ready</h2>
          <ul className="mt-6 border-t-2 border-navy">
            {[
              "Your postcode, or the road you’re on",
              "What’s happened, and when it started",
              "Anything you’ve already tried",
              "A number we can reach you on",
            ].map((item) => (
              <li key={item} className="border-b border-navy/35 py-3 text-lg leading-snug">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-3xl leading-tight text-danger md:text-4xl">Don&rsquo;t ring us first if</h2>
          <dl className="mt-5 grid gap-4">
            <div>
              <dt className="text-lg font-bold">Someone is in danger</dt>
              <dd>
                Call <a href="tel:999" className="textlink font-bold">999</a>.
              </dd>
            </div>
            <div>
              <dt className="text-lg font-bold">You can smell gas</dt>
              <dd>
                Go outside and call the National Gas Emergency Service on{" "}
                <a href={telHref(GAS_EMERGENCY)!} className="textlink font-bold whitespace-nowrap">
                  {GAS_EMERGENCY}
                </a>
                .
              </dd>
            </div>
            <div>
              <dt className="text-lg font-bold">You have a power cut</dt>
              <dd>
                Call your electricity network on <a href="tel:105" className="textlink font-bold">105</a>. It&rsquo;s
                free.
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <CallbackSection />
    </>
  );
}
