window.addEventListener("scroll", () => {
  const header = document.querySelector(".header");
  if (window.scrollY > 40) {
    header.classList.add("small");
  } else {
    header.classList.remove("small");
  }
});

const cards = document.querySelectorAll(".hero-card");
const dots = document.querySelectorAll(".dot");
const track = document.querySelector(".hero-track");

let current = 0;
let startX = 0;

function showSlide(index) {
  cards.forEach(card => card.classList.remove("active"));
  dots.forEach(dot => dot.classList.remove("active"));

  cards[index].classList.add("active");
  dots[index].classList.add("active");

  track.style.transform = `translateX(-${index * 100}%)`;
}

/* Click en dots */
dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    current = index;
    showSlide(current);
  });
});

/* Auto slide */
setInterval(() => {
  current = (current + 1) % cards.length;
  showSlide(current);
}, 7000);

/* Soporte táctil */
track.addEventListener("touchstart", e => {
  startX = e.touches[0].clientX;
});

track.addEventListener("touchend", e => {
  let endX = e.changedTouches[0].clientX;
  let diff = startX - endX;

  if (diff > 50) current = (current + 1) % cards.length;
  if (diff < -50) current = (current - 1 + cards.length) % cards.length;

  showSlide(current);
});


// ===== SCROLL REVEAL =====
const reveals = document.querySelectorAll(".reveal");

const revealOnScroll = () => {
  reveals.forEach((el) => {
    const top = el.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (top < windowHeight - 100) {
      el.classList.add("active");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

const toggleBtn = document.querySelector(".menu-toggle");
const navWrapper = document.querySelector(".nav-wrapper");
const overlay = document.getElementById("mobileOverlay");
const navLinks = document.querySelectorAll(".nav-link");

toggleBtn.addEventListener("click", () => {
  navWrapper.classList.toggle("active");
  overlay.classList.toggle("active");
});

// Cerrar al hacer click fuera
overlay.addEventListener("click", () => {
  navWrapper.classList.remove("active");
  overlay.classList.remove("active");
});

// Cerrar al hacer click en un link
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navWrapper.classList.remove("active");
    overlay.classList.remove("active");
  });
});
