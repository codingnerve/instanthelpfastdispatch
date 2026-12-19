import Image from "next/image";
import Link from "next/link";
import { CallButton } from "@/components/call-button";
import { CallbackSection } from "@/components/callback-section";
import { EmergencyNumbers } from "@/components/emergency-numbers";
import { Faqs } from "@/components/faqs";
import { getService, services } from "@/lib/services";
import rooftops from "@/photos/rooftops.jpg";
import terrace from "@/photos/terrace.jpg";
import toolbox from "@/photos/toolbox.jpg";

const steps = [
  ["You tell us what’s happened.", "Your postcode, what’s gone wrong, and whether everyone’s safe."],
  ["We find someone near you.", "We check which independent local specialists are available and put you in touch."],
  ["They tell you the price. You decide.", "They explain their fee before any work starts. If it’s not right for you, say no."],
];

const quickFixes = [
  { problem: "Water coming in?", action: "Turn the stopcock clockwise. It’s often under the kitchen sink.", slug: "plumbing" },
  { problem: "Locked out?", action: "Ring anyone with a spare key, then wait somewhere warm and well lit.", slug: "locksmith" },
  { problem: "Boiler gone off?", action: "Check the thermostat, the timer and your meter credit. Note the fault code.", slug: "boiler" },
  { problem: "Car stopped?", action: "Hazard lights on. Wait well away from traffic, behind a barrier if there is one.", slug: "breakdown" },
];

const whoRings = [
  { who: "Homeowners", text: "Check whether your home insurance includes emergency cover. If it does, ring your insurer first." },
  { who: "Tenants", text: "Tell your landlord or letting agent before you pay for a repair. Many are theirs to arrange." },
  { who: "Landlords", text: "Give us the tenant’s number as well as yours, so the specialist can arrange access." },
  { who: "Drivers", text: "Already have breakdown cover? Use that first. If not, you can ring us without joining anything." },
];

const priceFactors = [
  "The time of day, and the day of the week",
  "How far they have to come",
  "How long the job takes",
  "The parts it needs",
];

const faqs = [
  {
    q: "How quickly can someone get to me?",
    a: "It depends on your postcode and how busy it is when you ring. We look for the closest independent specialist who’s free, and they’ll tell you when they can be with you before you agree to anything.",
  },
  { q: "Are you open at night and on bank holidays?", a: "Yes. The line is open 24 hours a day, every day of the year." },
  {
    q: "Will I know the cost before work begins?",
    a: "Yes. The provider who takes your job will explain their call-out or service fee before you confirm. They set the price, not us.",
  },
  {
    q: "Are the tradespeople your employees?",
    a: "No. They’re independent local businesses. We connect you, and your agreement for the work is with them.",
  },
  {
    q: "What if nobody is free near me?",
    a: "We’ll tell you, so you don’t lose time waiting and can try someone else.",
  },
  {
    q: "Can I ring for someone else?",
    a: "Yes. Have their address and phone number ready, and make sure someone can be there to agree the price.",
  },
];

const heading = "text-3xl leading-tight text-navy md:text-4xl";

