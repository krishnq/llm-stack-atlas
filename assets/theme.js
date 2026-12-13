// LLM Stack Atlas — Book Reading Theme Switcher (Paper / Sepia / Night)
(function () {
  const KEY = "llm_stack_atlas_theme";
  const saved = (function () {
    try { return localStorage.getItem(KEY) || "paper"; } catch (_) { return "paper"; }
  })();

  document.documentElement.setAttribute("data-theme", saved);

  document.addEventListener("DOMContentLoaded", function () {
    const buttons = document.querySelectorAll("[data-set-theme]");
    function sync(theme) {
      document.documentElement.setAttribute("data-theme", theme);
      buttons.forEach(function (b) {
        b.classList.toggle("active", b.dataset.setTheme === theme);
      });
      try { localStorage.setItem(KEY, theme); } catch (_) {}
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        sync(btn.dataset.setTheme);
      });
    });

    sync(saved);
  });
})();
