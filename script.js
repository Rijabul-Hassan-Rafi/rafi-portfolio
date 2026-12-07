const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

document.querySelectorAll("#navLinks a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();



/* ===== Automatic Profile Image Slider + Dots ===== */

document.addEventListener("DOMContentLoaded", function () {

    const slides = document.querySelectorAll(
        ".profile-slider .slide"
    );

    const dots = document.querySelectorAll(
        ".profile-slider .dot"
    );

    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {

        slides.forEach(slide => slide.classList.remove("active"));
        dots.forEach(dot => dot.classList.remove("active"));

        currentSlide = index;

        slides[currentSlide].classList.add("active");
        dots[currentSlide].classList.add("active");
    }

    function nextSlide() {
        let next = (currentSlide + 1) % slides.length;
        showSlide(next);
    }

    function startSlider() {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 3000);
    }

    if (slides.length > 0 && dots.length === slides.length) {

        dots.forEach((dot, index) => {
            dot.addEventListener("click", function () {
                showSlide(index);
                startSlider();
            });
        });

        showSlide(0);
        startSlider();
    }

});
