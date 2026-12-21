// Kevin A. Jones: small site scripts (no libraries)

// ---------- Featured carousel (home page) ----------
(function () {
    const carousel = document.querySelector(".carousel");
    if (!carousel) return;

    const slides = Array.from(carousel.querySelectorAll(".slide"));
    const dotsBox = carousel.querySelector(".dots");
    const prev = carousel.querySelector("[data-prev]");
    const next = carousel.querySelector("[data-next]");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const INTERVAL = 7000; // milliseconds between slides

    let current = 0;
    let timer = null;

    // Build one dot per slide
    const dots = slides.map(function (slide, i) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.setAttribute("aria-label", "Show slide " + (i + 1));
        dot.addEventListener("click", function () { show(i); restart(); });
        dotsBox.appendChild(dot);
        return dot;
    });

    function show(index) {
        current = (index + slides.length) % slides.length;
        slides.forEach(function (s, i) {
            const active = i === current;
            s.classList.toggle("is-active", active);
            s.setAttribute("aria-hidden", active ? "false" : "true");
        });
        dots.forEach(function (d, i) {
            d.setAttribute("aria-current", i === current ? "true" : "false");
        });
    }

    function start() {
        if (reduceMotion) return; // respect visitors who turn off animation
        timer = setInterval(function () { show(current + 1); }, INTERVAL);
    }

    function stop() { clearInterval(timer); timer = null; }
    function restart() { stop(); start(); }

    prev.addEventListener("click", function () { show(current - 1); restart(); });
    next.addEventListener("click", function () { show(current + 1); restart(); });

    // Pause while the visitor is hovering or using the keyboard inside it
    carousel.addEventListener("mouseenter", stop);
    carousel.addEventListener("mouseleave", start);
    carousel.addEventListener("focusin", stop);
    carousel.addEventListener("focusout", start);

    show(0);
    start();
})();

// ---------- Open a project card when linked to directly (projects.html#membership) ----------
(function () {
    function openFromHash() {
        if (!location.hash) return;
        const target = document.querySelector(location.hash);
        if (target && target.tagName === "DETAILS") {
            target.open = true;
            target.scrollIntoView();
        }
    }
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
})();
