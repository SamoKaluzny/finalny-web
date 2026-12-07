const currentPage = window.location.pathname.split("/").pop() || "index.html";

const navLinks = document.querySelectorAll(".main-nav a");

navLinks.forEach(link => {
    const linkPage = link.getAttribute("href").split("/").pop();

    if (linkPage === currentPage) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
    }
});

// COMMUNITY CATEGORY FILTERS

const categoryButtons = document.querySelectorAll(".category-button");
const communityCards = document.querySelectorAll(".community-card");
const galleryTrack = document.querySelector(".gallery-track");
const galleryWindow = document.querySelector(".gallery-window");
const prevButton = document.querySelector(".gallery-prev");
const nextButton = document.querySelector(".gallery-next");

let galleryIndex = 0;

function updateGallery() {
    if (!galleryTrack || !galleryWindow) return;

    const visibleCards = [...communityCards].filter(
        card => !card.classList.contains("hidden")
    );

    const firstCard = visibleCards[0];

    if (!firstCard) return;

    const cardWidth = firstCard.offsetWidth;
    const gap = parseFloat(getComputedStyle(galleryTrack).gap) || 0;
    const step = cardWidth + gap;

    const visibleCount = Math.max(
        1,
        Math.floor((galleryWindow.clientWidth + gap) / step)
    );

    const maxIndex = Math.max(0, visibleCards.length - visibleCount);

    galleryIndex = Math.min(galleryIndex, maxIndex);

    galleryTrack.style.transform =
        `translateX(-${galleryIndex * step}px)`;

    prevButton.disabled = galleryIndex === 0;
    nextButton.disabled = galleryIndex >= maxIndex;
}


// FILTER CATEGORIES

categoryButtons.forEach(button => {
    button.addEventListener("click", () => {

        const selectedCategory = button.dataset.filter;

        categoryButtons.forEach(category => {
            category.classList.remove("active");
        });

        button.classList.add("active");

        communityCards.forEach(card => {

            const cardCategory = card.dataset.category;

            if (
                selectedCategory === "all" ||
                cardCategory === selectedCategory
            ) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }

        });

        galleryIndex = 0;
        updateGallery();

    });
});


// GALLERY ARROWS

nextButton.addEventListener("click", () => {
    galleryIndex++;
    updateGallery();
});

prevButton.addEventListener("click", () => {
    galleryIndex--;
    updateGallery();
});


// RESPONSIVE GALLERY

window.addEventListener("resize", updateGallery);

updateGallery();

// ARTWORK LIGHTBOX

const lightbox = document.getElementById("artworkLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.querySelector(".lightbox-close");

const artworkImages = document.querySelectorAll(".lightbox-trigger");

artworkImages.forEach(img => {

    img.style.cursor = "zoom-in";

    img.addEventListener("click", () => {
        lightboxImage.src = img.src;
        lightboxImage.alt = img.alt;
        lightbox.classList.add("active");
    });

});

function closeLightbox() {
    lightbox.classList.remove("active");
    lightboxImage.src = "";
}

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeLightbox();
    }
});


// CLOSE LIGHTBOX

function closeLightbox() {
    lightbox.classList.remove("active");
    lightboxImage.src = "";
}

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});


// CLOSE WITH ESCAPE

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeLightbox();
    }
});

// GUESTBOOK CHARACTER COUNTER

const guestbookMessage = document.getElementById("guestbookMessage");
const guestbookCounter = document.getElementById("guestbookCounter");

if (guestbookMessage && guestbookCounter) {

    guestbookMessage.addEventListener("input", () => {
        guestbookCounter.textContent =
            `${guestbookMessage.value.length}/280`;
    });

}


// GUESTBOOK FORM

const guestbookForm = document.getElementById("guestbookForm");
const guestbookFeedback = document.getElementById("guestbookFeedback");

if (guestbookForm && guestbookFeedback) {

    guestbookForm.addEventListener("submit", event => {

        event.preventDefault();

        guestbookFeedback.textContent =
            "thank you for your message! ♡";

        guestbookFeedback.classList.add("visible");

        guestbookForm.reset();

        if (guestbookCounter) {
            guestbookCounter.textContent = "0/280";
        }

    });

}