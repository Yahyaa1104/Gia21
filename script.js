const photos = [
  "WhatsApp Image 2026-06-01 at 21.39.09.jpeg",
  "WhatsApp Image 2026-06-01 at 21.39.10.jpeg",
  "WhatsApp Image 2026-06-01 at 21.39.12.jpeg",
  "WhatsApp Image 2026-06-01 at 21.39.55.jpeg",
  "WhatsApp Image 2026-06-01 at 21.39.57 (1).jpeg",
  "WhatsApp Image 2026-06-01 at 21.39.57.jpeg",
  "WhatsApp Image 2026-06-01 at 21.40.17.jpeg",
  "WhatsApp Image 2026-06-01 at 21.40.20.jpeg",
  "WhatsApp Image 2026-06-01 at 21.41.30.jpeg",
  "WhatsApp Image 2026-06-01 at 21.41.33.jpeg",
  "WhatsApp Image 2026-06-01 at 21.41.37.jpeg",
  "WhatsApp Image 2026-06-01 at 21.41.39.jpeg"
];

const captions = [
  "Senyum yang selalu aku cari",
  "Kamu, dalam cahaya paling lembut",
  "Hari biasa yang jadi istimewa",
  "Kenangan yang ingin aku ulang",
  "Hangat yang tidak perlu dijelaskan",
  "Cerita favoritku",
  "Satu foto, banyak rasa",
  "Bagian paling indah dari hari",
  "Manisnya masih terasa",
  "Tatapan yang membuat tenang",
  "Momen kecil yang mahal",
  "Untuk kita, pelan-pelan selamanya"
];

const romanticLines = [
  "Aku tidak butuh dunia yang sempurna, selama di dalamnya masih ada kamu.",
  "Di antara banyak hal yang datang dan pergi, kamu tetap bagian yang ingin aku jaga.",
  "Kalau rindu punya bentuk, mungkin ia akan terlihat seperti halaman ini.",
  "Kamu membuat hal sederhana terasa seperti perayaan kecil di dalam hati."
];

const mainPhoto = document.querySelector("#mainPhoto");
const nextBtn = document.querySelector("#nextBtn");
const surpriseBtn = document.querySelector("#surpriseBtn");
const loveNote = document.querySelector("#loveNote");
const letterText = document.querySelector("#letterText");
const gallery = document.querySelector("#gallery");
const strip = document.querySelector("#strip");
const hearts = document.querySelector(".hearts");
const typedLine = document.querySelector("#typedLine");
const starsCanvas = document.querySelector("#starsCanvas");
const opening = document.querySelector("#opening");
const openStoryBtn = document.querySelector("#openStoryBtn");

let currentPhoto = 0;
let lineIndex = 0;
let lineTimer;

function setMainPhoto(index) {
  currentPhoto = (index + photos.length) % photos.length;
  mainPhoto.animate(
    [
      { opacity: 0.28, transform: "scale(1.04)" },
      { opacity: 1, transform: "scale(1)" }
    ],
    { duration: 520, easing: "ease-out" }
  );
  mainPhoto.src = photos[currentPhoto];
  document.querySelectorAll(".strip-button").forEach((button, buttonIndex) => {
    button.classList.toggle("is-active", buttonIndex === currentPhoto);
  });
}

function typeLine(text) {
  clearInterval(lineTimer);
  typedLine.textContent = "";
  let index = 0;
  lineTimer = setInterval(() => {
    typedLine.textContent += text[index] || "";
    index += 1;
    if (index > text.length) {
      clearInterval(lineTimer);
    }
  }, 32);
}

function rotateLine() {
  lineIndex = (lineIndex + 1) % romanticLines.length;
  typeLine(romanticLines[lineIndex]);
}

