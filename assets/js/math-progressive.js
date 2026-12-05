/*!
 * 长文 MathJax 渐进排版 + 屏幕外内容延迟渲染。
 *
 * 背景：数二笔记单页有 3000+ 公式。MathJax 默认在启动时把整篇一次性
 * 转成 CHTML，主线程会被一个很长的任务占住，首屏滚动/交互都卡。
 *
 * 做法：
 *   1. 把正文按 DOM 顺序切成连续块（每块最多 CHUNK_SIZE 个含公式的元素）；
 *   2. 只对首屏附近（约 1.25 屏）的块立即排版，其余用 requestIdleCallback
 *      在空闲时逐块排版；用户滚动时优先补当前视口内的块；
 *   3. 每块排版完成后，测量其真实高度并写入 contain-intrinsic-height，
 *      再打上 .math-cv（content-visibility: auto）。这样屏幕外内容不再
 *      参与布局/绘制，同时因为预留高度就是实测高度，不会出现滚动条跳动。
 *
 * 移动端（窄屏 / saveData / 2G）另走一套调度，桌面逻辑不变：
 *   - 块更小（4 个含公式元素），单次长任务更短，滚动时不容易掉帧；
 *   - 只预排视口下方 2.2 屏、上方 1 屏以内的块，更远的不动，滚到才排；
 *   - 没有“12s 后整篇排完”的兜底（那正是手机上打开十几秒后突然卡一下的原因），
 *     停手后每次只补一块，永远不铺满队列；
 *   - 打印、点目录跳锚点时临时放宽窗口（2.5s），保证跳过去看到的是公式而不是源码。
 *
 * 与 `assets/js/data/mathjax.js` 里的 `startup.typeset: false` 配套使用。
 * 兜底逻辑在 `_includes/js-selector.html`（它靠 window.__mathMobileGated
 * 判断是否跳过整篇兜底）。
 */
