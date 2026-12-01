// English Quest — Grade 7 Unit data (separate from units-data.js which is Grade 5)
// Add a new unit's content by filling in title / vocabulary / grammar / exercises below —
// Lessons (Grade 7) and Unit (Grade 7) pages both read from this list automatically.
//
// status: "not-started" | "in-progress" | "completed"
// vocabulary / grammar / exercises: relative URL to the real page for that
// unit's activity, or null if that activity isn't built yet (shows as
// "Sắp có nội dung" / coming soon on the Unit page).

const EQ_UNITS = [
  {
    id: 1,
    title: "Hobbies",
    status: "in-progress",
    vocabulary: "vocabulary-g7.html?unit=g7-unit1",
    grammar: "unit1-grammar-g7.html",
    exercises: "unit1-exercises-g7.html",
  },
  { id: 2, title: "Healthy Living", status: "in-progress", vocabulary: "vocabulary-g7.html?unit=g7-unit2", grammar: "unit2-grammar-g7.html", exercises: "unit2-exercises-g7.html" },
  { id: 3, title: "Community Service", status: "in-progress", vocabulary: "vocabulary-g7.html?unit=g7-unit3", grammar: "unit3-grammar-g7.html", exercises: "unit3-exercises-g7.html" },
  { id: 4, title: "Music And Arts", status: "in-progress", vocabulary: "vocabulary-g7.html?unit=g7-unit4", grammar: "unit4-grammar-g7.html", exercises: "unit4-exercises-g7.html" },
  { id: 5, title: "Food And Drink", status: "in-progress", vocabulary: "vocabulary-g7.html?unit=g7-unit5", grammar: "unit5-grammar-g7.html", exercises: "unit5-exercises-g7.html" },
  { id: 6, title: "A Visit To A School", status: "not-started", vocabulary: null, grammar: null, exercises: null },
  { id: 7, title: "Traffic", status: "not-started", vocabulary: null, grammar: null, exercises: null },
  { id: 8, title: "Films", status: "not-started", vocabulary: null, grammar: null, exercises: null },
  { id: 9, title: "Festivals Around The World", status: "not-started", vocabulary: null, grammar: null, exercises: null },
  { id: 10, title: "Energy Sources", status: "not-started", vocabulary: null, grammar: null, exercises: null },
  { id: 11, title: "Travelling In The Future", status: "not-started", vocabulary: null, grammar: null, exercises: null },
  { id: 12, title: "English-Speaking Countries", status: "not-started", vocabulary: null, grammar: null, exercises: null },
];

const EQ_STATUS_LABEL = {
  "not-started": "Chưa học",
  "in-progress": "Đang học",
  "completed": "Đã hoàn thành",
};
