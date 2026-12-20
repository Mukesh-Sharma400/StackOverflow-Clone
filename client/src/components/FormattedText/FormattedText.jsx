import { parsePost } from "../../utils/format";

/** Post text with `inline` and ``` fenced ``` code. */
const FormattedText = ({ children }) => (
  <div className="post-text">
    {parsePost(children ?? "").map(({ type, value }, index) => {
      if (type === "code") return <code key={index}>{value}</code>;
      if (type === "block") {
        return (
          <pre key={index} tabIndex={0}>
            <code>{value}</code>
          </pre>
        );
      }
      return <span key={index}>{value}</span>;
    })}
  </div>
);

export default FormattedText;
