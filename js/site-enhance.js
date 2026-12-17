/* 全局交互增强：阅读进度条 / 阅读全文按钮 / 横幅统计 chip / 页脚轮换诗词 */
(function () {
  'use strict';

  if (window.__siteEnhanceLoaded) return;
  window.__siteEnhanceLoaded = true;

  var isHome = !!document.getElementById('site-info');

  /* ---------- 1. 顶部阅读进度条 ---------- */
  var bar = document.createElement('div');
  bar.id = 'progress-bar';
  document.body.appendChild(bar);
  var updateBar = function () {
    var scrollable = document.documentElement;
    var max = scrollable.scrollHeight - scrollable.clientHeight;
    var ratio = max > 0 ? scrollable.scrollTop / max : 0;
    bar.style.width = (ratio * 100).toFixed(2) + '%';
  };
  window.addEventListener('scroll', updateBar, { passive: true });
  window.addEventListener('resize', updateBar);
  updateBar();

  /* ---------- 2. 首页文章卡片「阅读全文」按钮 ---------- */
  var cards = document.querySelectorAll('#recent-posts .recent-post-item');
  cards.forEach(function (card) {
    var content = card.querySelector('.recent-post-info .content');
    if (!content || content.querySelector('.btn-read-more')) return;
    var titleLink = card.querySelector('.article-title');
    var btn = document.createElement('a');
    btn.className = 'btn-read-more';
    btn.href = titleLink ? titleLink.href : 'javascript:;';
    btn.textContent = '阅读全文';
    var arrow = document.createElement('i');
    arrow.className = 'fas fa-angle-right';
    arrow.style.marginLeft = '4px';
    btn.appendChild(arrow);
    content.appendChild(btn);
  });

  /* ---------- 3. 首页横幅统计 chip（数据取自侧栏，自动保持同步） ---------- */
  if (isHome) {
    var siteInfo = document.getElementById('site-info');
    var dataLinks = document.querySelectorAll('.card-info .site-data a');
    if (siteInfo && dataLinks.length === 3) {
      var stats = document.createElement('div');
      stats.className = 'site-info-stats';
      dataLinks.forEach(function (link) {
        var label = link.querySelector('.headline');
        var num = link.querySelector('.length-num');
        var chip = document.createElement('span');
        chip.className = 'stat-chip';
        chip.innerHTML =
          (label ? label.textContent.trim() : '') +
          ' <b>' + (num ? num.textContent.trim() : '0') + '</b>';
        stats.appendChild(chip);
      });
      // 运行天数（博客始于 2022-09-10）
      var start = new Date('2022-09-10T00:00:00+08:00');
      var days = Math.max(1, Math.floor((Date.now() - start.getTime()) / 86400000));
      var runChip = document.createElement('span');
      runChip.className = 'stat-chip';
      runChip.innerHTML = '已运行 <b>' + days + '</b> 天';
      stats.appendChild(runChip);
      siteInfo.appendChild(stats);
    }
  }

  /* ---------- 4. 页脚轮换诗词 ---------- */
  var footer = document.getElementById('footer');
  if (footer) {
    var copyright = footer.querySelector('.footer-copyright');
    var quotes = [
      '钱塘江上潮信来，今日方知我是我',
      '长风破浪会有时，直挂云帆济沧海',
      '会当凌绝顶，一览众山小',
      '路漫漫其修远兮，吾将上下而求索',
      '种一棵树最好的时间是十年前，其次是现在'
    ];
    var quoteEl = document.createElement('div');
    quoteEl.className = 'footer-quote';
    quoteEl.textContent = quotes[0];
    if (copyright && copyright.parentElement) {
      copyright.parentElement.insertBefore(quoteEl, copyright);
    } else {
      footer.insertBefore(quoteEl, footer.firstChild);
    }
    var qi = 0;
    setInterval(function () {
      qi = (qi + 1) % quotes.length;
      quoteEl.style.transition = 'opacity .6s';
      quoteEl.style.opacity = '0';
      setTimeout(function () {
        quoteEl.textContent = quotes[qi];
        quoteEl.style.opacity = '1';
      }, 600);
    }, 10000);
  }
})();
