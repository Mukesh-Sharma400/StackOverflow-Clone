import { Link } from "react-router-dom";

const NotFound = ({ what = "Page" }) => (
  <>
    <h1>{what} not found</h1>
    <p>
      It may have been deleted, or the link may be wrong.{" "}
      <Link to="/Questions">Browse all questions</Link>
    </p>
  </>
);

export default NotFound;
