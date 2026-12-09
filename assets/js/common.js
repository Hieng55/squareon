export function select(selector, scope = document) {
  return scope.querySelector(selector);
}

export function on(target, eventName, handler, options) {
  target?.addEventListener(eventName, handler, options);
}

export function setExpanded(control, expanded) {
  control?.setAttribute("aria-expanded", String(expanded));
}
