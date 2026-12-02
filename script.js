document.addEventListener("DOMContentLoaded", () => {
  const birthdaySong = document.getElementById("birthdaySong");
  const startButton = document.getElementById("startButton");
  const soundButton = document.getElementById("soundButton");
  const blowButton = document.getElementById("blowButton");
  const fireworksButton = document.getElementById("fireworksButton");
  const wishText = document.getElementById("wishText");

  function updateMusicButton() {
    const playing = !birthdaySong.paused;
    soundButton.textContent = playing ? "♫ Pause Music" : "♫ Play Music";
    soundButton.setAttribute("aria-pressed", String(playing));
  }

  async function toggleMusic() {
    if (birthdaySong.paused) {
      try { await birthdaySong.play(); }
      catch (error) { soundButton.textContent = "♫ Music unavailable"; }
    } else {
      birthdaySong.pause();
    }
    updateMusicButton();
  }

  startButton.addEventListener("click", () => {
    toggleMusic();
    document.getElementById("cakeSection").scrollIntoView({ behavior: "smooth" });
  });
  soundButton.addEventListener("click", toggleMusic);
  birthdaySong.addEventListener("play", updateMusicButton);
  birthdaySong.addEventListener("pause", updateMusicButton);

  let candlesBlown = false;
  blowButton.addEventListener("click", () => {
    if (candlesBlown) return;
    candlesBlown = true;

    const candles = document.querySelectorAll(".candle");
    candles.forEach((candle, index) => {
      window.setTimeout(() => {
        candle.querySelector(".flame").classList.add("extinguished");
        candle.querySelector(".smoke").classList.add("show-smoke");
      }, index * 450);
    });

    wishText.textContent = "May all your wishes come true! ✨";
    blowButton.textContent = "Wish made! ✨";
    window.setTimeout(createFireworks, 1500);
    window.setTimeout(() => {
      document.getElementById("message").scrollIntoView({ behavior: "smooth" });
    }, 2800);
  });

  const canvas = document.getElementById("fireworks");
  const ctx = canvas.getContext("2d");
  let particles = [];

  function resizeCanvas() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * ratio);
    canvas.height = Math.floor(window.innerHeight * ratio);
    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  class FireworkParticle {
    constructor(x, y, color) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 4 + 1.5;
      this.x = x; this.y = y;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.alpha = 1; this.color = color;
      this.size = Math.random() * 2.5 + 1;
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      this.vy += 0.035; this.alpha -= 0.014;
    }
    draw() {
      ctx.globalAlpha = Math.max(this.alpha, 0);
      ctx.fillStyle = this.color;
      ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  function createFireworks() {
    const colors = ["#ff4f9a", "#ffd700", "#ffffff", "#a66cff", "#ff8c42"];
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight * 0.5;
    const color = colors[Math.floor(Math.random() * colors.length)];
    for (let i = 0; i < 65; i++) particles.push(new FireworkParticle(x, y, color));
  }

  function animateFireworks() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles = particles.filter(particle => particle.alpha > 0);
    particles.forEach(particle => { particle.update(); particle.draw(); });
    requestAnimationFrame(animateFireworks);
  }
  animateFireworks();

  fireworksButton.addEventListener("click", () => {
    for (let i = 0; i < 5; i++) window.setTimeout(createFireworks, i * 350);
  });

  const particleContainer = document.getElementById("particles");
  const decorations = ["✦", "♡", "✨", "✧"];
  for (let i = 0; i < 25; i++) {
    const particle = document.createElement("span");
    particle.className = "floating-particle";
    particle.textContent = decorations[Math.floor(Math.random() * decorations.length)];
    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDelay = Math.random() * 10 + "s";
    particle.style.animationDuration = (Math.random() * 10 + 8) + "s";
    particleContainer.appendChild(particle);
  }

  const sections = document.querySelectorAll(".section");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    }, { threshold: 0.15 });
    sections.forEach(section => observer.observe(section));
  } else {
    sections.forEach(section => section.classList.add("visible"));
  }
});
