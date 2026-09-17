(() => {
    "use strict";

    /* =========================================================
       ELEMENTOS
    ========================================================== */
    const header = document.querySelector(".mega-header");
    const menuToggle = document.querySelector(".mega-menu-toggle");
    const navigation = document.querySelector(".mega-navigation");
    const cookieBanner = document.querySelector("#mega-cookie");
    const cookieButton = document.querySelector("#accept-cookies");
    const yearElement = document.querySelector("#current-year");

    /* =========================================================
       HEADER / SCROLL
    ========================================================== */
    const updateHeader = () => {
        header?.classList.toggle("is-scrolled", window.scrollY > 24);
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });

    /* =========================================================
       MENU MOBILE
    ========================================================== */
    const closeMenu = () => {
        if (!menuToggle || !navigation) return;

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menu");
        navigation.classList.remove("is-open");
        document.body.classList.remove("menu-open");
    };

    if (menuToggle && navigation) {
        menuToggle.addEventListener("click", () => {
            const open = menuToggle.getAttribute("aria-expanded") === "true";

            menuToggle.setAttribute("aria-expanded", String(!open));
            menuToggle.setAttribute(
                "aria-label",
                open ? "Abrir menu" : "Fechar menu"
            );

            navigation.classList.toggle("is-open", !open);
            document.body.classList.toggle("menu-open", !open);
        });
    }

    /* =========================================================
       SCROLL SUAVE
    ========================================================== */
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", (event) => {
            const selector = link.getAttribute("href");
            if (!selector || selector === "#") return;

            const target = document.querySelector(selector);
            if (!target) return;

            event.preventDefault();

            const headerHeight = header?.getBoundingClientRect().height ?? 0;
            const position =
                target.getBoundingClientRect().top +
                window.scrollY -
                headerHeight -
                12;

            window.scrollTo({
                top: position,
                behavior: "smooth"
            });

            closeMenu();
        });
    });

    /* =========================================================
       SCROLL REVEAL
    ========================================================== */
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;

                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach((element) => revealObserver.observe(element));
    } else {
        revealElements.forEach((element) =>
            element.classList.add("is-visible")
        );
    }

    /* =========================================================
       NAVEGAÇÃO ATIVA
    ========================================================== */
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(
        ".mega-navigation a[href^='#']"
    );

    if ("IntersectionObserver" in window) {
        const sectionObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;

                    const id = entry.target.id;

                    navLinks.forEach((link) => {
                        link.classList.toggle(
                            "is-active",
                            link.getAttribute("href") === `#${id}`
                        );
                    });
                });
            },
            {
                rootMargin: "-35% 0px -55% 0px"
            }
        );

        sections.forEach((section) => sectionObserver.observe(section));
    }

    /* =========================================================
       COOKIES
    ========================================================== */
    const COOKIE_KEY = "megatecnologia_cookie_accepted";

    const hideCookies = () => {
        if (!cookieBanner) return;
        cookieBanner.classList.remove("is-visible");
        cookieBanner.classList.add("is-hidden");
    };

    const showCookies = () => {
        if (!cookieBanner) return;
        cookieBanner.classList.add("is-visible");
        cookieBanner.classList.remove("is-hidden");
    };

    try {
        if (localStorage.getItem(COOKIE_KEY) === "true") {
            hideCookies();
        } else {
            window.setTimeout(showCookies, 700);
        }
    } catch {
        showCookies();
    }

    cookieButton?.addEventListener("click", () => {
        try {
            localStorage.setItem(COOKIE_KEY, "true");
        } catch {
            /* localStorage pode estar bloqueado */
        }
        hideCookies();
    });

    /* =========================================================
       ANO ATUAL
    ========================================================== */
    if (yearElement) {
        yearElement.textContent = String(new Date().getFullYear());
    }

    /* =========================================================
       ACESSIBILIDADE
    ========================================================== */
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeMenu();
    });

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const applyReducedMotion = (enabled) => {
        document.documentElement.classList.toggle("reduce-motion", enabled);
    };

    applyReducedMotion(reducedMotion.matches);

    reducedMotion.addEventListener?.("change", (event) => {
        applyReducedMotion(event.matches);
    });
})();