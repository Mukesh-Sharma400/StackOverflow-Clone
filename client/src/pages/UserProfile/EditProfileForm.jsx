import { useState } from "react";
import { useDispatch } from "react-redux";
import { updateProfile } from "../../actions/users";
import { parseTags } from "../../utils/questions";

const EditProfileForm = ({ profile, onClose }) => {
  const dispatch = useDispatch();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setError("");
    setBusy(true);
    try {
      await dispatch(
        updateProfile(profile._id, {
          name: form.get("name"),
          about: form.get("about"),
          tags: parseTags(form.get("tags")),
        })
      );
      onClose();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <form className="form card" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="name">Display name</label>
        <input
          id="name"
          name="name"
          required
          maxLength={50}
          defaultValue={profile.name}
        />
      </div>
      <div className="field">
        <label htmlFor="about">About me</label>
        <textarea
          id="about"
          name="about"
          rows="6"
          maxLength={2000}
          defaultValue={profile.about}
        />
      </div>
      <div className="field">
        <label htmlFor="tags">Watched tags</label>
        <p id="tags-hint">Separate tags with spaces.</p>
        <input
          id="tags"
          name="tags"
          aria-describedby="tags-hint"
          defaultValue={profile.tags.join(" ")}
        />
      </div>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <div className="post-actions">
        <button type="submit" className="btn" disabled={busy}>
          Save profile
        </button>
        <button type="button" className="btn btn-light" onClick={onClose}>
          Cancel
        </button>
      </div>
    </form>
  );
};

export default EditProfileForm;
