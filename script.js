
let index = 0;
const slides = document.querySelectorAll(".slide");

function showNextSlide() {
  slides[index].scrollIntoView({ behavior: "smooth", inline: "center" });
  index = (index + 1) % slides.length;
}
setInterval(showNextSlide, 3000);
