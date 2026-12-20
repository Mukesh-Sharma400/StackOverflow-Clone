import assert from "node:assert/strict";
import { test } from "node:test";
import { questions } from "./data/sample.js";
import { isGibberish } from "./utils/quality.js";

test("spots keyboard mashing", () => {
  for (const text of [
    "Gggggg",
    "Gyyyyyyy",
    "djfgnjdfng",
    "jdsbkjvbksdvjbdsvjkbdsv",
    "jxfgjfhghnlnslsnklfnsfvijklfnknwklejkjifklsdnfsijfklemklfjiejfkf",
    "kfjfkljjgkjfgjkfjgjutijkzkfstiurt",
    "dcdcd",
    "12345 !!!",
  ]) {
    assert.equal(isGibberish(text), true, text);
  }
});

test("lets real posts through, with code and short names", () => {
  for (const text of [
    "What is MERN Stack?",
    "my node js app is not working",
    "What I have to learn for became a CA?",
    "Why does `npm i` fail with ERR_SSL in CI?",
    "```\nconst x = [1, 2, 3];\n```",
    "Set the div to display: grid and place-items: center, then the px values won't matter.",
    "मेरा कोड काम नहीं कर रहा है",
  ]) {
    assert.equal(isGibberish(text), false, text);
  }
});

test("the sample data passes the same checks as new posts", () => {
  for (const { title, body, answers } of questions) {
    assert.ok(title.length >= 15 && body.length >= 30, title);
    assert.equal(isGibberish(title) || isGibberish(body), false, title);
    for (const answer of answers) {
      assert.ok(answer.body.length >= 20, title);
      assert.equal(isGibberish(answer.body), false, title);
    }
  }
});
