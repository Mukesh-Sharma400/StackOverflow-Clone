import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import {
  deleteAnswer,
  deleteQuestion,
  fetchAllQuestions,
  postAnswer,
  voteQuestion,
} from "../../actions/question";
import downIcon from "../../assets/sort-down.svg";
import upIcon from "../../assets/sort-up.svg";
import Avatar from "../../components/Avatar/Avatar";
import ConfirmButton from "../../components/ConfirmButton/ConfirmButton";
import DataState from "../../components/DataState/DataState";
import FormattedText from "../../components/FormattedText/FormattedText";
import { plural, timeAgo } from "../../utils/format";
import { score, tagLink } from "../../utils/questions";
import NotFound from "../NotFound";

const Author = ({ id, name, children }) => (
  <div className="author">
    <span className="muted">{children}</span>
    <Link to={`/Users/${id}`}>
      <Avatar name={name} size={28} /> {name}
    </Link>
  </div>
);

const QuestionDetails = () => {
  const { id } = useParams();
  const { data, error: loadError } = useSelector((state) => state.questions);
  const user = useSelector((state) => state.currentUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [answer, setAnswer] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  if (!data) {
    return (
      <DataState
        error={loadError}
        onRetry={() => dispatch(fetchAllQuestions())}
      />
    );
  }
  const question = data.find(({ _id }) => _id === id);
  if (!question) return <NotFound what="Question" />;

  // Runs one change at a time and reports whether it worked.
  const run = async (action) => {
    setError("");
    setBusy(true);
    try {
      await dispatch(action());
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setBusy(false);
    }
  };

  const vote = (value) => {
    if (!user) return navigate("/Auth", { state: { from: pathname } });
    run(() => voteQuestion(id, value));
  };

  const handleAnswer = async (e) => {
    e.preventDefault();
    if (await run(() => postAnswer(id, answer))) setAnswer("");
  };

  const handleDelete = async () => {
    if (await run(() => deleteQuestion(id))) navigate("/Questions");
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError("Couldn't copy the link. Copy it from the address bar.");
    }
  };

  return (
    <>
      <div className="page-head">
        <h1>{question.questionTitle}</h1>
        <Link to="/AskQuestion" className="btn">
          Ask question
        </Link>
      </div>

      <article className="post">
        <div className="votes">
          <button
            type="button"
            aria-label="Upvote"
            aria-pressed={question.upVote.includes(user?._id)}
            disabled={busy}
            onClick={() => vote("upVote")}
          >
            <img src={upIcon} alt="" width="18" />
          </button>
          <strong aria-label={plural(score(question), "vote")}>
            {score(question)}
          </strong>
          <button
            type="button"
            aria-label="Downvote"
            aria-pressed={question.downVote.includes(user?._id)}
            disabled={busy}
            onClick={() => vote("downVote")}
          >
            <img src={downIcon} alt="" width="18" />
          </button>
        </div>
        <div>
          <FormattedText>{question.questionBody}</FormattedText>
          <div className="tags">
            {[...new Set(question.questionTags)].filter(Boolean).map((tag) => (
              <Link key={tag} to={tagLink(tag)} className="tag">
                {tag}
              </Link>
            ))}
          </div>
          <div className="post-foot">
            <div className="post-actions">
              <button type="button" className="link-btn" onClick={handleShare}>
                {copied ? "Link copied" : "Share"}
              </button>
              {user?._id === question.userId && (
                <ConfirmButton onConfirm={handleDelete} />
              )}
            </div>
            <Author id={question.userId} name={question.userPosted}>
              asked {timeAgo(question.askedOn)}
            </Author>
          </div>
        </div>
      </article>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      {question.answer.length > 0 && (
        <section>
          <h2>{plural(question.answer.length, "answer")}</h2>
          {question.answer.map((item) => (
            <article key={item._id} className="answer">
              <FormattedText>{item.answerBody}</FormattedText>
              <div className="post-foot">
                <div className="post-actions">
                  {user?._id === item.userId && (
                    <ConfirmButton
                      onConfirm={() => run(() => deleteAnswer(id, item._id))}
                    />
                  )}
                </div>
                <Author id={item.userId} name={item.userAnswered}>
                  answered {timeAgo(item.answeredOn)}
                </Author>
              </div>
            </article>
          ))}
        </section>
      )}

      <section>
        <h2>Your answer</h2>
        {user ? (
          <form className="form" onSubmit={handleAnswer}>
            <div className="field">
              <label htmlFor="answer">Answer</label>
              <p id="answer-hint">
                At least 20 characters. Use `backticks` for code, or ``` on its
                own line around longer code.
              </p>
              <textarea
                id="answer"
                rows="8"
                required
                minLength={20}
                maxLength={30000}
                aria-describedby="answer-hint"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
              />
            </div>
            <button type="submit" className="btn" disabled={busy}>
              Post your answer
            </button>
          </form>
        ) : (
          <p>
            <Link to="/Auth" state={{ from: pathname }}>
              Log in or sign up
            </Link>{" "}
            to post an answer.
          </p>
        )}
      </section>
    </>
  );
};

export default QuestionDetails;
