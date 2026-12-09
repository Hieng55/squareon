export function initGallery() {
  const galleryItems = [...document.querySelectorAll("[data-gallery-item]")];
  if (!galleryItems.length) return;

  const lightbox = document.createElement("div");
  lightbox.className = "gallery-lightbox";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.setAttribute("aria-label", "Nail gallery image viewer");
  lightbox.hidden = true;
  lightbox.innerHTML = `
    <button class="gallery-lightbox__close" type="button" aria-label="Close image viewer">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
    </button>
    <button class="gallery-lightbox__nav gallery-lightbox__nav--prev" type="button" aria-label="Previous image">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
    </button>
    <figure class="gallery-lightbox__figure">
      <img class="gallery-lightbox__image" src="" alt="" />
      <figcaption class="gallery-lightbox__counter" aria-live="polite"></figcaption>
    </figure>
    <button class="gallery-lightbox__nav gallery-lightbox__nav--next" type="button" aria-label="Next image">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
    </button>`;
  document.body.append(lightbox);

  const lightboxImage = lightbox.querySelector(".gallery-lightbox__image");
  const counter = lightbox.querySelector(".gallery-lightbox__counter");
  const closeButton = lightbox.querySelector(".gallery-lightbox__close");
  const previousButton = lightbox.querySelector(".gallery-lightbox__nav--prev");
  const nextButton = lightbox.querySelector(".gallery-lightbox__nav--next");
  let currentIndex = 0;
  let lastFocusedItem = null;
  let touchStartX = 0;

  function showImage(index) {
    currentIndex = (index + galleryItems.length) % galleryItems.length;
    const sourceImage = galleryItems[currentIndex].querySelector("img");
    lightboxImage.src = sourceImage.currentSrc || sourceImage.src;
    lightboxImage.alt = sourceImage.alt;
    counter.textContent = `${currentIndex + 1} / ${galleryItems.length}`;
  }

  function openLightbox(index, trigger) {
    lastFocusedItem = trigger;
    showImage(index);
    lightbox.hidden = false;
    document.body.classList.add("gallery-lightbox-open");
    closeButton.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.classList.remove("gallery-lightbox-open");
    lastFocusedItem?.focus();
  }

  galleryItems.forEach((item, index) => {
    item.addEventListener("click", () => openLightbox(index, item));
  });

  previousButton.addEventListener("click", () => showImage(currentIndex - 1));
  nextButton.addEventListener("click", () => showImage(currentIndex + 1));
  closeButton.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  lightbox.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].clientX;
  }, { passive: true });
  lightbox.addEventListener("touchend", (event) => {
    const distance = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(distance) > 50) showImage(currentIndex + (distance < 0 ? 1 : -1));
  }, { passive: true });

  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showImage(currentIndex - 1);
    if (event.key === "ArrowRight") showImage(currentIndex + 1);
  });
}
