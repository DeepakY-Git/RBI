const trend = { min: 58, max: 68, safetyBuffer: 5 };

const prelimsSubjects = [
  {
    name: "Quantitative Aptitude",
    high: ["Simplification", "Number Series", "DI"],
    medium: ["Arithmetic Basics", "Quadratic Equations"],
    low: ["Misc. Word Problems"]
  },
  {
    name: "Reasoning Ability",
    high: ["Seating/Puzzle", "Syllogism", "Inequality"],
    medium: ["Coding-Decoding", "Blood Relation"],
    low: ["Direction Sense"]
  },
  {
    name: "English Language",
    high: ["RC", "Cloze Test", "Error Spotting"],
    medium: ["Fillers", "Para Jumble"],
    low: ["Sentence Improvement"]
  }
];

const miniTestBank = {
  quant: [
    { q: "Simplify: 25% of 480", o: ["120", "100", "140", "160"], a: 0 },
    { q: "Next number: 3, 8, 15, 24, ?", o: ["33", "35", "38", "39"], a: 1 },
    { q: "If ratio A:B = 3:5 and A=24, B=?", o: ["30", "35", "40", "45"], a: 2 },
    { q: "SI on 2000 at 10% for 2 years", o: ["200", "300", "400", "500"], a: 2 },
    { q: "Time to cover 120 km at 60 kmph", o: ["1 hr", "2 hr", "3 hr", "4 hr"], a: 1 }
  ],
  reasoning: [
    { q: "If all cats are animals and some animals are pets, then:", o: ["All cats are pets", "Some pets are cats", "No valid definite conclusion", "All pets are cats"], a: 2 },
    { q: "Find odd one: AB, DE, HI, LM", o: ["AB", "DE", "HI", "LM"], a: 2 },
    { q: "A is north of B. B is east of C. A is ? of C", o: ["North-East", "South-East", "North-West", "West"], a: 0 },
    { q: "Coding: BANK -> C@OL (pattern), RBI -> ?", o: ["S@JM", "S@KJ", "R@JK", "T@JK"], a: 1 },
    { q: "Series: AZ, BY, CX, ?", o: ["DW", "DV", "EW", "DX"], a: 0 }
  ],
  english: [
    { q: "Choose correct: He ____ to school every day.", o: ["go", "goes", "gone", "going"], a: 1 },
    { q: "Synonym of 'Rapid'", o: ["Slow", "Fast", "Late", "Heavy"], a: 1 },
    { q: "Find error: She do not like tea.", o: ["She", "do", "not", "tea"], a: 1 },
    { q: "Cloze: I will call you ____ I reach home.", o: ["unless", "until", "when", "while"], a: 2 },
    { q: "Antonym of 'Scarce'", o: ["Rare", "Plenty", "Less", "Dry"], a: 1 }
  ]
};

const pyqPracticeBank = {
  quant: [
    { q: "In a class, boys:girls = 7:5 and total is 60. Girls = ?", o: ["20", "25", "30", "35"], a: 1 },
    { q: "30% of x = 90, x = ?", o: ["300", "270", "330", "360"], a: 0 },
    { q: "Average of 12, 18, 20, 10 is", o: ["14", "15", "16", "17"], a: 1 },
    { q: "A sum doubles in 5 years at simple interest. Rate = ?", o: ["15%", "18%", "20%", "25%"], a: 2 },
    { q: "If CP=400 and gain is 25%, SP = ?", o: ["450", "480", "500", "520"], a: 2 },
    { q: "Find next: 2, 6, 12, 20, ?", o: ["26", "28", "30", "32"], a: 2 },
    { q: "A train runs 90 km in 1.5 hr. Speed is", o: ["50", "55", "60", "65"], a: 2 },
    { q: "(48/6) + (15/3) = ?", o: ["12", "13", "14", "15"], a: 1 },
    { q: "If 40% = 96, then 75% = ?", o: ["150", "160", "170", "180"], a: 3 },
    { q: "Time and work: A alone 12 days, B alone 18 days. Together?", o: ["7.2", "7", "8", "9"], a: 0 }
  ],
  reasoning: [
    { q: "P is east of Q. R is north of P. R is ? of Q", o: ["North", "North-East", "South-East", "East"], a: 1 },
    { q: "If all pens are tools and all tools are objects, then", o: ["All objects are pens", "Some objects are pens", "All pens are objects", "No conclusion"], a: 2 },
    { q: "Odd one out: 3, 7, 11, 14, 19", o: ["3", "7", "14", "19"], a: 2 },
    { q: "In code, CAT=3120, BAT=2120. RAT = ?", o: ["1820", "2018", "2020", "1822"], a: 0 },
    { q: "Series: D, G, K, P, ?", o: ["T", "U", "V", "W"], a: 2 },
    { q: "A is mother of B. B is brother of C. C is daughter of D. A is ? of D", o: ["Daughter", "Sister", "Wife", "Mother"], a: 2 },
    { q: "Find missing: 5, 9, 17, 33, ?", o: ["49", "61", "65", "67"], a: 2 },
    { q: "If SOUTH is coded as TPVUI, then NORTH is", o: ["OPSUI", "OPTUI", "OPSVI", "OPSUH"], a: 0 },
    { q: "Mirror of 12:40 clock (approx)", o: ["11:20", "11:30", "11:40", "12:20"], a: 0 },
    { q: "Arrange: 1) seed 2) sapling 3) tree 4) fruit", o: ["1,2,3,4", "2,1,3,4", "1,3,2,4", "2,3,1,4"], a: 0 }
  ],
  english: [
    { q: "Choose correct word: She is good ___ math.", o: ["at", "on", "in", "for"], a: 0 },
    { q: "Antonym of 'Expand'", o: ["Increase", "Stretch", "Contract", "Broaden"], a: 2 },
    { q: "Find error: They has completed the task.", o: ["They", "has", "completed", "task"], a: 1 },
    { q: "Synonym of 'Brief'", o: ["Long", "Short", "Heavy", "Slow"], a: 1 },
    { q: "Fill blank: Neither Ram nor Shyam ___ present.", o: ["are", "were", "is", "have"], a: 2 },
    { q: "Correct spelling", o: ["Occured", "Occurred", "Ocurred", "Occurrd"], a: 1 },
    { q: "Choose correct: I have been waiting ___ two hours.", o: ["since", "for", "from", "at"], a: 1 },
    { q: "One word substitution: One who writes poems", o: ["Poet", "Writer", "Editor", "Novelist"], a: 0 },
    { q: "Passive of 'They completed the work.'", o: ["Work completed by them", "The work was completed by them", "The work is completed by them", "Work was complete"], a: 1 },
    { q: "Choose correct: He and I ___ friends.", o: ["am", "is", "are", "be"], a: 2 }
  ]
};

