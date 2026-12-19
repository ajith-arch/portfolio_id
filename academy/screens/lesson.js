(() => {
  const { $, icon: i, modal, button } = UI,
    logo = $(".brand svg").outerHTML;
  const blocks = [
    [
      "image",
      "Subject",
      "The main focus of the image (e.g., product, person, scene).",
      "A red city bicycle",
    ],
    [
      "paintbrush",
      "Style",
      "The visual look and feel (e.g., photography, illustration, minimalism).",
      "Editorial photography",
    ],
    [
      "layers",
      "Context",
      "The setting, mood, or purpose (e.g., campaign use, audience, environment).",
      "City cycling campaign at sunrise",
    ],
    [
      "sliders-horizontal",
      "Constraints",
      "Specific output needs (e.g., aspect ratio, composition, colors, no text).",
      "16:9, room for a headline on the left",
    ],
  ];
  const ctl = (id, label, symbol) =>
    '<button id="' +
    id +
    '" aria-label="' +
    label +
    '" title="' +
    label +
    '">' +
    i(symbol) +
    "</button>";
  $("main").innerHTML = `
<a class="back" href="firefly.html">${i("arrow-right")} Back to Adobe Firefly Creative Workflows</a>
<div class="study"><div class="lesson">
<h1>${Data.workflowMods[2][0]}</h1><p class="sub">Turn a client’s request into a prompt you can test in Adobe Firefly.</p>
<div class="box tracker"><b>Module 3 of 10</b><progress max="100" aria-label="Lesson progress"></progress><span id="pct"></span><button id="resume"></button></div>
<section class="player" aria-label="A morning at the café · Narrated lesson">
<div class="stage">
<div class="byline">${logo} Adobe Firefly</div>
<div class="movieTitle"><h2>A morning at the café</h2><p id="chapter"></p></div>
<button id="bigPlay" aria-label="Play narrated lesson">${i("play")}</button>
</div>
<div class="cc" hidden></div>
<div class="controls"><audio preload="auto"></audio>${ctl("toggle", "Play", "play")}<span id="time"></span><input type="range" aria-label="Seek lesson" min="0" max="396" value="168">${ctl("caption", "Captions", "captions")}${ctl("sound", "Mute", "volume-2")}<label>${i("settings")}<select aria-label="Playback speed">${[0.75, 1, 1.25, 1.5, 2].map((v) => "<option " + (v === 1 ? "selected" : "") + ' value="' + v + '">' + v + "×</option>").join("")}</select></label>${ctl("expand", "Full screen", "maximize")}</div>
</section><section class="box slide">

<h2>The client brief</h2>
<p class="brief">A café owner needs a homepage banner. “I want people to picture themselves sitting by the window with their first coffee of the day.”</p>
<fieldset class="directions"><legend>Which photo would you show the owner?</legend>
<div class="pair">
<label><img src="assets/art/white-cup.jpg" alt="A plain white cup of coffee on a wooden table"><span><input type="radio" name="direction" value="a">A simple product shot</span></label>
<label><img src="assets/art/latte.jpg" alt="A latte with patterned foam on a sunny café table"><span><input type="radio" name="direction" value="b">A moment in the café</span></label>
</div></fieldset>
<p id="reason" role="status"></p>
<div class="write"><h3>From brief to prompt</h3>
<p>Choose a detail to see how it shapes the image.</p>
<div class="phrases">${blocks.map(([, name], j) => `<button aria-pressed="${j === 0}" data-part="${j}">${name}</button>`).join("")}</div>
<p class="sample"><span>A latte with a leaf pattern in the foam, </span><span>photographed in natural light, </span><span>on a wooden café table in the morning sun. </span><span>Wide 16:9 frame, no text.</span></p>
<p id="rationale" aria-live="polite"></p></div>
</section></div>
<section class="box outline"><h2 class="mark">${logo}Adobe Firefly<br>Creative Workflows</h2><p class="sub">Course outline · 10 modules</p>
<div class="modules">${Data.workflowMods.map(([t, d, time], j) => `<button class="mod m${j}" data-action="module:${j}" ${j === 2 ? 'aria-current="step"' : ""}><span class="node" aria-label="${j < 2 ? "Completed" : j === 2 ? "Current" : "Upcoming"}">${j < 2 ? i("check") : ""}</span><span><b>${j + 1}. ${t}</b><small>${d}</small></span><span>${time}</span>${i("chevron-right")}</button>`).join("")}</div></section></div>
<section class="box recap"><div>${i("clipboard-list")}<div><h2>Key Takeaways</h2><ul><li>An effective prompt combines subject, style, context, and constraints.</li><li>Specific details help Firefly produce more relevant results.</li><li>Change one detail at a time to refine your prompt.</li></ul></div></div><div>${i("laptop")}<div><h2>Practice Activity</h2>Rewrite a basic prompt into a structured prompt for a campaign image.<br>${button("practice", "Start Practice " + i("chevron-right"), "primary")}</div></div></section>`;
  let lastCue = -1;
  const reasons = [
    "The leaf pattern gives you something specific to look for when you compare the results.",
    "Natural light keeps the scene close to what a customer would see from the window.",
    "The wooden table and morning sun suggest a place and a time. Without them, the cup could be anywhere.",
    "Set the aspect ratio to 16:9 in Firefly. Check the crop before adding the headline in your layout.",
  ];
  function showPart(j) {
    document
      .querySelectorAll(".phrases button")
      .forEach((b, k) => b.setAttribute("aria-pressed", j === k));
    document
      .querySelectorAll(".sample span")
      .forEach((span, k) => span.classList.toggle("highlight", j === k));
    $("#rationale").textContent = reasons[j];
  }
  document
    .querySelectorAll(".phrases button")
    .forEach((b, j) => (b.onclick = () => showPart(j)));
  showPart(0);
  $(".directions").onchange = (e) => {
    $("#reason").textContent =
      e.target.value === "a"
        ? "The plain cup would work well on a menu. For this banner, what could you add to suggest a quiet morning by the window?"
        : "The light across the table makes it feel like morning. The detail in the foam gives the viewer a reason to linger. Both support the owner’s brief.";
  };
  const audio = $("audio"),
    slider = $(".controls input"),
    state = Store.snapshot();
  let best = state.lessonBest,
    position = state.lessonTime;
  const ready = (async () => {
    const src = "assets/lesson.mp3?v=12";
    audio.src =
      location.protocol === "file:"
        ? src
        : URL.createObjectURL(await (await fetch(src)).blob());
    audio.currentTime = position;
  })();
  const clock = (t) =>
    Math.floor(t / 60) + ":" + String(Math.floor(t % 60)).padStart(2, "0");
  const stage = $(".stage");
  const chapters = [
    "The campaign brief",
    "Four parts of a prompt",
    "Choose a subject",
    "Describe the cup",
    "Find a visual style",
    "Work with natural light",
    "Set the scene",
    "Add a sense of place",
    "Plan the composition",
    "Leave space for a headline",
    "The product shot",
    "What’s missing?",
    "The café scene",
    "Compare the photographs",
    "Check the details",
    "Name the subject",
    "Describe the style",
    "Set the format",
    "Change one detail",
    "Save the best version",
    "Your turn",
    "Write your own prompt",
  ];
  function update() {
    $(".m4").classList.toggle(
      "finished",
      !!Store.snapshot().simulation?.complete,
    );
    $(".m4 .node").innerHTML = Store.snapshot().simulation?.complete
      ? i("check")
      : "";
    $(".m3").classList.toggle(
      "finished",
      Store.snapshot().decisions.length === 2,
    );
    $(".m3 .node").innerHTML = $(".m3").classList.contains("finished")
      ? i("check")
      : "";
    const t = position,
      n = Math.min(21, Math.floor(t / 18)),
      draft = Store.snapshot().promptDraft.length;
    const percent = Store.lessonProgress(best);
    $("progress").value = percent;
    if ($(".m2").classList.toggle("finished", percent === 100))
      $(".m2 .node").innerHTML = i("check");
    else $(".m2 .node").innerHTML = "";
    $("#pct").textContent = percent + "% complete";
    $("#resume").innerHTML =
      i(audio.paused ? "play" : "pause") +
      (percent === 100 ? "Lesson Complete" : "Lesson in Progress");
    $(".recap button").innerHTML =
      (draft ? "Review Practice" : "Start Practice") + i("chevron-right");
    slider.value = t;
    $("#time").textContent = clock(t) + " / 6:36";
    const words = cues[n].split(" "),
      groups = Math.ceil(words.length / 9);
    const start =
      Math.min(groups - 1, Math.floor(((t - n * 18) * groups) / 18)) * 9;
    $(".cc").textContent = words.slice(start, start + 9).join(" ");
    $("#chapter").textContent = chapters[n];
    stage.classList.toggle("playing", !audio.paused);
    stage.dataset.photo = [2, 3, 10, 11].includes(n)
      ? "plain"
      : [4, 5, 16, 18].includes(n)
        ? "dark"
        : "latte";
    $("#bigPlay").setAttribute(
      "aria-label",
      audio.paused ? "Play narrated lesson" : "Pause narrated lesson",
    );
    slider.style.setProperty("--played", (100 * t) / 396 + "%");
    slider.setAttribute("aria-valuetext", clock(t) + " of 6:36");

    const part = [
      0,
      0,
      0,
      0,
      1,
      1,
      2,
      2,
      3,
      3,
      null,
      null,
      null,
      null,
      null,
      0,
      1,
      3,
      null,
      null,
      null,
      null,
    ][n];
    if (!audio.paused && n !== lastCue && part != null) showPart(part);
    lastCue = n;
  }
  function change(id, label, ic) {
    const b = $(id);
    b.title = label;
    b.setAttribute("aria-label", label);
    b.innerHTML = i(ic);
  }
  const save = () => Store.saveLesson(position, best);
  audio.ontimeupdate = () => {
    if (!audio.readyState) return;
    position = Math.min(396, audio.currentTime);
    best = Math.max(position, best);
    update();
  };
  audio.onpause = () => {
    change("#toggle", "Play", "play");
    save();
    update();
  };
  audio.onplay = () => {
    change("#toggle", "Pause", "pause");
    update();
  };
  audio.onended = () => {
    best = position = 396;
    save();
    update();
  };
  addEventListener("pagehide", save);
  $("#bigPlay").onclick =
    $("#toggle").onclick =
    $("#resume").onclick =
      async () => {
        await ready;
        if (!audio.paused) return audio.pause();
        if (position >= 396) audio.currentTime = 0;
        if (
          !document.fullscreenElement &&
          $(".player").getBoundingClientRect().bottom > innerHeight
        )
          $(".player").scrollIntoView({ block: "center" });
        audio.play();
      };
  slider.oninput = () => {
    audio.currentTime = +slider.value;
    audio.ontimeupdate();
  };
  slider.onchange = save;
  $("#caption").onclick = () => {
    $(".cc").hidden = !$(".cc").hidden;
    $("#caption").setAttribute("aria-pressed", !$(".cc").hidden);
  };
  $("#sound").onclick = () => {
    audio.muted = !audio.muted;
    change(
      "#sound",
      audio.muted ? "Unmute" : "Mute",
      audio.muted ? "volume-x" : "volume-2",
    );
  };
  $("select").onchange = (e) => (audio.playbackRate = +e.target.value);
  $("#expand").onclick = () =>
    document.fullscreenElement
      ? document.exitFullscreen()
      : $(".player").requestFullscreen();
  function practice() {
    audio.pause();
    modal(
      "Practice Activity",
      '<p>Turn “A bicycle” into a campaign image for a city cycling event. Write one phrase for each part of the prompt.</p><form id="practice">' +
        blocks
          .map(
            ([, t, , eg]) =>
              "<label>" +
              t +
              '<input required pattern=".*\\S.*" maxlength="240" placeholder="' +
              eg +
              '"></label>',
          )
          .join("") +
        '<p id="draft"></p><button class="primary">Save prompt</button></form>',
    );
    const fields = [...document.querySelectorAll("#practice input")];
    fields.forEach(
      (el, j) => (el.value = Store.snapshot().promptDraft[j] || ""),
    );
    const values = () => fields.map((x) => x.value.trim());
    $("#practice").oninput = () =>
      ($("#draft").textContent = values().filter(Boolean).join(", "));
    $("#practice").oninput();
    $("#practice").onsubmit = (e) => {
      e.preventDefault();
      Store.savePrompt(values());
      update();
      modal(
        "Prompt saved",
        '<p id="saved"></p><p>Try changing just the lighting. Compare both versions for mood and space for campaign copy.</p>' +
          button("practice", "Edit prompt", "primary"),
      );
      $("#saved").textContent = Store.snapshot().promptDraft.join(", ");
    };
  }
  previewNavigation("home", (a) => {
    if (a === "reset") {
      audio.pause();
      Academy.act(a);
      const reset = Store.snapshot();
      position = reset.lessonTime;
      best = reset.lessonBest;
      audio.currentTime = position;
      return update();
    }
    if (a === "practice") return practice();
    if(a==="module:7")return location.assign("project.html");
    if (a === "module:4") return location.assign("generate.html");
    if (a === "module:3") return location.assign("scenario.html");
    if (a === "module:2")
      return $(".player").scrollIntoView({ block: "center" });
    if (a.startsWith("module:"))
      return location.assign("firefly.html?module=" + a.split(":")[1]);
    Academy.act(a);
  });
  update();
})();

