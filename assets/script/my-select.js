(function () {
  const selects = document.querySelectorAll("[data-my-select]");

  function closeAll(except = null) {
    selects.forEach((select) => {
      if (select === except) return;

      const menu = select.querySelector(".my-select__menu");
      const trigger = select.querySelector(".my-select__trigger");

      if (!menu || !trigger) return;

      select.classList.remove("is-open");
      menu.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
    });
  }

  function init(select) {
    if (select.dataset.selectReady) return;

    const trigger = select.querySelector(".my-select__trigger");
    const menu = select.querySelector(".my-select__menu");
    const optionsBox = select.querySelector(".my-select__options");
    const options = Array.from(select.querySelectorAll(".my-select__option"));
    const value = select.querySelector(".my-select__value");
    const hidden = select.querySelector('input[type="hidden"]');

    if (!trigger || !menu || !optionsBox || !options.length || !value) return;

    select.dataset.selectReady = "true";

    let opened = false;
    let activeIndex = Math.max(
      0,
      options.findIndex((option) => option.classList.contains("is-selected")),
    );

    function close(returnFocus = false) {
      if (!opened) return;

      opened = false;
      select.classList.remove("is-open");
      menu.hidden = true;
      trigger.setAttribute("aria-expanded", "false");

      if (returnFocus) trigger.focus();
    }

    function open(focusOption = false) {
      if (opened) return;

      closeAll(select);

      opened = true;
      select.classList.add("is-open");
      menu.hidden = false;
      trigger.setAttribute("aria-expanded", "true");

      if (focusOption) options[activeIndex].focus();
    }

    function focusOption(index) {
      activeIndex = (index + options.length) % options.length;
      options[activeIndex].focus();
    }

    function choose(option) {
      options.forEach((item) => {
        const selected = item === option;

        item.classList.toggle("is-selected", selected);
        item.setAttribute("aria-selected", String(selected));
      });

      activeIndex = options.indexOf(option);
      value.textContent = option.textContent.trim();

      if (hidden) {
        hidden.value = option.dataset.value || "";
        hidden.dispatchEvent(new Event("change", { bubbles: true }));
      }

      close(true);
    }

    trigger.addEventListener("click", () => {
      opened ? close(false) : open(false);
    });

    trigger.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        open(true);
      }
    });

    options.forEach((option, index) => {
      option.addEventListener("click", () => choose(option));
      option.addEventListener("focus", () => {
        activeIndex = index;
      });
    });

    optionsBox.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        focusOption(activeIndex + 1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        focusOption(activeIndex - 1);
      } else if (event.key === "Home") {
        event.preventDefault();
        focusOption(0);
      } else if (event.key === "End") {
        event.preventDefault();
        focusOption(options.length - 1);
      } else if (event.key === "Enter" || event.key === " ") {
        if (options.includes(document.activeElement)) {
          event.preventDefault();
          choose(document.activeElement);
        }
      } else if (event.key === "Escape") {
        event.preventDefault();
        close(true);
      } else if (event.key === "Tab") {
        close(false);
      }
    });

    document.addEventListener("click", (event) => {
      if (!select.contains(event.target)) {
        close(false);
      }
    });
  }

  function initAll() {
    document.querySelectorAll("[data-my-select]").forEach(init);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }

  window.CustomSelect = { init, initAll };
})();
