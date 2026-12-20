import { combineReducers } from "@reduxjs/toolkit";
import currentUser from "./currentUser";
import questions from "./questions";
import users from "./users";

export default combineReducers({ currentUser, questions, users });
