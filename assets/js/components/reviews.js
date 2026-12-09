import { select } from "../common.js";

export function initReviews(root = document) {
  const section = select(".reviews", root);
  if (!section) return;

  const viewport = select("[data-review-viewport]", section);
  const previous = select("[data-review-prev]", section);
  const next = select("[data-review-next]", section);

  const move = (direction) => {
    viewport.scrollBy({
      left: viewport.clientWidth * 0.82 * direction,
      behavior: "smooth",
    });
  };

  previous?.addEventListener("click", () => move(-1));
  next?.addEventListener("click", () => move(1));
}
