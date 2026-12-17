/* 首屏横幅粒子背景（poetize 风格，轻量无依赖） */
(function () {
  'use strict';

  var siteInfo = document.getElementById('site-info');
  var header = document.getElementById('page-header');
  if (!siteInfo || !header) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var canvas = document.createElement('canvas');
  canvas.id = 'particles-canvas';
  header.appendChild(canvas);
  var ctx = canvas.getContext('2d');

  var particles = [];
  var reduced = window.innerWidth < 600;
  var COUNT = reduced ? 24 : 45;

  function resize() {
    canvas.width = header.offsetWidth;
    canvas.height = header.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function makeParticle(randomY) {
    return {
      x: Math.random() * canvas.width,
      y: randomY ? Math.random() * canvas.height : canvas.height + 10,
      r: Math.random() * 2 + 0.6,
      speed: Math.random() * 0.35 + 0.12,
      drift: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.45 + 0.25,
      phase: Math.random() * Math.PI * 2,
      color: Math.random() < 0.75 ? '255, 210, 125' : '255, 255, 255'
    };
  }

  for (var i = 0; i < COUNT; i++) particles.push(makeParticle(true));

  function step() {
    if (document.hidden) { requestAnimationFrame(step); return; }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(function (p) {
      p.y -= p.speed;
      p.x += p.drift;
      p.phase += 0.02;
      var a = p.alpha * (0.65 + 0.35 * Math.sin(p.phase));
      if (p.y < -10 || p.x < -10 || p.x > canvas.width + 10) {
        var np = makeParticle(false);
        p.x = np.x; p.y = np.y; p.r = np.r; p.speed = np.speed;
        p.drift = np.drift; p.alpha = np.alpha; p.phase = np.phase; p.color = np.color;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(' + p.color + ',' + a.toFixed(3) + ')';
      ctx.fill();
    });
    requestAnimationFrame(step);
  }
  step();
})();
