import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ArrowRight, ArrowUpRight, ArrowUp, Boxes, BriefcaseBusiness, Check, Cloud, Container, Download, Gauge, Layers, MapPin, Mail, PanelRightOpen, Sparkles } from "lucide-react";
import { profile, experience, skills, projects, credentials, learning } from "../data.js";
import { GitHubIcon, LinkedInIcon, SkillIcon } from "./Icons.jsx";
import { BrushStroke, CodeCard, CountUp, CropMarks, DecodeText, InkText, ScrambleWords, TiltCard } from "./Motion.jsx";
import Picture from "./Picture.jsx";
import usePreview from "../usePreview.jsx";
import useParallax from "../useParallax.js";
import { canTransition, withViewTransition } from "../viewTransition.js";

// Icon keys used in data.js.
const STAT_ICONS = { experience: BriefcaseBusiness, speed: Gauge, architecture: Boxes };
const LEARNING_ICONS = { next: Layers, docker: Container, aws: Cloud, ai: Sparkles };

function SectionHeader({ eyebrow, title, children }) {
    return (
        <div className="reveal max-w-2xl">
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="section-title">{title}</h2>
            <BrushStroke />
            {children && <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">{children}</p>}
        </div>
    );
}

export function Hero() {
    const ref = useRef(null);
    useParallax(ref);
    return (
        <section id="top" ref={ref} className="relative overflow-hidden">
            {/* Aurora: two slow-drifting gradients (transform-only animation),
                shifted against the cursor for depth. */}
            <div aria-hidden="true" className="depth pointer-events-none absolute inset-0 overflow-hidden" style={{ "--d": -28 }}>
                <span className="aurora-a" />
                <span className="aurora-b" />
            </div>

            <div className="relative mx-auto grid max-w-content items-center gap-14 px-5 pb-16 pt-28 sm:px-8 md:pb-20 md:pt-32 lg:grid-cols-[1.2fr_1fr] lg:gap-12 lg:pt-28">
                <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
                    <p className="hero-in inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                        <span className="relative flex h-1.5 w-1.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-75 motion-reduce:hidden" />
                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-500" />
                        </span>
                        {profile.role}
                        <span className="inline-flex items-center gap-1"><MapPin size={12} /> {profile.location}</span>
                    </p>
                    {/* The name, then the headline. Each line slides up out of a
                        mask on load. Headline, focus and intro share one width
                        so their edges line up. */}
                    <h1 className="mt-6 text-[2.6rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl xl:text-[4.1rem]">
                        <span className="rise-mask">
                            <span className="rise sm:whitespace-nowrap" style={{ animationDelay: "120ms" }}>{profile.name}</span>
                        </span>
                        <span className="rise-mask mx-auto mt-5 max-w-[36rem] lg:mx-0">
                            <span className="rise text-balance bg-gradient-to-r from-accent-700 to-sky-700 bg-clip-text pb-1 text-2xl font-bold leading-[1.3] tracking-normal text-transparent sm:text-[1.75rem] dark:from-accent-300 dark:to-sky-400" style={{ animationDelay: "240ms" }}>
                                {profile.headline}
                            </span>
                        </span>
                    </h1>
                    <p className="hero-in mt-5 font-mono text-sm text-slate-600 dark:text-slate-400" style={{ animationDelay: "420ms" }}>
                        <span className="text-accent-600 dark:text-accent-400">&gt;</span> focus:{" "}
                        <span className="font-semibold text-slate-900 dark:text-white">
                            <ScrambleWords words={profile.focus} />
                        </span>
                    </p>
                    <p className="hero-in mt-4 max-w-[36rem] text-pretty text-base leading-relaxed text-slate-600 sm:text-[17px] dark:text-slate-400" style={{ animationDelay: "480ms" }}>{profile.intro}</p>
                    <div className="hero-in mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start" style={{ animationDelay: "560ms" }}>
                        <a href="#projects" className="btn-primary" data-magnetic="strong">
                            View my work <ArrowRight size={16} />
                        </a>
                        <a href="#contact" className="btn-ghost" data-magnetic>Get in touch</a>
                        <span className="mx-1 hidden h-6 w-px bg-slate-200 sm:block dark:bg-white/10" />
                        {/* Icons wrap as a pair on narrow screens. */}
                        <span className="flex items-center">
                            <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub" data-magnetic="strong" className="rounded-full p-2.5 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white">
                                <GitHubIcon className="h-5 w-5" />
                            </a>
                            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" data-magnetic="strong" className="rounded-full p-2.5 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white">
                                <LinkedInIcon className="h-5 w-5" />
                            </a>
                        </span>
                </div>

                {/* Career path, oldest to current */}
                <ol style={{ animationDelay: "640ms" }} className="hero-in mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm text-slate-600 lg:justify-start dark:text-slate-400" aria-label="Career path">
                    {[...experience].reverse().map((job, i, all) => (
                        <li key={job.company} className="flex items-center gap-3">
                            <span className={i === all.length - 1 ? "rounded-full bg-accent-50 px-3 py-1 font-semibold text-accent-800 ring-1 ring-accent-200 dark:bg-accent-500/10 dark:text-accent-300 dark:ring-accent-500/30" : "font-medium"}>
                                {job.company}
                            </span>
                            {i < all.length - 1 && <ArrowRight size={14} aria-hidden="true" className="text-slate-400" />}
                        </li>
                    ))}
                </ol>
                </div>

                <div className="depth mx-auto hidden w-full max-w-md md:block lg:max-w-none" style={{ "--d": 14 }}>
                    <CodeCard {...profile.codeCard} />
                </div>
            </div>
        </section>
    );
}

export function About() {
    return (
        <section id="about" className="section">
            <div className="grid gap-10 md:grid-cols-[1fr_1.3fr] md:gap-12">
                <SectionHeader eyebrow="About" title={profile.aboutTitle} />
                <div className="reveal space-y-5 text-base leading-relaxed text-slate-600 dark:text-slate-400">
                    {profile.about.map(p => (
                        <InkText key={p.slice(0, 24)} text={p} />
                    ))}
                </div>
            </div>
            <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {profile.stats.map(s => {
                    const Icon = STAT_ICONS[s.icon];
                    return (
                        <li key={s.label} className="reveal">
                            <TiltCard as="div" max={4} className="card flex h-full items-center gap-4 overflow-hidden p-5 sm:flex-col sm:items-start sm:p-6">
                                <span aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[radial-gradient(circle,rgb(31_163_163/0.18),transparent_70%)]" />
                                {Icon && (
                                    <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-accent-50 text-accent-700 ring-1 ring-accent-200 dark:bg-accent-500/10 dark:text-accent-300 dark:ring-accent-500/25">
                                        <Icon size={20} aria-hidden="true" />
                                    </span>
                                )}
                                <div className="flex flex-1 items-baseline justify-between gap-4 sm:flex-col-reverse sm:gap-1">
                                    <p className="text-sm text-slate-600 dark:text-slate-400">{s.label}</p>
                                    <p className="bg-gradient-to-r from-slate-900 to-accent-700 bg-clip-text font-display text-3xl font-extrabold text-transparent sm:text-5xl dark:from-white dark:to-accent-300">
                                        {s.count != null ? <CountUp to={s.count} prefix={s.prefix} suffix={s.suffix} /> : <DecodeText text={s.value} />}
                                    </p>
                                </div>
                            </TiltCard>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}

// Makes figures like "40%" stand out inside a sentence.
function HighlightNumbers({ text }) {
    return text.split(/(\d+%)/).map((part, i) =>
        /^\d+%$/.test(part) ? (
             
            <strong key={i} className="rounded bg-accent-50 px-1 font-bold text-accent-800 dark:bg-accent-500/10 dark:text-accent-300">
                {part}
            </strong>
        ) : (
            part
        )
    );
}

// Company mark: the capital letters of the name (V, GL, W).
function CompanyMark({ name, current }) {
    return (
        <span
            aria-hidden="true"
            className={`flex h-11 w-11 flex-none items-center justify-center rounded-xl font-display text-sm font-extrabold tracking-tight ${
                current
                    ? "bg-gradient-to-br from-accent-500 to-sky-600 text-white shadow-lg shadow-accent-500/25"
                    : "bg-slate-100 text-slate-700 ring-1 ring-slate-200 dark:bg-white/5 dark:text-slate-200 dark:ring-white/10"
            }`}
        >
            {name.match(/[A-Z]/g).join("")}
        </span>
    );
}

// Draws the timeline's ink line down the rail as the list scrolls up the
// screen, and lights each role's dot when the line reaches it. Starts fully
// drawn (pre-rendered HTML, reduced motion); only scrolling redraws it.
function useTimelineInk(listRef, inkRef) {
    useEffect(() => {
        const list = listRef.current;
        const ink = inkRef.current;
        if (!list || !ink) return;
        const dots = [...list.querySelectorAll("[data-dot]")];
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
        let raf = 0;
        const paint = () => {
            raf = 0;
            const r = list.getBoundingClientRect();
            // The pen sits 65% of the way down the screen.
            const pen = window.innerHeight * 0.65;
            const p = Math.min(Math.max((pen - r.top) / r.height, 0), 1);
            ink.style.clipPath = `inset(0 0 ${((1 - p) * 100).toFixed(2)}% 0)`;
            dots.forEach(d => (d.dataset.lit = d.getBoundingClientRect().top + 8 <= r.top + p * r.height ? "on" : "off"));
        };
        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(paint);
        };
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                paint();
                window.addEventListener("scroll", onScroll, { passive: true });
            } else {
                paint();
                window.removeEventListener("scroll", onScroll);
            }
        });
        observer.observe(list);
        return () => {
            observer.disconnect();
            window.removeEventListener("scroll", onScroll);
            cancelAnimationFrame(raf);
        };
    }, [listRef, inkRef]);
}

export function Experience() {
    const listRef = useRef(null);
    const inkRef = useRef(null);
    useTimelineInk(listRef, inkRef);
    return (
        <section id="experience" className="border-y border-slate-200 bg-slate-50/70 dark:border-white/5 dark:bg-white/[0.015]">
            <div className="section">
                <SectionHeader eyebrow="Experience" title="Where I’ve worked" />
                {/* Timeline: a faint rail, an ink brush line drawn over it on
                    scroll, and a dot per role (all hidden on small screens). */}
                <ol ref={listRef} className="relative mt-12 space-y-6 md:pl-10">
                    <span aria-hidden="true" className="absolute bottom-6 left-[11px] top-6 hidden w-px bg-slate-200 md:block dark:bg-white/10" />
                    <svg ref={inkRef} aria-hidden="true" viewBox="0 0 10 1000" preserveAspectRatio="none" className="timeline-ink absolute bottom-6 left-[6.5px] top-6 hidden h-[calc(100%-3rem)] w-[10px] md:block">
                        <defs>
                            <linearGradient id="timeline-ink" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0" stopColor="rgb(31 163 163)" />
                                <stop offset="1" stopColor="rgb(14 165 233)" />
                            </linearGradient>
                        </defs>
                        <path d="M4 0 3.2 120 4.2 260 3 420 3.8 600 3.1 780 4.3 1000 6.2 1000 6.8 820 6 640 7 470 6.1 300 6.9 140 5.8 0Z" fill="url(#timeline-ink)" />
                    </svg>
                    {experience.map((job, i) => (
                        <li key={job.company} className="reveal relative">
                            <span
                                aria-hidden="true"
                                data-dot
                                data-lit="on"
                                className={`timeline-dot absolute -left-10 top-8 hidden h-[23px] w-[23px] items-center justify-center rounded-full border-4 border-slate-50 md:flex dark:border-[#0e1719] ${i === 0 ? "timeline-dot-current" : ""}`}
                            />
                            <div className="card grid gap-5 p-5 transition-colors hover:border-accent-400/50 sm:p-8 md:grid-cols-[210px_1fr] md:gap-6">
                                <div>
                                    <CompanyMark name={job.company} current={i === 0} />
                                    <p className="mt-4 font-mono text-xs text-slate-600 dark:text-slate-400">{job.period}</p>
                                    <h3 className="mt-1 text-xl font-bold">{job.company}</h3>
                                    <p className="text-sm font-medium text-accent-700 dark:text-accent-400">{job.role}</p>
                                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{job.context}</p>
                                </div>
                                <div>
                                    {job.metrics && (
                                        <ul className="mb-6 grid grid-cols-3 gap-3">
                                            {job.metrics.map(m => (
                                                <li key={m.label} className="rounded-xl border border-accent-200/70 bg-accent-50/60 px-3 py-3 dark:border-accent-500/20 dark:bg-accent-500/[0.06]">
                                                    <p className="font-display text-2xl font-extrabold text-accent-700 sm:text-3xl dark:text-accent-300">
                                                        <CountUp to={m.count} suffix={m.suffix} />
                                                    </p>
                                                    <p className="mt-0.5 text-xs leading-snug text-slate-600 dark:text-slate-400">{m.label}</p>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                    <ul className="space-y-3">
                                        {job.points.map(point => (
                                            <li key={point.slice(0, 32)} className="flex gap-3 text-[15px] leading-relaxed">
                                                <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-accent-500" />
                                                <span><HighlightNumbers text={point} /></span>
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="mt-5 flex flex-wrap gap-2">
                                        {job.stack.map(t => (
                                            <span key={t} className="tag">{t}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}

export function Skills() {
    return (
        <section id="skills" className="section">
            <SectionHeader eyebrow="Skills" title="Tools I use">
                Strongest in React and modern JavaScript. I know enough backend and DevOps to take a feature end to end.
            </SectionHeader>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {skills.map((group, i) => (
                    <div key={group.group} className={`reveal card p-5 sm:p-6 ${i === 0 ? "sm:col-span-2 lg:col-span-1 lg:row-span-2" : ""}`}>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">{group.group}</h3>
                        <ul className="mt-4 flex flex-wrap gap-2">
                            {group.items.map(item => (
                                <li key={item} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-800 dark:border-white/10 dark:text-slate-200">
                                    <SkillIcon name={item} />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
}

export function Learning() {
    return (
        <section aria-labelledby="learning-title" className="mx-auto max-w-content px-5 pb-20 sm:px-8 md:pb-28">
            <div className="reveal flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="eyebrow inline-flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-75 motion-reduce:hidden" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-500" />
                        </span>
                        Now
                    </p>
                    <h2 id="learning-title" className="section-title">Currently learning</h2>
                    <BrushStroke />
                </div>
                <p className="max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">What I’m picking up next, mostly by building with it in side projects.</p>
            </div>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {learning.map(item => {
                    const Icon = LEARNING_ICONS[item.icon] || Sparkles;
                    return (
                        <li key={item.title} className="reveal">
                            <TiltCard as="div" max={5} className="card h-full p-5">
                                <div className="flex items-center justify-between">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-50 text-accent-700 ring-1 ring-accent-200 dark:bg-accent-500/10 dark:text-accent-300 dark:ring-accent-500/25">
                                        <Icon size={19} aria-hidden="true" />
                                    </span>
                                    <span className="rounded-full border border-dashed border-accent-400/60 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-accent-700 dark:text-accent-300">
                                        In progress
                                    </span>
                                </div>
                                <h3 className="mt-4 text-base font-bold">{item.title}</h3>
                                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.detail}</p>
                            </TiltCard>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}

function ProjectLinks({ project, onOpen }) {
    const { live, github } = project.links;
    return (
        <div className="-my-1 flex flex-wrap items-center gap-x-5 text-sm font-semibold">
            <button type="button" onClick={onOpen} className="inline-flex items-center gap-1.5 py-1 text-accent-700 hover:text-accent-900 dark:text-accent-300 dark:hover:text-accent-200">
                <PanelRightOpen size={15} aria-hidden="true" /> Details<span className="sr-only">: {project.title}</span>
            </button>
            {live && (
                <a href={live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 py-1 text-slate-900 hover:text-accent-700 dark:text-white dark:hover:text-accent-400">
                    Live demo <ArrowUpRight size={15} /><span className="sr-only">: {project.title}</span>
                </a>
            )}
            {github && (
                <a href={github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 py-1 text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
                    <GitHubIcon className="h-4 w-4" /> Code<span className="sr-only">: {project.title}</span>
                </a>
            )}
        </div>
    );
}

function Tags({ items }) {
    return (
        <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
            {items.map(t => <li key={t} className="tag">{t}</li>)}
        </ul>
    );
}

// The card's screenshot: plays the hover clip over it, and opens the details
// drawer when clicked (mouse shortcut; the "Details" button is the accessible
// way in). `mediaRef` lets Projects morph this box into the drawer.
function ProjectShot({ project, mediaRef, onOpen, preview, sizes, className, zoom }) {
    return (
        <div ref={mediaRef} className={`relative overflow-hidden border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-white/5 ${className}`}>
            <Picture name={project.image} sizes={sizes} alt={`${project.title} screenshot`} width={1440} height={810} className={`h-full w-full object-cover object-left-top transition duration-500 ${zoom}`} />
            {preview.clip}
            <button type="button" tabIndex={-1} aria-hidden="true" onClick={onOpen} className="shot-open absolute inset-0 z-[2] cursor-pointer">
                <span className="shot-pill">
                    <PanelRightOpen size={14} /> View details
                </span>
            </button>
        </div>
    );
}

function FeaturedProject({ project, mediaRef, onOpen }) {
    const preview = usePreview(project.video);
    return (
        <div className="reveal relative" {...preview.handlers}>
            <CropMarks />
            {/* Full-width screenshot on top, so it shows uncropped; text below in two columns. */}
            <TiltCard max={2.5} className="card group overflow-hidden">
                <ProjectShot
                    project={project}
                    mediaRef={mediaRef}
                    onOpen={onOpen}
                    preview={preview}
                    sizes="(min-width: 1152px) 1088px, 100vw"
                    className="aspect-[16/9] border-b lg:aspect-[2/1]"
                    zoom="group-hover:scale-[1.015]"
                />
                {/* Small screens: text, highlights, links. Large: highlights fill the right column. */}
                <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_1.1fr] lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-6">
                    <div>
                        <p className="eyebrow">Featured project</p>
                        <div className="mt-2 flex items-baseline justify-between gap-3">
                            <h3 className="text-2xl font-bold">{project.title}</h3>
                            <span className="font-mono text-xs text-slate-600 dark:text-slate-400">{project.year}</span>
                        </div>
                        <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">{project.description}</p>
                        <div className="mt-5"><Tags items={project.stack} /></div>
                    </div>
                    {project.highlights && (
                        <ul className="space-y-3 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:border-l lg:border-slate-100 lg:pl-12 dark:lg:border-white/5">
                            {project.highlights.map(h => (
                                <li key={h} className="flex gap-2.5 text-sm leading-relaxed">
                                    <Check className="mt-0.5 h-4 w-4 flex-none text-accent-600 dark:text-accent-400" aria-hidden="true" />
                                    <span>{h}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                    <div className="border-t border-slate-100 pt-5 lg:col-start-1 lg:row-start-2 lg:self-end dark:border-white/5">
                        <ProjectLinks project={project} onOpen={onOpen} />
                    </div>
                </div>
            </TiltCard>
        </div>
    );
}

function ProjectCard({ project, mediaRef, onOpen }) {
    const preview = usePreview(project.video);
    return (
        <div className="reveal relative h-full" {...preview.handlers}>
            <CropMarks />
            <TiltCard className="card group flex h-full flex-col overflow-hidden">
                <ProjectShot
                    project={project}
                    mediaRef={mediaRef}
                    onOpen={onOpen}
                    preview={preview}
                    sizes="(min-width: 1152px) 360px, (min-width: 1024px) 31vw, (min-width: 640px) 50vw, 100vw"
                    className="aspect-[16/9] border-b"
                    zoom="group-hover:scale-[1.03]"
                />
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-baseline justify-between gap-3">
                        <h3 className="text-lg font-bold">{project.title}</h3>
                        <span className="font-mono text-xs text-slate-600 dark:text-slate-400">{project.year}</span>
                    </div>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{project.description}</p>
                    <div className="mt-4"><Tags items={project.stack} /></div>
                    <div className="mt-5 border-t border-slate-100 pt-4 dark:border-white/5">
                        <ProjectLinks project={project} onOpen={onOpen} />
                    </div>
                </div>
            </TiltCard>
        </div>
    );
}

// The drawer is its own chunk: it starts downloading when a visitor heads
// for a project (pointer enters a card, or a button gets focus), and opening
// waits for it, so the screenshot can morph straight into the real panel.
let drawerModule = null;
function loadDrawer() {
    drawerModule ??= import("./ProjectDrawer.jsx");
    return drawerModule;
}

function onScreen(el) {
    const r = el?.getBoundingClientRect();
    return !!r && r.bottom > 0 && r.top < window.innerHeight;
}

export function Projects() {
    const [featured, ...rest] = projects;
    const media = useRef([]);
    const [open, setOpen] = useState(-1);
    const [Drawer, setDrawer] = useState(null);
    // Browsers without View Transitions get a plain CSS slide instead.
    const [cssMotion, setCssMotion] = useState(false);

    // The card's screenshot grows into the drawer: it carries the shared
    // view-transition-name until the drawer (which has the same name) appears.
    const openAt = async i => {
        if (!Drawer) {
            const mod = await loadDrawer();
            flushSync(() => setDrawer(() => mod.default));
        }
        const el = media.current[i];
        setCssMotion(!canTransition() && !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
        if (canTransition() && el) el.style.viewTransitionName = "project-media";
        withViewTransition(() => {
            if (el) el.style.viewTransitionName = "";
            flushSync(() => setOpen(i));
        }, "drawer-vt");
    };
    // And shrinks back into its card on close, if that card is on screen.
    const close = () => {
        const el = media.current[open];
        const morph = canTransition() && onScreen(el);
        const t = withViewTransition(() => {
            flushSync(() => setOpen(-1));
            if (morph) el.style.viewTransitionName = "project-media";
        }, "drawer-vt");
        t?.finished.finally(() => el && (el.style.viewTransitionName = ""));
    };
    const next = () => setOpen(i => (i + 1) % projects.length);

    const card = i => ({ mediaRef: el => (media.current[i] = el), onOpen: () => openAt(i) });

    return (
        <section id="projects" className="border-t border-slate-200 bg-slate-50/70 dark:border-white/5 dark:bg-white/[0.015]">
            <div className="section">
                <SectionHeader eyebrow="Projects" title="Things I’ve built">
                    Side projects where I own everything from the data model to deployment. Open any of them for the full story.
                </SectionHeader>
                <div className="mt-12 space-y-10" onPointerEnter={loadDrawer} onFocus={loadDrawer}>
                    <FeaturedProject project={featured} {...card(0)} />
                    {/* Three columns only when the cards fill whole rows; otherwise two. */}
                    <div className={`grid gap-10 sm:grid-cols-2 ${rest.length % 3 === 0 ? "lg:grid-cols-3" : ""}`}>
                        {rest.map((project, i) => <ProjectCard key={project.title} project={project} {...card(i + 1)} />)}
                    </div>
                </div>
            </div>
            {open >= 0 && Drawer && (
                <Drawer
                    project={projects[open]}
                    index={open}
                    total={projects.length}
                    nextTitle={projects[(open + 1) % projects.length].title}
                    onClose={close}
                    onNext={next}
                    cssMotion={cssMotion}
                />
            )}
        </section>
    );
}

export function Credentials() {
    return (
        <section className="section !pb-10">
            <SectionHeader eyebrow="Credentials" title="Education & certifications" />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
                {credentials.map(c => {
                    const body = (
                        <>
                            <div className="flex items-start justify-between gap-3">
                                <h3 className="text-base font-semibold">{c.title}</h3>
                                {c.year && <span className="font-mono text-xs text-slate-600 dark:text-slate-400">{c.year}</span>}
                            </div>
                            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{c.detail}</p>
                        </>
                    );
                    return (
                        <li key={c.title} className="reveal">
                            {c.href ? (
                                <a href={c.href} target="_blank" rel="noreferrer" className="card block h-full p-5 transition hover:border-accent-400">
                                    {body}
                                </a>
                            ) : (
                                <div className="card h-full p-5">{body}</div>
                            )}
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}

export function Footer() {
    return (
        <footer className="border-t border-slate-200 dark:border-white/5">
            <div className="mx-auto flex max-w-content flex-col items-center justify-between gap-5 px-5 py-8 text-sm text-slate-600 sm:flex-row sm:px-8 dark:text-slate-400">
                <p className="text-center sm:text-left">© {new Date().getFullYear()} {profile.name}. Built with React &amp; Tailwind CSS.</p>
                <div className="flex items-center gap-1">
                    <a href={`mailto:${profile.email}`} aria-label="Email" data-magnetic className="rounded-full p-2.5 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-white/10 dark:hover:text-white"><Mail size={18} /></a>
                    <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub" data-magnetic className="rounded-full p-2.5 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-white/10 dark:hover:text-white"><GitHubIcon className="h-[18px] w-[18px]" /></a>
                    <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" data-magnetic className="rounded-full p-2.5 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-white/10 dark:hover:text-white"><LinkedInIcon className="h-[18px] w-[18px]" /></a>
                    <a href={profile.resume} download className="inline-flex items-center gap-1 rounded-full px-3 py-2 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-white/10 dark:hover:text-white"><Download size={16} /> Résumé</a>
                    <a href="#top" aria-label="Back to top" className="ml-1 rounded-full border border-slate-200 p-2.5 hover:border-slate-400 hover:text-slate-900 dark:border-white/10 dark:hover:text-white"><ArrowUp size={16} /></a>
                </div>
            </div>
        </footer>
    );
}
