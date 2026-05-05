document.addEventListener("DOMContentLoaded", () => {
    const sliderEl = document.querySelector(".showcase__slider");
    const lightbox = document.getElementById("lightbox");
    const lightboxImage = lightbox ? lightbox.querySelector(".lightbox__image") : null;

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
