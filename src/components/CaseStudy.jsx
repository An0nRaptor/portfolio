import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Minus, Moon, Sun } from "lucide-react";
import { projects } from "../data.js";
import { caseStudy } from "../caseStudy.js";
import useTheme from "../useTheme.js";
import { GitHubIcon } from "./Icons.jsx";
import Picture from "./Picture.jsx";
import { Footer } from "./Sections.jsx";

const [featured] = projects;
const TEXT = "text-pretty text-base leading-relaxed text-slate-600 dark:text-slate-400";
const LINK = "inline-flex items-center gap-1 text-sm font-semibold text-accent-700 hover:text-accent-900 dark:text-accent-300 dark:hover:text-accent-200";

function Header() {
    const [dark, toggleTheme] = useTheme();
    return (
        <header className="border-b border-slate-200 dark:border-white/10">
            <nav className="mx-auto flex h-16 max-w-content items-center justify-between px-5 sm:px-8" aria-label="Main">
                <a href="/" className="font-display text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                    rahul<span className="text-accent-600 dark:text-accent-400">.</span>yadav
                </a>
                <div className="flex items-center gap-1.5">
                    <a href="/#projects" className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">
                        <ArrowLeft size={16} aria-hidden="true" /> All projects
                    </a>
                    <button
                        onClick={toggleTheme}
                        className="rounded-full p-2.5 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
                        aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
                    >
                        {dark ? <Sun size={18} /> : <Moon size={18} />}
                    </button>
                </div>
            </nav>
        </header>
    );
}

function Block({ title, children }) {
    return (
        <section className="mt-14 sm:mt-20">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
            {children}
        </section>
    );
}

function Code({ children, label }) {
    return (
        <pre tabIndex={0} aria-label={label} className="overflow-x-auto rounded-xl bg-[#0d1b1e] p-4 font-mono text-[13px] leading-relaxed text-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 sm:p-5 dark:border dark:border-white/10">
            <code>{children}</code>
        </pre>
    );
}

function Architecture({ nodes }) {
    return (
        <ol className="mt-7 flex flex-col gap-2 md:flex-row md:items-stretch" aria-label="How a request travels">
            {nodes.map((node, i) => (
                <li key={node.name} className="flex flex-col items-center gap-2 md:flex-1 md:flex-row">
                    <div className="card w-full p-4 md:h-full">
                        <p className="font-display font-bold text-slate-900 dark:text-white">{node.name}</p>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{node.detail}</p>
                    </div>
                    {i < nodes.length - 1 && <ArrowRight size={18} aria-hidden="true" className="flex-none rotate-90 text-accent-600 md:rotate-0 dark:text-accent-400" />}
                </li>
            ))}
        </ol>
    );
}

