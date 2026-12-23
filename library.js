// Edit this file to add things to the hub.
// type: "quiz" or "notes". file: path to the HTML file in the repo.
// A subject with chapters uses chapters:[{name, items:[...]}]. Without chapters, use items:[...] directly.
window.LIBRARY = [
  { name: "Anatomy", chapters: [
    { name: "Full quiz", items: [
      { title: "Question bank, weeks 7–16", type: "quiz", file: "quizzes/anatomy-weeks-7-16.html" }
    ]},
    { name: "By week", items: [
      { title: "Week 7 · GI development", type: "quiz", file: "quizzes/anatomy-weeks-7-16.html#wk=1" },
      { title: "Week 9 · Kidneys, ureters", type: "quiz", file: "quizzes/anatomy-weeks-7-16.html#wk=2" },
      { title: "Week 10 · Bladder, urethra", type: "quiz", file: "quizzes/anatomy-weeks-7-16.html#wk=3" },
      { title: "Week 11 · Endocrine, pharyngeal", type: "quiz", file: "quizzes/anatomy-weeks-7-16.html#wk=4" },
      { title: "Week 12 · Male genital", type: "quiz", file: "quizzes/anatomy-weeks-7-16.html#wk=5" },
      { title: "Week 13 · Female genital, breast", type: "quiz", file: "quizzes/anatomy-weeks-7-16.html#wk=6" },
      { title: "Week 14 · Perineum", type: "quiz", file: "quizzes/anatomy-weeks-7-16.html#wk=7" },
      { title: "Week 15 · Urogenital development", type: "quiz", file: "quizzes/anatomy-weeks-7-16.html#wk=8" },
      { title: "Week 16 · Vessels, nerves, lymph", type: "quiz", file: "quizzes/anatomy-weeks-7-16.html#wk=9" }
    ]}
  ]},
  { name: "Biochemistry", items: [
    { title: "Chapter quizzes", type: "quiz", file: "quizzes/biochemistry-chapter-quizzes.html" }
  ]},
  { name: "Physiology", items: [
    { title: "MCQ bank (midterm)", type: "quiz", file: "quizzes/physiology-mcq-bank.html" },
    { title: "Quiz, weeks 1–7", type: "quiz", file: "quizzes/physiology-quiz-weeks-1-7.html" }
  ]},
  { name: "Histology", items: [] },
  { name: "Immunology", chapters: [
    { name: "Full quiz", items: [
      { title: "Abbas Ch. 1–7 quiz", type: "quiz", file: "quizzes/immunology-abbas-ch-1-7.html" }
    ]},
    { name: "By chapter (Abbas, Basic Immunology)", items: [
      { title: "Chapter 1", type: "quiz", file: "quizzes/immunology-abbas-ch-1-7.html#ch=1" },
      { title: "Chapter 2", type: "quiz", file: "quizzes/immunology-abbas-ch-1-7.html#ch=2" },
      { title: "Chapter 3", type: "quiz", file: "quizzes/immunology-abbas-ch-1-7.html#ch=3" },
      { title: "Chapter 4", type: "quiz", file: "quizzes/immunology-abbas-ch-1-7.html#ch=4" },
      { title: "Chapter 5", type: "quiz", file: "quizzes/immunology-abbas-ch-1-7.html#ch=5" },
      { title: "Chapter 6", type: "quiz", file: "quizzes/immunology-abbas-ch-1-7.html#ch=6" },
      { title: "Chapter 7", type: "quiz", file: "quizzes/immunology-abbas-ch-1-7.html#ch=7" }
    ]}
  ]},
  { name: "Microbiology", chapters: [
    { name: "Full quizzes", items: [
      { title: "Weeks 1–7 quiz", type: "quiz", file: "quizzes/microbiology-weeks-1-7.html" },
      { title: "All chapters (pick your own)", type: "quiz", file: "quizzes/microbiology-by-chapter.html" }
    ]},
    { name: "By chapter", items: [
      { title: "1. Introduction to Microbiology", type: "quiz", file: "quizzes/microbiology-by-chapter.html#ch=1" },
      { title: "2. General Principles of Laboratory Diagnosis", type: "quiz", file: "quizzes/microbiology-by-chapter.html#ch=2" },
      { title: "3. Antimicrobial Vaccines", type: "quiz", file: "quizzes/microbiology-by-chapter.html#ch=3" },
      { title: "4. Bacterial Classification, Structure and Replication", type: "quiz", file: "quizzes/microbiology-by-chapter.html#ch=4" },
      { title: "5. Bacterial Metabolism and Genetics", type: "quiz", file: "quizzes/microbiology-by-chapter.html#ch=5" },
      { title: "6. Mechanisms of Bacterial Pathogenesis", type: "quiz", file: "quizzes/microbiology-by-chapter.html#ch=6" },
      { title: "7. Laboratory Diagnosis of Bacterial Diseases", type: "quiz", file: "quizzes/microbiology-by-chapter.html#ch=7" },
      { title: "8. Antibacterial Agents", type: "quiz", file: "quizzes/microbiology-by-chapter.html#ch=8" },
      { title: "9. Staphylococcus and Related Gram-Positive Cocci", type: "quiz", file: "quizzes/microbiology-by-chapter.html#ch=9" },
      { title: "10. Streptococcus and Enterococcus", type: "quiz", file: "quizzes/microbiology-by-chapter.html#ch=10" },
      { title: "11. Bacillus, Listeria, Corynebacterium", type: "quiz", file: "quizzes/microbiology-by-chapter.html#ch=11" },
      { title: "12. Mycobacterium and Related Acid-Fast Bacteria", type: "quiz", file: "quizzes/microbiology-by-chapter.html#ch=12" },
      { title: "13. Neisseria and Related Genera", type: "quiz", file: "quizzes/microbiology-by-chapter.html#ch=13" },
      { title: "14. Enterobacteriaceae", type: "quiz", file: "quizzes/microbiology-by-chapter.html#ch=14" },
      { title: "15. Vibrio and Aeromonas", type: "quiz", file: "quizzes/microbiology-by-chapter.html#ch=15" },
      { title: "16. Campylobacter and Helicobacter", type: "quiz", file: "quizzes/microbiology-by-chapter.html#ch=16" },
      { title: "17. Pseudomonas and Related Bacteria", type: "quiz", file: "quizzes/microbiology-by-chapter.html#ch=17" },
      { title: "18. Hemophilus and Related Bacteria", type: "quiz", file: "quizzes/microbiology-by-chapter.html#ch=18" },
      { title: "19. Bordetella", type: "quiz", file: "quizzes/microbiology-by-chapter.html#ch=19" },
      { title: "20. Francisella and Brucella", type: "quiz", file: "quizzes/microbiology-by-chapter.html#ch=20" },
      { title: "21. Legionella and Bartonella", type: "quiz", file: "quizzes/microbiology-by-chapter.html#ch=21" },
      { title: "22. Clostridium", type: "quiz", file: "quizzes/microbiology-by-chapter.html#ch=22" },
      { title: "23. Actinomyces, Propionibacterium, Lactobacillus", type: "quiz", file: "quizzes/microbiology-by-chapter.html#ch=23" },
      { title: "24. Mycoplasma and Ureaplasma", type: "quiz", file: "quizzes/microbiology-by-chapter.html#ch=24" },
      { title: "25. Treponema, Borrelia, Leptospira", type: "quiz", file: "quizzes/microbiology-by-chapter.html#ch=25" },
      { title: "26. Rickettsia, Ehrlichia, Anaplasma, Coxiella", type: "quiz", file: "quizzes/microbiology-by-chapter.html#ch=26" },
      { title: "27. Chlamydia", type: "quiz", file: "quizzes/microbiology-by-chapter.html#ch=27" }
    ]}
  ]},
  { name: "Imaging", chapters: [
    { name: "Full quiz", items: [
      { title: "Updated imaging quiz (pick your topics)", type: "quiz", file: "quizzes/imaging-quiz.html" }
    ]},
    { name: "By topic", items: [
      { title: "Teeth & salivary glands (18 questions)", type: "quiz", file: "quizzes/imaging-quiz.html#deck=teeth" },
      { title: "Stomach, duodenum, bowel (GI) (175 questions)", type: "quiz", file: "quizzes/imaging-quiz.html#deck=gi" },
      { title: "Spleen (83 questions)", type: "quiz", file: "quizzes/imaging-quiz.html#deck=spleen" },
      { title: "Male reproductive system (ch. 22) (82 questions)", type: "quiz", file: "quizzes/imaging-quiz.html#deck=repro" },
      { title: "Female reproductive system (ch. 23) (122 questions)", type: "quiz", file: "quizzes/imaging-quiz.html#deck=female" },
      { title: "Urinary tract & suprarenal vessels (ch. 21) (121 questions)", type: "quiz", file: "quizzes/imaging-quiz.html#deck=urinary" },
      { title: "Lymphatics of abdomen & pelvis (ch. 24) (30 questions)", type: "quiz", file: "quizzes/imaging-quiz.html#deck=lymph" },
      { title: "Biliary system, portal vessels, liver & pancreas (ch. 20) (219 questions)", type: "quiz", file: "quizzes/imaging-quiz.html#deck=biliary" }
    ]}
  ]},
  { name: "Professional development", items: [
    { title: "Professional Development III quiz", type: "quiz", file: "quizzes/professional-development-iii-quiz.html" }
  ]},
  { name: "Georgian", items: [] }
];
