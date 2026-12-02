const amgenSources = {
  annual: { name: "Amgen FY2025 Form 10-K", url: "https://www.sec.gov/Archives/edgar/data/318154/000031815426000010/amgn-20251231.htm" },
  values: { name: "Amgen Mission and Values", url: "https://www.amgen.com/about/mission-and-values" },
  fslpd: { name: "Amgen MBA Intern · FSLDP posting", url: "https://careers.amgen.com/en/job/washington/mba-intern-finance-and-strategy-leadership-development-program-summer-2027/87/99856557264" },
  quarter: { name: "Amgen Q3 2026 earnings release", url: "https://www.amgen.com/newsroom/press-releases/2026/11/amgen-reports-third-quarter-2026-financial-results" },
  newsroom: { name: "Amgen official press releases", url: "https://www.amgen.com/newsroom/press-releases" }
};

const studyLessons = [
  { evidence: "Company filing · FY2025 Form 10-K", title: "What Amgen is", fact: "Amgen describes itself as a biotechnology company that discovers, develops, manufactures, and delivers human therapeutics. The FY2025 Form 10-K reports one operating segment: human therapeutics.", explain: "This is the starting point for learning the company. The filing gives the company-level description; later lessons look at products, financial statements, risks, and program details separately.", source: amgenSources.annual, note: "Company-reported description.", question: "What operating segment does Amgen report?", options: ["Human therapeutics", "Retail pharmacy operations", "Medical devices", "Hospital services"], answer: 0, feedback: "The Form 10-K states that Amgen operates in one segment: human therapeutics." },
  { evidence: "Amgen-published values", title: "Mission, values, and culture claims", fact: "Amgen’s stated mission is “To Serve Patients.” Its published values are: Be Science-Based; Compete Intensely and Win; Create Value for Patients, Staff and Stockholders; Be Ethical; Trust and Respect Each Other; Ensure Quality; Work in Teams; and Collaborate, Communicate and Be Accountable.", explain: "These are Amgen’s own published statements about its mission and values. Treat them as stated company values, not independent proof of every employee’s day-to-day experience. For an interview, connect a value to a real example from your own experience.", source: amgenSources.values, note: "Company-stated values; not an employee survey.", question: "Which is Amgen’s stated mission?", options: ["To Serve Patients", "To maximize annual sales", "To become the largest hospital network", "To focus on one therapeutic area"], answer: 0, feedback: "Amgen states its mission as “To Serve Patients.”" },
  { evidence: "Company filing · reporting structure", title: "One segment, with product-level detail", fact: "The 10-K says Amgen has one reportable segment, human therapeutics, and also presents revenue by product and customer geography.", explain: "How to read it: consolidated segment reporting and product-level revenue detail can appear in the same filing. Looking at the product and geography tables shows the detail Amgen discloses; it does not create additional reportable segments.", source: amgenSources.annual, note: "The interpretation is a reading aid based on the 10-K’s segment and revenue disclosures.", question: "Does one reportable segment mean the 10-K has no product-level revenue detail?", options: ["No. The filing also presents revenue by product and geography.", "Yes. It only reports one company-wide number.", "Yes. Product revenue is not disclosed.", "No. Each product is a separate reportable segment."], answer: 0, feedback: "The filing reports one operating segment and separately provides product and geographic revenue detail." },
  { evidence: "Official Amgen Careers posting", title: "What the Summer 2027 internship says", fact: "The posting describes exposure across Finance & Strategy, a timely project tied to strategic and tactical goals, and a week-long multidisciplinary case study covering revenue and expense forecasting, operations, and sales and marketing. Successful summer interns are considered for a full-time FSLDP position; the FSLDP is a three-year rotation program.", explain: "Pay attention to the exact wording: “considered” is not a guaranteed full-time offer. The posting names broad exposure and case-study areas; it does not promise an intern a particular team or project.", source: amgenSources.fslpd, note: "Program and case-study details from the live official internship posting.", question: "Which topics does the posting explicitly name for the week-long case study?", options: ["Revenue and expense forecasting, operations, and sales and marketing", "Tax audits only", "Drug approval decisions only", "Treasury debt issuance only"], answer: 0, feedback: "The posting names revenue and expense forecasting, operations, and sales and marketing." },
  { evidence: "Amgen flyer supplied by the dashboard author · pp. 2–3", title: "Finance and strategy areas in the Amgen flyer", fact: "The flyer names Planning & Analysis areas including Corporate, Sales & Marketing, Research & Development, Operations, and U.S. Revenue Planning. It also names Treasury, Accounting, Corporate Audit, Tax, Business Development, Corporate Strategy, Product Analytics & Insights, and Tech & Workforce Strategy.", explain: "The function cards above reproduce the flyer’s named areas and example work. The flyer is the source for this detailed list; the public job posting supports broad Finance & Strategy exposure but does not list every team. Neither source says an intern will rotate through all of these areas.", source: amgenSources.fslpd, note: "Detailed function list: Amgen FSLDP flyer you supplied. The linked public posting confirms broad program scope, not every flyer detail.", question: "Which activities does the flyer list under Treasury?", options: ["Capital planning, capital markets, and cash management", "Clinical trial enrollment and medical writing", "Product labeling and FDA review", "External asset valuation and deal sourcing"], answer: 0, feedback: "The Amgen flyer lists capital planning, capital markets, and cash management under Treasury." },
  { evidence: "SEC filing · how to navigate a 10-K", title: "Read a Form 10-K in a useful order", fact: "Amgen’s FY2025 10-K contains Business (Item 1), Risk Factors (Item 1A), Management’s Discussion and Analysis (Item 7), and Financial Statements and Supplementary Data (Item 8).", explain: "A practical study sequence is: understand the business, identify the disclosed risks, read management’s explanation of the year, then check the financial statements and notes. This is a study method, not an Amgen instruction.", source: amgenSources.annual, note: "Section names are from Amgen’s filed annual report. The suggested reading order is a study aid.", question: "Which 10-K section contains management’s discussion of results and trends?", options: ["Item 7 · Management’s Discussion and Analysis", "Item 1A · Risk Factors", "Item 8 · Financial Statements only", "The cover page"], answer: 0, feedback: "Item 7 is Management’s Discussion and Analysis (MD&A)." },
  { evidence: "Calculated from Amgen FY2025 GAAP amounts", title: "Build the FY2025 margin calculations", fact: "Amgen reported FY2025 revenue of $36.751B, cost of sales of $12.037B, operating income of $9.080B, and net income of $7.711B. The margin percentages are calculations using total revenue as the denominator.", explain: "Follow the denominator. Gross margin uses gross profit (revenue less cost of sales); operating margin uses operating income; net margin uses net income. Gross profit and the displayed percentages are calculations from reported line items, not quoted guidance.", source: amgenSources.annual, note: "FY2025 GAAP amounts are company-reported; the ratios below are calculated and rounded.", question: "Using the FY2025 figures, operating margin is closest to which answer?", options: ["24.7%", "21.0%", "67.2%", "19.8%"], answer: 0, feedback: "$9.080B operating income ÷ $36.751B revenue ≈ 24.7%." },
  { evidence: "Company results · Q3 2026", title: "Separate actual results from guidance", fact: "For Q3 2026, Amgen reported revenue of $10.365B, up 8% year over year, and GAAP operating income of $3.710B, up 47%. On November 3, 2026, management expected FY2026 revenue of $38.9B–$39.7B.", explain: "The quarter’s figures are reported results. The full-year range is management guidance as of the earnings release date, not actual full-year revenue. Amgen also presents GAAP and non-GAAP measures; use the reconciliation and keep periods and denominators aligned.", source: amgenSources.quarter, note: "Company-reported Q3 actuals and FY2026 outlook as of November 3, 2026. Outlook can change.", question: "Which figure is management guidance rather than a completed-period result?", options: ["FY2026 revenue range of $38.9B–$39.7B", "Q3 2026 revenue of $10.365B", "Q3 2026 GAAP operating income of $3.710B", "Q3 2026 revenue growth of 8%"], answer: 0, feedback: "The $38.9B–$39.7B range is the company’s full-year outlook, not a completed-year result." },
  { evidence: "Company filing · competition and official news", title: "Read competition and news without overclaiming", fact: "Amgen’s 10-K describes competition from biosimilars and generics and says its product-competitor list is not exhaustive. Amgen’s newsroom publishes product, pipeline, and financial announcements; November 2026 releases include a biosimilar launch-pathway announcement, Phase 3 results, and Q3 results.", explain: "Separate the released fact from the finance question. A study result or settlement announcement may raise planning questions, but unless Amgen reports a quantified effect, do not turn it into a sales forecast, approval, or launch date.", source: amgenSources.newsroom, note: "Competitor risk: FY2025 Form 10-K. News: Amgen’s official newsroom; open individual releases for exact wording.", question: "What does Amgen say about the competitor list in its 10-K?", options: ["It is not exhaustive.", "It is a complete ranking of every competitor.", "It guarantees future market share.", "It includes only company-level peers."], answer: 0, feedback: "Amgen says the competitor list for its principal products is not exhaustive." }
];

