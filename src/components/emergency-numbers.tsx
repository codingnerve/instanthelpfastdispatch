import { GAS_EMERGENCY, telHref } from "@/lib/site";

const numbers = [
  { when: "Someone’s in danger", number: "999", href: "tel:999" },
  { when: "You can smell gas", number: GAS_EMERGENCY, href: telHref(GAS_EMERGENCY)! },
  { when: "You’ve got a power cut", number: "105", href: "tel:105" },
];

/** The calls that should come before ours. */
export function EmergencyNumbers() {
  return (
    <section aria-label="Emergency numbers" className="bg-danger text-white">
      <div className="wrap flex flex-col gap-x-10 gap-y-3 py-5 lg:flex-row lg:items-center lg:justify-between">
        <h2 className="text-xl">Ring these first if</h2>
        <dl className="grid gap-x-10 gap-y-1.5 sm:grid-cols-3 lg:flex">
          {numbers.map(({ when, number, href }) => (
            <div key={number} className="flex flex-wrap items-baseline justify-between gap-x-3 sm:justify-start">
              <dt>{when}</dt>
              <dd>
                <a href={href} className="textlink text-lg font-bold whitespace-nowrap">
                  {number}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
