const heartsContainer = document.querySelector(".hearts");

if (heartsContainer) {
  setInterval(() => {
    for (let i = 0; i < 3; i++) {
      const heart = document.createElement("span");
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.animationDuration = (Math.random() * 2 + 3) + "s";
      heart.style.opacity = Math.random();
      heart.style.transform = `scale(${Math.random() + 0.5}) rotate(45deg)`;
      heartsContainer.appendChild(heart);

      setTimeout(() => heart.remove(), 6000);
    }
  }, 300);
}

function goToLetter() {
  confetti({
    particleCount: 250,
    spread: 120,
    origin: { y: 0.6 }
  });

  setTimeout(() => {
    window.location.href = "letter.html";
  }, 1200);
}



