import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchAllQuestions } from "../../actions/question";
import DataState from "../../components/DataState/DataState";
import { plural } from "../../utils/format";
import { countTags, tagLink } from "../../utils/questions";

const Tags = () => {
  const { data, error } = useSelector((state) => state.questions);
  const dispatch = useDispatch();

  return (
    <>
      <h1>Tags</h1>
      <p>Pick a tag to see its questions.</p>
      {data ? (
        <ul className="grid">
          {countTags(data).map(([tag, count]) => (
            <li key={tag} className="tag-card">
              <Link to={tagLink(tag)} className="tag">
                {tag}
              </Link>
              <p className="muted">{plural(count, "question")}</p>
            </li>
          ))}
        </ul>
      ) : (
        <DataState
          error={error}
          onRetry={() => dispatch(fetchAllQuestions())}
        />
      )}
    </>
  );
};

export default Tags;
