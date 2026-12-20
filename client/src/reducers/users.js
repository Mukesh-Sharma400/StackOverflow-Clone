const initialState = { data: null, error: null };

const usersReducer = (state = initialState, action) => {
  switch (action.type) {
    case "FETCH_USERS_START":
      return { ...state, error: null };
    case "FETCH_USERS_DONE":
      return { data: action.payload, error: null };
    case "FETCH_USERS_FAILED":
      return { ...state, error: action.payload };
    case "UPDATE_PROFILE":
      return {
        ...state,
        data:
          state.data?.map((user) =>
            user._id === action.payload._id ? action.payload : user
          ) ?? null,
      };
    default:
      return state;
  }
};

export default usersReducer;
