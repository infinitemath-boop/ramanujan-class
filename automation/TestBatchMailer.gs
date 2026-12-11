/**
 * Ramanujan Class: automatic e-mails for the CSIR NET Test Batch Dec 2026.
 *
 * What it does (runs by itself every 15 minutes once set up):
 *   1. Reminder 24 hours before each paper opens (6:30 PM the day before) and again 8 hours before
 *      (10:30 AM on the test day), with that paper's syllabus, to every active student in the courses
 *      "CSIR NET Foundation Course" and "CSIR NET TEST BATCH 2026".
 *      If the script is switched on late, it sends only the most recent reminder that is still due.
 *   2. A personal SWOT analysis report to every student who attempted the paper, when the answer key
 *      opens (10:00 AM the next day), because the rank list is final then.
 *   3. One summary to the teacher account after each run that sent mail.
 *
 * Student names, courses and e-mails are read from the app's database (accounts and roster) at send time.
 * Nothing about students is stored in this file.
 *
 * Setup: see SETUP-TESTBATCH-MAIL.md next to this file.
 */

const TBM = {
  FIREBASE_PROJECT: "ramanujan-class1",
  APP_URL: "https://app.ramanujanclass.org/",
  COURSES: ["csir net foundation course", "csir net test batch 2026"],
  SENDER_NAME: "Ramanujan Class",
  REMINDER_HOURS: [24, 8],
  MCQ: { plus: 3, minus: 0.75 }, MSQ: { plus: 4 }, MINUTES: 90
};
const TBM_FS = "https://firestore.googleapis.com/v1/projects/" + TBM.FIREBASE_PROJECT + "/databases/(default)/documents";

