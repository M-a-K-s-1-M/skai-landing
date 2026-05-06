document.addEventListener("DOMContentLoaded", () => {
    const sliderEl = document.querySelector(".showcase__slider");
    const lightbox = document.getElementById("lightbox");
    const lightboxImage = lightbox ? lightbox.querySelector(".lightbox__image") : null;

    const revealSelectors = [
        ".hero",
        ".hero__title",
        ".hero__subtitle",
        ".hero__features__item",
        ".hero__additions__item",
        ".showcase__slider",
        ".showcase__demo-btn",
    ];

    const revealElements = document.querySelectorAll(revealSelectors.join(","));
    revealElements.forEach((element, index) => {
        element.classList.add("reveal");
        element.style.transitionDelay = `${Math.min(index * 80, 600)}ms`;
    });

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) {
                        return;
                    }

                    entry.target.classList.add("reveal--visible");
                    observer.unobserve(entry.target);
                });
            },
            { threshold: 0.2 }
        );

        revealElements.forEach((element) => revealObserver.observe(element));
    } else {
        revealElements.forEach((element) => element.classList.add("reveal--visible"));
    }

    if (!sliderEl || !window.Swiper) {
        return;
    }

    const swiper = new Swiper(sliderEl, {
        centeredSlides: true,
        slideToClickedSlide: true,
        grabCursor: true,
        spaceBetween: 24,
        slidesPerView: "auto",
        speed: 500,
        watchOverflow: true,
    });

    const openLightbox = (src, alt) => {
        if (!lightbox || !lightboxImage) {
            return;
        }
        lightboxImage.src = src;
        lightboxImage.alt = alt || "Просмотр изображения";
        lightbox.classList.add("lightbox--open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    };

    const closeLightbox = () => {
        if (!lightbox) {
            return;
        }
        lightbox.classList.remove("lightbox--open");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    };

    sliderEl.addEventListener("click", (event) => {
        const slide = event.target.closest(".swiper-slide");
        if (!slide || !slide.classList.contains("swiper-slide-active")) {
            return;
        }

        const image = slide.querySelector("img");
        if (image) {
            openLightbox(image.src, image.alt);
        }
    });

    if (lightbox) {
        lightbox.addEventListener("click", (event) => {
            const target = event.target;
            if (target.closest("[data-lightbox-close]")) {
                closeLightbox();
            }
        });
    }

    swiper.on("resize", () => {
        if (lightbox && lightbox.classList.contains("lightbox--open")) {
            lightbox.scrollTop = 0;
        }
    });
});
