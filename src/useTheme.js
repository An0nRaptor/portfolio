import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { withViewTransition } from "./viewTransition.js";

// The theme class is applied by an inline script in index.html before first
// paint. State starts neutral so the pre-rendered HTML matches on hydration,
// then syncs with the real class.
export default function useTheme() {
    const [dark, setDark] = useState(false);
    useEffect(() => {
        setDark(document.documentElement.classList.contains("dark"));
    }, []);
    // The new theme spreads out in a circle from the button that was pressed
    // (from the middle of the screen when it comes from the command palette).
    const toggle = e => {
        const root = document.documentElement;
        const next = !root.classList.contains("dark");
        const apply = () => {
            root.classList.toggle("dark", next);
            // Keep the mobile browser bar in step with the chosen theme (index.html sets it on load).
            document.querySelectorAll('meta[name="theme-color"]').forEach(m => (m.content = next ? "#0b1416" : "#ffffff"));
            flushSync(() => setDark(next));
        };
        const r = e?.currentTarget?.getBoundingClientRect?.();
        const x = r ? r.left + r.width / 2 : window.innerWidth / 2;
        const y = r ? r.top + r.height / 2 : window.innerHeight / 2;
        root.style.setProperty("--vt-x", `${x}px`);
        root.style.setProperty("--vt-y", `${y}px`);
        root.style.setProperty("--vt-r", `${Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))}px`);
        withViewTransition(apply, "theme-vt");
        try {
            localStorage.setItem("theme", next ? "dark" : "light");
        } catch {
            /* private mode: theme just won't persist */
        }
    };
    return [dark, toggle];
}
