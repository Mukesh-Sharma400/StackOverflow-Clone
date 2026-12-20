import { isGibberish } from "./quality.js";

export class InputError extends Error {
  status = 400;
}

/**
 * Reads a trimmed string from a request body. Rejecting other types also stops
 * query operators such as { "$gt": "" } from reaching MongoDB.
 */
export function readText(
  body,
  field,
  { label, max, min = 0, required = true, words = false }
) {
  const value = body?.[field] ?? "";
  if (typeof value !== "string") throw new InputError(`${label} must be text`);
  const text = value.trim();
  if (required && !text) throw new InputError(`${label} is required`);
  if (text.length > max) {
    throw new InputError(`${label} must be ${max} characters or fewer`);
  }
  if (text && text.length < min) {
    throw new InputError(`${label} must be at least ${min} characters`);
  }
  if (words && text && isGibberish(text)) {
    throw new InputError(`${label} doesn't look like real words`);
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
  // Such as c++, c#, node.js or vue-router
  if (tags.some((tag) => !/^[\p{L}\d][\p{L}\d.+#-]*$/u.test(tag))) {
    throw new InputError(
      "Tags can only use letters, numbers and . + # -, with spaces between them"
    );
  }
  return tags;
}
