import test from "node:test";
import assert from "node:assert/strict";
import { telHref } from "../src/lib/site.ts";
import { validateCallback } from "../src/lib/callback.ts";
import { formatPounds, percentOff, selectDeals } from "../src/lib/deal-tools.ts";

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

const deal = (id, category, was, now) => ({ id, category, was, now });
const menu = [deal("a", "Indian", 48, 29), deal("b", "British", 44, 32), deal("c", "Indian", 40, 18)];

test("works out the discount from the two prices", () => {
  assert.equal(percentOff({ was: 48, now: 29 }), 39);
  assert.equal(percentOff({ was: 44, now: 32 }), 27);
});

test("never rounds a discount up", () => {
  assert.equal(percentOff({ was: 30, now: 20.05 }), 33);
  assert.equal(percentOff({ was: 100, now: 50.5 }), 49);
});

test("shows prices in pounds, with pence only when needed", () => {
  assert.equal(formatPounds(29), "£29");
  assert.equal(formatPounds(24.5), "£24.50");
});

test("filters and sorts deals without changing the original list", () => {
  const ids = (category, sort) => selectDeals(menu, category, sort).map((d) => d.id).join("");
  assert.equal(ids("All", "price-low"), "cab");
  assert.equal(ids("All", "price-high"), "bac");
  assert.equal(ids("All", "saving"), "cab");
  assert.equal(ids("Indian", "price-low"), "ca");
  assert.equal(ids("Italian", "price-low"), "");
  assert.equal(menu.map((d) => d.id).join(""), "abc");
});
