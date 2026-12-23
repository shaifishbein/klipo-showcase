import test from "node:test";
import assert from "node:assert/strict";
import { classifyOffer, compareOffers } from "./compare.mjs";

const target = { brand: "Example", model: "X1", variant: "128GB", currency: "ILS" };
const makeOffer = (overrides = {}) => ({ ...target, price: 120, ...overrides });

test("known matching identity is comparable including case and whitespace", () => {
  assert.equal(classifyOffer(target, makeOffer({ model: " x1 " })), "comparable");
});
test("a different variant is excluded even at a lower price", () => {
  assert.equal(classifyOffer(target, makeOffer({ variant: "256GB", price: 99 })), "excluded");
});
test("missing identity goes to review", () => {
  assert.equal(classifyOffer(target, makeOffer({ variant: "" })), "review");
});
test("missing target identity does not create a match", () => {
  assert.equal(classifyOffer({ ...target, model: "" }, makeOffer()), "review");
});
test("known conflicts take precedence over unknown fields", () => {
  assert.equal(classifyOffer(target, makeOffer({ model: "X2", variant: "" })), "excluded");
});
test("invalid prices and unsupported currency are reviewed", () => {
  for (const price of [0, -2, NaN, Infinity, "120"]) {
    assert.equal(classifyOffer(target, makeOffer({ price })), "review");
  }
  assert.equal(classifyOffer(target, makeOffer({ currency: "USD" })), "review");
});
test("only comparable offers contribute to the sorted price range", () => {
  const result = compareOffers(target, [
    makeOffer({ price: 150 }),
    makeOffer({ model: "X2", price: 1 }),
    makeOffer({ variant: "", price: 2 }),
    makeOffer({ price: 110 }),
  ]);
  assert.deepEqual(result.range, { min: 110, max: 150 });
  assert.deepEqual(result.comparable.map(o => o.price), [110, 150]);
  assert.equal(result.review.length, 1);
  assert.equal(result.excluded.length, 1);
});
test("no comparable offers produce no price range", () => {
  assert.equal(compareOffers(target, [makeOffer({ variant: "" })]).range, null);
});
