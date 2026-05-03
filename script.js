let current = 0;
let slides = [];
let indicator;
let sound;

window.addEventListener("load", () => {
  slides = document.querySelectorAll(".slide");
  indicator = document.getElementById("pageIndicator");
  sound = document.getElementById("clickSound");

  setTimeout(() => {
    const loader = document.getElementById("loader");
    loader.style.opacity = "0";
    setTimeout(() => loader.style.display = "none", 500);
  }, 1000);

  updateIndicator();
  updateButtons();
});

/* Indicator */
function updateIndicator() {
  indicator.innerText = `${current + 1} / ${slides.length}`;
}

/* Disable Previous on first */
function updateButtons() {
  document.querySelectorAll('[onclick="prevSlide()"]').forEach(btn => {
    if (current === 0) {
      btn.classList.add("disabled");
      btn.disabled = true;
    } else {
      btn.classList.remove("disabled");
      btn.disabled = false;
    }
  });
}

/* Sound */
function playSound() {
  if (sound) {
    sound.currentTime = 0;
    sound.play().catch(() => {});
  }
}

/* Next */
function nextSlide() {
  if (current < slides.length - 1) {
    slides[current].classList.remove("active");
    current++;
    slides[current].classList.add("active");
    playSound();
    updateIndicator();
    updateButtons();
  }
}

/* Previous */
function prevSlide() {
  if (current > 0) {
    slides[current].classList.remove("active");
    current--;
    slides[current].classList.add("active");
    playSound();
    updateIndicator();
    updateButtons();
  }
}

/* End */
function endPresentation() {
  alert("Thank you Sir for guiding me🙏");
  window.location.reload();
}

/* Keyboard */
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") nextSlide();
  if (e.key === "ArrowLeft") prevSlide();
});

/* Swipe (Mobile) */
let startX = 0;
let endX = 0;

document.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
});

document.addEventListener("touchend", (e) => {
  endX = e.changedTouches[0].clientX;
  const diff = startX - endX;

  if (diff > 50) nextSlide();
  else if (diff < -50) prevSlide();
});