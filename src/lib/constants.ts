export const EDUCATION_LEVELS = [
  "School (9th–12th)",
  "Graduate",
  "Postgraduate",
  "Diploma",
  "Other",
];

export const EXAM_CATEGORIES = {
  Engineering: ["JEE Main", "JEE Advanced", "BITSAT", "VITEEE", "MHT-CET"],
  Medical: ["NEET UG", "NEET PG", "AIIMS", "JIPMER"],
  "Government Jobs": ["SSC CGL", "SSC CHSL", "RRB NTPC", "IBPS PO", "SBI Clerk"],
  "Civil Services": ["UPSC CSE", "IFS", "CAPF", "CDS"],
  Postgraduate: ["GATE", "CAT", "MAT", "UGC NET", "CLAT"],
  Abroad: ["GRE", "GMAT", "TOEFL", "IELTS"],
  "State-Level Exams": ["MP PAT", "KEAM", "WBJEE", "TANCET"],
};

export const ALL_EXAMS = Object.values(EXAM_CATEGORIES).flat();
