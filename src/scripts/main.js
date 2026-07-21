(function () {
  // 深色模式切换（顶栏与侧栏可能各有一个按钮）
  document.querySelectorAll('.theme-toggle').forEach(function (toggle) {
    toggle.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  });

  // 滚动渐现
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-visible');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // 题图视差：滚动时大图以稍慢速度移动（reduced-motion 下不启用）
  var motionOK = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pFigs = document.querySelectorAll('[data-parallax]');
  if (motionOK && pFigs.length) {
    var ticking = false;
    var parallax = function () {
      ticking = false;
      pFigs.forEach(function (fig) {
        var img = fig.querySelector('img');
        if (!img) return;
        var r = fig.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        // 图心相对视口中心的偏移（-1..1），映射为图高 12% 的反向位移
        var p = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
        img.style.transform = 'translateY(' + (p * r.height * 0.12).toFixed(1) + 'px) scale(1.12)';
      });
    };
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(parallax); }
    }, { passive: true });
    window.addEventListener('resize', parallax);
    parallax();
  }

  // 文章页阅读进度条
  var bar = document.querySelector('.progress__bar');
  var content = document.querySelector('.post-content');
  if (bar && content) {
    var onScroll = function () {
      var rect = content.getBoundingClientRect();
      var total = rect.height - window.innerHeight;
      var passed = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
      bar.style.transform = 'scaleX(' + (total > 0 ? passed / total : 1) + ')';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  } else if (bar) {
    bar.parentNode.style.display = 'none';
  }
})();
