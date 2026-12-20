import assert from "node:assert/strict";
import { test } from "node:test";
import { parsePost, plainText, timeAgo } from "./format.js";
import { countTags, parseTags, selectQuestions } from "./questions.js";

const question = (questionTitle, questionTags, votes, answers) => ({
  questionTitle,
  questionBody: "",
  questionTags,
  upVote: Array(votes).fill("id"),
  downVote: [],
  answer: Array(answers).fill({}),
});
const questions = [
  question("Centre a div", ["CSS", "html"], 1, 0),
  question("Effect runs twice", ["react.js"], 5, 2),
  question("Style a react div", ["css"], 3, 1),
];
const titles = (options) =>
  selectQuestions(questions, options).map((q) => q.questionTitle);

test("search needs every word and ignores case", () => {
  assert.deepEqual(titles({ search: "DIV react" }), ["Style a react div"]);
  assert.equal(titles({ search: "  " }).length, 3);
});

test("filters by whole tag and sorts", () => {
  assert.deepEqual(titles({ tag: "css", sort: "top" }), [
    "Style a react div",
    "Centre a div",
  ]);
  assert.deepEqual(titles({ tag: "react" }), []);
  assert.deepEqual(titles({ sort: "unanswered" }), ["Centre a div"]);
});

test("counts and parses tags", () => {
  assert.deepEqual(countTags(questions)[0], ["css", 2]);
  assert.deepEqual(parseTags(" css, html  js "), ["css", "html", "js"]);
});

test("splits posts into text, inline code and blocks", () => {
  assert.deepEqual(parsePost("Use `a` here:\n```js\nlet a;\n```"), [
    { type: "text", value: "Use " },
    { type: "code", value: "a" },
    { type: "text", value: " here:" },
    { type: "block", value: "let a;" },
  ]);
  assert.equal(plainText("Run `a`.\n\n```\nb\n```\n\nc"), "Run a. b c");
  assert.deepEqual(parsePost("``` open"), [{ type: "text", value: "``` open" }]);
});

test("formats relative times", () => {
  assert.equal(timeAgo(0, 30_000), "just now");
  assert.equal(timeAgo(0, 2 * 3600_000), "2 hours ago");
});
