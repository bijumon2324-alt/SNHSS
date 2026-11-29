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
        mobileMenu?.classList.remove("open");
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

    mobileMenu?.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMobileMenu();
        }
    });


    /* =========================
       NAVBAR SCROLL
    ========================= */

    window.addEventListener("scroll", () => {
        navbar?.classList.toggle(
            "scrolled",
            window.scrollY > 20
        );
    }, { passive: true });


    /* =========================
       YEAR
    ========================= */

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    /* =========================
       LOADER
    ========================= */

    const hideLoader = () => {
        loader?.classList.add("loaded");
    };

    if (document.readyState === "complete") {
        setTimeout(hideLoader, 250);
    } else {
        window.addEventListener(
            "load",
            () => setTimeout(hideLoader, 250),
            { once: true }
        );

        setTimeout(hideLoader, 2500);
    }


    /* =========================
       OLD REVEAL SUPPORT
    ========================= */

    const revealItems =
        document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const observer =
            new IntersectionObserver(entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);
                    }

                });

            }, {
                threshold: 0.12
            });

        revealItems.forEach(item =>
            observer.observe(item)
        );

    } else {

        revealItems.forEach(item =>
            item.classList.add("visible")
        );

    }


    /* =========================
       HERO IMAGE SAFETY
    ========================= */

    const heroPhoto =
        document.querySelector(".hero-photo");

    const campusImages =
        document.querySelectorAll(
            'img[src*="school-campus.jpg"]'
        );

    const testImage = new Image();

    testImage.onload = () => {
        heroPhoto?.classList.add("image-ready");
    };

    testImage.onerror = () => {

        if (heroPhoto) {
            heroPhoto.style.backgroundImage =
                "linear-gradient(135deg,#650810,#2b0307)";
        }

        campusImages.forEach(img => {
            img.style.display = "none";
        });

    };

    testImage.src =
        "images/school-campus.jpg";


    /* =========================
       HERO 3D PARALLAX
    ========================= */

    const hero =
        document.querySelector(".hero");

    const heroPhotoLayer =
        document.querySelector(".hero-photo");

    const heroContentLayer =
        document.querySelector(".hero-content");

    const orbs =
        document.querySelectorAll(
            ".hero-3d .orb, .hero-3d .ring"
        );

    if (
        hero &&
        window.matchMedia(
            "(hover: hover) and (pointer: fine)"
        ).matches
    ) {

        hero.addEventListener(
            "pointermove",
            event => {

                const rect =
                    hero.getBoundingClientRect();

                const x =
                    (event.clientX - rect.left) /
                    rect.width - 0.5;

                const y =
                    (event.clientY - rect.top) /
                    rect.height - 0.5;


                if (heroPhotoLayer) {

                    heroPhotoLayer.style.transform =
                        `translate3d(${x * -12}px,
                        ${y * -8}px,
                        -18px) scale(1.06)`;

                }


                if (heroContentLayer) {

                    heroContentLayer.style.transform =
                        `translate3d(${x * 10}px,
                        ${y * 7}px,
                        35px)
                        rotateY(${x * 2.5}deg)
                        rotateX(${y * -2}deg)`;

                }


                orbs.forEach((orb, index) => {

                    const depth =
                        8 + index * 7;

                    orb.style.marginLeft =
                        `${x * depth}px`;

                    orb.style.marginTop =
                        `${y * depth}px`;

                });

            }
        );


        hero.addEventListener(
            "pointerleave",
            () => {

                if (heroPhotoLayer) {

                    heroPhotoLayer.style.transform =
                        "translate3d(0,0,-18px) scale(1.06)";

                }

                if (heroContentLayer) {

                    heroContentLayer.style.transform =
                        "translateZ(35px)";

                }

                orbs.forEach(orb => {

                    orb.style.marginLeft = "0px";
                    orb.style.marginTop = "0px";

                });

            }
        );

    }


    /* =========================
       GALLERY LIGHTBOX
    ========================= */

    const galleryItems =
        Array.from(
            document.querySelectorAll(".gallery-item")
        );

    const lightbox =
        document.getElementById("galleryLightbox");

    const lightboxImage =
        document.getElementById("lightboxImage");

    const lightboxCaption =
        document.getElementById("lightboxCaption");

    const lightboxClose =
        document.getElementById("lightboxClose");

    const lightboxPrev =
        document.getElementById("lightboxPrev");

    const lightboxNext =
        document.getElementById("lightboxNext");

    let galleryIndex = 0;


    const showGalleryImage = index => {

        if (
            !galleryItems.length ||
            !lightbox ||
            !lightboxImage
        ) {
            return;
        }

        galleryIndex =
            (index + galleryItems.length) %
            galleryItems.length;

        const item =
            galleryItems[galleryIndex];

        const image =
            item.querySelector("img");

        const caption =
            item.querySelector("figcaption");

        if (!image) return;

        lightboxImage.src =
            image.src;

        lightboxImage.alt =
            image.alt ||
            "School campus photo";


        if (lightboxCaption) {

            lightboxCaption.textContent =
                caption
                    ? caption.textContent
                        .replace("View photo", "")
                        .trim()
                    : "";

        }


        lightbox.classList.add("open");

        lightbox.setAttribute(
            "aria-hidden",
            "false"
        );

        document.body.classList.add(
            "lightbox-open"
        );

    };


    const closeGallery = () => {

        if (!lightbox) return;

        lightbox.classList.remove("open");

        lightbox.setAttribute(
            "aria-hidden",
            "true"
        );

        document.body.classList.remove(
            "lightbox-open"
        );

    };


    galleryItems.forEach(
        (item, index) => {

            item.addEventListener(
                "click",
                () => showGalleryImage(index)
            );

        }
    );


    lightboxClose?.addEventListener(
        "click",
        closeGallery
    );

    lightboxPrev?.addEventListener(
        "click",
        () => showGalleryImage(
            galleryIndex - 1
        )
    );

    lightboxNext?.addEventListener(
        "click",
        () => showGalleryImage(
            galleryIndex + 1
        )
    );


    lightbox?.addEventListener(
        "click",
        event => {

            if (event.target === lightbox) {
                closeGallery();
            }

        }
    );


    document.addEventListener(
        "keydown",
        event => {

            if (
                !lightbox ||
                !lightbox.classList.contains("open")
            ) {
                return;
            }

            if (event.key === "Escape") {
                closeGallery();
            }

            if (event.key === "ArrowLeft") {
                showGalleryImage(
                    galleryIndex - 1
                );
            }

            if (event.key === "ArrowRight") {
                showGalleryImage(
                    galleryIndex + 1
                );
            }

        }
    );

});


