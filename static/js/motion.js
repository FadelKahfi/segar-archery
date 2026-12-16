// Light motion layer: scroll reveal, stat count-up, hero arrow.
// Content is visible without JS; under prefers-reduced-motion nothing animates.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function initMotion() {
    if (reduce || !("IntersectionObserver" in window)) return;
    const root = document.documentElement;
    root.classList.add("motion-ready");

    const countUp = (el) => {
        const end = Number(el.dataset.count);
        const start = end - 25;
        const t0 = performance.now();
        const dur = 900;
        const tick = (now) => {
            const p = Math.min(1, (now - t0) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = String(Math.round(start + (end - start) * eased));
            if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                el.classList.add("is-in");
                el.querySelectorAll("[data-count]").forEach(countUp);
                if (el.matches("[data-count]")) countUp(el);
                io.unobserve(el);
            });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    // Stagger siblings that share a parent (cards in one grid).
    document.querySelectorAll("[data-reveal]").forEach((el) => {
        const siblings = [...el.parentElement.children].filter((c) =>
            c.hasAttribute("data-reveal"),
        );
        el.style.setProperty("--reveal-delay", `${Math.min(siblings.indexOf(el), 5) * 60}ms`);
        io.observe(el);
    });
}
