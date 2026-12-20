// Sample members, questions and answers, used by demo.js and reset.js.
// Times are hours before the data is added, so the site always looks recent.

export const users = [
  {
    name: "Asha Rao",
    email: "asha@example.com",
    about:
      "Frontend developer in Pune. I like small components and fast pages.",
    tags: ["react.js", "css", "javascript"],
    joined: 9000,
  },
  {
    name: "Ben Carter",
    email: "ben@example.com",
    about: "Backend work with Node.js and MongoDB. Usually found reading logs.",
    tags: ["node.js", "mongodb", "express.js"],
    joined: 7200,
  },
  {
    name: "Chen Wei",
    email: "chen@example.com",
    about: "Learning web development, one bug at a time.",
    tags: ["javascript", "html"],
    joined: 900,
  },
  {
    name: "Divya Menon",
    email: "divya@example.com",
    about: "Full stack developer. Writes tests before coffee.",
    tags: ["typescript", "testing", "react.js"],
    joined: 6100,
  },
  {
    name: "Elena Costa",
    email: "elena@example.com",
    about: "Designer who codes. CSS layout is my favourite puzzle.",
    tags: ["css", "html", "accessibility"],
    joined: 4300,
  },
  {
    name: "Farhan Ali",
    email: "farhan@example.com",
    about: "Student building side projects with the MERN stack.",
    tags: ["mongodb", "react.js"],
    joined: 300,
  },
];