// Same schedule as testbatch.js in the app. kw: topic -> words that mark a question as that topic (for the SWOT).
const TBM_SCHED = [
  { id:"tb-t1", code:"T1", title:"Algebra I", unit:"Unit 2", date:"2026-11-20", open:"2026-11-20T18:00:00+05:30",
    syl:"Elementary number theory, combinatorics, groups, subgroups, normal subgroups, homomorphisms, permutation groups, class equation, Sylow theorems",
    kw:{ "Number theory":"congruen|prime|divis|gcd|mod |\\\\phi|euler|totient", "Combinatorics":"ways|arrange|choose|binom", "Permutation groups":"S_\\d|A_\\d|permutation|cycle|transposition", "Sylow theorems":"sylow|order p|p-group", "Homomorphisms":"homomorph|isomorph|kernel|automorph", "Subgroups and normal subgroups":"subgroup|normal|coset|index|quotient", "Class equation":"conjugacy|class equation|centre|center" } },
  { id:"tb-t2", code:"T2", title:"Algebra II", unit:"Unit 2", date:"2026-11-22",
    syl:"Rings, ideals, prime and maximal ideals, quotient rings, UFD, PID, Euclidean domains, polynomial rings, irreducibility, field extensions, Galois theory, finite fields",
    kw:{ "Ideals and quotient rings":"ideal|quotient", "UFD, PID, Euclidean domains":"UFD|PID|euclidean|factori", "Polynomials and irreducibility":"irreducib|polynomial", "Field extensions and Galois theory":"extension|galois|splitting|degree \\[|\\[\\\\Q", "Finite fields":"finite field|\\\\F_|F_\\{|GF" } },
  { id:"tb-t3", code:"T3", title:"Linear Algebra I", unit:"Unit 1", date:"2026-11-24",
    syl:"Vector spaces, bases, dimension, linear transformations, matrices, rank, systems of equations, determinants",
    kw:{ "Vector spaces, bases, dimension":"subspace|basis|dimension|span|independent", "Linear transformations":"linear (map|transformation|operator)|kernel|null", "Rank and systems of equations":"rank|system|solution", "Determinants":"det" } },
  { id:"tb-t4", code:"T4", title:"Linear Algebra II", unit:"Unit 1", date:"2026-11-26",
    syl:"Eigenvalues and eigenvectors, Cayley–Hamilton, minimal polynomial, diagonalisation, Jordan and rational canonical forms, inner product spaces, quadratic forms",
    kw:{ "Eigenvalues and diagonalisation":"eigen|diagonali", "Minimal polynomial and canonical forms":"minimal polynomial|jordan|rational canonical|nilpotent", "Inner product spaces":"inner product|orthogonal|unitary|hermitian|self-adjoint", "Quadratic forms":"quadratic form|positive definite|signature" } },
  { id:"tb-t5", code:"T5", title:"Complex Analysis", unit:"Unit 2", date:"2026-11-28",
    syl:"Analytic functions, Cauchy–Riemann equations, Cauchy's theorem and formula, Liouville, maximum modulus, Taylor and Laurent series, residues, conformal and Möbius maps",
    kw:{ "Analytic functions and C-R equations":"analytic|holomorphic|entire|riemann equation|harmonic", "Cauchy's theorem, Liouville, maximum modulus":"liouville|maximum modulus|cauchy|schwarz", "Series and singularities":"laurent|taylor|singular|pole|radius", "Residues and contour integrals":"residue|\\\\oint|contour|\\\\int", "Conformal and Möbius maps":"m[oö]bius|conformal|bilinear|\\\\frac\\{az" } },
  { id:"tb-t6", code:"T6", title:"Real Analysis I", unit:"Unit 1", date:"2026-11-30",
    syl:"Sequences and series of reals, limsup/liminf, continuity, uniform continuity, differentiability, mean value theorems, Riemann integral, improper integrals",
    kw:{ "Sequences, limsup and liminf":"sequence|limsup|liminf|\\\\limsup|\\\\liminf", "Series of reals":"series|\\\\sum", "Continuity and uniform continuity":"continu", "Differentiability and MVT":"differentiab|mean value|derivative", "Riemann and improper integrals":"integra|\\\\int" } },
  { id:"tb-t7", code:"T7", title:"Real Analysis II", unit:"Unit 1", date:"2026-12-02",
    syl:"Sequences and series of functions, uniform convergence, power series, functions of several variables, metric spaces, compactness, connectedness, Lebesgue measure and integral",
    kw:{ "Uniform convergence":"uniform", "Power series":"power series|radius|x\\^n", "Several variables":"\\(x,y\\)|partial|\\\\R\\^2|directional|jacobian", "Riemann and Lebesgue integration":"integra|\\\\int|measure", "Differentiation and Taylor":"differentiab|taylor|mean value|derivative" } },
  { id:"tb-t8", code:"T8", title:"Topology", unit:"Unit 2", date:"2026-12-04",
    syl:"Basis, dense sets, subspace and product topology, separation axioms, connectedness, compactness",
    kw:{ "Compactness":"compact", "Connectedness":"connected|component", "Separation axioms":"hausdorff|regular|normal|T_1|frechet", "Dense sets and Baire":"dense|baire|interior|closure", "Bases, subspace and product topology":"basis|base |product|subspace|quotient|order topology|lower limit|generated" } },
  { id:"tb-t9", code:"T9", title:"ODE & PDE", unit:"Unit 3", date:"2026-12-07",
    syl:"Existence and uniqueness, linear ODEs, Sturm–Liouville problems, Green's function; Lagrange and Charpit methods, classification of second-order PDEs, Laplace, heat and wave equations",
    kw:{ "Existence and uniqueness":"lipschitz|unique|existence|picard|initial value", "Linear ODEs":"wronskian|linearly independent|general solution|y''|y'' ", "Sturm–Liouville and Green's function":"sturm|liouville|eigenvalue|green", "First-order PDEs (Lagrange, Charpit)":"charpit|lagrange|characteristic|integral surface", "Second-order PDEs":"elliptic|hyperbolic|parabolic|laplace|heat|wave" } },
  { id:"tb-t10", code:"T10", title:"Numerical Analysis & Calculus of Variations", unit:"Unit 3", date:"2026-12-10", key:"2026-12-12T10:00:00+05:30",
    syl:"Roots of equations, interpolation, numerical differentiation and integration, numerical solution of ODEs; Euler–Lagrange equation, variational problems",
    kw:{ "Roots of equations":"newton|bisection|secant|raphson|root|convergence", "Interpolation":"interpol|lagrange polynomial|divided difference", "Numerical integration":"trapezoidal|simpson|quadrature|gauss", "Numerical ODE":"euler method|runge|kutta|step", "Calculus of variations":"functional|extremal|euler.lagrange|variation" } },
  { id:"tb-t11", code:"T11", title:"Integral Equations & Classical Mechanics", unit:"Unit 3", date:"2026-12-13",
    syl:"Fredholm and Volterra equations, separable kernels, resolvent kernel; generalised coordinates, Lagrange and Hamilton equations, central force, rigid body motion",
    kw:{ "Integral equations":"fredholm|volterra|kernel|resolvent|integral equation", "Lagrangian mechanics":"lagrangian|generali[sz]ed coordinate|constraint", "Hamiltonian mechanics":"hamilton|canonical|poisson bracket", "Central force and rigid bodies":"central force|kepler|rigid|moment of inertia|orbit" } },
  { id:"tb-ft1", code:"FT1", title:"Full Test 1", unit:"Units 1–3", date:"2026-12-16", syl:"Complete Units 1–3 + Part A General Aptitude", kw:{} },
  { id:"tb-ft2", code:"FT2", title:"Full Test 2", unit:"Units 1–3", date:"2026-12-20", syl:"Complete Units 1–3 + Part A General Aptitude", kw:{} },
  { id:"tb-ft3", code:"FT3", title:"Full Test 3", unit:"Units 1–3", date:"2026-12-23", syl:"Complete Units 1–3 + Part A General Aptitude", kw:{} }
];

