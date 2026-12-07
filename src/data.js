// All site content lives here. Update this file, not the components.

export const profile = {
    name: "Rahul Yadav",
    role: "Frontend Developer",
    location: "Pune, India",
    email: "rahulyadavaudi06@gmail.com",
    // Drop the final PDF into /public with this name.
    resume: "/Rahul_Yadav_Resume.pdf",
    links: {
        github: "https://github.com/An0nRaptor",
        linkedin: "https://www.linkedin.com/in/rahul-yadav-0506501a0/"
    },
    headline:
        "Frontend engineer building fast, accessible React applications at enterprise scale.",
    // Cycled one at a time in the hero ("focus: ...").
    focus: ["React", "Micro-frontends", "Performance", "Accessibility", "TypeScript"],
    // The tabbed code card beside the hero text: rahul.ts (an object literal),
    // now.md (what I'm doing now) and a terminal. Tabs rotate on their own.
    codeCard: {
        file: "rahul.ts",
        fields: [
            { key: "role", value: "Senior Software Engineer" },
            { key: "basedIn", value: "Pune, India" },
            { key: "experience", value: "~5 years" },
            { key: "stack", value: ["React", "TypeScript", "single-spa"] },
            { key: "openTo", value: ["collaborations", "side projects"] }
        ],
        now: [
            "Building an AI task generator into FlowSpace",
            "Shipping policy-servicing UIs at Virtusa",
            "Learning the Next.js App Router"
        ],
        terminal: [
            { cmd: "whoami", out: "Rahul Yadav, frontend engineer" },
            { cmd: "cat stack.txt", out: "React · TypeScript · single-spa · Node.js" },
            { cmd: "npm run ship", out: "✓ tests passed  ✓ a11y 100  ✓ deployed" }
        ]
    },
    intro:
        "Senior Software Engineer at Virtusa with nearly 5 years of experience across Wipro, GlobalLogic and Virtusa. I design and deliver features on a single-spa micro-frontend platform for a leading US insurance provider, with a focus on performance, accessibility and maintainable code.",
    aboutTitle: "Building scalable, high-performance interfaces.",
    about: [
        "I’m a frontend engineer specialising in React, TypeScript and micro-frontend architecture. I currently work as a Senior Software Engineer at Virtusa, building customer-facing features for a leading US insurance client.",
        "I care about fast, accessible interfaces and maintainable code: reusable component libraries, performance budgets and well-tested releases. I work closely with designers, backend engineers and product owners to take features from first mock-up to production, and I instrument what I ship with analytics so decisions are based on real usage.",
        "Outside work, I build full-stack apps with React, Node.js and MongoDB, like the projects below, and I’ve contributed to MDN Web Docs."
    ],
    // `count` stats count up from 0; text-only values decode in instead.
    // `icon` is a key of STAT_ICONS in Sections.jsx.
    stats: [
        { value: "~5", count: 5, prefix: "~", label: "Years of professional experience", icon: "experience" },
        { value: "40%", count: 40, suffix: "%", label: "Faster page loads delivered", icon: "speed" },
        { value: "MFE", label: "Micro-frontend platform experience", icon: "architecture" }
    ]
};

