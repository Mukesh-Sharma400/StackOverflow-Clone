// Apart from the fetch, these reject with a displayable Error so the page that
// started the action can show what went wrong.
import * as api from "../api";

export const fetchAllQuestions = () => async (dispatch) => {
  dispatch({ type: "FETCH_QUESTIONS_START" });
  try {
    const { data } = await api.getAllQuestions();
    dispatch({ type: "FETCH_QUESTIONS_DONE", payload: data });
  } catch (error) {
    dispatch({ type: "FETCH_QUESTIONS_FAILED", payload: error.message });
  }
};

const thenRefresh = (request) => async (dispatch) => {
  const { data } = await request;
  await dispatch(fetchAllQuestions());
  return data;
};

export const askQuestion = (question) => thenRefresh(api.postQuestion(question));
export const deleteQuestion = (id) => thenRefresh(api.deleteQuestion(id));
export const voteQuestion = (id, value) =>
  thenRefresh(api.voteQuestion(id, value));
export const postAnswer = (id, body) => thenRefresh(api.postAnswer(id, body));
export const deleteAnswer = (id, answerId) =>
  thenRefresh(api.deleteAnswer(id, answerId));