function createHeart(amount = 1) {
  for (let index = 0; index < amount; index += 1) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = "\u2665";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${14 + Math.random() * 26}px`;
    heart.style.animationDuration = `${4 + Math.random() * 3.5}s`;
    heart.style.animationDelay = `${Math.random() * 0.4}s`;
    hearts.appendChild(heart);
    heart.addEventListener("animationend", () => heart.remove());
  }
}

function createSpark(x, y) {
  const spark = document.createElement("span");
  spark.className = "spark";
  spark.style.left = `${x}px`;
  spark.style.top = `${y}px`;
  document.body.appendChild(spark);
  spark.addEventListener("animationend", () => spark.remove());
}

function openStory() {
  if (!opening) return;

  openStoryBtn.disabled = true;
  document.body.classList.remove("intro-active");
  opening.classList.add("is-leaving");
  window.scrollTo(0, 0);
  createHeart(36);

  setTimeout(() => {
    opening.setAttribute("aria-hidden", "true");
    opening.remove();
  }, 780);
}

function buildPhotoButtons() {
  photos.forEach((photo, index) => {
    const stripButton = document.createElement("button");
    stripButton.className = "strip-button";
    stripButton.type = "button";
    stripButton.setAttribute("aria-label", captions[index]);
    stripButton.innerHTML = `<img src="${photo}" alt="${captions[index]}">`;
    stripButton.addEventListener("click", () => setMainPhoto(index));
    strip.appendChild(stripButton);

    const card = document.createElement("button");
    card.className = "memory-card";
    card.type = "button";
    card.dataset.caption = captions[index];
    card.setAttribute("aria-label", captions[index]);
    card.innerHTML = `<img src="${photo}" alt="${captions[index]}">`;
    card.addEventListener("click", () => {
      setMainPhoto(index);
      window.scrollTo({ top: 0, behavior: "smooth" });
      createHeart(6);
    });
    gallery.appendChild(card);
  });
}

function revealLetter() {
  loveNote.classList.add("is-visible");
  letterText.animate(
    [
      { opacity: 0, transform: "translateY(12px)" },
      { opacity: 1, transform: "translateY(0)" }
    ],
    { duration: 620, easing: "ease-out" }
  );
  createHeart(28);
  loveNote.scrollIntoView({ behavior: "smooth", block: "center" });
}

function drawStars() {
  if (!starsCanvas) return;

  const context = starsCanvas.getContext("2d");
  const rect = starsCanvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;

  starsCanvas.width = rect.width * ratio;
  starsCanvas.height = rect.height * ratio;
  context.scale(ratio, ratio);
  context.clearRect(0, 0, rect.width, rect.height);

  const stars = Array.from({ length: 95 }, () => ({
    x: Math.random() * rect.width,
    y: Math.random() * rect.height,
    r: 0.7 + Math.random() * 1.9,
    alpha: 0.32 + Math.random() * 0.58
  }));

  stars.forEach((star) => {
    context.beginPath();
    context.fillStyle = `rgba(255, 248, 225, ${star.alpha})`;
    context.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    context.fill();
  });

  const centerX = rect.width * 0.68;
  const centerY = rect.height * 0.48;
  const size = Math.min(rect.width, rect.height) * 0.18;
  const points = [];

  for (let index = 0; index < 72; index += 1) {
    const t = (Math.PI * 2 * index) / 72;
    const x = 16 * Math.sin(t) ** 3;
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    points.push({
      x: centerX + (x * size) / 18,
      y: centerY - (y * size) / 18
    });
  }

  context.beginPath();
  points.forEach((point, index) => {
    if (index === 0) context.moveTo(point.x, point.y);
    context.lineTo(point.x, point.y);
  });
  context.closePath();
  context.strokeStyle = "rgba(255, 210, 145, 0.62)";
  context.lineWidth = 1.6;
  context.stroke();

  points.filter((_, index) => index % 8 === 0).forEach((point) => {
    context.beginPath();
    context.fillStyle = "rgba(255, 255, 255, 0.86)";
    context.arc(point.x, point.y, 3, 0, Math.PI * 2);
    context.fill();
  });
}

buildPhotoButtons();
setMainPhoto(0);
typeLine(romanticLines[0]);
drawStars();

nextBtn.addEventListener("click", () => {
  setMainPhoto(currentPhoto + 1);
  rotateLine();
});

surpriseBtn.addEventListener("click", revealLetter);

if (openStoryBtn) {
  openStoryBtn.addEventListener("click", openStory);
}

document.addEventListener("pointermove", (event) => {
  if (Math.random() > 0.82) {
    createSpark(event.clientX, event.clientY);
  }
});

window.addEventListener("resize", drawStars);

setInterval(() => {
  setMainPhoto(currentPhoto + 1);
  rotateLine();
}, 6200);

setInterval(() => createHeart(1), 1200);