// author and answer authors are positions in users
export const questions = [
  {
    author: 0,
    title: "Why does useEffect run twice in development?",
    body: 'My effect logs twice when the page loads:\n\n```\nuseEffect(() => {\n  console.log("mounted");\n}, []);\n```\n\nIt only happens with `npm run dev`. Is something wrong with my component?',
    tags: ["react.js", "javascript"],
    asked: 30,
    up: [1, 2, 3, 5],
    answers: [
      {
        author: 3,
        hours: 27,
        body: "That is `StrictMode`. In development React mounts every component, unmounts it and mounts it again, to show effects that don't clean up after themselves. A production build runs the effect once.\n\nIf the second run causes a problem, return a cleanup function from the effect instead of turning `StrictMode` off.",
      },
    ],
  },
  {
    author: 2,
    title: "How do I centre a div vertically and horizontally?",
    body: "I have tried `margin: auto`, but it only centres the box from side to side. The parent is the full height of the page.",
    tags: ["css", "html"],
    asked: 5,
    up: [4],
    answers: [
      {
        author: 4,
        hours: 4,
        body: "Make the parent a grid and centre its content:\n\n```\n.parent {\n  display: grid;\n  place-items: center;\n  min-height: 100vh;\n}\n```\n\n`margin: auto` only works vertically inside a flex or grid container.",
      },
      {
        author: 0,
        hours: 3,
        body: "Flexbox works too: `display: flex; align-items: center; justify-content: center;` on the parent. Grid is shorter when there is only one child.",
      },
    ],
  },
  {
    author: 5,
    title: "Return only some fields from a Mongoose query",
    body: "`User.find()` also returns the password hash, and I send the result straight to the browser. How can I leave the password out?",
    tags: ["mongodb", "node.js", "mongoose"],
    asked: 50,
    up: [0, 1],
    answers: [
      {
        author: 1,
        hours: 48,
        body: 'Pass a projection: `User.find().select("-password")`. Better still, add `select: false` to the password field in the schema, so it is left out of every query unless you ask for it with `.select("+password")`.',
      },
    ],
  },
  {
    author: 1,
    title: "What is the difference between PUT and PATCH?",
    body: "I'm designing a REST API for user profiles. Some tutorials use PUT to update a profile and others use PATCH. Which one should I use when only the name changes?",
    tags: ["rest", "api", "http"],
    asked: 120,
    up: [3, 5],
    answers: [
      {
        author: 3,
        hours: 110,
        body: "PUT replaces the whole resource with what you send, so fields you leave out are expected to be cleared. PATCH changes only the fields you send. For updating just the name, PATCH is the better fit.",
      },
    ],
  },
  {
    author: 2,
    title: "Why is my fetch call returning a Promise instead of data?",
    body: 'I wrote this and `data` logs as `Promise { <pending> }`:\n\n```\nconst data = fetch("/api/users").then((res) => res.json());\nconsole.log(data);\n```\n\nHow do I get the actual list of users?',
    tags: ["javascript", "fetch", "async"],
    asked: 2,
    up: [],
    answers: [],
  },
  {
    author: 3,
    title: "How do I test a React component that fetches data?",
    body: "My component loads a list of products from an API in an effect. In my tests it either hits the real API or never shows the list. What is the usual way to test this with Testing Library?",
    tags: ["react.js", "testing", "javascript"],
    asked: 75,
    up: [0, 4],
    answers: [
      {
        author: 0,
        hours: 70,
        body: 'Mock the network rather than the component. Replace `fetch` with a stub that returns your sample products, then wait for the list with `await screen.findByText("Desk lamp")`. The `find` queries retry until the text appears, so you don\'t need timers.',
      },
    ],
  },
  {
    author: 4,
    title: "How can I make a sticky header that stays at the top?",
    body: "My header scrolls away with the page. I want it to stay at the top while the content scrolls underneath, without JavaScript if possible.",
    tags: ["css", "html"],
    asked: 200,
    up: [2],
    answers: [
      {
        author: 2,
        hours: 190,
        body: "Use `position: sticky; top: 0;` on the header, and give it a background so content doesn't show through. It stops working if a parent has `overflow: hidden`, so check that first.",
      },
    ],
  },
  {
    author: 5,
    title: "Should I store a JWT in localStorage or a cookie?",
    body: "My login API returns a token. Most tutorials save it in `localStorage`, but I have also read that this is unsafe. What are the trade-offs for a small MERN app?",
    tags: ["jwt", "security", "authentication"],
    asked: 14,
    up: [1, 3],
    answers: [
      {
        author: 1,
        hours: 12,
        body: "Any script on the page can read `localStorage`, so one XSS bug leaks the token. An `HttpOnly` cookie can't be read by scripts, but then you need to protect against CSRF, for example with `SameSite=Lax` and checking the origin. For a small app either is fine if you also keep tokens short-lived.",
      },
    ],
  },
  {
    author: 0,
    title: "How do I debounce a search box in React?",
    body: "Every key press in my search box sends a request. I'd like to wait until the user stops typing for about 300 ms. Is there a simple way without a library?",
    tags: ["react.js", "javascript", "performance"],
    asked: 40,
    up: [2, 5],
    answers: [
      {
        author: 3,
        hours: 38,
        body: "Keep the text in state and start a timer in an effect:\n\n```\nuseEffect(() => {\n  const timer = setTimeout(() => search(text), 300);\n  return () => clearTimeout(timer);\n}, [text]);\n```\n\nEach key press clears the previous timer, so the search only runs once typing stops.",
      },
    ],
  },
  {
    author: 2,
    title: "What does 'Cannot read properties of undefined' mean?",
    body: "My page crashes with `TypeError: Cannot read properties of undefined (reading 'map')` on this line:\n\n```\n{user.posts.map((post) => <Post key={post.id} {...post} />)}\n```\n\nThe posts show up after a second, so the data is there.",
    tags: ["javascript", "react.js"],
    asked: 9,
    up: [0],
    answers: [
      {
        author: 0,
        hours: 8,
        body: "On the first render the data hasn't arrived, so `user.posts` is `undefined`. Render nothing until it loads, for example `user.posts?.map(...)`, or start with an empty list in your state.",
      },
    ],
  },
  {
    author: 1,
    title: "How do I add an index to speed up a MongoDB query?",
    body: "Finding orders by customer and date has become slow now that the collection has about a million documents:\n\n```\nOrder.find({ customerId }).sort({ createdAt: -1 });\n```\n\nWhich index should I add?",
    tags: ["mongodb", "performance", "mongoose"],
    asked: 300,
    up: [5],
    answers: [],
  },
  {
    author: 4,
    title: "Is it fine to use a div as a button?",
    body: "A component library I use renders clickable `div` elements. They work with a mouse. Is there any reason to switch to real `button` elements?",
    tags: ["accessibility", "html"],
    asked: 60,
    up: [0, 3],
    answers: [
      {
        author: 3,
        hours: 55,
        body: "Yes. A `button` can be reached with Tab, works with Enter and Space, and is announced as a button by screen readers. A `div` gets none of that unless you add `role`, `tabindex` and key handlers yourself, and it's easy to miss one.",
      },
    ],
  },
];

/** The documents to add. ids are the ids the users were saved with. */
export function sampleQuestions(ids, hoursAgo) {
  return questions.map((question) => ({
    questionTitle: question.title,
    questionBody: question.body,
    questionTags: question.tags,
    userPosted: users[question.author].name,
    userId: ids[question.author],
    askedOn: hoursAgo(question.asked),
    upVote: question.up.map((i) => ids[i]),
    noOfAnswers: question.answers.length,
    answer: question.answers.map((answer) => ({
      answerBody: answer.body,
      userAnswered: users[answer.author].name,
      userId: ids[answer.author],
      answeredOn: hoursAgo(answer.hours),
    })),
  }));
}