export const experience = [
    {
        company: "Virtusa",
        role: "Senior Software Engineer",
        period: "Feb 2026 – Present",
        context: "Leading US insurance client · Customer policy-servicing platform",
        points: [
            "Develop React features across multiple single-spa micro-frontends built on a shared component library and design system.",
            "Build policy-servicing features in collaboration with backend, UX and product teams, from design hand-off to release.",
            "Implement web analytics tracking with Adobe Analytics and Adobe Launch.",
            "Write Jest unit tests to meet code-quality gates (SonarQube) and support releases through Jenkins CI/CD."
        ],
        stack: ["React", "single-spa", "Jest", "Adobe Analytics", "Jenkins"]
    },
    {
        company: "GlobalLogic",
        role: "Engineer",
        period: "May 2025 – Dec 2025",
        context: "Enterprise React and Node.js applications",
        points: [
            "Developed features for enterprise React and Node.js applications and contributed to architecture discussions on scalability and maintainability.",
            "Built reusable component libraries and micro-frontends used across multiple product lines.",
            "Applied team coding standards and performance benchmarks through code reviews."
        ],
        stack: ["React", "TypeScript", "Node.js", "Micro-frontends"]
    },
    {
        company: "Wipro",
        role: "Project Engineer",
        period: "Nov 2021 – May 2025",
        context: "E-commerce platform",
        points: [
            "Built reusable React components and custom hooks, cutting UI development time by 20% and keeping the interface consistent.",
            "Improved performance with lazy loading, code splitting and image optimisation, reducing page load time by 40%.",
            "Partnered with UX and backend teams on UI enhancements that increased user engagement by 25%, integrating product data through RESTful APIs for real-time updates.",
            "Built responsive layouts with CSS Grid and Flexbox and custom Material-UI themes aligned with brand guidelines.",
            "Mentored junior developers through code reviews and knowledge-sharing sessions."
        ],
        // Headline numbers from the points above, shown as tiles.
        metrics: [
            { count: 40, suffix: "%", label: "faster page loads" },
            { count: 25, suffix: "%", label: "more user engagement" },
            { count: 20, suffix: "%", label: "less UI dev time" }
        ],
        stack: ["React", "Redux", "Material-UI", "REST APIs", "CSS Grid/Flexbox"]
    }
];

// "Currently learning" cards. `icon` is a key of LEARNING_ICONS in Sections.jsx.
export const learning = [
    { title: "Next.js", detail: "App Router, server components and streaming, to bring server rendering into my React work.", icon: "next" },
    { title: "Docker", detail: "Containerising my Node and Express side projects for repeatable local and CI setups.", icon: "docker" },
    { title: "AWS", detail: "Core services like S3, Lambda and CloudFront for deploying full-stack apps.", icon: "aws" },
    { title: "Generative AI", detail: "Building LLM features into web apps, starting with an AI task generator in FlowSpace on the Claude API.", icon: "ai" }
];

export const skills = [
    {
        group: "Frontend",
        items: ["React", "TypeScript", "JavaScript (ES6+)", "Redux", "TanStack Query", "React Router", "single-spa", "HTML5", "CSS3", "Tailwind CSS", "Material-UI", "Styled Components", "shadcn/ui"]
    },
    {
        group: "Testing & Quality",
        items: ["Jest", "React Testing Library", "ESLint", "SonarQube", "Cross-browser testing"]
    },
    {
        group: "Analytics",
        items: ["Adobe Analytics", "Adobe Launch"]
    },
    {
        group: "Backend & Data",
        items: ["Node.js", "Express.js", "MongoDB", "REST APIs", "Socket.io", "JWT auth"]
    },
    {
        group: "Tools & Delivery",
        items: ["Git", "GitHub", "Webpack", "Vite", "npm", "Jenkins", "Vercel", "Netlify", "Postman", "Figma"]
    }
];

