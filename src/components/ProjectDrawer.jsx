import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, BookOpen, Check, ChevronsLeftRight, X } from "lucide-react";
import { GitHubIcon } from "./Icons.jsx";
import Picture from "./Picture.jsx";
import useDark from "../useDark.js";

function reducedMotion() {
    return typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Drag (or arrow-key) slider between two screenshots. A native range input
// covers the image, so mouse, touch and keyboard all work without extra code.
function BeforeAfter({ compare, title }) {
    const [pos, setPos] = useState(50);
    return (
        <figure>
            <div className="group relative aspect-[16/9] select-none overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-white/5">
                <img src={`/img/gallery/${compare.after}.webp`} alt={`${title}, ${compare.afterLabel}`} loading="lazy" decoding="async" width={1280} height={720} className="absolute inset-0 h-full w-full object-cover object-left-top" />
                <img
                    src={`/img/gallery/${compare.before}.webp`}
                    alt={`${title}, ${compare.beforeLabel}`}
                    loading="lazy"
                    decoding="async"
                    width={1280}
                    height={720}
                    style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
                    className="absolute inset-0 h-full w-full object-cover object-left-top"
                />
                <span className="compare-label left-3">{compare.beforeLabel}</span>
                <span className="compare-label right-3">{compare.afterLabel}</span>
                <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_0_1px_rgb(15_23_42/0.15)]" style={{ left: `${pos}%` }}>
                    <span className="compare-knob">
                        <ChevronsLeftRight size={16} />
                    </span>
                </span>
                <input
                    type="range"
                    min="0"
                    max="100"
                    value={pos}
                    onChange={e => setPos(Number(e.target.value))}
                    aria-label={`Compare ${compare.beforeLabel} and ${compare.afterLabel}`}
                    aria-valuetext={`${pos}% ${compare.beforeLabel}`}
                    className="compare-range absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
                />
            </div>
            <figcaption className="mt-2.5 text-sm text-slate-600 dark:text-slate-400">{compare.caption}. Drag to compare.</figcaption>
        </figure>
    );
}

// Plays the project's clip over its screenshot once it can (muted, looping).
// Skipped with reduced motion or data-saver; the screenshot stays.
function DrawerMedia({ project }) {
    const [playing, setPlaying] = useState(false);
    const [useVideo, setUseVideo] = useState(false);
    const dark = useDark();
    const file = project.dark && dark ? `${project.video}-dark` : project.video;
    useEffect(() => {
        setPlaying(false);
        setUseVideo(!!project.video && !reducedMotion() && !navigator.connection?.saveData);
    }, [project]);
    return (
        <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-white/5" style={{ viewTransitionName: "project-media" }}>
            <Picture name={project.image} dark={project.dark} sizes="(min-width: 768px) 640px, 100vw" alt={`${project.title} screenshot`} width={1440} height={810} eager className="h-full w-full object-cover object-left-top" />
            {useVideo && (
                <video key={file} muted loop playsInline autoPlay aria-hidden="true" tabIndex={-1} onPlaying={() => setPlaying(true)} className={`preview-video ${playing ? "is-playing" : ""}`}>
                    <source src={`/video/${file}.webm`} type="video/webm" />
                    <source src={`/video/${file}.mp4`} type="video/mp4" />
                </video>
            )}
        </div>
    );
}

function DrawerSection({ title, children }) {
    return (
        <section className="drawer-section mt-8">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent-700 dark:text-accent-400">{title}</h3>
            <div className="mt-3">{children}</div>
        </section>
    );
}

