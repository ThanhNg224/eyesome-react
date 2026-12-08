import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { demoGuest } from "../src/demoGuest.js";

test("guest login and Mirage use the same non-deliverable demo account", () => {
  const login = readFileSync(new URL("../src/pages/Login.jsx", import.meta.url), "utf8");
  const seed = readFileSync(new URL("../src/backend/db/users.js", import.meta.url), "utf8");
  assert.match(demoGuest.email, /@example\.invalid$/);
  assert.match(login, /type="button"\s+disabled=\{loggingIn\}\s+onClick=\{\(\) => loginHandler\(demoGuest\)\}/);
  assert.match(seed, /\.\.\.demoGuest/);
});
