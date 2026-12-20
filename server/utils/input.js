export class InputError extends Error {
  status = 400;
}

/**
 * Reads a trimmed string from a request body. Rejecting other types also stops
 * query operators such as { "$gt": "" } from reaching MongoDB.
 */
export function readText(body, field, { label, max, required = true }) {
  const value = body?.[field] ?? "";
  if (typeof value !== "string") throw new InputError(`${label} must be text`);
  const text = value.trim();
  if (required && !text) throw new InputError(`${label} is required`);
  if (text.length > max) {
    throw new InputError(`${label} must be ${max} characters or fewer`);
  }
  return text;
}

/** Lowercased, de-duplicated tags. */
export function readTags(value, { min = 0, max }) {
  const list = Array.isArray(value) ? value : [];
  const tags = [
    ...new Set(list.map((tag) => String(tag).trim().toLowerCase())),
  ].filter(Boolean);
  if (tags.length < min) throw new InputError("Add at least one tag");
  if (tags.length > max) throw new InputError(`Use ${max} tags or fewer`);
  if (tags.some((tag) => tag.length > 35)) {
    throw new InputError("Tags must be 35 characters or fewer");
  }
  return tags;
}