/* ---------------- setup and the timer ---------------- */

/** Run once by hand: starts the 15-minute timer. */
function setup() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === "tick").forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger("tick").timeBased().everyMinutes(15).create();
  const st = students_();
  Logger.log("Ready. " + st.length + " students will get Test Batch mails. Timer: every 15 minutes.");
  tick();
}

/** Run by hand to see what would happen, without sending anything. */
function dryRun() { tick({ dry: true }); }

/** Run by hand: sends a sample reminder and a sample SWOT (latest paper) to the teacher account only. */
function sendSamplesToMe() {
  const me = Session.getEffectiveUser().getEmail();
  const s = TBM_SCHED.find(x => openAt_(x) > Date.now()) || TBM_SCHED[TBM_SCHED.length - 1];
  mail_(me, reminderMail_(s, "Teacher (sample)", 8));
  const done = TBM_SCHED.filter(x => keyAt_(x) <= Date.now()).pop();
  if (done) {
    const ctx = paperCtx_(done), rows = ctx ? ctx.rows : [];
    if (rows.length) mail_(me, swotMail_(done, ctx, rows[0], "Teacher (sample: " + rows[0].name + ")"));
  }
  Logger.log("Samples sent to " + me);
}

/** The timer. */
function tick(opt) {
  opt = opt || {};
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) return;
  try {
    const props = PropertiesService.getScriptProperties(), now = Date.now(), log = [];
    TBM_SCHED.forEach(s => {
      const open = openAt_(s);
      // Reminders: only the latest one that is due, and only before the paper opens.
      if (now < open) {
        const due = TBM.REMINDER_HOURS.filter(h => now >= open - h * 3600000);
        if (due.length) {
          const h = Math.min.apply(null, due), key = "rem:" + s.id + ":" + h;
          if (!props.getProperty(key)) {
            const st = students_(), sent = [];
            st.forEach(p => { if (!opt.dry) mail_(p.email, reminderMail_(s, p.name, h)); sent.push(p.name); });
            if (!opt.dry) due.forEach(x => props.setProperty("rem:" + s.id + ":" + x, String(now)));
            log.push(s.code + " " + h + "-hour reminder" + (opt.dry ? " (dry run)" : "") + " to " + sent.length + " students: " + sent.join(", "));
          }
        }
      }
      // SWOT: when the key opens (attempts before it count for the rank list). Not later than 3 days after.
      const kAt = keyAt_(s), sk = "swot:" + s.id;
      if (now >= kAt && now < kAt + 3 * 86400000 && !props.getProperty(sk)) {
        const ctx = paperCtx_(s);
        if (!ctx) { log.push(s.code + " SWOT: paper file not found yet, will retry."); return; }
        const emails = emailsByUid_(), sent = [], missing = [];
        ctx.rows.forEach(r => {
          const to = emails[r.id];
          if (!to) { missing.push(r.name); return; }
          if (!opt.dry) mail_(to, swotMail_(s, ctx, r, r.name));
          sent.push(r.name + " (" + fmt_(r.score) + ")");
        });
        if (!opt.dry) props.setProperty(sk, String(now));
        log.push(s.code + " SWOT reports" + (opt.dry ? " (dry run)" : "") + " to " + sent.length + " participants: " + sent.join(", ") +
          (missing.length ? ". No e-mail on file for: " + missing.join(", ") : ""));
      }
    });
    if (log.length) {
      Logger.log(log.join("\n"));
      if (!opt.dry) MailApp.sendEmail({ to: Session.getEffectiveUser().getEmail(), name: TBM.SENDER_NAME,
        subject: "Test Batch mails sent", body: log.join("\n\n") });
    } else Logger.log("Nothing due now.");
  } finally { lock.releaseLock(); }
}

