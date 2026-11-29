document.addEventListener("DOMContentLoaded", () => {
    const loader = document.getElementById("loader");
    const navbar = document.querySelector(".navbar");
    const menuBtn = document.getElementById("menuBtn");
    const mobileMenu = document.getElementById("mobileMenu");
    const closeMenu = document.getElementById("closeMenu");
    const year = document.getElementById("year");

    /* =========================
       MOBILE MENU
    ========================= */

    const closeMobileMenu = () => {
        mobileMenu?.classList.remove("open", "active");
        mobileMenu?.setAttribute("aria-hidden", "true");
        menuBtn?.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-open");
    };

    menuBtn?.addEventListener("click", () => {
        mobileMenu?.classList.add("open");
        mobileMenu?.setAttribute("aria-hidden", "false");
        menuBtn?.setAttribute("aria-expanded", "true");
        document.body.classList.add("menu-open");
    });

    closeMenu?.addEventListener("click", closeMobileMenu);

    mobileMenu?.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMobileMenu();
        }
    });

    /* =========================
       YEAR
    ========================= */

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    /* =========================
       NAVBAR SCROLL
    ========================= */

    const updateNavbar = () => {
        if (!navbar) return;

        if (window.scrollY > 30) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    };

    updateNavbar();
    window.addEventListener("scroll", updateNavbar, { passive: true });

    /* =========================
       LOADER
    ========================= */

    const hideLoader = () => {
        if (!loader) return;

        loader.classList.add("hidden");

        setTimeout(() => {
            loader.style.display = "none";
        }, 700);
    };

    window.addEventListener("load", hideLoader);

    setTimeout(hideLoader, 3500);

    /* =========================
       OLD REVEAL ANIMATION
    ========================= */

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;

                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach((element) => {
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach((element) => {
            element.classList.add("visible");
        });
    }

    /* =========================
       HERO IMAGE SAFETY
    ========================= */

    const heroImage = document.querySelector(".hero img");

    if (heroImage) {
        heroImage.addEventListener("error", () => {
            heroImage.style.opacity = "0";
        });
    }

    /* =========================
       HERO DESKTOP PARALLAX
    ========================= */

    const heroContent = document.querySelector(".hero-content");
    const heroVisual = document.querySelector(".hero-visual");

    const desktopHover =
        window.matchMedia("(hover: hover)").matches &&
        window.matchMedia("(pointer: fine)").matches;

    if (desktopHover && (heroContent || heroVisual)) {
        let heroFrame = null;

        const updateHeroParallax = (event) => {
            if (heroFrame) return;

            heroFrame = requestAnimationFrame(() => {
                const x = (event.clientX / window.innerWidth - 0.5);
                const y = (event.clientY / window.innerHeight - 0.5);

                if (heroContent) {
                    heroContent.style.transform =
                        `translate3d(${x * 8}px, ${y * 6}px, 0)`;
                }

                if (heroVisual) {
                    heroVisual.style.transform =
                        `translate3d(${x * -12}px, ${y * -8}px, 0)`;
                }

                heroFrame = null;
            });
        };

        document.addEventListener("mousemove", updateHeroParallax);

        window.addEventListener("mouseleave", () => {
            if (heroContent) {
                heroContent.style.transform = "";
            }

            if (heroVisual) {
                heroVisual.style.transform = "";
            }
        });
    }

    /* =========================
       GALLERY LIGHTBOX
    ========================= */

    const galleryItems = document.querySelectorAll(".gallery-item");

    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxClose = document.getElementById("lightboxClose");

    const openLightbox = (src, alt = "") => {
        if (!lightbox || !lightboxImage || !src) return;

        lightboxImage.src = src;
        lightboxImage.alt = alt;

        lightbox.classList.add("active");
        document.body.classList.add("lightbox-open");
    };

    const closeLightbox = () => {
        lightbox?.classList.remove("active");
        document.body.classList.remove("lightbox-open");
    };

    galleryItems.forEach((item) => {
        item.addEventListener("click", () => {
            const image = item.querySelector("img");

            if (!image) return;

            const src = image.currentSrc || image.src;

            openLightbox(src, image.alt || "");
        });
    });

    lightboxClose?.addEventListener("click", closeLightbox);

    lightbox?.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeLightbox();
        }
    });
});


