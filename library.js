// Edit this file to add things to the hub.
// type: "quiz" or "notes". file: path to the HTML file in the repo.
// A subject with chapters uses chapters:[{name, items:[...]}]. Without chapters, use items:[...] directly.
window.LIBRARY = [
  { name: "Anatomy", items: [] },
  { name: "Biochemistry", items: [
    { title: "Chapter quizzes", type: "quiz", file: "quizzes/biochemistry-chapter-quizzes.html" }
  ]},
  { name: "Physiology", items: [
    { title: "MCQ bank (midterm)", type: "quiz", file: "quizzes/physiology-mcq-bank.html" },
    { title: "Quiz, weeks 1–7", type: "quiz", file: "quizzes/physiology-quiz-weeks-1-7.html" }
  ]},
  { name: "Histology", items: [] },
  { name: "Immunology", items: [
    { title: "Abbas Ch. 1–7 quiz", type: "quiz", file: "quizzes/immunology-abbas-ch-1-7.html" }
  ]},
  { name: "Microbiology", items: [
    { title: "Weeks 1–7 quiz", type: "quiz", file: "quizzes/microbiology-weeks-1-7.html" }
  ]},
  { name: "Imaging", items: [] },
  { name: "Professional development", items: [
    { title: "Professional Development III quiz", type: "quiz", file: "quizzes/professional-development-iii-quiz.html" }
  ]},
  { name: "Georgian", items: [] }
];
