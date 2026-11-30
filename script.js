const slides = Array.from(document.querySelectorAll(".slide"));
const dots = Array.from(document.querySelectorAll(".slider-dot"));
let activeSlide = 0;

function showSlide(index) {
  activeSlide = (index + slides.length) % slides.length;

  slides.forEach((slide, slideIndex) => {
    const isActive = slideIndex === activeSlide;
    slide.classList.toggle("is-active", isActive);
    slide.setAttribute("aria-hidden", String(!isActive));
  });

  dots.forEach((dot, dotIndex) => {
    const isActive = dotIndex === activeSlide;
    dot.classList.toggle("is-active", isActive);
    if (isActive) {
      dot.setAttribute("aria-current", "true");
    } else {
      dot.removeAttribute("aria-current");
    }
  });
}

document.querySelectorAll(".slider-arrow").forEach((button) => {
  button.addEventListener("click", () => {
    showSlide(activeSlide + Number(button.dataset.direction));
  });
});

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => showSlide(index));
});

slides.forEach((slide) => {
  const image = slide.querySelector("img");
  image.addEventListener("load", () => slide.classList.add("has-image"));
  image.addEventListener("error", () => slide.classList.remove("has-image"));
  if (image.complete && image.naturalWidth > 0) {
    slide.classList.add("has-image");
  }
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
showSlide(0);