let studyIndex = 0;
let studyAnswers = Array(studyLessons.length).fill(null);
const lessonEvidence = document.getElementById("lessonEvidence");
const lessonCounter = document.getElementById("lessonCounter");
const courseProgress = document.getElementById("courseProgress");
const lessonTitle = document.getElementById("lessonTitle");
const lessonFact = document.getElementById("lessonFact");
const lessonExplanation = document.getElementById("lessonExplanation");
const lessonSource = document.getElementById("lessonSource");
const lessonSourceNote = document.getElementById("lessonSourceNote");
const lessonQuestion = document.getElementById("lessonQuestion");
const lessonOptions = document.getElementById("lessonOptions");
const lessonFeedback = document.getElementById("lessonFeedback");
const lessonPrevious = document.getElementById("lessonPrevious");
const lessonNext = document.getElementById("lessonNext");
const courseProgressText = document.getElementById("courseProgressText");
const restartCourse = document.getElementById("restartCourse");
const courseFinalLink = document.getElementById("courseFinalLink");
const marginLab = document.getElementById("marginLab");

function renderLesson() {
  const lesson = studyLessons[studyIndex];
  const savedAnswer = studyAnswers[studyIndex];
  lessonEvidence.textContent = lesson.evidence;
  lessonCounter.textContent = "Step " + (studyIndex + 1) + " of " + studyLessons.length;
  courseProgress.value = studyIndex + 1;
  courseProgressText.textContent = "Step " + (studyIndex + 1) + " of " + studyLessons.length;
  lessonTitle.textContent = lesson.title;
  lessonFact.textContent = lesson.fact;
  lessonExplanation.textContent = lesson.explain;
  lessonSource.href = lesson.source.url;
  lessonSource.textContent = "Source: " + lesson.source.name + " ↗";
  lessonSourceNote.textContent = lesson.note;
  lessonQuestion.textContent = lesson.question;
  lessonOptions.replaceChildren();
  lessonFeedback.textContent = "";
  lessonPrevious.disabled = studyIndex === 0;
  lessonPrevious.hidden = false;
  lessonNext.hidden = false;
  lessonNext.disabled = savedAnswer === null;
  lessonNext.textContent = studyIndex === studyLessons.length - 1 ? "Finish guided study" : "Next lesson";
  restartCourse.hidden = true;
  courseFinalLink.hidden = true;
  marginLab.hidden = studyIndex !== 6;
  lesson.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "lesson-option";
    button.textContent = option;
    if (savedAnswer !== null) {
      button.disabled = true;
      if (index === lesson.answer) button.classList.add("correct");
      if (index === savedAnswer && savedAnswer !== lesson.answer) button.classList.add("incorrect");
    } else {
      button.addEventListener("click", () => answerLesson(index));
    }
    lessonOptions.appendChild(button);
  });
  if (savedAnswer !== null) {
    const correct = savedAnswer === lesson.answer;
    lessonFeedback.textContent = (correct ? "Correct. " : "Review this point. The best answer is: " + lesson.options[lesson.answer] + ". ") + lesson.feedback;
  }
  if (studyIndex === 6) updateMarginLab();
}

