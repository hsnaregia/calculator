import test from "node:test";
import assert from "node:assert/strict";

import { calculateExpression } from "../calculator-core.mjs";

test("supports operator precedence and left-to-right associativity", () => {
  assert.equal(calculateExpression("2+3*4"), "14");
  assert.equal(calculateExpression("20/5*2"), "8");
  assert.equal(calculateExpression("18-5-3"), "10");
});

test("supports unary positive and negative values", () => {
  assert.equal(calculateExpression("-5"), "-5");
  assert.equal(calculateExpression("5*-2"), "-10");
  assert.equal(calculateExpression("5--2"), "7");
  assert.equal(calculateExpression("5+-2"), "3");
  assert.equal(calculateExpression("--2"), "2");
  assert.equal(calculateExpression("---2"), "-2");
});

test("supports leading and trailing decimal points", () => {
  assert.equal(calculateExpression(".5+.25"), "0.75");
  assert.equal(calculateExpression("1."), "1");
  assert.equal(calculateExpression("0.1+0.2"), "0.3");
});

test("ignores whitespace between tokens", () => {
  assert.equal(calculateExpression(" 12 + 3 * 2 "), "18");
});

test("rejects division by positive or negative zero", () => {
  assert.throws(() => calculateExpression("1/0"), /Division by zero/);
  assert.throws(() => calculateExpression("1/-0"), /Division by zero/);
});

test("rejects incomplete or malformed expressions", () => {
  for (const expression of [
    "",
    "1+",
    "*2",
    "1..2",
    "1e3",
    "1//2",
    "1+*2",
    "(1+2)",
    "window.alert(1)",
    "Infinity",
  ]) {
    assert.throws(() => calculateExpression(expression), undefined, expression);
  }
});

test("rejects non-string input and non-finite results", () => {
  assert.throws(() => calculateExpression(null), TypeError);
  assert.throws(() => calculateExpression("9".repeat(309)), /Invalid number/);
  assert.throws(
    () => calculateExpression(`${"9".repeat(200)}*${"9".repeat(200)}`),
    /Invalid calculation/
  );
});
