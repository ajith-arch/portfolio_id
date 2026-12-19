function previewNavigation(active, dispatch) {
  const { $, icon, button, row, modal } = UI;
  function act(a) {
    switch (a) {
      case "home":
        if (active !== "home" || document.querySelector(".modules"))
          return location.assign("home.html");
        window.scrollTo(0, 0);
        return $("main").focus();
      case "path":
        return location.assign("pathway.html");
      case "catalog":
        return location.assign("catalog.html");
      case "assess":
        return location.assign("assessment.html");
      case "awards":
        return location.assign("certifications.html");
      case "library":
        return modal(
          "Resources",
          Data.guides
            .map(([name], i) => row("guide:" + i, name, "", "file-text"))
            .join("") +
            row(
              "details",
              "Adobe Firefly Creative Workflows",
              "Course details",
              "layers",
            ) +
            row("fireResources", "Firefly course resources", "", "book-open"),
        );
      case "fireResources":
        return location.assign("course.html#resources");
      case "apps":
        return modal(
          Data.brand,
          [
            row("courses", "My Learning"),
            row("assess", "AI Readiness Assessment"),
            row("catalog", "Learning Catalog"),
            row("awards", "Certifications"),
            row("library", "Resources"),
            row("help", "Help & support"),
          ].join(""),
        );
      case "manager":
        return modal(
          "Manager View",
          "<p>Program targets and illustrative business outcomes</p>" +
            [...Data.programs, ...Data.impact]
              .map(
                ([, n, t, d]) =>
                  "<p><b>" + n + " · " + t + "</b><br>" + d + "</p>",
              )
              .join(""),
        );
      default:
        return dispatch(a);
    }
  }
  Navigation.init("overview", act);
}
