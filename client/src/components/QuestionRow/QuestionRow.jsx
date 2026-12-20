import { Link } from "react-router-dom";
import { plainText, plural, timeAgo } from "../../utils/format";
import { score, tagLink } from "../../utils/questions";

const QuestionRow = ({ question }) => {
  const answers = question.answer.length;

  return (
    <li className="question-row">
      <div className="question-stats">
        <span>{plural(score(question), "vote")}</span>
        <span className={answers > 0 ? "has-answers" : undefined}>
          {plural(answers, "answer")}
        </span>
      </div>
      <div>
        <h2>
          <Link to={`/Questions/${question._id}`}>{question.questionTitle}</Link>
        </h2>
        <p className="excerpt">{plainText(question.questionBody)}</p>
        <div className="question-meta">
          <div className="tags">
            {[...new Set(question.questionTags)].filter(Boolean).map((tag) => (
              <Link key={tag} to={tagLink(tag)} className="tag">
                {tag}
              </Link>
            ))}
          </div>
          <span className="muted">
            <Link to={`/Users/${question.userId}`}>{question.userPosted}</Link>{" "}
            asked {timeAgo(question.askedOn)}
          </span>
        </div>
      </div>
    </li>
  );
};

export default QuestionRow;
