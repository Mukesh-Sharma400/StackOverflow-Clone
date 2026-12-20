import { useEffect } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import Sidebar from "../Sidebar/Sidebar";

const LINKS = [
  ["/", "Home"],
  ["/Questions", "Questions"],
  ["/Tags", "Tags"],
  ["/Users", "Users"],
];

/** Page frame. "plain" leaves out the side columns, for form pages. */
const Layout = ({ plain = false }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      {plain ? (
        <main className="plain">
          <Outlet />
        </main>
      ) : (
        <div className="columns">
          <nav className="side-nav" aria-label="Main">
            {LINKS.map(([to, label]) => (
              <NavLink key={to} to={to}>
                {label}
              </NavLink>
            ))}
          </nav>
          <main>
            <Outlet />
          </main>
          <Sidebar />
        </div>
      )}
      <footer className="footer">
        <p>
          Made by <a href="https://mukesh-sharma.vercel.app/">Mukesh Sharma</a>.
          A learning project, not affiliated with Stack Overflow.
        </p>
      </footer>
    </>
  );
};

export default Layout;
