/* ============================================================
   寸金科技 · CJOntology 解决方案站
   原生 JS，无框架依赖
   ============================================================ */

(function () {
  'use strict';

  /* 导航滚动态 */
  var navbar = document.getElementById('navbar');
  var backTop = document.getElementById('backTop');
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      var y = window.scrollY || window.pageYOffset;
      if (navbar) navbar.classList.toggle('scrolled', y > 24);
      if (backTop) backTop.classList.toggle('show', y > 600);
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* 移动端菜单 */
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        links.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* 滚动进场动画 */
  var reveals = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { observer.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  /* 解决方案 Tab 切换 */
  var tabs = document.querySelectorAll('.tab');
  var panels = document.querySelectorAll('.solution-panel');
  function activateTab(tab) {
    var name = tab.getAttribute('data-tab');
    tabs.forEach(function (t) {
      var active = t === tab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    panels.forEach(function (panel) {
      panel.classList.toggle('active', panel.id === 'panel-' + name);
    });
  }
  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () { activateTab(tab); });
    tab.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      var next = (index + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
      tabs[next].focus();
      activateTab(tabs[next]);
    });
  });

  /* FAQ 折叠 */
  document.querySelectorAll('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.parentElement;
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (other) { other.classList.remove('open'); });
      if (!isOpen) item.classList.add('open');
    });
  });

  /* 返回顶部 */
  if (backTop) {
    backTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* 一键复制（微信号 / 邮箱等），失败降级为选中提示 */
  var toast = document.getElementById('copyToast');
  var toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.classList.remove('show'); }, 1800);
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      if (!text) return;
      var done = function () { showToast('已复制：' + text); };
      var fail = function () {
        if (fallbackCopy(text)) done();
        else showToast('复制失败，请手动输入：' + text);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, fail);
      } else {
        fail();
      }
    });
  });
})();

/* ============================================================
   Hero 旋转太极 —— 移植自 CJOntology
   src/Modules/Home/Nexus/.../wwwroot/js/scene/nexus-scene.js
   的 makeTaijiTexture() 阴阳鱼弧线；配色换成站点深蓝+金，
   顺时针旋转 3°/s（120s 一圈），外围光粒子直线飞入、触盘缘即消散，
   象征持续融合不同来源的数据。不引入任何外部库。
   ============================================================ */
