/*!
 * 长文 MathJax 渐进排版 + 屏幕外内容延迟渲染。
 *
 * 背景：数二笔记单页有 3000+ 公式。MathJax 默认在启动时把整篇一次性
 * 转成 CHTML，主线程会被一个很长的任务占住，首屏滚动/交互都卡。
 *
 * 做法：
 *   1. 把正文顶层元素按出现顺序切成若干块（每块最多 CHUNK_SIZE 个）；
 *   2. 只对首屏附近（约 1.25 屏）的块立即排版，其余用 requestIdleCallback
 *      在空闲时逐块排版；用户滚动时优先补当前视口内的块；
 *   3. 每块排版完成后，测量其真实高度并写入 contain-intrinsic-height，
 *      再打上 .math-cv（content-visibility: auto）。这样屏幕外内容不再
 *      参与布局/绘制，同时因为预留高度就是实测高度，不会出现滚动条跳动。
 *
 * 与 `assets/js/data/mathjax.js` 里的 `startup.typeset: false` 配套使用。
 * 兜底逻辑在 `_includes/js-selector.html`。
 */
(function () {
  'use strict';

  window.__mathProgressiveActive = true;

  var CHUNK_SIZE = 8;
  var VIEWPORT_MARGIN = 1.25;
  var VISIBLE_MARGIN = 1.3;
  var FALLBACK_DELAY = 12000;

  // 适合做 content-visibility 的顶层元素（体积大、自包含）
  var CV_SELECTOR = [
    'p', 'ul', 'ol', 'blockquote', 'h2', 'h3', 'h4',
    'pre', '.table-wrapper', '.mermaid-diagram', 'div[class^="language-"]'
  ].join(',');

  var content = document.querySelector('.content');
  if (!content) return;

  var children = Array.prototype.slice.call(content.children);
  var mathEls = children.filter(function (el) {
    var text = el.textContent || '';
    return text.indexOf('$') !== -1 ||
      text.indexOf('\\(') !== -1 ||
      text.indexOf('\\[') !== -1;
  });

  if (!mathEls.length) return;

  var chunks = [];
  for (var i = 0; i < mathEls.length; i += CHUNK_SIZE) {
    chunks.push(mathEls.slice(i, i + CHUNK_SIZE));
  }

  var pending = chunks.slice();
  var queue = Promise.resolve();

  function markRendered(el) {
    if (!el.matches || !el.matches(CV_SELECTOR)) return;

    // content-visibility 会带 paint containment，宽公式会被裁掉。
    // 只对没有横向溢出的块启用；有溢出的保持原样。
    if (el.scrollWidth > el.clientWidth + 1) return;

    var height = Math.ceil(el.getBoundingClientRect().height);
    if (height <= 0) return;
    // 先记住实测高度，再开启 content-visibility，避免滚动条长度跳变。
    el.style.containIntrinsicHeight = 'auto ' + height + 'px';
    el.classList.add('math-cv');
  }

  function typeset(elements) {
    queue = queue
      .then(function () {
        return window.MathJax.typesetPromise(elements);
      })
      .then(function () {
        for (var i = 0; i < elements.length; i++) {
          markRendered(elements[i]);
        }
      })
      .catch(function (err) {
        if (window.console) {
          console.error('[math-progressive] typeset failed:', err);
        }
      });
    return queue;
  }

  function take(chunk) {
    var index = pending.indexOf(chunk);
    if (index !== -1) pending.splice(index, 1);
    typeset(chunk);
  }

  function viewportHeight() {
    return window.innerHeight || 800;
  }

  function typesetNearViewport() {
    var limit = viewportHeight() * VISIBLE_MARGIN;
    for (var i = 0; i < pending.length;) {
      var chunk = pending[i];
      var top = chunk[0].getBoundingClientRect().top;
      if (top > limit) break;

      var last = chunk[chunk.length - 1].getBoundingClientRect();
      if (last.bottom > -viewportHeight() * 0.5) {
        pending.splice(i, 1);
        typeset(chunk);
      } else {
        i++;
      }
    }
  }

  function start() {
    // 首屏附近立即排版
    var limit = viewportHeight() * VIEWPORT_MARGIN;
    while (pending.length) {
      var chunk = pending[0];
      if (chunk[0].getBoundingClientRect().top > limit) break;
      pending.shift();
      typeset(chunk);
    }

    // 其余块在空闲时逐块排版
    var ric = window.requestIdleCallback || function (cb) {
      return window.setTimeout(function () {
        cb({ timeRemaining: function () { return 0; } });
      }, 200);
    };

    function idle() {
      if (!pending.length) return;
      var chunk = pending.shift();
      typeset(chunk);
      ric(idle, { timeout: 1500 });
    }
    ric(idle, { timeout: 1500 });

    // 滚动时优先处理进入视口的块
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking || !pending.length) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        ticking = false;
        typesetNearViewport();
      });
    }, { passive: true });

    // 硬兜底：12s 后仍未排完的，全部排掉（仍按块串行，避免一次长任务）
    window.setTimeout(function () {
      if (!pending.length) return;
      var rest = pending.splice(0);
      for (var i = 0; i < rest.length; i++) typeset(rest[i]);
    }, FALLBACK_DELAY);
  }

  (function whenReady() {
    if (
      window.MathJax &&
      window.MathJax.startup &&
      window.MathJax.startup.promise &&
      window.MathJax.typesetPromise
    ) {
      window.MathJax.startup.promise.then(start, start);
      return;
    }
    window.setTimeout(whenReady, 50);
  })();
})();