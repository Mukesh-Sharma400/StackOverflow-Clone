import axios from "axios";
import { loadSession } from "../utils/session";

const API = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ?? "https://stackoverflow-if40.onrender.com",
  timeout: 90_000, // the free host needs up to a minute to wake up
});

API.interceptors.request.use((req) => {
  const session = loadSession();
  if (session) req.headers.Authorization = `Bearer ${session.token}`;
  return req;
});

// Turns every failure into an Error whose message can be shown to the user.
API.interceptors.response.use(undefined, (error) => {
  const message =
    error.response?.data?.message ??
    (error.response
      ? "Something went wrong. Please try again."
      : "Can't reach the server. Check your connection and try again.");
  return Promise.reject(new Error(message, { cause: error }));
});

export const logIn = (authData) => API.post("/user/login", authData);
export const signUp = (authData) => API.post("/user/signup", authData);

export const postQuestion = (questionData) =>
  API.post("/questions/Ask", questionData);
export const getAllQuestions = () => API.get("/questions/get");
export const deleteQuestion = (id) => API.delete(`/questions/delete/${id}`);
export const voteQuestion = (id, value) =>
  API.patch(`/questions/vote/${id}`, { value });

export const postAnswer = (id, answerBody) =>
  API.patch(`/answer/post/${id}`, { answerBody });
export const deleteAnswer = (id, answerId) =>
  API.patch(`/answer/delete/${id}`, { answerId });

export const getAllUsers = () => API.get("/user/getAllUsers");
export const updateProfile = (id, updateData) =>
  API.patch(`/user/update/${id}`, updateData);