const el = {
  examDate: document.getElementById("examDate"),
  countdown: document.getElementById("countdown"),
  latestMock: document.getElementById("latestMock"),
  probabilityBar: document.getElementById("probabilityBar"),
  probabilityText: document.getElementById("probabilityText"),
  subjectGrid: document.getElementById("subjectGrid"),
  savePlan: document.getElementById("savePlan"),
  planStatus: document.getElementById("planStatus"),
  block1: document.getElementById("block1"),
  block2: document.getElementById("block2"),
  block3: document.getElementById("block3"),
  testSubject: document.getElementById("testSubject"),
  startTest: document.getElementById("startTest"),
  testContainer: document.getElementById("testContainer"),
  downloadTemplate: document.getElementById("downloadTemplate"),
  pyqTemplate: document.getElementById("pyqTemplate"),
  backendStatus: document.getElementById("backendStatus"),
  mockHistory: document.getElementById("mockHistory"),
  startPyqQuant: document.getElementById("startPyqQuant"),
  startPyqReasoning: document.getElementById("startPyqReasoning"),
  startPyqEnglish: document.getElementById("startPyqEnglish"),
  pyqStatus: document.getElementById("pyqStatus"),
  pyqPracticeContainer: document.getElementById("pyqPracticeContainer"),
  examMode: document.getElementById("examMode"),
  startExam: document.getElementById("startExam"),
  adaptiveMode: document.getElementById("adaptiveMode"),
  examStatus: document.getElementById("examStatus"),
  examContainer: document.getElementById("examContainer"),
  examHistory: document.getElementById("examHistory"),
  overallAccuracy: document.getElementById("overallAccuracy"),
  focusRecommendation: document.getElementById("focusRecommendation"),
  reportedCount: document.getElementById("reportedCount"),
  qualityStatus: document.getElementById("qualityStatus"),
  reportedList: document.getElementById("reportedList")
};

let backendAvailable = false;
let examState = null;
let examTimer = null;
let cachedMockRows = [];
let cachedExamRows = [];
let cachedReports = [];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function uniqueOptions(correct, distractors) {
  const out = [String(correct)];
  for (const item of distractors) {
    const value = String(item);
    if (!out.includes(value)) out.push(value);
    if (out.length === 4) break;
  }
  let bump = 1;
  while (out.length < 4) {
    const candidate = String(Number(correct) + bump);
    if (!out.includes(candidate)) out.push(candidate);
    bump += 1;
  }
  const shuffled = shuffle(out);
  return { options: shuffled, answerIndex: shuffled.indexOf(String(correct)) };
}

function formatTime(seconds) {
  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}

function updateTimerDisplay() {
  const timer = el.examContainer.querySelector(".timer-pill");
  if (timer && examState) {
    timer.textContent = `Time Left: ${formatTime(examState.remainingSeconds)}`;
  }
}

async function checkBackend() {
  try {
    const res = await fetch("/api/health");
    if (!res.ok) throw new Error("health check failed");
    backendAvailable = true;
    el.backendStatus.textContent = "Backend: connected (SQLite persistence active)";
  } catch {
    backendAvailable = false;
    el.backendStatus.textContent = "Backend: offline (using browser-only fallback)";
  }
}

function setCountdown() {
  const selected = el.examDate.value;
  if (!selected) {
    el.countdown.textContent = "Set your date to track urgency.";
    return;
  }
  const now = new Date();
  const exam = new Date(selected + "T00:00:00");
  const diff = Math.ceil((exam - now) / (1000 * 60 * 60 * 24));
  if (diff < 0) {
    el.countdown.textContent = "Exam date has passed. Update date for fresh plan.";
  } else if (diff === 0) {
    el.countdown.textContent = "Exam is today. Keep calm and execute strategy.";
  } else {
    el.countdown.textContent = `${diff} days left. Prioritize Prelims speed + accuracy.`;
  }
}

