(() => {
  const { $, button, icon, modal, progress, row } = UI;
  const questions = Data.assessment;
  let answers = [],
    index = 0;
  function render() {
    const s = Store.snapshot();
    $(".notice sup").hidden = s.read;
    $(".notice").setAttribute(
      "aria-label",
      s.read
        ? "Notifications"
        : "Notifications, " + Data.events.length + " unread",
    );
    const ready = s.history.length > 0;
    $("#start").innerHTML =
      (ready ? "Retake Assessment" : "Start Assessment") + icon("arrow-right");
    $("#journey").innerHTML = [
      [
        "start",
        ready ? "Retake Assessment" : "Take Assessment",
        "15–20 min",
        "circle-play",
      ],
      [
        "results",
        "View Results",
        ready ? "Score: " + s.result + "%" : "Get your AI readiness score",
        "chart-no-axes-column",
      ],
      ["plan", "Get Learning Plan", "Personalized recommendations", "route"],
      ["learn", "Start Learning", "Build your AI skills", "book-open"],
    ]
      .map(([action, title, text, symbol], i) => {
        const locked = i > 0 && !ready;
        return button(
          action,
          "<em>" +
            icon(locked ? "lock-keyhole" : symbol) +
            "</em><b>" +
            title +
            "</b><small>" +
            text +
            "</small>",
          "",
          locked ? "disabled" : "",
        );
      })
      .join("");
  }
  function question() {
    const [skill, prompt, options] = questions[index];
    modal(
      "Question " + (index + 1) + " of " + questions.length,
      "<p>" +
        Data.competencies[skill][0] +
        ' · 80% needed to pass</p><form id="quiz"><fieldset><legend>' +
        prompt +
        "</legend>" +
        options
          .map(
            (o, j) =>
              '<label><input type="radio" name="choice" required value="' +
              j +
              '" ' +
              (answers[index] === j ? "checked" : "") +
              ">" +
              o +
              "</label>",
          )
          .join("") +
        "</fieldset>" +
        (index ? button("previous", "Previous", "", 'type="button"') : "") +
        '<button class="primary">' +
        (index === questions.length - 1
          ? "Submit assessment"
          : "Next question") +
        "</button></form>",
    );
    $("#quiz").onchange = (e) => (answers[index] = Number(e.target.value));
    $("#quiz").onsubmit = (e) => {
      e.preventDefault();
      if (index < questions.length - 1) {
        index++;
        question();
      } else {
        Store.assess(answers);
        act("results");
      }
    };
  }
  function act(action) {
    const s = Store.snapshot();
    const [kind, id] = action.split(":");
    switch (kind) {
      case "start":
        answers = [];
        index = 0;
        return question();
      case "previous":
        index--;
        return question();
      case "history":
        return modal(
          "Assessment History",
          s.history.length
            ? s.history
                .map((a, i) =>
                  row(
                    "results:" + i,
                    "Attempt " +
                      (s.history.length - i) +
                      " · " +
                      a.result +
                      "% correct",
                    new Date(a.date).toLocaleString() +
                      " · Readiness " +
                      a.readiness +
                      "%",
                  ),
                )
                .join("")
            : "<p>" +
                (s.result === null
                  ? "Your first completed assessment will appear here."
                  : "Previous dashboard quiz: " +
                    s.result +
                    "%. Complete this assessment to start tracking readiness.") +
                "</p>" +
                button("start", "Start Assessment", "primary"),
        );
      case "results": {
        const a = s.history[Number(id || 0)];
        if (!a) return act("history");
        return modal(
          "Assessment results",
          "<p><b>" +
            a.result +
            "% correct · " +
            (a.result >= 80 ? "Passed" : "Below the 80% pass mark") +
            "</b></p><p>Readiness at submission: " +
            a.readiness +
            "%. Readiness combines prior skills, course progress and your latest answers.</p><h3>Assessment scores by skill</h3>" +
            a.skills
              .map(
                (v, j) =>
                  "<p>" +
                  Data.competencies[j][0] +
                  "</p>" +
                  progress(v, Data.competencies[j][0]),
              )
              .join("") +
            button("plan", "View current learning plan", "primary"),
        );
      }
      case "plan":
        return location.assign("pathway.html");
      case "learn": {
        const courses = Academy.recommended(s);
        return Academy.act(
          "course:" +
            (courses.find((c) => c.course.percent < 100) || courses[0]).index,
        );
      }
      default:
        return Academy.act(action);
    }
  }
  if(typeof previewNavigation==="function")previewNavigation("assess",act);else Navigation.init("readiness", act);
  window.addEventListener("academy-change", render);
  render();
})();
