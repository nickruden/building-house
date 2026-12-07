document.querySelectorAll("[data-accordion]").forEach(function (acc) {
  var single = acc.hasAttribute("data-accordion-single");

  function setOpen(item, open) {
    item.dataset.open = String(open);
    item
      .querySelector(".my-accordion__head")
      .setAttribute("aria-expanded", String(open));
  }

  acc.addEventListener("click", function (e) {
    var head = e.target.closest(".my-accordion__head");
    if (!head || !acc.contains(head)) return;
    var item = head.closest(".my-accordion__item");
    var willOpen = item.dataset.open !== "true";
    if (single && willOpen) {
      acc
        .querySelectorAll('.my-accordion__item[data-open="true"]')
        .forEach(function (i) {
          setOpen(i, false);
        });
    }
    setOpen(item, willOpen);
  });
});
