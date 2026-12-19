(() => {
  const { icon: i, $, modal, button } = UI;
  const mods = Data.workflowMods;
  const goals = [
    "<b>Use</b> effective prompts to generate relevant, high-quality results in Adobe Firefly.",
    "<b>Apply</b> responsible AI guidelines, including content safety, legal considerations, and Adobe’s AI principles.",
    "<b>Generate</b> and refine creative assets for real business and creative needs.",
    "<b>Integrate</b> Firefly outputs into workflows across Photoshop, Illustrator, and Express.",
    "<b>Evaluate</b> output quality and make informed decisions about when and how to use generative AI.",
  ];
  const heading = (ic, t, d = "") =>
    '<div class="hd">' +
    i(ic) +
    "<div><h2>" +
    t +
    "</h2>" +
    (d ? "<p>" + d + "</p>" : "") +
    "</div></div>";
  const meta = [
    ["chart-no-axes-column", "Level", "Intermediate"],
    ["clock-3", "Duration", "10.5 hours"],
    ["square-play", "Format", "On-demand, self-paced"],
    ["", "Pathway progress", Store.snapshot().percent + "% complete"],
    ["users", "Target Audience", "Creative professionals at Adobe"],
  ];
  const linkmark =
    '<svg width="32" height="28" viewBox="0 0 32 28" fill="none" stroke="white" stroke-width="2.2"><path d="M19 23h-8a9 9 0 1 1 6-15l5 5m-8 3-3-3a8 8 0 1 1 10 10h-4l-7-7"/></svg>';
  $("main").innerHTML = `
<a href="pathway.html" class="back">${i("arrow-right")} Back to AI for Creative Professionals Pathway</a>
<h1>Adobe Firefly Creative Workflows</h1>
<p class="sub">A practical course to help creative professionals use Adobe Firefly responsibly and effectively in real workflows.</p>
<div class="layout"><div class="left">
<section class="hero"><strong>${$(".brand svg").outerHTML}Course</strong><h2>Adobe Firefly<br>Creative Workflows</h2><button class="play" data-action="intro" aria-label="Course introduction">▶</button><button class="cta" data-action="module:2">Continue Learning ${i("chevron-right")}</button></section>
<div class="box meta">${meta.map(([ic, t, d]) => "<div>" + (ic ? i(ic) : '<span class="ring2" id="summaryProgress"></span>') + "<span><b>" + t + "</b>" + d + "</span></div>").join("")}</div>
<section class="box goals">${heading("target", "Learning Objectives", "By the end of this course, you will be able to:")}${goals.map((g) => '<div class="goal"><span>' + i("check") + "</span><p>" + g + "</p></div>").join("")}</section>
<div class="two"><section class="box">${heading("users", "Target Audience", "Creative professionals at Adobe, including designers, content creators, marketers, and creative leads who want to build practical skills with Firefly in their daily work.")}</section>
<section class="box">${heading("graduation-cap", "Prerequisites")}<ul><li>Familiarity with Adobe Creative Cloud apps, such as Photoshop, Illustrator, or Express.</li><li>Basic design or content creation experience.</li><li>Introduction to the AI for Creative Professionals pathway recommended.</li></ul></section></div>
<section class="box criteria">${heading("award", "Assessment & Completion Criteria", "Demonstrate your learning through hands-on application and a knowledge check.")}
<div class="thirds">${heading("panels-top-left", "Applied Project", "Create a complete deliverable using Firefly in a real workflow, such as a campaign asset, visual concept, or content variation set.")}${heading("square-check-big", "Knowledge Check", "Answer 10–15 graded questions on key concepts, responsible use, and workflow application.")}${heading("trophy", "Completion Requirements", "Complete all 10 modules, pass the applied project, and score at least 80% on the knowledge check.<br><b>10.5 hours including practice.</b>")}</div></section>
</div>
<section class="box outline">${heading("layers", "Course Structure <span>(10 Modules)</span>", "A step-by-step curriculum to build practical, responsible, real-world skills with Adobe Firefly.")}<div class="modules">${mods.map(([name, d, time], j) => `<button data-action="module:${j}" class="mod m${j}"><span class="node">${j < 2 ? i("check") : ""}</span><span><b>${j + 1}. ${name}</b><small>${d}</small></span><span>${time}</span>${i("chevron-right")}</button>`).join("")}</div></section>
</div>
<section class="box related">${heading("book-open", "Related Resources", "Deepen your learning and keep applying Adobe Firefly in your work.")}
<div class="resources">${[
    ["Adobe Firefly Prompting Guide", "Quick tips and example prompts."],
    [
      "Responsible Generative AI at Adobe",
      "Guidelines, principles, and best practices.",
    ],
    [
      "Creative Cloud Workflow Tips",
      "Practical ways to bring Firefly into your daily tools and workflows.",
    ],
  ]
    .map(
      ([name, d], j) =>
        `<button data-action="resource:${j}"><span class="tile2 t${j}">${j ? linkmark : ""}</span><span><b>${name}</b><small>${d}</small></span>${i("chevron-right")}</button>`,
    )
    .join("")}</div></section>`;

  const activities = Data.workflowActivities;
  function act(action) {
    const [key, index] = action.split(":"),
      j = Number(index);
    if (key === "module" && j === 2) return location.assign("lesson.html");
    if (key === "module" && j === 3) return location.assign("scenario.html");
    if(key==="module" && j===4)return location.assign("generate.html");
    if(key==="module" && j===7)return location.assign("project.html");
    if (key === "module")
      return modal(
        j + 1 + ". " + mods[j][0],
        "<p>" +
          mods[j][1] +
          " · " +
          mods[j][2] +
          "</p><p>" +
          activities[j] +
          "</p>" +
          button(
            j === 9 ? "path" : "module:" + (j + 1),
            j === 9 ? "Return to pathway" : "Next module",
            "primary",
          ),
      );
    if (key === "intro")
      return modal(
        "Adobe Firefly Creative Workflows",
        "<p>Explore the ten modules, from developing your first creative prompt to applying Firefly in a campaign project.</p>" +
          button("module:0", "Open introduction", "primary"),
      );
    if (key === "resource") return Academy.act("guide:" + [0, 1, 2][j]);
    if (key === "course" && j === 10) return location.assign("firefly.html");
    return Academy.act(action);
  }
  previewNavigation("home", act);
  $(".related").insertAdjacentHTML("beforeend",'<a class="back" style="margin-top:18px" href="guide.html">AI Creative Workflow · Quick reference guide</a>');
  const requested = new URLSearchParams(location.search).get("module");
  if (requested && mods[requested]) act("module:" + requested);
  function sync() {
    const s = Store.snapshot();
    const done = Store.lessonProgress() === 100;
    $(".m2").classList.toggle("finished", done);
    $(".m2 .node").innerHTML = done ? i("check") : "";
    $(".m2 small").textContent =
      mods[2][1] + (done ? " · Lesson complete" : "");
    $(".m3").classList.toggle("nextModule", done && s.decisions.length < 2);
    const passed = s.decisions.length === 2;
    $(".m7 small").textContent=s.project?.submitted?"Submitted · Awaiting review":s.project?"Draft saved":mods[7][1];
    $(".m4").classList.toggle("finished",!!s.simulation?.complete);$(".m4 .node").innerHTML=s.simulation?.complete?i("check"):"";
    $(".m3").classList.toggle("finished", passed);
    $(".m3 .node").innerHTML = passed ? i("check") : "";
    $(".cta").dataset.action = done
      ? passed
        ? (s.simulation?.complete?"module:5":"module:4")
        : "module:3"
      : "module:2";
    $("#summaryProgress").style.setProperty("--value", s.percent + "%");
    $("#summaryProgress").nextElementSibling.lastChild.textContent =
      s.percent + "% complete";
    $(".notice sup").hidden = s.read;
  }
  sync();
  addEventListener("academy-change", sync);
  addEventListener("pageshow", sync);
})();
