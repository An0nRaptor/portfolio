import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Menu, X, Moon, Sun, Download, Search } from "lucide-react";
import { profile } from "../data.js";
import { withViewTransition } from "../viewTransition.js";
import CommandPalette from "./CommandPalette.jsx";

const LINKS = [
    { href: "#about", label: "About" },
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#skills", label: "Skills" },
    { href: "#contact", label: "Contact" }
];

// The theme class is applied by an inline script in index.html before first
// paint. State starts neutral so the pre-rendered HTML matches on hydration,
// then syncs with the real class.
function useTheme() {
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

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [active, setActive] = useState("");
    const [dark, toggleTheme] = useTheme();
    const [paletteOpen, setPaletteOpen] = useState(false);
    const [modKey, setModKey] = useState("Ctrl");
    const headerRef = useRef(null);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Ctrl/⌘+K (or "/") opens the command palette.
    useEffect(() => {
        if (/Mac|iPhone|iPad/.test(navigator.platform)) setModKey("⌘");
        const onKey = e => {
            const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
            if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setPaletteOpen(o => !o);
            } else if (e.key === "/" && !typing) {
                e.preventDefault();
                setPaletteOpen(true);
            }
        };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, []);

    // Highlight the section currently in view.
    useEffect(() => {
        const sections = LINKS.map(l => document.querySelector(l.href)).filter(Boolean);
        const observer = new IntersectionObserver(
            entries =>
                entries.forEach(e => {
                    const id = `#${e.target.id}`;
                    if (e.isIntersecting) setActive(id);
                    else setActive(a => (a === id ? "" : a));
                }),
            { rootMargin: "-45% 0px -50% 0px" }
        );
        sections.forEach(s => observer.observe(s));
        return () => observer.disconnect();
    }, []);

    // Mobile menu: close on Escape, outside tap, or when widening to desktop.
    useEffect(() => {
        if (!open) return;
        const onKey = e => e.key === "Escape" && setOpen(false);
        const onDown = e => !headerRef.current?.contains(e.target) && setOpen(false);
        const mq = window.matchMedia("(min-width: 768px)");
        const onMq = e => e.matches && setOpen(false);
        document.addEventListener("keydown", onKey);
        document.addEventListener("pointerdown", onDown);
        mq.addEventListener("change", onMq);
        return () => {
            document.removeEventListener("keydown", onKey);
            document.removeEventListener("pointerdown", onDown);
            mq.removeEventListener("change", onMq);
        };
    }, [open]);

    return (
        <>
            <header
                ref={headerRef}
                className={`fixed inset-x-0 top-0 z-50 transition-colors ${
                    open
                        ? "border-b border-slate-200 bg-white shadow-lg dark:border-white/10 dark:bg-[#0b1416]"
                        : scrolled
                          ? "border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-white/10 dark:bg-[#0b1416]/90"
                          : "border-b border-transparent"
                }`}
            >
                <nav className="mx-auto flex h-16 max-w-content items-center justify-between px-5 sm:px-8" aria-label="Main">
                    <a href="#top" className="font-display text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                        rahul<span className="text-accent-600 dark:text-accent-400">.</span>yadav
                    </a>

                    <ul className="hidden items-center gap-1 md:flex">
                        {LINKS.map(link => (
                            <li key={link.href}>
                                <a
                                    href={link.href}
                                    aria-current={active === link.href ? "true" : undefined}
                                    className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition ${
                                        active === link.href
                                            ? "text-slate-900 dark:text-white"
                                            : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                                    }`}
                                >
                                    {link.label}
                                    {active === link.href && <span aria-hidden="true" className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-accent-500" />}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="flex items-center gap-1.5">
                        <button
                            onClick={() => setPaletteOpen(true)}
                            className="group hidden items-center gap-2 rounded-full border border-slate-200 bg-white/60 py-1.5 pl-3 pr-1.5 text-sm text-slate-500 transition hover:border-accent-400/60 hover:text-slate-900 lg:inline-flex dark:border-white/10 dark:bg-white/5 dark:text-slate-400 dark:hover:text-white"
                            aria-label="Open command palette"
                            aria-keyshortcuts="Control+K Meta+K"
                        >
                            <Search size={15} aria-hidden="true" />
                            <span>Search</span>
                            <kbd className="kbd">{modKey} K</kbd>
                        </button>
                        <button
                            onClick={() => setPaletteOpen(true)}
                            className="rounded-full p-2.5 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 lg:hidden dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
                            aria-label="Open command palette"
                        >
                            <Search size={18} />
                        </button>
                        <button
                            onClick={toggleTheme}
                            className="rounded-full p-2.5 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
                            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
                        >
                            {dark ? <Sun size={18} /> : <Moon size={18} />}
                        </button>
                        <a href={profile.resume} className="btn-primary hidden !px-4 !py-2 sm:inline-flex" download data-magnetic>
                            Résumé
                        </a>
                        <button
                            onClick={() => setOpen(o => !o)}
                            className="rounded-full p-2.5 text-slate-700 hover:bg-slate-100 md:hidden dark:text-slate-200 dark:hover:bg-white/10"
                            aria-label={open ? "Close menu" : "Open menu"}
                            aria-expanded={open}
                            aria-controls="mobile-menu"
                        >
                            {open ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </nav>

                {open && (
                    <div id="mobile-menu" className="border-t border-slate-200 px-5 pb-5 pt-2 md:hidden dark:border-white/10">
                        <ul>
                            {LINKS.map(link => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        onClick={() => setOpen(false)}
                                        className="block rounded-xl px-3 py-3 text-base font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <a href={profile.resume} className="btn-primary mt-3 w-full" download>
                            <Download size={16} /> Download résumé
                        </a>
                    </div>
                )}
            </header>
            {/* Outside the header: its backdrop-filter would trap a fixed overlay. */}
            <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} links={LINKS} dark={dark} toggleTheme={toggleTheme} />
        </>
    );
}