function updateProbability() {
  const score = Number(el.latestMock.value || 0);
  const safeTarget = trend.max + trend.safetyBuffer;
  const pct = Math.max(0, Math.min(100, Math.round((score / safeTarget) * 100)));
  el.probabilityBar.style.width = pct + "%";

  if (!score) {
    el.probabilityText.textContent = "Add your latest mock score.";
    return;
  }

  if (score >= safeTarget) {
    el.probabilityText.textContent = `Strong zone: ${score}/100 is above safe target ${safeTarget}+.`;
  } else if (score >= trend.max) {
    el.probabilityText.textContent = `Borderline safe: ${score}/100. Push +${safeTarget - score} marks.`;
  } else {
    el.probabilityText.textContent = `Risk zone: ${score}/100. Need +${safeTarget - score} marks to be safer.`;
  }
}

function renderSubjects() {
  el.subjectGrid.innerHTML = "";
  prelimsSubjects.forEach((subject) => {
    const card = document.createElement("article");
    card.className = "subject-card";
    const high = subject.high.map((x) => `<span class="chip high">${x}</span>`).join("");
    const med = subject.medium.map((x) => `<span class="chip med">${x}</span>`).join("");
    const low = subject.low.map((x) => `<span class="chip low">${x}</span>`).join("");

    card.innerHTML = `
      <h3>${subject.name}</h3>
      <div class="chip-row">${high}</div>
      <div class="chip-row">${med}</div>
      <div class="chip-row">${low}</div>
    `;
    el.subjectGrid.appendChild(card);
  });
}

function applyPlanToUI(plan) {
  ["block1", "block2", "block3"].forEach((key) => {
    if (plan[key]) {
      const sel = el[key];
      const exists = [...sel.options].some((o) => o.value === plan[key]);
      if (exists) sel.value = plan[key];
    }
  });
}

async function savePlan() {
  const plan = {
    date: new Date().toISOString().slice(0, 10),
    block1: el.block1.value,
    block2: el.block2.value,
    block3: el.block3.value,
    savedAt: new Date().toLocaleString()
  };

  if (backendAvailable) {
    try {
      const res = await fetch("/api/progress/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(plan)
      });
      if (!res.ok) throw new Error("save failed");
      el.planStatus.textContent = `Saved to backend: ${plan.block1} | ${plan.block2} | ${plan.block3}`;
      return;
    } catch {
      el.planStatus.textContent = "Backend save failed, stored in browser fallback.";
    }
  }

  localStorage.setItem("rbi-prep-plan", JSON.stringify(plan));
  el.planStatus.textContent = `Saved locally: ${plan.block1} | ${plan.block2} | ${plan.block3}`;
}

async function loadPlan() {
  if (backendAvailable) {
    try {
      const date = new Date().toISOString().slice(0, 10);
      const res = await fetch(`/api/progress/plan?date=${date}`);
      if (res.ok) {
        const data = await res.json();
        if (data && data.plan) {
          applyPlanToUI(data.plan);
          el.planStatus.textContent = "Loaded today's plan from backend.";
          return;
        }
      }
    } catch {
      el.planStatus.textContent = "Backend load failed, trying local fallback.";
    }
  }

  const raw = localStorage.getItem("rbi-prep-plan");
  if (!raw) return;
  try {
    applyPlanToUI(JSON.parse(raw));
    el.planStatus.textContent = "Loaded saved plan from local storage.";
  } catch {
    el.planStatus.textContent = "Could not load saved plan.";
  }
}

async function saveMockResult(subject, score, total) {
  if (backendAvailable) {
    try {
      await fetch("/api/progress/mock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, score, total })
      });
      return;
    } catch {
      // fallback
    }
  }

  const raw = localStorage.getItem("rbi-mock-history");
  const list = raw ? JSON.parse(raw) : [];
  list.unshift({ subject, score, total, takenAt: new Date().toISOString() });
  localStorage.setItem("rbi-mock-history", JSON.stringify(list.slice(0, 20)));
}

async function loadMockHistory() {
  let rows = [];
  if (backendAvailable) {
    try {
      const res = await fetch("/api/progress/mocks");
      if (res.ok) {
        const data = await res.json();
        rows = data.mocks || [];
      }
    } catch {
      rows = [];
    }
  }

  if (!rows.length) {
    const raw = localStorage.getItem("rbi-mock-history");
    rows = raw ? JSON.parse(raw) : [];
  }

  cachedMockRows = rows;

  el.mockHistory.innerHTML = "";
  if (!rows.length) {
    const li = document.createElement("li");
    li.textContent = "No saved mock results yet.";
    el.mockHistory.appendChild(li);
    return;
  }

  rows.slice(0, 10).forEach((r) => {
    const li = document.createElement("li");
    const stamp = new Date(r.taken_at || r.takenAt).toLocaleString();
    li.textContent = `${r.subject}: ${r.score}/${r.total} (${stamp})`;
    el.mockHistory.appendChild(li);
  });
}

