document.addEventListener("DOMContentLoaded", () => {
    const loader = document.getElementById("loader");
    const navbar = document.getElementById("navbar");
    const menuBtn = document.getElementById("menuBtn");
    const mobileMenu = document.getElementById("mobileMenu");
    const closeMenu = document.getElementById("closeMenu");
    const year = document.getElementById("year");

    // =========================
    // MOBILE MENU
    // =========================

    const closeMobileMenu = () => {
        if (mobileMenu) {
            mobileMenu.classList.remove("open");
            mobileMenu.setAttribute("aria-hidden", "true");
        }

        if (menuBtn) {
            menuBtn.setAttribute("aria-expanded", "false");
        }

        document.body.classList.remove("menu-open");
    };

    if (menuBtn) {
        menuBtn.addEventListener("click", () => {
            if (mobileMenu) {
                mobileMenu.classList.add("open");
                mobileMenu.setAttribute("aria-hidden", "false");
            }

            menuBtn.setAttribute("aria-expanded", "true");
            document.body.classList.add("menu-open");
        });
    }

    if (closeMenu) {
        closeMenu.addEventListener("click", closeMobileMenu);
    }

    // Close menu when clicking a navigation link
    if (mobileMenu) {
        mobileMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMobileMenu);
        });
    }

    // Close menu using ESC key
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMobileMenu();
        }
    });


    // =========================
    // NAVBAR SCROLL EFFECT
    // =========================

    window.addEventListener(
        "scroll",
        () => {
            if (navbar) {
                navbar.classList.toggle(
                    "scrolled",
                    window.scrollY > 20
                );
            }
        },
        { passive: true }
    );


    // =========================
    // CURRENT YEAR
    // =========================

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // =========================
    // PAGE LOADER
    // =========================

    const hideLoader = () => {
        if (loader) {
            loader.classList.add("loaded");
        }
    };

    if (document.readyState === "complete") {
        setTimeout(hideLoader, 250);
    } else {
        window.addEventListener(
            "load",
            () => {
                setTimeout(hideLoader, 250);
            },
            { once: true }
        );

        // Safety fallback so loader never stays permanently
        setTimeout(hideLoader, 2500);
    }


    // =========================
    // SCROLL REVEAL ANIMATION
    // =========================

    const revealItems = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealItems.forEach(item => {
            observer.observe(item);
        });

    } else {

        // Fallback for older browsers
        revealItems.forEach(item => {
            item.classList.add("visible");
        });

    }


    // =========================
    // SCHOOL IMAGE CHECK
    // =========================

    const heroPhoto = document.querySelector(".hero-photo");

    const campusImages =
        document.querySelectorAll(
            'img[src*="school-campus.jpg"]'
        );

    const testImage = new Image();

    testImage.onload = () => {

        if (heroPhoto) {
            heroPhoto.classList.add("image-ready");
        }

    };

    testImage.onerror = () => {

        // Fallback background if image is missing
        if (heroPhoto) {
            heroPhoto.style.backgroundImage =
                "linear-gradient(135deg,#650810,#2b0307)";
        }

        campusImages.forEach(img => {
            img.style.display = "none";
        });

    };

    // IMPORTANT:
    // This image must exist at:
    // images/school-campus.jpg

    testImage.src = "images/school-campus.jpg";

});