/* ---------------- people ---------------- */

function students_() {
  const acc = list_("accounts"), roster = list_("roster"), em = {};
  roster.forEach(d => { if (d.f.email) em[d.id] = String(d.f.email).trim(); });
  const now = Date.now();
  return acc.filter(d => {
    const b = String(d.f.batch || "").trim().toLowerCase();
    if (TBM.COURSES.indexOf(b) < 0) return false;
    if (d.f.active === false) return false;
    if (d.f.validUntilMs && Number(d.f.validUntilMs) < now) return false;
    return !!em[d.id];
  }).map(d => ({ id: d.id, name: String(d.f.name || "Student"), email: em[d.id] }));
}
function emailsByUid_() { const m = {}; list_("roster").forEach(d => { if (d.f.email) m[d.id] = String(d.f.email).trim(); }); return m; }

/* ---------------- mails ---------------- */

function reminderMail_(s, name, h) {
  const open = openAt_(s), when = istLong_(open), keyWhen = istLong_(keyAt_(s));
  const lead = h >= 24 ? "tomorrow" : "today";
  const syl = s.syl.split(/;\s*|,\s*/).filter(Boolean);
  const html =
    '<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#1b1b1b;max-width:620px">' +
    '<p>Dear ' + esc_(first_(name)) + ',</p>' +
    '<p>This is a reminder that <b>CSIR NET Test Batch ' + s.code + ': ' + esc_(s.title) + '</b> (' + esc_(s.unit) + ') opens <b>' + lead + ', ' + esc_(when) + '</b>.</p>' +
    '<table style="border-collapse:collapse;margin:8px 0 14px">' +
    row_("Paper", s.code + " · " + s.title) + row_("Opens", when) + row_("Duration", TBM.MINUTES + " minutes") +
    row_("Pattern", "20 MCQ (+3, −0.75) and 10 MSQ (+4, no negative) = 100 marks") +
    row_("Questions", "Half are real CSIR NET / GATE previous-year questions") +
    row_("Answer key", keyWhen + " (attempts submitted before this count for the rank list)") + '</table>' +
    '<p style="margin-bottom:4px"><b>Syllabus for this paper</b></p><ul style="margin-top:4px">' +
    syl.map(x => '<li>' + esc_(x) + '</li>').join("") + '</ul>' +
    '<p>Sign in to the Ramanujan Class app and open <b>Test Batch</b>: <a href="' + TBM.APP_URL + '">' + TBM.APP_URL + '</a></p>' +
    '<p style="color:#555">Tip: in MCQs a wrong answer costs 0.75, so skip a question rather than guess blindly. In MSQs there is no negative mark, but every correct option must be chosen.</p>' +
    '<p>All the best,<br>Ramanujan Class</p></div>';
  return { subject: "Reminder: " + s.code + " " + s.title + " opens " + lead + " at " + istTime_(open) + " (CSIR NET Test Batch)", html: html };
}

