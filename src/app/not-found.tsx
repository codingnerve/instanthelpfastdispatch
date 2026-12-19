import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap py-14 md:py-24">
      <h1 className="max-w-[16ch] text-[clamp(2.2rem,1.5rem+2.9vw,3.75rem)] leading-[1.06] text-navy">
        That page isn&rsquo;t here
      </h1>
      <p className="mt-6 max-w-[50ch] text-xl">
        The link may be old or mistyped. If you need help now, use the number on this page, or{" "}
        <Link href="/#services" className="textlink font-bold">
          see everything we can help with
        </Link>
        .
      </p>
    </section>
  );
}