function Permissions({ roles, rows }) {
    return (
        <div className="card mt-7 overflow-hidden">
            <table className="w-full text-left text-sm">
                <caption className="sr-only">What each role can do</caption>
                <thead>
                    <tr className="border-b border-slate-200 dark:border-white/10">
                        <th scope="col" className="px-4 py-3 font-semibold text-slate-900 sm:px-5 dark:text-white">Action</th>
                        {roles.map(role => (
                            <th key={role} scope="col" className="px-1.5 py-3 text-center last:pr-4 font-semibold text-slate-900 sm:px-5 sm:last:pr-5 dark:text-white">{role}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.map(row => (
                        <tr key={row.action} className="border-b border-slate-100 last:border-0 dark:border-white/5">
                            <th scope="row" className="px-4 py-3 font-normal sm:px-5">{row.action}</th>
                            {row.allowed.map((ok, i) => (
                                <td key={roles[i]} className="px-1.5 py-3 text-center last:pr-4 sm:px-5 sm:last:pr-5">
                                    {ok ? <Check size={17} aria-hidden="true" className="inline text-accent-600 dark:text-accent-400" /> : <Minus size={17} aria-hidden="true" className="inline text-slate-300 dark:text-slate-600" />}
                                    <span className="sr-only">{ok ? "Yes" : "No"}</span>
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default function CaseStudy() {
    const { title, lead, problem, architecture, live, permissions, bug, next } = caseStudy;
    const { live: demo, github } = featured.links;
    return (
        <>
            <Header />
            <main className="mx-auto max-w-[52rem] px-5 pb-20 pt-12 sm:px-8 sm:pb-28 sm:pt-16">
                <p className="eyebrow">Case study</p>
                <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
                <p className="mt-5 text-pretty text-lg leading-relaxed text-slate-600 dark:text-slate-400">{lead}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                    <a href={demo} target="_blank" rel="noreferrer" className="btn-primary">
                        Live demo <ArrowUpRight size={16} />
                    </a>
                    <a href={github} target="_blank" rel="noreferrer" className="btn-ghost">
                        <GitHubIcon className="h-4 w-4" /> Source code
                    </a>
                </div>
                <Picture
                    name={featured.image}
                    dark={featured.dark}
                    sizes="(min-width: 832px) 768px, 100vw"
                    alt="FlowSpace task board with tasks in columns by status"
                    width={1440}
                    height={810}
                    className="mt-10 w-full rounded-2xl border border-slate-200 dark:border-white/10"
                />

                <Block title="The problem">
                    {problem.map(p => (
                        <p key={p} className={`mt-4 ${TEXT}`}>{p}</p>
                    ))}
                </Block>

                <Block title="How it fits together">
                    <p className={`mt-4 ${TEXT}`}>{architecture.intro}</p>
                    <Architecture nodes={architecture.nodes} />
                </Block>

                <Block title="How a change reaches everyone">
                    <p className={`mt-4 ${TEXT}`}>{live.intro}</p>
                    <ol className="mt-7 space-y-6">
                        {live.steps.map((step, i) => (
                            <li key={step.title} className="flex gap-4">
                                <span aria-hidden="true" className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-accent-50 font-mono text-sm font-semibold text-accent-700 dark:bg-accent-500/10 dark:text-accent-300">{i + 1}</span>
                                <div>
                                    <h3 className="pt-1 font-bold">{step.title}</h3>
                                    <p className={`mt-1 ${TEXT}`}>{step.text}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                    <div className="mt-10 space-y-7 border-t border-slate-200 pt-8 dark:border-white/10">
                        {live.decisions.map(d => (
                            <div key={d.title}>
                                <h3 className="text-lg font-bold">{d.title}</h3>
                                <p className={`mt-1.5 ${TEXT}`}>{d.text}</p>
                            </div>
                        ))}
                    </div>
                </Block>

                <Block title="Who can do what">
                    <p className={`mt-4 ${TEXT}`}>{permissions.intro}</p>
                    <Permissions roles={permissions.roles} rows={permissions.rows} />
                    <p className={`mb-5 mt-7 ${TEXT}`}>{permissions.testIntro}</p>
                    <Code label="Permission test">{permissions.code}</Code>
                    <a href={permissions.codeHref} target="_blank" rel="noreferrer" className={`mt-3 ${LINK}`}>
                        <span className="break-all">{permissions.codeFile}</span> <ArrowUpRight size={15} aria-hidden="true" className="flex-none" />
                    </a>
                </Block>

                <Block title="A bug worth explaining">
                    <p className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">{bug.title}</p>
                    <dl className="mt-4 space-y-4">
                        {bug.parts.map(part => (
                            <div key={part.label}>
                                <dt className="font-semibold text-slate-900 dark:text-white">{part.label}</dt>
                                <dd className={`mt-1 ${TEXT}`}>{part.text}</dd>
                            </div>
                        ))}
                    </dl>
                    <div className="mt-6">
                        <Code label="The fix, before and after">
                            <span className="text-rose-300">- {bug.before}</span>
                            {"\n"}
                            <span className="text-emerald-300">+ {bug.after}</span>
                        </Code>
                    </div>
                    <a href={bug.href} target="_blank" rel="noreferrer" className={`mt-3 ${LINK}`}>
                        See the commit <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                </Block>

                <Block title="What I would change">
                    <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                        {next.map(n => (
                            <li key={n.title} className="card p-5">
                                <h3 className="font-bold">{n.title}</h3>
                                <p className="mt-2 text-pretty text-sm leading-relaxed text-slate-600 dark:text-slate-400">{n.text}</p>
                            </li>
                        ))}
                    </ul>
                </Block>

                <div className="mt-14 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-8 dark:border-white/10">
                    <a href={demo} target="_blank" rel="noreferrer" className="btn-primary">
                        Live demo <ArrowUpRight size={16} />
                    </a>
                    <a href="/#contact" className="btn-ghost">Get in touch</a>
                    <a href="/#projects" className={`sm:ml-2 ${LINK}`}>
                        <ArrowLeft size={15} aria-hidden="true" /> All projects
                    </a>
                </div>
            </main>
            <Footer />
        </>
    );
}