async function reportQuestion(payload) {
  if (backendAvailable) {
    try {
      await fetch("/api/progress/report-question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      el.qualityStatus.textContent = "Question reported successfully.";
      await loadReportedQuestions();
      return;
    } catch {
      // fallback below
    }
  }

  const raw = localStorage.getItem("rbi-reported-questions");
  const rows = raw ? JSON.parse(raw) : [];
  rows.unshift({ ...payload, created_at: new Date().toISOString() });
  localStorage.setItem("rbi-reported-questions", JSON.stringify(rows.slice(0, 30)));
  el.qualityStatus.textContent = "Question reported locally.";
  await loadReportedQuestions();
}

function renderQualityInsights() {
  const attemptRows = cachedExamRows;
  const totalCorrect = attemptRows.reduce((s, r) => s + Number(r.correct || 0), 0);
  const totalQ = attemptRows.reduce((s, r) => s + Number(r.total || 0), 0);
  const overallAcc = totalQ ? `${Math.round((totalCorrect / totalQ) * 100)}%` : "-";
  el.overallAccuracy.textContent = overallAcc;

  const sectionStats = { english: [], reasoning: [], quant: [] };
  attemptRows.forEach((r) => {
    let breakdown = r.section_breakdown || r.sectionBreakdown;
    if (typeof breakdown === "string") {
      try { breakdown = JSON.parse(breakdown); } catch { breakdown = null; }
    }
    if (breakdown && typeof breakdown === "object") {
      ["english", "reasoning", "quant"].forEach((sec) => {
        if (breakdown[sec]) sectionStats[sec].push(Number(breakdown[sec].score || 0));
      });
    }
  });

  const avg = (arr) => arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : null;
  const scored = [
    ["english", avg(sectionStats.english)],
    ["reasoning", avg(sectionStats.reasoning)],
    ["quant", avg(sectionStats.quant)]
  ].filter((x) => x[1] !== null);

  if (!scored.length) {
    el.focusRecommendation.textContent = "Need at least one exam attempt";
  } else {
    scored.sort((a, b) => a[1] - b[1]);
    const weakest = scored[0][0];
    const label = weakest[0].toUpperCase() + weakest.slice(1);
    el.focusRecommendation.textContent = `${label} (weakest recent section)`;
  }

  el.reportedCount.textContent = String(cachedReports.length);
}

async function loadReportedQuestions() {
  let rows = [];
  if (backendAvailable) {
    try {
      const res = await fetch("/api/progress/reported-questions");
      if (res.ok) rows = (await res.json()).reports || [];
    } catch {
      rows = [];
    }
  }
  if (!rows.length) {
    const raw = localStorage.getItem("rbi-reported-questions");
    rows = raw ? JSON.parse(raw) : [];
  }

  cachedReports = rows;
  el.reportedList.innerHTML = "";
  if (!rows.length) {
    const li = document.createElement("li");
    li.textContent = "No reported questions yet.";
    el.reportedList.appendChild(li);
    renderQualityInsights();
    return;
  }

  rows.slice(0, 8).forEach((r) => {
    const li = document.createElement("li");
    li.textContent = `${r.source}: ${r.question}`;
    el.reportedList.appendChild(li);
  });
  renderQualityInsights();
}

function renderSimpleQuiz(container, questions, submitLabel, onSubmit) {
  const quizId = `quiz_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
  container.classList.remove("hidden");
  container.innerHTML = "";
  questions.forEach((q, idx) => {
    const block = document.createElement("div");
    block.className = "question-block";
    const options = q.o
      .map((opt, oidx) => `<label><input type="radio" name="${quizId}_q${idx}" value="${oidx}" /> ${opt}</label>`)
      .join("");
    block.innerHTML = `<p>Q${idx + 1}. ${q.q}</p>${options}`;
    container.appendChild(block);
  });

  const submit = document.createElement("button");
  submit.className = "btn";
  submit.textContent = submitLabel;
  submit.addEventListener("click", () => onSubmit(quizId));
  container.appendChild(submit);
}

function evaluateQuiz(questions, quizId) {
  let score = 0;
  let wrong = 0;
  let unattempted = 0;
  const review = [];

  questions.forEach((q, idx) => {
    const checked = document.querySelector(`input[name="${quizId}_q${idx}"]:checked`);
    const selectedIndex = checked ? Number(checked.value) : null;
    const selectedText = selectedIndex === null ? "Not Attempted" : q.o[selectedIndex];
    const correctText = q.o[q.a];
    const isCorrect = selectedIndex === q.a;

    if (selectedIndex === null) {
      unattempted += 1;
    } else if (isCorrect) {
      score += 1;
    } else {
      wrong += 1;
    }

    review.push({
      questionNo: idx + 1,
      question: q.q,
      selected: selectedText,
      correct: correctText,
      isCorrect,
      explanation: q.explanation || "Review concept and eliminate close distractors."
    });
  });

  return { score, total: questions.length, wrong, unattempted, review };
}

function renderReview(container, result) {
  const wrap = document.createElement("div");
  wrap.className = "review-wrap";
  const wrongItems = result.review.filter((r) => !r.isCorrect);
  const correctItems = result.review.filter((r) => r.isCorrect).length;

  wrap.innerHTML = `
    <div class="question-block">
      <p><strong>Result:</strong> ${result.score}/${result.total}</p>
      <p>Correct: ${correctItems} | Wrong: ${result.wrong} | Unattempted: ${result.unattempted}</p>
    </div>
  `;

  const detail = document.createElement("details");
  detail.open = true;
  const summary = document.createElement("summary");
  summary.textContent = `Wrong/Unattempted Review (${wrongItems.length})`;
  detail.appendChild(summary);

  if (!wrongItems.length) {
    const p = document.createElement("p");
    p.className = "subtle";
    p.textContent = "Great job. No wrong answers in this set.";
    detail.appendChild(p);
  } else {
    wrongItems.forEach((r) => {
      const block = document.createElement("div");
      block.className = "review-item";
      block.innerHTML = `
        <p><strong>Q${r.questionNo}:</strong> ${r.question}</p>
        <p>Your answer: ${r.selected}</p>
        <p>Correct answer: ${r.correct}</p>
        <p>Why: ${r.explanation}</p>
      `;
      const btn = document.createElement("button");
      btn.className = "report-btn";
      btn.textContent = "Report This Question";
      btn.addEventListener("click", async () => {
        await reportQuestion({
          source: "quiz-review",
          question: r.question,
          selected: r.selected,
          correct: r.correct
        });
      });
      block.appendChild(btn);
      detail.appendChild(block);
    });
  }

  wrap.appendChild(detail);
  container.appendChild(wrap);
}

function startMiniTest() {
  const subject = el.testSubject.value;
  const questions = miniTestBank[subject];
  renderSimpleQuiz(el.testContainer, questions, "Submit Test", async (quizId) => {
    const result = evaluateQuiz(questions, quizId);
    const subjectLabel = el.testSubject.options[el.testSubject.selectedIndex].text;
    await saveMockResult(subjectLabel, result.score, result.total);
    await loadMockHistory();
    renderReview(el.testContainer, result);
  });
}

function startPyqSet(subjectKey, label) {
  const questions = pyqPracticeBank[subjectKey];
  el.pyqStatus.textContent = `${label} PYQ set started: ${questions.length} questions.`;
  renderSimpleQuiz(el.pyqPracticeContainer, questions, "Submit PYQ Set", async (quizId) => {
    const result = evaluateQuiz(questions, quizId);
    await saveMockResult(`${label} PYQ Set`, result.score, result.total);
    await loadMockHistory();
    renderReview(el.pyqPracticeContainer, result);
    el.pyqStatus.textContent = `${label} PYQ submitted. Score: ${result.score}/${result.total}.`;
  });
}

function generateQuantQuestion(i) {
  const t = i % 6;
  if (t === 0) {
    const base = 120 + i * 3;
    const pct = [20, 25, 30, 40][i % 4];
    const ans = Math.round((base * pct) / 100);
    const built = uniqueOptions(ans, [ans + 6, ans - 6, ans + 10, ans + 12]);
    return { q: `Find ${pct}% of ${base}`, o: built.options, a: built.answerIndex };
  }
  if (t === 1) {
    const a = 2 + (i % 4);
    const n = 3 + (i % 5);
    const seq = [a, a + n, a + 2 * n, a + 3 * n];
    const ans = a + 4 * n;
    const built = uniqueOptions(ans, [ans + n, ans + 2, ans - 1, ans + 3]);
    return { q: `Series: ${seq.join(", ")}, ?`, o: built.options, a: built.answerIndex };
  }
  if (t === 2) {
    const cp = 200 + i * 7;
    const gain = [10, 12, 15, 20][i % 4];
    const ans = Math.round(cp * (1 + gain / 100));
    const built = uniqueOptions(ans, [ans + 5, ans - 5, ans + 10, ans - 10]);
    return { q: `If cost price is ${cp} and gain is ${gain}%, selling price is`, o: built.options, a: built.answerIndex };
  }
  if (t === 3) {
    const dist = 120 + i * 4;
    const speed = [40, 50, 60, 80][i % 4];
    const ans = Number((dist / speed).toFixed(2));
    const built = uniqueOptions(ans, [ans + 0.5, ans - 0.5, ans + 1, ans - 1]);
    return { q: `Time to cover ${dist} km at ${speed} km/h is`, o: built.options, a: built.answerIndex };
  }
  if (t === 4) {
    const x = 18 + i;
    const y = 12 + (i % 7);
    const ans = x + y;
    const built = uniqueOptions(ans, [ans - 2, ans + 2, ans + 5, ans - 5]);
    return { q: `Average of two numbers is ${x}. One number is ${y}. The other number is`, o: built.options, a: built.answerIndex };
  }
  const p = 20 + (i % 5) * 5;
  const value = 80 + i * 2;
  const ans = Math.round((value * p) / 100);
  const built = uniqueOptions(ans, [ans + 4, ans - 4, ans + 8, ans - 8]);
  return { q: `${p}% of ${value} equals`, o: built.options, a: built.answerIndex };
}

function generateReasoningQuestion(i) {
  const t = i % 6;
  if (t === 0) {
    const seq = ["A", "C", "F", "J", "O"];
    return { q: `Letter series: ${seq.join(", ")}, ?`, o: ["U", "V", "W", "X"], a: 0 };
  }
  if (t === 1) {
    return {
      q: "If all books are pages and some pages are notes, which conclusion is definite?",
      o: ["All notes are books", "Some notes may be books", "All books are notes", "No books are pages"],
      a: 1
    };
  }
  if (t === 2) {
    return {
      q: "A is north of B, B is west of C. A is in which direction of C?",
      o: ["South-East", "North-East", "North-West", "South-West"],
      a: 2
    };
  }
  if (t === 3) {
    return {
      q: "Find odd one out: 4, 9, 16, 23, 25",
      o: ["9", "16", "23", "25"],
      a: 2
    };
  }
  if (t === 4) {
    return {
      q: "Coding pattern: if CAT = DBU, then DOG = ?",
      o: ["EPH", "EOG", "EOH", "FPH"],
      a: 0
    };
  }
  return {
    q: "Number series: 2, 6, 12, 20, 30, ?",
    o: ["40", "42", "44", "46"],
    a: 1
  };
}

function generateEnglishQuestion(i) {
  const t = i % 6;
  if (t === 0) {
    return {
      q: "Choose correct: Neither of the boys ___ present.",
      o: ["are", "were", "is", "have"],
      a: 2
    };
  }
  if (t === 1) {
    return {
      q: "Synonym of 'Abundant'",
      o: ["Scarce", "Plentiful", "Fragile", "Rigid"],
      a: 1
    };
  }
  if (t === 2) {
    return {
      q: "Find error: She have done her work.",
      o: ["She", "have", "done", "work"],
      a: 1
    };
  }
  if (t === 3) {
    return {
      q: "Fill in the blank: He insisted ___ going there.",
      o: ["for", "on", "at", "with"],
      a: 1
    };
  }
  if (t === 4) {
    return {
      q: "Choose the correct spelling",
      o: ["Occured", "Occurred", "Ocuured", "Occurrd"],
      a: 1
    };
  }
  return {
    q: "Choose synonym of 'brief'",
    o: ["short", "slow", "narrow", "sharp"],
    a: 0
  };
}

function normalizeGeneratedQuestion(q) {
  return {
    q: q.q,
    o: q.o.map((x) => String(x)),
    a: q.a
  };
}

function buildSectionQuestions(section, count) {
  const out = [];
  for (let i = 0; i < count; i += 1) {
    let q;
    if (section === "quant") q = generateQuantQuestion(i);
    if (section === "reasoning") q = generateReasoningQuestion(i);
    if (section === "english") q = generateEnglishQuestion(i);
    out.push(normalizeGeneratedQuestion(q));
  }
  return out;
}

async function saveExamAttempt(payload) {
  if (backendAvailable) {
    try {
      await fetch("/api/progress/exam-attempt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      return;
    } catch {
      // fallback
    }
  }
  const raw = localStorage.getItem("rbi-exam-history");
  const rows = raw ? JSON.parse(raw) : [];
  rows.unshift({ ...payload, takenAt: new Date().toISOString() });
  localStorage.setItem("rbi-exam-history", JSON.stringify(rows.slice(0, 20)));
}

async function loadExamHistory() {
  let rows = [];
  if (backendAvailable) {
    try {
      const res = await fetch("/api/progress/exam-attempts");
      if (res.ok) rows = (await res.json()).attempts || [];
    } catch {
      rows = [];
    }
  }
  if (!rows.length) {
    const raw = localStorage.getItem("rbi-exam-history");
    rows = raw ? JSON.parse(raw) : [];
  }

  el.examHistory.innerHTML = "";
  if (!rows.length) {
    const li = document.createElement("li");
    li.textContent = "No saved exam attempts yet.";
    el.examHistory.appendChild(li);
    return;
  }
  cachedExamRows = rows;
  rows.slice(0, 8).forEach((r) => {
    const li = document.createElement("li");
    const stamp = new Date(r.taken_at || r.takenAt).toLocaleString();
    li.textContent = `${r.mode || "full"}: ${r.score}/${r.total} (C:${r.correct}, W:${r.wrong}) - ${stamp}`;
    el.examHistory.appendChild(li);
  });
  renderQualityInsights();
}

function stopExamTimer() {
  if (examTimer) clearInterval(examTimer);
  examTimer = null;
}

function currentSectionKey() {
  return examState.sectionOrder[examState.sectionIndex];
}

function renderExamQuestion() {
  const section = currentSectionKey();
  const questions = examState.questionsBySection[section];
  const answers = examState.answers[section];
  const qIndex = examState.currentQ;
  const q = questions[qIndex];
  const sectionLabel = section[0].toUpperCase() + section.slice(1);

  const attempted = answers.filter((x) => x.choice !== null).length;
  const palette = questions
    .map((_, i) => {
      const cls = ["palette-btn"];
      if (i === qIndex) cls.push("current");
      if (answers[i].choice !== null) cls.push("answered");
      return `<button class="${cls.join(" ")}" data-palette-index="${i}">${i + 1}</button>`;
    })
    .join("");

  const options = q.o
    .map((opt, i) => {
      const checked = answers[qIndex].choice === i ? "checked" : "";
      return `<label><input type="radio" name="examOption" value="${i}" ${checked} /> ${opt}</label>`;
    })
    .join("");

  el.examContainer.innerHTML = `
    <div class="exam-header">
      <div>
        <strong>Section: ${sectionLabel}</strong>
        <div class="subtle">Attempted ${attempted}/${questions.length}</div>
      </div>
      <div class="timer-pill">Time Left: ${formatTime(examState.remainingSeconds)}</div>
    </div>
    <div class="exam-palette">${palette}</div>
    <div class="question-block">
      <p>Q${qIndex + 1}. ${q.q}</p>
      ${options}
    </div>
    <div class="exam-nav">
      <button class="btn secondary" id="examPrev">Previous</button>
      <button class="btn secondary" id="examNext">Next</button>
      <button class="btn secondary" id="examClear">Clear Response</button>
      <button class="btn" id="examSubmitSection">Submit Section</button>
    </div>
  `;

  el.examContainer.querySelectorAll(".palette-btn").forEach((b) => {
    b.addEventListener("click", (e) => {
      e.preventDefault();
      examState.currentQ = Number(b.dataset.paletteIndex);
      renderExamQuestion();
    });
  });

  el.examContainer.querySelectorAll("input[name='examOption']").forEach((input) => {
    input.addEventListener("change", () => {
      answers[qIndex].choice = Number(input.value);
    });
  });

  document.getElementById("examPrev").addEventListener("click", () => {
    examState.currentQ = Math.max(0, qIndex - 1);
    renderExamQuestion();
  });
  document.getElementById("examNext").addEventListener("click", () => {
    examState.currentQ = Math.min(questions.length - 1, qIndex + 1);
    renderExamQuestion();
  });
  document.getElementById("examClear").addEventListener("click", () => {
    answers[qIndex].choice = null;
    renderExamQuestion();
  });
  document.getElementById("examSubmitSection").addEventListener("click", submitSection);
}

function startSectionTimer() {
  stopExamTimer();
  examTimer = setInterval(() => {
    examState.remainingSeconds -= 1;
    if (examState.remainingSeconds <= 0) {
      submitSection();
      return;
    }
    updateTimerDisplay();
  }, 1000);
}

function scoreExam() {
  let correct = 0;
  let wrong = 0;
  let unattempted = 0;
  let total = 0;
  const sectionBreakdown = {};
  const wrongReview = [];

  examState.sectionOrder.forEach((section) => {
    const q = examState.questionsBySection[section];
    const ans = examState.answers[section];
    let secCorrect = 0;
    let secWrong = 0;
    let secUnattempted = 0;
    total += q.length;
    q.forEach((item, idx) => {
      const selected = ans[idx].choice;
      if (selected === null || selected === undefined) {
        unattempted += 1;
        secUnattempted += 1;
        wrongReview.push({
          section,
          questionNo: idx + 1,
          question: item.q,
          selected: "Not Attempted",
          correct: item.o[item.a]
        });
      } else if (selected === item.a) {
        correct += 1;
        secCorrect += 1;
      } else {
        wrong += 1;
        secWrong += 1;
        wrongReview.push({
          section,
          questionNo: idx + 1,
          question: item.q,
          selected: item.o[selected],
          correct: item.o[item.a]
        });
      }
    });
    sectionBreakdown[section] = {
      correct: secCorrect,
      wrong: secWrong,
      unattempted: secUnattempted,
      score: Number((secCorrect - secWrong * 0.25).toFixed(2))
    };
  });

  const score = Number((correct - wrong * 0.25).toFixed(2));
  return { correct, wrong, unattempted, total, score, sectionBreakdown, wrongReview };
}

async function finalizeExam() {
  stopExamTimer();
  const result = scoreExam();
  await saveExamAttempt({ mode: examState.mode, ...result });
  await loadExamHistory();

  const safeTarget = trend.max + trend.safetyBuffer;
  const verdict = result.score >= safeTarget ? "Above safe target" : "Below safe target";

  el.examStatus.textContent = `Exam completed: ${result.score}/${result.total} | ${verdict}`;
  const sectionRows = examState.sectionOrder.map((section) => {
    const r = result.sectionBreakdown[section];
    const name = section[0].toUpperCase() + section.slice(1);
    return `<p>${name}: ${r.score} (C:${r.correct}, W:${r.wrong}, U:${r.unattempted})</p>`;
  }).join("");
  const wrongList = result.wrongReview
    .map((w) => {
      const sec = w.section[0].toUpperCase() + w.section.slice(1);
      return `<li><strong>${sec} Q${w.questionNo}:</strong> ${w.question}<br/>Your: ${w.selected}<br/>Correct: ${w.correct}<br/><button class="report-btn" data-source="exam-review" data-question="${encodeURIComponent(w.question)}" data-selected="${encodeURIComponent(w.selected)}" data-correct="${encodeURIComponent(w.correct)}">Report This Question</button></li>`;
    })
    .join("");
  el.examContainer.innerHTML = `
    <div class="question-block">
      <p><strong>Final Score:</strong> ${result.score}/${result.total}</p>
      <p>Correct: ${result.correct}</p>
      <p>Wrong: ${result.wrong}</p>
      <p>Unattempted: ${result.unattempted}</p>
      ${sectionRows}
      <p>Negative marking used: -0.25 for each wrong answer.</p>
      <details>
        <summary>Question-Wise Wrong/Unattempted Review (${result.wrongReview.length})</summary>
        <ul>${wrongList || "<li>No mistakes.</li>"}</ul>
      </details>
    </div>
  `;
  examState = null;

  el.examContainer.querySelectorAll(".report-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      await reportQuestion({
        source: btn.dataset.source || "exam-review",
        question: decodeURIComponent(btn.dataset.question || ""),
        selected: decodeURIComponent(btn.dataset.selected || ""),
        correct: decodeURIComponent(btn.dataset.correct || "")
      });
    });
  });
}

function submitSection() {
  if (!examState) return;
  examState.sectionIndex += 1;
  if (examState.sectionIndex >= examState.sectionOrder.length) {
    finalizeExam();
    return;
  }
  examState.currentQ = 0;
  examState.remainingSeconds = examState.secondsPerSection;
  renderExamQuestion();
  startSectionTimer();
}

function startExamMode() {
  const mode = el.examMode.value;
  const cfg = mode === "full"
    ? { english: 30, reasoning: 35, quant: 35, secondsPerSection: 20 * 60 }
    : { english: 10, reasoning: 10, quant: 10, secondsPerSection: 6 * 60 };

  const defaultOrder = ["english", "reasoning", "quant"];
  const sectionOrder = el.adaptiveMode.checked ? getAdaptiveSectionOrder(defaultOrder) : defaultOrder;

  examState = {
    mode,
    sectionOrder,
    sectionIndex: 0,
    currentQ: 0,
    secondsPerSection: cfg.secondsPerSection,
    remainingSeconds: cfg.secondsPerSection,
    questionsBySection: {
      english: buildSectionQuestions("english", cfg.english),
      reasoning: buildSectionQuestions("reasoning", cfg.reasoning),
      quant: buildSectionQuestions("quant", cfg.quant)
    },
    answers: {
      english: Array.from({ length: cfg.english }, () => ({ choice: null })),
      reasoning: Array.from({ length: cfg.reasoning }, () => ({ choice: null })),
      quant: Array.from({ length: cfg.quant }, () => ({ choice: null }))
    }
  };

  el.examContainer.classList.remove("hidden");
  el.examStatus.textContent = `Started ${mode} mode. Negative marking active (-0.25). Section order: ${sectionOrder.join(" -> ")}`;
  renderExamQuestion();
  startSectionTimer();
}

function getAdaptiveSectionOrder(defaultOrder) {
  const scores = { english: [], reasoning: [], quant: [] };
  cachedExamRows.forEach((r) => {
    let breakdown = r.section_breakdown || r.sectionBreakdown;
    if (typeof breakdown === "string") {
      try { breakdown = JSON.parse(breakdown); } catch { breakdown = null; }
    }
    if (!breakdown) return;
    defaultOrder.forEach((sec) => {
      if (breakdown[sec]) scores[sec].push(Number(breakdown[sec].score || 0));
    });
  });

  const avg = (arr) => arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : null;
  const ranked = defaultOrder.map((sec) => [sec, avg(scores[sec])]);
  if (ranked.every((x) => x[1] === null)) return defaultOrder;
  ranked.sort((a, b) => {
    if (a[1] === null) return 1;
    if (b[1] === null) return -1;
    return a[1] - b[1];
  });
  return ranked.map((x) => x[0]);
}

function copyExtractionTemplate() {
  const text = [
    "Subject-Wise PYQ Extraction Template",
    "Source Paper | Year/Shift | Subject | Topic | Difficulty(E/M/H) | Time(sec) | Correct? | Error Type | Reattempt Date",
    "RBI Prelims Memory-Based Set | 2023/S1 | Quant | Number Series | M | 45 | Yes | - | -",
    "RBI Prelims Memory-Based Set | 2022/S2 | Reasoning | Puzzle | H | 210 | No | Concept | +3 days",
    "RBI Prelims Memory-Based Set | 2023/S1 | English | Cloze Test | M | 75 | No | Reading | +2 days"
  ].join("\n");

  el.pyqTemplate.value = text;
  el.pyqTemplate.classList.remove("hidden");
  navigator.clipboard.writeText(text).then(() => {
    el.downloadTemplate.textContent = "Template Copied";
    setTimeout(() => {
      el.downloadTemplate.textContent = "Copy Subject-Wise Extraction Template";
    }, 1800);
  }).catch(() => {
    el.downloadTemplate.textContent = "Copy Failed - select and copy below";
  });
}

el.examDate.addEventListener("change", setCountdown);
el.latestMock.addEventListener("input", updateProbability);
el.savePlan.addEventListener("click", savePlan);
el.startTest.addEventListener("click", startMiniTest);
el.downloadTemplate.addEventListener("click", copyExtractionTemplate);
el.startPyqQuant.addEventListener("click", () => startPyqSet("quant", "Quant"));
el.startPyqReasoning.addEventListener("click", () => startPyqSet("reasoning", "Reasoning"));
el.startPyqEnglish.addEventListener("click", () => startPyqSet("english", "English"));
el.startExam.addEventListener("click", startExamMode);

async function init() {
  document.getElementById("trendRange").textContent = `${trend.min} - ${trend.max} (recent Prelims trends)`;
  document.getElementById("safeTarget").textContent = `${trend.max + trend.safetyBuffer}+`;
  renderSubjects();
  await checkBackend();
  await loadPlan();
  await loadMockHistory();
  await loadExamHistory();
  await loadReportedQuestions();
  setCountdown();
  updateProbability();
}

init();
