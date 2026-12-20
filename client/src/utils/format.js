const UNITS = [
  ["year", 31536000],
  ["month", 2592000],
  ["day", 86400],
  ["hour", 3600],
  ["minute", 60],
];

const relative = new Intl.RelativeTimeFormat("en", { numeric: "always" });

export function timeAgo(date, now = Date.now()) {
  const seconds = (now - new Date(date)) / 1000;
  const unit = UNITS.find(([, size]) => seconds >= size);
  return unit
    ? relative.format(-Math.floor(seconds / unit[1]), unit[0])
    : "just now";
}

export const plural = (count, word) =>
  `${count.toLocaleString("en")} ${word}${count === 1 ? "" : "s"}`;

/** A post as plain text, for previews. */
export const plainText = (text) =>
  parsePost(text)
    .map(({ type, value }) => (type === "block" ? ` ${value} ` : value))
    .join("")
    .replace(/\s+/g, " ");

/**
 * Splits a post into { type: "text" | "code" | "block", value } parts:
 * ``` fences make blocks and single backticks make inline code.
 */
export function parsePost(text) {
  return text
    // Blank lines around a block go with it; the block has its own spacing.
    .split(/(?:\n*(```[\s\S]*?```)\n*)|(`[^`\n]+`)/)
    .filter(Boolean)
    .map((part) => {
      if (/^```[\s\S]*```$/.test(part) && part.length >= 6) {
        // Drops an optional language name after the opening fence.
        const value = part.slice(3, -3).replace(/^[\w+#-]*\n/, "");
        return { type: "block", value: value.replace(/\n$/, "") };
      }
      if (/^`[^`\n]+`$/.test(part)) {
        return { type: "code", value: part.slice(1, -1) };
      }
      return { type: "text", value: part };
    });
}
