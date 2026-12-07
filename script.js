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


/* ===== Automatic Profile Image Slider ===== */

document.addEventListener("DOMContentLoaded", function () {

    const profileSlides = document.querySelectorAll(
        ".profile-slider .slide"
    );

    let currentSlide = 0;

    if (profileSlides.length > 1) {

        setInterval(function () {

            profileSlides[currentSlide].classList.remove("active");

            currentSlide = (currentSlide + 1) % profileSlides.length;

            profileSlides[currentSlide].classList.add("active");

        }, 3000);

    }

});
