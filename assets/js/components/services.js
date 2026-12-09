import { select } from "../common.js";

export function initServices(root = document) {
  const section = select(".services", root);
  if (!section) return;

  const search = select("[data-service-search]", section);
  const grid = select("[data-services-grid]", section);
  const buttons = [...section.querySelectorAll("[data-service-filter]")];
  const cards = [...section.querySelectorAll("[data-service-category]")];
  const empty = select("[data-services-empty]", section);
  let activeCategory = "all";

  const applyFilters = () => {
    const query = search?.value.trim().toLowerCase() ?? "";
    let visibleCount = 0;

    cards.forEach((card) => {
      const matchesCategory =
        activeCategory === "all" || card.dataset.serviceCategory === activeCategory;
      const matchesSearch = !query || card.textContent.toLowerCase().includes(query);
      const visible = matchesCategory && matchesSearch;

      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    grid.classList.toggle("is-single", visibleCount === 1);
    empty.hidden = visibleCount > 0;
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.serviceFilter;
      buttons.forEach((item) => item.classList.toggle("is-active", item === button));
      applyFilters();
    });
  });

  search?.addEventListener("input", applyFilters);
}
