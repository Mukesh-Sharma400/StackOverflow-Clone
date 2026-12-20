const initialState = { data: null, error: null };

const questionsReducer = (state = initialState, action) => {
  switch (action.type) {
    case "FETCH_QUESTIONS_START":
      return { ...state, error: null };
    case "FETCH_QUESTIONS_DONE":
      return { data: action.payload, error: null };
    case "FETCH_QUESTIONS_FAILED":
      return { ...state, error: action.payload };
    default:
      return state;
  }
};

export default questionsReducer;
