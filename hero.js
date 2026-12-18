(() => {
  const hero = document.querySelector(".hero");
  const slides = [...hero.querySelectorAll(".hero-slide")];
  const controls = hero.querySelector(".hero-controls");
  const counter = hero.querySelector("#hero-count");
  const toggle = hero.querySelector("[data-hero-toggle]");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let index = 0;
  let timer;
  let visible = true;
  let playing = !reduced.matches;

  function showSlide(next) {
    slides[index].classList.remove("is-active");
    index = (next + slides.length) % slides.length;
    slides[index].classList.add("is-active");
    counter.textContent = (index + 1) + " / " + slides.length;
  }

  function schedule() {
    clearTimeout(timer);
    if (!playing || !visible || document.hidden) return;
    timer = setTimeout(() => {
      showSlide(index + 1);
      schedule();
    }, 5000);
  }

  function setPlayback(active) {
    playing = active;
    const label = active ? "Pausar fotos" : "Reproduzir fotos";
    toggle.textContent = active ? "Ⅱ" : "▶";
    toggle.title = label;
    toggle.setAttribute("aria-label", label);
    schedule();
  }

  hero.querySelector("[data-hero-prev]").addEventListener("click", () => {
    showSlide(index - 1);
    schedule();
  });
  hero.querySelector("[data-hero-next]").addEventListener("click", () => {
    showSlide(index + 1);
    schedule();
  });
  toggle.addEventListener("click", () => setPlayback(!playing));
  document.addEventListener("visibilitychange", schedule);
  reduced.addEventListener("change", (event) => setPlayback(!event.matches));

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .35;
      schedule();
    }, { threshold: .35 }).observe(hero);
  }
  controls.hidden = false;
  setPlayback(playing);
})();

/* One scroll position drives the chapter; scrolling back replays it in reverse. */
(() => {
  const hero = document.querySelector(".hero");
  const stage = hero.querySelector(".hero-stage");
  const scene = hero.querySelector(".hero-cinema");
  const openingContent = hero.querySelector(".hero-layout");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let request = 0;
  let previous = -1;

  function ease(value, start, end) {
    const t = Math.min(1, Math.max(0, (value - start) / (end - start)));
    return t * t * (3 - 2 * t);
  }

  function render() {
    request = 0;
    const top = parseFloat(getComputedStyle(stage).top) || 0;
    const distance = Math.max(1, hero.offsetHeight - stage.offsetHeight);
    const progress = Math.min(1, Math.max(0, (top - hero.getBoundingClientRect().top) / distance));
    if (progress === previous) return;
    previous = progress;

    const opening = ease(progress, .03, .32);
    const rise = ease(progress, .09, .34);
    const expand = ease(progress, .28, .52);
    const pullback = ease(progress, .72, .94);
    const detail = ease(progress, .43, .58) * (1 - ease(progress, .71, .81));
    const cta = ease(progress, .79, .93);
    const inset = 1 - expand + pullback * .48;

    stage.style.setProperty("--opening-alpha", 1 - opening);
    stage.style.setProperty("--opening-scale", 1 + opening * .08);
    stage.style.setProperty("--opening-y", (-opening * 20) + "px");
    stage.style.setProperty("--scene-alpha", rise);
    stage.style.setProperty("--scene-y", ((1 - rise) * 27) + "%");
    stage.style.setProperty("--scene-inset-x", (inset * 23) + "%");
    stage.style.setProperty("--scene-inset-y", (inset * 15) + "%");
    stage.style.setProperty("--scene-corner", (inset * 24) + "px");
    stage.style.setProperty("--scene-image-scale", 1.12 - expand * .12 + pullback * .08);
    stage.style.setProperty("--scene-shade", .38 + detail * .45 + cta * .2);
    stage.style.setProperty("--detail-alpha", detail);
    stage.style.setProperty("--detail-y", ((1 - detail) * 18) + "px");
    stage.style.setProperty("--cta-alpha", cta);
    stage.style.setProperty("--cta-y", ((1 - cta) * 20) + "px");
    openingContent.inert = opening > .9 && !openingContent.contains(document.activeElement);
    scene.inert = cta < .55;
    scene.setAttribute("aria-hidden", String(scene.inert));
  }

  function schedule() {
    if (!reduced.matches && !request) request = requestAnimationFrame(render);
  }

  function configure() {
    hero.classList.toggle("is-cinematic", !reduced.matches);
    if (reduced.matches) {
      cancelAnimationFrame(request);
      request = 0;
      previous = -1;
      stage.removeAttribute("style");
      openingContent.inert = false;
      scene.inert = true;
      scene.setAttribute("aria-hidden", "true");
    } else {
      schedule();
    }
  }

  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", schedule, { passive: true });
  reduced.addEventListener("change", configure);
  configure();
})();

