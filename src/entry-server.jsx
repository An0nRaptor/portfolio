import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import CaseStudy from "./components/CaseStudy.jsx";

// Used at build time only, to pre-render each page to static HTML.
export const pages = {
    "index.html": () => renderToString(<App />),
    "flowspace/index.html": () => renderToString(<CaseStudy />)
};
