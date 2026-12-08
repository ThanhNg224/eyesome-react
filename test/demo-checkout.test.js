import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const src = (file) => new URL("../src/" + file, import.meta.url);
const read = (file) => readFileSync(src(file), "utf8");

test("checkout is an explicit preview with a route back to the unchanged cart", () => {
  const checkout = read("pages/Checkout.jsx");
  assert.match(checkout, /Demo checkout/);
  assert.match(checkout, /Payments are disabled in this demo,\s+and no order will be placed/);
  assert.match(checkout, /to="\/cart">Back to cart/);
  assert.match(checkout, /<SummaryCard \/>/);
  assert.doesNotMatch(checkout + read("components/checkout/SummaryCard.jsx"),
    /<button|<form|<Address|\bfetch\s*\(|\bclearCart\b|Place Order/);
});

test("the former payment action and mock-server bypass are absent", () => {
  assert.equal(existsSync(src("components/checkout/Modal.jsx")), false);
  assert.doesNotMatch(read("server.js"), /passthrough\s*\(/);
});

test("legacy order redirects cannot display success or clear the cart", () => {
  const orders = read("pages/Orders.jsx");
  assert.match(orders, /No demo orders/);
  assert.doesNotMatch(orders, /vnp_TxnRef|Order Successful|clearCart|location\.search/);
});
