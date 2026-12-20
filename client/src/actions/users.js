import * as api from "../api";
import { loadSession, saveSession } from "../utils/session";

export const fetchAllUsers = () => async (dispatch) => {
  dispatch({ type: "FETCH_USERS_START" });
  try {
    const { data } = await api.getAllUsers();
    dispatch({ type: "FETCH_USERS_DONE", payload: data });
  } catch (error) {
    dispatch({ type: "FETCH_USERS_FAILED", payload: error.message });
  }
};

export const updateProfile = (id, updateData) => async (dispatch) => {
  const { data } = await api.updateProfile(id, updateData);
  const session = loadSession();
  if (session) {
    saveSession({ ...session, result: { ...session.result, ...data } });
  }
  dispatch({ type: "UPDATE_PROFILE", payload: data });
};
