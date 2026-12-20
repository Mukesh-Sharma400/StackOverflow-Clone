# Stack Overflow Clone

![Stack Overflow Clone](./thumbnail.jpg)

## Description

A question and answer site in the style of Stack Overflow, built on the MERN stack. A learning project, not affiliated with Stack Overflow.

Live site: https://stack-overflow-clone-omega-three.vercel.app

![The question list](./screenshot.png)

## Features

- Sign up, log in and edit your profile.
- Ask questions, post answers, and delete your own.
- Upvote and downvote questions.
- Search questions, browse by tag, and sort by newest, top voted or unanswered.
- Format code in posts with backticks.
- Responsive layout that works with a keyboard and screen readers.

## Technologies Used

- **Client:** [React](https://react.dev/), [Redux Toolkit](https://redux-toolkit.js.org/), [React Router](https://reactrouter.com/), [Axios](https://axios-http.com/), [Vite](https://vite.dev/)
- **Server:** [Node.js](https://nodejs.org/), [Express](https://expressjs.com/), [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/), JSON Web Tokens

## Getting Started

You need [Node.js](https://nodejs.org/) 26.

1. Clone the repository and install both parts:

   ```bash
   git clone https://github.com/Mukesh-Sharma400/StackOverflow-Clone.git
   cd StackOverflow-Clone
   npm install --prefix server
   npm install --prefix client
   ```

2. Start the API. The demo uses a temporary in-memory database with sample data, so MongoDB isn't needed. The first run downloads a MongoDB binary.

   ```bash
   cd server
   npm run demo
   ```

   To use your own database, copy `server/.env.example` to `server/.env`, fill it in, and run `npm run dev` instead.

3. In a second terminal, start the client, then open http://localhost:3000:

   ```bash
   cd client
   npm start
   ```

The sample logins are in `server/demo.js`.

## Checks

```bash
npm test --prefix server
npm test --prefix client
npm run lint --prefix client
```

## Deployment

- **Client:** Vercel, configured in `client/vercel.json`. Import the repository and set Root Directory to `client`. Set `VITE_API_URL` to use a different API.
- **Server:** any Node.js host. Set `CONNECTION_URL` and `JWT_SECRET`, and start it with `npm start`.

## Author

[Mukesh Sharma](https://mukesh-sharma.vercel.app/)
