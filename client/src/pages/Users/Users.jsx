import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchAllUsers } from "../../actions/users";
import Avatar from "../../components/Avatar/Avatar";
import DataState from "../../components/DataState/DataState";
import { timeAgo } from "../../utils/format";

const Users = () => {
  const { data, error } = useSelector((state) => state.users);
  const dispatch = useDispatch();

  return (
    <>
      <h1>Users</h1>
      {data ? (
        <ul className="grid">
          {data.map((user) => (
            <li key={user._id}>
              <Link to={`/Users/${user._id}`} className="user-card">
                <Avatar name={user.name} size={44} />
                <span>
                  <strong>{user.name}</strong>
                  <span className="muted">joined {timeAgo(user.joinedOn)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <DataState error={error} onRetry={() => dispatch(fetchAllUsers())} />
      )}
    </>
  );
};

export default Users;
