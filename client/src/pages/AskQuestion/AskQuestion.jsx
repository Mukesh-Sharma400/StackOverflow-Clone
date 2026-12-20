import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import { askQuestion } from "../../actions/question";
import { parseTags } from "../../utils/questions";

const AskQuestion = () => {
  const user = useSelector((state) => state.currentUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (!user) {
    return <Navigate to="/Auth" replace state={{ from: "/AskQuestion" }} />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const questionTags = parseTags(form.get("tags"));
    if (questionTags.length > 5) return setError("Use 5 tags or fewer");

    setError("");
    setBusy(true);
    try {
      const question = await dispatch(
        askQuestion({
          questionTitle: form.get("title"),
          questionBody: form.get("body"),
          questionTags,
        })
      );
      navigate(`/Questions/${question._id}`);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <>
      <h1>Ask a question</h1>
      <form className="form card" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="title">Title</label>
          <p id="title-hint">
            Be specific, as if you were asking another person. At least 15
            characters.
          </p>
          <input
            id="title"
            name="title"
            required
            minLength={15}
            maxLength={150}
            aria-describedby="title-hint"
            placeholder="e.g. How do I find the index of an element in an array?"
          />
        </div>
        <div className="field">
          <label htmlFor="body">Body</label>
          <p id="body-hint">
            Include everything someone needs to answer. Use `backticks` for
            code, or ``` on its own line around longer code. At least 30
            characters.
          </p>
          <textarea
            id="body"
            name="body"
            rows="12"
            required
            minLength={30}
            maxLength={30000}
            aria-describedby="body-hint"
          />
        </div>
        <div className="field">
          <label htmlFor="tags">Tags</label>
          <p id="tags-hint">Up to 5 tags, separated by spaces.</p>
          <input
            id="tags"
            name="tags"
            required
            aria-describedby="tags-hint"
            placeholder="e.g. javascript arrays"
          />
        </div>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="btn" disabled={busy}>
          {busy ? "Posting…" : "Post your question"}
        </button>
      </form>
    </>
  );
};

export default AskQuestion;
