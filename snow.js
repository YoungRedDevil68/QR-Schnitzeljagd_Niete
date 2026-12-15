// Schneefall (und Konfetti auf der Gewinn-Seite). Hier muss nichts geändert werden.
(function () {
  const c = document.getElementById("snow"), x = c.getContext("2d");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const win = document.body.classList.contains("win");
  let w, h, dots = [];
  const colors = ["#f5c451", "#ff5a6e", "#ffffff", "#4ad2a0", "#6aa7ff"];
  const make = (top) => ({ x: Math.random() * w, y: top ? -10 : Math.random() * h, r: Math.random() * 3 + 1, v: Math.random() * 1 + .5, d: Math.random() * Math.PI * 2 });
  const size = () => { w = c.width = innerWidth; h = c.height = innerHeight; dots = Array.from({ length: Math.min(140, w / 8) }, () => make(false)); };
  addEventListener("resize", size); size();
  (function draw() {
    x.clearRect(0, 0, w, h);
    dots.forEach((p, i) => {
      p.y += p.v; p.d += .02; p.x += Math.sin(p.d) * .6;
      if (p.y > h + 10) dots[i] = make(true);
      x.fillStyle = "rgba(255,255,255,.85)";
      x.beginPath(); x.arc(p.x, p.y, p.r, 0, 7); x.fill();
    });
    if (win) confetti();
    requestAnimationFrame(draw);
  })();
  const bits = [];
  function confetti() {
    if (bits.length < 60 && Math.random() < .3) bits.push({ x: Math.random() * w, y: -10, s: Math.random() * 7 + 4, v: Math.random() * 2 + 1.5, a: Math.random() * 6, c: colors[(Math.random() * colors.length) | 0] });
    for (let i = bits.length - 1; i >= 0; i--) {
      const b = bits[i]; b.y += b.v; b.a += .1;
      if (b.y > h + 10) { bits.splice(i, 1); continue; }
      x.save(); x.translate(b.x, b.y); x.rotate(b.a); x.fillStyle = b.c; x.fillRect(-b.s / 2, -b.s / 4, b.s, b.s / 2); x.restore();
    }
  }
})();
