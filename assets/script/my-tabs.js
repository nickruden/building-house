(function () {
    var ACTIVE = "is-active";

    function own(root, selector) {
        return Array.prototype.filter.call(root.querySelectorAll(selector), function (el) {
            return el.closest("[data-tabs]") === root;
        });
    }

    function activate(root, id, focus) {
        var tabs = own(root, "[data-tab]");
        var panels = own(root, "[data-tab-panel]");
        var tab = tabs.filter(function (t) { return t.dataset.tab === id; })[0];
        var panel = panels.filter(function (p) { return p.dataset.tabPanel === id; })[0];
        if (!tab || !panel) return;

        tabs.forEach(function (t) {
            var on = t === tab;
            t.classList.toggle(ACTIVE, on);
            t.setAttribute("aria-selected", String(on));
            t.tabIndex = on ? 0 : -1;
        });
        panels.forEach(function (p) {
            var on = p === panel;
            p.classList.toggle(ACTIVE, on);
            p.hidden = !on;
        });

        root.dataset.tabsActive = id;
        if (focus) tab.focus();
        root.dispatchEvent(new CustomEvent("tabs:change", {
            bubbles: true,
            detail: { id: id, tab: tab, panel: panel }
        }));
    }

    function init(root) {
        if (root.dataset.tabsReady) return;
        var tabs = own(root, "[data-tab]");
        var panels = own(root, "[data-tab-panel]");
        if (!tabs.length || !panels.length) return;
        root.dataset.tabsReady = "true";

        // ARIA
        var list = tabs[0].parentElement;
        if (list && !list.getAttribute("role")) list.setAttribute("role", "tablist");
        tabs.forEach(function (t) {
            t.setAttribute("role", "tab");
            if (t.tagName === "BUTTON" && !t.getAttribute("type")) t.setAttribute("type", "button");
        });
        panels.forEach(function (p) { p.setAttribute("role", "tabpanel"); });

        root.addEventListener("click", function (e) {
            var tab = e.target.closest("[data-tab]");
            if (!tab || tab.closest("[data-tabs]") !== root) return;
            activate(root, tab.dataset.tab);
        });

        root.addEventListener("keydown", function (e) {
            var tab = e.target.closest("[data-tab]");
            if (!tab || tab.closest("[data-tabs]") !== root) return;
            var i = tabs.indexOf(tab), n = i;
            if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (i + 1) % tabs.length;
            else if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (i - 1 + tabs.length) % tabs.length;
            else if (e.key === "Home") n = 0;
            else if (e.key === "End") n = tabs.length - 1;
            else return;
            e.preventDefault();
            activate(root, tabs[n].dataset.tab, true);
        });

        var start = root.dataset.tabsActive ||
            (tabs.filter(function (t) { return t.classList.contains(ACTIVE); })[0] || tabs[0]).dataset.tab;
        activate(root, start);
    }

    function initAll() {
        document.querySelectorAll("[data-tabs]").forEach(init);
    }

    window.MyTabs = { init: init, activate: activate };

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initAll);
    else initAll();
})();