(function () {
  'use strict';

  window.__mathProgressiveActive = true;

  // 移动端判据：窄屏，或浏览器报告省流 / 2G
  var isMobile = (function () {
    try {
      var c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      if (c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || ''))) return true;
      return !!(window.matchMedia && window.matchMedia('(max-width: 768px)').matches);
    } catch (e) {
      return false;
    }
  })();
  window.__mathMobileGated = isMobile;

  var CHUNK_SIZE = isMobile ? 4 : 8;
  var VIEWPORT_MARGIN = 1.25;
  var VISIBLE_MARGIN = 1.3;
  var FALLBACK_DELAY = 12000;
  var MAX_READY_TRIES = 1200; // 50ms * 1200 = 60s

  // 移动端窗口：下方 2.2 屏、上方 1 屏；跳锚点时按落点直接取块
  var MOBILE_LOOKAHEAD = 2.2;
  var MOBILE_LOOKBEHIND = 1.0;
  var MOBILE_GAP = 90;

  // 适合做 content-visibility 的顶层元素（体积大、自包含）
  var CV_SELECTOR = [
    'p', 'ul', 'ol', 'blockquote', 'h2', 'h3', 'h4',
    'pre', '.table-wrapper', '.math-text-block', '.mermaid-diagram',
    'div[class^="language-"]'
  ].join(',');

  var content = document.querySelector('.content');
  if (!content) return;

  function textHasMath(text) {
    return text.indexOf('$') !== -1 ||
      text.indexOf('\\(') !== -1 ||
      text.indexOf('\\[') !== -1;
  }

  // kramdown 会把独占一行的行间公式输出成 `.content` 下的裸文本节点
  // （例如 `\[...\]`），它们不属于任何元素，按元素分块会漏掉。
  // 这里先把这类文本节点包成块，既方便分块排版，也能套 content-visibility。
  var children = [];
  var node = content.firstChild;
  while (node) {
    var next = node.nextSibling;
    if (node.nodeType === 3) { // TEXT_NODE
      if (textHasMath(node.nodeValue || '')) {
        var wrapper = document.createElement('div');
        wrapper.className = 'math-text-block';
        content.insertBefore(wrapper, node);
        wrapper.appendChild(node);
        children.push(wrapper);
      }
    } else if (node.nodeType === 1) { // ELEMENT_NODE
      children.push(node);
    }
    node = next;
  }

  // 按 DOM 顺序切连续块：每块最多 CHUNK_SIZE 个含公式的元素。
  // 这样一块覆盖的页面高度可控，滚动优先级的粒度也更细。
  var chunks = [];
  var current = [];
  var mathCount = 0;
  for (var i = 0; i < children.length; i++) {
    var child = children[i];
    current.push(child);
    if (textHasMath(child.textContent || '')) mathCount++;
    if (mathCount >= CHUNK_SIZE) {
      chunks.push(current);
      current = [];
      mathCount = 0;
    }
  }
  if (current.length && mathCount > 0) chunks.push(current);

  if (!chunks.length) return;

  var pending = chunks.slice();
  var remaining = chunks.length;
  var queue = Promise.resolve();

  // 便于控制台/自动化排查（不影响正常流程）
  window.__mathProgressiveState = function () {
    return { pending: pending.length, remaining: remaining };
  };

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
      })
      .then(function () {
        remaining--;
        if (remaining <= 0) {
          window.__mathProgressiveDone = true;
        }
      });
    return queue;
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

  // 把剩余全部块按顺序排掉（只有打印/兜底才用）
  function typesetAll() {
    if (!pending.length) return;
    var rest = pending.splice(0);
    for (var i = 0; i < rest.length; i++) typeset(rest[i]);
  }

  // —— 桌面：首屏立即排，其余走空闲队列 ——
  function startDesktop() {
    // 其余块在空闲时逐块排版：等上一块真正排完再排下一块，
    // 避免空闲回调把整条队列一次性堆满、退化成连续长任务。
    var ric = window.requestIdleCallback || function (cb) {
      return window.setTimeout(function () {
        cb({ timeRemaining: function () { return 0; } });
      }, 200);
    };

    function idle() {
      if (!pending.length) return;
      var chunk = pending.shift();
      typeset(chunk).then(function () {
        if (pending.length) ric(idle, { timeout: 1500 });
      });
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

  // —— 移动端：视口门控，只排窗口内的块 ——
  function startMobile() {
    var busy = false;

    function ahead() {
      return viewportHeight() * MOBILE_LOOKAHEAD;
    }

    // 块位置一律换成文档坐标，跳转/甩动后也能立即定位
    function docTop(chunk) {
      return chunk[0].getBoundingClientRect().top + window.scrollY;
    }

    // pending 按 DOM 顺序，二分找第一个"文档位置 >= y"的块
    function firstAtOrAfter(y) {
      var lo = 0;
      var hi = pending.length - 1;
      var ans = -1;
      while (lo <= hi) {
        var mid = (lo + hi) >> 1;
        if (docTop(pending[mid]) >= y) {
          ans = mid;
          hi = mid - 1;
        } else {
          lo = mid + 1;
        }
      }
      return ans;
    }

    function pump() {
      if (busy || !pending.length) return;

      var y = window.scrollY;
      // 从"窗口上沿往回 1 屏"开始找：跳转后队列里前面的块都被跳过了，
      // 不能只看队首，否则会一直卡住不往下走
      var idx = firstAtOrAfter(y - viewportHeight() * MOBILE_LOOKBEHIND);
      if (idx < 0) return;
      if (docTop(pending[idx]) > y + ahead()) return; // 下一个还没进窗口

      busy = true;
      var chunk = pending.splice(idx, 1)[0];
      typeset(chunk).then(function () {
        busy = false;
        window.setTimeout(pump, MOBILE_GAP);
      });
    }

    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        ticking = false;
        pump();
      });
    }, { passive: true });

    // 停手后仍在窗口内继续补；窗口内没有可排的，退到 1.2s 一轮，开销可忽略
    (function tick() {
      pump();
      window.setTimeout(tick, pending.length ? 400 : 1200);
    })();

    // 打印要看到全部公式
    window.addEventListener('beforeprint', typesetAll);

    // 点目录跳锚点：直接排落点附近的 6 块，不管落点在多远
    window.addEventListener('hashchange', function () {
      window.setTimeout(function () {
        var id = decodeURIComponent((window.location.hash || '').slice(1));
        var target = id ? document.getElementById(id) : null;
        var idx = 0;
        if (target) {
          var tTop = target.getBoundingClientRect().top - viewportHeight();
          for (var i = 0; i < pending.length; i++) {
            if (pending[i][0].getBoundingClientRect().top >= tTop) { idx = i; break; }
          }
        }
        var burst = pending.splice(idx, 6);
        for (var j = 0; j < burst.length; j++) typeset(burst[j]);
        window.setTimeout(pump, 200);
      }, 80);
    });
  }

  function start() {
    // 首屏附近立即排版（移动端只排 1 屏，剩下的交给门控）
    var limit = viewportHeight() * (isMobile ? 1 : VIEWPORT_MARGIN);
    while (pending.length) {
      var chunk = pending[0];
      if (chunk[0].getBoundingClientRect().top > limit) break;
      pending.shift();
      typeset(chunk);
    }

    if (isMobile) {
      startMobile();
    } else {
      startDesktop();
    }
  }

  var readyTries = 0;
  var started = false;

  function safeStart() {
    if (started) return;
    started = true;
    start();
  }

  (function whenReady() {
    if (
      window.MathJax &&
      window.MathJax.startup &&
      window.MathJax.startup.promise &&
      window.MathJax.typesetPromise
    ) {
      window.MathJax.startup.promise.then(safeStart, safeStart);
      return;
    }
    // MathJax 没加载出来时不要无限轮询空转；
    // 超过 60s 放弃，交给页面里的兜底脚本/浏览器控制台提示。
    if (++readyTries >= MAX_READY_TRIES) {
      if (window.console) {
        console.warn('[math-progressive] MathJax not ready after 60s, stop waiting.');
      }
      return;
    }
    window.setTimeout(whenReady, 50);
  })();
})();