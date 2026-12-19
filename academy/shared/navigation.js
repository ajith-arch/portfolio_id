const Navigation = (() => {
  const { $, button, icon, modal } = UI;
  function menu(open) {
    $("#side").classList.toggle("open", open);
    $("#menu").setAttribute("aria-expanded", String(open));
  }
  function init(current, dispatch, child = false) {
    $("#menu").onclick = () => {
      menu(!$("#side").classList.contains("open"));
      if ($("#side").classList.contains("open")) $("nav button").focus();
    };
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && $("#side").classList.contains("open")) {
        menu(false);
        $("#menu").focus();
      }
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest("#menu")) menu(false);
      const action = e.target.closest("[data-action]")?.dataset.action;
      if (!action) return;
      if (action === "close") return $("dialog").close();
      dispatch(action);
    });
  }
  return { init };
})();
