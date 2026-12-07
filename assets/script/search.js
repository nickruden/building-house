
(function () {
    function initSearch(search) {
        if (search.dataset.searchReady) return;

        const button = search.querySelector(".my-search__button");
        const field = search.querySelector(".my-search__field");
        const hidden = search.querySelector('input[type="hidden"]');

        if (!button || !field) return;

        search.dataset.searchReady = "true";

        function syncValue() {
            if (hidden) {
                hidden.value = field.value;

                hidden.dispatchEvent(
                    new Event("change", {
                        bubbles: true,
                    }),
                );
            }
        }

        function open() {
            search.classList.add("is-expanded");
        }

        button.addEventListener("click", () => {
            if (!search.classList.contains("is-expanded")) {
                open();
                field.focus();
            }
        });

        field.addEventListener("click", open);
        field.addEventListener("input", syncValue);
        search.addEventListener("focusout", () => {
    requestAnimationFrame(() => {
        if (
            !search.contains(document.activeElement) &&
            !field.value.trim()
        ) {
            search.classList.remove("is-expanded");
        }
    });
});

        field.addEventListener("keydown", (event) => {
            if (event.key === "Enter") {
                event.preventDefault();
            }
        });
    }

    function initAll() {
        document.querySelectorAll(".my-search").forEach(initSearch);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initAll);
    } else {
        initAll();
    }

    window.MySearch = {
        init: initSearch,
        initAll,
    };
})();
