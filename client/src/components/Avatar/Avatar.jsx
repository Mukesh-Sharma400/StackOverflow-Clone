const COLORS = ["#a43e00", "#0a5c9e", "#2e6b34", "#7a3b8f", "#8a2846", "#4b5320"];

/** A user's initial on a colour that stays the same for that name. */
const Avatar = ({ name = "?", size = 32 }) => {
  const sum = [...name].reduce((total, char) => total + char.codePointAt(0), 0);
  return (
    <span
      className="avatar"
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.5,
        background: COLORS[sum % COLORS.length],
      }}
    >
      {[...name][0]?.toUpperCase()}
    </span>
  );
};

export default Avatar;
