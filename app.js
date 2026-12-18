const booking = document.querySelector("#booking");
const form = document.querySelector("#booking-form");
const date = form.elements.data;
const status = document.querySelector("#booking-status");
let opener;

function localDate() {
  const today = new Date();
  return [today.getFullYear(), today.getMonth() + 1, today.getDate()]
    .map((part) => String(part).padStart(2, "0"))
    .join("-");
}

document.querySelectorAll("[data-reserve]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    opener = link;
    date.min = localDate();
    booking.showModal();
  });
});

document.querySelector("#close-booking").addEventListener("click", () => booking.close());
booking.addEventListener("close", () => opener?.focus());

function validateDate() {
  const selected = new Date(date.value + "T12:00:00");
  date.setCustomValidity(selected.getDay() === 1 ? "Escolha um dia de terça a domingo." : "");
}

form.addEventListener("input", () => {
  status.textContent = "";
  validateDate();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  validateDate();
  if (!form.reportValidity()) return;

  const values = new FormData(form);
  const day = date.value.split("-").reverse().join("/");
  const guests = Number(values.get("pessoas"));
  status.textContent = "Simulação concluída para " + guests + (guests === 1 ? " pessoa" : " pessoas") +
    " em " + day + ", às " + values.get("horario") + ". Nenhuma mesa foi reservada.";
});

const gallery = document.querySelector("#gallery-view");
const galleryImage = document.querySelector("#gallery-image");
const galleryCount = document.querySelector("#gallery-count");
const galleryGroups = [".gallery-tile", "[data-dish]"].map((selector) => [...document.querySelectorAll(selector)]);
let galleryLinks = [];
let galleryIndex = 0;
let galleryOpener;

function showGalleryImage(index) {
  galleryIndex = (index + galleryLinks.length) % galleryLinks.length;
  const link = galleryLinks[galleryIndex];
  galleryImage.alt = link.querySelector("img").alt;
  galleryImage.src = link.href;
  galleryCount.textContent = (galleryIndex + 1) + " / " + galleryLinks.length;
}

galleryGroups.forEach((group) => group.forEach((link, index) => {
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    galleryLinks = group;
    galleryOpener = link;
    showGalleryImage(index);
    gallery.showModal();
  });
}));

gallery.querySelector("[data-gallery-close]").addEventListener("click", () => gallery.close());
gallery.querySelector("[data-gallery-prev]").addEventListener("click", () => showGalleryImage(galleryIndex - 1));
gallery.querySelector("[data-gallery-next]").addEventListener("click", () => showGalleryImage(galleryIndex + 1));
gallery.addEventListener("close", () => galleryOpener.focus());
gallery.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showGalleryImage(galleryIndex - 1);
  if (event.key === "ArrowRight") showGalleryImage(galleryIndex + 1);
});




const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const posterTrack = document.querySelector(".poster-track");
const posters = [...posterTrack.querySelectorAll(".poster")];
const posterControls = document.querySelector(".poster-controls");
posterControls.hidden = false;

function movePosters(direction) {
  const step = posters[1].offsetLeft - posters[0].offsetLeft;
  posterTrack.scrollBy({ left: direction * step, behavior: reducedMotion.matches ? "instant" : "smooth" });
}

posterControls.querySelector("[data-poster-prev]").addEventListener("click", () => movePosters(-1));
posterControls.querySelector("[data-poster-next]").addEventListener("click", () => movePosters(1));

if ("IntersectionObserver" in window) {
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      reveal.unobserve(entry.target);
      if (!reducedMotion.matches && entry.boundingClientRect.top >= 0) {
        entry.target.classList.add(entry.target.matches(".poster-section") ? "surface-enter" : "motion-enter");
      }
    });
  }, { rootMargin: "0px 0px -32px" });

  const targets = document.querySelectorAll(
    ".section-title, .house-grid > div, .offer .photo, .menu-spread > section > h3, .dish-photo, " +
    ".salon-grid > *, .gallery-grid, .reviews, .events-grid > *, .poster-heading, .poster-track, " +
    ".faq .menu-grid > div, .visit-grid > div, .poster-section"
  );
  targets.forEach((target) => {
    if (target.matches(".photo, .dish-photo, .gallery-grid")) target.classList.add("motion-image");
    reveal.observe(target);
  });
}