export default function Home() {
  return (
    <>
      <section className="relative isolate bg-navy-deep">
        <div className="absolute inset-x-0 top-0 bottom-40 -z-10 md:bottom-0">
          <Image
            src={rooftops}
            alt="A street of brick terraced houses running downhill into fog"
            fill
            preload
            sizes="(min-width: 48rem) 100vw, 160vw"
            placeholder="blur"
            className="object-cover object-[42%_85%] md:object-[50%_72%]"
          />
          <div className="absolute inset-0 bg-navy-deep/50" />
        </div>
        <div className="wrap flex flex-col gap-28 pt-9 md:min-h-[30rem] md:justify-between md:gap-10 md:pt-14 md:pb-12">
          <h1 className="dropshade max-w-[15ch] text-[clamp(2.4rem,1.4rem+4.4vw,4.75rem)] leading-[1.06] text-white">
            Need emergency help right now?
          </h1>
          <div className="coachline -mx-5 bg-navy px-9 py-8 text-white md:mx-0 md:flex md:max-w-fit md:items-center md:gap-10 md:rounded-[6px] md:px-10 md:py-9">
            <p className="max-w-[40ch] text-lg leading-normal">
              Ring one number, any hour. We&rsquo;ll connect you with an independent local tradesperson or recovery
              driver who&rsquo;s available now.
            </p>
            <CallButton size="large" label="Call us" className="max-md:hidden!" />
          </div>
        </div>
      </section>

      <section id="services" className="wrap py-12 md:py-16">
        <h2 className={heading}>What&rsquo;s gone wrong?</h2>
        <ul className="mt-7 grid gap-x-6 gap-y-5 md:grid-cols-12 md:gap-y-8">
          {services.map((s, i) => (
            <li key={s.slug} className={i < 3 ? "md:col-span-4" : "md:col-span-3"}>
              <Link
                href={`/services/${s.slug}`}
                className="group grid grid-cols-[7.5rem_1fr] items-center gap-4 md:block"
              >
                <div
                  className={`relative aspect-[4/3] overflow-hidden rounded-[4px] bg-cloud ${i < 3 ? "md:aspect-[16/9]" : "md:aspect-[3/2]"}`}
                >
                  <Image
                    src={s.photo}
                    alt=""
                    fill
                    sizes="(min-width: 76rem) 24rem, (min-width: 48rem) 33vw, 8rem"
                    placeholder="blur"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    style={{ objectPosition: s.focus }}
                  />
                </div>
                <div className="md:mt-3">
                  <h3 className="text-xl leading-tight text-navy decoration-[3px] underline-offset-4 group-hover:underline">
                    {s.name}
                  </h3>
                  <p className="mt-1 text-base leading-snug">{s.teaser}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <EmergencyNumbers />

      <section className="bg-cloud py-12 md:py-16">
        <div className="wrap">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
            <h2 className={heading}>Do this before anyone arrives</h2>
            <Link href="/advice" className="textlink font-bold">
              All our emergency advice
            </Link>
          </div>
          <ul className="mt-7 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {quickFixes.map(({ problem, action, slug }) => (
              <li key={slug} className="border-t-2 border-navy pt-4">
                <h3 className="text-xl text-navy">{problem}</h3>
                <p className="mt-1.5">{action}</p>
                <Link href={`/services/${slug}`} className="textlink mt-2 inline-block py-1 font-semibold">
                  {getService(slug)?.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-56 lg:min-h-full">
            <Image
              src={terrace}
              alt="A row of brick terraced houses with blue, yellow and red front doors"
              fill
              sizes="(min-width: 64rem) 50vw, 100vw"
              placeholder="blur"
              className="object-cover object-[78%_85%]"
            />
          </div>
          <div className="px-5 py-12 md:px-8 lg:max-w-[38rem] lg:py-16 lg:pl-14">
            <h2 className="text-3xl leading-tight md:text-4xl">What happens when you ring</h2>
            <ol className="mt-7 grid gap-5">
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
            <Link href="/how-it-works" className="textlink mt-7 inline-block font-bold">
              More about how it works
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap grid items-center gap-8 py-12 md:py-16 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <div>
          <h2 className={heading}>What will it cost?</h2>
          <p className="mt-4 max-w-[58ch] text-lg">
            We can&rsquo;t give one price for every job, and we&rsquo;d be wary of anyone who did. It comes down to four
            things:
          </p>
          <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
            {priceFactors.map((item) => (
              <li key={item} className="border-t border-navy/30 py-2.5 font-semibold">
                {item}
              </li>
            ))}
          </ul>
          <Link href="/costs" className="textlink mt-4 inline-block font-bold">
            What to ask before you agree a price
          </Link>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-[4px]">
          <Image
            src={toolbox}
            alt="Well-used spanners in an orange metal toolbox"
            fill
            sizes="(min-width: 64rem) 34rem, 100vw"
            placeholder="blur"
            className="object-cover"
          />
        </div>
      </section>

      <section className="bg-cloud py-12 md:py-16">
        <div className="wrap">
          <h2 className={heading}>Worth checking first</h2>
          <dl className="mt-7 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {whoRings.map(({ who, text }) => (
              <div key={who}>
                <dt className="font-sign text-xl text-navy">{who}</dt>
                <dd className="mt-1.5">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap grid gap-7 py-12 md:py-16 lg:grid-cols-[1fr_2fr] lg:gap-14">
        <h2 className={heading}>Before you ring</h2>
        <Faqs items={faqs} />
      </section>

      <CallbackSection />
    </>
  );
}
