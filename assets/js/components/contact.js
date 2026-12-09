import { select } from "../common.js";

const TIME_ZONE = "America/New_York";
const SCHEDULE = {
  0: [600, 1020],
  1: null,
  2: [600, 1140],
  3: [600, 1140],
  4: [600, 1140],
  5: [600, 1140],
  6: [600, 1080],
};
const DAYS = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

export function initContact(root = document) {
  const section = select(".contact", root);
  if (!section) return;

  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  const day = DAYS[values.weekday];
  const minutes = Number(values.hour) * 60 + Number(values.minute);
  const todayHours = SCHEDULE[day];
  const isOpen = Boolean(
    todayHours && minutes >= todayHours[0] && minutes < todayHours[1],
  );
  const status = select("[data-contact-status]", section);

  select(`[data-contact-day="${day}"]`, section)?.classList.add("is-today");
  if (status) {
    status.textContent = isOpen ? "Open now" : "Closed now";
    status.classList.toggle("is-open", isOpen);
  }
}
