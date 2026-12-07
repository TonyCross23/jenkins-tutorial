import { strictEqual } from "node:assert";
import { test } from "node:test";
import { add } from "./add.js";

test("adds two numbers", () => {
  strictEqual(add(2, 3), 5);
});
