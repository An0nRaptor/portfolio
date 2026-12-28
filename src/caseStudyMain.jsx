import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/inter";
import "@fontsource-variable/plus-jakarta-sans";
import "./index.css";
import CaseStudy from "./components/CaseStudy.jsx";

const root = document.getElementById("root");
const app = (
    <StrictMode>
        <CaseStudy />
    </StrictMode>
);

// Pre-rendered like the home page (see main.jsx).
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
