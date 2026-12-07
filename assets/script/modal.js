(function () {
  const modals = document.querySelectorAll(".modal");
  if (!modals.length) return;

  let lastFocused = null;

  const openModal = (modal) => {
    document
      .querySelectorAll(".modal.open")
      .forEach((m) => m !== modal && closeModal(m, false));

    lastFocused = document.activeElement;
    modal.classList.remove("sent");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    const firstField = modal.querySelector("input, textarea, select");
    setTimeout(() => firstField && firstField.focus(), 300);
  };

  const closeModal = (modal, restoreFocus = true) => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    if (!document.querySelector(".modal.open")) {
      document.body.classList.remove("modal-open");
    }
    if (restoreFocus && lastFocused) lastFocused.focus();
  };

  document.addEventListener("click", (e) => {
    // открытие: ищем окно, id которого совпадает с data-modal-open
    const trigger = e.target.closest("[data-modal-open]");
    if (trigger) {
      const target = document.getElementById(trigger.dataset.modalOpen);
      if (target && target.classList.contains("modal")) {
        e.preventDefault();
        openModal(target);
      }
      return;
    }

    if (e.target.closest("[data-modal-close]")) {
      const modal = e.target.closest(".modal");
      if (modal) closeModal(modal);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const opened = document.querySelector(".modal.open");
    if (opened) closeModal(opened);
  });

  const initForm = (modal) => {
    const form = modal.querySelector(".modal-form");
    if (!form) return;

    const nameInput = form.querySelector('[name="name"]');
    const phoneInput = form.querySelector('[name="phone"]');
    const agree = form.querySelector('[name="agree"]');
    const agreeLabel = form.querySelector(".callback-form__agreement");
    const agreeError = form.querySelector(".modal-form__agree-error");

    const setError = (input, hasError) => {
      const wrap = input && input.closest(".my-input");
      if (wrap) wrap.classList.toggle("error", hasError);
    };

    if (phoneInput && window.IMask) {
      IMask(phoneInput, {
        mask: "+{7} (000) 000 00 00",
        prepare: (appended, masked) =>
          appended === "8" && masked.value === "" ? "7" : appended,
      });
    }

    [nameInput, phoneInput].forEach((input) => {
      if (input) input.addEventListener("input", () => setError(input, false));
    });

    if (agree) {
      agree.addEventListener("change", () => {
        agreeLabel.classList.remove("error");
        agreeError.classList.remove("show");
      });
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const nameOk = !nameInput || nameInput.value.trim().length >= 2;
      const phoneOk =
        !phoneInput || phoneInput.value.replace(/\D/g, "").length === 11;
      const agreeOk = !agree || agree.checked;

      setError(nameInput, !nameOk);
      setError(phoneInput, !phoneOk);
      if (agreeLabel) agreeLabel.classList.toggle("error", !agreeOk);
      if (agreeError) agreeError.classList.toggle("show", !agreeOk);

      if (!nameOk || !phoneOk || !agreeOk) return;

      // TODO: отправка заявки на сервер, например:
      // fetch('/api/callback', { method: 'POST', body: new FormData(form) })
      modal.classList.add("sent");
      form.reset();
    });
  };

  modals.forEach(initForm);
})();

document.querySelectorAll('[type="tel"]').forEach(function (input) {
  new IMask(input, {
    mask: "+{7} (000) 000 00 00",
    prepare: function (appended, masked) {
      if (appended === "8" && masked.value === "") {
        return "7";
      }
      return appended;
    },
  });
});
