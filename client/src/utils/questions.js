export const score = (question) =>
  question.upVote.length - question.downVote.length;

export const SORTS = {
  newest: { label: "Newest", compare: () => 0 }, // the API's own order
  top: { label: "Top voted", compare: (a, b) => score(b) - score(a) },
  unanswered: { label: "Unanswered", compare: () => 0 },
};

/** Filters by search text and tag, then sorts. Every search word must match. */
export function selectQuestions(questions, { search = "", tag = "", sort }) {
  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  const wantedTag = tag.toLowerCase();

  return questions
    .filter((question) => {
      const tags = question.questionTags.map((name) => name.toLowerCase());
      if (wantedTag && !tags.includes(wantedTag)) return false;
      if (sort === "unanswered" && question.answer.length > 0) return false;
      const text = [question.questionTitle, question.questionBody, ...tags]
        .join(" ")
        .toLowerCase();
      return words.every((word) => text.includes(word));
    })
    .sort((SORTS[sort] ?? SORTS.newest).compare);
}

/** [tag, number of questions] pairs, most used first. */
export function countTags(questions) {
  const counts = new Map();
  for (const { questionTags } of questions) {
    for (const tag of new Set(questionTags.map((name) => name.toLowerCase()))) {
      if (tag) counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

export const parseTags = (text) => text.split(/[\s,]+/).filter(Boolean);

export const tagLink = (tag) => `/Questions?tag=${encodeURIComponent(tag)}`;
