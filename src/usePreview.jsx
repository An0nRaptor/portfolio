import { useCallback, useRef, useState } from "react";
import useDark from "./useDark.js";

// Hover previews only where they make sense: a mouse, motion allowed and no
// data-saver. Touch screens keep the still image.
function canPreview() {
    if (typeof window === "undefined") return false;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    return !navigator.connection?.saveData;
}

// A short silent clip (/video/<name>.webm|mp4) that plays over the screenshot
// while the card is hovered. The clip starts downloading when the card comes
// close to the screen, so a hover plays it straight away; it fades in only
// once it is actually playing, so a slow network just shows the still image.
// `hasDark` clips also come as /video/<name>-dark.* for the dark theme.
// Returns props for the card (a ref and pointer handlers) and the <video>.
export default function usePreview(name, hasDark = false) {
    const dark = useDark();
    const file = hasDark && dark ? `${name}-dark` : name;
    const video = useRef(null);
    const observer = useRef(null);
    const hovering = useRef(false);
    const [armed, setArmed] = useState(false);
    const [playing, setPlaying] = useState(false);

    const ref = useCallback(
        el => {
            observer.current?.disconnect();
            if (!el || !name || !canPreview() || typeof IntersectionObserver === "undefined") return;
            observer.current = new IntersectionObserver(
                entries => {
                    if (!entries.some(e => e.isIntersecting)) return;
                    setArmed(true);
                    observer.current.disconnect();
                },
                { rootMargin: "400px 0px" }
            );
            observer.current.observe(el);
        },
        [name]
    );

    const onPointerEnter = useCallback(
        e => {
            if (!name || e.pointerType !== "mouse" || !canPreview()) return;
            hovering.current = true;
            setArmed(true);
            video.current?.play().catch(() => {});
        },
        [name]
    );
    const onPointerLeave = useCallback(() => {
        hovering.current = false;
        setPlaying(false);
        const v = video.current;
        if (v) {
            v.pause();
            v.currentTime = 0;
        }
    }, []);

    const clip = armed ? (
        <video
            key={file}
            ref={video}
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            tabIndex={-1}
            onCanPlay={e => hovering.current && e.currentTarget.play().catch(() => {})}
            onPlaying={() => hovering.current && setPlaying(true)}
            className={`preview-video ${playing ? "is-playing" : ""}`}
        >
            <source src={`/video/${file}.webm`} type="video/webm" />
            <source src={`/video/${file}.mp4`} type="video/mp4" />
        </video>
    ) : null;

    return { handlers: { ref, onPointerEnter, onPointerLeave }, clip, playing };
}
