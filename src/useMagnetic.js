import { useEffect } from "react";

// Magnetic buttons: elements marked data-magnetic lean towards the cursor when
// it comes near (data-magnetic="strong" leans further). Mouse only, never with
// reduced motion. Uses the CSS `translate` property, so it doesn't fight the
// elements' own transforms; index.css adds the easing.
export default function useMagnetic() {
    useEffect(() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduce || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
        const items = [...document.querySelectorAll("[data-magnetic]")];
        if (!items.length) return;
        let pointer = null;
        let raf = 0;

        const release = el => {
            if (!el.dataset.pulled) return;
            el.style.translate = "";
            delete el.dataset.pulled;
        };
        const apply = () => {
            raf = 0;
            if (!pointer) return items.forEach(release);
            for (const el of items) {
                const r = el.getBoundingClientRect();
                if (r.bottom < 0 || r.top > window.innerHeight || !r.width) {
                    release(el);
                    continue;
                }
                const dx = pointer.x - (r.left + r.width / 2);
                const dy = pointer.y - (r.top + r.height / 2);
                const reach = Math.max(r.width, r.height) / 2 + 48;
                const d = Math.hypot(dx, dy);
                if (d >= reach) {
                    release(el);
                    continue;
                }
                const pull = (1 - d / reach) * (el.dataset.magnetic === "strong" ? 0.42 : 0.3);
                el.style.translate = `${(dx * pull).toFixed(1)}px ${(dy * pull).toFixed(1)}px`;
                el.dataset.pulled = "1";
            }
        };
        const schedule = () => {
            if (!raf) raf = requestAnimationFrame(apply);
        };
        const onMove = e => {
            if (e.pointerType !== "mouse") return;
            pointer = { x: e.clientX, y: e.clientY };
            schedule();
        };
        const onOut = e => {
            if (e.relatedTarget) return;
            pointer = null;
            schedule();
        };

        document.addEventListener("pointermove", onMove, { passive: true });
        document.addEventListener("pointerout", onOut, { passive: true });
        // Scrolling moves the buttons under a still cursor.
        window.addEventListener("scroll", schedule, { passive: true });
        return () => {
            document.removeEventListener("pointermove", onMove);
            document.removeEventListener("pointerout", onOut);
            window.removeEventListener("scroll", schedule);
            cancelAnimationFrame(raf);
            items.forEach(release);
        };
    }, []);
}
