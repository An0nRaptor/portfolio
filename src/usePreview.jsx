import { useCallback, useRef, useState } from "react";

// Hover previews only where they make sense: a mouse, motion allowed and no
// data-saver. Touch screens keep the still image.
function canPreview() {
    if (typeof window === "undefined") return false;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    return !navigator.connection?.saveData;
}

// A short silent clip (/video/<name>.webm|mp4) that plays over the screenshot
// while the card is hovered. Nothing is downloaded until the first hover; the
// clip fades in once it is actually playing, so a slow network just shows the
// still image. Returns pointer handlers for the card and the <video> to render.
export default function usePreview(name) {
    const video = useRef(null);
    const [armed, setArmed] = useState(false);
    const [playing, setPlaying] = useState(false);
    const hovering = useRef(false);

    const onPointerEnter = useCallback(
        e => {
            if (!name || e.pointerType !== "mouse" || !canPreview()) return;
            hovering.current = true;
            if (!armed) setArmed(true);
            else video.current?.play().catch(() => {});
        },
        [name, armed]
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
            ref={video}
            muted
            loop
            playsInline
            autoPlay
            preload="auto"
            aria-hidden="true"
            tabIndex={-1}
            onPlaying={() => hovering.current && setPlaying(true)}
            onCanPlay={e => !hovering.current && e.currentTarget.pause()}
            className={`preview-video ${playing ? "is-playing" : ""}`}
        >
            <source src={`/video/${name}.webm`} type="video/webm" />
            <source src={`/video/${name}.mp4`} type="video/mp4" />
        </video>
    ) : null;

    return { handlers: { onPointerEnter, onPointerLeave }, clip, playing };
}
