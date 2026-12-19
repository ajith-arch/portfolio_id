(() => {
  const { $, icon, card, row, button, progress } = UI;
  const { act, stage, stages, labels, delta, eventRows } = Academy;
  function metrics(s) {
    return [
      s.competencies.filter((x) => x.value >= Data.target).length,
      s.hours,
      s.certificates.length,
    ]
      .map((value, i) => {
        const history = Data.trends[i].slice();
        history[history.length - 1] = value;
        const change = delta(+(value - history[6]).toFixed(1));
        const points = history
          .map(
            (n, j) =>
              j * 10 +
              "," +
              (30 -
                (26 * (n - Math.min(...history))) /
                  (Math.max(...history) - Math.min(...history))),
          )
          .join(" ");
        const chart = `<svg aria-hidden="true" viewBox="0 0 90 34"><defs><linearGradient id="g${i}" x2="0" y2="1"><stop stop-color="#1473e6" stop-opacity=".24"/><stop offset="1" stop-color="#1473e6" stop-opacity="0"/></linearGradient></defs><polygon points="0,34 ${points} 90,34" fill="url(#g${i})"/><polyline points="${points}" fill="none" stroke="#1473e6" stroke-linejoin="round" stroke-width="2.2"/></svg>`;
        return card(
          "metric:" + i,
          icon(["layers", "clock-3", "award"][i]) +
            `<span>${labels[i]}<b>${value}${[" / " + s.competencies.length, " h", ""][i]}</b></span><span>${chart}<small>${value>history[6]?"↑":value<history[6]?"↓":"→"} ${change}${i === 1 ? " h" : ""}<span class="sr"> since last month</span></small></span>`,
          "metric",
        );
      })
      .join("");
  }
  function render() {
    const s = Store.snapshot();
    $("h1").textContent =
      "Welcome back, " + Data.employee.name.split(" ")[0] + "!";
    $(".hero h2").textContent = Data.pathway;
    $("#progress").innerHTML =
      s.done +
      " of " +
      s.courses.length +
      " modules completed" +
      progress(s.percent, "Pathway completion");
    $("#resume").innerHTML =
      (s.next < 0 ? "Review pathway" : "Continue learning") +
      icon("arrow-right");
    $(".ring b").textContent = s.readiness + "%";
    $(".ring").style.setProperty("--value", s.readiness + "%");
    $(".score strong").innerHTML =
      icon("circle-check") +
      (s.readiness >= Data.target ? "On track" : "Keep learning");
    $(".score small").textContent =
      delta(s.readiness - Data.previousReadiness) + " pts vs. last month";
    $("#metrics").innerHTML = metrics(s);
    $("#learning h2").textContent =
      s.next < 0 ? "Review learning" : "Continue learning";
    $("#courses").innerHTML = s.courses
      .map((c, index) => ({ ...c, index }))
      .filter((c) => c.initial < 100)
      .sort((a, b) => (a.percent === 100) - (b.percent === 100))
      .slice(0, 3)
      .map((c, j) =>
        card(
          "course:" + c.index,
          `<span class="art strip" style="--y:${[0, 50, 100, 0][c.index - 8]}%"><small>${c.percent === 100 ? "Completed" : c.percent ? "In progress" : "Not started"}</small><em>${icon("play")}</em></span>
    <span class="copy"><b>${c.name}</b><small>Module ${c.index + 1} · ${c.minutes} min</small>${progress(c.percent, c.name)}</span>`,
          "course",
        ),
      )
      .join("");
    $("#events").innerHTML = eventRows(s);
    $("#steps").innerHTML = stages
      .map((name, i) => {
        const done = i < stage(s),
          active = i === stage(s);
        return button(
          "step:" + i,
          "<em>" +
            icon(
              done
                ? "check"
                : [
                    "compass",
                    "circle-play",
                    "wand-sparkles",
                    "award",
                    "trophy",
                  ][i],
            ) +
            "</em>" +
            name +
            "<small>" +
            (done ? "Completed" : active ? "In progress" : "Upcoming") +
            "</small>",
          done ? "done" : active ? "active" : "",
        );
      })
      .join("");
    $("#guides").innerHTML = Data.guides
      .map(([name], i) => row("guide:" + i, name, "", "file-text"))
      .join("");
    $(".notice sup").hidden = s.read;
    $(".notice").setAttribute(
      "aria-label",
      s.read
        ? "Notifications"
        : "Notifications, " + Data.events.length + " unread",
    );
  }
  Navigation.init("overview", act);
  window.addEventListener("academy-change", render);
  render();
})();
