// View Transitions (theme switch, project drawer). Browsers without them, and
// visitors who prefer reduced motion, just get the change straight away.
export function canTransition() {
    return typeof document !== "undefined" && !!document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Runs `update` (which must change the DOM synchronously, e.g. with flushSync)
// inside a view transition. `className` is put on <html> while it runs, so CSS
// can style just this kind of transition. Returns the transition, or null.
export function withViewTransition(update, className) {
    if (!canTransition()) {
        update();
        return null;
    }
    const root = document.documentElement;
    if (className) root.classList.add(className);
    const transition = document.startViewTransition(update);
    // Rejects when a newer transition replaces this one (drawer closed while it
    // is still opening). That is fine: only the animation is skipped.
    transition.ready.catch(() => {});
    transition.finished.finally(() => className && root.classList.remove(className));
    return transition;
}
