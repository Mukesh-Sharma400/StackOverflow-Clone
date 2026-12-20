// Spots keyboard mashing such as "Gggggg" or "djfgnjdfng". Real questions often
// hold code and short names such as "npm" or "px", so a post only counts as
// gibberish when most of its words look wrong.

const VOWELS = /[aeiouy]/;
const SAME_LETTER_3 = /(\p{L})\1\1/u;

const prose = (text) =>
  text
    .replace(/```[\s\S]*?(```|$)/g, " ") // code blocks
    .replace(/`[^`]*`/g, " ") // inline code
    .replace(/\bhttps?:\/\/\S+/g, " "); // links

const isOdd = (word) =>
  !VOWELS.test(word) || SAME_LETTER_3.test(word) || word.length > 20;

/** True when text has no real words, or when most of its words look mashed. */
export function isGibberish(text) {
  const rest = prose(text.toLowerCase());
  const words = rest.match(/\p{L}+/gu) ?? [];
  // A post that is all code is fine. One with no letters at all isn't.
  if (words.length === 0) return rest.trim() === text.trim().toLowerCase();
  // Only words in the Latin alphabet are checked
  const latin = words.filter((word) => /^[a-z]+$/.test(word));
  return latin.filter(isOdd).length * 2 > latin.length;
}
