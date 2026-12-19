(() => {
  const { $, icon: i } = UI;
  const parts = [
    ["image", "Subject", "What should appear?"],
    ["paintbrush", "Style", "How should it look?"],
    ["target", "Context", "Where will it appear, and why?"],
    ["sliders-horizontal", "Constraints", "What format or limits apply?"],
  ];
  const process = [
    [
      "file-text",
      "Write prompt",
      "Describe the subject, style, context and constraints.",
    ],
    [
      "maximize",
      "Choose format",
      "Match the placement. Use 16:9 for a wide banner.",
    ],
    ["sparkles", "Generate", "Create variations using your prompt and format."],
    [
      "search",
      "Review & refine",
      "Compare the result with the brief. Adjust one detail at a time.",
    ],
  ];
  const checks = [
    "Use approved tools and authorized inputs.",
    "Keep confidential information out of unapproved workflows.",
    "Check image quality, usage rights and applicable guidance.",
    "Follow required review and disclosure processes.",
  ];
  const group = (items) =>
    items
      .map(
        ([symbol, title, text]) =>
          `<li><h3>${i(symbol)}${title}</h3><p>${text}</p></li>`,
      )
      .join("");
  const heading = (n, title) => `<h2><span>${n}</span>${title}</h2>`;
  $("main").innerHTML = `
<div class="guideTools"><a href="firefly.html">${i("chevron-left")}Adobe Firefly Creative Workflows</a><button id="print">Print</button><a class="primary" href="AI-Creative-Workflow.pdf" download>${i("download")} Download PDF</a></div>
<article class="sheetGuide">
<div class="paperLogo">${$(".brand svg").outerHTML}<strong>Adobe Creative<br>AI Enablement Academy</strong></div>
<div class="mast"><h1>AI Creative Workflow</h1><p>Quick reference guide · Adobe Firefly Creative Workflows</p></div>
<p class="introGuide">Use this guide when creating campaign imagery with generative AI.</p>
${heading(1, "Build your prompt")}
<ul class="tiles parts">${group(parts)}</ul>
${heading(2, "From prompt to creative asset")}
<div class="exampleGuide"><div><h3>Example prompt</h3><blockquote>“A white ceramic latte cup on a café table, photorealistic, warm morning light, softly blurred background, room for copy on the left, no text.”</blockquote><p><strong>Format</strong> 16:9 landscape</p></div>
<img src="assets/art/coffee-campaign.jpg" alt="Reference photograph of a latte on a wooden café table with open space to the left"></div>
${heading(3, "Create, review, refine")}
<ol class="tiles steps">${group(process)}</ol>
<table aria-label="Troubleshooting"><thead><tr><th>If the result…</th><th>Try this</th></tr></thead><tbody>
<tr><th scope="row">Feels too generic</th><td>Name the subject and describe its setting.</td></tr>
<tr><th scope="row">Doesn’t match the brief</th><td>Refine the style and composition.</td></tr>
<tr><th scope="row">Has unwanted text</th><td>Add “no text” and inspect the result again.</td></tr>
</tbody></table>
${heading(4, "Before you use or share")}
<div class="checks">${checks.map((t) => `<label><input type="checkbox">${t}</label>`).join("")}</div>
<div class="count"><span role="status"></span><button id="clearChecks">Reset checklist</button></div>
<footer>Independent learning concept · Illustrative guidance. Follow your organization’s approved policies.</footer></article>`;
  const boxes = [...document.querySelectorAll(".checks input")];
  function sync() {
    const saved = Store.snapshot().guideChecks;
    boxes.forEach((b, k) => (b.checked = saved.includes(k)));
    $(".count span").textContent =
      saved.length + " of " + boxes.length + " checked";
    $("#clearChecks").disabled = !saved.length;
  }
  $(".checks").onchange = () =>
    Store.saveChecks(boxes.flatMap((b, k) => (b.checked ? [k] : [])));
  $("#clearChecks").onclick = () => Store.saveChecks([]);
  $("#print").onclick = () => window.print();
  previewNavigation("library", Academy.act);
  addEventListener("academy-change", sync);
  addEventListener("pageshow", sync);
  sync();
})();