(function () {
  'use strict';
  var canvas = document.getElementById('taijiCanvas');
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');

  var W = 460, H = 340;              // 逻辑尺寸（与 markup 的 width/height 一致）
  var DPR = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * DPR;
  canvas.height = H * DPR;
  ctx.scale(DPR, DPR);

  var C = { x: W / 2, y: H / 2 };
  var R = 118;                        // 阴阳鱼半径
  var PAL = { yin: '#0c1424', yang: '#eef3fb', rim: '#e8c46a' };
  var SPIN = (3 * Math.PI) / 180;     // 3°/s ⇒ 120s 一圈，与 CJOntology SPIN_RAD_PER_SEC 一致

  /* 光粒子：角度固定 ⇒ 沿半径直线飞入，触及盘缘即消散 —— 象征多源数据持续汇入本体 */
  var PCOUNT = 30;
  var particles = [];
  function resetParticle(p) {
    p.a = Math.random() * Math.PI * 2;               // 极角（生成后固定，保证直线轨迹）
    p.r = R * (1.5 + Math.random() * 0.7);           // 起始半径：盘外
    p.speed = R * (0.14 + Math.random() * 0.20);     // 向内速度 px/s
    p.size = 0.9 + Math.random() * 1.6;
    p.gold = Math.random() < 0.55;
    p.phase = Math.random() * Math.PI * 2;           // 闪烁相位
    return p;
  }
  for (var pi = 0; pi < PCOUNT; pi++) particles.push(resetParticle({}));

  function updateParticles(dt) {
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      p.r -= p.speed * dt;                           // 只缩小半径 ⇒ 直线飞入，不旋转
      if (p.r <= R * 1.02) resetParticle(p);         // 触到盘缘 ⇒ 消散并从外围重生
    }
  }

  function drawParticles(t) {
    ctx.lineCap = 'round';
    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      var fin = Math.min(1, Math.max(0, (R * 2.0 - p.r) / (R * 0.5)));     // 盘外渐显
      var fout = Math.min(1, Math.max(0, (p.r - R * 1.02) / (R * 0.28)));  // 触盘缘渐隐消失
      var alpha = Math.min(fin, fout) * (0.62 + 0.38 * Math.sin(t * 2.2 + p.phase));
      if (alpha <= 0.02) continue;
      var col = p.gold ? '232,196,106' : '120,190,255';
      var x = C.x + Math.cos(p.a) * p.r;
      var y = C.y + Math.sin(p.a) * p.r;
      var tail = 9 + p.size * 5;                       // 朝圆心的速度拖尾
      var x2 = C.x + Math.cos(p.a) * (p.r + tail);
      var y2 = C.y + Math.sin(p.a) * (p.r + tail);
      var grad = ctx.createLinearGradient(x, y, x2, y2);
      grad.addColorStop(0, 'rgba(' + col + ',' + alpha.toFixed(3) + ')');
      grad.addColorStop(1, 'rgba(' + col + ',0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = p.size * 0.85;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.fillStyle = 'rgba(' + col + ',' + Math.min(1, alpha + 0.12).toFixed(3) + ')';
      ctx.beginPath(); ctx.arc(x, y, p.size, 0, Math.PI * 2); ctx.fill();
    }
  }

  // 静态光晕（不随盘旋转）。对应 CJOntology 的 glow sprite。
  function drawGlow() {
    var g = ctx.createRadialGradient(C.x, C.y, R * 0.6, C.x, C.y, R * 1.5);
    g.addColorStop(0, 'rgba(232,196,106,0.16)');
    g.addColorStop(0.5, 'rgba(77,163,255,0.10)');
    g.addColorStop(1, 'rgba(77,163,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(C.x, C.y, R * 1.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // 阴阳鱼本体：整圆打底 → 阴鱼左半+上下鼓 → 鱼眼 → 金环。逐笔对应 makeTaijiTexture()。
  function drawTaiji() {
    ctx.save();
    ctx.translate(C.x, C.y);

    // 阳鱼整圆打底
    ctx.fillStyle = PAL.yang;
    ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill();

    // 阴鱼：左半 + 上鼓（yin）
    ctx.fillStyle = PAL.yin;
    ctx.beginPath(); ctx.arc(0, 0, R, Math.PI / 2, Math.PI * 1.5); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -R / 2, R / 2, 0, Math.PI * 2); ctx.fill();

    // 下鼓（yang）
    ctx.fillStyle = PAL.yang;
    ctx.beginPath(); ctx.arc(0, R / 2, R / 2, 0, Math.PI * 2); ctx.fill();

    // 鱼眼
    ctx.beginPath(); ctx.arc(0, -R / 2, R / 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = PAL.yin;
    ctx.beginPath(); ctx.arc(0, R / 2, R / 6, 0, Math.PI * 2); ctx.fill();

    // 边缘金环
    var lw = R * 0.024;
    ctx.lineWidth = lw;
    ctx.strokeStyle = PAL.rim;
    ctx.globalAlpha = 0.6;
    ctx.beginPath(); ctx.arc(0, 0, R - lw / 2, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 1;

    ctx.restore();
  }

  function render(angle, t) {
    ctx.clearRect(0, 0, W, H);
    drawGlow();
    ctx.save();
    ctx.translate(C.x, C.y);
    ctx.rotate(angle);
    ctx.translate(-C.x, -C.y);
    drawTaiji();
    ctx.restore();
    drawParticles(t || 0);
  }

  render(0);

  // 无障碍：尊重"减少动态效果"
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return;

  var angle = 0, last = null;
  function frame(now) {
    if (last !== null) {
      var dt = Math.min(0.06, (now - last) / 1000);   // 钳位，防止后台切回来跳步
      angle += SPIN * dt;                             // 顺时针（Canvas y 轴向下，正角即顺时针）
      updateParticles(dt);
    }
    last = now;
    render(angle, now / 1000);
    window.requestAnimationFrame(frame);
  }
  window.requestAnimationFrame(frame);
})();
