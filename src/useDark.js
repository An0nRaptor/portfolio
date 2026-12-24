import { useSyncExternalStore } from "react";

// Follows the theme class on <html> (set by index.html and the navbar toggle).
// The pre-rendered page doesn't know the visitor's theme, so it starts light.
const subscribe = notify => {
    const observer = new MutationObserver(notify);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
};
const isDark = () => document.documentElement.classList.contains("dark");

export default function useDark() {
    return useSyncExternalStore(subscribe, isDark, () => false);
}