function answerLesson(answerIndex) {
  if (studyAnswers[studyIndex] !== null) return;
  studyAnswers[studyIndex] = answerIndex;
  renderLesson();
}

function finishStudy() {
  const score = studyAnswers.reduce((total, answer, index) => total + (answer === studyLessons[index].answer ? 1 : 0), 0);
  lessonEvidence.textContent = "GUIDED COURSE COMPLETE";
  lessonCounter.textContent = "All " + studyLessons.length + " steps";
  courseProgress.value = studyLessons.length;
  courseProgressText.textContent = "Quick-check score: " + score + " / " + studyLessons.length;
  lessonTitle.textContent = "You completed the guided path";
  lessonFact.textContent = "You covered Amgen’s business description, stated mission and values, reporting detail, FSLDP posting and flyer, FY2025 financials, Q3 2026 results, management guidance, and product-level competition.";
  lessonExplanation.textContent = "Use the capstone quiz below to revisit the facts. For interview answers, cite the period and source, and label your own analysis separately from company statements.";
  lessonSource.href = amgenSources.annual.url;
  lessonSource.textContent = "Return to the FY2025 Form 10-K ↗";
  lessonSourceNote.textContent = "You can retake the lessons or continue to the final review.";
  lessonQuestion.textContent = "Next: take the final knowledge check.";
  lessonOptions.replaceChildren();
  lessonFeedback.replaceChildren();
  marginLab.hidden = true;
  lessonPrevious.hidden = true;
  lessonNext.hidden = true;
  restartCourse.hidden = false;
  courseFinalLink.hidden = false;
}

