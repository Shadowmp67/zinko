(function () {
  function startSnow() {
    if (!document.body) return;

    const existing = document.querySelector(".site-particles");
    if (existing) return;

    const canvas = document.createElement("canvas");
    canvas.className = "site-particles";
    canvas.setAttribute("aria-hidden", "true");
    document.body.prepend(canvas);

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const flakes = [];
    const maxFlakes = 180;

    function clamp(value, min, max) {
      return Math.max(min, Math.min(max, value));
    }

    function setCanvasSize() {
      const dpr = clamp(window.devicePixelRatio || 1, 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function makeFlake(spawnAbove) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const r = Math.random() * 2.2 + 0.8;
      return {
        x: Math.random() * w,
        y: spawnAbove ? -Math.random() * h : Math.random() * h,
        r,
        speedY: 0.25 + Math.random() * 1.1 + r * 0.12,
        driftX: (Math.random() - 0.5) * 0.55,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.004 + Math.random() * 0.013,
        opacity: 0.45 + Math.random() * 0.45
      };
    }

    function resetFlakes() {
      flakes.length = 0;
      const area = window.innerWidth * window.innerHeight;
      const count = clamp(Math.round(area / 10500), 55, maxFlakes);
      for (let i = 0; i < count; i++) {
        flakes.push(makeFlake(false));
      }
    }

    function drawSnow() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.wobble += f.wobbleSpeed;
        f.x += f.driftX + Math.sin(f.wobble) * 0.26;
        f.y += f.speedY;

        if (f.y > h + 6 || f.x < -12 || f.x > w + 12) {
          flakes[i] = makeFlake(true);
          flakes[i].y = -6;
        }

        ctx.beginPath();
        ctx.fillStyle = "rgba(255, 255, 255, " + f.opacity + ")";
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(drawSnow);
    }

    window.addEventListener("resize", () => {
      setCanvasSize();
      resetFlakes();
    });

    setCanvasSize();
    resetFlakes();
    drawSnow();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startSnow, { once: true });
  } else {
    startSnow();
  }
})();
