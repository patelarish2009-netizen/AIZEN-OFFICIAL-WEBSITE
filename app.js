
/* ==========================================
   AIZEN AI - OFFICIAL WEBSITE
   VERSION 2.0
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // 1. ELEMENTS
    // ======================================

    const navbar = document.querySelector(".navbar");

    const menuToggle = document.getElementById("menuToggle");

    const navLinks = document.getElementById("navLinks");

    const navItems = document.querySelectorAll(".nav-links a");

    const heroVisual = document.querySelector(".hero-visual");

    const coreCenter = document.querySelector(".core-center");

    const copyright = document.getElementById("copyright");


    // ======================================
    // 2. ACCESSIBILITY PREFERENCE
    // ======================================

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    // ======================================
    // 3. NAVBAR SCROLL EFFECT
    // ======================================

    function updateNavbar() {

        if (!navbar) return;

        navbar.classList.toggle(
            "scrolled",
            window.scrollY > 50
        );

    }

    window.addEventListener("scroll", updateNavbar, {
        passive: true
    });

    updateNavbar();


    // ======================================
    // 4. MOBILE MENU
    // ======================================

    function closeMobileMenu() {

        if (!menuToggle || !navLinks) return;

        menuToggle.classList.remove("active");

        navLinks.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    }


    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen =
                navLinks.classList.toggle("open");

            menuToggle.classList.toggle(
                "active",
                isOpen
            );

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.setAttribute(
                "aria-label",
                isOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
            );

        });


        // Close after navigation

        navItems.forEach(link => {

            link.addEventListener("click", () => {

                closeMobileMenu();

            });

        });


        // Close with Escape

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeMobileMenu();
            }

        });


        // Close outside click

        document.addEventListener("click", event => {

            if (
                navLinks.classList.contains("open") &&
                navbar &&
                !navbar.contains(event.target)
            ) {

                closeMobileMenu();

            }

        });


        // Close menu when switching to desktop

        window.addEventListener("resize", () => {

            if (window.innerWidth > 650) {
                closeMobileMenu();
            }

        });

    }


    // ======================================
    // 5. SMOOTH SCROLL
    // ======================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function(event) {

            const targetId =
                this.getAttribute("href");

            if (targetId === "#") return;

            const target =
                document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({

                    behavior: reduceMotion
                        ? "auto"
                        : "smooth",

                    block: "start"

                });

            }

        });

    });


    // ======================================
    // 6. ACTIVE NAVIGATION
    // ======================================

    const sections =
        document.querySelectorAll("main section[id]");


    if ("IntersectionObserver" in window) {

        const sectionObserver =
            new IntersectionObserver(
                entries => {

                    entries.forEach(entry => {

                        if (entry.isIntersecting) {

                            const currentId =
                                entry.target.getAttribute("id");

                            navItems.forEach(link => {

                                link.classList.remove("active");

                                if (
                                    link.getAttribute("href") ===
                                    `#${currentId}`
                                ) {

                                    link.classList.add("active");

                                }

                            });

                        }

                    });

                },
                {
                    rootMargin: "-25% 0px -60% 0px"
                }
            );


        sections.forEach(section => {

            sectionObserver.observe(section);

        });

    }


    // ======================================
    // 7. SCROLL REVEAL
    // ======================================

    const revealElements =
        document.querySelectorAll(
            ".content-section, .feature-card, .download-card, .update-card, .contact-card"
        );


    if (
        "IntersectionObserver" in window &&
        !reduceMotion
    ) {

        const revealObserver =
            new IntersectionObserver(
                entries => {

                    entries.forEach(entry => {

                        if (entry.isIntersecting) {

                            entry.target.classList.add("visible");

                            revealObserver.unobserve(entry.target);

                        }

                    });

                },
                {
                    threshold: 0.12
                }
            );


        revealElements.forEach(element => {

            element.classList.add("reveal");

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(element => {

            element.classList.add("visible");

        });

    }


    // ======================================
    // 8. AI CORE MOUSE INTERACTION
    // ======================================

    if (
        heroVisual &&
        coreCenter &&
        !reduceMotion
    ) {

        heroVisual.addEventListener("mousemove", event => {

            const rect =
                heroVisual.getBoundingClientRect();

            const x =
                (event.clientX - rect.left) /
                rect.width - 0.5;

            const y =
                (event.clientY - rect.top) /
                rect.height - 0.5;


            coreCenter.style.setProperty(
                "--core-x",
                `${x * 12}px`
            );

            coreCenter.style.setProperty(
                "--core-y",
                `${y * 12}px`
            );

        });


        heroVisual.addEventListener("mouseleave", () => {

            coreCenter.style.setProperty(
                "--core-x",
                "0px"
            );

            coreCenter.style.setProperty(
                "--core-y",
                "0px"
            );

        });

    }


    // ======================================
    // 9. AUTOMATIC COPYRIGHT YEAR
    // ======================================

    if (copyright) {

        copyright.textContent =
            `© ${new Date().getFullYear()} AIZEN AI. All rights reserved.`;

    }


    // ======================================
    // 10. INITIALIZATION
    // ======================================

    console.log(
        "%c AIZEN AI WEBSITE INITIALIZED ",
        "background:#00c8ff;color:#00101d;font-size:16px;font-weight:bold;padding:10px;"
    );

    console.log("Navigation system: Ready");

    console.log("Mobile menu: Ready");

    console.log("Animation system: Ready");

    console.log("Responsive interface: Ready");

});
