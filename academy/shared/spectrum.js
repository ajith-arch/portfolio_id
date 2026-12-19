// Common navigation for the original pathway and the Firefly course.
(() => {
  const { $, icon, modal, row } = UI;
  const page =
    location.pathname.split("/").pop().replace(".html", "") || "index";
  document.body.dataset.screen = page;
  const menu = [
    ["home", "Home", "house"],
    ["index", "My Learning", "book-open"],
    ["pathway", "Learning Paths", "route"],
    ["catalog", "Catalog", "grid-2x2"],
    ["assessment", "Assessments", "square-check-big"],
    ["certifications", "Certifications", "award"],
    ["resources", "Resources", "folder"],
    ["community", "Community", "users"],
    ["manager", "Manager View", "chart-no-axes-column"],
  ];
  const current =
 
    {
      firefly: "index",
      lesson: "index",
      scenario: "index",
      generate: "index",
      project: "index",
      guide: "resources",
      course: "catalog",
      readiness: "assessment",
    }[page] || page;
  const destinations = {
    resources: () =>
      modal(
        "Resources",
        row("workflowGuide","AI Creative Workflow","Quick reference guide","book-open") +
        Data.guides
          .map(([name], j) => row("guide:" + j, name, "", "file-text"))
          .join("") +
          row(
            "details",
            "Adobe Firefly Creative Workflows",
            "Course details",
            "layers",
          ),
      ),
    manager: () =>
      modal(
        "Manager View",
        "<p>Program targets and illustrative business outcomes</p>" +
          [...Data.programs, ...Data.impact]
            .map(
              ([, n, t, d]) =>
                "<p><b>" + n + " · " + t + "</b><br>" + d + "</p>",
            )
            .join(""),
      ),
    community: () =>
      modal(
        "Community",
        "<p>Community discussions are planned for a future release.</p>",
      ),
    apps: () =>
      modal(
        "Academy shortcuts",
        menu
          .slice(0, 6)
          .map(
            ([k, t, s]) =>
              '<button class="row" data-dest="' +
              k +
              '">' +
              icon(s) +
              t +
              "</button>",
          )
          .join("") +
          '<button class="row" data-dest="firefly">' +
          icon("play") +
          "Adobe Firefly Creative Workflows</button>",
      ),
  };
  $("nav").innerHTML = menu
    .map(
      ([k, t, s]) =>
        '<button data-dest="' +
        k +
        '" ' +
        (current === k ? 'aria-current="page"' : "") +
        ">" +
        icon(s) +
        t +
        (k === "community" ? "<small>Planned</small>" : "") +
        "</button>",
    )
    .join("");

  $(".brand").innerHTML = $(".brand svg").outerHTML + "Adobe";
  $(".academy").textContent = Data.brand;
  $(".profile").innerHTML =
    '<span class="portrait">' +
    Data.employee.initials +
    '</span><span class="employee">' +
    Data.employee.name +
    "</span>" +
    icon("chevron-down");
  $("header input").placeholder = "Search courses, skills, or resources";

  $(".profile").insertAdjacentHTML(
    "beforebegin",
    '<button class="apps" data-dest="apps" aria-label="Academy shortcuts">' +
      icon("grip") +
      "</button>",
  );
  document.addEventListener("click", (e) => {
    const k = e.target.closest("[data-dest]")?.dataset.dest;
    if (!k) return;
    if (destinations[k]) return destinations[k]();
    if (k === page) {
      $("dialog").close();
      window.scrollTo(0, 0);
      $("main").focus();
    } else location.assign(k + ".html");
  });
})();