(() => {
  const { $, icon } = UI;
  const paths = Data.catalog.paths;
  $("main").insertAdjacentHTML(
    "beforeend",
    `
 <section class="box extension" id="course-details">
 <h2><button type="button" id="showDetails" aria-expanded="false" aria-controls="detailBody">
 ${icon("book-open")}<span>Course Details<small>Adobe Firefly Creative Workflows</small></span>
 <span class="toggleLabel"><span>Expand</span>${icon("chevron-down")}</span></button></h2>
 <div id="detailBody" hidden>
 <div class="suite">
 <section class="box"><h2>${icon("layers")}Course Overview</h2>
 <p>Follow a campaign image from the first creative brief to a finished layout. Use Adobe Firefly to explore visual directions, refine a selected image, and prepare it for use in Creative Cloud.</p>
 <p>In Module 3, choose a reference photograph for a café banner and explore how to describe it in a prompt. Then write your own prompt for a city cycling campaign.</p>
 <h2>${icon("target")}What You’ll Learn</h2>
 <ol><li>Identify the audience, message, and format in a creative brief.</li>
 <li>Choose between Text to Image for a new scene and Generative Fill for a local edit.</li>
 <li>Write a prompt with a subject, style, context, and constraints.</li>
 <li>Check references for usage rights and remove sensitive information.</li>
 <li>Set the aspect ratio and leave space for campaign copy.</li>
 <li>Compare variations by changing one detail, such as lighting or composition.</li>
 <li>Inspect generated details for visual errors and unintended bias.</li>
 <li>Refine the selected asset in Photoshop, Illustrator, or Adobe Express.</li>
 <li>Check the final crop on desktop and mobile.</li>
 <li>Document the prompt and explain your creative choices.</li>
 <li>Present a finished campaign asset for review.</li></ol></section>
 <section class="box"><h2>${icon("clock-3")}Course Information</h2>
 <dl><div><dt>Level</dt><dd>Intermediate</dd></div><div><dt>Modules</dt><dd>${Data.workflowMods.length}</dd></div><div><dt>Duration</dt><dd>10.5 hours with practice</dd></div><div><dt>Module 3</dt><dd>${Data.workflowMods[2][2]}</dd></div><div><dt>Format</dt><dd>Self-paced</dd></div></dl>
 <h2>${icon("users")}Who Should Attend?</h2><p>Designers, content creators, marketers, and creative leads who develop campaign visuals with Adobe tools.</p>
 <h2>${icon("graduation-cap")}Prerequisites</h2><p>Basic design experience and familiarity with a Creative Cloud app. Complete Firefly Fundamentals before starting the prompt exercise.</p>
 <h2>${icon("award")}Benefits to You</h2><p>Build a reusable prompt for future briefs, compare design options against the same criteria, and give reviewers a clear record of how you created the final image.</p>
 </section></div>
 <section class="box directory"><h2>${icon("share-2")}Related Learning Paths</h2>
 <div class="paths">${paths.map(([name], j) => `<a href="${j ? "catalog.html?item=p" + j : "pathway.html"}">${name}${icon("chevron-right")}</a>`).join("")}</div></section>
 </div></section>`,
  );
  const toggle = $("#showDetails"),
    body = $("#detailBody");
  function setOpen(open) {
    body.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    $(".toggleLabel span").textContent = open ? "Collapse" : "Expand";
    if (open) $("#course-details").scrollIntoView({ block: "start" });
  }
  toggle.onclick = () => setOpen(body.hidden);
  function openLink() {
    if (location.hash === "#course-details") setOpen(true);
  }
  window.addEventListener("load", openLink);
  window.addEventListener("hashchange", openLink);
})();