/* =========================================================
   SCHOOL PORTAL INTERACTIONS
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       LOGIN MODAL
    ========================= */

    const loginModal = document.getElementById("loginModal");
    const loginButtons = document.querySelectorAll(
        "[data-login], .login-btn, #loginBtn"
    );

    const loginClose =
        document.getElementById("loginClose") ||
        document.querySelector(".login-close");

    loginButtons.forEach((button) => {
        button.addEventListener("click", (event) => {
            event.preventDefault();

            loginModal?.classList.add("active");
            document.body.classList.add("modal-open");
        });
    });

    loginClose?.addEventListener("click", () => {
        loginModal?.classList.remove("active");
        document.body.classList.remove("modal-open");
    });

    loginModal?.addEventListener("click", (event) => {
        if (event.target === loginModal) {
            loginModal.classList.remove("active");
            document.body.classList.remove("modal-open");
        }
    });

    /* =========================
       LOGIN FORM
    ========================= */

    const loginForm = document.getElementById("loginForm");
    const loginMessage = document.getElementById("loginMessage");

    loginForm?.addEventListener("submit", (event) => {
        event.preventDefault();

        const username =
            loginForm.querySelector("[name='username']")?.value.trim() || "";

        const password =
            loginForm.querySelector("[name='password']")?.value.trim() || "";

        if (!username || !password) {
            if (loginMessage) {
                loginMessage.textContent =
                    "Please enter your username and password.";
                loginMessage.classList.add("error");
            }

            return;
        }

        if (loginMessage) {
            loginMessage.textContent =
                "Login system is ready for school portal authentication.";
            loginMessage.classList.remove("error");
            loginMessage.classList.add("success");
        }
    });


    /* =========================
       ADMISSION FORM
    ========================= */

    const admissionForm = document.getElementById("admissionForm");
    const admissionMessage =
        document.getElementById("admissionMessage");

    admissionForm?.addEventListener("submit", (event) => {
        event.preventDefault();

        if (admissionMessage) {
            admissionMessage.textContent =
                "Thank you! Your admission enquiry has been received.";
            admissionMessage.classList.add("success");
        }

        admissionForm.reset();
    });
});


