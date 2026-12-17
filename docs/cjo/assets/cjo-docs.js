/* ============================================================
   CJOntology Docs — 交互脚本（无外链依赖）
   主题切换 / 本地搜索 / TOC 高亮 / 侧栏高亮 / 移动抽屉 / 返回顶部
   ============================================================ */
(function () {
  'use strict';

  /* ---------- 主题切换（默认浅色，localStorage 记忆） ---------- */
  var root = document.documentElement;
  try {
    var saved = localStorage.getItem('cjo-docs-theme');
    if (saved === 'dark' || saved === 'light') root.setAttribute('data-theme', saved);
  } catch (e) {}
  window.docsToggleTheme = function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('cjo-docs-theme', next); } catch (e) {}
    updateThemeIcon();
  };
  function updateThemeIcon() {
    var btn = document.getElementById('themeBtn');
    if (!btn) return;
    var dark = root.getAttribute('data-theme') === 'dark';
    btn.innerHTML = dark
      ? '<svg class="icon"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
      : '<svg class="icon"><path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a6.6 6.6 0 0 0 10.7 10.7z"/></svg>';
    btn.setAttribute('aria-label', dark ? '切换到浅色' : '切换到深色');
  }
  updateThemeIcon();

  /* ---------- 移动端侧栏抽屉 ---------- */
  var sidebar = document.getElementById('sidebar');
  var backdrop = document.getElementById('backdrop');
  window.docsToggleMenu = function () {
    if (!sidebar) return;
    var open = sidebar.classList.toggle('open');
    if (backdrop) backdrop.classList.toggle('open', open);
  };
  function closeMenu() {
    if (sidebar) sidebar.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');
  }
  if (backdrop) backdrop.addEventListener('click', closeMenu);

  /* ---------- 当前页侧栏高亮 ---------- */
  (function markActiveNav() {
    var path = location.pathname;
    var seg = path.split('/docs/cjo/');
    var here = seg.length > 1 ? seg[1] : (path.split('/').pop() || 'index.html');
    var items = document.querySelectorAll('.d-nav-item[data-page]');
    items.forEach(function (a) {
      if (a.getAttribute('data-page') === here) a.classList.add('active');
    });
  })();

  /* ---------- TOC 滚动高亮（IntersectionObserver） ---------- */
  (function initToc() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.d-toc a[href^="#"]'));
    if (!links.length) return;
    var map = {};
    links.forEach(function (a) {
      var id = a.getAttribute('href').slice(1);
      map[id] = a;
      a.addEventListener('click', function (e) {
        var el = document.getElementById(id);
        if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth' }); history.replaceState(null, '', '#' + id); }
      });
    });
    var visible = {};
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { visible[en.target.id] = en.isIntersecting; });
      var first = null;
      for (var i = 0; i < links.length; i++) {
        var id = links[i].getAttribute('href').slice(1);
        if (visible[id]) { first = id; break; }
      }
      links.forEach(function (a) { a.classList.remove('active'); });
      if (first && map[first]) map[first].classList.add('active');
    }, { rootMargin: '-80px 0px -70% 0px', threshold: 0 });
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) obs.observe(el);
    });
  })();

  /* ---------- 本地搜索 ---------- */
  // 轻量索引：标题 + 摘要 + 关键词，纯前端匹配，无网络请求
  var SEARCH_INDEX = [
    { p: 'overview.html',   t: '产品概览',       d: 'CJOntology 定位 · A2A 架构中枢 · 核心能力 · 快速开始', k: '概览 简介 A2A 架构中枢 开始' },
    { p: 'concepts.html',   t: '核心概念',       d: '静态语义 + 动态行为 · 对象 关系 动作 规则 场景 主体 接口 看板', k: '概念 语义 行为 对象 关系 规则' },
    { p: 'metamodel.html',  t: '元模型 M0–M8',   d: '九个主维与两个细分维度 · M0 到 M8 各层职责与命名空间', k: '元模型 M0 M1 M1.5 M2 M3 M4 M5 M5.5 M6 M7 M8 维度' },
    { p: 'connectors.html', t: '数据连接器与补全机制', d: '连接器批量采集 · M5.5 补全源绑定 · 运行工作区 · 确定性闸门 · 候选与异步长任务', k: '连接器 补全 数据源 M5.5 补全源 闸门 候选 CompletionRun 天下工厂 博查 工商 电话' },
    { p: 'architecture.html', t: '服务分层',     d: '建模 数据 执行 场景 Agent 仿真 图 呈现 七层职责与契约', k: '架构 分层 服务 执行引擎 Saga 快照 图' },
    { p: 'runtime.html',    t: '执行链',         d: '数据写入到写回通知的运行时闭环 · 真实态与仿真态驱动', k: '执行 运行 事件 规则匹配 场景推进 回环熔断' },
    { p: 'scopes.html',     t: '双作用域',       d: 'RealScope 真实态 与 SimulationScope 仿真态 的读写隔离', k: '作用域 real sim 真实 仿真 隔离 Copy-on-Write 版本' },
    { p: 'evolution.html',  t: '自演进机制',     d: '实例分析 变更集 仿真推演 提案审核 版本落地 五步闭环', k: '演进 自演进 Agent 提案 审核 版本 血缘' },
    { p: 'integration.html',t: '集成与部署',     d: '对话式构建 · Agent 工具 · 业务系统接入 · 标准格式 · 运行基线', k: '集成 API MCP RDF JSON-LD 部署 .NET PostgreSQL ARM64' },
    { p: 'boundary.html',   t: '产品边界',       d: '与 CJPlug / CJWork 的职责协同 · 共享内核三产品分工', k: '边界 协同 CJPlug CJWork 共享内核 职责' },
    // —— 预留页（规划中）：排在现有页之后，命中时带「规划中」标记 —— //
    { p: 'quickstart.html', t: '快速开始', w: 1, d: '五分钟跑通', k: '快速开始 入门 跑通 quickstart' },
    { p: 'first-ontology.html', t: '第一个本体', w: 1, d: '从对象到规则', k: '第一个本体 建模 入门' },
    { p: 'guide-model.html', t: '定义对象与关系', w: 1, d: '建模操作指南', k: '对象 关系 建模 定义' },
    { p: 'guide-integration.html', t: '接入数据源与外部 API', w: 1, d: '数据接入指南', k: '数据源 外部 API 接入 集成' },
    { p: 'guide-completion.html', t: '配置补全源与闸门', w: 1, d: '补全配置指南', k: '补全源 闸门 配置 确定性' },
    { p: 'guide-simulation.html', t: '在仿真态验证变更', w: 1, d: '仿真验证指南', k: '仿真 验证 变更 推演' },
    { p: 'guide-proposal.html', t: '提交并审核演进提案', w: 1, d: '提案审核指南', k: '提案 审核 演进' },
    { p: 'guide-deploy.html', t: '私有化离线部署', w: 1, d: '离线部署指南', k: '私有化 离线 部署 ARM64' },
    { p: 'api/index.html', t: 'API 参考首页', w: 1, d: 'API 契约入口', k: 'API 参考 契约 端点' },
    { p: 'api/actions.html', t: 'M2 平台动作目录', w: 1, d: 'sys_ 动作全表', k: 'M2 动作 sys_ 平台动作' },
    { p: 'api/config.html', t: '配置与错误码', w: 1, d: '配置项与错误码表', k: '配置 错误码 error' },
    { p: 'faq.html', t: '常见问题 FAQ', w: 1, d: '常见问题集', k: 'FAQ 常见问题 问答' },
    { p: 'troubleshooting.html', t: '故障排查', w: 1, d: '排障手册', k: '故障 排查 排障 问题' },
    { p: 'changelog.html', t: '版本变更记录', w: 1, d: '版本变更日志', k: '版本 变更 记录 changelog' }
  ];
  var overlay = document.getElementById('searchOverlay');
  var input = document.getElementById('searchInput');
  var results = document.getElementById('searchResults');
  var sel = 0, matched = [];

  function renderResults(q) {
    if (!results) return;
    q = (q || '').trim().toLowerCase();
    matched = SEARCH_INDEX.filter(function (it) {
      if (!q) return true;
      return (it.t + ' ' + it.d + ' ' + it.k).toLowerCase().indexOf(q) !== -1;
    });
    sel = 0;
    if (!matched.length) {
      results.innerHTML = '<div class="d-search-empty">没有找到匹配页面，试试其他关键词</div>';
      return;
    }
    // 预留页（规划中）排到结果末尾
    matched.sort(function (a, b) { return (a.w ? 1 : 0) - (b.w ? 1 : 0); });
    results.innerHTML = matched.map(function (it, i) {
      var flag = it.w ? '<span class="d-search-warn">规划中</span>' : '';
      return '<a class="d-search-res' + (i === 0 ? ' sel' : '') + '" href="' + it.p + '">' +
        '<svg class="icon"><use href="#d-i-file"/></svg><div><b>' + flag + it.t + '</b><small>' + it.d + '</small></div></a>';
    }).join('');
  }
  window.docsOpenSearch = function () {
    if (!overlay) return;
    overlay.classList.add('open');
    if (input) { input.value = ''; renderResults(''); setTimeout(function () { input.focus(); }, 30); }
  };
  window.docsCloseSearch = function () { if (overlay) overlay.classList.remove('open'); };
  if (overlay) overlay.addEventListener('click', function (e) { if (e.target === overlay) window.docsCloseSearch(); });
  if (input) input.addEventListener('input', function () { renderResults(input.value); });
  if (results) results.addEventListener('click', function (e) {
    var a = e.target.closest('.d-search-res');
    if (a) window.docsCloseSearch();
  });
  function moveSel(dir) {
    var items = results ? results.querySelectorAll('.d-search-res') : [];
    if (!items.length) return;
    items[sel].classList.remove('sel');
    sel = (sel + dir + items.length) % items.length;
    items[sel].classList.add('sel');
    items[sel].scrollIntoView({ block: 'nearest' });
  }
  document.addEventListener('keydown', function (e) {
    // ⌘K / Ctrl+K 打开搜索
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); window.docsOpenSearch(); return; }
    if (e.key === 'Escape') { window.docsCloseSearch(); closeMenu(); return; }
    if (overlay && overlay.classList.contains('open')) {
      if (e.key === 'ArrowDown') { e.preventDefault(); moveSel(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); moveSel(-1); }
      else if (e.key === 'Enter') {
        var items = results.querySelectorAll('.d-search-res');
        if (items[sel]) { e.preventDefault(); location.href = items[sel].getAttribute('href'); }
      }
    }
  });

  /* ---------- 章节折叠（板块 / 二级模块，localStorage 记忆） ---------- */
  (function initFold() {
    var KEY = 'cjo-docs-fold';
    var state = {};
    try { state = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { state = {}; }
    function apply(head) {
      var key = head.getAttribute('data-fold');
      var fold = head.parentElement;
      var collapsed = !!state[key];
      fold.classList.toggle('collapsed', collapsed);
      head.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    }
    var heads = document.querySelectorAll('.d-fold-head[data-fold]');
    heads.forEach(function (head) {
      apply(head);
      head.addEventListener('click', function () {
        var key = head.getAttribute('data-fold');
        state[key] = !state[key];
        apply(head);
        try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
      });
    });
    // 当前页所在折叠链自动展开，避免高亮项被藏住
    var active = document.querySelector('.d-nav-item.active');
    if (active) {
      var node = active.parentElement;
      while (node && node !== document.body) {
        if (node.classList && node.classList.contains('fold')) {
          var h = node.querySelector(':scope > .d-fold-head[data-fold]');
          if (h) { state[h.getAttribute('data-fold')] = false; apply(h); }
        }
        node = node.parentElement;
      }
    }
  })();

  /* ---------- 侧栏宽度拖拽（localStorage 记忆，桌面端生效） ---------- */
  (function initResizer() {
    var rz = document.getElementById('dResizer');
    var aside = document.getElementById('sidebar');
    if (!rz || !aside) return;
    var KEY = 'cjo-docs-sidebar-w';
    var MIN = 200, MAX = 420;
    function setWidth(px) {
      px = Math.max(MIN, Math.min(MAX, Math.round(px)));
      root.style.setProperty('--sidebar-w', px + 'px');
      try { localStorage.setItem(KEY, String(px)); } catch (e) {}
    }
    var saved = null;
    try { saved = parseInt(localStorage.getItem(KEY), 10); } catch (e) {}
    if (saved >= MIN && saved <= MAX && window.innerWidth > 820) setWidth(saved);
    function placeGrip() {
      if (window.innerWidth <= 820) { rz.style.display = 'none'; return; }
      var r = aside.getBoundingClientRect();
      rz.style.display = 'flex';
      rz.style.left = Math.round(r.right - 5) + 'px';
    }
    placeGrip();
    window.addEventListener('resize', placeGrip);
    var dragging = false;
    rz.addEventListener('mousedown', function (e) {
      if (window.innerWidth <= 820) return; // 移动端抽屉固定宽度，不参与
      e.preventDefault();
      dragging = true;
      rz.classList.add('dragging');
      document.body.style.cursor = 'col-resize';
    });
    window.addEventListener('mousemove', function (e) {
      if (!dragging) return;
      setWidth(e.clientX - aside.getBoundingClientRect().left);
      placeGrip();
    });
    window.addEventListener('mouseup', function () {
      if (!dragging) return;
      dragging = false;
      rz.classList.remove('dragging');
      document.body.style.cursor = '';
    });
    rz.addEventListener('dblclick', function () {
      root.style.setProperty('--sidebar-w', '264px');
      try { localStorage.setItem(KEY, '264'); } catch (e) {}
    });
  })();

  /* ---------- 目录跳转位置保持（跨页整页导航默认回顶，这里记忆并恢复） ---------- */
  (function initScrollMemory() {
    var KEY = 'cjo-docs-scroll';
    // 离开页面前记录当前页的页面滚动与侧栏滚动
    function save() {
      try {
        var aside = document.getElementById('sidebar');
        sessionStorage.setItem(KEY, JSON.stringify({
          y: Math.round(window.scrollY || document.documentElement.scrollTop || 0),
          side: aside ? Math.round(aside.scrollTop) : 0,
          href: location.href
        }));
      } catch (e) {}
    }
    window.addEventListener('beforeunload', save);
    // 载入后恢复上一次的位置（同源文档站内跳转才恢复；带锚点的页面交给浏览器定位）
    try {
      var raw = sessionStorage.getItem(KEY);
      if (raw) {
        var s = JSON.parse(raw);
        sessionStorage.removeItem(KEY);
        if (location.hash) return; // 有 #锚点时尊重浏览器定位，不覆盖
        if (s && typeof s.y === 'number') {
          requestAnimationFrame(function () {
            requestAnimationFrame(function () {
              window.scrollTo(0, s.y);
              var aside = document.getElementById('sidebar');
              if (aside && typeof s.side === 'number') aside.scrollTop = s.side;
            });
          });
        }
      }
    } catch (e) {}
  })();

  /* ---------- 返回顶部 ---------- */
  var backTop = document.getElementById('backTop');
  if (backTop) {
    backTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        backTop.classList.toggle('show', window.scrollY > 400);
        ticking = false;
      });
    });
  }
})();
