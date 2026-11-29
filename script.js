document.addEventListener("DOMContentLoaded", () => {
    const loader = document.getElementById("loader");
    const navbar = document.getElementById("navbar");
    const menuBtn = document.getElementById("menuBtn");
    const mobileMenu = document.getElementById("mobileMenu");
    const closeMenu = document.getElementById("closeMenu");
    const year = document.getElementById("year");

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
        if (event.key === "Escape") closeMobileMenu();
    });

    window.addEventListener("scroll", () => {
        navbar?.classList.toggle("scrolled", window.scrollY > 20);
    }, { passive: true });

    if (year) year.textContent = new Date().getFullYear();

    // Never leave the visitor stuck behind a loader.
    const hideLoader = () => loader?.classList.add("loaded");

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

    // Smooth reveal animation, with an automatic fallback for unsupported observers.
    const revealItems = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealItems.forEach(item => observer.observe(item));
    } else {
        revealItems.forEach(item => item.classList.add("visible"));
    }

    // Protect the hero image from a broken asset path.
    const heroPhoto = document.querySelector(".hero-photo");
    const campusImages = document.querySelectorAll(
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

    testImage.src = "images/school-campus.jpg";

    // Original-style 3D parallax/tilt effect.
    // Disabled on touch devices for smoother scrolling.
    const hero = document.querySelector(".hero");
    const heroPhotoLayer = document.querySelector(".hero-photo");
    const heroContentLayer = document.querySelector(".hero-content");
    const orbs = document.querySelectorAll(
        ".hero-3d .orb, .hero-3d .ring"
    );

    if (
        hero &&
        window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
        hero.addEventListener("pointermove", event => {
            const rect = hero.getBoundingClientRect();

            const x =
                (event.clientX - rect.left) / rect.width - 0.5;

            const y =
                (event.clientY - rect.top) / rect.height - 0.5;

            if (heroPhotoLayer) {
                heroPhotoLayer.style.transform =
                    `translate3d(${x * -12}px, ${y * -8}px, -18px) scale(1.06)`;
            }

            if (heroContentLayer) {
                heroContentLayer.style.transform =
                    `translate3d(${x * 10}px, ${y * 7}px, 35px) rotateY(${x * 2.5}deg) rotateX(${y * -2}deg)`;
            }

            orbs.forEach((orb, index) => {
                const depth = 8 + index * 7;

                orb.style.marginLeft = `${x * depth}px`;
                orb.style.marginTop = `${y * depth}px`;
            });
        });

        hero.addEventListener("pointerleave", () => {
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
        });
    }

    // Gallery lightbox
    const galleryItems = Array.from(
        document.querySelectorAll(".gallery-item")
    );

    const lightbox = document.getElementById("galleryLightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxClose = document.getElementById("lightboxClose");
    const lightboxPrev = document.getElementById("lightboxPrev");
    const lightboxNext = document.getElementById("lightboxNext");

    let galleryIndex = 0;

    const showGalleryImage = index => {
        if (!galleryItems.length || !lightbox || !lightboxImage) {
            return;
        }

        galleryIndex =
            (index + galleryItems.length) % galleryItems.length;

        const item = galleryItems[galleryIndex];
        const image = item.querySelector("img");
        const caption = item.querySelector("figcaption");

        if (!image) return;

        lightboxImage.src = image.src;
        lightboxImage.alt =
            image.alt || "School campus photo";

        if (lightboxCaption) {
            lightboxCaption.textContent = caption
                ? caption.textContent
                    .replace("View photo", "")
                    .trim()
                : "";
        }

        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.classList.add("lightbox-open");
    };

    const closeGallery = () => {
        if (!lightbox) return;

        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.classList.remove("lightbox-open");
    };

    galleryItems.forEach((item, index) => {
        item.addEventListener("click", () => {
            showGalleryImage(index);
        });
    });

    if (lightboxClose) {
        lightboxClose.addEventListener("click", closeGallery);
    }

    if (lightboxPrev) {
        lightboxPrev.addEventListener("click", () => {
            showGalleryImage(galleryIndex - 1);
        });
    }

    if (lightboxNext) {
        lightboxNext.addEventListener("click", () => {
            showGalleryImage(galleryIndex + 1);
        });
    }

    if (lightbox) {
        lightbox.addEventListener("click", event => {
            if (event.target === lightbox) {
                closeGallery();
            }
        });
    }

    document.addEventListener("keydown", event => {
        if (!lightbox || !lightbox.classList.contains("open")) {
            return;
        }

        if (event.key === "Escape") {
            closeGallery();
        }

        if (event.key === "ArrowLeft") {
            showGalleryImage(galleryIndex - 1);
        }

        if (event.key === "ArrowRight") {
            showGalleryImage(galleryIndex + 1);
        }
    });
});


// ===== School portal interactions =====

const loginModal = document.getElementById("loginModal");
const loginRole = document.getElementById("loginRole");
const loginTitle = document.getElementById("loginTitle");
const loginClose = document.getElementById("loginClose");
const loginStatus = document.getElementById("loginStatus");

const openLogin = role => {
    if (!loginModal) return;

    const principal = role === "principal";

    loginRole.textContent = principal
        ? "PRINCIPAL LOGIN"
        : "STAFF LOGIN";

    loginTitle.textContent = principal
        ? "Principal Portal"
        : "Staff Portal";

    loginStatus.textContent = "";

    loginModal.classList.add("open");
    loginModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("menu-open");
};

const closeLogin = () => {
    if (!loginModal) return;

    loginModal.classList.remove("open");
    loginModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("menu-open");
};

document.querySelectorAll("[data-login]").forEach(button => {
    button.addEventListener("click", () => {
        openLogin(button.dataset.login);
    });
});

if (loginClose) {
    loginClose.addEventListener("click", closeLogin);
}

if (loginModal) {
    loginModal
        .querySelectorAll("[data-login-close]")
        .forEach(el => {
            el.addEventListener("click", closeLogin);
        });
}

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeLogin();
    }
});

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", event => {
        event.preventDefault();

        if (loginStatus) {
            loginStatus.textContent =
                "Portal interface ready. Connect this form to your secure school backend/Firebase authentication for real login.";
        }
    });
}

const admissionForm = document.getElementById("admissionForm");

if (admissionForm) {
    admissionForm.addEventListener("submit", event => {
        event.preventDefault();

        const status =
            document.getElementById("admissionStatus");

        if (status) {
            status.textContent =
                "Thank you. Your enquiry has been prepared. Connect this form to your school email/Firebase/Formspree endpoint to receive submissions.";
        }

        admissionForm.reset();
    });
}
