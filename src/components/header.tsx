import Image from "next/image";
import Link from "next/link";
import logo from "@/brand/logo.png";
import { services } from "@/lib/services";
import { CallButton } from "./call-button";
import { ServiceNav } from "./service-nav";

const link = "py-2 hover:underline underline-offset-4 decoration-2";

export function Header() {
  return (
    <header className="sticky top-0 z-30 bg-white">
      <div className="wrap flex items-center justify-between gap-4 py-1.5">
        <Link href="/" className="shrink-0">
          <Image
            src={logo}
            alt="InstantHelp FastDispatch, home"
            loading="eager"
            sizes="256px"
            className="h-auto w-[min(11rem,46vw)] md:w-52"
          />
        </Link>
        <nav aria-label="Main" className="flex items-center gap-4 font-semibold whitespace-nowrap lg:gap-7">
          <Link href="/how-it-works" className={`${link} max-lg:hidden`}>
            How it works
          </Link>
          <Link href="/costs" className={`${link} max-md:hidden`}>
            Costs
          </Link>
          <Link href="/dine-in" className={link}>
            Dine in
          </Link>
          <Link href="/advice" className={`${link} max-[22rem]:hidden`}>
            Advice
          </Link>
          <Link href="/contact" className={`${link} max-[28rem]:hidden`}>
            Contact
          </Link>
          <CallButton className="max-md:hidden!" />
        </nav>
      </div>
      <ServiceNav items={services.map((s) => ({ href: `/services/${s.slug}`, label: s.nav }))} />
    </header>
  );
}
