(() => {
  const { $, icon, button, progress, row } = UI;
  const views = [
    ["path", "Learning Pathway", "layers"],
    ["modules", "Modules (" + Data.courses.length + ")", "layout-dashboard"],
    ["skills", "Skills & Competencies", "chart-no-axes-column"],
    ["recommendations", "Recommendations", "sparkles"],
  ];
  const tags = [
    ["sparkles", "Generative AI"],
    ["messages-square", "Prompt Engineering"],
    ["layers", "Creative Workflows"],
    ["shield-check", "Responsible AI"],
    ["wand-sparkles", "Adobe Firefly"],
    ["image", "AI Content Creation"],
  ];
  const tabs = $("#tabs"),
    panel = $("#panel");
  tabs.innerHTML = views
    .map(([id, label, symbol]) =>
      button(
        "view:" + id,
        icon(symbol) + label,
        "",
        'role="tab" id="tab-' + id + '" aria-controls="panel"',
      ),
    )
    .join("");
  function selected() {
    return views.find(([id]) => "#" + id === location.hash)?.[0] || "path";
  }
  function select(id) {
    if (id !== selected()) history.pushState(null, "", "#" + id);
    render();
    $("#tab-" + id).focus();
  }
  tabs.onkeydown = (e) => {
    const i = views.findIndex(([id]) => id === selected());
    const next = {
      ArrowRight: (i + 1) % 4,
      ArrowLeft: (i + 3) % 4,
      Home: 0,
      End: 3,
    }[e.key];
    if (next !== undefined) {
      e.preventDefault();
      select(views[next][0]);
    }
  };
  const count = Data.courses.length;
  $(".cover h2").textContent = Data.pathway;
  const total = Data.courses.reduce((sum, c) => sum + c.minutes, 0);
  $(".facts").innerHTML = [
    ["target", count + " Modules"],
    ["clock-3", Math.floor(total / 60) + " h " + (total % 60) + " min"],
    ["chart-no-axes-column", "Intermediate"],
  ]
    .map(([name, text]) => "<span>" + icon(name) + text + "</span>")
    .join("");
  function tracker(s) {
    const { minutes, estimate } = Store.estimate(s);
    $("#summary").innerHTML =
      `<div class="donut" style="--done:${s.percent}%"><div><b>${s.percent}%</b>${s.done} of ${count}<br>modules</div></div><div class="stats">
 <div>${icon("circle-check")}${s.done} Completed</div><div>${icon("clock-3")}${count - s.done} Remaining</div>
 <div title="Based on 20 minutes of learning per day">${icon(minutes ? "calendar-days" : "award")}<span>${minutes ? "Est. completion<br>" + estimate : "Badge earned"}</span></div></div>`;
  }
  function modules(s, all) {
    const start = all
      ? 0
      : Math.max(0, Math.min(count - 5, (s.next < 0 ? count : s.next) - 2));
    return (
      '<section class="card modules"><h2>Pathway Modules</h2>' +
      s.courses
        .slice(start, all ? count : start + 5)
        .map((c, j) => {
          const n = start + j,
            done = c.percent === 100;
          const status = done
            ? "Completed"
            : c.percent
              ? "In Progress · " + c.percent + "%"
              : "Not Started";
          const thumb = n % 6;
          return button(
            "course:" + n,
            `<span class="node" aria-hidden="true">${done ? icon("check") : n + 1}</span>
 <span class="line"><span class="thumb sheet" style="--x:${(thumb % 2) * 100}%;--y:${Math.floor(thumb / 2) * 50}%"></span><span class="desc"><b>${n + 1}. ${c.name}</b><small>${c.summary}${all ? " · " + c.minutes + " min" : ""}</small></span><span class="status">${status}</span>${icon("chevron-right")}</span>`,
            "module " + (done ? "done" : c.percent ? "current" : ""),
          );
        })
        .join("") +
      button(
        all ? "view:path" : "view:modules",
        (all ? "Back to pathway" : "View All " + count + " Modules") +
          icon("arrow-right"),
        "link",
      ) +
      "</section>"
    );
  }
  function skills(s) {
    return (
      '<section class="card skills"><h2>Skills & Competencies</h2><p>Readiness target · ' +
      Data.target +
      "% per skill</p>" +
      s.competencies
        .map(
          (c, j) =>
            "<section><h3>" +
            c.name +
            "</h3>" +
            progress(c.value, c.name) +
            "<p>" +
            s.courses
              .filter((m) => m.skill === j)
              .map((m) => m.name)
              .join(" · ") +
            "</p></section>",
        )
        .join("") +
      button(
        "view:recommendations",
        "View recommendations " + icon("arrow-right"),
        "link",
      ) +
      "</section>"
    );
  }
  function suggestions(s) {
    return (
      '<section class="card suggestions"><h2>Recommendations</h2><p>Start with your lowest readiness score. Select a module to practice or review each skill.</p>' +
      Academy.recommended(s)
        .map((c) =>
          row(
            "course:" + c.index,
            c.course.name,
            c.name +
              " · " +
              c.value +
              "% readiness · " +
              (c.course.percent === 100 ? "Review" : c.course.minutes + " min"),
            "book-open",
          ),
        )
        .join("") +
      button(
        "assessment",
        s.history.length ? "Retake assessment" : "Take assessment",
        "primary",
      ) +
      "</section>"
    );
  }
  function render() {
    const s = Store.snapshot(),
      view = selected();
    $(".subtitle").textContent =
      "A tailored learning plan based on your AI readiness " +
      (s.history.length ? "assessment " : "scores ") +
      "and role as a " +
      Data.employee.role +
      ".";
    $(".notice sup").hidden = s.read;
    $(".notice").setAttribute(
      "aria-label",
      s.read
        ? "Notifications"
        : "Notifications, " + Data.events.length + " unread",
    );
    tracker(s);
    for (const [id] of views) {
      const tab = $("#tab-" + id);
      tab.setAttribute("aria-selected", id === view);
      tab.tabIndex = id === view ? 0 : -1;
    }
    panel.setAttribute("aria-labelledby", "tab-" + view);
    const side =
      '<div class="support"><section class="card tags"><div class="heading"><h2>Skills You’ll Build</h2>' +
      button("view:skills", "View Details " + icon("arrow-right"), "link") +
      '</div><div class="pills">' +
      tags
        .map(([name, label]) => "<span>" + icon(name) + label + "</span>")
        .join("") +
      "</div></section>" +
      $("#outcomes").innerHTML +
      "</div>";
    panel.innerHTML =
      (view === "skills"
        ? skills(s)
        : view === "recommendations"
          ? suggestions(s)
          : modules(s, view === "modules")) + side;
    panel
      .querySelectorAll("li")
      .forEach((el) => el.insertAdjacentHTML("afterbegin", icon("check")));
  }
  Navigation.init("pathway", (action) => {
    if (action.startsWith("view:")) return select(action.split(":")[1]);
    if (action === "assessment") return location.assign("readiness.html");
    Academy.act(action);
  });
  window.addEventListener("popstate", render);
  window.addEventListener("academy-change", render);
  window.addEventListener("pageshow", render);
  render();
})();
