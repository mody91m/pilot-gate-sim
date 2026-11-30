const test = require("node:test");
const assert = require("node:assert");
const { slugify } = require("./slugify.js");
test("Hello World", () => { assert.strictEqual(slugify("Hello World"), "hello-world"); });
test("trims and collapses punctuation", () => { assert.strictEqual(slugify("  Hello, World!  "), "hello-world"); });
test("collapses repeated hyphens", () => { assert.strictEqual(slugify("a--b"), "a-b"); });
test("empty string", () => { assert.strictEqual(slugify(""), ""); });
test("only hyphens", () => { assert.strictEqual(slugify("---"), ""); });
test("throws TypeError for a number argument", () => { assert.throws(() => slugify(123), TypeError); });
