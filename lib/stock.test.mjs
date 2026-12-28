// Tests for lib/stock.mjs. Run with: npm.cmd test (uses Node's built-in test runner).
import test from "node:test";
import assert from "node:assert/strict";
import { initialState, sellable, receiveOrder } from "./stock.mjs";

test("a normal order lowers sellable by its quantity", () => {
  const start = initialState(); // 12 - 0 - 2 = 10
  const next = receiveOrder(start, { id: "a1", shop: "Website", qty: 3 });
  assert.equal(sellable(start), 10);
  assert.equal(sellable(next), 7);
  assert.equal(next.log[0], "Website, order a1: Reserved, all shops updated");
});

test("the same id twice lowers sellable only once", () => {
  const order = { id: "a1", shop: "Shopee", qty: 1 };
  const once = receiveOrder(initialState(), order);
  const twice = receiveOrder(once, order);
  assert.equal(sellable(twice), 9);
  assert.equal(twice.log[0], "Shopee, order a1: Order already counted, ignored");
});

test("an order bigger than sellable is refused", () => {
  const start = initialState();
  const next = receiveOrder(start, { id: "big", shop: "TikTok Shop", qty: 11 });
  assert.equal(sellable(next), 10);
  assert.equal(next.reserved, 0);
  assert.deepEqual(next.processedIds, []); // refused id is not saved
  assert.equal(next.log[0], "TikTok Shop, order big: Not enough stock, order refused");
});

test("sellable never goes below 0", () => {
  assert.equal(sellable({ onHand: 1, reserved: 0, safety: 2 }), 0);
  assert.equal(sellable({ onHand: 5, reserved: 5, safety: 2 }), 0);

  // Sell everything, then one more order is refused and sellable stays 0.
  let state = receiveOrder(initialState(), { id: "all", shop: "Website", qty: 10 });
  state = receiveOrder(state, { id: "more", shop: "Website", qty: 1 });
  assert.equal(sellable(state), 0);
});

test("the old state object is not changed", () => {
  const start = initialState();
  const copy = structuredClone(start);
  receiveOrder(start, { id: "a1", shop: "Website", qty: 2 }); // success
  receiveOrder(start, { id: "x", shop: "Website", qty: 99 }); // refused
  assert.deepEqual(start, copy);
});

test("a wrong quantity is refused: 0, -5, 1.5, undefined and \"2\"", () => {
  for (const qty of [0, -5, 1.5, undefined, "2"]) {
    const next = receiveOrder(initialState(), { id: "q1", shop: "Shopee", qty });
    assert.equal(sellable(next), 10, `qty ${String(qty)} changed stock`);
    assert.deepEqual(next.processedIds, [], `qty ${String(qty)} saved the id`);
    assert.equal(next.log[0], "Shopee, order q1: Wrong quantity, order refused");
  }
});
