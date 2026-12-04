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
export const projects = [
    {
        title: "FlowSpace",
        year: "2026",
        description:
            "A Trello-style workspace for teams: Kanban board, table and calendar views, roles and invite links. Every change shows up live for teammates, with @mention comments, notifications, checklists, labels, file attachments and email reminders.",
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
            "An Airbnb-style booking app: search stays, browse photo galleries and book dates with server-side pricing and double-booking protection. Hosts can list, edit and manage their own places with photo uploads.",
        highlights: [
            "React + Express API deployed as one Netlify site (serverless functions, no CORS)",
            "Server-side pricing, date validation and double-booking protection",
            "Photos stored in MongoDB GridFS and compressed in the browser before upload",
            "One-click demo account so anyone can try booking"
        ],
        stack: ["React", "Tailwind", "Express", "MongoDB", "JWT", "Netlify Functions"],
        image: "travelnest",
        links: {
            live: "https://mern-booking-webapp.netlify.app",
            github: "https://github.com/An0nRaptor/Booking_webapp"
        }
    },
    {
        title: "Memories",
        year: "2026",
        description:
            "A social app for travel moments: photo posts with likes, comments, tags, search, profiles and dark mode. Likes update instantly through optimistic Redux Toolkit Query cache updates.",
        stack: ["React", "Redux Toolkit", "Material UI", "Express", "MongoDB"],
        image: "memories",
        links: {
            live: "https://create-memories-webapp.netlify.app/",
            github: "https://github.com/An0nRaptor/Mern_memories_webapp"
        }
    },
    {
        title: "SnippetVault",
        year: "2026",
        description:
            "A personal tool that syncs files and code snippets between machines using Google Drive as the storage backend. Includes a server-side OAuth 2.0 flow with encrypted refresh-token cookies, resumable chunked uploads and in-browser zip browsing.",
        stack: ["React", "Vite", "Tailwind", "Google Drive API", "OAuth 2.0", "Vercel"],
        image: "snippetvault",
        links: {}
    },
    {
        title: "Blogspace",
        year: "2024, rebuilt 2026",
        description:
            "A full-stack blogging platform with a block-based rich-text editor, drafts, a writer dashboard with post stats, likes, nested comments and notifications. Hardened API (author-only edits, sanitised content) deployed as serverless functions.",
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
