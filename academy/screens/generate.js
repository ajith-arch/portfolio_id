(() => {
  const { $, icon: i, modal } = UI,
    modules = Data.workflowMods;
  const sample =
    "A ceramic cup of coffee on a wooden café table, photorealistic, warm morning light, softly blurred background, no text.";
  const initial = () => ({
    mode: 1,
    tries: [
      null,
      { step: 1, text: sample, format: "16/9" },
      { step: 0, text: "", format: "16/9" },
    ],
    complete: false,
  });
  let state = Store.snapshot().simulation || initial(),
    demo = 0,
    timer;
  const save = () => Store.saveSimulation(state);
  const titles = [
    "Write prompt",
    "Choose format",
    "Generate preview",
    "Review output",
  ];
  const formats = {
    "16/9": "16:9 Landscape",
    "1/1": "1:1 Square",
    "4/5": "4:5 Portrait",
  };
  const photos = ["latte", "dark-latte", "white-cup"];
  const descriptions = [
    "A latte on a sunlit wooden café table",
    "A latte in a dark cup on a café counter",
    "A white cup on a wooden table",
  ];
  const modes = ["Watch", "Try", "Do"];
  $("main").innerHTML =
    `<div class="crumb"><a href="home.html" aria-label="Home">${i("house")}</a>${i("chevron-right")}<a href="firefly.html">Adobe Firefly Creative Workflows</a></div>
<div class="columns"><section class="workspace"><h1>${modules[4][0]}</h1><p>Module 5 of ${modules.length} · Guided practice</p>
<div class="modes" role="group" aria-label="Practice mode">${modes.map((m, j) => `<button>${i(["play", "wand-sparkles", "paintbrush"][j])}${m}</button>`).join("")}</div>
<div class="instruction" role="status">${i("target")}<div></div></div>
<h2>Create a campaign-ready coffee image</h2><p id="brief"></p>
<section class="studio"><h3>${i("image")}<span></span><button aria-label="About the simulation" id="info">${i("circle-help")}</button></h3>
<div class="tools"><div class="canvas"><img id="output" alt=""></div>
<div class="fields"><div><label for="prompt">Prompt</label><textarea maxlength="600" id="prompt" rows="5"></textarea></div>
<div><label for="ratio">Aspect ratio</label><select id="ratio">${Object.entries(
      formats,
    )
      .map(([k, v]) => `<option value="${k}">${v}</option>`)
      .join("")}</select></div>
<button id="preview" class="primary">${i("sparkles")}Generate preview</button></div></div></section>
<ol id="sequence"></ol><div id="message" role="status"></div>
<div class="buttons"><button id="previous">${i("arrow-right")}Previous step</button><button id="check" class="primary"></button></div></section>
<section class="card" id="outline"><h2>Adobe Firefly Creative Workflows</h2><div></div></section></div>`;
  const prompt = $("#prompt"),
    ratio = $("#ratio"),
    output = $("#output"),
    message = $("#message");
  const data = () =>
    state.mode
      ? state.tries[state.mode]
      : {
          step: demo,
          text: sample,
          format: demo ? "16/9" : "1/1",
          photo: demo >= 2 ? 0 : null,
        };
  function paint(d) {
    const photo = d.photo ?? 0;
    output.src = "assets/art/" + photos[photo] + ".jpg";
    output.alt = descriptions[photo];
    output.style.objectPosition =
      d.photo == null ? "65% 52%" : photo === 0 ? "78% 85%" : "50% 50%";
    output.style.aspectRatio = d.format;
    output.style.width =
      d.format === "16/9" ? "100%" : d.format === "1/1" ? "56.25%" : "45%";
    $(".studio h3 span").textContent =
      "Practice simulation · " + (d.photo == null ? "Sample image" : "Preview");
  }
  function render() {
    const s = Store.snapshot(),
      m = state.mode,
      d = data(),
      j = d.step;
    message.textContent = "";
    document
      .querySelectorAll(".modes button")
      .forEach((b, k) => b.setAttribute("aria-pressed", m === k));

    const instructions = [
      [
        "Describe the cup, setting and light.",
        "Select 16:9 Landscape for the campaign banner.",
        "Generate a preview to see the composition.",
        "Does the crop show the whole cup and leave space for a headline?",
      ],
      [
        "Write a prompt for a café’s morning promotion.",
        "Choose the format for a square social post.",
        "Generate a preview for your post.",
        "Check the crop and lighting. Would you publish this image?",
      ],
      [
        "Start with the subject, setting and lighting.",
        "A wide banner needs a 16:9 frame.",
        "Generate a sample to check the composition.",
        "Look for space on the left for the campaign headline.",
      ],
    ];
    $(".instruction div").innerHTML =
      "<strong>Step " +
      (j + 1) +
      " of 4 — " +
      [
        "Write the prompt",
        "Choose the format",
        "Generate a preview",
        "Review the output",
      ][j] +
      "</strong><br>" +
      instructions[m === 0 ? 2 : m - 1][j];
    $("#brief").textContent =
      m === 2
        ? "Adapt the campaign for a square social post. Write your own coffee prompt."
        : m === 0
          ? "Follow the four steps for creating a café homepage banner."
          : "Use a structured prompt and choose a suitable image format.";
    prompt.value = d.text;
    ratio.value = d.format;
    prompt.disabled = ratio.disabled = $("#preview").disabled = !m;
    paint(d);
    document.querySelectorAll(".fields>div,.fields>button").forEach((el, k) => {
      el.classList.toggle("guided", k === j && m === 1);
      el.dataset.step = j + 1;
    });
    $("#sequence").innerHTML = titles
      .map(
        (t, k) =>
          `<li class="${k < j || d.done ? "past" : ""}" ${k === j ? 'aria-current="step"' : ""}><b>${k < j || d.done ? i("check") : k + 1}</b>${t}</li>`,
      )
      .join("");
    $("#previous").disabled = !m && !j;
    $("#check").innerHTML =
      i(m ? "check" : timer ? "pause" : "play") +
      (!m
        ? timer
          ? "Pause demo"
          : demo === 3
            ? "Replay demo"
            : "Play demo"
        : d.done
          ? m === 1 && !state.complete
            ? "Start independent practice"
            : "Return to course"
          : j === 3
            ? "Approve image"
            : "Check my step");
    if (j === 3 && m && !d.done)
      message.innerHTML =
        '<label><input id="review" type="checkbox"> I checked the crop, lighting and space for campaign copy.</label>';
    if (d.done && m === 2 && !state.complete) {
      $("#check").textContent = "Finish guided practice";
      message.textContent =
        "Independent practice saved. Finish Try to complete the module.";
    } else if (d.done)
      message.textContent =
        m === 1 && !state.complete
          ? "Guided practice complete. Now try the square social post."
          : "Module complete. Your campaign practice is saved.";
    $("#outline div").innerHTML = modules
      .map(
        ([name], k) =>
          `<a href="${{ 2: "lesson.html", 3: "scenario.html", 4: "#overview", 7: "project.html" }[k] || "firefly.html?module=" + k}" ${k === 4 ? 'aria-current="step"' : ""}><span>${k + 1}</span>${name}${[true, true, Store.lessonProgress() === 100, s.decisions.length === 2, state.complete][k] ? '<b aria-label="Completed">' + i("check") + "</b>" : ""}</a>`,
      )
      .join("");
  }
  function stop() {
    clearInterval(timer);
    timer = null;
  }
  function mode(k) {
    stop();
    state.mode = k;
    save();
    render();
  }
  document
    .querySelectorAll(".modes button")
    .forEach((b, k) => (b.onclick = () => mode(k)));
  function edit() {
    const d = data();
    d.text = prompt.value;
    d.format = ratio.value;
    d.photo = null;
    d.done = false;
    d.step = document.activeElement === ratio ? 1 : Math.min(d.step, 1);
    save();
    const focused = document.activeElement,
      caret = prompt.selectionStart;
    render();
    if (focused === prompt) prompt.setSelectionRange(caret, caret);
  }
  prompt.oninput = ratio.onchange = edit;
  function validate(d) {
    if (
      !/coffee|latte|cappuccino|espresso|mocha|cup|mug/i.test(d.text) ||
      d.text.trim().split(/\s+/).length < 5
    ) {
      message.textContent =
        "Describe the coffee in at least five words. Include a setting and lighting.";
      prompt.focus();
      return false;
    }
    if (d.step > 0 && d.format !== (state.mode === 2 ? "1/1" : "16/9")) {
      message.textContent =
        state.mode === 2
          ? "A square has equal sides. Choose 1:1."
          : "Choose 16:9 Landscape for the wide banner.";
      ratio.focus();
      return false;
    }
    return true;
  }
  $("#preview").onclick = () => {
    const d = data();
    if (!validate(d)) return;
    if (!d.step) {
      d.step = 1;
      save();
      render();
      return;
    }
    d.photo = /dark|evening|black cup/i.test(d.text)
      ? 1
      : /plain|white cup/i.test(d.text)
        ? 2
        : 0;
    d.step = 3;
    d.done = false;
    save();
    render();
  };
  $("#previous").onclick = () => {
    stop();
    if (!state.mode) {
      demo = Math.max(0, demo - 1);
      render();
      return;
    }
    const d = data();
    if (!d.step) return location.assign("scenario.html");
    d.step--;
    d.done = false;
    d.photo = null;
    save();
    render();
  };
  $("#check").onclick = () => {
    if (!state.mode) {
      if (timer) stop();
      else {
        if (demo === 3) demo = 0;
        timer = setInterval(() => {
          demo++;
          if (demo === 3) stop();
          render();
        }, 4200);
      }
      render();
      return;
    }
    const d = data();
    if (d.done)
      return !state.complete
        ? mode(state.mode === 1 ? 2 : 1)
        : location.assign("firefly.html");
    if (!validate(d)) return;
    if (d.step === 2) {
      $("#preview").click();
      return;
    }
    if (d.step === 3) {
      if (!$("#review").checked) {
        $("#review").focus();
        $("#review").parentElement.style.color = "#a13300";
        return;
      }
      d.done = true;
      state.complete =
        (state.tries[1].done && state.tries[2].done) || state.complete;
      if (!state.complete && state.mode === 2) {
        mode(1);
        message.textContent =
          "Your independent image is saved. Finish guided practice to complete the module.";
        return;
      }
    } else d.step++;
    save();
    render();
  };
  $("#info").onclick = () =>
    modal(
      "About this simulation",
      "<p>Practice with sample photographs. Your prompt stays in this browser. The preview chooses a local photo based on keywords and applies your selected crop.</p><p>Try “dark cup” or “plain white cup” to compare options. Finish both Try and Do to complete Module 5.</p>",
    );
  previewNavigation("courses", (a) => {
    Academy.act(a);
    if (a === "reset") {
      stop();
      state = initial();
      render();
    }
  });
  render();
})();
