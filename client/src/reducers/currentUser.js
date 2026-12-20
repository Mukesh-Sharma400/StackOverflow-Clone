import { loadSession } from "../utils/session";

/** The logged-in user's public details, or null. */
const currentUserReducer = (
  state = loadSession()?.result ?? null,
  action
) => {
  switch (action.type) {
    case "LOGIN":
      return action.payload.result;
    case "UPDATE_PROFILE":
      return { ...state, ...action.payload };
    case "LOGOUT":
      return null;
    default:
      return state;
  }
};

export default currentUserReducer;
