import { useDispatch, useSelector } from "react-redux";
import { Link, useSearchParams } from "react-router-dom";
import { fetchAllQuestions } from "../../actions/question";
import DataState from "../../components/DataState/DataState";
import QuestionRow from "../../components/QuestionRow/QuestionRow";
import { plural } from "../../utils/format";
import { SORTS, selectQuestions } from "../../utils/questions";

/** The question list. Home opens on the top voted, /Questions on the newest. */
const Questions = ({ home = false }) => {
  const { data, error } = useSelector((state) => state.questions);
  const dispatch = useDispatch();
  const [params, setParams] = useSearchParams();

  const search = params.get("q") ?? "";
  const tag = params.get("tag") ?? "";
  const sort = params.get("sort") ?? (home ? "top" : "newest");

  let title = home ? "Top questions" : "All questions";
  if (tag) title = `Questions tagged “${tag}”`;
  if (search) title = `Results for “${search}”`;

  const chooseSort = (value) =>
    setParams((current) => {
      current.set("sort", value);
      return current;
    });

  const questions = data && selectQuestions(data, { search, tag, sort });

  return (
    <>
      <div className="page-head">
        <h1>{title}</h1>
        <Link to="/AskQuestion" className="btn">
          Ask question
        </Link>
      </div>
      {!questions ? (
        <DataState error={error} onRetry={() => dispatch(fetchAllQuestions())} />
      ) : (
        <>
          <div className="list-head">
            <span>{plural(questions.length, "question")}</span>
            <div className="segments" role="group" aria-label="Sort questions">
              {Object.entries(SORTS).map(([value, { label }]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={sort === value}
                  onClick={() => chooseSort(value)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          {questions.length > 0 ? (
            <ul className="question-list">
              {questions.map((question) => (
                <QuestionRow key={question._id} question={question} />
              ))}
            </ul>
          ) : (
            <p className="notice">
              No questions here yet.{" "}
              <Link to="/AskQuestion">Ask the first one</Link>
            </p>
          )}
        </>
      )}
    </>
  );
};

export default Questions;
