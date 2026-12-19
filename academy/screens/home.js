(() => {
  const { $, icon, button, row, modal } = UI;
  previewNavigation("home",action=>action==="course:10"?location.assign("firefly.html"):Academy.act(action));
  $("#eyebrow").insertAdjacentHTML("afterbegin", $(".brand svg").outerHTML);
  const hour = new Date().getHours();
  $("h1").textContent =
    "Good " +
    (hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening") +
    ", " +
    Data.employee.name.split(" ")[0];
  const stats = (rows) =>
    rows
      .map(
        ([i, n, t, d]) =>
          "<div>" +
          icon(i) +
          "<div><b>" +
          n +
          "</b><strong>" +
          t +
          "</strong><small>" +
          d +
          "</small></div></div>",
      )
      .join("");
  $("#program").innerHTML = stats(Data.programs);
  $("#impact").innerHTML = stats(Data.impact);
  function render() {
    const s = Store.snapshot(),
      fire = s.courses.find((c) => c.id === Data.firefly.id);
    $(".notice sup").hidden = s.read;
    $(".notice").setAttribute(
      "aria-label",
      s.read
        ? "Notifications"
        : "Notifications, " + Data.events.length + " unread",
    );
    $(".featured h2").textContent = fire.name;
    $("#continue").innerHTML =
      (fire.percent === 100 ? "Review Course" : "Continue Learning") +
      icon("chevron-right");
    const stages = [
      [
        "assess",
        "AI Readiness Assessment",
        s.history.length && !s.passed ? 50 : 100,
      ],
      ["course:10", "Adobe Firefly Creative Workflows", fire.percent],
      ["course:9", "Responsible AI in Creative Work", s.courses[9].percent],
      [
        "awards",
        "Applied Project & Certification",
        s.certified ? 100 : s.courses[11].percent === 100 ? 50 : 0,
      ],
    ];
    $("#steps").innerHTML = stages
      .map(([a, t, n]) =>
        button(
          a,
          '<span class="dot">' +
            (n === 100 ? icon("check") : "") +
            "</span><b>" +
            t +
            "</b><small>" +
            (n === 100 ? "Completed" : n ? "In Progress" : "Not Started") +
            "</small>",
          n === 100 ? "done" : n ? "active" : "",
        ),
      )
      .join("");
    $("#progressGrid").innerHTML =
      '<div class="ring" style="--pct:' +
      s.percent +
      '%"><div><b>' +
      s.percent +
      "%</b>Overall<br>Progress</div></div><div>" +
      [
        [
          "layers",
          s.done + " / " + s.courses.length,
          "Modules completed",
          "courses",
        ],
        ["clock-3", s.hours + " hours", "Time spent learning", "metric:1"],
        [
          "award",
          s.certificates.length,
          "Badges / certifications earned",
          "awards",
        ],
      ]
        .map(([i, n, t, a]) =>
          button(
            a,
            "<span>" +
              icon(i) +
              "</span><span><b>" +
              n +
              "</b>" +
              t +
              "</span>",
          ),
        )
        .join("") +
      "</div>";
    $("#growth").innerHTML = [1, 0, 2, 3]
      .map((i) => {
        const c = s.competencies[i];
        return (
          "<div><b>" +
          c.name +
          '</b><progress value="' +
          c.value +
          '" max="100" aria-label="' +
          c.name +
          '"></progress><span>' +
          c.value +
          "%</span></div>"
        );
      })
      .join("");
    const picks = [
      [
        "course:8",
        "Prompt Engineering for Creative Professionals",
        s.courses[8],
        "Write effective prompts for higher-quality, on-brand results with Firefly.",
      ],
      [
        "course:9",
        "Responsible AI at Adobe",
        s.courses[9],
        "Apply responsible AI principles to creative work with practical examples.",
      ],
      [
        "catalogItem:e1",
        "From Idea to Asset: A Firefly Workflow",
        Catalog.items(s).find((c) => c.id === "e1"),
        "Create a campaign concept in a guided, end-to-end workflow.",
      ],
    ];
    $("#picks").innerHTML = picks
      .map(([a, t, c, desc], i) =>
        button(
          a,
          '<span class="photo p' +
            i +
            '"></span><span class="details"><b>' +
            t +
            "</b><small>" +
            icon("square-play") +
            (i === 2 ? "Hands-on Lab" : "Course") +
            " · " +
            c.minutes +
            " min</small><span>" +
            desc +
            "</span><strong>" +
            (c.percent === 100 ? "Review" : c.percent ? "Resume" : "Start") +
            icon("chevron-right") +
            "</strong></span>",
          "pick",
        ),
      )
      .join("");
  }
  for (const event of ["pageshow", "academy-change"])
    window.addEventListener(event, render);
  render();
})();
