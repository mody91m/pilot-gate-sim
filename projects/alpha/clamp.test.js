const test = require("node:test");
const assert = require("node:assert");
const { clamp } = require("./clamp.js");
test("returns n when inside the range", () => { assert.strictEqual(clamp(5, 0, 10), 5); });
test("clamps below min", () => { assert.strictEqual(clamp(-1, 0, 10), 0); });
test("clamps above max", () => { assert.strictEqual(clamp(11, 0, 10), 10); });
test("throws RangeError when min > max", () => { assert.throws(() => clamp(5, 10, 0), RangeError); });
test("throws TypeError for NaN", () => { assert.throws(() => clamp(NaN, 0, 10), TypeError); });
test("throws TypeError for a string argument", () => { assert.throws(() => clamp("5", 0, 10), TypeError); });