function paperCtx_(s) {
  const p = papers_()[s.id]; if (!p) return null;
  const rows = list_("results/" + s.id + "/entries").map(d => Object.assign({ id: d.id }, d.f))
    .filter(r => typeof r.score === "number")
    .sort((a, b) => b.score - a.score || (a.timeSec || 0) - (b.timeSec || 0));
  const qinfo = p.qs.map((q, i) => {
    const m = String(q.q).match(/^\[([^\]]+)\]\s*/), src = m ? m[1] : "";
    const text = String(q.q).replace(/^\[[^\]]+\]\s*/, "");
    return { n: i + 1, t: q.t, pyq: /CSIR|GATE/i.test(src), src: src, topic: topicOf_(s, text), stem: plain_(text).slice(0, 90) };
  });
  // class accuracy per question
  const acc = qinfo.map(() => ({ ok: 0, n: 0 }));
  rows.forEach(r => (r.qs || []).forEach(x => { if (acc[x.i]) { acc[x.i].n++; if (x.r === 1) acc[x.i].ok++; } }));
  const avg = rows.length ? rows.reduce((t, r) => t + r.score, 0) / rows.length : 0;
  return { paper: p, rows: rows, qinfo: qinfo, acc: acc, avg: avg, top: rows.length ? rows[0].score : 0 };
}

