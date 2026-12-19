// Only learner actions persist. All totals are projections of these actions.
const Store = (() => {
  const key = "adobe-academy:v1:" + Data.employee.id;
  const fresh = () => ({
    promptDraft: [],
    decisions: [],
    simulation: null,
    project: null,
    guideChecks: [],
    lessonTime: 168,
    lessonBest: 168,
    completed: [],
    fireflyScore: null,
    fireflyHistory: [],
    earnedOn: null,
    fireflyTask: false,
    bookmarks: [],
    extras: [],
    reservations: [],
    result: null,
    history: [],
    registered: false,
    read: false,
  });
  let state = fresh();
  function load() {
    try {
      state = { ...fresh(), ...JSON.parse(localStorage.getItem(key)) };
    } catch {
      state = fresh();
    }
  }
  load();
  const notify = () => window.dispatchEvent(new Event("academy-change"));
  window.addEventListener("storage", (e) => {
    if (e.key === key) {
      load();
      notify();
    }
  });
  function update(fields) {
    Object.assign(state, fields);
    state.earnedOn =
      state.result >= 80 &&
      Data.courses.every(
        (c) => c.initial === 100 || state.completed.includes(c.id),
      )
        ? state.earnedOn || Date.now()
        : null;
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      document.querySelector("#storage-status").textContent =
        "Storage unavailable. Progress lasts for this session only.";
    }
    notify();
  }
  function snapshot(source = state) {
    const courses = Data.courses.map((c) => ({
      ...c,
      percent: state.completed.includes(c.id) ? 100 : c.initial,
    }));
    const added = courses.filter((c) => c.initial < 100 && c.percent === 100);
    const done = courses.filter((c) => c.percent === 100).length;
    const competencies = Data.competencies.map(([name, base], i) => {
      const gain = added.filter((c) => c.skill === i).length * 5;
      const scores = source.history[0]?.skills;
      const assessment = scores
        ? (scores[i] - base) * 0.4
        : i === 2 && source.result !== null
          ? (source.result - 60) * 0.25
          : 0;
      return {
        name,
        value: Math.min(100, Math.round(base + gain + assessment)),
      };
    });
    const readiness = Math.round(
      competencies.reduce((sum, c) => sum + c.value, 0) / competencies.length,
    );
    const passed = state.result >= 80;
    const certified = passed && done === courses.length;
    const certificates = [
      ...Data.certificates,
      ...(certified ? [Data.pathway] : []),
    ];
    const minutes =
      390 +
      Data.electives
        .filter((c) => state.extras.includes(c.id))
        .reduce((sum, c) => sum + c.minutes, 0) +
      added.reduce((sum, c) => sum + c.minutes * (1 - c.initial / 100), 0);
    return {
      ...state,
      courses,
      done,
      competencies,
      readiness,
      passed,
      certified,
      certificates,
      percent: Math.round((done / courses.length) * 100),
      hours: +(minutes / 60).toFixed(1),
      next: courses.findIndex((c) => c.percent < 100),
    };
  }
  function estimate(s) {
    const minutes = s.courses.reduce(
      (sum, c) => sum + (c.minutes * (100 - c.percent)) / 100,
      0,
    );
    const date = new Date();
    date.setDate(date.getDate() + Math.ceil(minutes / 20));
    const estimate = date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
    return { minutes, estimate };
  }
  return {
    estimate,
    lessonProgress(best = state.lessonBest) {
      return (
        (best >= 396 ? 85 : Math.min(84, Math.round((85 * best) / 396))) +
        (state.promptDraft.length ? 15 : 0)
      );
    },
    saveChecks(guideChecks){update({guideChecks})},
    saveProject(project){const next={...state,project};localStorage.setItem(key,JSON.stringify(next));state=next;notify()},
    saveSimulation(simulation){update({simulation})},
    saveDecisions(decisions){ update({decisions}) },
    saveLesson(lessonTime, lessonBest) {
      update({ lessonTime, lessonBest });
    },
    savePrompt(promptDraft) {
      update({ promptDraft });
    },
    snapshot,
    toggle(field, id) {
      if (!["bookmarks", "extras", "reservations"].includes(field)) return;
      const current = state[field];
      update({
        [field]: current.includes(id)
          ? current.filter((x) => x !== id)
          : [...current, id],
      });
    },
    firefly(action, answers) {
      const id = Data.firefly.id;
      const changes = {};
      if (action === "task") changes.fireflyTask = true;
      if (action === "quiz") {
        const quiz = Data.firefly.quiz;
        changes.fireflyScore = Math.round(
          (100 * quiz.filter((q, i) => answers[i] === q[2]).length) /
            quiz.length,
        );
      }
      if (action === "quiz")
        changes.fireflyHistory = [
          { date: Date.now(), result: changes.fireflyScore },
          ...state.fireflyHistory,
        ];
      const next = { ...state, ...changes };
      if (
        next.fireflyTask &&
        next.fireflyScore >= 80 &&
        !state.completed.includes(id)
      )
        changes.completed = [...state.completed, id];
      update(changes);
    },
    complete(id) {
      if (id === Data.firefly.id) return;
      const c = snapshot().courses.find((c) => c.id === id);
      if (c && c.percent < 100) update({ completed: [...state.completed, id] });
    },
    assess(answers) {
      const questions = Data.assessment;
      const percent = (items) =>
        Math.round(
          (100 *
            items.filter((q) => answers[questions.indexOf(q)] === q[3])
              .length) /
            items.length,
        );
      const result = percent(questions);
      const skills = Data.competencies.map((_, i) =>
        percent(questions.filter((q) => q[0] === i)),
      );
      const attempt = { date: Date.now(), result, skills };
      const history = [attempt, ...state.history];
      attempt.readiness = snapshot({ ...state, history }).readiness;
      update({ result, history });
    },
    register: () => update({ registered: !state.registered }),
    read: () => update({ read: true }),
    reset: () => update(fresh()),
  };
})();
