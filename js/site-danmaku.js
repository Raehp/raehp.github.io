/* 首页欢迎弹幕（poetize 风格，纯装饰、不影响点击） */
(function () {
  'use strict';

  var siteInfo = document.getElementById('site-info');
  var header = document.getElementById('page-header');
  if (!siteInfo || !header) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var messages = [
    '欢迎光临～',
    '大佬的博客真好看！',
    '一起加油鸭！',
    '码农路过，膜拜一下～',
    '学习 Java 中，打卡！',
    '保持热爱，奔赴山海！',
    '太强了，学到了！',
    '面试加油，冲鸭！',
    '相信记录的力量！',
    '已收藏，感谢分享！'
  ];

  var colors = [
    'rgba(255,255,255,.95)',
    'rgba(255,210,125,.95)',
    'rgba(255,179,167,.95)',
    'rgba(168,230,207,.95)',
    'rgba(195,190,247,.95)'
  ];

  var container = document.createElement('div');
  container.id = 'danmaku-container';
  header.appendChild(container);

  var MAX_ITEMS = 10;
  var alive = 0;

  function lanes() {
    return window.innerWidth < 600 ? 3 : 5;
  }

  function spawn() {
    if (alive >= MAX_ITEMS) return;
    var laneCount = lanes();
    var h = container.offsetHeight;
    if (h <= 0) return;
    var laneH = h / laneCount;
    var lane = Math.floor(Math.random() * laneCount);

    var el = document.createElement('span');
    el.className = 'danmaku-item';
    el.textContent = messages[Math.floor(Math.random() * messages.length)];
    el.style.top = lane * laneH + Math.random() * (laneH - 30) + 'px';
    el.style.left = '0';
    el.style.color = colors[Math.floor(Math.random() * colors.length)];
    el.style.fontSize = 14 + Math.random() * 4 + 'px';
    el.style.animationDuration = 9 + Math.random() * 5 + 's';

    alive++;
    el.addEventListener('animationend', function () {
      el.remove();
      alive--;
    });
    container.appendChild(el);
  }

  // 开场连续几条，营造氛围
  var burst = 0;
  var burstTimer = setInterval(function () {
    spawn();
    if (++burst >= 6) {
      clearInterval(burstTimer);
      // 之后随机间隔飘入
      setInterval(function () {
        if (Math.random() < 0.75) spawn();
      }, 1800);
    }
  }, 450);
})();
