(() => {
  const { $, icon: i, modal, button } = UI,
    mods = Data.workflowMods;
  const sample = {
    name: "coffee-campaign.jpg",
    src: "assets/art/coffee-campaign.jpg",
    prompt:
      "A white ceramic latte cup on a wooden café table, photographed in warm morning light. Softly blurred background, wide 16:9 frame, no text.",
    note: "I moved the cup to the right so the campaign headline fits on the left without covering the latte.",
  };
  const learner = Store.snapshot();
  let draft = { ...(learner.project || sample) },
    busy = false;
  const completed = [
    true,
    true,
    Store.lessonProgress() === 100,
    learner.decisions.length === 2,
    learner.simulation?.complete,
  ];
  const routes = {
    2: "lesson.html",
    3: "scenario.html",
    4: "generate.html",
    7: "#overview",
  };
  $("main").innerHTML = `
 <div class="columns"><div class="content">
 <a class="return" href="firefly.html">${i("chevron-left")}Adobe Firefly Creative Workflows</a>
 <h1>${mods[7][0]}</h1><p class="subline">Module 8 of ${mods.length} · Performance assessment</p>
 <section class="card assignment"><span class="briefIcon">${i("file-text")}</span><div><h2>Your creative assignment</h2><p>Create a 16:9 coffee campaign banner using authorized inputs. Submit your final image, prompt and one example of refinement.</p></div><span id="status"></span></section>
 <form id="submission">
 <div class="materials">
 <section class="card asset"><h2>Final creative asset</h2><button type="button" id="zoom" aria-label="Enlarge campaign banner"><img alt="Coffee campaign banner" id="banner"></button>
 <div class="filename">${i("image")}<span id="filename"></span><button id="replace" aria-describedby="formats" type="button">${i("refresh-cw")}Replace file</button></div>
 <small id="formats">16:9 · JPG, PNG or WebP · Up to 1.5 MB</small><input hidden id="file" type="file" accept="image/jpeg,image/png,image/webp">
 <p role="alert" id="error"></p></section>
 <div class="card writing"><label for="description">Submitted prompt</label><textarea id="description" maxlength="2000" required rows="5"></textarea>
 <label for="note">Example of refinement</label><textarea id="note" maxlength="1200" required rows="4"></textarea></div></div>
 <section class="rubric"><h2 id="rubricTitle">How your work will be assessed</h2>
 <table aria-labelledby="rubricTitle"><thead><tr><th>Criterion</th><th>Evidence of proficiency</th><th>Weight</th></tr></thead>
 <tbody>${Data.projectRubric.map(([name, evidence, w]) => `<tr><th scope="row">${name}</th><td>${evidence}</td><td>${w}%</td></tr>`).join("")}</tbody>
 <tfoot><tr><th colspan="2">Total</th><td>${Data.projectRubric.reduce((a, r) => a + r[2], 0)}%</td></tr></tfoot></table>
 <p class="pass">${i("circle-check")}<span><strong>Pass requirements</strong> 80% overall and all responsible-use criteria met.</span></p></section>
 <div class="submitRow"><button class="primary" id="send">Submit for assessment</button><button type="button" id="save">Save draft</button><span role="status" id="notice"></span></div>
 </form></div>
 <section id="outline" class="card"><h2>Adobe Firefly Creative Workflows</h2><div>${mods.map(([t], j) => `<a href="${routes[j] || "firefly.html?module=" + j}" ${j === 7 ? 'aria-current="step"' : ""}><span>${j + 1}</span>${t}${completed[j] ? '<b aria-label="Completed">' + i("check") + "</b>" : j === 7 ? "" : '<em aria-label="Not completed"></em>'}</a>`).join("")}</div></section></div>
 <footer>Independent learning concept · Illustrative assessment</footer>`;
  const prompt = $("#description"),
    note = $("#note"),
    file = $("#file"),
    notice = $("#notice");
  function refresh() {
    $("#banner").src = draft.src;
    $("#filename").textContent = draft.name;
    $("#status").innerHTML = draft.submitted
      ? i("clock-3") + "Awaiting review"
      : i("paintbrush") + "Draft submission";
    prompt.value = draft.prompt;
    note.value = draft.note;
    prompt.readOnly = note.readOnly = !!draft.submitted;
    $("#replace").hidden = !!draft.submitted;
    $("#save").hidden = !!draft.submitted;
    $("#send").textContent = draft.submitted
      ? "View submission"
      : "Submit for assessment";
  }
  refresh();
  function dirty() {
    notice.textContent = "Unsaved changes";
  }
  prompt.oninput = note.oninput = dirty;
  $("#zoom").onclick = () => {
    modal(
      "Final creative asset",
      '<img id="large" alt="Coffee campaign banner">',
    );
    $("#large").src = draft.src;
  };
  $("#replace").onclick = () => file.click();
  file.onchange = async () => {
    const f = file.files[0];
    if (!f) return;
    file.value = "";
    busy = true;
    $("#error").textContent = "";
    try {
      if (
        !["image/jpeg", "image/png", "image/webp"].includes(f.type) ||
        f.size > 1500000
      )
        throw Error("Choose a JPG, PNG or WebP file up to 1.5 MB.");
      const src = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(Error("Unable to read file."));
        reader.readAsDataURL(f);
      });
      const img = new Image();
      img.src = src;
      await img.decode();
      if (Math.abs(img.naturalWidth - (img.naturalHeight * 16) / 9) > 1)
        throw Error(
          "Choose a 16:9 banner, such as 1280 × 720 px. Your previous image is unchanged.",
        );
      draft.src = src;
      draft.name = f.name;
      $("#banner").src = src;
      $("#filename").textContent = f.name;
      dirty();
    } catch (err) {
      $("#error").textContent =
        err.name === "EncodingError"
          ? "This image could not be opened. Choose another file."
          : err.message;
    } finally {
      busy = false;
    }
  };
  function persist(submitted) {
    if (busy) {
      notice.textContent = "Please wait for the image to load.";
      return;
    }
    const next = {
      ...draft,
      prompt: prompt.value,
      note: note.value,
      submitted: submitted ? Date.now() : null,
    };
    try {
      Store.saveProject(next);
      draft = next;
      refresh();
      notice.textContent = submitted
        ? "Submitted for review"
        : "Draft saved on this device";
      return true;
    } catch {
      notice.textContent =
        "Could not save. Check browser storage or use a smaller image.";
    }
  }
  $("#save").onclick = () => persist(false);
  function receipt() {
    modal(
      "Submitted for assessment",
      '<p><strong>Awaiting review</strong></p><p id="receipt"></p><p>Your submission is saved in this browser. This simulation does not send files to a reviewer or assign a grade.</p>' +
        button("close", "Done", "primary"),
    );
    $("#receipt").textContent =
      draft.name + " · " + new Date(draft.submitted).toLocaleString();
  }
  $("#submission").onsubmit = (e) => {
    e.preventDefault();
    if (draft.submitted) return receipt();
    if (busy) {
      notice.textContent = "Please wait for the image to load.";
      return;
    }
    for (const input of [prompt, note])
      if (!input.value.trim()) {
        input.focus();
        notice.textContent = "Complete both text fields before submitting.";
        return;
      }
    modal(
      "Submit for assessment?",
      '<p>Submitting locks this project for review in your browser. No files leave your device.</p><form id="approval"><label><input required type="checkbox">I confirm that I used authorized materials and followed the responsible AI guidance.</label><button class="primary">Confirm submission</button>' +
        button("close", "Cancel", "cancel", 'type="button"') +
        "</form>",
    );
    $("#approval").onsubmit = (event) => {
      event.preventDefault();
      if (persist(true)) receipt();
      else $("dialog").close();
    };
  };
  previewNavigation("courses", (a) => {
    Academy.act(a);
    if (a === "reset") location.reload();
  });
})();
