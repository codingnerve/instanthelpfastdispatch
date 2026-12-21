import test from "node:test";
import assert from "node:assert/strict";
import { telHref } from "../src/lib/site.ts";
import { validateCallback } from "../src/lib/callback.ts";

test("a placeholder number never becomes a dial link", () => {
  assert.equal(telHref("0800 XXX XXXX"), null);
  assert.equal(telHref(""), null);
});

test("a real number becomes a dial link without spaces", () => {
  assert.equal(telHref("0800 111 999"), "tel:0800111999");
  assert.equal(telHref("0800 123 4567"), "tel:08001234567");
  assert.equal(telHref("+1 877 438 1442"), "tel:+18774381442");
});

const good = { service: "plumbing", postcode: "S7 1AA", phone: "07700 900123" };

test("accepts valid details however people type them", () => {
  for (const postcode of ["S7 1AA", "s71aa", " sw1a 1aa ", "M1 1AE", "EC1A1BB"]) {
    assert.deepEqual(validateCallback({ ...good, postcode }), {}, postcode);
  }
  for (const phone of ["07700900123", "+44 7700 900123", "0044 7700 900123", "(0114) 496 0123", "+44 (0)7700 900123"]) {
    assert.deepEqual(validateCallback({ ...good, phone }), {}, phone);
  }
});

test("explains what is missing or wrong", () => {
  const empty = validateCallback({ service: "", postcode: "", phone: "" });
  assert.deepEqual(Object.keys(empty).sort(), ["phone", "postcode", "service"]);
  assert.ok(validateCallback({ ...good, postcode: "Sheffield" }).postcode);
  assert.ok(validateCallback({ ...good, phone: "12345" }).phone);
  assert.ok(validateCallback({ ...good, phone: "07700 90012x" }).phone);
  assert.ok(validateCallback({ ...good, service: "gardening" }).service);
});