function swotMail_(s, ctx, r, name) {
  const qi = ctx.qinfo, N = ctx.rows.length, rank = ctx.rows.findIndex(x => x.id === r.id) + 1;
  const st = qi.map(() => 0); (r.qs || []).forEach(x => { if (x.i in st) st[x.i] = x.r; });
  const grp = (f) => { const g = { ok: 0, bad: 0, skip: 0, n: 0 }; qi.forEach((q, i) => { if (!f(q)) return; g.n++; if (st[i] === 1) g.ok++; else if (st[i] === -1) g.bad++; else g.skip++; }); return g; };
  const mcq = grp(q => q.t === "mcq"), msq = grp(q => q.t === "msq"), pyq = grp(q => q.pyq), book = grp(q => !q.pyq);
  const topics = {}; qi.forEach((q, i) => { const k = q.topic || "Other"; (topics[k] = topics[k] || { ok: 0, bad: 0, skip: 0, n: 0, wrong: [] }).n++;
    const t = topics[k]; if (st[i] === 1) t.ok++; else if (st[i] === -1) { t.bad++; t.wrong.push(q.n); } else t.skip++; });
  const pct = g => g.n ? Math.round(100 * g.ok / g.n) : 0;
  const negLost = mcq.bad * TBM.MCQ.minus, unattemptedMarks = mcq.skip * TBM.MCQ.plus + msq.skip * TBM.MSQ.plus;
  const timeMin = Math.round((r.timeSec || 0) / 60), pctile = N > 1 ? Math.round(100 * (N - rank) / (N - 1)) : 100;

  const S = [], W = [], O = [], T = [];
  Object.keys(topics).forEach(k => { const t = topics[k]; if (t.n >= 2 && t.ok / t.n >= 0.7) S.push(k + ": " + t.ok + " of " + t.n + " correct."); });
  if (pct(pyq) >= 60) S.push("Previous-year questions: " + pyq.ok + " of " + pyq.n + " correct. You are handling the real exam style well.");
  if (mcq.n && mcq.bad === 0 && mcq.ok > 0) S.push("No negative marks in the MCQs: careful, disciplined answering.");
  if (rank && rank <= Math.max(1, Math.ceil(N / 4))) S.push("Rank " + rank + " of " + N + ": you are in the top quarter of the batch.");
  qi.forEach((q, i) => { const a = ctx.acc[i]; if (st[i] === 1 && a.n >= 3 && a.ok / a.n <= 0.34) S.push("You solved Q" + q.n + " (" + (q.topic || "this paper") + "), which most of the batch got wrong."); });

  Object.keys(topics).forEach(k => { const t = topics[k]; if (t.bad + t.skip >= Math.max(1, Math.ceil(t.n / 2))) W.push(k + ": " + t.ok + " of " + t.n + " correct" + (t.wrong.length ? " (wrong: Q" + t.wrong.join(", Q") + ")" : "") + "."); });
  if (msq.n && pct(msq) < 50) W.push("MSQs: " + msq.ok + " of " + msq.n + " fully correct. In an MSQ every correct option must be chosen; check each option on its own.");
  if (mcq.n && pct(mcq) < 50) W.push("MCQs: " + mcq.ok + " of " + mcq.n + " correct.");
  if (pyq.n && pct(pyq) < 50) W.push("Previous-year questions: " + pyq.ok + " of " + pyq.n + " correct. These are exactly the kind asked in the exam.");

  if (unattemptedMarks > 0) O.push((mcq.skip + msq.skip) + " questions left unanswered (" + unattemptedMarks + " marks). MSQs carry no negative marking, so attempt every MSQ you can narrow down.");
  const wrongList = qi.filter((q, i) => st[i] !== 1).map(q => q.n);
  if (wrongList.length) O.push("Read the detailed answer key (open now in the app under Test Batch) for Q" + wrongList.slice(0, 12).join(", Q") + (wrongList.length > 12 ? " and the rest" : "") + ", and redo them without notes in two days.");
  const nxt = TBM_SCHED.find(x => openAt_(x) > Date.now());
  if (nxt) O.push("Next paper: " + nxt.code + " " + nxt.title + " on " + istLong_(openAt_(nxt)) + ". Syllabus: " + nxt.syl + ".");

  if (negLost >= 3) T.push("Negative marking cost you " + fmt_(negLost) + " marks (" + mcq.bad + " wrong MCQs). In the real exam this can decide qualification; answer an MCQ only when you can eliminate at least two options.");
  if (r.timeSec && r.timeSec >= 0.95 * TBM.MINUTES * 60) T.push("You used " + timeMin + " of " + TBM.MINUTES + " minutes. Time pressure: do a first pass of sure questions, then come back.");
  if (N > 1 && r.score < ctx.avg) T.push("Your score is below the batch average (" + fmt_(ctx.avg) + "). The full tests on 16, 20 and 23 Dec cover all units (exam: 27 Dec), so close these gaps first.");
  if (!S.length) S.push("You completed the paper and every question you attempted is now a learning point. Keep the routine going.");
  if (!W.length) W.push("No weak topic in this paper. Keep revising the previous-year questions so it stays that way.");
  if (!T.length) T.push("No major threat in this paper. Keep up the speed and accuracy in the full tests.");

  const list = a => '<ul style="margin-top:4px">' + a.map(x => '<li>' + esc_(x) + '</li>').join("") + '</ul>';
  const html =
    '<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#1b1b1b;max-width:640px">' +
    '<p>Dear ' + esc_(first_(name)) + ',</p>' +
    '<p>Here is your SWOT analysis for <b>CSIR NET Test Batch ' + s.code + ': ' + esc_(s.title) + '</b> (' + esc_(dateIst_(openAt_(s))) + ').</p>' +
    '<table style="border-collapse:collapse;margin:8px 0 14px">' +
    row_("Score", fmt_(r.score) + " / 100") + row_("Rank", rank + " of " + N + (N > 1 ? " (" + pctile + " percentile)" : "")) +
    row_("Batch average / top", fmt_(ctx.avg) + " / " + fmt_(ctx.top)) +
    row_("MCQ (20)", mcq.ok + " correct, " + mcq.bad + " wrong (−" + fmt_(negLost) + "), " + mcq.skip + " skipped") +
    row_("MSQ (10)", msq.ok + " fully correct, " + msq.bad + " wrong, " + msq.skip + " skipped") +
    row_("Previous-year questions", pyq.ok + " of " + pyq.n + " correct") + row_("Textbook questions", book.ok + " of " + book.n + " correct") +
    row_("Time used", timeMin + " of " + TBM.MINUTES + " minutes") + '</table>' +
    '<p style="margin-bottom:0"><b style="color:#1a7f37">Strengths</b></p>' + list(S) +
    '<p style="margin-bottom:0"><b style="color:#b42318">Weaknesses</b></p>' + list(W) +
    '<p style="margin-bottom:0"><b style="color:#175cd3">Opportunities</b></p>' + list(O) +
    '<p style="margin-bottom:0"><b style="color:#b54708">Threats</b></p>' + list(T) +
    '<p>Topic-wise: ' + Object.keys(topics).map(k => esc_(k) + " " + topics[k].ok + "/" + topics[k].n).join(" · ") + '</p>' +
    '<p>Detailed answer key: <a href="' + TBM.APP_URL + '">' + TBM.APP_URL + '</a> → Test Batch → ' + s.code + '.</p>' +
    '<p>Keep going,<br>Ramanujan Class</p></div>';
  return { subject: "Your SWOT report: " + s.code + " " + s.title + " (score " + fmt_(r.score) + ", rank " + rank + "/" + N + ")", html: html };
}

