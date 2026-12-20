import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { countTags, selectQuestions, tagLink } from "../../utils/questions";

const Sidebar = () => {
  const questions = useSelector((state) => state.questions.data);
  if (!questions?.length) return <aside className="sidebar" />;

  const unanswered = selectQuestions(questions, { sort: "unanswered" });

  return (
    <aside className="sidebar">
      {unanswered.length > 0 && (
        <section className="panel panel-yellow">
          <h2>Waiting for an answer</h2>
          <ul>
            {unanswered.slice(0, 5).map(({ _id, questionTitle }) => (
              <li key={_id}>
                <Link to={`/Questions/${_id}`}>{questionTitle}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section className="panel">
        <h2>Popular tags</h2>
        <div className="tags">
          {countTags(questions)
            .slice(0, 12)
            .map(([tag]) => (
              <Link key={tag} to={tagLink(tag)} className="tag">
                {tag}
              </Link>
            ))}
        </div>
      </section>
    </aside>
  );
};

export default Sidebar;