// First project is shown as the large featured card. `image` is the base
// name of the responsive WebP set in /public/img (name-640/960/1440.webp).
// The detail drawer (click a card) also uses:
//   problem   one or two sentences on what the project solves
//   video     base name of a short hover clip in /public/video (name.webm + name.mp4)
//   gallery   extra screens from /public/img/gallery/<src>.webp, with captions
//   compare   optional before/after pair (images in /public/img/gallery)
export const projects = [
    {
        title: "FlowSpace",
        year: "2026",
        description:
            "A Trello-style workspace for teams: Kanban board, table and calendar views, roles and invite links. Every change shows up live for teammates, with @mention comments, notifications, checklists, labels, file attachments and email reminders.",
        problem:
            "Small teams spread their work across a task board, a chat app and email reminders, and a change made by one person doesn't reach the others until they refresh.",
        video: "flowspace",
        gallery: [
            { src: "flowspace-1", caption: "Project board: drag cards between columns, with labels, due dates and checklist progress on each card" },
            { src: "flowspace-2", caption: "Workspace overview: tasks by status and priority, and progress per project" }
        ],
        highlights: [
            "Real-time updates over Socket.io, authenticated with the same session cookie as the REST API",
            "Role-based permissions (owner, admin, member) enforced on every API route",
            "Board, table and calendar views; drag cards between columns or days",
            "One-click demo: every visitor gets a private sample team workspace",
            "AI task generator: paste meeting notes and Claude turns them into reviewable tasks (schema-validated output, per-IP rate limit)"
        ],
        stack: ["React", "TypeScript", "TanStack Query", "Socket.io", "Express", "MongoDB", "Claude API"],
        image: "flowspace",
        links: {
            live: "https://flowspace-rahul.netlify.app",
            github: "https://github.com/An0nRaptor/flowspace"
        }
    },
    {
        title: "TravelNest Booking",
        year: "2026",
        description:
            "An Airbnb-style booking platform: map search with live filters, nightly pricing with weekend rates, verified reviews, wishlists and guest–host messaging. Hosts get a dashboard with earnings charts, a pricing calendar and reservations.",
        problem:
            "The first version only listed stays on the home page: no way to search by area, dates or budget, no reviews to trust, and nothing that helped hosts manage pricing or bookings.",
        video: "travelnest",
        gallery: [
            { src: "travelnest-1", caption: "Map search: price clusters zoom in, and the results follow the visible area" },
            { src: "travelnest-2", caption: "Listing page with the photo gallery" },
            { src: "travelnest-3", caption: "Booking panel with nightly pricing, and reviews scored on five aspects" }
        ],
        compare: {
            before: "tn-before",
            after: "tn-after",
            beforeLabel: "October 2026",
            afterLabel: "December 2026",
            caption: "Browsing stays: the home-page grid of the first version, and the map search that replaced it"
        },
        highlights: [
            "Map search with clustered price pins and a MongoDB 2dsphere query on the visible area",
            "Server-side pricing engine: weekend rates, per-date overrides, blocked nights, double-booking protection",
            "Reviews on five aspects with a Bayesian ranking score; host replies; per-booking message threads",
            "Host dashboard built from aggregation pipelines; lazy-loaded routes (~72 kB initial JS)",
            "One-click private demo account, built on demand and cleaned up after 24 hours"
        ],
        stack: ["React", "Tailwind", "Leaflet", "Express", "MongoDB", "Netlify Functions"],
        image: "travelnest",
        links: {
            live: "https://mern-booking-webapp.netlify.app",
            github: "https://github.com/An0nRaptor/Booking_webapp"
        }
    },
    {
        title: "Pulse",
        year: "2026",
        description:
            "See how fast a website really is for its visitors, which deploy slowed it down, and what's crashing, with AI suggesting the fix. One script tag collects Core Web Vitals and JavaScript errors; the dashboard compares deploys, maps live visitors and sends alerts to Discord or Slack.",
        problem:
            "Lab tools like Lighthouse test one machine, once. They can't show how fast a site is for real visitors on real devices, or which deploy made it slower.",
        video: "pulse",
        gallery: [
            { src: "pulse-1", caption: "Largest Contentful Paint over time, desktop vs mobile, with deploy markers and an AI explanation" },
            { src: "pulse-2", caption: "Release comparison: which pages got slower, and which errors are new or fixed between two deploys" },
            { src: "pulse-3", caption: "JavaScript errors grouped into issues, each with its own trend" }
        ],
        highlights: [
            "7 kB tracking script built on web-vitals: attribution, SPA routes, error breadcrumbs, sendBeacon batches, no cookies",
            "75th-percentile stats with MongoDB $percentile; errors fingerprinted into issues with regression tracking",
            "Release comparison: which metrics, pages and errors changed between any two deploys",
            "Claude explains a slowdown or crash from the real numbers and suggests fixes (structured output, cached, capped)",
            "Budget alerts from an hourly scheduled function, live map, README badges, dark mode"
        ],
        stack: ["React", "Tailwind", "web-vitals", "Express", "MongoDB", "Netlify Functions", "Claude API"],
        image: "pulse",
        links: {
            live: "https://pulse-rum-monitor.netlify.app/demo",
            github: "https://github.com/An0nRaptor/pulse"
        }
    },
    {
        title: "Memories",
        year: "2026",
        description:
            "A social app for travel moments: photo posts with likes, comments, tags, search, profiles and dark mode. Likes update instantly through optimistic Redux Toolkit Query cache updates.",
        problem:
            "Travel photos end up scattered across camera rolls and chats, with no simple place to keep the story behind each one, find it again by place, or share it with friends.",
        highlights: [
            "Optimistic likes and follows with RTK Query: every cached copy updates instantly and rolls back if the request fails",
            "Memory map: tag a place through OpenStreetMap search and the post becomes a photo pin; Leaflet only loads when a map is shown",
            "Saved collections, an “On this day” throwback and a profile timeline grouped by month",
            "Photos compressed in the browser before upload and stored in MongoDB GridFS",
            "Server-side checks: only authors can edit or delete, inputs are validated, and photo URLs must be the app's own uploads"
        ],
        video: "memories",
        gallery: [
            { src: "memories-1", caption: "Memory map: every post tagged with a place becomes a photo pin" },
            { src: "memories-2", caption: "Post page with its place on a mini map, likes and comments" }
        ],
        stack: ["React", "Redux Toolkit", "Material UI", "Express", "MongoDB"],
        image: "memories",
        links: {
            live: "https://create-memories-webapp.netlify.app/",
            github: "https://github.com/An0nRaptor/Mern_memories_webapp"
        }
    },
    {
        title: "Blogspace",
        year: "2024, rebuilt 2026",
        description:
            "A full-stack blogging platform with a block-based rich-text editor, drafts, a writer dashboard with post stats, likes, nested comments and notifications. Hardened API (author-only edits, sanitised content) deployed as serverless functions.",
        problem:
            "Writers need more than a text box: structured posts with images and code, drafts to come back to, and a way to see how each post is doing.",
        highlights: [
            "Block-based editor (Editor.js): headings, lists, quotes, code, embeds and images",
            "Images upload straight to AWS S3 through signed URLs, so files never pass through the API",
            "Writer dashboard for published posts and drafts, with reads, likes and comments per post",
            "Nested comment replies and a notifications inbox for likes, comments and replies",
            "Writer-only pages and Firebase sign-in are lazy-loaded, so readers download about half the JavaScript"
        ],
        gallery: [{ src: "blog-1", caption: "Post page: a serif reading layout with the author and read count" }],
        stack: ["React", "Tailwind", "Express", "MongoDB", "AWS S3", "Netlify Functions"],
        image: "blog",
        links: {
            live: "https://blogging-mern-webapp.netlify.app/",
            github: "https://github.com/An0nRaptor/Blogging_mern_webapp"
        }
    }
];

export const credentials = [
    { title: "Meta Front-End Developer Professional Certificate", detail: "Meta · Coursera", year: "2026" },
    { title: "Generative AI for Everyone", detail: "DeepLearning.AI · Coursera", year: "2026" },
    {
        title: "MDN Web Docs contributor",
        detail: "Improved the “Comparing dates and strings” section of the JavaScript reference",
        year: "",
        href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Equality#comparing_dates_and_strings"
    },
    {
        title: "B.E., Computer Science and Engineering",
        detail: "AISSMS College of Engineering, Pune",
        year: "2021"
    }
];