// Slide-in case study for one project. Opening and closing animate through
// View Transitions in Projects (the card's screenshot grows into this panel);
// `cssMotion` is the fallback slide for browsers without them.
export default function ProjectDrawer({ project, index, total, nextTitle, onClose, onNext, cssMotion }) {
    const dark = useDark();
    const panel = useRef(null);
    const body = useRef(null);
    const closeBtn = useRef(null);

    // Lock page scroll (Lenis too), focus the close button, restore focus on close.
    // Opened by clicking a screenshot (a mouse-only, aria-hidden button)? Hand
    // focus back to that card's "Details" button so it never lands on a hidden one.
    useEffect(() => {
        const active = document.activeElement;
        const returnTo = active?.closest?.("[aria-hidden='true']")
            ? active.closest(".card")?.querySelector("button:not([tabindex='-1'])") ?? active
            : active;
        const overflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.__lenis?.stop();
        closeBtn.current?.focus({ preventScroll: true });
        return () => {
            document.body.style.overflow = overflow;
            window.__lenis?.start();
            returnTo?.focus?.({ preventScroll: true });
        };
    }, []);

    // Next project: start again at the top.
    useEffect(() => {
        body.current?.scrollTo(0, 0);
    }, [project]);

    // Escape closes from anywhere, even if focus has left the panel.
    const closeRef = useRef(onClose);
    closeRef.current = onClose;
    useEffect(() => {
        const onEsc = e => {
            if (e.key !== "Escape") return;
            e.preventDefault();
            closeRef.current();
        };
        document.addEventListener("keydown", onEsc);
        return () => document.removeEventListener("keydown", onEsc);
    }, []);

    const onKeyDown = e => {
        if (e.key === "Tab") {
            // Keep focus inside the panel.
            const items = [...panel.current.querySelectorAll("a[href], button, input, [tabindex]:not([tabindex='-1'])")].filter(el => !el.disabled && el.offsetParent !== null);
            if (!items.length) return;
            const first = items[0];
            const last = items[items.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }
    };

    const { live, github, caseStudy } = project.links;
    return (
        <div className="fixed inset-0 z-[70]" onKeyDown={onKeyDown}>
            <div aria-hidden="true" className={`absolute inset-0 bg-slate-900/40 backdrop-blur-sm dark:bg-black/60 ${cssMotion ? "cmdk-backdrop" : ""}`} onClick={onClose} />
            <aside
                ref={panel}
                role="dialog"
                aria-modal="true"
                aria-labelledby="drawer-title"
                style={{ viewTransitionName: "project-panel" }}
                className={`absolute inset-y-0 right-0 flex w-full max-w-[46rem] flex-col border-l border-slate-200 bg-white shadow-2xl shadow-slate-900/20 dark:border-white/10 dark:bg-[#0d1b1e] ${cssMotion ? "drawer-css-in" : ""}`}
            >
                <div className="flex flex-none items-center justify-between gap-3 border-b border-slate-200 px-5 py-3 sm:px-8 dark:border-white/10">
                    <p className="eyebrow">
                        Project <span className="text-slate-400 dark:text-slate-500">{index + 1} / {total}</span>
                    </p>
                    <button ref={closeBtn} type="button" onClick={onClose} aria-label="Close project details" className="rounded-full p-2.5 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white">
                        <X size={18} />
                    </button>
                </div>

                <div ref={body} className="flex-1 overflow-y-auto overscroll-contain px-5 pb-10 pt-6 sm:px-8" data-lenis-prevent>
                    {/* Keyed so the sections fade in again for the next project. */}
                    <div key={project.title} className="drawer-anim">
                    <DrawerMedia project={project} />

                    <div className="drawer-section mt-7 flex items-baseline justify-between gap-3">
                        <h2 id="drawer-title" className="text-3xl font-bold tracking-tight">
                            {project.title}
                        </h2>
                        <span className="font-mono text-xs text-slate-600 dark:text-slate-400">{project.year}</span>
                    </div>
                    <p className="drawer-section mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">{project.description}</p>

                    {(live || github) && (
                        <div className="drawer-section mt-5 flex flex-wrap gap-3">
                            {live && (
                                <a href={live} target="_blank" rel="noreferrer" className="btn-primary">
                                    Live demo <ArrowUpRight size={16} />
                                </a>
                            )}
                            {github && (
                                <a href={github} target="_blank" rel="noreferrer" className="btn-ghost">
                                    <GitHubIcon className="h-4 w-4" /> Source code
                                </a>
                            )}
                            {caseStudy && (
                                <a href={caseStudy} className="btn-ghost">
                                    <BookOpen size={16} /> Case study
                                </a>
                            )}
                        </div>
                    )}

                    {project.problem && (
                        <DrawerSection title="The problem">
                            <p className="text-[15px] leading-relaxed">{project.problem}</p>
                        </DrawerSection>
                    )}

                    {project.highlights && (
                        <DrawerSection title="What I built">
                            <ul className="space-y-2.5">
                                {project.highlights.map(h => (
                                    <li key={h} className="flex gap-2.5 text-sm leading-relaxed">
                                        <Check className="mt-0.5 h-4 w-4 flex-none text-accent-600 dark:text-accent-400" aria-hidden="true" />
                                        <span>{h}</span>
                                    </li>
                                ))}
                            </ul>
                        </DrawerSection>
                    )}

                    {project.compare && (
                        <DrawerSection title="Then and now">
                            <BeforeAfter compare={project.compare} title={project.title} />
                        </DrawerSection>
                    )}

                    {project.gallery?.length > 0 && (
                        <DrawerSection title="Screens">
                            <div className="space-y-6">
                                {project.gallery.map(g => (
                                    <figure key={g.src}>
                                        <img src={`/img/gallery/${g.src}${project.dark && dark ? "-dark" : ""}.webp`} alt={g.caption} loading="lazy" decoding="async" width={1280} height={720} className="w-full rounded-xl border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-white/5" />
                                        <figcaption className="mt-2.5 text-sm text-slate-600 dark:text-slate-400">{g.caption}</figcaption>
                                    </figure>
                                ))}
                            </div>
                        </DrawerSection>
                    )}

                    <DrawerSection title="Built with">
                        <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
                            {project.stack.map(t => (
                                <li key={t} className="tag">
                                    {t}
                                </li>
                            ))}
                        </ul>
                    </DrawerSection>

                    </div>
                    {/* Outside the keyed block, so it keeps focus between projects. */}
                    {total > 1 && (
                        <button type="button" onClick={onNext} className="group mt-10 flex w-full items-center justify-between rounded-xl border border-slate-200 px-5 py-4 text-left transition hover:border-accent-400/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 dark:border-white/10">
                            <span>
                                <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">Next project</span>
                                <span className="mt-0.5 block font-display text-lg font-bold text-slate-900 dark:text-white">{nextTitle}</span>
                            </span>
                            <ArrowRight size={18} className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-accent-600" />
                        </button>
                    )}
                </div>
            </aside>
        </div>
    );
}
