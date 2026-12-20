import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { logout } from "../../actions/auth";
import logo from "../../assets/logo.png";
import searchIcon from "../../assets/search-solid.svg";
import Avatar from "../Avatar/Avatar";

const Navbar = () => {
  const user = useSelector((state) => state.currentUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  const query = new URLSearchParams(search).get("q") ?? "";

  const handleSearch = (e) => {
    e.preventDefault();
    const q = new FormData(e.currentTarget).get("q").trim();
    navigate(q ? `/Questions?q=${encodeURIComponent(q)}` : "/Questions");
  };

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Link to="/" className="topbar-logo">
          <img src={logo} alt="Stack Overflow" width="140" height="28" />
          <span>clone</span>
        </Link>
        {/* The key resets the field when the search in the URL changes. */}
        <form role="search" className="search" key={query} onSubmit={handleSearch}>
          <img src={searchIcon} alt="" width="16" />
          <input
            type="search"
            name="q"
            defaultValue={query}
            placeholder="Search questions"
            aria-label="Search questions"
          />
        </form>
        <div className="topbar-user">
          {user ? (
            <>
              <Link to={`/Users/${user._id}`} aria-label="Your profile">
                <Avatar name={user.name} />
              </Link>
              <button
                type="button"
                className="btn btn-light"
                onClick={() => dispatch(logout())}
              >
                Log out
              </button>
            </>
          ) : (
            <Link
              to="/Auth"
              state={{ from: pathname + search }}
              className="btn btn-light"
            >
              Log in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
