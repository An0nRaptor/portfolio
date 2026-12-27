import { useEffect } from "react";

// FlowSpace's API runs on a free server that sleeps when idle and can take up
// to a minute to start. Ping it once when the section comes close to the
// screen, so it is waking up while the visitor is still reading the card.
// `no-cors`: only the request matters, the response is never read.
export default function useWakeServer(ref, url) {
    useEffect(() => {
        const el = ref.current;
        if (!el || !url || typeof IntersectionObserver === "undefined") return;
        const observer = new IntersectionObserver(
            entries => {
                if (!entries.some(e => e.isIntersecting)) return;
                observer.disconnect();
                fetch(url, { mode: "no-cors", credentials: "omit", cache: "no-store" }).catch(() => {});
            },
            { rootMargin: "400px 0px" }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [ref, url]);
}
