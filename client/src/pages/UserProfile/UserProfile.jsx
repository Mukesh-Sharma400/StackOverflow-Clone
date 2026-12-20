import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { fetchAllUsers } from "../../actions/users";
import Avatar from "../../components/Avatar/Avatar";
import DataState from "../../components/DataState/DataState";
import { timeAgo } from "../../utils/format";
import { tagLink } from "../../utils/questions";
import NotFound from "../NotFound";
import EditProfileForm from "./EditProfileForm";

const UserProfile = () => {
  const { id } = useParams();
  const { data: users, error } = useSelector((state) => state.users);
  const questions = useSelector((state) => state.questions.data);
  const currentUser = useSelector((state) => state.currentUser);
  const dispatch = useDispatch();
  const [editing, setEditing] = useState(false);

  if (!users) {
    return (
      <DataState error={error} onRetry={() => dispatch(fetchAllUsers())} />
    );
  }
  const profile = users.find(({ _id }) => _id === id);
  if (!profile) return <NotFound what="User" />;

  const isOwn = currentUser?._id === id;
  const asked = questions?.filter(({ userId }) => userId === id) ?? [];

  return (
    <>
      <div className="profile-head">
        <Avatar name={profile.name} size={96} />
        <div>
          <h1>{profile.name}</h1>
          <p className="muted">joined {timeAgo(profile.joinedOn)}</p>
        </div>
        {isOwn && !editing && (
          <button
            type="button"
            className="btn btn-light"
            onClick={() => setEditing(true)}
          >
            Edit profile
          </button>
        )}
      </div>

      {isOwn && editing ? (
        <EditProfileForm profile={profile} onClose={() => setEditing(false)} />
      ) : (
        <>
          <h2>About</h2>
          <p className="about">{profile.about || "No bio yet."}</p>
          <h2>Watched tags</h2>
          {profile.tags.length > 0 ? (
            <div className="tags">
              {[...new Set(profile.tags)].filter(Boolean).map((tag) => (
                <Link key={tag} to={tagLink(tag)} className="tag">
                  {tag}
                </Link>
              ))}
            </div>
          ) : (
            <p>No watched tags.</p>
          )}
          <h2>Questions</h2>
          {asked.length > 0 ? (
            <ul className="plain-list">
              {asked.map(({ _id, questionTitle }) => (
                <li key={_id}>
                  <Link to={`/Questions/${_id}`}>{questionTitle}</Link>
                </li>
              ))}
            </ul>
          ) : (
            <p>No questions asked.</p>
          )}
        </>
      )}
    </>
  );
};

export default UserProfile;