/* =========================================================
   SCHOOL PORTAL INTERACTIONS
========================================================= */

const loginModal =
    document.getElementById("loginModal");

const loginRole =
    document.getElementById("loginRole");

const loginTitle =
    document.getElementById("loginTitle");

const loginClose =
    document.getElementById("loginClose");

const loginStatus =
    document.getElementById("loginStatus");


const openLogin = role => {

    if (!loginModal) return;

    const principal =
        role === "principal";

    if (loginRole) {
        loginRole.textContent =
            principal
                ? "PRINCIPAL LOGIN"
                : "STAFF LOGIN";
    }

    if (loginTitle) {
        loginTitle.textContent =
            principal
                ? "Principal Portal"
                : "Staff Portal";
    }

    if (loginStatus) {
        loginStatus.textContent = "";
    }

    loginModal.classList.add("open");

    loginModal.setAttribute(
        "aria-hidden",
        "false"
    );

    document.body.classList.add(
        "menu-open"
    );

};


const closeLogin = () => {

    if (!loginModal) return;

    loginModal.classList.remove("open");

    loginModal.setAttribute(
        "aria-hidden",
        "true"
    );

    document.body.classList.remove(
        "menu-open"
    );

};


document.querySelectorAll(
    "[data-login]"
).forEach(button => {

    button.addEventListener(
        "click",
        () => openLogin(
            button.dataset.login
        )
    );

});


loginClose?.addEventListener(
    "click",
    closeLogin
);


loginModal?.querySelectorAll(
    "[data-login-close]"
).forEach(el => {

    el.addEventListener(
        "click",
        closeLogin
    );

});


document.addEventListener(
    "keydown",
    event => {

        if (event.key === "Escape") {
            closeLogin();
        }

    }
);


/* =========================
   LOGIN FORM
========================= */

const loginForm =
    document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();

            if (loginStatus) {

                loginStatus.textContent =
                    "Portal interface ready. Connect this form to your secure school backend/Firebase authentication for real login.";

            }

        }
    );

}


/* =========================
   ADMISSION FORM
========================= */

const admissionForm =
    document.getElementById(
        "admissionForm"
    );

if (admissionForm) {

    admissionForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();

            const status =
                document.getElementById(
                    "admissionStatus"
                );

            if (status) {

                status.textContent =
                    "Thank you. Your enquiry has been prepared. Connect this form to your school email/Firebase/Formspree endpoint to receive submissions.";

            }

            admissionForm.reset();

        }
    );

}


