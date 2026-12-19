import Link from "next/link";
import { PHONE_DISPLAY, telHref } from "@/lib/site";

type Props = { label?: string; size?: "normal" | "large"; className?: string };

/** Dials the number. Until a real number is set it leads to the contact page instead. */
export function CallButton({ label = "Call", size = "normal", className = "" }: Props) {
  const large = size === "large";
  const classes = `inline-flex flex-wrap items-baseline justify-center rounded-[5px] bg-orange text-ink shadow-[0_4px_0_var(--color-orange-deep)] transition-transform duration-100 hover:-translate-y-0.5 active:translate-y-1 active:shadow-none ${
    large ? "gap-x-3 px-6 pt-3 pb-3.5" : "gap-x-2 px-4 py-2"
  } ${className}`;
  const content = (
    <>
      <span className={large ? "text-lg font-bold" : "font-bold"}>{label}</span>
      <span className={`font-sign tracking-[0.025em] whitespace-nowrap ${large ? "text-[clamp(1.5rem,1.1rem+1.4vw,1.9rem)] leading-tight" : "text-lg"}`}>
        {PHONE_DISPLAY}
      </span>
    </>
  );
  const tel = telHref(PHONE_DISPLAY);

  return tel ? (
    <a href={tel} className={classes}>
      {content}
    </a>
  ) : (
    <Link href="/contact" className={classes}>
      {content}
    </Link>
  );
}
