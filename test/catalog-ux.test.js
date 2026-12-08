import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { filterByPriceRange, filterBySearch, getCatalogMaxPrice } from "../src/utils/filterUtils.js";
import { initialState, productsReducer } from "../src/reducers/productsReducer.js";
import { actionTypes, filterTypes } from "../src/utils/actionTypes.js";

const catalog = [
  { _id: "round", name: "Round Glasses", price: 300, newPrice: 200 },
  { _id: "reader", name: "Reading  Glasses", price: 200, newPrice: 150 },
  { _id: "free", name: "Trial Glasses", price: 100, newPrice: 0 },
];

test("catalog search normalizes whitespace and case without changing product rows", () => {
  assert.deepEqual(filterBySearch("   READING glasses  ", catalog), [catalog[1]]);
  assert.deepEqual(filterBySearch("    ", catalog), catalog);
});

test("price boundaries use displayed prices and treat zero as a real limit", () => {
  assert.equal(getCatalogMaxPrice(catalog), 200);
  assert.deepEqual(filterByPriceRange(0, catalog), [catalog[2]]);
  assert.deepEqual(filterByPriceRange("150", catalog), [catalog[1], catalog[2]]);
  assert.deepEqual(filterByPriceRange("", catalog), catalog);
});

test("catalog refresh and reset preserve explicit zero and remove the cap respectively", () => {
  const state = { ...initialState, filters: { ...initialState.filters, priceRange: 0 } };
  const initialized = productsReducer(state, { type: actionTypes.INITIALIZE_PRODUCTS, payload: catalog });
  assert.equal(initialized.maxRange, 200);
  assert.equal(initialized.filters.priceRange, 0);
  const cleared = productsReducer(initialized, { type: filterTypes.CLEAR_FILTER });
  assert.equal(cleared.filters.priceRange, "");
});

test("responsive navbar mounts one search, and preview hits link directly to products", () => {
  const navbar = readFileSync(new URL("../src/components/navbar/Navbar.jsx", import.meta.url), "utf8");
  const search = readFileSync(new URL("../src/components/filters/Search.jsx", import.meta.url), "utf8");
  assert.equal((navbar.match(/<Search \/>/g) ?? []).length, 1);
  assert.match(search, /to=\{\x60\/product\/\$\{product\._id\}\x60\}/);
  assert.match(search, /role="search"/);
});

test("the seeded checkout address is explicitly fictional", () => {
  const [address] = initialState.addressList;
  assert.equal(address.id, "demo-address");
  assert.equal(address.fullname, "Demo Customer");
  assert.equal(address.mobile, "0000000000");
  assert.equal(address.country, "Example Country");
});
