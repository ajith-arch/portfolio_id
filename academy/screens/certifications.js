(() => {
  const { $, button, icon, modal, progress } = UI;
  const tabs = $("#tabs"),
    panel = $("#panel");
  const views = [
    ["skills", "Competencies", "layers"],
    ["credentials", "Certifications", "trophy"],
    ["history", "Assessment History", "clipboard-list"],
    ["recommendations", "Recommendations", "lightbulb"],
  ];
  const selected = () =>
    views.find(([k]) => location.hash === "#" + k)?.[0] || "skills";
  const date = (value) =>
    value
      ? new Date(
          typeof value === "string" ? value + "T12:00:00" : value,
        ).toLocaleDateString("en-US", {
          day: "numeric",
          month: "short",
          year: "numeric",
        })
      : "Date unavailable";
  const awards = [...Data.certificates, Data.pathway];
  const details = [
    ["brain", "Core concepts, capabilities and creative potential."],
    ["shield-check", "Use AI ethically, safely and responsibly."],
    ["code-xml", "Write effective prompts for creative outcomes."],
    ["wand-sparkles", "Create, iterate and enhance content with Firefly."],
    ["image", "Develop, refine and evaluate creative assets."],
  ];
  const badge = (text, style = "") =>
    '<span class="badge ' + style + '">' + text + "</span>";
  const fire = (s) => s.courses.find((c) => c.id === Data.firefly.id);
  function skills(s) {
    const values = [
      s.competencies[0],
      s.competencies[2],
      s.competencies[1],
      { name: "Adobe Firefly Workflows", value: fire(s).percent },
      s.competencies[3],
    ];
    return values.map((c, i) => ({
      ...c,
      status:
        i === 3
          ? c.value === 100
            ? "Verified"
            : "In Progress"
          : c.value >= Data.target
            ? "Verified"
            : c.value >= 60
              ? "In Progress"
              : "Needs Practice",
      ...{ symbol: details[i][0], description: details[i][1] },
    }));
  }
  function skillsCard(s) {
    return (
      '<section class="card core"><h2>Core Competencies</h2><p>Build and verify the key skills in ' +
      Data.pathway +
      ".</p>" +
      skills(s)
        .map((c, i) =>
          button(
            "skill:" + i,
            '<span class="symbol s' +
              i +
              '">' +
              (i === 3 ? "Fi" : icon(c.symbol)) +
              '</span><span class="label"><b>' +
              c.name +
              "</b><small>" +
              c.description +
              '</small></span><span class="percent">' +
              progress(c.value, c.name) +
              "</span>" +
              badge(
                (c.status === "Verified" ? icon("check") : "") + c.status,
                c.status === "Verified"
                  ? "green"
                  : c.status === "Needs Practice"
                    ? "gold"
                    : "",
              ) +
              icon("chevron-right"),
            "data skill",
          ),
        )
        .join("") +
      "</section>"
    );
  }
  function records(s, full) {
    const firefly = s.fireflyHistory.map((a) => [
      a.date,
      "Firefly Creative Skills Check",
      a.result,
      "square-play",
    ]);
    const scores = s.history.map((a) => [
      a.date,
      "AI Readiness Assessment",
      a.result,
      "clipboard-list",
    ]);
    const attempts = [...scores, ...firefly]
      .sort((a, b) => b[0] - a[0])
      .map(([when, name, score, symbol]) => [
        name,
        when,
        score,
        score >= 80 ? "Passed" : "Retake available",
        symbol,
      ]);
    if (!s.fireflyHistory.length && fire(s).percent < 100)
      attempts.push([
        "Firefly Creative Skills Check",
        null,
        null,
        "Ready",
        "square-play",
      ]);
    attempts.push(...Data.priorChecks);
    return (
      '<section class="card history"><div class="heading"><h2>Assessment History</h2>' +
      (full
        ? ""
        : button(
            "tab:history",
            "View full history " + icon("arrow-right"),
            "link",
          )) +
      "</div><p>Your recent assessment attempts and outcomes.</p><table><thead><tr><th>Assessment</th><th>Date</th><th>Score</th><th>Outcome</th></tr></thead><tbody>" +
      attempts
        .slice(0, full ? attempts.length : 3)
        .map(
          ([name, when, score, result, symbol]) =>
            '<tr><th scope="row">' +
            icon(symbol) +
            name +
            "</th><td>" +
            (when ? date(when) : "—") +
            "</td><td><b>" +
            (score === null ? "—" : score + "%") +
            "</b></td><td>" +
            badge(result, result === "Passed" ? "green" : "") +
            "</td></tr>",
        )
        .join("") +
      "</tbody></table></section>"
    );
  }
  function earnedDate(i, s) {
    return date(i === 2 ? s.earnedOn : Data.credentialDates[i]);
  }
  function credentials(s) {
    return (
      '<section class="card earned"><h2>Earned Certifications</h2><p>' +
      s.certificates.length +
      " of " +
      awards.length +
      " credentials</p>" +
      awards
        .map((name, i) => {
          const earned = s.certificates.includes(name);
          return button(
            "credential:" + i,
            '<span class="seal seal' +
              i +
              '">' +
              icon(earned ? "award" : "lock-keyhole") +
              '</span><span class="label"><b>' +
              name +
              "</b>" +
              (earned
                ? "<small>Earned " + earnedDate(i, s) + "</small>"
                : progress(s.percent, "Pathway modules")) +
              "</span>" +
              (earned
                ? '<span class="view">' +
                  badge(icon("circle-check") + " Verified", "green") +
                  "<small>View credential</small></span>"
                : "<small>Requirements</small>") +
              icon("chevron-right"),
            "data credential",
          );
        })
        .join("") +
      "</section>"
    );
  }
  function steps(s) {
    const pending = fire(s).percent < 100;
    const input = Academy.recommended(s).find(
      (c) => c.course.percent < 100 && c.course.id !== Data.firefly.id,
    );
    const entries = [
      [
        pending ? "fire" : "path",
        pending ? "square-play" : "layers",
        pending
          ? "Complete Adobe Firefly Creative Workflows"
          : "Review your learning pathway",
      ],
      [
        "project",
        "code-xml",
        s.extras.includes("e1")
          ? "Review Apply AI to a Real Project"
          : "Practice with Apply AI to a Real Project",
      ],
      input
        ? [
            "course:" + input.index,
            "book-open",
            "Practice " + input.course.name,
          ]
        : ["assess", "refresh-cw", "Retake the AI readiness assessment"],
      [
        s.passed ? "credential:2" : "assess",
        "award",
        s.certified
          ? "View your pathway credential"
          : s.passed
            ? "Review pathway certification requirements"
            : "Pass the AI readiness assessment",
      ],
    ];
    return (
      '<section class="card steps"><h2>Recommended Next Steps</h2><p>Keep building toward your certification and pathway completion.</p>' +
      entries
        .map(([action, symbol, text]) =>
          button(
            action,
            icon(symbol) + "<span>" + text + "</span>" + icon("chevron-right"),
            "data step",
          ),
        )
        .join("") +
      "</section>"
    );
  }
  const outcome =
    '<section class="card outcome">' +
    $(".brand svg").outerHTML +
    "<div><h2>Pathway Outcome</h2><p>Show how you apply Adobe AI tools at work.</p>" +
    [
      "Apply generative AI and Adobe Firefly skills",
      "Build a portfolio of earned credentials",
      "Use AI responsibly on real creative projects",
    ]
      .map((t) => "<div>" + icon("circle-check") + t + "</div>")
      .join("") +
    "</div></section>";
  tabs.innerHTML = views
    .map(([k, n, i]) =>
      button(
        "tab:" + k,
        icon(i) + n,
        "",
        'role="tab" id="tab-' + k + '" aria-controls="panel"',
      ),
    )
    .join("");
  $("#intro").textContent =
    "Validate your progress, build role-ready capabilities, and advance through the " +
    Data.pathway +
    " pathway.";
  function render() {
    const s = Store.snapshot(),
      key = selected(),
      total = s.courses.length,
      earned = s.certificates.length;
    $(".notice sup").hidden = s.read;
    $(".notice").setAttribute(
      "aria-label",
      s.read
        ? "Notifications"
        : "Notifications, " + Data.events.length + " unread",
    );
    $("#facts").innerHTML = [
      ["layers", s.done + " of " + total, "modules complete"],
      ["trophy", earned, "certifications earned"],
      [
        "clipboard-check",
        Number(!s.passed) +
          Number(s.fireflyScore < 80 && fire(s).percent < 100),
        "checks remaining",
      ],
    ]
      .map(
        ([ic, v, t]) =>
          "<div>" + icon(ic) + "<span><b>" + v + "</b>" + t + "</span></div>",
      )
      .join("");
    $("#summary").innerHTML =
      `<div class="ring" style="--pct:${Math.round((earned / awards.length) * 100)}%"><b>${Math.round((earned / awards.length) * 100)}%</b></div><div class="stats"><div>${icon("trophy")}<span><b>${earned}</b> earned</span></div><div>${icon("loader-circle")}<span><b>${awards.length - earned}</b> in progress</span></div><div>${icon("calendar-days")}<span>${s.done === total ? "Pathway complete" : "Est. pathway completion<br>" + Store.estimate(s).estimate}</span></div></div>`;
    for (const [k] of views) {
      const el = $("#tab-" + k);
      el.tabIndex = key === k ? 0 : -1;
      el.setAttribute("aria-selected", key === k);
    }
    panel.setAttribute("aria-labelledby", "tab-" + key);
    const primary = {
      skills: skillsCard(s) + records(s, false),
      history: records(s, true),
      credentials: credentials(s),
      recommendations: steps(s),
    };
    panel.innerHTML =
      "<div>" +
      primary[key] +
      "</div><div>" +
      (key === "credentials" ? records(s, false) : credentials(s)) +
      (key === "recommendations" ? "" : steps(s)) +
      outcome +
      "</div>";
  }
  function select(k) {
    if (k !== selected()) history.pushState(null, "", "#" + k);
    render();
    $("#tab-" + k).focus();
  }
  tabs.onkeydown = (e) => {
    const index = views.findIndex(([k]) => k === selected());
    const next = {
      ArrowRight: (index + 1) % 4,
      ArrowLeft: (index + 3) % 4,
      Home: 0,
      End: 3,
    }[e.key];
    if (next !== undefined) {
      e.preventDefault();
      select(views[next][0]);
    }
  };
  function act(action) {
    const [kind, id] = action.split(":"),
      i = Number(id),
      s = Store.snapshot();
    switch (kind) {
      case "tab":
        return select(id);
      case "credential":
        if (!awards[i]) return;
        if (!s.certificates.includes(awards[i])) return Academy.act("event:2");
        return modal(
          awards[i],
          '<div class="certificate">' +
            icon("award") +
            "<h3>" +
            Data.employee.name +
            "</h3><p>" +
            Data.brand +
            "</p><b>" +
            awards[i] +
            "</b><p>Earned " +
            earnedDate(i, s) +
            "</p></div><p>Illustrative credential for this portfolio prototype.</p>",
        );
      case "skill": {
        const c = skills(s)[i];
        return modal(
          c.name,
          "<p>" +
            c.description +
            "</p>" +
            progress(c.value, c.name) +
            "<p>" +
            (i === 3
              ? "This skill is verified when the Firefly course is complete."
              : "The readiness target for this skill is " +
                Data.target +
                "%.") +
            "</p>" +
            button(
              i === 3 ? "fire" : "skills",
              i === 3 ? "Open course" : "Review skill plan",
              "primary",
            ),
        );
      }
      case "skills":
        return location.assign("pathway.html#skills");
      case "fire":
        return location.assign("course.html");
      case "path":
        return location.assign("pathway.html");
      case "assess":
        return location.assign("readiness.html");
      case "project":
        return location.assign("catalog.html?item=e1");
      default:
        return Academy.act(action);
    }
  }
  Navigation.init("certifications", act);
  for (const event of ["academy-change", "pageshow", "popstate"])
    window.addEventListener(event, render);
  render();
  const param = new URLSearchParams(location.search).get("credential");
  if (param !== null) act("credential:" + param);
})();
