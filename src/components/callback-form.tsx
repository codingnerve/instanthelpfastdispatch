"use client";

import { useId, useRef, useState } from "react";
import { problems, validateCallback, type CallbackErrors, type Problem } from "@/lib/callback";
import { PHONE_DISPLAY } from "@/lib/site";

const field =
  "mt-1.5 block h-12 w-full rounded-[4px] border-2 border-ink bg-white px-3.5 text-lg text-ink aria-invalid:border-danger";

export function CallbackForm({ service = "" }: { service?: Problem | "" }) {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<{ service: string; postcode: string; phone: string }>({
    service,
    postcode: "",
    phone: "",
  });
  const [errors, setErrors] = useState<CallbackErrors>({});
  const [checked, setChecked] = useState(false);

  const set = (name: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setValues({ ...values, [name]: e.target.value });
    setErrors({ ...errors, [name]: undefined });
    setChecked(false);
  };

  // Not connected to anything yet. To go live, send `values` to your callback service here
  // and replace the message below with a real confirmation.
  function submit() {
    const found = validateCallback(values);
    setErrors(found);
    const first = (["service", "postcode", "phone"] as const).find((name) => found[name]);
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    setChecked(!first);
  }

  const attrs = (name: keyof typeof values) => ({
    id: `${id}-${name}`,
    name,
    value: values[name],
    onChange: set(name),
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
    className: field,
  });

  const error = (name: keyof typeof values) =>
    errors[name] && (
      <p id={`${id}-${name}-error`} className="mt-1.5 font-bold text-danger">
        {errors[name]}
      </p>
    );

  return (
    <form ref={form} action={submit} noValidate className="grid gap-4">
      <div>
        <label htmlFor={`${id}-service`} className="font-bold">
          What&rsquo;s gone wrong?
        </label>
        <select {...attrs("service")}>
          <option value="">Choose one</option>
          {problems.map((p) => (
            <option key={p.value} value={p.value}>
              {p.label}
            </option>
          ))}
        </select>
        {error("service")}
      </div>
      <div className="grid gap-4 sm:grid-cols-[2fr_3fr]">
        <div>
          <label htmlFor={`${id}-postcode`} className="font-bold">
            Postcode
          </label>
          <input {...attrs("postcode")} type="text" autoComplete="postal-code" autoCapitalize="characters" />
          {error("postcode")}
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className="font-bold">
            Phone number
          </label>
          <input {...attrs("phone")} type="tel" autoComplete="tel" />
          {error("phone")}
        </div>
      </div>
      <button
        type="submit"
        className="h-13 rounded-[5px] bg-navy px-6 text-lg font-bold text-white transition-colors hover:bg-navy-deep"
      >
        Ask for a callback
      </button>
      <div role="status">
        {checked && (
          <p className="rounded-[5px] border-2 border-danger bg-white p-4 text-ink">
            <strong>Nothing has been sent.</strong> Your details look right, but callback requests aren&rsquo;t switched
            on yet. Please call {PHONE_DISPLAY} instead.
          </p>
        )}
      </div>
    </form>
  );
}
