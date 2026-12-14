/* PASSWORD WEBSITE */
const PASSWORD = "12072026";

/* ELEMENT */
const screens = [...document.querySelectorAll(".screen")];
const music = document.getElementById("birthdayMusic");
const musicButton = document.getElementById("musicButton");
const heartsContainer = document.getElementById("hearts");
const petalsContainer = document.getElementById("petals");
const viewer = document.getElementById("photoViewer");
const viewerImage = document.getElementById("viewerImage");

let candlesBlown = false;
let giftOpened = false;

/* PINDAH HALAMAN */
function showScreen(id) {
  screens.forEach(screen => {
    screen.classList.remove("active");
  });

  const target = document.getElementById(id);

  if (target) {
    target.classList.add("active");
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }
}

/* MUSIK */
async function playMusic() {
  try {
    await music.play();

    musicButton.textContent = "♫";
    musicButton.classList.add("playing");
    musicButton.setAttribute("aria-label", "Matikan musik");

  } catch (error) {
    musicButton.textContent = "♪";
    musicButton.classList.remove("playing");
    musicButton.setAttribute("aria-label", "Putar musik");
  }
}

musicButton.addEventListener("click", async () => {
  if (music.paused) {
    await playMusic();
  } else {
    music.pause();

    musicButton.textContent = "♪";
    musicButton.classList.remove("playing");
    musicButton.setAttribute("aria-label", "Putar musik");
  }
});

/* PASSWORD */
document.getElementById("passwordForm").addEventListener("submit", async event => {
  event.preventDefault();

  const input = document.getElementById("passwordInput");
  const message = document.getElementById("passwordMessage");

  if (input.value.trim().toLowerCase() === PASSWORD.toLowerCase()) {

    message.textContent = "Password benar ♡";

    showScreen("envelopeScreen");

    await playMusic();

    burstConfetti(35);

  } else {

    message.textContent = "Password belum benar, coba lagi ya ♡";

    input.value = "";
    input.focus();

  }
});

/* BUKA AMPLOP */
document.getElementById("openEnvelope").addEventListener("click", function () {

  const envelope = this.querySelector(".envelope");

  if (envelope.classList.contains("open")) return;

  envelope.classList.add("open");

  burstConfetti(18);

  setTimeout(() => {
    showScreen("cakeScreen");
  }, 1050);

});

/* TIUP LILIN */
document.getElementById("blowButton").addEventListener("click", function () {

  const message = document.getElementById("wishMessage");

  if (!candlesBlown) {

    document.querySelectorAll(".candle").forEach(candle => {
      candle.classList.add("blown");
    });

    candlesBlown = true;

    message.textContent =
      "Semoga semua impianmu terwujud. Happy Birthday ♡";

    this.textContent = "Lanjut ke Hadiah 🎁";

    burstConfetti(45);

  } else {

    showScreen("giftScreen");

  }

});

/* BUKA KADO */
document.getElementById("giftButton").addEventListener("click", function () {

  const box = this.querySelector(".gift-box");
  const message = document.getElementById("giftMessage");

  if (giftOpened) return;

  giftOpened = true;

  box.classList.add("open");

  message.textContent =
    "Hadiah terbesarku adalah bisa melihatmu bahagia ♡";

  burstConfetti(90);

  const next = document.createElement("button");

  next.className = "main-button gift-message-next";
  next.textContent = "Lihat Kenangan Kita ♡";

  next.addEventListener("click", () => {
    showScreen("galleryScreen");
  });

  message.appendChild(document.createElement("br"));
  message.appendChild(document.createElement("br"));
  message.appendChild(next);

});

/* GALERI FOTO */
document.querySelectorAll(".photo-card").forEach(card => {

  card.addEventListener("click", () => {

    viewerImage.src = card.dataset.photo;

    viewer.classList.add("show");

    document.getElementById("closeViewer").focus();

  });

});

/* TUTUP FOTO */
function closeViewer() {
  viewer.classList.remove("show");
  viewerImage.src = "";
}

document.getElementById("closeViewer").addEventListener("click", closeViewer);

viewer.addEventListener("click", event => {
  if (event.target === viewer) {
    closeViewer();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeViewer();
  }
});

/* KE SURAT */
document.getElementById("toLetter").addEventListener("click", () => {
  showScreen("letterScreen");
});

/* KE ENDING */
document.getElementById("toEnding").addEventListener("click", () => {

  showScreen("endingScreen");

  burstConfetti(110);

  for (let i = 0; i < 24; i++) {
    setTimeout(createFloatingHeart, i * 80);
  }

});

/* ULANGI KEJUTAN */
document.getElementById("restartButton").addEventListener("click", () => {

  candlesBlown = false;
  giftOpened = false;

  document.querySelectorAll(".candle").forEach(candle => {
    candle.classList.remove("blown");
  });

  document.getElementById("blowButton").textContent =
    "Tiup Lilinnya ✨";

  document.getElementById("wishMessage").textContent =
    "Semoga semua harapan baikmu menjadi nyata ♡";

  document.querySelector(".envelope").classList.remove("open");

  document.querySelector(".gift-box").classList.remove("open");

  document.getElementById("giftMessage").textContent =
    "Sentuh kotak hadiah untuk membukanya ♡";

  showScreen("passwordScreen");

  document.getElementById("passwordInput").value = "";

  document.getElementById("passwordMessage").textContent = "";

  burstConfetti(25);

});

/* FLOATING HEART */
function createFloatingHeart() {

  if (!heartsContainer) return;

  const heart = document.createElement("span");

  heart.className = "float-heart";

  heart.textContent = Math.random() > .5 ? "♡" : "♥";

  heart.style.left = Math.random() * 100 + "%";

  heart.style.fontSize =
    (12 + Math.random() * 22) + "px";

  heart.style.animationDuration =
    (7 + Math.random() * 8) + "s";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 15000);

}

setInterval(createFloatingHeart, 1050);

/* PETAL ANIMATION */
function createPetal() {

  if (!petalsContainer) return;

  const petal = document.createElement("span");

  petal.className = "petal";

  petal.style.left = Math.random() * 100 + "%";

  petal.style.animationDuration =
    (9 + Math.random() * 7) + "s";

  petal.style.animationDelay =
    (Math.random() * 1.5) + "s";

  petal.style.transform =
    `rotate(${Math.random() * 360}deg)`;

  petalsContainer.appendChild(petal);

  setTimeout(() => {
    petal.remove();
  }, 18000);

}

setInterval(createPetal, 1250);

/* CONFETTI */
function burstConfetti(count = 35) {

  const colors = [
    "#ff91c6",
    "#ffd3e8",
    "#ffe4a6",
    "#ffffff",
    "#dba8ff",
    "#f47ab3"
  ];

  for (let i = 0; i < count; i++) {

    const piece = document.createElement("span");

    piece.className = "confetti";

    piece.style.left = Math.random() * 100 + "vw";

    piece.style.background =
      colors[Math.floor(Math.random() * colors.length)];

    piece.style.setProperty(
      "--drift",
      (Math.random() * 220 - 110) + "px"
    );

    piece.style.animationDuration =
      (2.4 + Math.random() * 2.4) + "s";

    piece.style.animationDelay =
      (Math.random() * .45) + "s";

    document.body.appendChild(piece);

    setTimeout(() => {
      piece.remove();
    }, 5500);

  }

}