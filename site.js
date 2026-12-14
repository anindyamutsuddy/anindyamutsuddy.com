/* Tabs on the home page. The content is in the HTML; this only switches panels. */
(function () {
  "use strict";

  var tablist = document.querySelector(".tabs");
  if (!tablist) return;

  var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));
  var panels = tabs.map(function (tab) {
    return document.getElementById(tab.getAttribute("aria-controls"));
  }).filter(Boolean);

  if (!tabs.length || !panels.length) return;

  function panelFor(id) {
    for (var i = 0; i < panels.length; i++) {
      if (panels[i].id === id) return panels[i];
    }
    return null;
  }

  // Fragments from the previous one-page layout still resolve to the right tab.
  var aliases = {
    work: "writings",
    writing: "writings",
    portfolio: "writings",
    publications: "research",
    projects: "research",
    education: "credentials",
    skills: "credentials",
    languages: "credentials",
    certifications: "credentials",
    lab: "lab-notes",
    logs: "lab-notes"
  };

  function resolvePanel(id) {
    if (panelFor(id)) return id;
    return aliases[id] && panelFor(aliases[id]) ? aliases[id] : null;
  }

  function activate(id, options) {
    options = options || {};
    if (!panelFor(id)) return;

    tabs.forEach(function (tab) {
      var on = tab.getAttribute("aria-controls") === id;
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.tabIndex = on ? 0 : -1;
      if (on && options.focus) tab.focus();
    });

    panels.forEach(function (panel) {
      if (panel.id === id) panel.removeAttribute("hidden");
      else panel.setAttribute("hidden", "");
    });

    if (options.hash !== false) {
      history.replaceState(null, "", "#" + id);
    }
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      activate(tab.getAttribute("aria-controls"));
    });

    tab.addEventListener("keydown", function (event) {
      var next = null;
      if (event.key === "ArrowRight") next = tabs[(index + 1) % tabs.length];
      if (event.key === "ArrowLeft") next = tabs[(index - 1 + tabs.length) % tabs.length];
      if (event.key === "Home") next = tabs[0];
      if (event.key === "End") next = tabs[tabs.length - 1];
      if (!next) return;
      event.preventDefault();
      activate(next.getAttribute("aria-controls"), { focus: true });
    });
  });

  var wanted = (window.location.hash || "").slice(1);
  var resolved = wanted ? resolvePanel(wanted) : null;
  if (resolved) {
    activate(resolved, { hash: false });
    if (wanted !== resolved) history.replaceState(null, "", "#" + resolved);
    window.scrollTo(0, 0);
  } else {
    activate(tabs[0].getAttribute("aria-controls"), { hash: false });
  }

  window.addEventListener("hashchange", function () {
    var id = (window.location.hash || "").slice(1);
    var resolved = id ? resolvePanel(id) : null;
    if (resolved) activate(resolved, { hash: false });
  });
})();