/* ---------------- helpers ---------------- */

function mail_(to, m) {
  MailApp.sendEmail({ to: to, name: TBM.SENDER_NAME, subject: m.subject, htmlBody: m.html,
    body: m.html.replace(/<li>/g, "\n- ").replace(/<\/(p|tr|ul)>/g, "\n").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/[ \t]+/g, " ") });
}
function papers_() {
  const txt = UrlFetchApp.fetch(TBM.APP_URL + "tbpapers.js?t=" + Date.now(), { muteHttpExceptions: true }).getContentText();
  try { const window = {}; eval(txt); return window.TB_PAPERS || {}; } catch (e) { return {}; }
}
function topicOf_(s, text) {
  const kw = s.kw || {}, t = text.toLowerCase();
  for (const k in kw) { if (new RegExp(kw[k], "i").test(t)) return k; }
  return "Other " + s.title + " topics";
}
function list_(path) {
  const out = []; let token = "";
  do {
    const url = TBM_FS + "/" + path + "?pageSize=300" + (token ? "&pageToken=" + encodeURIComponent(token) : "");
    const r = UrlFetchApp.fetch(url, { headers: { Authorization: "Bearer " + ScriptApp.getOAuthToken() }, muteHttpExceptions: true });
    if (r.getResponseCode() !== 200) throw new Error("Firestore " + path + ": " + r.getResponseCode() + " " + r.getContentText().slice(0, 200));
    const j = JSON.parse(r.getContentText());
    (j.documents || []).forEach(d => out.push({ id: d.name.split("/").pop(), f: val_({ mapValue: { fields: d.fields || {} } }) }));
    token = j.nextPageToken || "";
  } while (token);
  return out;
}
function val_(v) {
  if (!v) return null;
  if ("stringValue" in v) return v.stringValue;
  if ("integerValue" in v) return Number(v.integerValue);
  if ("doubleValue" in v) return v.doubleValue;
  if ("booleanValue" in v) return v.booleanValue;
  if ("timestampValue" in v) return v.timestampValue;
  if ("nullValue" in v) return null;
  if ("arrayValue" in v) return (v.arrayValue.values || []).map(val_);
  if ("mapValue" in v) { const o = {}, f = v.mapValue.fields || {}; Object.keys(f).forEach(k => o[k] = val_(f[k])); return o; }
  return null;
}
function openAt_(s) { return new Date(s.open || (s.date + "T18:30:00+05:30")).getTime(); }
function keyAt_(s) { if (s.key) return new Date(s.key).getTime(); const d = new Date(s.date + "T10:00:00+05:30"); d.setUTCDate(d.getUTCDate() + 1); return d.getTime(); }
function istLong_(t) { return Utilities.formatDate(new Date(t), "Asia/Kolkata", "EEE d MMM yyyy, h:mm a") + " IST"; }
function istTime_(t) { return Utilities.formatDate(new Date(t), "Asia/Kolkata", "h:mm a"); }
function dateIst_(t) { return Utilities.formatDate(new Date(t), "Asia/Kolkata", "d MMM yyyy"); }
function fmt_(x) { return String(Math.round(Number(x || 0) * 100) / 100); }
function first_(n) { return String(n || "Student").trim(); }
function esc_(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function row_(a, b) { return '<tr><td style="padding:3px 14px 3px 0;color:#555;vertical-align:top">' + esc_(a) + '</td><td style="padding:3px 0"><b>' + esc_(b) + '</b></td></tr>'; }
function plain_(t) { return String(t).replace(/\\\(|\\\)|\\\[|\\\]/g, "").replace(/\\[a-zA-Z]+/g, " ").replace(/[{}]/g, "").replace(/\s+/g, " ").trim(); }
