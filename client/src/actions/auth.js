import * as api from "../api";
import { clearSession, saveSession } from "../utils/session";
import { fetchAllUsers } from "./users";

const startSession = (request) => async (dispatch) => {
  const { data } = await request;
  saveSession(data);
  dispatch({ type: "LOGIN", payload: data });
};

export const login = (authData) => startSession(api.logIn(authData));

export const signup = (authData) => async (dispatch) => {
  await dispatch(startSession(api.signUp(authData)));
  dispatch(fetchAllUsers());
};

export const logout = () => (dispatch) => {
  clearSession();
  dispatch({ type: "LOGOUT" });
};