function updateMarginLab() {
  const metric = document.getElementById("marginMetric").value;
  const metrics = {
    gross: { name: "Gross margin", formula: "($36.751B − $12.037B) ÷ $36.751B", value: (36.751 - 12.037) / 36.751 * 100 },
    operating: { name: "Operating margin", formula: "$9.080B ÷ $36.751B", value: 9.080 / 36.751 * 100 },
    net: { name: "Net margin", formula: "$7.711B ÷ $36.751B", value: 7.711 / 36.751 * 100 }
  };
  const selected = metrics[metric];
  document.getElementById("marginOutput").textContent = selected.name + ": " + selected.value.toFixed(1) + "%";
  document.getElementById("marginFormula").textContent = selected.formula + " = " + selected.value.toFixed(1) + "%. Calculated from filed GAAP amounts.";
}

lessonPrevious.addEventListener("click", () => { if (studyIndex > 0) { studyIndex -= 1; renderLesson(); } });
lessonNext.addEventListener("click", () => {
  if (studyAnswers[studyIndex] === null) return;
  if (studyIndex < studyLessons.length - 1) { studyIndex += 1; renderLesson(); } else finishStudy();
});
restartCourse.addEventListener("click", () => { studyIndex = 0; studyAnswers = Array(studyLessons.length).fill(null); renderLesson(); });
document.getElementById("marginMetric").addEventListener("change", updateMarginLab);
renderLesson();

(async function refreshOfficialNews() {
  try {
    const response = await fetch("./news.json", { cache: "no-store" });
    if (!response.ok) return;
    const data = await response.json();
    if (!Array.isArray(data.items) || !data.items.length) return;
    const cards = document.getElementById("newsCards");
    const safeItems = data.items.slice(0, 6).filter(item => {
      if (!item || !item.title || !item.link) return false;
      try {
        const url = new URL(item.link);
        return url.protocol === "https:" && (url.hostname === "amgen.com" || url.hostname.endsWith(".amgen.com"));
      } catch (error) { return false; }
    });
    if (!safeItems.length) return;
    cards.replaceChildren();
    safeItems.forEach(item => {
      const card = document.createElement("article"); card.className = "news-card";
      const tag = document.createElement("div"); tag.className = "tag"; tag.textContent = (item.publishedAt || "Recent") + " · " + (item.category || "Amgen release");
      const title = document.createElement("h3"); title.textContent = item.title;
      const summary = document.createElement("p"); summary.textContent = item.summary || "Open Amgen’s release for the company-reported details.";
      const link = document.createElement("a"); link.href = item.link; link.target = "_blank"; link.rel = "noopener"; link.textContent = "Read official release ↗";
      card.append(tag, title, summary, link); cards.appendChild(card);
    });
    const date = new Date(data.updatedAt);
    if (!Number.isNaN(date.getTime())) {
      const formatted = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "America/Indianapolis" }).format(date);
      document.getElementById("newsUpdated").textContent = "Saved news snapshot reviewed " + formatted + " · " + safeItems.length + " releases · Amgen Investor Relations source.";
    }
  } catch (error) {
    // Keep the last saved, source-linked cards visible when refresh data is unavailable.
  }
})();

function renderCurrentDate() {
  const now = new Date();
  const shortDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(now).toUpperCase();
  const fullDate = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric" }).format(now);
  const isoDate = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("-");
  const badge = document.getElementById("todayDate");
  const footerDate = document.getElementById("currentDate");
  if (badge) { badge.textContent = "TODAY · " + shortDate; badge.dateTime = isoDate; }
  if (footerDate) { footerDate.textContent = fullDate; footerDate.dateTime = isoDate; }
}
renderCurrentDate();
window.setInterval(renderCurrentDate, 60 * 1000);
