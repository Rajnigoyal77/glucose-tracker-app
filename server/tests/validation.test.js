import test from "node:test";
import assert from "node:assert/strict";
import { validateReading, READING_SLOTS } from "../utils/readingValidation.js";

const now = new Date();
const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

test("valid reading passes validation", () => {
  assert.equal(validateReading({ date: today, slot: READING_SLOTS[0], value: 105 }), null);
});

test("missing value returns required error", () => {
  assert.equal(validateReading({ date: today, slot: READING_SLOTS[0], value: "" }), "Please enter a glucose value.");
});

test("value below 40 is rejected", () => {
  assert.equal(validateReading({ date: today, slot: READING_SLOTS[0], value: 39 }), "Value must be between 40 and 600 mg/dl.");
});

test("decimal value is rejected", () => {
  assert.equal(validateReading({ date: today, slot: READING_SLOTS[0], value: 100.5 }), "Value must be between 40 and 600 mg/dl.");
});

test("future date is rejected", () => {
  assert.equal(validateReading({ date: "2999-01-01", slot: READING_SLOTS[0], value: 105 }), "Date cannot be in the future.");
});

test("invalid slot is rejected", () => {
  assert.equal(validateReading({ date: today, slot: "Night", value: 105 }), "Please select a valid time slot.");
});
