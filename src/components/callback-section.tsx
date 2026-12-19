import type { Problem } from "@/lib/callback";
import { CallbackForm } from "./callback-form";

export function CallbackSection({ service }: { service?: Problem }) {
  return (
    <section id="callback" className="bg-mist py-12 md:py-16">
      <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-14">
        <div>
          <h2 className="text-3xl leading-tight text-navy md:text-4xl">Can&rsquo;t talk right now?</h2>
          <p className="mt-4 max-w-[42ch] text-lg">
            Leave your number and we&rsquo;ll ring you. There&rsquo;s no obligation, and you won&rsquo;t be charged for
            asking.
          </p>
          <p className="mt-3 max-w-[42ch]">If it&rsquo;s urgent, calling is always quicker.</p>
        </div>
        <CallbackForm service={service} />
      </div>
    </section>
  );
}
