---
layout: compress
# WARNING: Don't use '//' to comment out code, use '{% comment %}' and '{% endcomment %}' instead.
---

{%- comment -%}
  MathJax 配置（覆盖主题默认值）。

  与主题默认配置的唯一区别是 `startup.typeset: false`：
  首屏不再由 MathJax 一次性排版整篇（两篇数二笔记合计 3000+ 公式，
  一次性排版会造成数秒的主线程长任务），改由
  `/assets/js/math-progressive.js` 分块、按可视区域渐进调用
  `MathJax.typesetPromise()`。

  如果该脚本缺失或报错，`_includes/js-selector.html` 里有兜底逻辑，
  会在 MathJax 就绪后整篇排版一次。

  See: <https://docs.mathjax.org/en/latest/options/input/tex.html#tex-options>
{%- endcomment -%}

MathJax = {
  tex: {
    {%- comment -%} start/end delimiter pairs for in-line math {%- endcomment -%}
    inlineMath: [
      ['$', '$'],
      ['\\(', '\\)']
    ],
    {%- comment -%} start/end delimiter pairs for display math {%- endcomment -%}
    displayMath: [
      ['$$', '$$'],
      ['\\[', '\\]']
    ],
    {%- comment -%} equation numbering {%- endcomment -%}
    tags: 'ams'
  },
  startup: {
    {%- comment -%} 关闭启动时的整篇排版，交给渐进脚本按块处理 {%- endcomment -%}
    typeset: false
  },
  options: {
    menuOptions: {
      settings: {
        {%- comment -%}
          MathJax 4.1.3 的 speech worker 起不来时 typesetPromise 永不 resolve
          （https://github.com/mathjax/MathJax/issues/3620，v4.2 修复）。
          关掉 speech / Braille / enrichment / assistiveMml 后，typesetPromise
          恢复正常；代价是公式不再带屏幕阅读语音和 Braille 标签。
        {%- endcomment -%}
        enrich: false,
        speech: false,
        braille: false,
        assistiveMml: false
      }
    }
  }
};