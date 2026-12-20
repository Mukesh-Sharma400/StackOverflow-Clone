import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";
import app from "./app.js";
import User from "./models/auth.js";

process.env.JWT_SECRET = "test-secret";

let mongo, server, owner, other, question;

const call = async (method, path, { token, body } = {}) => {
  const res = await fetch(`http://localhost:${server.address().port}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  });
  return { status: res.status, data: await res.json() };
};

const signUp = (name) =>
  call("POST", "/user/signup", {
    body: { name, email: `${name}@example.com`, password: "passw0rd" },
  });

const currentQuestion = async () =>
  (await call("GET", "/questions/get")).data.find(
    ({ _id }) => _id === question._id
  );

before(async () => {
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
  await User.init();
  server = app.listen(0);
  owner = (await signUp("owner")).data;
  other = (await signUp("other")).data;
  question = (
    await call("POST", "/questions/Ask", {
      token: owner.token,
      body: {
        questionTitle: "Title",
        questionBody: "Body",
        questionTags: ["CSS", "css", " html "],
        userPosted: "someone else",
        upVote: ["fake"],
      },
    })
  ).data;
});

after(async () => {
  server.close();
  await mongoose.disconnect();
  await mongo.stop();
});

test("never returns password hashes", async () => {
  const login = await call("POST", "/user/login", {
    body: { email: "owner@example.com", password: "passw0rd" },
  });
  const update = await call("PATCH", `/user/update/${owner.result._id}`, {
    token: owner.token,
    body: { name: "owner", about: "Hi", tags: [] },
  });
  const users = await call("GET", "/user/getAllUsers");
  assert.equal(login.status, 200);
  assert.equal(update.data.about, "Hi");
  assert.ok(!JSON.stringify([owner, login, update, users]).includes("$2"));
  assert.ok(!("email" in users.data[0]));
});

test("rejects bad sign-ups and log-ins", async () => {
  const post = async (path, body) =>
    (await call("POST", `/user/${path}`, { body })).status;
  const email = "owner@example.com";
  assert.equal((await signUp("owner")).status, 409);
  assert.equal(
    await post("signup", { name: "a", email: "a@b.co", password: "short1" }),
    400
  );
  assert.equal(await post("login", { email, password: "wrong" }), 401);
  assert.equal(
    await post("login", { email: { $gt: "" }, password: "passw0rd" }),
    400
  );
});

test("answers 401 when the token is missing or invalid", async () => {
  const path = `/questions/vote/${question._id}`;
  const body = { value: "upVote" };
  assert.equal((await call("PATCH", path, { body })).status, 401);
  assert.equal((await call("PATCH", path, { body, token: "x" })).status, 401);
});

test("takes the author and votes from the server, not the request", () => {
  assert.equal(question.userPosted, "owner");
  assert.deepEqual(question.upVote, []);
  assert.deepEqual(question.questionTags, ["css", "html"]);
});

test("votes toggle and switch", async () => {
  const vote = async (value) => {
    await call("PATCH", `/questions/vote/${question._id}`, {
      token: other.token,
      body: { value },
    });
    const { upVote, downVote } = await currentQuestion();
    return [upVote.length, downVote.length];
  };
  assert.deepEqual(await vote("upVote"), [1, 0]);
  assert.deepEqual(await vote("downVote"), [0, 1]);
  assert.deepEqual(await vote("downVote"), [0, 0]);
});

test("only the author can delete an answer, and the count stays right", async () => {
  const { data } = await call("PATCH", `/answer/post/${question._id}`, {
    token: other.token,
    body: { answerBody: "Answer", noOfAnswers: 99 },
  });
  assert.equal(data.noOfAnswers, 1);

  const remove = async (token) =>
    (
      await call("PATCH", `/answer/delete/${question._id}`, {
        token,
        body: { answerId: data.answer[0]._id },
      })
    ).status;
  assert.equal(await remove(owner.token), 403);
  assert.equal(await remove(other.token), 200);
  assert.equal((await currentQuestion()).noOfAnswers, 0);
});

test("only the owner can edit a profile", async () => {
  const { status } = await call("PATCH", `/user/update/${owner.result._id}`, {
    token: other.token,
    body: { name: "hacked", tags: [] },
  });
  assert.equal(status, 403);
});

test("only the owner can delete a question", async () => {
  const remove = async (id, token) =>
    (await call("DELETE", `/questions/delete/${id}`, { token })).status;
  assert.equal(await remove("not-an-id", owner.token), 404);
  assert.equal(await remove(question._id, other.token), 403);
  assert.equal(await remove(question._id, owner.token), 200);
  assert.equal(await currentQuestion(), undefined);
});
