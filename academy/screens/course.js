(() => {
  const { $, icon, button, modal, progress } = UI;
  const { id, lessons, quiz, resources, outcomes } = Data.firefly;
  const course = (s) => s.courses.find((c) => c.id === id);
  const views = [
    ["overview", "file-text"],
    ["curriculum", "layers"],
    ["outcomes", "target"],
    ["assessment", "award"],
    ["resources", "folder"],
  ];
  const tabs = $("#tabs"),
    panel = $("#panel");
  const active = () =>
    views.find(([name]) => "#" + name === location.hash)?.[0] || "curriculum";
  tabs.innerHTML = views
    .map(([name, symbol]) =>
      button(
        "tab:" + name,
        icon(symbol) + name[0].toUpperCase() + name.slice(1),
        "",
        'role="tab" id="tab-' + name + '" aria-controls="panel"',
      ),
    )
    .join("");
  const c = course(Store.snapshot());
  $(".hero h2").textContent = c.name;
  $("#meta").innerHTML =
    [
      ["clock-3", c.minutes + " min"],
      [
        "chart-no-axes-column",
        Catalog.levels[
          Catalog.items(Store.snapshot()).find((m) => m.id === id).level
        ],
      ],
      ["square-play", "Course"],
    ]
      .map(([i, n]) => "<span>" + icon(i) + n + "</span>")
      .join("") +
    '<a href="pathway.html">' +
    icon("layers") +
    Data.pathway +
    "</a>";
  $("#goals").innerHTML = outcomes
    .map((t) => "<li>" + icon("check") + t + "</li>")
    .join("");
  $("#skills").innerHTML = [
    ["wand-sparkles", "Adobe Firefly"],
    ["messages-square", "Prompt Engineering"],
    ["layers", "Creative Workflows"],
    ["image", "AI Content Creation"],
    ["shield-check", "Responsible AI"],
  ]
    .map(([i, n]) => "<span>" + icon(i) + n + "</span>")
    .join("");
  $("#links").innerHTML = resources
    .map(([title], i) =>
      button(
        "resource:" + i,
        icon(i === 2 ? "square-play" : "file-text") +
          "<span>" +
          title +
          "</span>" +
          icon("external-link"),
      ),
    )
    .join("");
  function select(name) {
    if (name !== active()) history.pushState(null, "", "#" + name);
    render();
    $("#tab-" + name).focus();
    if (innerWidth < 960) tabs.scrollIntoView({ block: "start" });
  }
  tabs.onkeydown = (e) => {
    const i = views.findIndex(([name]) => name === active());
    const next = {
      ArrowRight: (i + 1) % views.length,
      ArrowLeft: (i + views.length - 1) % views.length,
      Home: 0,
      End: views.length - 1,
    }[e.key];
    if (next !== undefined) {
      e.preventDefault();
      select(views[next][0]);
    }
  };
  function curriculum(count) {
    return (
      '<h2>Course Curriculum</h2><p>A focused learning journey of four lessons to build practical Adobe Firefly skills.</p><div class="lessons">' +
      lessons
        .map(([name, min, desc], i) => {
          const done = i < count;
          return button(
            "lesson:" + i,
            `<span class="node">${done ? icon("check") : i + 1}</span><span class="entry">
 <span class="picture ${i === 3 ? "last" : "sheet"}" style="--x:${(i % 2) * 100}%;--y:${Math.floor(i / 2) * 50}%">${i === 3 ? icon("image") : ""}</span>
 <span class="copy"><b>${i + 1}. ${name}</b><small>${desc}</small></span>
 <span class="time">${icon("clock-3")}${min} min</span><span class="pill">${done ? "Completed" : "In Progress"}</span>${icon("chevron-right")}</span>`,
            "lesson " + (done ? "done" : "current"),
          );
        })
        .join("") +
      "</div>"
    );
  }
  function assessment(s, finished) {
    if (finished)
      return (
        "<h2>Assessment & Certification</h2><p>Course complete. You earned credit toward " +
        Data.pathway +
        ".</p>" +
        (s.fireflyScore === null
          ? ""
          : "<p>Knowledge check: " + s.fireflyScore + "%</p>") +
        button("reviewPath", "Review pathway", "primary")
      );
    return (
      "<h2>Assessment & Certification</h2><p>Complete both requirements to earn course credit. Pathway certification also requires all modules and a passing AI readiness assessment.</p><h3>1. Creative task</h3><p>" +
      lessons[3][3] +
      "</p>" +
      (s.fireflyTask
        ? "<strong>Task submitted</strong>"
        : button("lesson:3", "Open creative task", "primary")) +
      "<h3>2. Knowledge check</h3><p>Answer at least four of five questions correctly. You can retry the check.</p>" +
      (s.fireflyScore !== null
        ? "<p>Latest score: " + s.fireflyScore + "%</p>"
        : "") +
      (s.fireflyScore >= 80
        ? "<strong>Passed</strong>"
        : button(
            "quiz",
            s.fireflyScore === null ? "Start knowledge check" : "Try again",
            "primary",
          ))
    );
  }
  function render() {
    const s = Store.snapshot(),
      m = course(s),
      pct = m.percent,
      done = pct === 100,
      count = Math.round((pct * lessons.length) / 100);
    const status = done ? "Completed" : "In Progress";
    $(".notice sup").hidden = s.read;
    $(".notice").setAttribute(
      "aria-label",
      s.read
        ? "Notifications"
        : "Notifications, " + Data.events.length + " unread",
    );
    $("#meter").innerHTML = progress(pct, m.name).replace(
      "</progress>",
      "</progress>" + status + " · ",
    );
    $("[data-action=resume]").innerHTML =
      (done ? "Review Course" : "Continue Learning") + icon("arrow-right");
    $("#stats").innerHTML =
      `<div class="donut" style="--pct:${pct}%"><b>${pct}%</b></div><div class="numbers"><div>${icon("circle-check")}${count} of ${lessons.length} lessons<br>completed</div><div>${icon(done ? "award" : "calendar-days")}${done ? "Pathway credit earned" : "Est. completion<br>Today"}</div><strong>${status}</strong></div>`;
    $("#requirements").textContent = done
      ? "Course completed. You earned credit toward your pathway."
      : "Complete a short knowledge check (5 questions) and a practical creative task to finish this course and earn credit toward your pathway.";
    const current = active();
    for (const [name] of views) {
      const tab = $("#tab-" + name);
      tab.setAttribute("aria-selected", name === current);
      tab.tabIndex = name === current ? 0 : -1;
    }
    panel.setAttribute("aria-labelledby", "tab-" + current);
    switch (current) {
      case "curriculum":
        panel.innerHTML = curriculum(count);
        break;
      case "overview":
        panel.innerHTML =
          "<h2>Course Overview</h2><p>" +
          m.task +
          "</p><h3>What you’ll need</h3><p>Access to Adobe Firefly, a fictional creative brief and a way to compare two variations. Use only approved assets.</p><h3>How to earn credit</h3><p>Work through the four lessons, submit your design rationale and pass the knowledge check.</p>" +
          button("tab:curriculum", "View curriculum", "primary");
        break;
      case "assessment":
        panel.innerHTML = assessment(s, done);
        break;
      case "outcomes":
        panel.innerHTML =
          "<h2>Learning Outcomes</h2>" +
          outcomes
            .map((o, i) => "<h3>" + o + "</h3><p>" + lessons[i][3] + "</p>")
            .join("");
        break;
      case "resources":
        panel.innerHTML =
          "<h2>Course Resources</h2>" +
          resources
            .map(([title, desc]) => "<h3>" + title + "</h3><p>" + desc + "</p>")
            .join("");
        break;
    }
  }
  function act(action) {
    const [kind, arg] = action.split(":"),
      i = Number(arg),
      s = Store.snapshot(),
      finished = course(s).percent === 100;
    switch (kind) {
      case "tab":
        return select(arg);
      case "resource":
        return modal(
          resources[i][0],
          '<p style="white-space:pre-line">' + resources[i][1] + "</p>",
        );
      case "resume":
        return act(finished ? "lesson:0" : s.fireflyTask ? "quiz" : "lesson:3");
      case "reviewPath":
        return location.assign("pathway.html");
      case "lesson": {
        const task = i === 3 && !finished && !s.fireflyTask;
        modal(
          lessons[i][0],
          "<p>" +
            lessons[i][3] +
            "</p>" +
            (task
              ? '<form id="practice"><label for="reflection">Your design rationale</label><textarea id="reflection" required minlength="12" maxlength="1200" rows="4"></textarea><small>Only completion is saved. Your response stays in this dialog.</small><button class="primary">Submit task</button></form>'
              : i < 3
                ? button("lesson:" + (i + 1), "Next lesson", "primary")
                : finished
                  ? button("close", "Close", "primary")
                  : button("quiz", "Start knowledge check", "primary")),
        );
        if (task)
          $("#practice").onsubmit = (e) => {
            e.preventDefault();
            const field = $("#reflection");
            if (field.value.trim().length < 12) {
              field.setCustomValidity(
                "Please describe your design choice in at least 12 characters.",
              );
              field.reportValidity();
              field.oninput = () => field.setCustomValidity("");
              return;
            }
            Store.firefly("task");
            return s.fireflyScore >= 80
              ? act("earned")
              : modal(
                  "Creative task submitted",
                  "<p>Finish the knowledge check to earn course credit.</p>" +
                    button("quiz", "Start knowledge check", "primary"),
                );
          };
        return;
      }
      case "earned":
        return modal(
          "Course completed",
          "<p>You’ve earned credit for " +
            c.name +
            ". Your pathway is now " +
            Store.snapshot().percent +
            "% complete.</p>" +
            button("reviewPath", "Review pathway", "primary"),
        );
      case "quiz":
        modal(
          "Firefly knowledge check",
          '<p>Pass with four correct answers out of five.</p><form id="check">' +
            quiz
              .map(
                ([q, options], j) =>
                  "<fieldset><legend>" +
                  (j + 1) +
                  ". " +
                  q +
                  "</legend>" +
                  options
                    .map(
                      (o, k) =>
                        '<label><input type="radio" required name="q' +
                        j +
                        '" value="' +
                        k +
                        '">' +
                        o +
                        "</label>",
                    )
                    .join("") +
                  "</fieldset>",
              )
              .join("") +
            '<button class="primary">Submit answers</button></form>',
        );
        $("#check").onsubmit = (e) => {
          e.preventDefault();
          const values = new FormData(e.target);
          Store.firefly(
            "quiz",
            quiz.map((_, j) => Number(values.get("q" + j))),
          );
          const score = Store.snapshot().fireflyScore,
            pass = score >= 80;
          modal(
            "Knowledge check · " + score + "%",
            "<p>" +
              (pass
                ? s.fireflyTask
                  ? "Passed. Your course credit is recorded."
                  : "Passed. Submit your practical task to finish the course."
                : "Review the course resources and try again. You need 80% to pass.") +
              "</p>" +
              button(
                pass ? (s.fireflyTask ? "earned" : "lesson:3") : "quiz",
                pass
                  ? s.fireflyTask
                    ? "View completion"
                    : "Open creative task"
                  : "Retry knowledge check",
                "primary",
              ),
          );
        };
        return;
      default:
        return Academy.act(action);
    }
  }
  Navigation.init("catalog", act, true);
  for (const event of ["pageshow", "popstate", "academy-change"])
    window.addEventListener(event, render);
  render();
})();
