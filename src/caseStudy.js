// Content of the FlowSpace case study (/flowspace/). Every technical claim
// comes from the FlowSpace repo; check there before changing one.
export const caseStudy = {
    title: "FlowSpace",
    lead: "A task board that stays in sync for the whole team. This page covers the decisions behind it and what I would change.",
    problem: [
        "Small teams often split their work between a task board, a chat app and email reminders. A change made by one person doesn’t reach the others until they refresh.",
        "I wanted a board where a change shows up for everyone straight away. It also had to be clear who is allowed to change what."
    ],
    architecture: {
        intro: "The browser only ever talks to one address. Netlify serves the React app and passes API calls on to an Express server on Render. The login cookie stays on that one address, so it never has to work across two sites.",
        nodes: [
            { name: "Browser", detail: "React, TanStack Query" },
            { name: "Netlify", detail: "Serves the app, forwards /api and /socket.io" },
            { name: "Render", detail: "Express, Socket.io" },
            { name: "MongoDB Atlas", detail: "Tasks, members, files" }
        ]
    },
    live: {
        intro: "This is what happens when someone drags a card to another column.",
        steps: [
            { title: "The card moves at once", text: "The board updates before the server replies. If the save fails, the card goes back and an error appears." },
            { title: "The API checks the request", text: "It looks up the person’s role in that workspace, checks the permission and saves the task." },
            { title: "The server tells the workspace", text: "Socket.io sends a short “task changed” message to everyone who has that workspace open. It carries IDs, not the task itself." },
            { title: "Other tabs refetch", text: "TanStack Query reloads the lists that the change affects." }
        ],
        decisions: [
            {
                title: "Why refetch instead of sending the task?",
                text: "Every client gets its data through the same API route with the same checks. There is only one way for data to reach the screen. The cost is extra requests after every change."
            },
            {
                title: "Why long polling in production?",
                text: "Netlify’s proxy can’t carry WebSockets. Locally the connection upgrades to a WebSocket. In production it stays on long polling and the server pings every 20 seconds, so no request reaches the proxy’s limit of about 26 seconds."
            },
            {
                title: "Who can listen?",
                text: "The socket uses the same login session as the API. The server checks membership before it lets anyone join a workspace’s updates."
            }
        ]
    },
    permissions: {
        intro: "The interface hides buttons you can’t use, but that is only for convenience. The API checks again that you belong to the workspace, and that your role allows the change.",
        roles: ["Member", "Admin", "Owner"],
        rows: [
            { action: "Create and edit tasks", allowed: [true, true, true] },
            { action: "Delete tasks", allowed: [false, true, true] },
            { action: "Create, edit and delete projects", allowed: [false, true, true] },
            { action: "Change someone’s role", allowed: [false, false, true] },
            { action: "Rename or delete the workspace", allowed: [false, false, true] }
        ],
        testIntro: "Seventeen tests cover rules like these. Most of them run the real API against a temporary database. The case I wanted to be sure about is someone using their own workspace to reach another team’s project:",
        code: `it("can't reach its project through a workspace of their own", async () => {
  const own = await clients.outsider
    .post("/workspace/create/new")
    .send({ name: "Mine" })
    .expect(201);
  const ownId = own.body.workspace._id;

  await clients.outsider
    .get(\`/project/\${projectId}/workspace/\${ownId}\`)
    .expect(404);
  // ...the same for creating a task and deleting a task or project
});`,
        codeFile: "backend/tests/permissions.test.ts (shortened)",
        codeHref: "https://github.com/An0nRaptor/flowspace/blob/master/backend/tests/permissions.test.ts"
    },
    bug: {
        title: "Tasks due today were counted as overdue",
        parts: [
            { label: "What went wrong", text: "The dashboard counted a task as overdue on the day it was due. The reminders for the same task were correct." },
            { label: "Why", text: "A due date is stored as the start of that day. The dashboard asked whether the due date was before now, which is already true one minute after midnight. The reminder job waited for the whole day to pass." },
            { label: "The fix", text: "The dashboard now uses the same rule as the reminders. A task is overdue once 24 hours have passed since the start of its due day." }
        ],
        before: "dueDate: { $lt: new Date() }",
        after: "dueDate: { $lte: dayAgo } // 24 hours ago",
        href: "https://github.com/An0nRaptor/flowspace/commit/9bcccd7"
    },
    next: [
        { title: "Update the changed task only", text: "One moved card makes every open board reload its list. That is fine for a small team. A bigger one would need the change itself in the message." },
        { title: "Split the JavaScript", text: "The whole app ships as one file of about 1.4 MB (357 kB compressed). The calendar and settings pages could load when they are opened." },
        { title: "Make room for a second server", text: "Socket.io keeps its list of connected users in memory, so live updates only work with one server. Running more would need a shared adapter such as Redis." },
        { title: "Use a server that doesn’t sleep", text: "The free server stops when nobody uses it and the first visit can take up to a minute. This site now wakes it early, but that only hides the problem." }
    ]
};
