(() => {
  const { $, icon: i } = UI,
    mods = Data.workflowMods;
  const steps = [
    [
      "What should you do first?",
      "We need a campaign concept by tomorrow. Can you use this confidential client brief to generate some visuals?",
      [
        "Upload the confidential brief directly to generate concepts.",
        "Check approved-use guidance and use only authorized, non-sensitive inputs.",
        "Use a personal AI account to finish faster.",
      ],
      1,
      [
        "Uploading the brief without permission could expose confidential campaign details and breach the client agreement.",
        "Correct. Confirm which tools and inputs are authorized before sharing anything. If permission is unclear, ask the project owner.",
        "A personal account may lack required data protections. Use an approved workspace and check the input rules.",
      ],
    ],
    [
      "Which prompt can you use in the approved workspace?",
      "We can use fictional examples only. The product name, launch date, and audience research are still confidential.",
      [
        "Create a poster with the unreleased product name and launch date.",
        "Use the client’s private survey responses to illustrate a customer story.",
        "Show a fictional travel mug on a sunny café table, with space for a headline.",
      ],
      2,
      [
        "The product name and date are confidential. Describe a fictional product instead.",
        "Private survey responses are restricted, even if you remove the client’s name.",
        "Correct. This prompt uses a fictional subject and public visual details. Review the output for unintended disclosures before sharing it.",
      ],
    ],
  ];
  let replay = location.search === "?feedback";
  let step = Math.min(1, Store.snapshot().decisions.length);
  previewNavigation("courses", (a) => {
    Academy.act(a);
    if (a === "reset") {
      step = 0;
      render();
    }
  });
  $("main").innerHTML =
    `<div class="crumb"><a href="firefly.html">Adobe Firefly Creative Workflows</a>${i("chevron-right")}<span>${mods[3][0]}</span></div>
<div class="columns"><section><h1>${mods[3][0]}</h1><p>Module 4 of ${mods.length} · Scenario practice</p>

<form class="card" id="case"><h2>A client campaign under pressure</h2>
<div class="scene"><img alt=""><div class="context"></div></div>
<fieldset></fieldset><div id="response" role="status"></div>
<div class="actions"><button type="button" id="prev">${i("arrow-right")} Previous</button><span></span><button id="submit">Submit decision</button></div></form></section>
<section class="card" id="outline"><h2>Adobe Firefly Creative Workflows</h2><div></div></section></div>
<footer>Independent learning concept · Illustrative scenario</footer>`;
  function outline() {
    $("#outline div").innerHTML = mods
      .map(
        ([name], j) =>
          `<a href="${j === 7 ? "project.html" : j === 2 ? "lesson.html" : j === 3 ? "#case" : j === 4 ? "generate.html" : "firefly.html?module=" + j}" ${j === 3 ? 'aria-current="step"' : ""}><span>${j + 1}</span>${name}${j < 2 || (j===4 && Store.snapshot().simulation?.complete) || (j === 2 && (location.search === "?feedback" || Store.lessonProgress() === 100)) || (j === 3 && location.search !== "?feedback" && Store.snapshot().decisions.length === 2) ? '<b aria-label="Completed">' + i("check") + "</b>" : ""}</a>`,
      )
      .join("");
  }
  function render() {
    const [q, quote, choices, key, notes] = steps[step],
      done = !replay && Store.snapshot().decisions.length > step;
    $("#case").classList.remove("review");
    $("fieldset").disabled = false;
    $(".context").innerHTML = step
      ? "<p>The project lead has approved Firefly for fictional examples only.</p><p>Keep the product name, launch date, and audience research out of the prompt.</p>"
      : "<p>Your team needs campaign concepts for a client meeting this afternoon.</p><p>The brief includes an unreleased product and confidential positioning details. A teammate wants to upload it to Adobe Firefly to explore visual ideas.</p>";
    const photo = $(".scene img");
    photo.src = step
      ? "assets/art/brief-review.jpg"
      : "assets/art/campaign-team.jpg";
    photo.alt = step
      ? "Colleagues discussing documents at a meeting"
      : "A team discussing a project around a table with laptops";
    $("fieldset").innerHTML =
      "<legend>" +
      q +
      "</legend>" +
      choices
        .map(
          (choice, j) =>
            `<label><input required type="radio" name="answer" value="${j}" ${done ? "disabled " + (j === key ? "checked" : "") : ""}>${choice}</label>`,
        )
        .join("");
    $(".actions span").textContent = "Decision " + (step + 1) + " of 2";
    $("#response").textContent = done ? notes[key] : "";
    $("#response").className = done ? "success" : "";
    $("#submit").textContent = done
      ? step
        ? "Finish practice"
        : "Next decision"
      : "Submit decision";
    outline();
  }
  $("#prev").onclick = () => {
    if (!step) return location.assign("lesson.html");
    step--;
    render();
  };
  $("#case").onsubmit = (e) => {
    e.preventDefault();
    const saved = Store.snapshot().decisions;
    if (!replay && saved.length > step) {
      if (step) return location.assign("generate.html");
      step++;
      render();
      $("#case").scrollIntoView();
      $("fieldset input").focus({ preventScroll: true });
      return;
    }
    const answer = Number(new FormData(e.target).get("answer"));
    if (answer === steps[step][3]) {
      replay = false;
      if (saved.length === step) Store.saveDecisions([...saved, answer]);
      render();
      $("#submit").focus();
    } else {
      review(answer);
      $("#response h3").focus();
    }
  };
  function review(answer) {
    const [question, , choices, , notes] = steps[step];
    $("#case").classList.add("review");
    $("fieldset").disabled = true;
    $(".context").insertAdjacentHTML("beforeend",'<p class="decisionQuestion">'+question+'</p>')
    $("#response").className = "feedback";
    $("#response").innerHTML = `
      <div class="explain">${i("triangle-alert")}<div><h3 tabindex="-1">Not quite — reconsider your approach</h3><p>${notes[answer]}</p></div></div>
      <div class="choice"><span class="selectedMark" aria-hidden="true"></span><div><strong>Your choice</strong><p>${choices[answer]}</p></div></div>
      <div class="better">${i("circle-check")}<div><h3>A better approach</h3>
      <p>${step ? "Describe a fictional product using visual details you can share." : "<strong>Check approved-use guidance first.</strong> Use only authorized, non-sensitive inputs. Get explicit approval before sharing any protected information."}</p>
      <p class="example"><strong>Practical example</strong> ${step ? "“A ceramic travel mug on a café table in morning light, with space for a headline.”" : "Use a fictional brand and placeholder product details in a sample brief. Keep the confidential document in the client’s approved workspace."}</p></div></div>
      <div class="reviewActions"><button type="button" id="retry">Try again</button><button type="button" id="guidance">Review responsible AI guidance</button><span>Decision ${step + 1} of 2</span></div>`;
    $("#retry").onclick = () => {
      history.replaceState(null, "", location.pathname);
      render();
      $("fieldset input").focus();
    };
    $("#guidance").onclick = () =>
      UI.modal(
        "Responsible AI guidance",
        "<p><b>Confirm permission.</b> Check the client agreement and your organization’s rules for the specific tool and data.</p><p><b>Protect the brief.</b> Use an approved account. Keep private research, names and unreleased details out of prompts and attachments.</p><p><b>Review before sharing.</b> Check generated visuals for sensitive details, accuracy and usage rights. Ask the project owner if any permission is unclear.</p>" +
          UI.button("close", "Back to scenario", "primary"),
      );
  }
  render();
  if (location.search === "?feedback") {
    step = 0;
    render();
    review(0);
  }
})();
