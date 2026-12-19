export const problems = [
  { value: "plumbing", label: "A leak or plumbing problem" },
  { value: "locksmith", label: "Locked out, or a broken lock" },
  { value: "boiler", label: "No heating or hot water" },
  { value: "pest-control", label: "Rats, wasps or other pests" },
  { value: "drains", label: "A blocked drain" },
  { value: "breakdown", label: "My car has broken down" },
  { value: "windscreen", label: "A cracked or smashed windscreen" },
] as const;

export type Problem = (typeof problems)[number]["value"];
export type CallbackFields = { service: string; postcode: string; phone: string };
export type CallbackErrors = Partial<Record<keyof CallbackFields, string>>;

const POSTCODE = /^[A-Z]{1,2}\d[A-Z\d]?\d[A-Z]{2}$/;
const UK_PHONE = /^0[1-37-9]\d{8,9}$/;

export function validateCallback({ service, postcode, phone }: CallbackFields): CallbackErrors {
  const errors: CallbackErrors = {};

  if (!problems.some((p) => p.value === service)) {
    errors.service = "Choose what’s gone wrong.";
  }

  if (!POSTCODE.test(postcode.toUpperCase().replace(/\s/g, ""))) {
    errors.postcode = "Enter a full UK postcode, like S7 1AA.";
  }

  const national = phone
    .replace(/[\s()-]/g, "")
    .replace(/^(\+44|0044)0?/, "0");
  if (!UK_PHONE.test(national)) {
    errors.phone = "Enter a UK phone number, like 07700 900123.";
  }

  return errors;
}
