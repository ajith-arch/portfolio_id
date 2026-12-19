(() => {
  const { $, icon, button, modal, row, progress } = UI;
  const { roles, types, levels, items } = Catalog;
  const groups = [
    ["role", "Role / Focus Area", roles],
    ["level", "Skill Level", levels],
    ["type", "Content Type", types],
  ];
  const tabs = [
    "All",
    "Courses",
    "Learning Paths",
    "Workshops",
    "Certifications",
  ];
  const query = $("#query"),
    sort = $("#sort"),
    saved = $("#saved"),
    cards = $("#cards");
  let page = 0,
    mode = "grid";
  const size = 6;
  const checkboxes = (key) =>
    Array.from(document.querySelectorAll('input[name="' + key + '"]'));
  const time = (m) =>
    m >= 60
      ? Math.floor(m / 60) + " h" + (m % 60 ? " " + (m % 60) + " min" : "")
      : m + " min";
  const all = items(Store.snapshot());
  $("#groups").innerHTML = groups
    .map(
      ([key, label, values]) =>
        "<details open><summary>" +
        label +
        icon("chevron-down") +
        "</summary>" +
        values
          .map(
            (v, i) =>
              `<label><input type="checkbox" name="${key}" value="${i}"><span>${v} (${all.filter((c) => c[key] === i).length})</span></label>`,
          )
          .join("") +
        "</details>",
    )
    .join("");
  const compact = matchMedia("(max-width:760px)");
  function expandFilters() {
    document
      .querySelectorAll("#groups details")
      .forEach((group) => (group.open = !compact.matches));
  }
  compact.addEventListener("change", expandFilters);
  expandFilters();
  $("#types").innerHTML = tabs
    .map((name, i) =>
      button(
        "type:" + i,
        (i ? icon(["", "square-play", "layers", "users", "award"][i]) : "") +
          name +
          " <span></span>",
      ),
    )
    .join("");
  function card(c, s) {
    const marked = s.bookmarks.includes(c.id);
    const tag = c.badge
      ? '<span class="tag ' +
        c.badge +
        '">' +
        icon(["star", "thumbs-up", "flame"][c.art]) +
        c.badge +
        "</span>"
      : "";
    const title =
      c.name +
      (c.type === 1 ? " (Pathway)" : c.type === 3 ? " · Certification" : "");
    const meta =
      (c.minutes
        ? icon("clock-3") + time(c.minutes)
        : icon("award") + "Certification") +
      "<span>" +
      icon(["chart-no-axes-column", "layers", "users", "award"][c.type]) +
      (c.members ? c.members.length + " modules" : levels[c.level]) +
      "</span>";
    const status =
      c.type < 2
        ? progress(c.percent, c.name)
        : '<span class="state">' +
          (c.type === 2
            ? c.registered
              ? "Registered"
              : "Workshop · Register"
            : c.earned
              ? "Earned"
              : "View requirements") +
          "</span>";
    return `<article class="card item">
 <div class="art a${c.art} ${c.art < 6 ? "sheet" : c.art === 6 ? "strip" : ""}" style="--x:${(c.art % 2) * 100}%;--y:${c.art === 6 ? 50 : Math.floor(c.art / 2) * 50}%">${tag}${c.art === 7 ? icon("award") : ""}</div>
 <div class="info"><h2>${button("open:" + c.id, title)}</h2><p>${c.summary}</p><div class="meta">${meta}</div>${status}</div>
 ${button("mark:" + c.id, icon(marked ? "check" : "bookmark"), "mark", 'aria-label="Bookmark ' + title + '" aria-pressed="' + marked + '"')}</article>`;
  }
  function render() {
    const s = Store.snapshot();
    $(".notice sup").hidden = s.read;
    $(".notice").setAttribute(
      "aria-label",
      s.read
        ? "Notifications"
        : "Notifications, " + Data.events.length + " unread",
    );
    $("#savedCount").textContent = "(" + s.bookmarks.length + ")";
    const filters = Object.fromEntries(
      groups.map(([key]) => [
        key,
        checkboxes(key)
          .filter((b) => b.checked)
          .map((b) => +b.value),
      ]),
    );
    const match = (c, k) => !filters[k].length || filters[k].includes(c[k]);
    const q = query.value.toLowerCase().trim();
    const base = items(s).filter(
      (c) =>
        (!saved.checked || s.bookmarks.includes(c.id)) &&
        match(c, "role") &&
        match(c, "level") &&
        [c.name, c.summary, roles[c.role], types[c.type]]
          .join(" ")
          .toLowerCase()
          .includes(q),
    );
    Array.from($("#types").children).forEach((el, i) => {
      el.querySelector("span").textContent =
        "(" +
        (i ? base.filter((c) => c.type === i - 1).length : base.length) +
        ")";
      el.setAttribute(
        "aria-pressed",
        i ? filters.type.includes(i - 1) : !filters.type.length,
      );
    });
    const result = base.filter((c) => match(c, "type"));
    if (sort.value === "name")
      result.sort((a, b) => a.name.localeCompare(b.name));
    if (["short", "long"].includes(sort.value))
      result.sort(
        (a, b) =>
          !a.minutes - !b.minutes ||
          (a.minutes - b.minutes) * (sort.value === "short" ? 1 : -1),
      );
    const pages = Math.ceil(result.length / size);
    page = Math.min(page, Math.max(0, pages - 1));
    $("#count").textContent =
      result.length +
      " results" +
      (pages ? " · Page " + (page + 1) + " of " + pages : "");
    cards.classList.toggle("list", mode === "list");
    cards.innerHTML =
      result
        .slice(page * size, page * size + size)
        .map((c) => card(c, s))
        .join("") ||
      '<div class="empty"><h2>No matches</h2><p>Try another search or remove a filter.</p>' +
        button("clear", "Clear All", "primary") +
        "</div>";
    $("#pages").innerHTML =
      pages <= 1
        ? ""
        : Array.from({ length: pages }, (_, i) =>
            button(
              "page:" + i,
              i + 1,
              "",
              'aria-label="Page ' +
                (i + 1) +
                '" ' +
                (page === i ? 'aria-current="page"' : ""),
            ),
          ).join("");
  }
  function show(item) {
    if (!item) return;
    if (item.action) return Academy.act(item.action);
    if (item.id === "p0") return location.assign("pathway.html");
    if (item.id === "w0") return Academy.act("event:1");
    if (item.type === 3)
      return location.assign(
        "certifications.html?credential=" + item.id.slice(1) + "#credentials",
      );
    let body = "<p>" + item.summary + "</p>";
    if (item.type === 0)
      body +=
        "<p><b>Practice activity</b></p><p>" +
        item.task +
        "</p>" +
        (item.percent
          ? "Completed"
          : button("finish:" + item.id, "Mark activity complete", "primary"));
    if (item.members)
      body += item.members
        .map((c) =>
          row(
            "open:" + c.id,
            c.name,
            time(c.minutes) + " · " + c.percent + "% complete",
          ),
        )
        .join("");
    if (item.type === 2)
      body +=
        "<p>" +
        time(item.minutes) +
        " · Simulated registration</p>" +
        button(
          "reserve:" + item.id,
          item.registered ? "Cancel registration" : "Register",
          "primary",
        );
    if (item.type === 3) body += "<b>Credential earned</b>";
    modal(item.name, body);
  }
  function focusResults() {
    const el = cards.querySelector("h2 button,button");
    el?.focus({ preventScroll: true });
    $(".toolbar").scrollIntoView({ block: "start" });
  }
  function act(action) {
    const [kind, id] = action.split(":");
    switch (kind) {
      case "find":
        query.focus();
        query.scrollIntoView({ block: "center" });
        return;
      case "clear":
        document
          .querySelectorAll(".filters input")
          .forEach((b) => (b.checked = false));
        query.value = "";
        sort.value = "rank";
        page = 0;
        render();
        query.focus();
        return;
      case "grid":
      case "list":
        mode = kind;
        document
          .querySelectorAll(".views button")
          .forEach((el) =>
            el.setAttribute("aria-pressed", el.dataset.action === kind),
          );
        render();
        return;
      case "type":
        checkboxes("type").forEach((b, i) => (b.checked = i === +id - 1));
        page = 0;
        render();
        return;
      case "page":
        page = +id;
        render();
        focusResults();
        return;
      case "mark":
        Store.toggle("bookmarks", id);
        ($('[data-action="mark:' + id + '"]') || saved).focus();
        return;
      case "finish":
      case "reserve":
        Store.toggle(kind === "finish" ? "extras" : "reservations", id);
        return show(items(Store.snapshot()).find((c) => c.id === id));
      case "open":
        return show(items(Store.snapshot()).find((c) => c.id === id));
      default:
        return Academy.act(action);
    }
  }
  $(".filters").oninput = sort.onchange = () => {
    page = 0;
    render();
  };
  query.onkeydown = (e) => {
    if (e.key === "Enter") focusResults();
  };
  Navigation.init("catalog", act);
  window.addEventListener("academy-change", render);
  window.addEventListener("pageshow", render);
  render();
  const target = new URLSearchParams(location.search).get("item");
  if (target) show(all.find((c) => c.id === target));
})();
