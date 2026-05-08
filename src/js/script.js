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
        ".stats__info",
        ".stats__results__title",
        ".stats__results__outcomes li",
        ".stats__results__benefits__item",
        ".stats__demo-btn",
        ".platform__title",
        ".platform__features__item",
        ".api__content",
        ".deployments__title",
        ".deployments__content",
        ".deployments__btn",
        ".data__title",
        ".data__description",
        ".data__features__item",
        ".data__features__item__img-block",
        ".stack",
        ".stack__info",
        ".stack__features__list__item",
        ".stack__support",
        ".form__card",
        ".form__info",
        ".form__fields",
        ".form__submit"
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

    const counterElements = document.querySelectorAll(
        ".stats__results__outcomes__description__percentage"
    );
    const counterDurationMs = 1700;

    const animateCounter = (element) => {
        const targetValue = Number(element.dataset.target || element.textContent.trim());
        const startValue = Number(element.dataset.start || 0);

        if (!Number.isFinite(targetValue)) {
            return;
        }

        const numberNode = Array.from(element.childNodes).find(
            (node) => node.nodeType === Node.TEXT_NODE
        );

        if (!numberNode) {
            element.insertBefore(document.createTextNode(""), element.firstChild);
        }

        const textNode =
            numberNode ||
            Array.from(element.childNodes).find(
                (node) => node.nodeType === Node.TEXT_NODE
            );

        const startTime = performance.now();

        const step = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / counterDurationMs, 1);
            const easedProgress =
                progress < 0.5
                    ? 2 * progress * progress
                    : 1 - Math.pow(-2 * progress + 2, 2) / 2;

            const currentValue = Math.round(
                startValue + (targetValue - startValue) * easedProgress
            );

            if (textNode) {
                textNode.textContent = String(currentValue);
            }

            if (progress < 1) {
                requestAnimationFrame(step);
            }
        };

        requestAnimationFrame(step);
    };

    if ("IntersectionObserver" in window && counterElements.length > 0) {
        const counterObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) {
                        return;
                    }

                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                });
            },
            { threshold: 0.3 }
        );

        counterElements.forEach((element) => counterObserver.observe(element));
    }

    const platformItems = Array.from(
        document.querySelectorAll(".platform__features__item")
    );

    if (platformItems.length > 0) {
        platformItems.forEach((item) =>
            item.classList.add("platform__features__item--sticky")
        );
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
