const Academy = (() => {
  const { $, icon, button, card, row, progress, modal } = UI;
  UI.init();
  const list = (items) => items.map((x) => "<li>" + x + "</li>").join("");
  const primary = (id, label) => button(id, label, "primary");
  const stages = ["Discover", "Learn", "Practice", "Certify", "Apply"];
  const labels = ["Skills on target", "Learning hours", "Certifications"];
  const delta = (n) => (n > 0 ? "+" : "") + n;
  const stage = (s) =>
    s.certified
      ? 4
      : s.done === s.courses.length
        ? 3
        : s.next === s.courses.length - 1
          ? 2
          : 1;
  const eventRows = (s) =>
    Data.events
      .map(([symbol, title, time], i) =>
        row(
          "event:" + i,
          title,
          [
            s.result === null
              ? time
              : "Score: " +
                s.result +
                "% · " +
                (s.passed ? "Passed" : "Retake available"),
            (s.registered ? "Registered · " : "") + time,
            s.certified ? "Earned" : time,
          ][i],
          symbol,
        ),
      )
      .join("");
  function act(action) {
    if(action==="workflowGuide")return location.assign("guide.html");
    if(action==="details")return location.assign("lesson.html#course-details");if(action==="lesson"||action==="scenario"||action==="generate"||action==="project")return location.assign(action+".html");
    const [kind, id] = action.split(":"),
      i = Number(id);
    const s = Store.snapshot(),
      c = s.courses[i];
    const all = () => location.assign("pathway.html#modules");
    switch (kind) {
      case "catalogItem":
        return location.assign("catalog.html?item=" + encodeURIComponent(id));
      case "next":
        return s.next < 0 ? all() : act("course:" + s.next);
      case "courses":
        return all();
      case "course":
        if (c.id === Data.firefly.id) return location.assign("course.html");
        return modal(
          c.name,
          `<p>Module ${i + 1} of ${s.courses.length} · ${c.minutes} min · ${s.competencies[c.skill].name}</p>` +
            progress(c.percent, c.name) +
            "<p>" +
            c.task +
            "</p>" +
            (c.percent === 100
              ? "<b>Completed</b>"
              : primary("complete:" + i, "Mark activity complete")),
        );
      case "complete":
        Store.complete(c.id);
        return modal(
          "Module completed",
          "<p>" +
            c.name +
            " is complete. Your pathway is now " +
            Store.snapshot().percent +
            "% complete.</p>" +
            primary("courses", "Review pathway"),
        );
      case "score":
        return modal(
          "AI readiness · " + s.readiness + "%",
          "<p>Readiness is the average of four competency scores. The target is " +
            Data.target +
            "%.</p>" +
            s.competencies
              .map((x) => "<p>" + x.name + "</p>" + progress(x.value, x.name))
              .join("") +
            primary("event:0", "View assessment"),
        );
      case "metric":
        if (i === 0) return act("score");
        if (i === 1)
          return modal(
            labels[i],
            "<p>" +
              s.hours +
              " hours across courses and workshops, including completed practice activities.</p><p>Last month: " +
              Data.trends[i][6] +
              " hours.</p>" +
              primary("courses", "View courses"),
          );
        return location.assign("certifications.html#credentials");
      case "calendar":
      case "alerts":
        if (kind === "alerts") Store.read();
        return modal(
          kind === "alerts" ? "Notifications" : "Learning calendar",
          eventRows(s),
        );
      case "event":
        if (i === 0) return location.assign("readiness.html");
        if (i === 1)
          return modal(
            "Live workshop · Firefly",
            "<p>Tomorrow · 11:00–11:45 AM, local time</p><p>Bring a fictional campaign brief and practice refining generated imagery.</p><p>" +
              (s.registered
                ? "Registered in this demo."
                : "Registration is simulated.") +
              "</p>" +
              primary(
                "register",
                s.registered ? "Cancel registration" : "Register for workshop",
              ),
          );
        return modal(
          Data.pathway + " certification",
          "<p>" +
            (s.certified
              ? "Certificate earned."
              : "Complete all modules and pass the AI assessment to earn this certificate.") +
            "</p>" +
            row("courses", "Modules", s.done + " of " + s.courses.length) +
            row(
              "event:0",
              "AI assessment",
              s.passed ? "Passed" : "80% required",
            ),
        );
      case "register":
        Store.register();
        return act("event:1");
      case "guide":
        return modal(
          Data.guides[i][0],
          "<ol>" + list(Data.guides[i].slice(1)) + "</ol>",
        );
      case "step":
        return modal(
          stages[i],
          "<p>" +
            [
              "Explore AI concepts and choose a pathway.",
              "Build skills through guided learning modules.",
              "Complete the creative capstone.",
              "Pass the AI assessment and finish your pathway.",
              "Use the checklists to review your next creative project.",
            ][i] +
            "</p>" +
            primary(
              ["score", "courses", "course:11", "event:2", "guide:1"][i],
              [
                "View readiness",
                "Review modules",
                "View capstone",
                "Review requirements",
                "Open checklist",
              ][i],
            ),
        );
      case "profile":
        return modal(
          Data.employee.name,
          "<p>" +
            Data.employee.role +
            " · " +
            Data.brand +
            "</p><p>Demo progress is saved in this browser.</p>" +
            button("confirm", "Reset demo progress", "link"),
        );
      case "confirm":
        return modal(
          "Reset demo progress?",
          "<p>Restore the original learning progress, assessment and registration data.</p>" +
            primary("reset", "Reset progress") +
            button("close", "Cancel", "cancel"),
        );
      case "reset":
        Store.reset();
        return $("dialog").close();
      case "help":
        return modal(
          "Help & support",
          "<p>Select Continue learning to open your next module. Use search to find a course, competency or guide.</p><p>Locked destinations are planned screens. This prototype stores progress locally. Open your profile to reset it.</p>",
        );
    }
  }
  document.addEventListener("submit", (e) => {
    if (!e.target.matches("form[role=search]")) return;
    e.preventDefault();
    if ($("#results button")) $("#results button").click();
  });
  const search = $("input[type=search]"),
    results = $("#results");
  function find() {
    const q = search.value.trim().toLowerCase();
    results.hidden = !q;
    const s = Store.snapshot();
    const items = [
      ...Catalog.items(s)
        .filter((c) => !c.action)
        .map((c) => ["catalogItem:" + c.id, c.name, Catalog.types[c.type]]),
      ...s.courses.map((c, i) => [
        "course:" + i,
        c.name,
        "Course · " + s.competencies[c.skill].name,
      ]),
      ...s.competencies.map((c) => ["score", c.name, "Competency"]),
      ["workflowGuide","AI Creative Workflow","Quick reference guide · Firefly"],
      ["project",Data.workflowMods[7][0],"Firefly · Module 8"],
      ["generate",Data.workflowMods[4][0],"Firefly · Module 5"],
      ["scenario",Data.workflowMods[3][0],"Firefly · Module 4"],
      ["details","Adobe Firefly Creative Workflows","Course details"],["lesson","Prompt Engineering for Creative Results","Firefly · Module 3"],
      ...Data.guides.map(([name], i) => ["guide:" + i, name, "Resource"]),
    ];
    results.innerHTML =
      items
        .filter(([, a, b]) => (a + " " + b).toLowerCase().includes(q))
        .map((x) => row(...x))
        .join("") || "No matches. Try “Firefly” or “prompt”.";
  }
  search.oninput = search.onfocus = find;
  search.onkeydown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      $("#results button")?.focus();
    }
  };
  $("form").onfocusout = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) results.hidden = true;
  };
  $("form").onkeydown = (e) => {
    if (e.key === "Escape") {
      search.focus();
      results.hidden = true;
    }
  };
  results.onclick = () => {
    search.value = "";
    results.hidden = true;
    search.focus();
  };
  function recommended(s) {
    return s.competencies
      .map((c, i) => ({ ...c, i }))
      .sort((a, b) => a.value - b.value)
      .map((c) => {
        const matching = s.courses.filter((m) => m.skill === c.i);
        const course = matching.find((m) => m.percent < 100) || matching.at(-1);
        return { ...c, course, index: s.courses.indexOf(course) };
      });
  }
  return { recommended, act, stage, stages, labels, delta, eventRows };
})();
