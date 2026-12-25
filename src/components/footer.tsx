import Link from "next/link";
import { homeServices, roadServices, type Service } from "@/lib/services";
import { EMAIL, SITE_NAME } from "@/lib/site";

const link = "inline-block py-1 hover:underline underline-offset-4 decoration-2";

function ServiceLinks({ title, items }: { title: string; items: Service[] }) {
  return (
    <div>
      <p className="mb-2 font-sign text-lg text-white">{title}</p>
      <ul>
        {items.map((s) => (
          <li key={s.slug}>
            <Link href={`/services/${s.slug}`} className={link}>
              {s.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy-deep pb-32 text-mist md:pb-8">
      <div className="wrap pt-10">
        <div className="grid gap-9 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <p className="font-sign text-2xl text-white">Who we are, plainly</p>
            <p className="mt-4 max-w-[52ch] text-base">
              {SITE_NAME} is an independent 24/7 emergency referral and dispatch assistance service. We are not a trade
              contractor, a Gas Safe firm or a manufacturer. We connect you with independent local providers across the
              UK. Availability, response times, qualifications and final prices are set by the provider who takes your
              job.
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 text-base sm:grid-cols-3">
            <ServiceLinks title="At home" items={homeServices} />
            <ServiceLinks title="On the road" items={roadServices} />
            <div>
              <p className="mb-2 font-sign text-lg text-white">About us</p>
              <ul>
                <li><Link href="/how-it-works" className={link}>How it works</Link></li>
                <li><Link href="/costs" className={link}>What it costs</Link></li>
                <li><Link href="/advice" className={link}>Emergency advice</Link></li>
                <li><Link href="/dine-in" className={link}>Dine-in deals</Link></li>
                <li><Link href="/contact" className={link}>Contact</Link></li>
                <li><Link href="/privacy" className={link}>Privacy</Link></li>
                <li><Link href="/terms" className={link}>Terms</Link></li>
              </ul>
            </div>
          </nav>
        </div>
        <div className="mt-8 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-mist/25 pt-5 text-base">
          <p>© 2026 InstantHelpFastDispatch.com</p>
          <a href={`mailto:${EMAIL}`} className={`${link} wrap-anywhere`}>
            {EMAIL}
          </a>
        </div>
      </div>
    </footer>
  );
}
