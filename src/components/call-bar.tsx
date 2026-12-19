import { CallButton } from "./call-button";

/** Keeps the number within thumb reach on phones. */
export function CallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t-4 border-navy-deep bg-navy px-4 pt-3 pb-[calc(1rem+env(safe-area-inset-bottom))] md:hidden">
      <CallButton label="Call now" className="w-full" />
    </div>
  );
}
