const UI = (() => {
  const shell = () => {
    document.body.insertAdjacentHTML(
      "afterbegin",
      `<header>
<button id="menu" aria-label="Navigation" aria-controls="side" aria-expanded="false" data-icon="menu"></button>
<div class="brand"><svg width="34" height="30" viewBox="0 0 34 30" aria-hidden="true" fill="currentColor"><path d="M0 0h12.8L0 30zM21.2 0H34v30zM17 11l8 19h-5.3l-2.4-6H11z"/></svg>Adobe</div>
<strong class="academy">${Data.brand}</strong>
<form role="search"><span data-icon="search"></span><input type="search" aria-label="Search courses, skills or resources" placeholder="Search for courses, skills or resources…" autocomplete="off"><div id="results" hidden></div></form>
<button class="notice" data-action="alerts" aria-label="Notifications, ${Data.events.length} unread" data-icon="bell"><sup>${Data.events.length}</sup></button>
<button data-action="profile" aria-label="${Data.employee.name} profile" class="profile"><b>${Data.employee.initials}</b><span data-icon="chevron-down"></span></button>
</header>
<aside id="side"><nav aria-label="Academy"></nav><button data-action="help" data-icon="circle-help">Help &amp; support</button></aside>
<div role="status" id="storage-status"></div>
<dialog aria-labelledby="title"><div class="heading"><h2 id="title"></h2><button data-icon="x" aria-label="Close" data-action="close"></button></div><div id="body"></div></dialog>
`,
    );
  };
  const $ = (s) => document.querySelector(s);
  const icon = (name) =>
    `<i aria-hidden="true" style="--icon:url('../assets/icons/${name}.svg')"></i>`;
  const button = (action, text, style = "", extra = "") =>
    `<button class="${style}" data-action="${action}" ${extra}>${text}</button>`;
  const card = (action, text, style = "") =>
    button(action, text, "card " + style);
  const row = (action, name, sub = "", symbol = "") =>
    button(
      action,
      (symbol ? `<em class="tile">${icon(symbol)}</em>` : "") +
        `<span><b>${name}</b>${sub ? `<small>${sub}</small>` : ""}</span>` +
        icon("chevron-right"),
      "row",
    );
  const progress = (value, label) =>
    `<span class="bar"><progress value="${value}" max="100" aria-label="${label}"></progress>${value}%</span>`;
  function modal(title, content) {
    const d = $("dialog");
    $("#title").textContent = title;
    $("#body").innerHTML = content;
    if (!d.open) {
      const trigger = document.activeElement;
      d.onclose = () => {
        if (
          !trigger.isConnected ||
          (trigger.closest("aside") && !trigger.offsetWidth)
        ) {
          const replacement = Array.from(
            document.querySelectorAll("main button"),
          ).find((b) => b.dataset.action === trigger.dataset.action);
          (replacement || document.querySelector("main")).focus();
        }
      };
      d.showModal();
    }
    d.scrollTop = 0;
    $("dialog button").focus();
  }
  function init() {
    shell();
    document
      .querySelectorAll("[data-icon]")
      .forEach((el) =>
        el.insertAdjacentHTML("afterbegin", icon(el.dataset.icon)),
      );
    document
      .querySelectorAll(".link")
      .forEach((el) => el.insertAdjacentHTML("beforeend", icon("arrow-right")));
  }
  return { $, icon, button, card, row, progress, modal, init };
})();
