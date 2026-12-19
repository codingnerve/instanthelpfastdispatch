import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CallButton } from "@/components/call-button";
import { CallbackSection } from "@/components/callback-section";
import { Faqs } from "@/components/faqs";
import { serviceDetails } from "@/lib/service-details";
import { getService, services } from "@/lib/services";
import { GAS_EMERGENCY, telHref } from "@/lib/site";

// Only the services we list exist; anything else is a real 404.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return {
    title: `24/7 emergency help: ${service.name.toLowerCase()}`,
    description: service.intro,
    openGraph: { images: [service.photo.src] },
  };
}

const heading = "text-3xl leading-tight text-navy md:text-[2.1rem]";

function Lines({ items }: { items: string[] }) {
  return (
    <ul className="mt-5">
      {items.map((item) => (
        <li key={item} className="border-t border-navy/30 py-3">
          {item}
        </li>
      ))}
    </ul>
  );
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const { visit, price, prevent } = serviceDetails[service.slug];

  return (
    <>
      {service.slug === "boiler" && (
        <div className="bg-danger text-white">
          <p className="wrap py-3 font-bold">
            Smell gas? Don&rsquo;t use this line. Go outside and call the National Gas Emergency Service on{" "}
            <a href={telHref(GAS_EMERGENCY)!} className="textlink whitespace-nowrap">
              {GAS_EMERGENCY}
            </a>
            .
          </p>
        </div>
      )}

      <section className="bg-navy text-white lg:grid lg:min-h-[30rem] lg:grid-cols-[1.15fr_1fr]">
        <div className="coachline flex flex-col justify-center px-9 py-10 lg:py-14 lg:pr-12 lg:pl-[max(3rem,calc((100vw-76rem)/2+2rem))]">
          <h1 className="dropshade max-w-[16ch] text-[clamp(2.2rem,1.5rem+2.9vw,3.75rem)] leading-[1.08]">
            {service.headline}
          </h1>
          <p className="mt-4 max-w-[50ch] text-lg leading-normal">{service.intro}</p>
          <div className="mt-6 max-md:hidden">
            <CallButton size="large" label="Call us" />
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-0.5 text-mist">
            {service.goodToKnow.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
        <div className="relative min-h-56 sm:min-h-80">
          <Image
            src={service.photo}
            alt={service.photoAlt}
            fill
            preload
            sizes="(min-width: 64rem) 47vw, 100vw"
            placeholder="blur"
            className="object-cover"
            style={{ objectPosition: service.focus }}
          />
        </div>
      </section>

      <section className="wrap grid gap-10 py-12 md:py-16 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
        <div>
          <h2 className={heading}>What people ring us about</h2>
          <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
            {service.problems.map((problem) => (
              <li key={problem} className="border-t border-navy/30 py-3 text-lg leading-snug">
                {problem}
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-[60ch]">
            Not on the list? Ring anyway. Tell us what&rsquo;s happening and we&rsquo;ll see if {service.who} can help.
          </p>
        </div>

        <aside className="self-start rounded-[6px] bg-cloud p-6 md:p-8">
          <h2 className="text-2xl leading-tight text-navy">{service.meanwhile.title}</h2>
          <ul className="mt-4 grid list-disc gap-2.5 pl-5 marker:text-orange">
            {service.meanwhile.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
          {service.meanwhile.danger && (
            <p className="mt-5 rounded-[5px] border-2 border-danger bg-white p-4 font-bold">
              {service.meanwhile.danger}
            </p>
          )}
        </aside>
      </section>

      <section className="bg-navy py-12 text-white md:py-14">
        <div className="wrap">
          <h2 className="text-3xl leading-tight md:text-[2.1rem]">What usually happens on the visit</h2>
          <ol className="mt-7 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
            {visit.map((step, i) => (
              <li key={step} className="grid grid-cols-[2.25rem_1fr] gap-x-3">
                <span aria-hidden className="font-sign text-4xl leading-none text-orange">
                  {i + 1}
                </span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap grid gap-10 py-12 md:grid-cols-2 md:gap-14 md:py-16">
        <div>
          <h2 className={heading}>What affects the price</h2>
          <Lines items={price} />
          <Link href="/costs" className="textlink mt-2 inline-block font-bold">
            What to ask before you agree
          </Link>
        </div>
        <div>
          <h2 className={heading}>How to avoid it next time</h2>
          <Lines items={prevent} />
        </div>
      </section>

      <section className="wrap grid gap-7 pb-12 md:pb-16 lg:grid-cols-[1fr_2fr] lg:gap-14">
        <h2 className={heading}>Before you ring</h2>
        <Faqs items={service.faqs} />
      </section>

      <CallbackSection service={service.slug} />
    </>
  );
}