/* =========================================================
   PREMIUM SCHOOL ANIMATION ENGINE
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       SCROLL PROGRESS
    ========================= */

    const progressBar =
        document.querySelector(".scroll-progress") ||
        document.getElementById("scrollProgress");

    let progressFrame = null;

    const updateScrollProgress = () => {
        if (progressFrame) return;

        progressFrame = requestAnimationFrame(() => {

            const scrollTop = window.scrollY;
            const documentHeight =
                document.documentElement.scrollHeight -
                window.innerHeight;

            const progress =
                documentHeight > 0
                    ? (scrollTop / documentHeight) * 100
                    : 0;

            if (progressBar) {
                progressBar.style.width = `${progress}%`;
            }

            progressFrame = null;
        });
    };

    window.addEventListener(
        "scroll",
        updateScrollProgress,
        { passive: true }
    );

    updateScrollProgress();


    /* =========================
       MOTION REVEAL ELEMENTS
    ========================= */

    const revealSelectors = [
        ".section-heading",
        ".about-grid",
        ".academic-card",
        ".stats",
        ".stat-card",
        ".event-card",
        ".gallery-item",
        ".cta",
        ".contact-card",
        ".map-container"
    ];

    revealSelectors.forEach((selector) => {
        document.querySelectorAll(selector).forEach((element) => {
            if (!element.classList.contains("motion-reveal")) {
                element.classList.add("motion-reveal");
            }
        });
    });


    /* =========================
       MOTION INTERSECTION OBSERVER
    ========================= */

    const motionElements =
        document.querySelectorAll(".motion-reveal");

    if ("IntersectionObserver" in window) {

        const motionObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);
                });

            },
            {
                threshold: 0.08,
                rootMargin: "0px 0px -50px 0px"
            }
        );

        motionElements.forEach((element) => {
            motionObserver.observe(element);
        });

    } else {

        motionElements.forEach((element) => {
            element.classList.add("is-visible");
        });
    }


    /* =========================
       ACTIVE NAVIGATION
    ========================= */

    const sections =
        document.querySelectorAll("section[id]");

    const navLinks =
        document.querySelectorAll(
            ".navbar a[href^='#'], .mobile-menu a[href^='#']"
        );

    if ("IntersectionObserver" in window && sections.length) {

        const navObserver = new IntersectionObserver(
            (entries) => {

                entries.forEach((entry) => {

                    if (!entry.isIntersecting) return;

                    const id = entry.target.id;

                    navLinks.forEach((link) => {

                        const href =
                            link.getAttribute("href");

                        if (href === `#${id}`) {
                            link.classList.add("active");
                        } else {
                            link.classList.remove("active");
                        }
                    });

                });

            },
            {
                threshold: 0.2,
                rootMargin: "-20% 0px -65% 0px"
            }
        );

        sections.forEach((section) => {
            navObserver.observe(section);
        });
    }


    /* =========================
       ANIMATED COUNTERS
    ========================= */

    const counters =
        document.querySelectorAll("[data-counter]");

    const animateCounter = (element) => {

        const target = parseFloat(
            element.dataset.counter ||
            element.textContent.replace(/[^0-9.]/g, "")
        );

        if (Number.isNaN(target)) return;

        const duration = 1600;
        const startTime = performance.now();

        const update = (currentTime) => {

            const elapsed = currentTime - startTime;
            const progress =
                Math.min(elapsed / duration, 1);

            const eased =
                1 - Math.pow(1 - progress, 3);

            const value = target * eased;

            if (Number.isInteger(target)) {
                element.textContent =
                    Math.floor(value).toLocaleString();
            } else {
                element.textContent =
                    value.toFixed(1);
            }

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                if (Number.isInteger(target)) {
                    element.textContent =
                        target.toLocaleString();
                } else {
                    element.textContent =
                        target.toFixed(1);
                }
            }
        };

        requestAnimationFrame(update);
    };


    if ("IntersectionObserver" in window) {

        const counterObserver =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach((entry) => {

                        if (!entry.isIntersecting) return;

                        animateCounter(entry.target);

                        observer.unobserve(entry.target);
                    });

                },
                {
                    threshold: 0.5
                }
            );

        counters.forEach((counter) => {
            counterObserver.observe(counter);
        });

    } else {

        counters.forEach((counter) => {
            animateCounter(counter);
        });
    }


    /* =========================
       DESKTOP CARD 3D TILT
       Disabled on touch devices
    ========================= */

    const supportsFinePointer =
        window.matchMedia("(hover: hover)").matches &&
        window.matchMedia("(pointer: fine)").matches;

    if (supportsFinePointer) {

        const tiltCards = document.querySelectorAll(
            ".about-card, .academic-card, .event-card, .contact-card, .gallery-item"
        );

        tiltCards.forEach((card) => {

            let tiltFrame = null;
            let lastEvent = null;

            const resetCard = () => {

                if (tiltFrame) {
                    cancelAnimationFrame(tiltFrame);
                    tiltFrame = null;
                }

                card.style.transform = "";
            };

            card.addEventListener("pointermove", (event) => {

                lastEvent = event;

                if (tiltFrame) return;

                tiltFrame = requestAnimationFrame(() => {

                    if (!lastEvent) {
                        tiltFrame = null;
                        return;
                    }

                    const rect =
                        card.getBoundingClientRect();

                    const x =
                        (lastEvent.clientX - rect.left) /
                        rect.width;

                    const y =
                        (lastEvent.clientY - rect.top) /
                        rect.height;

                    const rotateY =
                        (x - 0.5) * 5;

                    const rotateX =
                        (0.5 - y) * 5;

                    card.style.transform =
                        `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`;

                    tiltFrame = null;
                });
            });

            card.addEventListener(
                "pointerleave",
                resetCard
            );

            card.addEventListener(
                "pointercancel",
                resetCard
            );
        });
    }


    /* =========================
       THREE.JS PARTICLE BACKGROUND
    ========================= */

    const canvas =
        document.getElementById("threeCanvas");

    if (
        canvas &&
        typeof THREE !== "undefined"
    ) {

        let scene;
        let camera;
        let renderer;
        let particles;
        let animationFrame;

        let isPageVisible =
            !document.hidden;

        const isMobile =
            window.innerWidth <= 768;

        /*
         * Reduced particles for mobile.
         * This prevents unnecessary GPU/CPU load.
         */
        const particleCount =
            isMobile ? 220 : 900;

        try {

            scene = new THREE.Scene();

            camera = new THREE.PerspectiveCamera(
                75,
                window.innerWidth / window.innerHeight,
                0.1,
                1000
            );

            camera.position.z = 5;

            renderer = new THREE.WebGLRenderer({
                canvas,
                alpha: true,
                antialias: true
            });

            renderer.setPixelRatio(
                Math.min(
                    window.devicePixelRatio || 1,
                    1.35
                )
            );

            renderer.setSize(
                window.innerWidth,
                window.innerHeight
            );


            /* =========================
               PARTICLES
            ========================= */

            const geometry =
                new THREE.BufferGeometry();

            const positions =
                new Float32Array(
                    particleCount * 3
                );

            for (
                let i = 0;
                i < particleCount;
                i++
            ) {

                const index = i * 3;

                positions[index] =
                    (Math.random() - 0.5) * 14;

                positions[index + 1] =
                    (Math.random() - 0.5) * 10;

                positions[index + 2] =
                    (Math.random() - 0.5) * 8;
            }

            geometry.setAttribute(
                "position",
                new THREE.BufferAttribute(
                    positions,
                    3
                )
            );


            const material =
                new THREE.PointsMaterial({
                    size: isMobile ? 0.025 : 0.035,
                    transparent: true,
                    opacity: 0.55,
                    depthWrite: false
                });

            particles =
                new THREE.Points(
                    geometry,
                    material
                );

            scene.add(particles);


            /* =========================
               POINTER
            ========================= */

            let pointerX = 0;
            let pointerY = 0;

            const handlePointerMove = (event) => {

                pointerX =
                    (event.clientX /
                        window.innerWidth -
                        0.5) * 2;

                pointerY =
                    (event.clientY /
                        window.innerHeight -
                        0.5) * 2;
            };

            if (!isMobile) {
                window.addEventListener(
                    "pointermove",
                    handlePointerMove,
                    { passive: true }
                );
            }


            /* =========================
               RESIZE
            ========================= */

            const resize = () => {

                if (!camera || !renderer) return;

                camera.aspect =
                    window.innerWidth /
                    window.innerHeight;

                camera.updateProjectionMatrix();

                renderer.setSize(
                    window.innerWidth,
                    window.innerHeight
                );

                renderer.setPixelRatio(
                    Math.min(
                        window.devicePixelRatio || 1,
                        1.35
                    )
                );
            };

            window.addEventListener(
                "resize",
                resize,
                { passive: true }
            );


            /* =========================
               ANIMATION
            ========================= */

            const animate = () => {

                if (!isPageVisible) {
                    animationFrame = null;
                    return;
                }

                if (particles) {

                    particles.rotation.y +=
                        isMobile
                            ? 0.00035
                            : 0.0007;

                    particles.rotation.x +=
                        isMobile
                            ? 0.00012
                            : 0.00025;

                    if (!isMobile) {

                        particles.rotation.y +=
                            pointerX * 0.0008;

                        particles.rotation.x +=
                            pointerY * 0.0004;
                    }
                }

                renderer.render(
                    scene,
                    camera
                );

                animationFrame =
                    requestAnimationFrame(
                        animate
                    );
            };

            animate();


            /* =========================
               PAUSE WHEN TAB HIDDEN
            ========================= */

            document.addEventListener(
                "visibilitychange",
                () => {

                    isPageVisible =
                        !document.hidden;

                    if (
                        isPageVisible &&
                        !animationFrame
                    ) {
                        animate();
                    }
                }
            );

        } catch (error) {

            console.warn(
                "Three.js initialization failed:",
                error
            );

            canvas.style.display = "none";
        }
    }


    /* =========================
       REDUCED MOTION SUPPORT
    ========================= */

    const reducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

    if (reducedMotion.matches) {

        document
            .querySelectorAll(
                ".motion-reveal"
            )
            .forEach((element) => {
                element.classList.add(
                    "is-visible"
                );
            });
    }
});