/* =========================================================
   PREMIUM SCHOOL ANIMATION ENGINE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const reduceMotion =
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;


        /* =========================
           SCROLL PROGRESS
        ========================= */

        const progress =
            document.createElement("div");

        progress.className =
            "scroll-progress";

        document.body.appendChild(
            progress
        );


        const updateProgress = () => {

            const max =
                document.documentElement
                    .scrollHeight -
                window.innerHeight;

            const value =
                max > 0
                    ? (window.scrollY / max) * 100
                    : 0;

            progress.style.width =
                `${value}%`;

        };


        window.addEventListener(
            "scroll",
            updateProgress,
            { passive: true }
        );

        updateProgress();


        /* =========================
           SCROLL REVEALS
        ========================= */

        const revealTargets =
            document.querySelectorAll(
                ".section-heading, " +
                ".about-grid, " +
                ".academic-card, " +
                ".stat, " +
                ".event-card, " +
                ".gallery-item, " +
                ".cta-inner, " +
                ".contact-card, " +
                ".map-box"
            );


        revealTargets.forEach(
            (el, index) => {

                el.classList.add(
                    "motion-reveal"
                );

                el.style.setProperty(
                    "--reveal-delay",
                    `${Math.min(index % 4, 3) * 90}ms`
                );

            }
        );


        if (
            reduceMotion ||
            !("IntersectionObserver" in window)
        ) {

            revealTargets.forEach(
                el =>
                    el.classList.add(
                        "is-visible"
                    )
            );

        } else {

            const revealObserver =
                new IntersectionObserver(
                    entries => {

                        entries.forEach(
                            entry => {

                                if (
                                    entry.isIntersecting
                                ) {

                                    entry.target.classList.add(
                                        "is-visible"
                                    );

                                    revealObserver.unobserve(
                                        entry.target
                                    );

                                }

                            }
                        );

                    },
                    {
                        threshold: 0.12,
                        rootMargin:
                            "0px 0px -50px 0px"
                    }
                );


            revealTargets.forEach(
                el =>
                    revealObserver.observe(el)
            );

        }


        /* =========================
           ACTIVE NAVIGATION
        ========================= */

        const sections =
            [
                ...document.querySelectorAll(
                    "main section[id]"
                )
            ];


        const navLinks =
            [
                ...document.querySelectorAll(
                    ".desktop-nav a, .mobile-menu a"
                )
            ];


        if (
            "IntersectionObserver" in window
        ) {

            const navObserver =
                new IntersectionObserver(
                    entries => {

                        entries.forEach(
                            entry => {

                                if (
                                    !entry.isIntersecting
                                ) {
                                    return;
                                }


                                navLinks.forEach(
                                    link => {

                                        link.classList.toggle(
                                            "active",
                                            link.getAttribute(
                                                "href"
                                            ) ===
                                            `#${entry.target.id}`
                                        );

                                    }
                                );

                            }
                        );

                    },
                    {
                        rootMargin:
                            "-35% 0px -55% 0px",
                        threshold: 0
                    }
                );


            sections.forEach(
                section =>
                    navObserver.observe(section)
            );

        }


        /* =========================
           ANIMATED COUNTERS
        ========================= */

        const counters =
            document.querySelectorAll(
                ".stat strong[data-target]"
            );


        const animateCounter = el => {

            const target =
                Number(
                    el.dataset.target || 0
                );


            if (reduceMotion) {

                el.textContent =
                    target;

                return;

            }


            const start =
                performance.now();

            const duration =
                1200;


            const tick = now => {

                const progressValue =
                    Math.min(
                        (now - start) /
                        duration,
                        1
                    );


                const eased =
                    1 -
                    Math.pow(
                        1 - progressValue,
                        3
                    );


                el.textContent =
                    Math.round(
                        target * eased
                    );


                if (
                    progressValue < 1
                ) {

                    requestAnimationFrame(
                        tick
                    );

                }

            };


            requestAnimationFrame(
                tick
            );

        };


        if (
            "IntersectionObserver" in window &&
            counters.length
        ) {

            const counterObserver =
                new IntersectionObserver(
                    entries => {

                        entries.forEach(
                            entry => {

                                if (
                                    entry.isIntersecting
                                ) {

                                    animateCounter(
                                        entry.target
                                    );

                                    counterObserver.unobserve(
                                        entry.target
                                    );

                                }

                            }
                        );

                    },
                    {
                        threshold: 0.6
                    }
                );


            counters.forEach(
                counter =>
                    counterObserver.observe(counter)
            );

        } else {

            counters.forEach(
                animateCounter
            );

        }


        /* =========================
           3D CARD TILT
        ========================= */

        if (
            !reduceMotion &&
            window.matchMedia(
                "(hover:hover) and (pointer:fine)"
            ).matches
        ) {

            document.querySelectorAll(
                ".about-card, " +
                ".academic-card, " +
                ".event-card, " +
                ".contact-card, " +
                ".gallery-item"
            ).forEach(card => {

                card.addEventListener(
                    "pointermove",
                    event => {

                        const rect =
                            card.getBoundingClientRect();

                        const x =
                            (event.clientX -
                                rect.left) /
                            rect.width -
                            0.5;

                        const y =
                            (event.clientY -
                                rect.top) /
                            rect.height -
                            0.5;


                        card.style.transform =
                            `perspective(900px)
                            rotateX(${y * -5}deg)
                            rotateY(${x * 5}deg)
                            translateY(-8px)
                            scale(1.01)`;

                    }
                );


                card.addEventListener(
                    "pointerleave",
                    () => {

                        card.style.transform =
                            "";

                    }
                );

            });

        }


        /* =========================
           THREE.JS PARTICLES
        ========================= */

        const canvas =
            document.getElementById(
                "threeCanvas"
            );


        if (
            canvas &&
            !reduceMotion &&
            typeof THREE !== "undefined"
        ) {

            try {

                const scene =
                    new THREE.Scene();


                const camera =
                    new THREE.PerspectiveCamera(
                        60,
                        1,
                        0.1,
                        1000
                    );


                camera.position.z =
                    8;


                const renderer =
                    new THREE.WebGLRenderer(
                        {
                            canvas,
                            alpha: true,
                            antialias: true,
                            powerPreference:
                                "high-performance"
                        }
                    );


                renderer.setPixelRatio(
                    Math.min(
                        window.devicePixelRatio || 1,
                        1.6
                    )
                );


                const isMobile =
                    window.matchMedia(
                        "(max-width:700px)"
                    ).matches;


                const count =
                    isMobile
                        ? 450
                        : 900;


                const positions =
                    new Float32Array(
                        count * 3
                    );


                const base =
                    new Float32Array(
                        count * 3
                    );


                for (
                    let i = 0;
                    i < count;
                    i++
                ) {

                    const i3 =
                        i * 3;


                    const radius =
                        3.5 +
                        Math.random() * 5.5;


                    const angle =
                        Math.random() *
                        Math.PI *
                        2;


                    positions[i3] =
                        Math.cos(angle) *
                        radius;


                    positions[i3 + 1] =
                        (Math.random() - 0.5) *
                        6;


                    positions[i3 + 2] =
                        (Math.random() - 0.5) *
                        6;


                    base[i3] =
                        positions[i3];

                    base[i3 + 1] =
                        positions[i3 + 1];

                    base[i3 + 2] =
                        positions[i3 + 2];

                }


                const geometry =
                    new THREE.BufferGeometry();


                geometry.setAttribute(
                    "position",
                    new THREE.BufferAttribute(
                        positions,
                        3
                    )
                );


                const material =
                    new THREE.PointsMaterial(
                        {
                            color: 0xd4af37,
                            size:
                                isMobile
                                    ? 0.025
                                    : 0.035,
                            transparent: true,
                            opacity: 0.48,
                            depthWrite: false,
                            blending:
                                THREE.AdditiveBlending
                        }
                    );


                const particles =
                    new THREE.Points(
                        geometry,
                        material
                    );


                scene.add(
                    particles
                );


                const clock =
                    new THREE.Clock();


                const pointer = {
                    x: 0,
                    y: 0
                };


                window.addEventListener(
                    "pointermove",
                    event => {

                        pointer.x =
                            (
                                event.clientX /
                                window.innerWidth -
                                0.5
                            ) * 2;


                        pointer.y =
                            (
                                event.clientY /
                                window.innerHeight -
                                0.5
                            ) * 2;

                    },
                    { passive: true }
                );


                const resize = () => {

                    const rect =
                        canvas.getBoundingClientRect();

                    const width =
                        Math.max(
                            1,
                            rect.width
                        );

                    const height =
                        Math.max(
                            1,
                            rect.height
                        );


                    camera.aspect =
                        width / height;

                    camera.updateProjectionMatrix();


                    renderer.setSize(
                        width,
                        height,
                        false
                    );

                };


                window.addEventListener(
                    "resize",
                    resize
                );


                resize();


                const animate = () => {

                    const t =
                        clock.getElapsedTime();


                    particles.rotation.y =
                        t * 0.018 +
                        pointer.x * 0.035;


                    particles.rotation.x =
                        Math.sin(
                            t * 0.18
                        ) * 0.035 +
                        pointer.y * 0.02;


                    const pos =
                        geometry
                            .attributes
                            .position
                            .array;


                    for (
                        let i = 0;
                        i < count;
                        i++
                    ) {

                        const i3 =
                            i * 3;


                        pos[i3 + 1] =
                            base[i3 + 1] +
                            Math.sin(
                                t * 0.35 +
                                i * 0.013
                            ) * 0.045;

                    }


                    geometry
                        .attributes
                        .position
                        .needsUpdate = true;


                    renderer.render(
                        scene,
                        camera
                    );


                    requestAnimationFrame(
                        animate
                    );

                };


                animate();

            } catch (error) {

                console.warn(
                    "School 3D animation disabled:",
                    error
                );

            }

        }

    }
);
