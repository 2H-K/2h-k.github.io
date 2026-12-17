---
title: "数二 · 高等数学笔记"
description: 无
date: 2026-10-28 19:30:00 +0800
categories: ["数学二", "高数"]
math: true
---

> 适用范围：数二（高数 + 线代）。数二高数不考：空间解析几何、三重积分、曲线/曲面积分、无穷级数。

> 全文颜色约定：<span class="hl-red">红色 = 符号 / 易错</span>，<span class="hl-orange">橙色 = 条件 / 区别</span>，<span class="hl-green">绿色 = 结论 / 必背</span>，<span class="hl-blue">蓝色 = 定义 / 基本关系</span>。

---

## 第一章 函数、极限、连续

### 1.1 函数

**定义**：设数集 $D\subset\mathbb{R}$，若存在对应法则 $f$，使每个 $x\in D$ 都有唯一确定的 $y$ 与之对应，则称 $f:D\to\mathbb{R}$ 为定义在 $D$ 上的函数，记 $y=f(x)$。$D$ 为定义域，$$f(D)=\{f(x)\mid x\in D\}$$ 为值域。

**几个特殊函数**：

- 绝对值函数：$$\lvert x\rvert =\begin{cases}x,&x\ge0\\-x,&x<0\end{cases}$$
- 符号函数：$$\operatorname{sgn}x=\begin{cases}1,&x>0\\0,&x=0\\-1,&x<0\end{cases}$$，有 $x=\lvert x\rvert \operatorname{sgn}x$
- 取整函数：$[x]$（不超过 $x$ 的最大整数），有 $x-1<[x]\le x$，$[x+n]=[x]+n$

**函数的四种特性**（判定流程见 §1.1.1，结论见 §1.1.2，例题见 §1.1.3）：

| 特性 | 定义 | 判定动作 |
|---|---|---|
| 有界性 | $\exists M>0$，使 $\lvert f(x)\rvert \le M,\ \forall x\in X$；否则无界 | 找"危险点"：区间端点、间断点、$x\to\infty$ 的行为 |
| 单调性 | 单增：$x_1<x_2\Rightarrow f(x_1)<f(x_2)$；单减：$x_1<x_2\Rightarrow f(x_1)>f(x_2)$ | 定义法（取两点比）/ 导数法 $f'\gtrless0$（§2.5） |
| 奇偶性 | 定义域关于原点对称；$f(-x)=f(x)$ 为偶，$f(-x)=-f(x)$ 为奇 | <span class="hl-orange">先查定义域</span>，再算 $f(-x)$ 并化简比较 |
| 周期性 | $\exists T>0$，$f(x+T)=f(x),\ \forall x\in D$ | 找"平移不变"结构；证"不是周期"时比较 $f(x+T)$ 与 $f(x)$ |

> **【大纲定位】** 数二大纲对四性的要求是"<span class="hl-orange">了解</span>"：直接考多是选择/填空里的"性质判断题"，更多时候是作为**解题工具**出现在证明题与计算题中（什么时候该想到它，见 §1.1.2）。

#### 1.1.1 判定流程：Step 0–4

**Step 0 · 先看定义域**：定义域是一切判定的地基。
- 定义域不关于原点对称 ⇒ 直接出局"奇/偶"（如 $\ln x$、$y=\frac{1}{x-1}$）；
- 定义域有"洞"（$\tan x$、$\frac{1}{x}$）⇒ 先看洞附近是否 $\to\pm\infty$，这直接决定有界性。

**Step 1 · 奇偶（最快、结论最硬）**：定义域对称 + 化简 $f(-x)$。
- $f(-x)=f(x)$ ⇒ 偶；$f(-x)=-f(x)$ ⇒ 奇；都不满足 ⇒ 非奇非偶；
- <span class="hl-red">$f\equiv0$ 既奇又偶</span>；奇函数必有 $f(0)=0$（若 $0\in D$）。

**Step 2 · 周期**：找"加上同一个数后不变"的结构。
- 直接成立：$f(x+T)=f(x)$；
- 变号型：$f(x+a)=-f(x)\Rightarrow 2a$ 是周期；
- 取倒数型：$f(x+a)=\frac{1}{f(x)}\Rightarrow 2a$ 是周期；
- 平移加常数型：$f(x+a)=f(x)+b\ (b\ne0)\Rightarrow$ <span class="hl-red">无周期</span>；
- 一般递推型 $f(x)=f(x-a)+g(x)$（$g$ 非常数，且 $f$ 只在初始区间给表达式）：迭代 $m$ 次看 $\sum_{k=0}^{m-1}g(x-ka)$ 是否恒消为零，消零则周期为 $ma$（例：$g=\sin x$、$a=\pi$，$\sin x+\sin(x-\pi)=0$，两步消零 ⇒ 周期 $2\pi$）；求积分时按长度 $a$ 拆区间，每段用递推把自变量降回初始区间；
- <span class="hl-orange">证"不是周期函数"的严格写法</span>：假设存在周期 $T>0$，把 $f(x+T)$ 算出来与 $f(x)$ 比；若含 $x$ 这类非周期因子，比系数会逼出 $T=0$，矛盾（例 1）。

**Step 3 · 单调**：三选一。
- 定义法：取 $x_1<x_2$ 比较 $f(x_1),f(x_2)$（适合分段函数、选择题）；
- 导数法：$f'(x)>0$（$<0$）⇒ 单调增（减）（§2.5）；
- 复合保序：内增外增得增、内增外减得减、内减外增得减、内减外减得增；
- <span class="hl-orange">与奇偶联动</span>：奇函数在关于原点对称的两个区间上单调性<span class="hl-green">相同</span>，偶函数<span class="hl-orange">相反</span>。

**Step 4 · 有界**：先找"危险点"，再看三类有界源。
- 危险点：区间端点、间断点、$x\to\infty$ 的行为（$\tan x$ 型）；
- 有界源：$\lvert\sin x\rvert\le1$、$\lvert\operatorname{arctan}x\rvert\le\frac{\pi}{2}$、<span class="hl-green">闭区间上连续 ⇒ 有界</span>（§1.6）、<span class="hl-green">有界 × 无穷小 = 0</span>（§1.5）；
- <span class="hl-orange">证无界的标准写法</span>：构造 $x_k\to\infty$（或趋近间断点），使 $\lvert f(x_k)\rvert\to\infty$。

#### 1.1.2 必背结论

1. 奇函数：$f(0)=0$（若 $0\in D$）；在关于原点对称的区间上单调性相同。偶函数单调性相反。<span class="hl-red">$f\equiv0$ 既奇又偶</span>。
2. 周期 + 单调 ⇒ 常函数；周期 + 连续 ⇒ 在 $\mathbb{R}$ 上有界；周期函数在无穷远处极限存在 ⇒ 常函数（例 3）。
3. 周期函数积分：$\int_a^{a+T}f=\int_0^T f$，每个周期上的积分相等。
4. 严格单调 ⇒ 单射 ⇒ 有反函数；$f$ 与 $f^{-1}$ 单调性相同，图像关于 $y=x$ 对称。
5. 偶函数在 $0$ 处可导 ⇒ $f'(0)=0$；<span class="hl-orange">奇函数不一定</span>（反例见附录 6），但奇函数处处可导时 $f'$ 是偶函数。
6. 奇函数若在 $0$ 处取极值且可导，则 $f'(0)=0$（费马引理，§2.4）。
7. $f$ 奇 ⇒ $\int_0^x f(t)dt$ 偶；$f$ 偶 ⇒ $\int_0^x f(t)dt$ 奇。
8. 闭区间上连续 ⇒ 有界，且取得最大值最小值（§1.6）。
9. 有界 × 无穷小 $=0$；无穷大 ÷ 有界（极限非 $0$）$=$ 无穷大。
10. 证明方程有唯一解 $=$ <span class="hl-green">连续给存在，单调给唯一</span>（例 4）。

**用到哪去找**：对称区间定积分、二重积分对称性见 §3.2、§5.3；单调有界准则见 §1.2；极值与不等式证明见 §2.5。

#### 1.1.3 例题：四性怎么用

**例 1 · 四性判断（选择题的逐项排除法）**：设 $f(x)=x\tan x\cdot e^{\sin x}$，则 $f$ 是（　）　A. 偶函数　B. 无界函数　C. 周期函数　D. 单调函数

<span class="hl-blue">信号识别</span>：四个选项正好对应四性 ⇒ <span class="hl-green">逐项排除</span>，顺序按 Step 1→4。

- **A（偶）**：$f(-x)=(-x)\tan(-x)e^{-\sin x}=x\tan x\,e^{-\sin x}\ne f(x)$ ⇒ 非偶 ⇒ A 错。
- **C（周期）**：设 $T>0$ 为周期。由 $f(0)=0=f(T)$ 且 $T>0$ 得 $\tan T=0$，即 $T=k\pi$（$k\ge1$）。于是 $\tan(x+T)=\tan x$、$\sin(x+T)=\sin x$，代入 $f(x+T)=f(x)$ 得 $(x+T)e^{\sin x}=xe^{\sin x}$ ⇒ $T=0$，与 $T>0$ 矛盾 ⇒ 非周期 ⇒ C 错。
- **D（单调）**：取 $x_1=\frac{\pi}{4}<x_2=\frac{3\pi}{4}$，有 $f(x_1)>0>f(x_2)$，与单增矛盾；再取 $x_1=\frac{3\pi}{4}<x_2=\frac{5\pi}{4}$，有 $f(x_1)<0<f(x_2)$，与单减矛盾 ⇒ 非单调 ⇒ D 错。
- **B（无界）**：取 $x_k=2k\pi+\frac{\pi}{2}\to+\infty$，$\tan x_k\to+\infty$，$x_ke^{\sin x_k}\to\infty$，故 $\lvert f(x_k)\rvert\to\infty$ ⇒ 无界。

答案：<span class="hl-green">B</span>。

**例 2 · 有界性判定（只看危险点）**：$f(x)=\frac{\lvert x\rvert\sin(x-2)}{x(x-1)(x-2)^2}$ 在下列哪个区间内有界（　）　A. $(-1,0)$　B. $(0,1)$　C. $(1,2)$　D. $(2,3)$

<span class="hl-blue">信号识别</span>："在某区间是否有界" ⇒ 区间内部连续 ⇒ 只需检查**端点与间断点邻域**（局部有界性，§1.3）。

- B：$x\to1^{-}$ 时分子 $\to\sin(-1)\ne0$、分母 $\to0$ ⇒ $\lvert f\rvert\to\infty$ ⇒ 无界；
- C、D：$x\to2$ 时 $\sin(x-2)\sim-(x-2)$，分母含 $(x-2)^2$，故 $f\sim-\frac{1}{x-2}$ ⇒ 无界；
- A：唯一危险点 $x\to0^{-}$：$f=\frac{\lvert x\rvert}{x}\cdot\frac{\sin(x-2)}{(x-1)(x-2)^2}\to(-1)\cdot\frac{-\sin2}{-4}=-\frac{\sin2}{4}$，有限 ⇒ 有界。

答案：<span class="hl-green">A</span>。

**例 3 · 周期性 → 常函数（极限型）**：设 $f$ 是以 $T>0$ 为周期的连续函数，且 $\lim_{x\to+\infty}f(x)=A$ 存在，证明 $f(x)\equiv A$。

证明：任取 $x\in\mathbb{R}$，令 $x_n=x+nT\to+\infty$。由周期性 $f(x_n)=f(x)$（与 $n$ 无关）；由极限存在 $f(x_n)\to A$。由数列极限唯一性，$f(x)=A$。

<span class="hl-orange">对照</span>：$\sin x$、$\tan x$ 有周期但无穷远处极限不存在——"周期 + 无穷远极限"这个组合本身就是强信号。

**例 4 · 单调 + 连续 → 唯一解（证明题模板）**：证明方程 $x-\sin x-1=0$ 在 $[0,\pi]$ 上有唯一解。

- 存在性：$F(x)=x-\sin x-1$ 在 $[0,\pi]$ 上连续，$F(0)=-1<0$，$F(\pi)=\pi-1>0$ ⇒ 零点定理（§1.6）；
- 唯一性：$F'(x)=1-\cos x\ge0$ ⇒ $F$ 单调不减 ⇒ $F$ 至多有一个零点 ⇒ 唯一。

<span class="hl-green">套路</span>："证明方程有唯一解" = <span class="hl-green">连续性给存在，单调性给唯一</span>，两个关键词缺一不可。

**例 5 · 奇偶性 → 定积分化简**：设 $f$ 在 $[-1,1]$ 上连续且为奇函数，求 $\int_{-1}^{1}f(x)dx$；若 $f$ 为偶函数呢？

- 奇：$\int_{-1}^{1}f=0$（对称区间上奇函数的积分为 $0$，§3.2）；
- 偶：$\int_{-1}^{1}f=2\int_{0}^{1}f$。

变上限版本：设 $f(x)=\int_{0}^{\sin x}\sin^{3}t\,dt$，$g(x)=\int_{0}^{x}f(t)\,dt$，判断 $f,g$ 的奇偶性。

- $\sin^{3}t$ 是奇函数 ⇒ $h(x)=\int_{0}^{x}\sin^{3}t\,dt$ 是偶函数；
- $f(x)=h(\sin x)$：偶函数复合 $\sin$ 仍是偶函数；
- $f$ 偶 ⇒ $g(x)=\int_{0}^{x}f(t)dt$ 是奇函数。

答案：<span class="hl-green">$f$ 偶、$g$ 奇</span>。

**反函数**：$y=f(x)$ 单射（如单调）才有反函数 $x=f^{-1}(y)$，习惯写成 $y=f^{-1}(x)$。$f$ 与 $f^{-1}$ 图像关于 $y=x$ 对称，单调性相同（见 §1.1.2 第 4 条）。

**复合函数**：$y=f(u),\ u=g(x)$，$y=f[g(x)]$。

**基本初等函数**：幂函数、指数函数、对数函数、三角函数、反三角函数。

**三角函数恒等式**：

$$\sin^2x+\cos^2x=1,\quad 1+\tan^2x=\sec^2x,\quad 1+\cot^2x=\csc^2x$$

$$\sin 2x=2\sin x\cos x,\quad \cos2x=\cos^2x-\sin^2x=2\cos^2x-1=1-2\sin^2x$$

$$\sin x+\sin y=2\sin\frac{x+y}{2}\cos\frac{x-y}{2},\quad \sin x-\sin y=2\cos\frac{x+y}{2}\sin\frac{x-y}{2}$$

$$\cos x+\cos y=2\cos\frac{x+y}{2}\cos\frac{x-y}{2},\quad \cos x-\cos y=-2\sin\frac{x+y}{2}\sin\frac{x-y}{2}$$

**反三角函数**：

$$\arcsin x\in\left[-\frac{\pi}{2},\frac{\pi}{2}\right],\quad \arccos x\in[0,\pi],\quad \arctan x\in\left(-\frac{\pi}{2},\frac{\pi}{2}\right)$$

$$\arcsin x+\arccos x=\frac{\pi}{2},\quad \arctan x+\operatorname{arccot}x=\frac{\pi}{2}$$

### 1.2 数列极限

**定义（$\varepsilon$-$N$）**：$\lim_{n\to\infty}x_n=a\iff \forall\varepsilon>0,\ \exists N\in\mathbb{N}^+$，当 $n>N$ 时，$\lvert x_n-a\rvert <\varepsilon$。

**收敛数列的性质**：

1. 极限唯一；
2. 有界性：收敛数列必有界（无界必发散）；
3. 保号性：若 $\lim x_n=a>0$（或 $<0$），则 $\exists N$，$n>N$ 时 $x_n>0$（或 $<0$）；
4. 收敛数列的子列也收敛，且极限相同。

**推论**：若有两个子列收敛于不同值，则数列发散（常用于判断含 $(-1)^n$、分段数列）。改变数列的有限项不影响其极限。若 $\lim_{n\to\infty}\frac{x_{n+1}}{x_n}=1$，<span class="hl-red">不能推出数列收敛</span>（反例：$x_n=n$）。

**存在准则**：

- 单调有界准则：单调有界数列必有极限；
- 夹逼准则：$y_n\le x_n\le z_n$，且 $\lim y_n=\lim z_n=a$，则 $\lim x_n=a$。

> **【理解】** 递推数列用单调有界准则时，单调性三条路并列：作差 $x_{n+1}-x_n$、作商 $\frac{x_{n+1}}{x_n}$、<span class="hl-green">单调中介</span>。第三条：$g$ 在取值范围内严格单调，则比较 $x_{n+1}$ 与 $x_n$ 等价于比较 $g(x_{n+1})$ 与 $g(x_n)$（$g$ 严格增则不等号同向，严格减则反向）。$g$ 从题面读——$x_n>0$ 且递推含 $e^{x}$，取 $g(x)=e^x$；含 $\ln x$ 取 $\ln x$；含 $\arctan x$ 取 $\arctan x$。例如证 $x_{n+1}<x_n$，改证 $e^{x_{n+1}}<e^{x_n}$，把递推代入后指数自己消掉。这就是用一个明显单调的函数当桥梁，原数列的单调性跟着过来。

**两个递推无穷小比衰减速度**：要证 $y_n=o(x_n)$，先确认 $x_n,y_n\to0$，再令比值 $r_n=\frac{y_n}{x_n}$，考察相邻两项的比值 $\frac{r_{n+1}}{r_n}$。若它趋于 $0$ 或某个小于 $1$ 的数，就能得到几何衰减的估计，而不必求出 $x_n$ 的通项。

以 2023 数二 #3 为例，$x_1=y_1=\frac12$，$x_{n+1}=\sin x_n$，$y_{n+1}=y_n^2$。由 $0<\sin t<t$（$0<t\le\frac12$），$x_n$ 单调递减且有下界 $0$；设极限为 $\ell$，对递推式取极限得 $\ell=\sin\ell$，故 $\ell=0$。另一支直接有

$$y_n=\left(\frac12\right)^{2^{n-1}}\to0.$$

令 $r_n=\frac{y_n}{x_n}>0$，则

$$\frac{r_{n+1}}{r_n}
=\frac{y_{n+1}/x_{n+1}}{y_n/x_n}
=\frac{y_n^2}{\sin x_n}\cdot\frac{x_n}{y_n}
=y_n\frac{x_n}{\sin x_n}.$$

因为 $y_n\to0$、$\frac{x_n}{\sin x_n}\to1$，所以 $\frac{r_{n+1}}{r_n}\to0$。取 $q=\frac12$，当 $n$ 足够大时有 $r_{n+1}\le qr_n$，递推得到

$$0<r_n\le r_Nq^{n-N}\to0.$$

因此 $\frac{y_n}{x_n}\to0$，即 $y_n=o(x_n)$。这里真正起作用的是“比值的相邻比值”；只看到 $y_{n+1}=y_n^2$ 很快，并不能直接代替严格证明。

### 1.3 函数极限

**定义**：$\lim_{x\to x_0}f(x)=A\iff \forall\varepsilon>0,\ \exists\delta>0$，当 $0<\lvert x-x_0\rvert <\delta$ 时，$\lvert f(x)-A\rvert <\varepsilon$。

- 左极限 $f(x_0^-)$、右极限 $f(x_0^+)$；
- 极限存在 $\iff$ 左右极限都存在且相等。

**三类必分左右（或必分 $+\infty$ / $-\infty$）的结构**：算之前先认结构，漏一侧就是整题错，这一行不是背定义。

| 结构 | 分叉点 | 两侧去向 |
|---|---|---|
| 分段函数在分界点；含 $\lvert x\rvert$、$\sqrt{x^2}$、$\ln\lvert x\rvert$、$\dfrac{x}{\lvert x\rvert}$ 的式子 | 分界点、绝对值变号点（多为 $0$） | 两侧表达式不同，各代各的支；$\dfrac{x}{\lvert x\rvert}$ 左 $-1$、右 $1$ |
| $e^{1/x}$、$e^{1/(x-x_0)}$、$a^{1/x}$，以及 $e^x$ 在 $x\to\pm\infty$ | $x_0$，或 $\infty$ 的两个方向 | $\frac1x$ 把 $0^+$、$0^-$ 送到 $+\infty$、$-\infty$，指数一端 $+\infty$、一端 $0$（$a<1$ 时两端对调）；$e^x$ 在 $+\infty$ 为 $+\infty$、$-\infty$ 为 $0$ |
| $\arctan\dfrac{1}{x-x_0}$、$\operatorname{arccot}\dfrac{1}{x-x_0}$，以及 $\arctan x$、$\operatorname{arccot}x$ 在 $x\to\pm\infty$ | $x_0$，或 $\infty$ 的两个方向 | 反正切的自变量一端 $+\infty$、一端 $-\infty$：$\arctan$ 左 $-\frac\pi2$、右 $\frac\pi2$；$\arccot$ 左 $\pi$、右 $0$；$x\to\pm\infty$ 时 $\arctan x\to\pm\frac\pi2$、$\operatorname{arccot}x\to0,\pi$ |

> 认法只有一条：问极限过程在分界点两侧走的是不是同一支。分段换支、指数在两端发散方向相反、反正切自变量在两端符号相反，三种是同一件事的不同外衣。两侧都算完再下结论：相等写"极限存在"，不等写"不存在"并注明两个单侧值。

**性质**：唯一性、局部有界性、局部保号性。

**函数极限与数列极限的关系**：

- 若 $\lim_{x\to x_0}f(x)=A$，则对任意 $x_n\to x_0$（$x_n\ne x_0$），都有 $\lim f(x_n)=A$；
- 若能找到两个趋于 $x_0$ 的数列使 $f(x_n)$ 极限不同，则 $\lim f(x)$ 不存在。

**两个重要极限**：

<div class="hl-green" markdown="1">

$$\lim_{x\to0}\frac{\sin x}{x}=1,\qquad \lim_{x\to\infty}\left(1+\frac{1}{x}\right)^x=e\ \left(\text{即}\ \lim_{x\to0}(1+x)^{1/x}=e\right)$$

</div>

**复合函数的极限**：设 $\lim_{x\to x_0}g(x)=k$，$\lim_{u\to k}f(u)=A$。若 $g(x)\ne k$ 于 $x_0$ 的某去心邻域，或 $f$ 在 $k$ 连续（即 $f(k)=A$），则 $\lim_{x\to x_0}f(g(x))=A$。

> 两个条件缺一不可，教材写的是充分条件，别当充要条件用。内层恒取 $k$ 而 $f(k)$ 无定义时，复合式在去心邻域内处处无定义，极限不存在；$f(k)$ 有定义但 $f(k)\ne A$ 时，复合恒等于 $f(k)$，极限是 $f(k)$ 而不是 $A$。两档反例见附录 6"极限"。

### 1.4 无穷小与无穷大

**无穷小**：极限为 $0$ 的变量。无穷小与函数极限的关系：$\lim f(x)=A\iff f(x)=A+\alpha$，其中 $\alpha\to0$。

**无穷大**：绝对值无限增大（$\forall M>0,\ \exists\delta,\ 0<\lvert x-x_0\rvert <\delta$ 时 $\lvert f(x)\rvert >M$）。无穷大与无穷小：在同一极限过程中，无穷大的倒数为无穷小；非零无穷小的倒数为无穷大。

**无穷小的比较**（设 $\alpha,\beta\to0$，且 $\lim\frac{\beta}{\alpha}=c$）：

- $c=0$：$\beta$ 是 $\alpha$ 的高阶无穷小，记 $\beta=o(\alpha)$；
- $c\ne0$：同阶无穷小；
- $c=1$：等价无穷小，记 $\alpha\sim\beta$；
- $\lim\frac{\beta}{\alpha^k}=c\ne0$：$\beta$ 是 $\alpha$ 的 $k$ 阶无穷小。

**等价无穷小替换定理**：$\alpha\sim\alpha',\ \beta\sim\beta'$，且 $\lim\frac{\beta'}{\alpha'}$ 存在，则 $\lim\frac{\beta}{\alpha}=\lim\frac{\beta'}{\alpha'}$。

> 注意：等价无穷小只能用于**乘除因子**，<span class="hl-red">加减中不能直接替换</span>（加减需用泰勒展开）。→ 什么信号下必须改用泰勒，见 §1.5.2。

**常用等价无穷小（$x\to0$）**：

$$\sin x\sim\tan x\sim\arcsin x\sim\arctan x\sim x,\quad e^x-1\sim x,\quad a^x-1\sim x\ln a$$

$$\ln(1+x)\sim x,\quad 1-\cos x\sim\frac12x^2,\quad (1+x)^a-1\sim ax$$

$$\sqrt{1+x}-1\sim\frac12x,\quad x-\sin x\sim\frac16x^3,\quad x-\tan x\sim-\frac13x^3$$

$$\sqrt{1+x^2}-1\sim\frac12x^2$$

$$\tan x-x\sim\frac13x^3,\quad x-\arcsin x\sim-\frac16x^3,\quad x-\arctan x\sim\frac13x^3$$

$$\sec x-1\sim\frac12x^2,\quad x-\ln(1+x)\sim\frac12x^2$$

> **【理解】** 高阶等价无穷小由泰勒展开直接得到，不必单独记：$\sin x=x-\frac{x^3}{6}+o(x^3)$，故 $x-\sin x\sim\frac{x^3}{6}$；$\tan x=x+\frac{x^3}{3}+o(x^3)$，故 $\tan x-x\sim\frac{x^3}{3}$。（各函数的完整展开见 §1.5.3 泰勒展开表）

**经典差的三个变体**：

$$3\sin x-\sin 3x\sim 4x^3,\qquad x-\sin(ax)\sim(1-a)x+\frac{a^3}{6}x^3$$

- 第一式是 2011 数二 #1 的母例：逐项替换成 $3x-3x=0$，把三次项一起消掉，答案就变成 $k=1$ 或"不存在"；
- 第二式说明含参时<span class="hl-red">一次项必须先消掉</span>才有资格谈"与 $x^2$、$x^3$ 同阶"，2009 数二 #2 就是让 $x-\sin(ax)$ 与 $x^2\ln(1-bx)\sim-bx^3$ 等价，推出 $a=1$、$b=-\frac16$；
- 幂次落在函数上时阶要相乘：$(1-\cos x)^{1/\alpha}\sim\left(\frac{x^2}{2}\right)^{1/\alpha}$ 的阶是 $\frac2\alpha$，不是 $2\alpha$，2014 数二 #1 的 $\alpha\in(1,2)$ 由 $\frac2\alpha>1$ 定出。

> 展到几阶不是凭习惯，是从题面的目标阶倒推：题目说"与 $x^k$ 同阶"，就把分子展到 $x^k$，前面各低阶项的系数必须为零——这个"为零"本身往往就是定参数的方程。变限积分的阶同理，是"被积函数的阶 × 上限的阶"（$\int_0^{x^2}(e^{t^3}-1)dt\sim\frac14x^8$，比 $x^7$ 高阶），两个因子相乘，不是相加。极限计算中展到第几阶的停止条件见 §1.5.3「泰勒展开阶数怎么定」。

### 1.5 极限计算方法（七种未定式）

> 本节两层：<span class="hl-green">1.5.1–1.5.2 选工具</span>（看信号定方法），1.5.3 是逐型手册，1.5.4 单独展开中值定理法。表中的"第一反应"是应试归纳的顺序，不是定理。

#### 1.5.1 选法总则：先化简 → 再定型 → 后选工具

**总原则**：<span class="hl-green">先化简 → 再定型 → 后选工具</span>。

1. **无害化简**：有理化、通分、提非零因子、变量代换、取对数——不改变极限本质，但能把式子压成标准未定式，直接缩小选法范围；
2. **定型是选法的前提**：$0/0$、$\infty/\infty$、$0\cdot\infty$、$\infty-\infty$、$1^\infty$、$0^0$、$\infty^0$ 七型的工具池完全不同，<span class="hl-red">不先定型就套洛必达是最高频的错源</span>；
3. **优先级不是绝对的**：等价无穷小最快，但只在**乘除结构**中无条件安全；加减结构要满足"代换后不抵消"，否则改用泰勒；<span class="hl-red">洛必达是备选方案，不是首选方案</span>；
4. **泰勒展开到第几阶由分母决定**：分子分母同阶时，展开到"相减不为 $0$、且能与分母约掉"的最低阶即可；完整的停止条件与抵消后追加规则见 §1.5.3「泰勒展开阶数怎么定」。

#### 1.5.2 选法速查

拿到题第一步永远是<span class="hl-green">判断未定式类型</span>，类型决定第一优先方法。九种工具的去向：基本极限、等价无穷小、有理运算、洛必达、泰勒见 §1.5.3；夹逼、单调有界、定积分定义见下表后半；中值定理见 §1.5.4。

| 看到的信号 | 第一反应 | 关键判据 / 陷阱 | 对应 |
|---|---|---|---|
| $0/0$ 型，分子分母都是简单初等函数 | 等价无穷小 → 洛必达 → 泰勒 | <span class="hl-green">等价代换最快</span>；代换后仍是未定式再换工具 | §1.5.3 方法一 |
| $0/0$ 型，分子或分母含 $\sin x-x$、$x-\ln(1+x)$ 等"经典差" | 泰勒公式 | <span class="hl-red">等价代换会把差项消成 $0$</span>，必须展到非零的最低阶（$\sin x-x\sim-\frac{x^3}{6}$） | §1.4、§1.5.3 |
| $\infty/\infty$ 型，$x\to\infty$，分子分母为多项式或幂函数 | 抓大头 / 有理运算法则 | 指数增长 $>$ 幂函数 $>$ 对数；<span class="hl-orange">只有乘除结构可直接抓，加减结构不能直接丢低阶项</span> | §1.5.3 方法二 |
| $\infty-\infty$ 型，分式差 | 通分 | 化为 $0/0$ 或 $\infty/\infty$ 再选工具 | §1.5.3 方法四 |
| $\infty-\infty$ 型，根式差 | 有理化 | $\sqrt A-\sqrt B$ 有理化后，分母常趋于非零常数或无穷 | §1.5.3 方法四 |
| $0\cdot\infty$ 型 | 下放或上提 | 化 $0/0$ 或 $\infty/\infty$ | §1.5.3 方法三 |
| 幂指型 $1^\infty$、$0^0$、$\infty^0$ | 取对数 / 凑重要极限 | $u^v=e^{v\ln u}$；$1^\infty$ 型也可用"三部曲"直接写 | §1.5.3 方法五、六、七 |
| 底数为**连乘型分式**整体取幂，如 $\left[\frac{x^n}{(x-1)\cdots(x-n)}\right]^x$ | 拆连乘、一对一配对 | 分子的 $n$ 个 $x$ 分给分母各因子，拆成 $n$ 个 $\left(\frac{x}{x-a_k}\right)^x$，各自套 $1^\infty$ 公式得 $e^{a_k}$ 再相乘（<span class="hl-red">别当整体大分数硬算</span>） | §1.5.3 方法五例 |
| 含变上限积分 $\int_a^x f(t)dt$ | 洛必达法则 | 求导消去积分号；一次求导后仍是未定式可继续求导（<span class="hl-orange">数二了解层级</span>）；<span class="hl-red">上限为复合函数必乘内导</span>（文末附录） | §1.5.3 洛必达 |
| 含根式但不是根式差（如 $\frac{\sqrt{1+x}-1}{x}$） | 有理化 或 等价无穷小 | $\sqrt{1+x}-1\sim\frac x2$，优先等价 | §1.4 |
| 非零因子与另一部分相乘 / 相除 | 先求出非零因子的极限 | 极限非零的因子可以先算出来，简化剩余部分 | — |
| 求无穷小的阶数 | 等价无穷小 / 泰勒 | 展开到第一个非零项 | §1.4 |
| 差商型 $\frac{f(A(x))-f(B(x))}{A(x)-B(x)}$，$A,B\to$ 同一点 $a$ | 中值定理（拉格朗日 / 柯西） | $\to f'(a)$；<span class="hl-green">能凑成商时中值定理是主力</span> | §1.5.4 |
| 裸的 $f(A)-f(B)$，$A,B\to a$（不除以 $A-B$） | 和差化积（$\cos$、$\sin$）或泰勒 | <span class="hl-red">中值定理只能定阶，给不出精确系数</span> | §1.5.4 |
| $\frac1x\int_0^x f(t)dt$，或 $\int f\cdot g$ | 积分中值定理 | $f$ 被"提出"积分号，$\to f(0)$ | §3.2、§1.5.4 |

**数列极限**（重点看 $n$ 项和、$n$ 项连乘、递推三种结构）：

| 看到的信号 | 第一反应 | 关键判据 / 陷阱 |
|---|---|---|
| $n$ 项和 $\sum_{i=1}^n a_i$，变化部分相对主体是次量级 | 夹逼准则 | 放缩后左右两端极限必须相等；若两端不等说明"夹不住"，换招 |
| $n$ 项和，变化部分与主体同量级，能提出 $\frac1n$ 并写成 $f\left(\frac in\right)$ | 定积分定义 | 与夹逼的判据就是"同量级还是次量级"；提 $\frac1n$ 后再定被积函数与积分区间 |
| $n$ 项连乘 | 因子个数**固定**：直接拆成极限的乘积；个数**随 $n$ 变**：取对数化为 $n$ 项和 | 只有个数随 $n$ 变才需要取对数；化完再按上面两条选 |
| 递推关系 $x_{n+1}=f(x_n)$ | 单调有界准则 | 先证单调 + 有界，再令极限为 $A$ 代入递推式求 $A$；证单调三条路见 §1.2 |
| 通项是函数型 $a_n=f(n)$ 且 $f$ 可导 | 转化为函数极限 | <span class="hl-red">大题中不能直接对 $n$ 用洛必达</span>：先把 $n$ 换成 $x$ 求函数极限，再离散化回数列 |
| $\sqrt[n]{a_1^n+\cdots+a_m^n}$ | 基本极限结论 | 直接得 $\max a_i$ |

#### 1.5.3 七种未定式的逐型处理

未定式共七种：$\frac00$、$\frac{\infty}{\infty}$、$0\cdot\infty$、$\infty-\infty$、$1^\infty$、$\infty^0$、$0^0$。

**方法一：$\frac00$ 型**

1. 因式分解、通分、利用已知极限消去"零因子"；
2. 洛必达法则或泰勒展开；
3. 等价无穷小替换；
4. 根式有理化。

**方法二：$\frac{\infty}{\infty}$ 型**

1. 洛必达法则；
2. 同除最大项（抓大头）；
3. 无穷大比较：$x\to+\infty$ 时 $\ln x\ll x^a\ll e^x$（$a>0$）。

$$\lim_{x\to\infty}\frac{a_mx^m+\cdots+a_0}{b_nx^n+\cdots+b_0}=\begin{cases}\infty,&m>n\\[2pt]\dfrac{a_m}{b_n},&m=n\\[4pt]0,&m<n\end{cases}$$

**方法三：$0\cdot\infty$ 型**：取倒数化为 $\frac00$ 或 $\frac{\infty}{\infty}$。

**方法四：$\infty-\infty$ 型**：有分母通分（化 $\frac00$）；有根式有理化（化 $\frac{\infty}{\infty}$）。

**方法五：$1^\infty$ 型**：用公式

<div class="hl-green" markdown="1">

$$\lim f(x)^{g(x)}=e^{\lim [f(x)-1]g(x)}$$

</div>

> **【例 · 连乘型底数，拆开配对】** 求 $\lim\limits_{x\to\infty}\left[\dfrac{x^n}{(x-1)(x-2)\cdots(x-n)}\right]^x$（$n$ 为固定正整数）。
>
> 破局动作：别把底数当整体大分数，把分子的 $n$ 个 $x$ **一对一分配**给分母的 $n$ 个因子，指数 $x$ 随每个因子进去：
>
> $$\text{原式}=\prod_{k=1}^n\left(\frac{x}{x-k}\right)^x=\prod_{k=1}^n\left(1+\frac{k}{x-k}\right)^x$$
>
> 每个因子都是 $1^\infty$ 型，套上面公式：$\lim\limits_{x\to\infty}\left(1+\frac{k}{x-k}\right)^x=e^{\lim\limits_{x\to\infty}x\cdot\frac{k}{x-k}}=e^k$。$n$ 个因子的极限都存在，拆成乘积极限合法（§1.8），故
>
> $$\text{原式}=\prod_{k=1}^n e^k=e^{1+2+\cdots+n}=e^{\frac{n(n+1)}{2}}$$
>
> <span class="hl-orange">对照</span>：这里因子个数是**固定的 $n$**，直接拆成极限的乘积即可；因子个数**随 $n$ 变化**的连乘（如 $\prod_{k=1}^n a_k$，$n\to\infty$）才需要先取对数化 $n$ 项和（§1.5.2 数列表）。

上述公式有两处超出适用范围的情形，须分别处理。

其一，分子是 $f^{g}-e$ 的差式。公式只确定 $f^{g}$ 的极限为 $e$，不给出它与 $e$ 相差的主部；差值再除以 $x-x_0$ 后的极限，需把 $g\ln f$ 展开到足够的阶。例如

$$\lim_{x\to0}\frac{(1+x)^{1/x}-e}{x}$$

其中

$$(1+x)^{1/x}=e^{\frac{\ln(1+x)}{x}}=e^{1-\frac x2+o(x)}=e\left(1-\frac x2+o(x)\right)$$

故原式 $=e\cdot\left(-\dfrac12\right)=-\dfrac e2$。两点须注意：$\ln(1+x)$ 须展开到二阶，差值才是 $x$ 阶；分子为差值时，$e^{(\cdot)}$ 不能整体作等价无穷小替换，应先提出公因子 $e$，再对余下部分用 $e^{t}-1\sim t$。

其二，底数不趋于 $1$ 的幂式。公式的前提是 $f\to1$；若 $\lim f=a\ne1$，幂的极限由 $a$ 决定：$\lvert a\rvert<1$ 时 $f^{n}\to0$，$a>1$ 时 $f^{n}\to+\infty$。和式中应先对各幂项分别判定，各项极限都存在时再相加。例如

$$\lim_{n\to\infty}\left\{\left[\sin\left(\frac\pi4+\frac1n\right)\right]^{n}+\left[\sin\left(\frac\pi2+\frac1n\right)\right]^{n}\right\}$$

第一项底数趋于 $\sin\dfrac\pi4=\dfrac{\sqrt2}2<1$，$n$ 充分大时底数不超过某个小于 $1$ 的常数 $q$，故其 $n$ 次幂趋于 $0$；第二项底数 $\sin\left(\dfrac\pi2+\dfrac1n\right)=\cos\dfrac1n\to1$，属 $1^\infty$ 型，

$$n\ln\cos\frac1n=n\ln\left(1-\frac{1}{2n^2}+o\left(\frac1{n^2}\right)\right)\to0$$

故第二项极限为 $e^0=1$，原式为 $1$。

**方法六、七：$\infty^0$、$0^0$ 型**：幂指函数对数化 $u(x)^{v(x)}=e^{v(x)\ln u(x)}$。

**洛必达法则**：若满足：<span class="hl-red">① $\lim f(x)=\lim F(x)=0$（或 $\infty$）</span>；<span class="hl-red">② 在去心邻域内 $f',F'$ 存在且 $F'\ne0$</span>；<span class="hl-red">③ $\lim\frac{f'}{F'}$ 存在（或为 $\infty$）</span>，则

$$\lim\frac{f(x)}{F(x)}=\lim\frac{f'(x)}{F'(x)}$$

<span class="hl-red">③ 的极限不存在且不为 $\infty$</span> ⇒ 原极限<span class="hl-orange">不适合用洛必达</span>，<span class="hl-red">不代表原极限不存在</span>。

<span class="hl-red">数列极限（离散变量）不能直接用洛必达</span>：洛必达只用于连续型变量。大题中先把 $n$ 换成 $x$ 求函数极限，再离散化回数列（§1.5.2）。

> 注意：含 $\sin\infty$、$\cos\infty$（如 $\lim_{x\to\infty}\frac{x+\sin x}{x}$）不能用洛必达，应直接用极限性质或夹逼。

**数列极限的定积分定义**（夹逼、单调有界见 §1.2，选法见 §1.5.2）：

$$\lim_{n\to\infty}\frac1n\sum_{i=1}^n f\left(\frac{i}{n}\right)=\int_0^1 f(x)\,dx$$

**泰勒展开阶数怎么定**：

> **【定位】** 泰勒法最常见的返工不是展错系数，而是展少了：加减项在低阶互相抵消后，剩下的主项落在截断余项里。按下面四步定阶，展开表只负责提供各函数的系数。

1. **先定分母的等价阶 $n$**。$n$ 是等价无穷小的阶数，不是多项式的字面次数：$x^2\ln(1+x)\sim x^3$；变限积分按 §1.4 加一阶，复合上限（如 $x^2$）再乘上限的阶。
2. **加减各项统一展到第 $n$ 阶**（或更高）。相加减的每一项少展一阶，它的余项 $o(x^m)$ 可能比抵消后的主项还大。"展到第 $n$ 阶"指写到 $x^n$，奇函数的偶次项系数本来就是 $0$，跳过即可，不要求每项都出现 $x^n$。
3. **合并后看首个非零项**：
   - 首个非零项恰为 $x^n$：系数比就是极限；
   - 前 $n$ 阶全部抵消，分子为 $o(x^n)$：比值为 $0$，只求极限时到此即可，不必继续；
   - 题目要求等价无穷小、无穷小的阶数、定参数，或题设给定非零有限极限而抵消超过了 $n$ 阶：继续往上展，直到出现首个非零系数。
4. **乘除结构按阶数相加**：乘积的阶是各因子阶之和，每个因子只需补到剩余所需阶数；拿不准时统一展到 $n$ 阶在数二范围内不会错，只是多写几项。

**例**：$\displaystyle\lim_{x\to0}\frac{x-\sin x}{x^3}$。分母 $n=3$，$x$ 与 $\sin x$ 统一展到 $x^3$：$\sin x=x-\frac{x^3}{6}+o(x^3)$，故分子为 $\frac{x^3}{6}+o(x^3)$，极限 $\frac16$。只展到 $x$ 时分子是 $0$，无法定阶——经典差必须展到抵消后的第一个非零项。

**常用泰勒（麦克劳林）展开（$x\to0$，统一展开到 4 阶及以上）**：

$$e^x=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\frac{x^4}{4!}+o(x^4)$$

$$\sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}+o(x^5)$$

$$\cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}+o(x^4)$$

$$\ln(1+x)=x-\frac{x^2}{2}+\frac{x^3}{3}-\frac{x^4}{4}+o(x^4)$$

$$(1+x)^a=1+ax+\frac{a(a-1)}{2}x^2+\frac{a(a-1)(a-2)}{6}x^3+\frac{a(a-1)(a-2)(a-3)}{24}x^4+o(x^4)$$

$$\sqrt{1+x^2}=1+\frac{1}{2}x^2-\frac{1}{8}x^4+o(x^4)$$

$$\tan x=x+\frac{x^3}{3}+\frac{2x^5}{15}+o(x^5)$$

$$\arcsin x=x+\frac{x^3}{6}+\frac{3x^5}{40}+o(x^5)$$

$$\arctan x=x-\frac{x^3}{3}+\frac{x^5}{5}+o(x^5)$$

> **【理解】** $e^x$ 的导数等于自身，第 $n$ 项系数须为 $1/n!$，求导后才降为前一项；$\sin$ 只含奇次、$\cos$ 只含偶次、符号交替，由奇偶性决定；<span class="hl-orange">奇函数的 4 阶项恒为 $0$，所以 $\sin x$、$\tan x$、$\arcsin x$、$\arctan x$ 的"4 阶及以上"只能展到 5 阶</span>；<span class="hl-blue">$\sqrt{1+x^2}$ 是偶函数，$x^3$ 项为 $0$，表中只写非零项</span>。
>
> 泰勒不只用于极限：求高阶导、分段可导、极值/拐点、不等式与积分估计都可回到它，信号与落笔见 §2.4。

#### 1.5.4 中值定理法求极限（第 9 种方法）

**定位**：中值定理是<span class="hl-green">与前八种并列</span>的第 9 种工具，不是夹逼准则的附属品。它的作用是**结构化简**——把 $f(A)-f(B)$ 型变成导数型、把被积函数提出积分号；夹逼的作用是**估值与界定**。两者常配合（<span class="hl-orange">中值定理先行化简，夹逼准则后续收尾</span>），但目的不同。定理本身与证明题的辅助函数构造见 §2.4（微分）、§3.2（积分）。

**三条核心公式**

<div class="hl-green" markdown="1">

$$f(A)-f(B)=f'(\xi)(A-B),\quad \xi\in(A,B)\quad\text{（拉格朗日）}$$

$$\frac{f(A)-f(B)}{g(A)-g(B)}=\frac{f'(\xi)}{g'(\xi)}\quad\text{（柯西）}$$

$$\int_a^b f(x)g(x)dx=f(\xi)\int_a^b g(x)dx\quad\text{（积分中值定理）}$$

</div>

> <span class="hl-red">前提</span>：本节把差商化归为导数的两条（拉格朗日、柯西）都以 $f$ 在 $a$ 可导（或区间内可导）为前提，属于**计算工具**；积分中值定理的条件是 $f$ 连续。用它们去"由极限式反判可导"会构成循环论证，判定路线见 §2.1.2。

**触发条件（信号 → 结论）**

| 看到的信号 | 用哪条 | 结论 |
|---|---|---|
| $\frac{f(A(x))-f(B(x))}{A(x)-B(x)}$，且 $A,B\to$ 同一点 $a$ | 拉格朗日 / 柯西 | $\to f'(a)$；<span class="hl-green">这是中值定理的主场</span> |
| 裸的 $f(A)-f(B)$，$A,B\to a$（不除以 $A-B$） | 拉格朗日 | $=f'(\xi)(A-B)$，<span class="hl-orange">只能定"是几阶零点"</span>，<span class="hl-red">系数拿不到</span> |
| $\frac1x\int_0^x f(t)dt$，或 $\int f\cdot g$ | 积分中值定理 | $f$ 被提出积分号，$\to f(0)$ |
| 要证 $f$ 在区间上单调（再接单调有界准则） | 拉格朗日 | $f'>0\Rightarrow$ 单调 |
| 要证不等式（如 $\cos x<\frac{\sin x}{x}<1$） | 拉格朗日 | 构造辅助函数取极值 |

**案例：$\cos(\sin x)-\cos x$**

<span class="hl-blue">信号识别</span>：$f(A)-f(B)$ 型，$f=\cos$，$A=\sin x$，$B=x$。注意 $A-B=\sin x-x$ 是<span class="hl-orange">高阶小量</span>，不是一阶。

路线一（中值定理）：只定阶，给不出系数

设 $\xi$ 介于 $\sin x$ 与 $x$ 之间，则

$$\cos(\sin x)-\cos x=-\sin\xi\,(\sin x-x)$$

由 $\lvert\sin\xi\rvert\le\lvert\xi\rvert\le\lvert x\rvert$、$\sin x-x=O(x^3)$，得 $\cos(\sin x)-\cos x=O(x^4)$。

<span class="hl-red">但 $\xi$ 的位置只知道在 $(\sin x,x)$ 内，系数 $\frac16$ 拿不到</span>——中值定理在这里只是"定阶工具"。

路线二（和差化积 + 等价无穷小）：拿精确值

$$\cos(\sin x)-\cos x=-2\sin\frac{\sin x+x}{2}\,\sin\frac{\sin x-x}{2}$$

其中

$$\sin\frac{\sin x+x}{2}\sim\frac{\sin x+x}{2}\sim x,\qquad \sin\frac{\sin x-x}{2}\sim\frac{\sin x-x}{2}\sim-\frac{x^3}{12}$$

故

$$\cos(\sin x)-\cos x\sim-2\cdot x\cdot\left(-\frac{x^3}{12}\right)=\frac{x^4}{6},\qquad \lim_{x\to0}\frac{\cos(\sin x)-\cos x}{x^4}=\frac16$$

路线三（泰勒）：也能拿，但要展两层

$$\sin^2x=x^2-\frac{x^4}{3}+O(x^6),\quad \sin^4x=x^4+O(x^6)$$

$$\cos(\sin x)=1-\frac{\sin^2x}{2!}+\frac{\sin^4x}{4!}+o(x^4)=1-\frac{x^2}{2}+\frac{5x^4}{24}+o(x^4)$$

$$\cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}+o(x^4)$$

两式相减得 $\frac{x^4}{6}+o(x^4)$，与路线二一致。

**结论**

- <span class="hl-green">$f(A)-f(B)$ 能凑成商 $\frac{f(A)-f(B)}{A-B}$ → 中值定理直接给 $f'(a)$，此时它是主力</span>；
- <span class="hl-red">裸的差 → 中值定理只给阶，精确值交给和差化积 / 泰勒</span>；
- <span class="hl-orange">$\cos A-\cos B$、$\sin A-\sin B$ 是"两函数值之差"的特例：先和差化积再等价无穷小，是这类题的固定套路</span>。

### 1.6 函数的连续性

**定义**：$f(x)$ 在 $x_0$ 连续 $\iff \lim_{x\to x_0}f(x)=\lim_{\Delta x\to0}f(x_0+\Delta x)=f(x_0)\iff \lim_{\Delta x\to0}\Delta y=\lim_{\Delta x\to0}f(x)-f(x_0)=0$。

**间断点分类**：

| 类型 | 条件 |
|---|---|
| 可去间断点 | 左右极限都存在且相等，但不等于 $f(x_0)$ 或 $f(x_0)$ 无定义 |
| 跳跃间断点 | 左右极限都存在但不相等 |
| 无穷间断点 | 至少一侧极限为 $\infty$ |
| 振荡间断点 | 至少一侧极限振荡不存在（如 $\sin\frac1x$ 在 $x=0$） |

- 第一类间断点：可去、跳跃（左右极限都存在）；
- 第二类间断点：无穷、振荡等。

**数间断点的三个动作**（选择题里考频仅次于无穷小比较，问法固定是"有几个某类间断点"）：

1. 候选点只取<span class="hl-red">函数无定义</span>的点：分母零点、对数真数零点、分段接缝。定义域没有挖掉的点，即使是可疑点也不是间断点；
2. 逐点算左右极限，先判两侧是否都收敛（决定第一类还是第二类），再看是否相等（可去还是跳跃）；
3. 分子与分母在同一点同时为零才可能是可去；分母为零而分子不为零，必是无穷间断点。

2009 数二 #1 的 $\frac{x-x^3}{\sin\pi x}$ 三个动作全用上：间断点是分母零点 $x=k$（无穷多个），但可去只出现在分子也为零的 $x=0,\pm1$ 三处，其余整数点分母为零、分子不为零，属无穷间断点。答"3 个"，不是"无穷多个"。

**幂指函数在可疑点**：$u(x)^{v(x)}$ 按 $u$ 的极限分三种结局——底数 $\to0$、指数 $\to$ 正数，得 $+\infty$（第二类）；底数 $\to1$、指数 $\to\infty$，是 $1^\infty$ 型，算出有限值，该点可去；底数 $\to0$、指数 $\to0$，是 $0^0$ 型，取对数再算。一道题里同时压两类是常见设计，逐点分开算，别用一个结论套三个点。

含 $x^n$ 或 $x^{2n}$ 的分段函数，分段点处优先盯 $x=\pm1$：$x=1$ 分子分母通常均不为零，可直接代入求左右极限；$x=-1$ 分母可能为零，盯奇偶导致的符号变化或无定义；$x<-1$ 提取最高阶项，并看正负号及振荡。

**连续函数运算**：连续函数的和、差、积、商（分母不为零）、复合仍连续；基本初等函数在定义域内连续；初等函数在定义区间内连续。

> **【理解】** 极限、连续、可导在四则运算里用同一套「好 / 坏」口诀（极限：好 = 存在；连续：好 = 连续；可导：好 = 可导）。加法：好 ± 好 = 好；<span class="hl-red">好 ± 坏 = 必坏</span>（反证）；坏 ± 坏 = 不一定（$\frac1x+(-\frac1x)=0$，反例见附录 6）。乘法：好 × 好 = 好；好 × 坏 = 不一定，看「好」的那个在该点是否为零（$x\sin\frac1x$）；坏 × 坏 = 不一定。可导同一套，展开见 §2.1。

**复合不能反推**（四则那套口诀在复合上失效，两个方向都能造反例）：

- $f\circ g$ 连续推不出 $g$ 连续：取 $g(x)=D(x)$（有理取 $1$、无理取 $0$，处处不连续）、$f(u)\equiv1$，则 $f(g(x))\equiv1$；
- 推不出 $f$ 连续：取 $g(x)\equiv0$（常值，连续）、$f(u)=D(u)$（在 $u=0$ 处不连续），复合仍恒为 $1$——内层值域只有一个点，绕开了坏点；
- 反例都靠"常值或值域退化"这一点成立，$g(x)=x$ 时 $D(x)$ 的不连续就原样暴露。

两行反例在附录 6"连续与区间"。

**同一机制的另一面**：内层值域退化，既能绕开外层的坏点，也能正好撞上它。$g(x)\equiv k$ 而 $f(k)$ 无定义时，$f(g(x))$ 处处无定义；$f(k)$ 有定义但 $f(k)\ne\lim_{u\to k}f(u)$ 时，复合恒等于 $f(k)$，极限被钉在这个值上，与直接代外层极限的结果不同。条件和两档反例见 §1.3、附录 6"极限"。

**闭区间上连续函数的性质**：

1. 有界性与最大值最小值定理；
2. 零点定理：$f(a)f(b)<0$，则 $\exists\xi\in(a,b)$ 使 $f(\xi)=0$；
3. 介值定理：$f$ 在 $[a,b]$ 连续，$f(a)=A,\ f(b)=B$，则对 $A,B$ 间任一值 $C$，$\exists\xi,\ f(\xi)=C$。

**例题**：求 $\lim_{x\to0}\frac{\tan x-x}{x^2\ln(1+2x)}$。

$$\text{原式}=\lim_{x\to0}\frac{\frac13x^3}{x^2\cdot 2x}=\frac16$$

> **【信号拆解】** 分子分母都趋于 $0$（$0/0$ 型）；但分子 $\tan x-x$ 是"经典差"，<span class="hl-red">直接等价代换会把差项消成 $0$</span>，所以取**高阶等价无穷小** $\tan x-x\sim\frac{x^3}{3}$（等价于泰勒展到 3 阶），分母 $x^2\ln(1+2x)\sim x^2\cdot 2x$。→ 对照 §1.5.2 第 2 行。

### 1.7 选择题：命题否定与反例检索

> 定位：全书的反例集中在<span class="hl-green">附录 6 · 反例总库</span>，本节只交代怎么用，表、构造顺序与口诀都在那里。判定某个给定 $f$ 的四性，仍走 §1.1。反例是否定一个全称命题；解答题里的反证法（假设结论的否定再推矛盾）是另一套，见 §2.4.2。

选择题问"下列命题正确的是"，四个选项通常是同一个定理的四种排列：正确项要证，错误项靠反例。做法是先把选项还原成「$A\Rightarrow B$」，看 $A$ 缺了哪个条件（闭区间、连续、可导、非零、双侧采样、基准点），缺条件的那项多半是错的，直接到附录 6 查同一行的反例；查不到再用附录 6 的构造顺序自己造，造出一个能判真假就停，不必四项都造完。排除不掉的选项才是要动笔证的。

> 另一种题面是给一个极限式、问"能否推出 $f$ 在 $x_0$ 可导"（增量为 $h^2$、$1-\cos h$，或式子是 $f(x_0+h)-f(x_0-h)$ 这类结构）。它不查总库，走 §2.1.2 的四问与反例库。

### 1.8 本章易错点

1. $\lim_{x\to\infty}\frac{\sin x}{x}=0$（不是 $1$，用有界乘无穷小）；
2. 等价无穷小只在乘除替换，加减中误用是最高频错误；
3. 极限 $\lim_{x\to\infty}(1+\frac1x)^x=e$ 与 $\lim_{x\to0}(1+x)^{1/x}=e$ 别混淆；
4. 判断间断点要先看左右极限是否都存在，再分类；
5. 数列 $\{x_n\}$ 有界不一定收敛，但收敛一定有界；
6. 洛必达先验三个条件，结果不存在不代表原极限不存在；<span class="hl-red">它是备选不是首选</span>，$0/0$ 型先试等价无穷小，含"经典差"才上泰勒（§1.5.1）；
7. 抓大头只能在乘除结构用，<span class="hl-red">加减结构不能直接丢低阶项</span>；
8. $n$ 项和到底用夹逼还是定积分定义，判据是"变化部分与主体同量级还是次量级"（见 §1.5.2）。
9. <span class="hl-red">中值定理给的是"阶"不是"系数"</span>：差商型 $\frac{f(A)-f(B)}{A-B}$ 可直接用中值定理得 $f'(a)$，但裸的 $f(A)-f(B)$ 只能定阶，精确值要靠和差化积 / 泰勒（见 §1.5.4）。
10. 选择题不会下手造反例 → 查<span class="hl-green">附录 6 · 反例总库</span>，按那里的构造顺序试。
11. 复合求极限先查内层会不会取到外层的无定义点或断点：解 $g(x)=k$ 看解集（整段区间即恒取，有限孤立点缩小 $\delta$ 邻域可避开），再查 $f$ 在 $k$ 是否连续；两条都不满足就<span class="hl-red">不能直接代外层极限</span>（§1.3）。

## 第二章 一元函数微分学

### 2.1 导数概念

**定义**：函数 $f(x)$ 在 $x_0$ 处的导数

$$f'(x_0)=\lim_{\Delta x\to0}\frac{f(x_0+\Delta x)-f(x_0)}{\Delta x}=\lim_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}$$

> <span class="hl-orange">这个定义有两个使用方向</span>：正向是已知可导、求导数（§2.1.4）；逆向是从给定的极限结构反判是否可导（§2.1.1–§2.1.3）。数二选择题多数考逆向。

**左右导数**：

$$f'_-(x_0)=\lim_{h\to0^-}\frac{f(x_0+h)-f(x_0)}h,\quad f'_+(x_0)=\lim_{h\to0^+}\frac{f(x_0+h)-f(x_0)}h$$

$$f'(x_0)\text{ 存在}\iff f'_-(x_0)=f'_+(x_0)$$

**可导与连续的关系**：<span class="hl-green">可导 ⇒ 连续 ⇒ 极限存在</span>（连续见 §1.6）；反之均不成立。连续 ⇏ 可导的母例：$\lvert x\rvert$（尖点）、$\sqrt[3]{x}$（切线垂直）、$x\sin\frac1x$（导数振荡，可导性需单独分析）。<span class="hl-orange">把 $f$ 换成 $f'$</span>：$f''(x_0)$ 存在 $\Rightarrow f'$ 在 $x_0$ 连续（这是 2022 数二 #3 成立的关键桥，§2.5）；但同一句话也说明 $f''$ 存在 ⇏ $f''$ 连续。

**导数的几何意义**：$f'(x_0)$ 是曲线 $y=f(x)$ 在 $(x_0,f(x_0))$ 处切线斜率。

- 切线：$y-y_0=f'(x_0)(x-x_0)$；
- 法线：$y-y_0=-\frac{1}{f'(x_0)}(x-x_0)$。

**相切的条件**：两曲线 $y=f(x)$、$y=g(x)$ 在 $x_0$ 相切 $\iff$ 同时满足 $f(x_0)=g(x_0)$ 与 $f'(x_0)=g'(x_0)$。<span class="hl-red">只列斜率相等会少一个方程</span>：$y=x$ 与 $y=x+1$ 处处斜率相等却平行不相交。2010 数二 #3（$y=x^2$ 与 $y=a\ln x$ 相切）必须两者联立：$2x=\frac ax$ 与 $x^2=a\ln x$ 解得 $x=\sqrt{\frac a2}$、$a=2e$；只用斜率条件会剩一个自由参数。

> 相切题的另一半是"切点纵坐标相等"这个等式，它才把 $a$ 定死；切线方程题则相反，给的是切点、只要斜率。两种问法用到的条件不同，别看错题。

**物理意义**：瞬时速度 $v=s'(t)$，加速度 $a=v'(t)=s''(t)$；加速度按位置表示时 $a=v\dfrac{dv}{ds}$（§6.1.1）。题给加速度与 $v,s$ 的关系即得微分方程，建模见 §6.1.1。

#### 2.1.1 三要素与像集覆盖

> 定位：本节回答"为什么一个极限存在，能或不能说明 $f$ 在 $x_0$ 可导"。这是定义的逆向使用，也是数二选择题的高频考法。

标准差商 $\dfrac{f(x_0+\Delta x)-f(x_0)}{\Delta x}$ 由三件事共同确定，任何一件被换掉，"极限存在"就不再等价于"可导"：

| 要素 | 在定义里的作用 | 被破坏后 |
|---|---|---|
| 基准点 $f(x_0)$ | 提供纵向参照，固定从哪个高度起算 | 极限只约束两点之差，$f(x_0)$ 可随意改动 |
| 增量 $\Delta x$ 双向趋于 $0$ | 让差商同时采样左右两侧 | 只能得到单侧导数 |
| 分母 $=\Delta x$ | 分母是同一个横向增量，比值才是割线斜率 | 比值不再是割线斜率，须做阶数换算（§2.1.3） |

统一原理：<span class="hl-green">极限只是沿增量 $\alpha$ 采样</span>。式子 $\dfrac{f(x_0+\alpha)-f(x_0)}{\alpha}$ 只用到 $f$ 在 $\alpha$ 的像集上的值；像集没覆盖到的地方，$f$ 怎么变都不影响这个极限。

由此得到两层：

- <span class="hl-green">充分条件（考试够用）</span>：$h\to0$ 时 $\alpha\to0$，且 $\alpha$ 在 $0$ 的两侧各自连续严格单调、分母就是 $\alpha$（如 $\alpha=h,\ \sin h,\ e^h-1,\ \ln(1-h)$；注意 $\ln(1-h)\sim-h$，$h>0$ 时取负、$h<0$ 时取正，恰好覆盖两侧）。这时 $\alpha$ 是去心邻域之间的连续一一换元，$h\to0\iff\alpha\to0$，差商只是重编号，<span class="hl-green">"极限存在 ⇔ 可导"</span>。
- <span class="hl-orange">必要条件</span>：$\alpha$ 的像集要覆盖 $0$ 的一个去心邻域，只取单侧（$x^2$、$1-\cos h$）一定不满足。

<span class="hl-green">单调换元保等价，单侧增量只给单侧导数</span>。

#### 2.1.2 反判四问与反例库

判定题（"下列条件能否推出 $f$ 在 $x_0$ 可导"）按序过四问，<span class="hl-red">任一问不过就停</span>：

1. **基准点在场吗？** 式中有没有 $f(x_0)$？没有（如 $f(x_0+h)-f(x_0-h)$）就不能直接判可导。
2. **增量的像集覆盖双侧吗？** 看 $\alpha$ 的取值是否包含 $0$ 的一个去心邻域：双向趋于 $0$ 才算；恒非负（$x^2$、$1-\cos h$）或恒非正都只给单侧。
3. **分母与增量一致吗？** 不一致就做恒等变形，把分母凑成真实增量，再看多出的因子趋于 $0$、有限数还是 $\infty$（§2.1.3）。
4. **还原成标准差商后极限是有限数吗？** 存在且有限（含 $0$）才可导；出现 $0\cdot\infty$、$\infty$、振荡，都不能判。

**导数概念反例库**（每条都满足左边题面的极限，却在 $x_0=0$ 不可导）

| 题面结构 | 破坏的要素 | 反例（$x_0=0$） | 题面极限 | 实际 |
|---|---|---|---|---|
| $\dfrac{f(h^2)-f(0)}{h}$ | 增量单侧 + 分母不一致 | $f(x)=\lvert x\rvert$ | $0$ | 不可导 |
| $\dfrac{f(1-\cos h)}{h^2}$ | 增量单侧 | $f(x)=\lvert x\rvert$ | $\frac12$ | 不可导 |
| $\dfrac{f(h)-f(-h)}{2h}$ | 缺基准点 | $f(x)=\lvert x\rvert$ | $0$ | 不可导 |
| $\dfrac{f(2h)-f(h)}{h}$ | 缺基准点 | $f(0)=1,\ f(x)=x\ (x\ne0)$ | $1$ | 不可导（在 $0$ 间断） |

> <span class="hl-orange">缺基准点的两行要分开看</span>：第 4 行 $\frac{f(2h)-f(h)}{h}$ 的反例依赖 $f$ 在 $x_0$ 不连续，补上"$f$ 在 $x_0$ 连续"后，这个条件确实能推出可导（教材固定题型，沿 $h\to h/2$ 迭代即可）。第 3 行对称差商则不同，$\lvert x\rvert$ 在 $0$ 连续、该比值恒为 $0$，加了连续性依旧不可导。<span class="hl-red">结论按结构逐题判，不能套模板</span>。

**绝对值型真题**：题目直接问"下列函数在 $x=0$ 处不可导的是"，四个选项为 $\lvert x\rvert\sin\lvert x\rvert$、$\lvert x\rvert\sin\sqrt{\lvert x\rvert}$、$\cos\lvert x\rvert$、$\cos\sqrt{\lvert x\rvert}$，答案为 $\cos\sqrt{\lvert x\rvert}$。统一做法是回到定义算 $\lim_{x\to0}\frac{f(x)-f(0)}{x}$：前三个的差商都趋于 $0$，可导；$\cos\sqrt{\lvert x\rvert}\approx1-\frac{\lvert x\rvert}{2}$，差商在 $x\to0^+$ 时趋于 $-\frac12$、在 $x\to0^-$ 时趋于 $+\frac12$，左右不等，故不可导。

**绝对值套在函数外面（$\lvert f\rvert$ 型）**：题面形如"$f$ 连续，下列含 $\lvert f(x)\rvert$ 的极限哪几个能推出 $f$ 在 $x_0$ 可导"。这一族的方向是<span class="hl-green">基本都能推出来</span>，判据只分 $f(x_0)$ 是否为零：

- $f(x_0)\ne0$：由连续性，$x_0$ 的某邻域内 $f$ 与 $f(x_0)$ 同号，$\lvert f\rvert$ 就是 $\pm f$，可导性与 $f$ 一致，原式即 $f'(x_0)$；
- $f(x_0)=0$：$\frac{\lvert f(x)\rvert}{x}$ 在 $x>0$ 侧非负、$x<0$ 侧非正，极限存在只能为 $0$，即 $\lvert f(x)\rvert=o(x)$，从而 $f(x)=o(x)$，$f'(x_0)=0$。

<span class="hl-red">连续性在这里不是装饰</span>：去掉它，$f(x)=1\ (x\ge0)$、$f(x)=-1\ (x<0)$ 使 $\lvert f\rvert\equiv1$ 处处可导，而 $f$ 在 $0$ 处不连续、不可导。2025 数二 #7 给了四个条件（$\frac{\lvert f(x)\rvert-f(0)}{x}$、$\frac{f(x)-\lvert f(0)\rvert}{x}$、$\frac{\lvert f(x)\rvert}{x}$、$\frac{\lvert f(x)\rvert-\lvert f(0)\rvert}{x}$），四个都能推，答案就是 $4$——只要 $f$ 连续，$\lvert f\rvert$ 的差商存在就够。

**$x^\alpha$ 乘三角振荡**：$f(x)=x^\alpha\cos\frac1{x^\beta}\ (x>0)$，$f(0)=0$，$\alpha>0,\beta>0$。三档阈值要一起记，题面只会换 $\alpha,\beta$ 的字母：

| 要判的结论 | 条件 | 依据 |
|---|---|---|
| $f$ 在 $0$ 连续 | $\alpha>0$ | 有界量乘无穷小 |
| $f$ 在 $0$ 可导，且 $f'(0)=0$ | $\alpha>1$ | $\frac{f(x)}x=x^{\alpha-1}\cos\frac1{x^\beta}\to0$ |
| $f'$ 在 $0$ 连续 | $\alpha-\beta>1$ | $x>0$ 时 $f'=\alpha x^{\alpha-1}\cos\frac1{x^\beta}+\beta x^{\alpha-\beta-1}\sin\frac1{x^\beta}$，第二项是求导时新长出来的，它的指数必须为正 |

> 2015 数二 #3 问的就是第三档，答案是 $\alpha-\beta>1$。<span class="hl-orange">第二项从哪来</span>：$(\cos\frac1{x^\beta})'=\beta x^{-\beta-1}\sin\frac1{x^\beta}$，负号与 $\cos$ 求导的负号抵消，所以是加号、且指数比第一项低 $\beta$。用 $\sin$ 代替 $\cos$ 结论完全相同，只是两项的符号互换。

**判定型与计算型分流**（<span class="hl-red">这是最容易被混用的一步</span>）

| 类型 | 已知 | 可用工具 | 禁用 |
|---|---|---|---|
| 判定型（能否推可导） | 只有极限式 | 定义、左右导数、反例 | 中值定理、等价替换（以可导为前提，会循环论证） |
| 计算型（求 $f'(x_0)$） | 已知 $f$ 在 $x_0$ 可导 | 定义、中值定理、泰勒、等价替换、拆项 | 拆项前未验证各部分极限存在 |

> <span class="hl-red">复合增量替换同理</span>：$f(x_0+\alpha)-f(x_0)\sim f'(x_0)\alpha$ 只有在 $f'(x_0)$ 已知时才是化简工具，不能反过来当作可导的判据。

#### 2.1.3 阶数换算：比值趋于零时能否可导 {#sec-2-1-3}

**主判据：看 $f$ 相对增量 $\alpha=x-x_0$ 的阶。** 设 $f$ 在 $x_0$ 连续、$f(x_0)=0$，要判的就是 $\dfrac{f(x)}{\alpha}$，阶数直接决定结局：

| $f$ 相对 $\alpha$ 的阶 | 写法 | $\dfrac{f(x)}{\alpha}$ | 结论 |
|---|---|---|---|
| 高阶（比 $\alpha$ 更快趋于 $0$） | $f=o(\alpha)$，如 $x^2$、$\lvert x\rvert^{3/2}$ | $\to0$ | 可导，$f'(x_0)=0$ |
| 同阶 / 等价 | $f\sim A\alpha\ (A\ne0)$，如 $3x$、$\sin x$ | $\to A$ | 可导，$f'(x_0)=A\ne0$ |
| 低阶（比 $\alpha$ 慢） | $\dfrac{f}{\alpha}\to\infty$，如 $\lvert x\rvert^{1/2}$ | 无穷 | 不可导 |
| 差商振荡、无极限 | 如 $f=x\sin\frac1x$ | 不存在 | 不可导 |

> <span class="hl-green">这条主判据一句话说清</span>：$f$ 与 $\alpha$ 同阶或等价 ⇒ 导数有限非零，$f$ 比 $\alpha$ 高阶 ⇒ 导数为 $0$，$f$ 低阶或差商振荡 ⇒ 不可导。导数的值就是 $\alpha$ 的系数。

<span class="hl-orange">"无法判定"只出现在信息不足时</span>：只要 $f$ 相对 $\alpha$ 的阶被确定，结论就唯一。真正判不出来的是下面这种——题目只约束了辅助函数 $g$ 的阶，没约束 $f$ 自己的阶，此时差商落成 $0\cdot\infty$。

**题型常给辅助比值 $\dfrac{f(x)}{g(x)}\to0$，要换算过去。** 做一步恒等变形：

$$\frac{f(x)}{\alpha}=\underbrace{\frac{f(x)}{g(x)}}_{\to0}\cdot\underbrace{\frac{g(x)}{\alpha}}_{\text{由 }g\text{ 的阶决定}}$$

第一个因子已经趋于 $0$，结局由第二个因子决定：

| $g$ 相对 $\alpha$ 的阶 | $\dfrac{g(x)}{\alpha}$ | 乘积 | 结论 |
|---|---|---|---|
| 高阶（如 $x^2$） | $\to0$ | $\to0$ | 可导，$f'(x_0)=0$ |
| 同阶（如 $\sin x$、$\ln(1+x)$） | 有限非零 | $\to0$ | 可导，$f'(x_0)=0$ |
| 低阶（如 $x^{1/3}$、$x^{2/3}$） | $\to\infty$ | $0\cdot\infty$ | <span class="hl-red">无法判定</span> |

> <span class="hl-red">关键：$0\cdot\infty$ 是未定式，照样判不出可导性</span>。只凭 $\frac{f}{g}\to0$ 加上"$g$ 低阶"这两个条件，可导与不可导两种结局都能造出来，必须回到主判据看 $f$ 自己的阶。

**例**：$\lim_{x\to0}\dfrac{f(x)}{x^{1/3}}=0$（$g=x^{1/3}$ 是低阶，正落在 $0\cdot\infty$）。取 $f(x)=\lvert x\rvert^{2/3}$，则 $\frac{f}{g}=\lvert x\rvert^{1/3}\to0$，但 $\frac{f}{\alpha}=\dfrac{\lvert x\rvert^{2/3}}{x}$ 两侧分别趋于 $\pm\infty$，不可导；取 $f(x)=\lvert x\rvert^{4/3}$，同一极限仍为 $0$，而 $\frac{f}{\alpha}\to0$，$f'(0)=0$。同一条件下两种结局都有，可见 $0\cdot\infty$ 时条件不足。

**分母与增量不同阶时**（判定题最常见的隐藏陷阱）：若分母是 $h^k$、真实增量是 $\alpha(h)$，先恒等变形

$$\frac{f(\alpha)}{h^k}=\frac{f(\alpha)}{\alpha}\cdot\frac{\alpha}{h^k}$$

再只看第二个因子 $\dfrac{\alpha}{h^k}$：

- 趋于 $C\ne0$（同阶）：与 $\dfrac{f(\alpha)}{\alpha}$ 同存亡，可判可导；
- 趋于 $0$（$\alpha$ 是 $h^k$ 的高阶无穷小，如 $\alpha=\tan h-\sin h\sim\dfrac{h^3}{2}$、$k=2$）：外层因子把比值压向 $0$，即使 $\dfrac{f(\alpha)}{\alpha}$ 发散，乘积仍可能有限，是 $0\cdot\infty$，<span class="hl-red">无法判定</span>；
- 趋于 $\infty$：同理无法判定。

所以判定前先核对"分母是不是真实增量的同阶量"；不是，就必须回到主判据看 $f$ 自己相对 $\alpha$ 的阶。

> <span class="hl-red">易错</span>：当 $g$ 与 $\alpha$ 同阶时，给的 $\frac{f}{g}\to0$ 说明 $f$ 比 $g$ 高阶，导出的是 $f'(x_0)=0$，<span class="hl-orange">并非非零导数</span>。"$f/g\to0$ ⇒ 有限非零导数"是错误表述；想要非零导数，得 $f$ 本身与 $\alpha$ 同阶，即 $\frac{f}{g}\to A\ne0$ 且 $g\sim c\alpha$，此时 $f'(x_0)=A\cdot c$。

#### 2.1.4 计算型两步：先定函数值，再凑定义

已知可导性、要求 $f'(x_0)$ 的题（解答题最常见）走两步：

1. <span class="hl-green">先定函数值</span>：分母趋于 $0$ 且极限存在 ⇒ 分子趋于 $0$；配合连续性得到 $f(x_0)$ 的确定值。
2. <span class="hl-green">拆项凑定义</span>：把目标式写成若干个 $\frac{f(x_0+\Delta x)-f(x_0)}{\Delta x}$ 的线性组合，套用已知的 $f'(x_0)$。<span class="hl-red">拆项前逐项确认极限存在</span>，否则拆分不合法。

**例 1（先定值，再换分母）**：设 $f$ 在 $x=0$ 连续，且 $\lim_{x\to0}\dfrac{f(x)}{\sin x}=3$，求 $f(0)$ 与 $f'(0)$。

$\sin x\to0$ 且比值有极限 ⇒ $f(x)\to0$；连续 ⇒ $f(0)=0$。换分母凑定义：

$$\frac{f(x)}{x}=\frac{f(x)}{\sin x}\cdot\frac{\sin x}{x}\to3\cdot1=3$$

故 $f'(0)=3$。<span class="hl-orange">这里的 $\dfrac{\sin x}{x}\to1$ 是关键换算因子</span>；若题面改成 $\lim\dfrac{f(x)}{1-\cos x}=2$，则 $\dfrac{1-\cos x}{x}\to0$，得到 $f'(0)=0$。

**例 2（拆项）**：设 $f$ 在 $x=0$ 可导，求 $\lim_{x\to0}\dfrac{f(x)-f(2x)}{x}$。

拆成两个差商：

$$\frac{f(x)-f(2x)}{x}=\frac{f(x)-f(0)}{x}-2\cdot\frac{f(2x)-f(0)}{2x}\to f'(0)-2f'(0)=-f'(0)$$

两项分别存在，拆分合法。<span class="hl-orange">不要用"$\frac{f(x)-f(2x)}{x-2x}=f'(\xi)\to f'(0)$"来收尾</span>：这条链要求 $f'$ 在 $0$ 连续，而题面只给了 $f$ 在 $0$ 可导。直接拆项不依赖这个假设。

### 2.2 求导法则

**基本初等函数导数公式**：

$$(C)'=0,\quad (x^\mu)'=\mu x^{\mu-1},\quad (a^x)'=a^x\ln a,\quad (e^x)'=e^x$$

$$(\log_a x)'=\frac1{x\ln a},\quad (\ln x)'=\frac1x$$

$$(\sin x)'=\cos x,\quad (\cos x)'=-\sin x,\quad (\tan x)'=\sec^2x,\quad (\cot x)'=-\csc^2x$$

$$(\sec x)'=\sec x\tan x,\quad (\csc x)'=-\csc x\cot x$$

$$(\arcsin x)'=\frac1{\sqrt{1-x^2}},\quad (\arccos x)'=-\frac1{\sqrt{1-x^2}}$$

$$(\arctan x)'=\frac1{1+x^2},\quad (\operatorname{arccot}x)'=-\frac1{1+x^2}$$

**四则运算**：

$$(u\pm v)'=u'\pm v',\quad (uv)'=u'v+uv',\quad \left(\frac uv\right)'=\frac{u'v-uv'}{v^2}$$

**反函数求导**：$\frac{dy}{dx}=\frac{1}{\frac{dx}{dy}}$。

**复合函数求导（链式法则）**：$\frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}$。

**幂指函数求导**：$y=u(x)^{v(x)}$ 写成 $y=e^{v\ln u}$，则

$$y'=u^v\left(v'\ln u+\frac{vu'}{u}\right)$$

两边取对数再隐式求导得到同一结果，两种写法选一种即可。前提是讨论区间内 $u>0$；$\ln u$ 无定义时不能取对数，$u<0$ 的情形要按 $v$ 取整数等条件单独处理。

**对数求导法**：多因子连乘、连除、根式、幂塔，先取对数再求导，把乘除降成加减，比直接套链式少写一层根号和分式。

### 2.3 高阶导数与微分

**高阶导数**：$f''(x)=\lim_{\Delta x\to0}\frac{f'(x+\Delta x)-f'(x)}{\Delta x}$。

**常用高阶导数**：

$$(e^x)^{(n)}=e^x,\quad (a^x)^{(n)}=a^x(\ln a)^n$$

$$(\sin x)^{(n)}=\sin\left(x+\frac{n\pi}{2}\right),\quad (\cos x)^{(n)}=\cos\left(x+\frac{n\pi}{2}\right)$$

$$[\ln(1+x)]^{(n)}=(-1)^{n-1}\frac{(n-1)!}{(1+x)^n},\quad (x^\mu)^{(n)}=\mu(\mu-1)\cdots(\mu-n+1)x^{\mu-n}$$

$$(\ln x)^{(n)}=(-1)^{n-1}\frac{(n-1)!}{x^n},\quad \left(\frac1{ax+b}\right)^{(n)}=\frac{(-1)^n n!\,a^n}{(ax+b)^{n+1}}$$

$$(e^{ax+b})^{(n)}=a^n e^{ax+b},\quad [\sin(ax+b)]^{(n)}=a^n\sin\left(ax+b+\frac{n\pi}{2}\right),\quad [\cos(ax+b)]^{(n)}=a^n\cos\left(ax+b+\frac{n\pi}{2}\right)$$

内层带系数的三行，每求一次导多乘一个 $a$：指数型给 $a^n$，正弦余弦同样给 $a^n$，只有相位加 $\frac{n\pi}{2}$；$a=1$ 时退回上面不含系数的版本。$\frac1{ax+b}$ 一行的 $a^n$ 与分母的 $n+1$ 次方是最常丢的两处。

**莱布尼茨公式**：

$$(uv)^{(n)}=\sum_{k=0}^n C_n^k u^{(k)}v^{(n-k)}$$

**微分**：$\Delta y=A\Delta x+o(\Delta x)$，则 $dy=f'(x)\Delta x=f'(x)dx$。

**微分形式不变性**：$y=f(u)$，无论 $u$ 是自变量还是中间变量，都有 $dy=f'(u)du$。

**分段点的高阶导**：一阶导在分段点用左右定义算，这条 §2.7 已列；二阶导同理，要算 $\frac{f'(x)-f'(0)}{x}$ 的两个单侧极限并比较，<span class="hl-red">不能因为两侧导函数在 $0$ 处都有有限极限就判 $f''(0)$ 存在</span>。

2023 数二 #5 就是这一条：参数方程 $x=2t+\lvert t\rvert,\ y=\lvert t\rvert\sin t$ 化成 $y=\frac x3\sin\frac x3\ (x\ge0)$、$y=-x\sin x\ (x<0)$ 后，$f'(0)=0$ 且 $f'$ 在 $0$ 连续（$f'$ 连续只保证一阶没问题）；再算二阶，得 $f''_+(0)=\frac29$、$f''_-(0)=-2$，左右不等，故 $f''(0)$ 不存在。两侧都是有限数，这是它的迷惑性所在。

> <span class="hl-orange">先看一阶再看二阶</span>：$f'$ 在分段点连续是二阶导存在的<span class="hl-blue">前提</span>，不是结论的对立面——一阶不连续时二阶必不可导，一阶连续时二阶仍可能左右不等。带 $\lvert t\rvert$、$\lvert x\rvert$ 的参数方程把分段点藏在参数里，先化成 $y=y(x)$ 再动手，否则连分段点在哪里都看不出来。

### 2.4 微分中值定理

**费马引理**：若 $f(x)$ 在 $x_0$ 可导且取得极值，则 $f'(x_0)=0$。

**罗尔定理**：$f$ 在 $[a,b]$ 连续、$(a,b)$ 可导、$f(a)=f(b)$，则 $\exists\xi\in(a,b)$，$f'(\xi)=0$。

**拉格朗日中值定理**：$f$ 在 $[a,b]$ 连续、$(a,b)$ 可导，则 $\exists\xi\in(a,b)$：

<div class="hl-green" markdown="1">

$$f(b)-f(a)=f'(\xi)(b-a)$$

</div>

有限增量形式：$f(x+\Delta x)-f(x)=f'(x+\theta\Delta x)\Delta x$。

> **【用途】** 中值定理求极限（求极限的第 9 种方法）见 §1.5.4。

**柯西中值定理**：$f,F$ 在 $[a,b]$ 连续、$(a,b)$ 可导且 $F'(x)\ne0$，则 $\exists\xi$：

$$\frac{f(b)-f(a)}{F(b)-F(a)}=\frac{f'(\xi)}{F'(\xi)}$$

**辅助函数的构造**：证明题的结论是把某个 $F'(\xi)=0$ 展开后写成的式子，故构造 $F$ 就是解这个微分方程。

设结论整理后为 $A(x)f'(x)+B(x)f(x)=C(x)$，除以 $A$ 得 $f'+Pf=Q$，$P=\frac BA$，$Q=\frac CA$。乘 $\mu=e^{\int P\,dx}$：

<div class="hl-green" markdown="1">

$$(\mu f)'=\mu Q,\qquad F=\mu f-\int\mu Q\,dx$$

</div>

$F'(\xi)=0$ 即原结论；再验 $F(a)=F(b)$，对 $F$ 用罗尔定理。$\mu$ 唯一确定（至多差常数倍），所以"构造不出来"一般是 $\mu$ 找错或端点没配平，不是另有一类新方法。

同一式子作用在 $f'$ 上得二阶情形：$f''+Pf'=Q$ 取 $\nu=e^{\int P\,dx}$，$F=\nu f'-\int\nu Q\,dx$。非线性但可分离的结论直接积分：$ff'=g'$ 取 $F=\frac{f^2}2-g$；$\frac{f'}f=g'$ 取 $F=\ln f-g$。

**构造词典**

| 结论形状 | $F$ |
|---|---|
| $f'=Pf$ | $e^{-\int P\,dx}f$ |
| $f'+\varphi'f=0$ | $e^{\varphi}f$ |
| $f'g+fg'=0$ | $fg$ |
| $f'g-fg'=0$ | $f/g$ |
| $xf'+f=0$ | $xf$ |
| $xf'-f=0$ | $f/x$ |
| $f'=\frac{f}{x-a}$ | $\frac{f}{x-a}$ |
| $f'=g'$ | $f-g$ |
| $f''+Pf'=Q$ | $e^{\int P\,dx}f'-\int e^{\int P\,dx}Q\,dx$ |

**按结论形状分流**

| 结论特征 | 路线 |
|---|---|
| 只含 $f,f'$ | 积分因子 → 罗尔 |
| 含 $f''$ | 对 $f'$ 再用一次；零点不够时用奇偶性、对称性造第二个 |
| 含 $\int_a^b f$ 或 $\int_a^\xi f$ | 令 $F(x)=\int_a^xf$，结论化为 $F,F',F''$ 的关系 |
| $f(\xi)=g(\xi)$ | 零点定理（只需连续） |
| $f(\xi)=(\xi-b)f'(\xi)$ | $F=(b-x)f$，罗尔 |
| 两个增量之比 $\frac{f(b)-f(a)}{g(b)-g(a)}=\frac{f'(\eta)}{g'(\eta)}$ | 柯西 |
| 双点 $\xi,\eta$ | 取分点 $c$（区间中点，或前一问给出的点），两段拉格朗日后相加 / 相减 |
| 不等式 | 泰勒选点 + 放缩；证 $f''<k$ 时令 $\varphi=f-\frac k2x^2$，转为 $\varphi''<0$ |

**柯西的反向配凑**：题给结论多为乘积形 $f(b)\cdot c=f'(\eta)\cdot h(\eta)$，而非增量比，三步化回：① 除以 $c$，写成 $\frac{f(b)}{c}=h(\eta)f'(\eta)$；② 左端用题给端点条件把 $f(b)$ 补成 $f(b)-f(a)$（常见 $f(a)=0$、$\ln1=0$），常数 $c$ 凑成 $g(b)-g(a)$ 反解 $g$（$c=\ln2\Rightarrow g=\ln x$；$c=b-a\Rightarrow g=x$，此时退化为拉格朗日）；③ 右端把 $h(\eta)$ 写成 $\frac{1}{g'(\eta)}$，须与②中同一个 $g$（如 $\eta=\frac{1}{1/\eta}$，$g'=\frac1x$）。<span class="hl-orange">两步的 $g$ 对不上就不是柯西</span>，回分流表改走积分因子/罗尔。

> **【易错】** $F$ 构造对但 $F(a)\ne F(b)$，依次查三处：题给的 $f(a),f(b),f'(a)$ 有没有代进去（端点值正是为配平而设）；$\mu$ 里的 $\ln|x-a|$ 在 $x<a$ 一侧要取 $-(x-a)$；结论中的常数应否写成 $f(a)$ 这类函数值。用奇偶性造第二个零点时，两点分居 $0$ 两侧，罗尔给出的 $\eta$ 跨越 $0$；题面若限定 $\eta>0$，须另行论证。

**例 1** 设 $f(x)=\int_1^xe^{t^2}dt$。证明：存在 $\xi\in(1,2)$，使 $f(\xi)=(2-\xi)e^{\xi^2}$；存在 $\eta\in(1,2)$，使 $f(2)=\ln2\cdot\eta e^{\eta^2}$。

解 $f'(x)=e^{x^2}$。

(1) 右端为 $(2-\xi)f'(\xi)$，故结论即 $f=(2-x)f'$，整理为 $f'-\frac{1}{2-x}f=0$。$P=-\frac1{2-x}$，$\mu=2-x$，取 $F=(2-x)f$。由 $f(1)=0$ 得 $F(1)=0$，且 $F(2)=0$，罗尔定理给出 $\xi$ 使 $F'(\xi)=0$，即 $f(\xi)=(2-\xi)e^{\xi^2}$。

另法：令 $h(x)=f(x)-(2-x)e^{x^2}$，$h(1)=-e<0$，$h(2)=f(2)>0$，由零点定理得同一结论，且只需 $f$ 连续。

(2) 结论即 $\frac{f(2)}{\ln2}=\eta e^{\eta^2}$，按柯西的反向配凑：因 $f(1)=\ln1=0$，左端为 $\frac{f(2)-f(1)}{\ln2-\ln1}$；取 $g=\ln x$，$g'=\frac1x$，右端 $\eta e^{\eta^2}=\frac{e^{\eta^2}}{1/\eta}=\frac{f'(\eta)}{g'(\eta)}$，两端 $g$ 一致。柯西中值定理给出结论。

**例 2**（双点）设 $f$ 在 $[0,1]$ 连续、$(0,1)$ 内可导，$f(0)=0$，$f(1)=\frac13$。证明：存在 $\xi\in(0,\frac12)$、$\eta\in(\frac12,1)$，使 $f'(\xi)+f'(\eta)=\xi^2+\eta^2$。

解 结论中的 $\xi^2,\eta^2$ 是 $\frac{x^3}3$ 的导数，令 $F=f-\frac{x^3}3$，则 $F(0)=F(1)=0$。在 $[0,\frac12]$、$[\frac12,1]$ 上分别用拉格朗日定理：

$$F\left(\frac12\right)-F(0)=\frac12F'(\xi),\qquad F(1)-F\left(\frac12\right)=\frac12F'(\eta).$$

相加，左端为 $F(1)-F(0)=0$，右端为 $\frac12[f'(\xi)-\xi^2+f'(\eta)-\eta^2]$，即所证。

**例 3**（二阶）设 $f$ 为奇函数，在 $[-1,1]$ 上二阶可导，$f(1)=1$。证明：存在 $\xi\in(0,1)$ 使 $f'(\xi)=1$；存在 $\eta\in(-\xi,\xi)$ 使 $f''(\eta)+f'(\eta)=1$。

解 (1) 由拉格朗日定理，$f'(\xi)=\frac{f(1)-f(0)}{1-0}=1$。

(2) 结论为 $f''+f'-1=0$，取 $\nu=e^x$，$G=e^x(f'-1)$，则 $G'=e^x(f''+f'-1)$。$G(\xi)=0$；$f$ 奇则 $f'$ 偶，故 $f'(-\xi)=f'(\xi)=1$，$G(-\xi)=0$。在 $[-\xi,\xi]$ 上用罗尔定理，得 $G'(\eta)=0$。

**例 4**（前一问是后一问的零件）设 $f$ 在 $[0,1]$ 上二阶可导，$f(0)=0$，$f(1)=1$，$\int_0^1f(x)dx=1$。证明：存在 $\xi\in(0,1)$ 使 $f'(\xi)=0$；存在 $\eta\in(0,1)$ 使 $f''(\eta)<-2$。

解 (1) 令 $F(x)=\int_0^xf(t)dt$，则 $F(0)=0$，$F(1)=1$。拉格朗日定理给出 $c\in(0,1)$ 使 $F'(c)=f(c)=1$。由 $f(c)=f(1)=1$，在 $[c,1]$ 上用罗尔定理得 $\xi\in(c,1)$，$f'(\xi)=0$。

**另法（最值 + 费马）**：$f$ 在 $[0,1]$ 上连续，由最值定理取到最大值 $M$。若 $M\le1$，则 $1-f(x)\ge0$ 且 $1-f(0)=1>0$，即 $1-f\not\equiv0$；由定积分的严格比较性（§3.2），$\int_0^1[1-f(x)]dx>0$，即 $\int_0^1f<1$，与题设矛盾。故 $M>1$。又 $M>1=f(1)>0=f(0)$，最大值点 $\xi$ 非端点，$\xi\in(0,1)$；$f$ 可导，由费马引理 $f'(\xi)=0$。<span class="hl-green">此法在同一点 $\xi$ 上兼得 $f(\xi)>1$ 与 $f'(\xi)=0$</span>，第 (2) 问另法直接用它。

(2) 目标 $f''<-2$ 即 $(f+x^2)''<0$。令 $\varphi=f+x^2$，则 $\varphi(0)=0$，$\varphi(c)=1+c^2$，$\varphi(1)=2$。在 $[0,c]$、$[c,1]$ 上分别用拉格朗日定理：

$$\varphi'(\eta_1)=\frac{1+c^2}c=c+\frac1c,\qquad \varphi'(\eta_2)=\frac{2-1-c^2}{1-c}=1+c.$$

再在 $[\eta_1,\eta_2]$ 上对 $\varphi'$ 用拉格朗日定理：

$$\varphi''(\eta)=\frac{(1+c)-\left(c+\frac1c\right)}{\eta_2-\eta_1}=\frac{1-\frac1c}{\eta_2-\eta_1}<0\quad(0<c<1).$$

由 $\varphi''=f''+2$ 得 $f''(\eta)<-2$。

**另法（泰勒）**：用第 (1) 问另法得到的点 $\xi$（$f(\xi)>1$，$f'(\xi)=0$）。在 $\xi$ 处把 $f$ 展到一阶（二阶拉格朗日余项），代 $x=0$：

$$0=f(0)=f(\xi)+f'(\xi)(0-\xi)+\frac{f''(\eta)}{2}\xi^2=f(\xi)+\frac{f''(\eta)}{2}\xi^2,\qquad \eta\in(0,\xi)$$

故 $f''(\eta)=-\dfrac{2f(\xi)}{\xi^2}$。由 $f(\xi)>1$、$0<\xi^2<1$ 得 $\dfrac{f(\xi)}{\xi^2}>1$，所以 $f''(\eta)<-2$。

**泰勒公式**：

$$f(x)=f(x_0)+f'(x_0)(x-x_0)+\frac{f''(x_0)}{2!}(x-x_0)^2+\cdots+\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n+R_n(x)$$

- 拉格朗日余项：$R_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1}$；
- 佩亚诺余项：$R_n(x)=o((x-x_0)^n)$。

**泰勒的适用信号（不只求极限）**

> 泰勒 = 用多项式复制函数到 $n$ 阶。凡是只问"局部、阶数、系数、符号、误差"的题，都可以先展开。

| 题面信号 | 落笔 |
|---|---|
| 极限有加减抵消、等价代换后为 $0$ | 展到第一个不抵消的阶（Peano） |
| 求无穷小阶数 / 等价无穷小 / 含参使极限存在 | 展到第一个非零项；令低阶项系数为 $0$ |
| 求 $f^{(n)}(x_0)$ | 找展开式中 $x^n$ 的系数 $a_n$，$f^{(n)}(x_0)=n!a_n$ |
| 分段函数在分界点的高阶可导 | 两侧分别展开，比系数到哪一阶一致 |
| 局部极值 / 拐点 | 看第一个非零导数的阶数与符号 |
| 不等式 / 误差估计 | 展开后用 Lagrange 余项定符号 / 上界 |
| 结论含 $f''$（证二阶导的界） | 在 $f'=0$ 的点展开，代端点直接解出 $f''$（例 4 另法） |
| 变限积分 / 积分估计 | 展开被积函数，再逐项积分 |
| 方程根 / 数列极限 | 泰勒定局部符号 + 单调性定全局；数列先换 $x$ |

**积分型泰勒：展开点优先取区间中点**

把泰勒式在 $[a,b]$ 上积分时，一次项是

$$\int_a^b f'(x_0)(x-x_0)\,dx=f'(x_0)\int_a^b(x-x_0)\,dx=f'(x_0)(b-a)\left(\frac{a+b}{2}-x_0\right).$$

由于 $b-a>0$：

- <span class="hl-green">$x_0=\dfrac{a+b}{2}$：一次项为 $0$</span>，积分后只剩 $f(x_0)(b-a)+\dfrac{f''(x_0)}2\int_a^b(x-x_0)^2dx+\cdots$，符号由最高阶项控制，便于放缩；
- $x_0\ne\dfrac{a+b}{2}$：多出交叉项 $f'(x_0)(b-a)\left(\dfrac{a+b}{2}-x_0\right)$，符号取决于 $f'(x_0)$，常常无法直接定号。

所以凡是要"先展开、再在区间上积分"的题（典型是证含 $\int_a^b f$ 的不等式），<span class="hl-orange">先把展开点定在区间中点</span>，让一阶项自动消失；这也是中点值 $f\!\left(\frac{a+b}{2}\right)$ 在这类题里反复出现的原因。

> <span class="hl-red">加减不能直接等价替换</span>；Peano 余项只管局部，Lagrange 余项要求 $n+1$ 阶可导。展开到"够用"的最低阶即可。

#### 2.4.1 充要性证明的骨架（2022 数二 21）

**证明题的第二根轴：命题方向**

> 博客里的表大多按"结论形状"排（§2.4 分流表、附录 6 反例表）。但证明题还有一根轴常常被漏掉——**要证的是哪个方向**。同一个结论形状，$\Rightarrow$ 和 $\Leftarrow$ 用的工具可能完全不同。

| 要证 | 起手 | 收口 |
|---|---|---|
| $P\Rightarrow Q$，$Q$ 是等式 / 不等式 | 按结论形状查 §2.4 分流表 | 罗尔、泰勒、单调 |
| $P\Rightarrow Q$，$Q$ 是"全区间非负 / 恒成立" | <span class="hl-green">反证：假设存在一个坏点</span> | 连续性（保号性）把坏点扩成小区间，再在该区间上用已证的另一半 |
| $P\iff Q$ | 拆成两问，各写各的假设 | 必要性给工具，充分性多走反证 |
| 反方向 $Q\Rightarrow P$ | 先写清 $P$ 的否定长什么样 | 否定是一个"存在"，正好拿来构造矛盾 |

**题**（2022 数二 21）设 $f$ 在 $(-\infty,+\infty)$ 上有二阶连续导数，证明：

$$f''(x)\ge0\ \text{恒成立}\iff\text{对任意 }a\ne b,\quad f\!\left(\frac{a+b}2\right)\le\frac1{b-a}\int_a^b f(x)\,dx.$$

**必要性（$f''\ge0\Rightarrow$ 积分不等式）：中点泰勒 + 积分**

不妨设 $b>a$（$b<a$ 时把 $a,b$ 对调，$b-a$ 与 $\int_a^b$ 同时变号，比值不变），记 $m=\dfrac{a+b}2$。在 $m$ 处展开到二阶：

$$f(x)=f(m)+f'(m)(x-m)+\frac{f''(\xi_x)}2(x-m)^2\ \ge\ f(m)+f'(m)(x-m).$$

两边在 $[a,b]$ 上积分。一次项

$$\int_a^b f'(m)(x-m)\,dx=f'(m)\left[\frac{(x-m)^2}2\right]_a^b=0,$$

因为 $a,b$ 关于 $m$ 对称，$(a-m)^2=(b-m)^2$。于是

$$\int_a^b f(x)\,dx\ \ge\ f(m)(b-a),$$

除以 $b-a>0$ 即得。

> **【为什么必须取中点】** 一次项其实是 $f'(m)(b-a)\left(\dfrac{a+b}2-m\right)$，只有 $m=\dfrac{a+b}2$ 才让它消失——这就是上面"积分型泰勒"那条。反过来说，结论里出现 $f\!\left(\dfrac{a+b}2\right)$，就是"展开点取中点"的指纹。

**充分性（积分不等式 $\Rightarrow f''\ge0$）：反证，把一个坏点放大成一段坏区间**

反设不成立，即存在 $x_0$ 使 $f''(x_0)<0$。题设给的是 $f''$ **连续**，由保号性（§2.5）存在 $\delta>0$，当 $\lvert x-x_0\rvert<\delta$ 时 $f''(x)<0$。

取 $a=x_0-\dfrac\delta2,\ b=x_0+\dfrac\delta2$，则中点 $m=x_0$。在 $[a,b]$ 上重做必要性的推导，但这次余项**严格为负**：

$$f(x)<f(m)+f'(m)(x-m)\ \Longrightarrow\ \int_a^b f(x)\,dx<f(m)(b-a),$$

即 $f\!\left(\dfrac{a+b}2\right)>\dfrac1{b-a}\displaystyle\int_a^b f(x)\,dx$，与题给不等式矛盾。故 $f''\ge0$ 恒成立。

**这道题真正卡在哪：三个接口**

1. **结论指纹**：$f\!\left(\frac{a+b}2\right)$ 与 $\frac1{b-a}\int_a^b f$ 同时出现，要反射到"中点泰勒后积分"，而不是停在"凹凸性定义"；
2. **方向分工**：$\iff$ 必须拆。必要性靠展开，充分性靠反证，两半用的不是同一个工具；
3. **连续性用在刀刃上**：$f''(x_0)<0$ 只是**一个点**，要靠 $f''$ 连续（题面"二阶连续导数"就为这一步准备）才能扩成邻域。缺了连续性，反证就断在这里，推不动。

> **【易错】** ① $b<a$ 时不要硬乘 $(b-a)$（会翻号），先设 $b>a$ 或把 $\frac1{b-a}\int_a^b$ 当整体处理；② 必要性只得到 $\ge$，充分性反证时才出现严格 $>$，两处等号别混；③ 丢掉"$f''$ 连续"，充分性就只剩"单点 $f''<0$"，而单点符号推不出邻域符号（§2.5）。
>
> 几何上这就是凹函数（$f''\ge0$）的积分刻画——区间中点的值不超过区间平均值，属于 Hermite–Hadamard 不等式的左半。所以它不是一条新不等式，是凹凸性的另一种写法。

#### 2.4.2 反证法：先否定结论，再找矛盾

> 上一节的充分性卡在反证，但反证法在原稿里只出现过一次（§1.6"好 ± 坏 = 必坏（反证）"的括号），既没有触发条件也没有写法，考场上自然想不起来。本节补齐。

**什么时候用（触发信号）**

| 结论长这样 | 正面证难在哪 | 反证第一步 |
|---|---|---|
| 不存在 / 不是 / 不能 | 要否定一个对象，无从下手 | 假设存在 |
| 唯一 | 要同时证"有"和"只有一个" | 假设有两个，证它们相等 |
| 对任意 $x$，$f(x)\ge0$（全区间恒成立） | 点太多，验不完 | 假设存在一点 $f(x_0)<0$ |
| 至少有一个 / 至少 $n$ 个 | 要"找出"一个来 | 假设一个也没有 / 至多 $n-1$ 个 |
| 线性无关、互不相同 | 定义本身就是"只有零解"式否定 | 假设存在非零解 / 两个相等 |

一条总则：<span class="hl-green">结论里带"任意、恒、唯一、不存在、至少"这些量词时，先想反证</span>——因为它们的否定是一个干脆的"存在"，而"存在"可以拿来做文章。

**标准三步**

1. **否定结论，写到量词**：$\forall\to\exists$，$\ge\to<$，"恒成立"$\to$"存在一点"；
2. **用这个"存在"加上题设往下推**：通常要借一个定理（零点、罗尔、保号性）把"一点"扩成"一段"或"两个点"；
3. **撞上一个矛盾**：与题设、与已知定理、与已证结论，撞上任何一个即可收口。

**量词否定表**

| 结论 | 否定（反证的出发点） |
|---|---|
| 对任意 $x\in I$，$f(x)\ge0$ | 存在 $x_0\in I$，$f(x_0)<0$ |
| $f$ 在 $I$ 上恒为 $0$ | 存在 $x_0$，$f(x_0)\ne0$ |
| 解唯一 | 至少有两个解 $x_1\ne x_2$ |
| 至多 $n$ 个 | 至少有 $n+1$ 个 |
| 不存在满足…的 $x$ | 存在这样的 $x$ |
| $\alpha_1,\dots,\alpha_s$ 线性无关 | 存在不全为 $0$ 的 $k_i$ 使 $\sum k_i\alpha_i=0$ |

**矛盾从哪来（四个出口）**

1. 与**题设**矛盾（最常用，2022 数二 21 就是）；
2. 与**已知定理**矛盾（罗尔、零点定理、保号性、最值定理）；
3. 与**已证的另一半**矛盾（充要题里，充分性反证时直接调用必要性）；
4. **自相矛盾**（推出 $0<0$、"$T=0$ 且 $T>0$"这类）。

**例（唯一性）** 证明 $x^3+x-1=0$ 在 $(0,1)$ 内有且仅有一个实根。

存在：令 $g(x)=x^3+x-1$，$g$ 连续，$g(0)=-1<0<g(1)=1$，由零点定理得根。

唯一（反证）：设 $x_1<x_2$ 都是根。<span class="hl-orange">否定"唯一"就是"至少两个"</span>。$g$ 在 $[x_1,x_2]$ 上可导且 $g(x_1)=g(x_2)=0$，罗尔定理给出 $\xi$ 使 $g'(\xi)=0$；但 $g'(x)=3x^2+1>0$，矛盾。故至多一个根，结合存在性得唯一。

> **【易错】** ① 量词否定写错，整个反证作废："不恒 $\ge0$"是"存在一点 $<0$"，<span class="hl-red">不是"处处 $<0$"</span>；② 反证假设的是**结论的否定**，不是条件的否定；③ 收尾要写明"与……矛盾，故假设不成立"，只写"矛盾"不给过程分；④ 反证与反例不是一回事：<span class="hl-orange">反例否定全称命题（选择题），反证证明命题（解答题）</span>；⑤ 唯一性题别只证存在，也别用单调性一句话带过——阅卷要看"两个根 + 罗尔/单调矛盾"的结构。

#### 2.4.3 给 $|f''|\le M$：弦误差的抛物线夹逼

题目比较 $f(x)$ 与连接两端点的弦，或估计其积分时，令弦误差

$$h(x)=f(x)-f(0)(1-x)-f(1)x,$$

则 $h(0)=h(1)=0$、$h''=f''$。取辅助抛物线

$$q(x)=\frac M2x(1-x),\qquad q''=-M.$$

由 $-M\le f''\le M$ 得

$$(h-q)''=f''+M\ge0,\qquad (h+q)''=f''-M\le0.$$

$h-q$ 为凸函数且两端为 $0$。凸函数的图像在两端点连线下方，而两端点连线就是 $y=0$，故 $h-q\le0$；同理 $h+q$ 为凹函数，图像在两端点连线上方，故 $h+q\ge0$。因此

$$|h(x)|\le\frac M2x(1-x).$$

弦本身的积分为

$$\int_0^1[f(0)(1-x)+f(1)x]dx=\frac{f(0)+f(1)}2,$$

又有

$$\int_0^1\frac M2x(1-x)dx=\frac M2\left(\frac12-\frac13\right)=\frac M{12},$$

所以

$$\left|\int_0^1f(x)dx-\frac{f(0)+f(1)}2\right|\le\frac M{12}.$$

**若答案用泰勒展开**：题给 $f'(0)=f'(1)$ 是为这条路线消一阶项。分别展开

$$f(x)=f(0)+f'(0)x+\frac12f''(\xi_1)x^2,$$

$$f(x)=f(1)+f'(1)(x-1)+\frac12f''(\xi_2)(x-1)^2.$$

第一式乘 $1-x$、第二式乘 $x$ 后相加，左边仍是 $f(x)$，一阶项合成

$$x(1-x)\bigl[f'(0)-f'(1)\bigr]=0,$$

二阶余项为

$$\frac{x(1-x)}2\left[xf''(\xi_1)+(1-x)f''(\xi_2)\right].$$

由 $|f''|\le M$ 且 $x+(1-x)=1$，余项绝对值仍不超过 $\frac M2x(1-x)$。抛物线夹逼法不使用 $f'(0)=f'(1)$，两条路得到同一估计。

### 2.5 导数应用

**单调性**：$f'(x)>0$（$<0$）则 $f$ 单调增加（减少）。<span class="hl-orange">减弱版</span>：$f'\ge0$（$\le0$）且 $f'=0$ 只在有限个点成立，仍得**严格**单增（减），$x^3$ 即此型；<span class="hl-orange">反方向：单调增加</span>只能得 $f'(x_0)\ge0$，推不出 $f'(x_0)>0$（A 型命题）。上述判据中 $f'\ge0$ 须在区间上处处成立；只知 $f'(x_0)$ 的符号，得到的是曲线在该点穿过水平线的方向，不足以断定该点邻域内单调。

**极值判别（"1+3"）**：

- 必要条件：$f$ 在 $x_0$ 可导且为极值点 $\Rightarrow f'(x_0)=0$；
- 第一充分条件：$f'(x_0)=0$（或 $f$ 在 $x_0$ 连续），看左右邻域导数符号：
  - 左负右正 → 极小值；左正右负 → 极大值；
- 第二充分条件：$f'(x_0)=0,\ f''(x_0)\ne0$：
  - $f''(x_0)<0$ 取极大值；$f''(x_0)>0$ 取极小值；
- 第三充分条件：$f'(x_0)=\cdots=f^{(n)}(x_0)=0,\ f^{(n+1)}(x_0)\ne0$，$n$ 为奇数时，$f^{(n+1)}<0$ 取极大、$>0$ 取极小。

**驻点与极值点的关系**：两者互不包含。可导的极值点必为驻点，这是必要条件；反之不成立，$x^3$ 在 $0$ 处 $f'(0)=0$，而 $f'$ 在 $0$ 两侧均为正，函数单调穿过该点，故 $0$ 不是极值点。另一方面，极值点也可以是导数不存在的点，$\lvert x\rvert$ 在 $0$ 处不可导，却取极小值。因此判断极值不看 $f'(x_0)$ 是否为零，而看 $f'$ 在 $x_0$ 两侧是否变号：左负右正为极小值，左正右负为极大值，两侧同号则不是极值点。变号判据要求 $f$ 在 $x_0$ 的某去心邻域内可导；$x_0$ 处不可导时，改用极值定义或两侧的单调性判断。

**最值**：① 确定区间、算端点值；② 求所有驻点和不可导点函数值；③ 比较得最值。

**曲线凹凸性**：$f''(x)>0$ 凹（凹向上）；$f''(x)<0$ 凸。<span class="hl-orange">减弱版</span>：$f''\ge0$ 且等号只在有限个点成立仍是凹（$x^4$）；<span class="hl-orange">反方向</span>只能得 $f''(x_0)\ge0$（C 型命题）。凹的积分刻画（区间中点值 $\le$ 区间平均值）与 2022 数二 21 的充要性证明见 §2.4.1。同理，$f''\ge0$ 也须在区间上处处成立；$f''(x_0)$ 的符号只说明该点处曲线的弯曲方向，邻域内是否保持这一方向，取决于 $f''$ 在该点是否连续。

**拐点**：凹凸性改变的点（必要条件 $f''(x_0)=0$ 或不存在，再看两侧 $f''$ 变号）。

**拐点两侧一阶导数的符号**：凹凸性在拐点两侧改变，单调性不变，因此 $f'(x)$ 在 $x_0$ 两侧同号。分三种情形：

- $f'(x_0)\ne0$：$f'$ 在两侧同号且不为零。例如 $f(x)=x^3+x$，$f'(x)=3x^2+1$，在 $x=0$ 两侧均为正；
- $f'(x_0)=0$：$f'$ 仅在 $x_0$ 处等于零，两侧仍同号。例如 $f(x)=x^3$，$f'(x)=3x^2$，在 $x=0$ 两侧均为正；
- $f'$ 在 $x_0$ 不存在：两侧 $f'(x)$ 仍同号。例如 $f(x)=x^{1/3}$，$f'(x)=\frac{1}{3x^{2/3}}$，在 $x=0$ 两侧均为正。

一阶导在两侧异号的点是极值点，不是拐点；反过来，$f'$ 两侧同号也不能断定是拐点，还要检验两侧凹凸性是否改变。

**拐点的高阶判据**（$f''(x_0)=0$ 之后怎么定，不必反复回看两侧）：设 $f$ 在 $x_0$ 的某邻域内有 $n$ 阶导数，且 $f''(x_0)=f'''(x_0)=\cdots=f^{(n-1)}(x_0)=0$、$f^{(n)}(x_0)\ne0$，则 $n$ 为<span class="hl-green">奇数</span>时 $(x_0,f(x_0))$ 是拐点，$n$ 为偶数时不是。与上文的极值第三充分条件对照：同一个"首个非零导数的阶数"，判极值要偶数阶、判拐点要奇数阶，因此判拐点要比判极值多求一阶。

2025 数二 #2 的两个函数各占一边：$f$ 那支 $f'(0)=0$、$f''(0)>0$，二阶非零（偶数阶），$x=0$ 是极小值点；$g$ 那支要算到 $g'(0)=g''(0)=0$、$g'''(0)>0$ 才出现首个非零值（三阶、奇数），故 $(0,0)$ 是 $y=g(x)$ 的拐点，而同一支上 $x=0$ 不是极值点。两函数都是变限积分与初等函数的乘积，$g$ 要先按乘积法则求导。

**定阶捷径：泰勒展开读首个非零导数的阶**

> **【定位】** 极值、拐点判到高阶（$f'(0)=f''(0)=0$ 之后），逐阶求导费时；判据只关心"首个非零导数是第几阶"，这一阶数可由泰勒展开的最低次幂直接读出，不必真把导函数求出来。

**展开次数与导数阶数的对应**：设 $f(x)-f(0)\sim c x^k$（$c\ne0$），则

$$f'(0)=f''(0)=\cdots=f^{(k-1)}(0)=0,\qquad f^{(k)}(0)=k!\,c\ne0$$

即幂级数最低次项的次数 $k$，就是首个非零导数的阶数。再按高阶判据下结论：$k$ 偶数 → 极值点（$c$ 的符号定极小/极大）；$k$ 奇数 → 拐点，不是极值点。

**两条定阶规则**（阶数概念见 §1.4，展开到第几阶的停止条件见 §1.5.3）：

- 变限积分 $\int_0^x h(t)dt$：若 $h(t)\sim t^m$，积分后 $\sim x^{m+1}$，阶数 $+1$；上限为复合函数时先按 §3.2 换元再定阶；
- 乘积 $f\cdot g$：最低次幂相乘，阶数相加；加减项在低次幂抵消时，再展高一阶看次低项。

**例**（2025 数二 #2，两支函数）：$f(x)=\int_0^x e^{t^2}\sin t\,dt$，$g(x)=\left(\int_0^x e^{t^2}dt\right)\sin^2x$。

- $f$ 支：$e^{t^2}\sin t\sim t$，积分后 $f(x)\sim\dfrac{x^2}{2}$，$k=2$ 偶数阶 → $x=0$ 是极值点；$f''(0)=1>0$，取极小；
- $g$ 支：记 $G(x)=\int_0^x e^{t^2}dt$，$G(x)\sim x$；$\sin^2x=\dfrac{1-\cos2x}{2}\sim x^2$；相乘 $g(x)\sim x\cdot x^2=x^3$，$k=3$ 奇数阶 → $(0,0)$ 是拐点，$x=0$ 不是 $g$ 的极值点。

> **【理解】** 定阶只读到"第几阶非零"。判拐点只要奇偶；判极值还需要系数 $c$ 的符号，$c>0$ 极小、$c<0$ 极大。若最低次幂系数为零（低次项抵消），这一项不算数，要把泰勒多展一阶再读阶数。

**单点导数符号与邻域性态（保号性之桥）**

> <span class="hl-blue">信号</span>：题面要"某**邻域内**单调 / 凹"，却只给"某**点**"的导数符号。此时唯一要问的是：<span class="hl-green">这个导数在该点的连续性从哪来？</span>

2022 数二 #3（$f$ 在 $x_0$ 处有二阶导数）四个选项的判定：

| 命题 | 真假 | 判据 / 反例 |
|---|---|---|
| A. 邻域内单增 ⇒ $f'(x_0)>0$ | <span class="hl-red">假</span> | 只能得 $f'(x_0)\ge0$；$x^3$ 处处严格增，但 $f'(0)=0$ |
| B. $f'(x_0)>0$ ⇒ 邻域内单增 | <span class="hl-green">真</span> | $f''(x_0)$ 存在 ⇒ $f'$ 在 $x_0$ 连续 ⇒ 保号 ⇒ 邻域内 $f'>0$ |
| C. 邻域内为凹 ⇒ $f''(x_0)>0$ | <span class="hl-red">假</span> | 只能得 $f''(x_0)\ge0$；$x^4$ 整体为凹，但 $f''(0)=0$ |
| D. $f''(x_0)>0$ ⇒ 邻域内为凹 | <span class="hl-red">假</span> | 缺"$f''$ 在 $x_0$ 连续"，$f''$ 可在附近振荡变号 |

**桥只对一阶成立**：

$$f''(x_0)\ \text{存在}\ \Longrightarrow\ f'\ \text{在}\ x_0\ \text{可导}\ \Longrightarrow\ f'\ \text{在}\ x_0\ \text{连续}\ \Longrightarrow\ \exists\delta>0,\ f'(x)>0\ (0<\lvert x-x_0\rvert<\delta)\ \Longrightarrow\ \text{邻域内严格单增}$$

最后一步就是本节"区间上 $f'>0$ ⇒ 严格单增"。链条对 D 断在第二步：<span class="hl-red">$f''(x_0)$ 存在推不出 $f''$ 在 $x_0$ 连续</span>（把"可导 ⇒ 连续"用在 $f'$ 上，得到的是 $f'$ 连续，不是 $f''$ 连续）。所以单点 $f''(x_0)>0$ 传不到邻域；再补"$f''$ 在 $x_0$ 连续"（如 $f$ 三阶可导），D 才成立。

**单点 $f'(x_0)>0$ 究竟保证了什么**：不需要连续性也有——差商极限为正 ⇒ 小 $h$ 时差商为正 ⇒ $f(x_0+h)-f(x_0)$ 与 $h$ 同号，即曲线在 $x_0$ 处**穿过**水平线 $y=f(x_0)$。<span class="hl-orange">但"穿过"远不是"邻域单调"</span>：$f(x)=x+x^2\sin\frac1{x^2}\ (x\ne0),\ f(0)=0$，有 $f'(0)=1>0$，而 $f'$ 在 $0$ 附近无界振荡、取负值，任何邻域内都不单调——B 的题面给"$f''$ 存在"，补的正是这座桥。

**D 的反例（$f''$ 在 $x_0$ 不连续）**：$f(x)=x^4\sin\frac1x+\frac{x^2}4\ (x\ne0),\ f(0)=0$。由定义得 $f'(0)=0$、$f''(0)=\frac12>0$；而

$$f''(x)=12x^2\sin\frac1x-6x\cos\frac1x-\sin\frac1x+\frac12\quad(x\ne0)$$

在 $0$ 附近以 $-\sin\frac1x$ 为主，在 $-\frac12$ 与 $\frac32$ 之间振荡，任何邻域都不保号 ⇒ 在 $0$ 的任何邻域内既不凹也不凸。

**渐近线**：

- 水平：$\lim_{x\to\infty}f(x)=A$，$y=A$；
- 垂直：$\lim_{x\to x_0}f(x)=\infty$，$x=x_0$；
- 斜：$a=\lim_{x\to\infty}\frac{f(x)}x,\ b=\lim_{x\to\infty}[f(x)-ax]$，$y=ax+b$。

**曲率**（数二要求）：

$$K=\frac{|y''|}{(1+y'^2)^{3/2}},\quad \text{曲率半径}\ \rho=\frac1K$$

**曲率圆（密切圆）与曲率中心**：在曲线上点 $M(x,y)$ 的法线上、曲线凹的一侧取圆心 $C(\alpha,\beta)$，使 $|CM|=\rho$，这个圆称为曲率圆。它在 $M$ 处与曲线相切，且曲率相同（函数值、一阶、二阶导数都一致，即二阶接触），圆方程为

$$(X-\alpha)^2+(Y-\beta)^2=\rho^2.$$

圆心公式不用硬联立圆和曲线。指向凹侧的单位法向量是 $\operatorname{sgn}(y'')\dfrac{(-y',1)}{\sqrt{1+y'^2}}$；乘以 $\rho$ 后符号被 $|y''|$ 吸收，得到统一的位移向量：

$$(\alpha,\beta)=(x,y)+\frac{1+y'^2}{y''}(-y',1),$$

即

$$\boxed{\alpha=x-\frac{y'(1+y'^2)}{y''},\qquad \beta=y+\frac{1+y'^2}{y''}}.$$

$y''<0$ 时系数 $\dfrac{1+y'^2}{y''}$ 自动为负，圆心随之落到凹向的另一侧，不需要分情况背两套符号。

几何求法（记不住公式时）：

1. 由 $y'$ 写切线，法线斜率为 $-\dfrac1{y'}$（$y'=0$ 时法线是竖直线 $X=x$）；
2. 由 $y''$ 的正负判断凹侧，圆心必在该侧的法线上；
3. 沿法线量距离 $\rho$；或联立法线方程与 $(X-x)^2+(Y-y)^2=\rho^2$，两个交点中按凹侧选一个。

参数方程 $\begin{cases}x=x(t)\\y=y(t)\end{cases}$ 下，记 $\Delta=\dot x\ddot y-\ddot x\dot y$，同一公式写成

$$\alpha=x-\frac{\dot y(\dot x^2+\dot y^2)}{\Delta},\qquad \beta=y+\frac{\dot x(\dot x^2+\dot y^2)}{\Delta}.$$

**例**：$y=x^2$ 在 $(0,0)$ 处，$y'=0,\ y''=2$，故 $K=2,\ \rho=\dfrac12$，圆心 $(\alpha,\beta)=\left(0,\dfrac12\right)$，曲率圆为

$$X^2+\left(Y-\frac12\right)^2=\frac14.$$

<span class="hl-red">$y''=0$ 时 $K=0,\ \rho=+\infty$，该点（如拐点）没有有限曲率圆，圆心公式分母也为零。</span>

**例题**：设 $f(x)$ 二阶可导，满足 $f'(x)+x^2f(x)=xe^x$，且 $x=0$ 为极值点，判断极大/极小。

解：$f'(0)=0$；两边求导 $f''(x)+2xf(x)+x^2f'(x)=(x+1)e^x$，代入 $x=0$ 得 $f''(0)=1>0$，故 $x=0$ 为极小值点。

**分离参数求范围**（信号：问"$k$ 为何值时两曲线有交点 / $f$ 有零点 / 不等式恒成立"）：

1. **分离**：把参数单独移到一边，化成 $k=g(x)$——"存在交点" $\iff$ "<span class="hl-green">$k$ 落在 $g$ 的值域内</span>"；
2. **求值域**：$g'(x)$ 定单调区间，对每个单调区间算**两端极限**（区间端点、间断点、$\pm\infty$ 处）；
3. **定开闭**：看值域端点是否被取到——<span class="hl-red">极限值取不到</span>，单调区间是开的、端点靠极限得到时，值域就是开区间。

> **【理解】** 这类题的卡点是总想**把交点显式解出来**——通常解不出，也不需要解：交点只要"存在"，不用"找到"。分离参数后，问题变成纯值域问题，而值域的两端几乎总是**极限**（$x\to0^+$、$x\to+\infty$、间断点处）。极限位置对应"交点跑到无穷远/贴到渐近线"的临界状态：$k$ 在开区间内时交点存在，$k$ 恰等于端点极限时交点"在无穷远处重合"、不算存在。<span class="hl-green">所以"找有定义点"是错误直觉，正确动作是算两端极限</span>；算不出极限时才回头检查 $g$ 的表达式。

**例**（两曲线相交求参数范围）：$k$ 为何值时，曲线 $y=\dfrac{1}{e^x-1}$ 与 $y=\dfrac1x+k$ 在第一象限有交点？

分离参数：存在 $x>0$ 使 $\dfrac{1}{e^x-1}=\dfrac1x+k$，即 $k=g(x)=\dfrac{1}{e^x-1}-\dfrac1x$，求 $g$ 在 $(0,+\infty)$ 上的值域。

两端极限（$x\to0^+$ 用泰勒，§1.5.3）：$e^x-1=x\left(1+\frac x2+o(x)\right)$，故

$$\frac{1}{e^x-1}=\frac1x\left(1-\frac x2+o(x)\right)=\frac1x-\frac12+o(1)\ \Rightarrow\ \lim_{x\to0^+}g(x)=-\frac12$$

$$\lim_{x\to+\infty}g(x)=0-0=0\quad(\text{且 }x>0\text{ 时 }\frac{1}{e^x-1}<\frac1x,\text{ 故从负侧趋于 }0)$$

单调性：$g'(x)=\dfrac1{x^2}-\dfrac{e^x}{(e^x-1)^2}>0\iff xe^{x/2}<e^x-1$。设 $\varphi(x)=e^x-1-xe^{x/2}$，则 $\varphi(0)=0$，$\varphi'(x)=e^{x/2}\left(e^{x/2}-1-\frac x2\right)>0$（$e^u>1+u$，$u=\frac x2>0$），故 $x>0$ 时 $\varphi>0$，$g$ 严格递增。

$g$ 在 $(0,+\infty)$ 上严格递增、连续，两端极限均取不到，故值域为 $\left(-\dfrac12,\,0\right)$，即 <span class="hl-green">$k\in\left(-\dfrac12,\,0\right)$</span>。

<span class="hl-orange">注意答案的两个端点都是"不存在的交点"</span>：$k=-\frac12$ 时交点缩到 $x\to0^+$（两曲线在无穷远处的间隙恰好闭合），$k=0$ 时交点跑到 $x\to+\infty$——这正是开区间的几何含义。

### 2.6 相关变化率

> **【定位】** 已知某个量对时间的变化率，求另一个量的变化率。核心不是积分，而是<span class="hl-green">关系式两边对 $t$ 求导</span>。近年多次考查。相关变化率求的是<span class="hl-orange">某瞬时的一个数值</span>；若题目要运动规律、放空时间或极限位置，则是微分方程建模题（§6.1.1）。

**三步流程**：

1. **写关系式**：用勾股、相似、面积、体积公式把待求量与已知量连起来；
2. **对 $t$ 求导**：所有变量都是 $t$ 的函数，用链式法则；<span class="hl-red">先代数值再求导是高频错误</span>；
3. **代瞬时值**：把该时刻的数值代入，解出待求变化率。

**常见关系式**：

| 题面信号 | 关系式 | 求导后 |
|---|---|---|
| 长方形边长变化，问对角线 | $l^2=a^2+b^2$ | $l\,l'=a\,a'+b\,b'$ |
| 圆柱半径、高同时变 | $V=\pi r^2h$ | $V'=\pi(2rh\,r'+r^2h')$ |
| 圆柱表面积 | $S=2\pi r^2+2\pi rh$ | $S'=2\pi(2r\,r'+r'h+rh')$ |
| 曲线上动点到原点距离 | $d^2=x^2+y^2,\ y=f(x)$ | $d\,d'=x+y\,y'$ |
| 区域面积随上限变 | $S(t)=\int_{a(t)}^{b(t)}f(x)dx$ | 变限积分求导（§3.2） |
| 旋转体体积随单上限变 | $V(t)=\pi\int_a^{b(t)}f^2(x)dx$ | $V'=\pi f^2[b(t)]b'(t)$ |
| 上下限都含参，再求最值 | $V(t)=\pi\int_{a(t)}^{b(t)}R^2(x)dx$ | $V'=\pi[R^2(b)b'-R^2(a)a']$，按导数变号定极值 |

上下限同时动时两项都要写；令 $V'=0$ 只得驻点，是最大还是最小要由导数在驻点两侧的符号确认。

**例 1（圆柱）**：圆柱半径 $r=2$、高 $h=5$，$r$ 以 $1/\text{s}$ 增大、$h$ 以 $2/\text{s}$ 减小，求体积与表面积的变化率。

$$V'=\pi(2rh\,r'+r^2h')=\pi(2\cdot2\cdot5\cdot1+4\cdot(-2))=12\pi$$

$$S'=2\pi(2r\,r'+r'h+rh')=2\pi(4+5-4)=10\pi$$

**例 2（面积随上限变）**：曲线 $y=x^2$、$x$ 轴与直线 $x=t$ 围成面积 $S(t)$，若 $t$ 以 $2\,\text{cm/s}$ 增长，求 $t=1$ 时 $S$ 的变化率。

$$S(t)=\int_0^t x^2dx=\frac{t^3}{3},\qquad \frac{dS}{dt}=S'(t)\cdot t'=t^2\cdot2$$

$t=1$ 时 $\dfrac{dS}{dt}=2\,\text{cm}^2/\text{s}$。

> **【易错】** 关系式里有多个变量时，<span class="hl-red">不能把"瞬时值"先代进去再求导</span>；必须先对 $t$ 求导，再代瞬时值。否则所有变化率都会变成 $0$。

### 2.7 本章易错点

1. 分段函数在分段点处必须用左右导数定义求，不能直接求导后代入；
2. 可导必连续，但连续不一定可导；
3. $f'(x_0)=0$ 不一定是极值点（如 $x^3$ 在 $0$ 处）；
4. 拐点是曲线上的点，要写坐标 $(x_0,f(x_0))$，不是只写 $x_0$；
5. 中值定理条件（连续、可导）缺一不可；构造辅助函数时端点值必须配平，$\mu$ 的符号按区间定（§2.4）；
6. 极值点可以是不可导点（如 $\lvert x\rvert $ 在 $0$），第一充分条件可判导数不存在的情形；
7. <span class="hl-red">判定题不能借用中值定理、等价替换</span>：它们以可导为前提，用来"证明"可导就是循环论证（§2.1.2 分流表）；
8. <span class="hl-red">增量是 $x^2$、$1-\cos h$ 这类非负结构时只能得单侧导数</span>，即使极限存在也不能判可导；
9. <span class="hl-red">$f(x_0+h)-f(x_0-h)$ 型缺基准点</span>：已知可导时它等于 $f'(x_0)$，反过来推不出可导（$\lvert x\rvert$ 在 $0$）；
10. 拆项凑导数前先验证每一部分极限存在，否则拆分本身不合法（§2.1.2）；
11. 阶数判可导看两件事：$f$ 与 $\alpha$ 同阶/等价 ⇒ 导数有限非零，$f$ 高阶 ⇒ 导数为 $0$，$f$ 低阶 ⇒ 不可导；只给 $\frac{f(x)}{g(x)}\to0$ 且 $g$ 低阶时是 $0\cdot\infty$，条件不足（§2.1.3）。
12. <span class="hl-red">单点导数符号 ≠ 邻域性态</span>：$f'(x_0)>0$ 只保证曲线在 $x_0$ 处**穿过**水平线，不保证邻域单调；要"邻域"结论必须让该导数在 $x_0$ 连续（保号性）。$f''(x_0)$ 存在 $\Rightarrow f'$ 在 $x_0$ 连续，所以 B 型命题成立；但 $f''$ 本身可以不连续，D 型命题不成立（§2.5）。
13. 严格性的来源是"等号只在有限个点"：区间上 $f'\ge0$（$f''\ge0$）且等号仅在有限点成立，仍是严格单增（凹）；$x^3$、$x^4$ 在 $0$ 处导数为 $0$，正好是 A、C 的反例（§2.5）。
14. <span class="hl-red">充要性证明不拆方向就动不了笔</span>：$\iff$ 先拆必要、充分；要证"全区间 $f''\ge0$"这类结论，充分性走反证，靠 $f''$ 连续把单点坏点扩成邻域，再在该邻域用必要性结论（§2.4.1，2022 数二 21）。反证的三步与量词否定表见 §2.4.2。
15. <span class="hl-red">分母与增量不同阶、多出因子趋 $0$ 时，极限存在也推不出可导</span>：这属于 $0\cdot\infty$，须回到主判据，见 [§2.1.3](#sec-2-1-3)。
16. 定阶判极值/拐点：变限积分的阶比被积函数多 $1$，不是照搬被积函数的阶；乘积的阶相加，不是相乘；最低次幂系数为零时再展高一阶（§2.5 定阶捷径）。

---

## 第三章 一元函数积分学

### 3.1 不定积分

**原函数**：若 $F'(x)=f(x)$，则 $F(x)$ 是 $f(x)$ 的一个原函数。

**不定积分**：$\int f(x)dx=F(x)+C$。

**性质**：$\int[f(x)\pm g(x)]dx=\int f\,dx\pm\int g\,dx$；$\int kf(x)dx=k\int f\,dx$。拆成两项时，原积分前的常系数乘进拆开后的每一项（定积分、二重积分同此）。

**基本积分公式**：

$$\int x^\mu dx=\frac{x^{\mu+1}}{\mu+1}+C\ (\mu\ne-1),\quad \int\frac1x dx=\ln|x|+C$$

$$\int a^x dx=\frac{a^x}{\ln a}+C,\quad \int e^x dx=e^x+C$$

$$\int\sin x\,dx=-\cos x+C,\quad \int\cos x\,dx=\sin x+C$$

$$\int\sec^2x\,dx=\tan x+C,\quad \int\csc^2x\,dx=-\cot x+C$$

$$\int\sec x\tan x\,dx=\sec x+C,\quad \int\csc x\cot x\,dx=-\csc x+C$$

$$\int\sec x\,dx=\ln\lvert\sec x+\tan x\rvert+C,\quad \int\csc x\,dx=\ln\lvert\csc x-\cot x\rvert+C$$

> **【理解】** $\sec$ 常与 $\tan$ 成对、$\csc$ 常与 $-\cot$ 成对：导数里 $(\sec x)'=\sec x\tan x$、$(\csc x)'=-\csc x\cot x$；积分里也按这对来记。这两个不好推，直接背。

$$\int\frac{dx}{1+x^2}=\arctan x+C,\quad \int\frac{dx}{\sqrt{1-x^2}}=\arcsin x+C$$

$$\int\frac{dx}{a^2+x^2}=\frac1a\arctan\frac xa+C,\quad \int\frac{dx}{\sqrt{a^2-x^2}}=\arcsin\frac xa+C$$

$$\int\frac{dx}{a^2-x^2}=\frac1{2a}\ln\left|\frac{a+x}{a-x}\right|+C,\quad \int\frac{dx}{\sqrt{x^2\pm a^2}}=\ln\left|x+\sqrt{x^2\pm a^2}\right|+C$$

**补充两个结果**（由循环型分部积分推出，推导见下文例 1、例 2；$\sqrt{a^2+x^2}>|x|$，故对数内恒正、不加绝对值）：

$$\int\sqrt{a^2+x^2}\,dx=\frac x2\sqrt{a^2+x^2}+\frac{a^2}2\ln\left(x+\sqrt{a^2+x^2}\right)+C$$

$$\int\sec^3x\,dx=\frac12\left(\sec x\tan x+\ln\lvert\sec x+\tan x\rvert\right)+C$$

**积分方法**：

1. **第一类换元法（凑微分）**：$\int f[\varphi(x)]\varphi'(x)dx=\int f(u)du$。
2. **第二类换元法**：令 $x=\varphi(t)$。
   - 三角代换：$\sqrt{a^2-x^2}$ 令 $x=a\sin t$；$\sqrt{a^2+x^2}$ 令 $x=a\tan t$；$\sqrt{x^2-a^2}$ 令 $x=a\sec t$；
   - 倒代换：$x=\frac1t$（处理分母次数高的情形）；
   - 根式代换：$t=\sqrt[n]{ax+b}$。
3. **分部积分法**：

$$\int u\,dv=uv-\int v\,du$$

**循环型分部积分**：分部一次后右端重新出现原积分 $I$，把 $I$ 当未知量移项解出。

**例 1** 求 $\displaystyle\int\sec^3x\,dx$。

令 $I=\int\sec^3x\,dx$，取 $u=\sec x$、$dv=\sec^2x\,dx$：

$$I=\sec x\tan x-\int\sec x\tan^2x\,dx=\sec x\tan x-\int\sec x(\sec^2x-1)\,dx$$

$$=\sec x\tan x-I+\int\sec x\,dx$$

移项 $2I=\sec x\tan x+\ln\lvert\sec x+\tan x\rvert$，故

$$I=\frac12\left(\sec x\tan x+\ln\lvert\sec x+\tan x\rvert\right)+C$$

**例 2** 求 $\displaystyle\int\sqrt{a^2+x^2}\,dx$。

令 $I=\int\sqrt{a^2+x^2}\,dx$，取 $u=\sqrt{a^2+x^2}$、$dv=dx$：

$$I=x\sqrt{a^2+x^2}-\int\frac{x^2}{\sqrt{a^2+x^2}}\,dx=x\sqrt{a^2+x^2}-\int\frac{(a^2+x^2)-a^2}{\sqrt{a^2+x^2}}\,dx$$

$$=x\sqrt{a^2+x^2}-I+a^2\int\frac{dx}{\sqrt{x^2+a^2}}$$

移项并代入公式表中的 $\int\frac{dx}{\sqrt{x^2+a^2}}$：

$$I=\frac x2\sqrt{a^2+x^2}+\frac{a^2}2\ln\left(x+\sqrt{a^2+x^2}\right)+C$$

> **【易错】** 循环型的两处关键：<span class="hl-red">拆 $\tan^2x=\sec^2x-1$、$x^2=(a^2+x^2)-a^2$ 时符号别错</span>；移项后系数是 $2I$，解出别忘乘 $\frac12$ 与补 $+C$。

**分部积分表格法**：对需多次分部的积分，一列反复求导（$u$ 及其导数），一列反复积分（$dv$ 及其积分），按"正、负、正、负"交替相乘相加，直到导数列为 $0$。

**万能代换**：$t=\tan\frac x2$，则 $\sin x=\frac{2t}{1+t^2},\ \cos x=\frac{1-t^2}{1+t^2},\ dx=\frac{2}{1+t^2}dt$。

**常用凑微分**：

$$\frac1{\sqrt x}dx=2\,d\sqrt x,\quad x\,dx=\frac12 d(x^2),\quad \frac1x dx=d\ln x,\quad e^x dx=d(e^x)$$

**4. 有理函数的积分（部分分式分解）**

有理函数是两多项式之商 $\dfrac{P(x)}{Q(x)}$。若分子次数不低于分母，先做多项式除法，把它写成一个多项式与一个真分式之和；多项式部分逐项积分，真分式部分用部分分式分解处理。

分解的依据是：任何真分式都可拆成若干最简分式之和，分母只可能是线性因子的幂与不可约二次因子的幂。实际计算不必证明这一点，直接按分母的因式写出分解形式：

| 分母中的因子 | 对应的分式 |
|---|---|
| $x-a$ | $\dfrac{A}{x-a}$ |
| $(x-a)^k$ | $\dfrac{A_1}{x-a}+\dfrac{A_2}{(x-a)^2}+\cdots+\dfrac{A_k}{(x-a)^k}$ |
| $x^2+px+q$（$p^2-4q<0$） | $\dfrac{Bx+C}{x^2+px+q}$ |
| $(x^2+px+q)^k$ | $\dfrac{B_1x+C_1}{x^2+px+q}+\cdots+\dfrac{B_kx+C_k}{(x^2+px+q)^k}$ |

重线性因子 $(x-a)^k$ 必须从一次到 $k$ 次逐项写全，缺一项分解就不完整；不可约二次因子的分子必须是一次式 $Bx+C$，不能只写常数。

形式写出后，通分去分母得到一个恒等式，用比较系数或代特殊值定出各待定系数。实践中两者配合使用：先代线性因子的零点（此时多数项消失）定出一部分系数，再比较剩余项的系数。

分解完成后，每个最简分式的积分归为三类：$\displaystyle\int\frac{A}{x-a}dx=A\ln\lvert x-a\rvert$；$\displaystyle\int\frac{A}{(x-a)^k}dx=\frac{A}{1-k}(x-a)^{1-k}$（$k\ge2$）；$\dfrac{Bx+C}{x^2+px+q}$ 一类按下述理解处理。

> **【理解】** 积 $\dfrac{Bx+C}{x^2+px+q}$ 时，把分子拆成"分母的导数 + 常数"：$Bx+C=\dfrac{B}{2}(2x+p)+\left(C-\dfrac{Bp}{2}\right)$。前半恰为 $\dfrac{B}{2}\cdot\dfrac{(x^2+px+q)'}{x^2+px+q}$，积出 $\dfrac{B}{2}\ln(x^2+px+q)$；后半对 $x^2+px+q=\left(x+\dfrac p2\right)^2+\left(q-\dfrac{p^2}{4}\right)$ 配方，积出反正切。<span class="hl-orange">反正切项是否出现，取决于余项 $C-\frac{Bp}{2}$ 是否为零</span>——余项为零时结果是纯对数。

**例** 求 $\displaystyle\int\frac{3x+6}{(x-1)^2(x^2+x+1)}dx$。

分母已分解：$(x-1)^2$ 是重线性因子，$x^2+x+1$ 的判别式 $1-4<0$，不可约。按上表写出分解形式

$$\frac{3x+6}{(x-1)^2(x^2+x+1)}=\frac{A}{x-1}+\frac{B}{(x-1)^2}+\frac{Cx+D}{x^2+x+1}$$

通分去分母：

$$3x+6=A(x-1)(x^2+x+1)+B(x^2+x+1)+(Cx+D)(x-1)^2$$

注意 $(x-1)(x^2+x+1)=x^3-1$（立方差），展开后各项系数容易读出。先代 $x=1$，此时含 $A,C,D$ 的项中只有 $B$ 项幸存：$9=3B$，得 $B=3$。再比较系数：$x^3$ 项给 $A+C=0$；$x^2$ 项给 $B-2C+D=0$；常数项给 $-A+B+D=6$。联立解得 $A=-2,\ C=2,\ D=1$。于是

$$\int\frac{3x+6}{(x-1)^2(x^2+x+1)}dx=\int\left[\frac{-2}{x-1}+\frac{3}{(x-1)^2}+\frac{2x+1}{x^2+x+1}\right]dx$$

第三项的分子 $2x+1$ 恰为 $(x^2+x+1)'$，余项为零，故不出反正切项：

$$=-2\ln\lvert x-1\rvert-\frac{3}{x-1}+\ln(x^2+x+1)+C$$

> **【易错】** <span class="hl-red">重线性因子要写全各次幂</span>，漏掉 $\frac{B}{(x-1)^2}$ 一类项，待定方程组会无解；不可约二次因子的分子是 $Cx+D$ 两个待定数，写成常数会丢解。比较系数时，把 $(x-1)(x^2+x+1)$ 认作 $x^3-1$ 比逐项展开快得多。

**定积分例（2025 数二 17）**：计算 $\displaystyle\int_0^1\frac{dx}{(x+1)(x^2-2x+2)}$。

部分分式分解为

$$\frac1{(x+1)(x^2-2x+2)}=\frac15\frac1{x+1}+\frac{-\frac15x+\frac35}{x^2-2x+2}.$$

二次项分子按"分母导数 + 常数"拆，$D=x^2-2x+2$，$D'=2x-2$：

$$-\frac15x+\frac35=-\frac1{10}(2x-2)+\frac25.$$

第三项配方 $x^2-2x+2=(x-1)^2+1$，故

$$I=\frac15\int_0^1\frac{dx}{x+1}-\frac1{10}\int_0^1\frac{2x-2}{x^2-2x+2}dx+\frac25\int_0^1\frac{dx}{(x-1)^2+1}$$

$$=\left[\frac15\ln(x+1)-\frac1{10}\ln(x^2-2x+2)+\frac25\arctan(x-1)\right]_0^1.$$

$x=1$ 处为 $\frac15\ln2$（$\ln1=0$、$\arctan0=0$）；$x=0$ 处为 $-\frac1{10}\ln2-\frac\pi{10}$（$\arctan(-1)=-\frac\pi4$）。相减得

$$I=\frac3{10}\ln2+\frac\pi{10}.$$

> **【快写】** 二次式先配方，必要时平移 $t=x-1$，反正切直接写成 $\arctan t$，上下限换成 $-1\to0$。换元后若想跳过待定系数，可用两个分母因子凑常数恒等式：$(t^2+1)-(t+2)(t-2)=5$，两边除以 $5(t+2)(t^2+1)$ 即得 $\frac15\left(\frac1{t+2}-\frac{t-2}{t^2+1}\right)$。凑恒等式只是比较系数的速算版本，系数不凑巧时仍回待定系数法。

### 3.2 定积分

**定义**：

$$\int_a^b f(x)dx=\lim_{\lambda\to0}\sum_{i=1}^n f(\xi_i)\Delta x_i$$

**规定**：$\int_a^b f\,dx=-\int_b^a f\,dx$；$\int_a^a f\,dx=0$。

**可积条件**：

- 必要条件：$f$ 在 $[a,b]$ 上有界；
- 充分条件（任一）：$f$ 连续；或有界且只有有限个间断点；或单调。

> **【理解】** 可积（定积分存在）与有原函数是两个概念。$f$ 连续时两者都成立，变上限积分 $\Phi(x)=\int_a^x f(t)dt$ 就是原函数。若 $f$ 有第一类间断点，则仍可积（如 $\operatorname{sgn}x$ 在 $[-1,1]$ 可积），但没有原函数，因为导函数不能有第一类间断点；此时 $\Phi(x)$ 存在且连续，但在间断点处 $\Phi'(x)\ne f(x)$，故 $\Phi$ 是积分、不是原函数。

**性质**：

$$\int_a^b f\,dx=\int_a^c f\,dx+\int_c^b f\,dx$$

$$\int_a^b[f\pm g]dx=\int_a^b f\,dx\pm\int_a^b g\,dx,\quad \int_a^b kf\,dx=k\int_a^b f\,dx$$

**比较性**：$f(x)\le g(x)\Rightarrow\displaystyle\int_a^b f\,dx\le\int_a^b g\,dx$。<span class="hl-orange">严格形式</span>：$f$ 连续、$f(x)\ge0$ 且 $f\not\equiv0$，则 $\displaystyle\int_a^b f\,dx>0$（"平均值达标而端点偏低，则函数必超过平均值"这类证明用它，见 §2.4 例 4 另法）。

**积分中值定理**：$f$ 在 $[a,b]$ 连续，则 $\exists\xi\in[a,b]$：

$$\int_a^b f(x)dx=f(\xi)(b-a)$$

> **【用途】** 把被积函数提出积分号求极限，见 §1.5.4。

**变限积分求导**：

$$\Phi(x)=\int_a^x f(t)dt\ (f\text{ 连续})\Rightarrow \Phi'(x)=f(x)$$

$$\frac{d}{dx}\int_{\psi(x)}^{\varphi(x)}f(t)dt=f[\varphi(x)]\varphi'(x)-f[\psi(x)]\psi'(x)$$

> <span class="hl-red">自检</span>：上下限为复合函数（$x^2$、$\sin x$、$e^x$ 等）时必乘内导 $\varphi'(x)$、$\psi'(x)$；代入被积函数的应是**上限整体**（$f[\varphi(x)]$，不是 $f(x)$）。这两处是本节最高频的算错点 → 文末附录。

**适用条件**：被积函数只含积分变量 $t$，不含求导变量 $x$。含 $x$ 时先化归为标准形式：

| 情形 | 例 | 化归 |
|---|---|---|
| $x$ 与 $t$ 可分离 | $\int_0^x(x-t)f(t)dt$ | $x\int_0^xf(t)dt-\int_0^xtf(t)dt$ |
| $x$ 与 $t$ 不可分离 | $\int_0^1f(xt)dt$ | $\frac1x\int_0^xf(u)du\ (x\ne0)$，$u=xt$ |
|  | $\int_0^xf(x-t)dt$ | $\int_0^xf(u)du$，$u=x-t$ |
|  | $\int_0^xtf(x^2-t^2)dt$ | $\frac12\int_0^{x^2}f(u)du$，$u=x^2-t^2$ |
| 上下限与被积函数同时含 $x$ | $\int_{-\infty}^{x^2}(x^2-t)e^{-t^2}dt$ | $x^2\int_{-\infty}^{x^2}e^{-t^2}dt-\int_{-\infty}^{x^2}te^{-t^2}dt$ |
| 含绝对值或分段 | $\int_0^1\lvert t^2-x^2\rvert dt$ | 按 $t=x$ 分区间 |

换元后仍含 $x$ 的因子（如 $e^{x-u}=e^xe^{-u}$）先提到积分号外。$u=xt$ 的反解 $t=\frac ux$ 只在 $x\ne0$ 成立：$x\ne0$ 按上式化归，$x=0$ 代回原积分单算，其导数用定义求。凡反解含 $\frac1x$ 的换元都先分 $x=0$；反解为 $t=x-u$ 的一类无分母，不必分。分界点处导数同样回定义。

> **【理解】** 变上限积分在下限处为 $0$：$\Phi(a)=\int_a^a f=0$。求导丢掉积分常数，把下限代回**求导前的原式**就能读出初值。典型动作：原式含 $\int_0^x$，两边令 $x=0$，积分消失，直接得到 $f(0)$（或 $y(0)$）。下限本身就是约束，这就是隐初值。

**例 1** 设 $f$ 连续，$\lim_{x\to0}\frac{f(x)}x=1$，$g(x)=\int_0^1f(xt)dt$，求 $g'(x)$，并证明 $g'(x)$ 在 $x=0$ 处连续。

解 $f(0)=0$。当 $x\ne0$，令 $u=xt$，得

$$g(x)=\frac1x\int_0^xf(u)du,\qquad g'(x)=\frac{xf(x)-\int_0^xf(u)du}{x^2}.$$

当 $x=0$，$g(0)=\int_0^1f(0)dt=0$，故

$$g'(0)=\lim_{x\to0}\frac{g(x)}x=\lim_{x\to0}\frac{\int_0^xf(u)du}{x^2}=\lim_{x\to0}\frac{f(x)}{2x}=\frac12.$$

又

$$\lim_{x\to0}g'(x)=\lim_{x\to0}\frac{f(x)}x-\lim_{x\to0}\frac{\int_0^xf(u)du}{x^2}=1-\frac12=\frac12=g'(0),$$

故 $g'$ 在 $x=0$ 处连续。

**例 2** 设 $f(x)=\int_0^1\lvert t^2-x^2\rvert dt\ (x>0)$，求 $f'(x)$ 与 $f$ 的最小值。

解 由 $t\in[0,1]$，以 $t=x$ 为界：

$$f(x)=\begin{cases}\dfrac43x^3-x^2+\dfrac13,&0<x<1,\\[4pt]x^2-\dfrac13,&x\ge1,\end{cases}\qquad f'(x)=\begin{cases}4x^2-2x,&0<x<1,\\2x,&x>1.\end{cases}$$

$x=1$ 处左右导数均为 $2$，故 $f'(1)=2$。当 $0<x<1$，$f'(x)=2x(2x-1)$，驻点 $x=\frac12$，$f\left(\frac12\right)=\frac14$；与 $f(0^+)=\frac13$、$f(1)=\frac23$ 比较，最小值为 $\frac14$。

**牛顿-莱布尼茨公式**：$F'(x)=f(x)$，则

<div class="hl-green" markdown="1">

$$\int_a^b f(x)dx=F(b)-F(a)$$

</div>

**定积分换元法**：换元必换限，$\int_a^b f(x)dx=\int_\alpha^\beta f[\varphi(t)]\varphi'(t)dt$。

**定积分分部积分**：$\int_a^b u\,dv=[uv]_a^b-\int_a^b v\,du$。

**常用结论（对称区间、华里士公式）**：

<div class="hl-orange" markdown="1">

$$\int_{-a}^a f(x)dx=\begin{cases}2\int_0^a f\,dx,&f\text{ 为偶}\\0,&f\text{ 为奇}\end{cases}$$

</div>

**区间反射换元（下面两条绿色公式的母技巧）**：

<div class="hl-green" markdown="1">

$$\int_a^b f(x)dx=\int_a^b f(a+b-x)dx$$

</div>

**为什么成立**：令 $t=a+b-x$，则 $dt=-dx$；$x=a$ 时 $t=b$，$x=b$ 时 $t=a$：

$$\int_a^b f(x)dx=\int_b^a f(a+b-t)(-dt)=\int_a^b f(a+b-t)dt$$

上下限交换产生的负号恰好抵掉 $dt=-dx$ 的负号。直观：把区间 $[a,b]$ 左右翻转，$\theta$ 与它的"镜像点" $a+b-\theta$ 在区间里地位完全平等，积分值不变——<span class="hl-orange">变的只是被积函数的写法，不变的是积分的值</span>。这就制造出一个"等于原式 $I$ 的新式子"，与循环型分部积分（§3.1）是同一套路：<span class="hl-green">把 $I$ 当未知量，造第二个含 $I$ 的方程，相加或移项解出 $I$</span>。

**特例一（$[0,\pi]$ 上，$x\to\pi-x$）⇒ 消掉因子 $x$**：

<div class="hl-green" markdown="1">

$$\int_0^\pi xf(\sin x)dx=\frac{\pi}{2}\int_0^\pi f(\sin x)dx$$

</div>

推导：记 $I=\int_0^\pi xf(\sin x)dx$。反射 $x\to\pi-x$，注意 $\sin(\pi-x)=\sin x$（$\sin$ 在 $[0,\pi]$ 上关于中点 $\frac\pi2$ 对称，反射后**不变**）：

$$I=\int_0^\pi(\pi-x)f(\sin(\pi-x))dx=\int_0^\pi(\pi-x)f(\sin x)dx$$

与原式相加，$x$ 恰好对消：

$$2I=\int_0^\pi\pi f(\sin x)dx\ \Rightarrow\ I=\frac\pi2\int_0^\pi f(\sin x)dx$$

<span class="hl-red">适用信号</span>：被积函数是"$x\cdot$（只含 $\sin x$ 的式子）"，那个碍事的 $x$ 就是这样消掉的。

**特例二（$[0,\frac\pi2]$ 上，$\theta\to\frac\pi2-\theta$）⇒ $\sin$ 与 $\cos$ 角色互换**：

$$\int_0^{\pi/2}f(\sin\theta)d\theta=\int_0^{\pi/2}f(\cos\theta)d\theta$$

推导：反射 $\theta\to\frac\pi2-\theta$，由诱导公式 $\sin(\frac\pi2-\theta)=\cos\theta$、$\cos(\frac\pi2-\theta)=\sin\theta$，被积函数里的 $\sin$ 全部变成 $\cos$，而积分值不变。这就是"余角互换"：$\theta$ 和 $\frac\pi2-\theta$ 互为余角，在 $[0,\frac\pi2]$ 上地位平等。

华里士公式中 $\int_0^{\pi/2}\sin^n=\int_0^{\pi/2}\cos^n$ 这一半**不用单独背**，就是特例二取 $f(u)=u^n$。（另一半的递推公式仍需背，见下。）

**经典例（互换后相加，分子分母对消）**：求 $I=\displaystyle\int_0^{\pi/2}\frac{\sin\theta}{\sin\theta+\cos\theta}d\theta$。

解：对 $I$ 用特例二（余角互换），$\sin\leftrightarrow\cos$：

$$I=\int_0^{\pi/2}\frac{\cos\theta}{\cos\theta+\sin\theta}d\theta$$

注意分母 $\sin\theta+\cos\theta$ 互换后还是它自己，只有分子换了角色。两式**相加**，分子恰好凑出分母：

$$2I=\int_0^{\pi/2}\frac{\sin\theta+\cos\theta}{\sin\theta+\cos\theta}d\theta=\int_0^{\pi/2}1\,d\theta=\frac\pi2\ \Rightarrow\ I=\frac\pi4$$

<span class="hl-orange">同理</span> $\int_0^{\pi/2}\frac{\cos\theta}{\sin\theta+\cos\theta}d\theta=\frac\pi4$，两者相加正是 $\int_0^{\pi/2}1\,d\theta=\frac\pi2$，自洽。更一般地，$\int_0^{\pi/2}\frac{f(\sin\theta)}{f(\sin\theta)+f(\cos\theta)}d\theta=\frac\pi4$ 对任何使分母非零的 $f$ 都成立——同一个证明一字不改。极坐标二重积分中 $\theta\in[0,\frac\pi2]$、被积函数含 $\frac{\sin\theta}{\sin\theta+\cos\theta}$ 一类结构时，$\theta$ 积分直接套此结论。

> **【理解】** 三条线索在这里汇合：① 一维反射 $x\to a+b-x$ 是本节的母技巧；② 它的二维版本就是 §5.3 的轮换对称性（$x\leftrightarrow y$ 互换，区域不变则积分不变，$f(x,y)+f(y,x)=a$ 时 $I=\frac a2S_D$——与经典例"相加除以 2"完全同构）；③ "造第二个 $I$ 的方程再解出"与 §3.1 循环型分部积分（$2I=\sec x\tan x+\int\sec x\,dx$）是同一个思想。见到"算不动的定积分"，先想：有没有一个对称操作，能造出另一个等于 $I$ 的式子？

<div class="hl-green" markdown="1">

$$\int_0^{\pi/2}\sin^n x\,dx=\int_0^{\pi/2}\cos^n x\,dx=\begin{cases}\dfrac{n-1}{n}\cdot\dfrac{n-3}{n-2}\cdots\dfrac12\cdot\dfrac{\pi}{2},&n\text{ 为偶}\\[4pt]\dfrac{n-1}{n}\cdot\dfrac{n-3}{n-2}\cdots\dfrac23\cdot1,&n\text{ 为奇}\end{cases}$$

</div>

### 3.3 反常积分

**无穷限反常积分**：

$$\int_a^{+\infty}f(x)dx=\lim_{b\to+\infty}\int_a^b f\,dx,\quad \int_{-\infty}^b f\,dx=\lim_{a\to-\infty}\int_a^b f\,dx$$

**无界函数（瑕积分）**：$a$ 为瑕点时 $\int_a^b f\,dx=\lim_{\varepsilon\to0^+}\int_{a+\varepsilon}^b f\,dx$。

**常见敛散性结论**：

$$\int_1^{+\infty}\frac{dx}{x^p}\begin{cases}p>1&\text{收敛}\\p\le1&\text{发散}\end{cases},\qquad \int_0^1\frac{dx}{x^p}\begin{cases}p<1&\text{收敛}\\p\ge1&\text{发散}\end{cases}$$

$$\int_2^{+\infty}\frac{dx}{x(\ln x)^p}\begin{cases}p>1&\text{收敛}\\p\le1&\text{发散}\end{cases}$$

> **【理解】** 由 $\int x^{-p}dx=\frac{x^{1-p}}{1-p}$：无穷远处需 $1-p<0$（$p>1$）；$0$ 点处需 $1-p>0$（$p<1$）。

#### 3.3.1 敛散性判定：定阶 → 比较 → 结论

> **【定位】** 原函数积不出来、或题目只问敛散不问值时，走比较判别法。卡点永远是"拿谁比"——<span class="hl-green">比较对象不是猜出来的，是定阶定出来的</span>：$x\to\infty$ 抓大头，瑕点附近用等价无穷小替换，阶一旦定了，比较对象 $\frac{1}{x^p}$（或 $\frac{1}{(x-a)^p}$）的 $p$ 直接读出来。

**三步流程**：

1. **认异常点**：无穷限（$x\to\pm\infty$）还是瑕点（被积函数 $\to\infty$ 的点）；可能有多个（§3.3.2）；
2. **定阶**：
   - 无穷限型：分子分母只保留主导项——多项式之比取最高次；含 $e^{-x}$ 时指数衰减快于任何幂（视同 $p$ 任意大）；$\ln x$ 慢于任何正幂（$x^\varepsilon$，$\varepsilon>0$ 任意小）；
   - 瑕点型：在瑕点 $a$ 附近对各因子做等价无穷小替换（$\sin x\sim x$、$1-\cos x\sim\frac{x^2}2$、$e^x-1\sim x$、$\ln(1+x)\sim x$，§1.4），把被积函数化成 $\dfrac{A}{(x-a)^p}$；
3. **对 $p$ 积分下结论**：无穷限收敛 $\iff p>1$；瑕点收敛 $\iff p<1$（本节开头的绿色结论）。

**比较判别法的极限形式**（答卷写法）：设 $f,g>0$ 且 $\lim\dfrac{f}{g}=c$，

| $c$ | 结论 |
|---|---|
| $0<c<+\infty$（同阶） | $f$ 与 $g$ 同敛散 |
| $c=0$（$f$ 高阶） | $g$ 收敛 $\Rightarrow f$ 收敛；$f$ 发散 $\Rightarrow g$ 发散 |
| $c=+\infty$（$f$ 低阶） | $g$ 发散 $\Rightarrow f$ 发散；$f$ 收敛 $\Rightarrow g$ 收敛 |

> 口诀：<span class="hl-green">证收敛找更大的且大的收敛，证发散找更小的且小的发散</span>。实战中 $g$ 一律取 $\frac1{x^p}$ 或 $\frac{1}{(x-a)^p}$，$p$ 由第 2 步的阶给出。

**定阶示例**（每一行都是"被积函数 → 主导项 → $p$ → 结论"）：

| 被积函数 | 异常点 | 定阶 | 结论 |
|---|---|---|---|
| $\dfrac{1}{\sqrt{1+x^4}}$ | $+\infty$ | $\sim\dfrac1{x^2}$，$p=2>1$ | 收敛 |
| $\dfrac{x+1}{x^3+e^x}$ | $+\infty$ | 分母 $e^x$ 主导，$\sim\dfrac{x}{e^x}$ | 收敛（指数压制） |
| $\dfrac{1-\cos x}{x^p}$ | $0$ | $\sim\dfrac{x^2/2}{x^p}=\dfrac{1}{2x^{p-2}}$ | 收敛 $\iff p-2<1$，即 $p<3$ |
| $\dfrac1{x\ln x}$ | $+\infty$ | 标准形 $\dfrac{1}{x(\ln x)^p}$ 取 $p=1$ | 发散 |

#### 3.3.2 多个异常点：先拆再算

> **【定位】** 牛顿-莱布尼茨公式只在"被积函数在闭区间上连续"时成立。<span class="hl-red">区间里藏着任何一个异常点而直接套牛莱，是反常积分最经典的错源</span>。固定动作：<span class="hl-green">先找出所有异常点（$\pm\infty$ 与瑕点），在内部任取一个正常点拆分；原积分收敛 $\iff$ 拆出的每一段都收敛，任何一段发散则整体发散</span>。

**三种典型结构**：

| 结构 | 例 | 拆法 |
|---|---|---|
| 上下限都是瑕点 | $\displaystyle\int_0^1\frac{dx}{\sqrt{x(1-x)}}$ | 在内部取正常点（一般取中点或对称点）拆两段 |
| 无穷限 + 瑕点 | $\displaystyle\int_0^{+\infty}\frac{dx}{x^p}$ | 拆 $\displaystyle\int_0^1+\int_1^{+\infty}$ |
| 内部藏瑕点 | $\displaystyle\int_{-1}^1\frac{dx}{x^2}$ | 在瑕点 $x=0$ 处拆 |

**例 1（上下限都是瑕点）**：讨论 $\displaystyle\int_0^1\frac{dx}{\sqrt{x(1-x)}}$ 的敛散性。

$x=0$、$x=1$ 都是瑕点，取 $\frac12$ 拆分。$x\to0^+$ 时 $\dfrac{1}{\sqrt{x(1-x)}}\sim\dfrac1{\sqrt x}$，$p=\frac12<1$ ⇒ $\displaystyle\int_0^{1/2}$ 收敛；$x\to1^-$ 时令 $u=1-x$，同得 $\sim\dfrac1{\sqrt u}$ ⇒ $\displaystyle\int_{1/2}^1$ 收敛。两段都收敛 ⇒ 原积分收敛（其值恰为 $\pi$）。

**例 2（无穷限 + 瑕点）**：<span class="hl-green">$\displaystyle\int_0^{+\infty}\frac{dx}{x^p}$ 对任何 $p$ 都发散</span>。

拆 $\displaystyle\int_0^1+\int_1^{+\infty}$：$p\ge1$ 时瑕点段（$0$ 附近）发散；$p\le1$ 时无穷限段发散。两段收敛的 $p$ 范围分别是 $p<1$ 与 $p>1$，<span class="hl-red">交集为空</span>——这就是"含参讨论敛散性"选择题的标准出处：答案必须让**每个异常点各自的 $p$ 条件同时成立**，取交集。

同一因子在两个端点的近似可能不同，不能把一个等价式沿整个区间用到底。例如

$$\int_0^{+\infty}\frac{\arctan x}{x^p(x+1)}\,dx.$$

$x\to0^+$ 时 $\arctan x\sim x$、$x+1\sim1$，被积函数 $\sim x^{1-p}$，瑕积分收敛要求 $1-p>-1$，即 $p<2$；$x\to+\infty$ 时 $\arctan x\to\frac\pi2$、$x+1\sim x$，被积函数 $\sim\frac\pi2x^{-p-1}$，无穷限积分收敛要求 $p+1>1$，即 $p>0$。两段条件取交集得 $0<p<2$；$p=0$ 或 $p=2$ 都对应端点处的 $1/x$ 型发散。

**例 3（内部瑕点，牛莱反例）**：$\displaystyle\int_{-1}^1\frac{dx}{x^2}$。

<span class="hl-red">错解</span>：$\left[-\dfrac1x\right]_{-1}^{1}=-1-1=-2$。错在 $x=0$ 是瑕点，被积函数在 $[-1,1]$ 上不连续，牛莱不适用。正确做法：在 $0$ 处拆分，$\displaystyle\int_0^1\frac{dx}{x^2}$ 中 $p=2\ge1$ 发散 ⇒ 原积分发散。<span class="hl-orange">自检</span>：被积函数恒正，结果必为正，$-2$ 本身就荒谬（附录 3 符号检查）。

**例 4（含参联合讨论）**：$\displaystyle\int_0^{+\infty}x^ke^{-x}dx$（$\Gamma$ 函数原型）何时收敛？

- 异常点一（$+\infty$）：$e^{-x}$ 指数压制任何幂 ⇒ 对一切 $k$ 该段收敛；
- 异常点二（$x=0$，仅 $k<0$ 时是瑕点）：$x^ke^{-x}\sim x^k$，瑕点收敛 $\iff k>-1$；
- 两条件取交集：<span class="hl-green">收敛 $\iff k>-1$</span>。

> **【易错】** ① 拆分点选在哪不影响敛散性（只影响各段的值），选最好算的正常点即可；② 每段都要单独判敛散，<span class="hl-red">不能只算其中一段就下结论</span>；③ 几何应用题（§3.4.7）列出的积分，被积函数在端点处 $\to\infty$ 时同样是瑕点，"找异常点"这一步在几何题里也不能省。

### 3.4 定积分应用

> **【定位】** 所有模型共用一条流水线：<span class="hl-green">分割 → 近似 → 求和 → 取极限</span>（微元法）。做题先回答三个问题：**沿哪个变量积分、微元是什么形状、微元的量怎么表示**。公式只是这条流水线的结论。

**微元法四步**

1. **分割**：把所求量对应的区域/物体切成 $n$ 个小块，第 $i$ 块记作 $\Delta_i$；
2. **近似**：在 $\Delta_i$ 上取一点，把小块近似成规则图形（窄条、薄片、细棒、薄层），写出 $\Delta Q_i\approx q(\xi_i)\Delta x_i$；
3. **求和**：$Q\approx\sum_{i=1}^n q(\xi_i)\Delta x_i$；
4. **取极限**：令 $\lambda=\max\Delta x_i\to0$，得 $Q=\int_a^b q(x)dx$。

<span class="hl-green">选型三问</span>：

- **沿谁积分？** 图形竖着切对 $x$ 积分，横着切对 $y$ 积分；旋转体绕 $x$ 轴通常对 $x$，绕 $y$ 轴可用柱壳对 $x$ 或圆盘对 $y$。
- **微元是什么？** 面积题是窄条，体积题是薄片/薄壳，弧长题是小弧段，物理题是薄层/微元质量。
- **微元的量怎么表示？** 面积 $=$ 长 $\times$ 宽，体积 $=$ 底面积 $\times$ 高，功 $=$ 力 $\times$ 位移，压力 $=$ 压强 $\times$ 面积。

#### 3.4.1 信号速查：看到什么 → 用什么模型

| 题面信号 | 模型 | 第一动作 | 核心公式 |
|---|---|---|---|
| 两曲线围成区域，求面积 | 直角坐标面积 | 求交点、画图定上下边界 | $S=\int_a^b\lvert f-g\rvert dx$ |
| 极坐标曲线围成区域 | 极坐标面积 | 定 $\theta$ 范围，看对称性 | $S=\frac12\int_\alpha^\beta r^2d\theta$ |
| 区域绕 $x$ 轴 | 圆盘 / 垫圈 | 定内外半径 | $V=\pi\int_a^b(f^2-g^2)dx$ |
| 区域绕 $y$ 轴 | 柱壳 / 圆盘 | $y=f(x)$ 用柱壳，$x=g(y)$ 用圆盘 | $V=2\pi\int_a^b xf\,dx$ 或 $\pi\int_c^d x^2dy$ |
| 绕 $y=c$ 或 $x=c$ | 平移半径 | 半径改成到轴的距离 | $\pi\int(f-c)^2dx$ 或 $2\pi\int\lvert x-c\rvert h\,dx$ |
| 已知平行截面面积 | 截面积分 | 写 $A(x)$ | $V=\int_a^b A(x)dx$ |
| 求曲线长度 | 弧长 | 看曲线给的是直角/参数/极坐标 | $\int ds$ |
| 曲线绕轴转，求曲面面积 | 旋转曲面 | 半径 $\times$ 弧长微元 | $S=2\pi\int r\,ds$ |
| 给线密度/面密度 | 质心 | 静矩 $/$ 质量 | $\bar x=\frac{1}{m}\int x\,dm$ |
| 抽水、变力推物体 | 做功 | 取薄层/微元，定提升距离 | $W=\int F\,dx$ |
| 平板铅直挡水 | 水压力 | 深度 $h$ 处取水平窄条 | $dF=\rho gh\cdot L(h)dh$ |
| 细棒吸引质点 | 引力 | 微元当质点，先分解再积分 | $dF=\frac{Gm\,dm}{r^2}$ |
| 积分上限为 $+\infty$ 或有瑕点 | 反常积分 | 先判收敛，再分段算 | $\lim_{b\to\infty}\int_a^b$ |
| 结果含参数，问最值 | 积分后求最值 | 先算出 $V(a)$，再求导 | $V'(a)=0$ |

#### 3.4.2 平面图形的面积

**直角坐标**：若 $f(x)\ge g(x)$，

$$S=\int_a^b[f(x)-g(x)]dx$$

<span class="hl-red">不满足 $f\ge g$ 时必须加绝对值</span>：$S=\int_a^b\lvert f-g\rvert dx$，并在交点处分段。下面这个 $e^{-x}\sin x$ 就是典型：曲线在 $x$ 轴上下交替，必须按零点分段。

**极坐标**：

$$S=\frac12\int_\alpha^\beta r^2(\theta)d\theta$$

先由曲线方程或交点定 $\theta$ 范围；图形关于极轴对称时可算一半再乘 $2$。

**参数方程**：$x=x(t),y=y(t)$，则

$$S=\int_a^b y\,dx=\int_{t_1}^{t_2}y(t)x'(t)dt$$

若 $x'(t)$ 变号，同样要分段并取绝对值。

<span class="hl-orange">边界含未知切点时</span>：先设切点 $(a,f(a))$，写出切线 $y-f(a)=f'(a)(x-a)$，用"过定点/斜率/截距"条件解出 $a$，再定积分限。

> **【例 · 面积要加绝对值（分段）】** 求曲线 $y=e^{-x}\sin x$ 在 $[0,2\pi]$ 上与 $x$ 轴围成的面积。
>
> 曲线在 $[0,\pi]$ 上为正、在 $[\pi,2\pi]$ 上为负，按零点分段并加绝对值：
>
> $$\int_0^\pi e^{-x}\sin x\,dx=\frac{1+e^{-\pi}}{2},\qquad \int_\pi^{2\pi}e^{-x}\lvert\sin x\rvert dx=e^{-\pi}\cdot\frac{1+e^{-\pi}}{2}$$
>
> 故
>
> $$S=\frac{1+e^{-\pi}}{2}\left(1+e^{-\pi}\right)=\frac{(1+e^{-\pi})^2}{2}$$
>
> **推广**：区间改为 $[0,n\pi]$（$n$ 为正整数），记面积为 $S_n$。逐段写绝对值在 $n$ 大时繁琐，注意 $\sin x$ 在 $[k\pi,(k+1)\pi]$ 上不变号，符号恰为 $(-1)^k$（$k$ 偶为正、$k$ 奇为负），而 $e^{-x}>0$，故第 $k$ 段面积可统一写成
>
> $$(-1)^k\int_{k\pi}^{(k+1)\pi}e^{-x}\sin x\,dx$$
>
> 这里的 $(-1)^k$ 就是绝对值的作用：该段积分为负时，乘 $(-1)^k=-1$ 翻为正。用 $\displaystyle\int e^{-x}\sin x\,dx=-\frac12e^{-x}(\sin x+\cos x)$ 及 $\cos k\pi=(-1)^k$，每段面积为
>
> $$(-1)^k\cdot\left(-\frac12\right)\left[e^{-(k+1)\pi}(-1)^{k+1}-e^{-k\pi}(-1)^k\right]=\frac12\left(e^{-k\pi}+e^{-(k+1)\pi}\right)$$
>
> 对 $k=0,1,\dots,n-1$ 求和，拆成两个等比数列（公比 $e^{-\pi}$）：
>
> $$S_n=\frac12\sum_{k=0}^{n-1}\left(e^{-k\pi}+e^{-(k+1)\pi}\right)=\frac12\left[\sum_{k=0}^{n-1}e^{-k\pi}+\sum_{k=1}^{n}e^{-k\pi}\right]=\frac12\cdot\frac{(1+e^{-\pi})(1-e^{-n\pi})}{1-e^{-\pi}}$$
>
> 令 $n\to\infty$，$e^{-n\pi}\to0$，得
>
> $$\lim_{n\to\infty}S_n=\frac12\cdot\frac{1+e^{-\pi}}{1-e^{-\pi}}=\frac12+\frac{1}{e^{\pi}-1}$$

<span class="hl-orange">关键是先加绝对值再分段</span>；直接积 $e^{-x}\sin x$ 得到的是代数和，正负会抵消。段数少时逐段写出即可，段数随参数增长时改用 $(-1)^k$ 的统一写法（见上例推广）。

#### 3.4.3 旋转体体积

**绕坐标轴与任意直线的统一表**：

| 旋转轴 | 区域给法 | 方法 | 公式 |
|---|---|---|---|
| $x$ 轴 | $y=f(x)\ge g(x)\ge0$ | 圆盘 / 垫圈 | $V=\pi\int_a^b[f^2(x)-g^2(x)]dx$ |
| $y$ 轴 | $y=f(x)$，$x\ge0$ | 柱壳 | $V=2\pi\int_a^b x f(x)dx$ |
| $y$ 轴 | $x=g(y)$ | 圆盘 | $V=\pi\int_c^d g^2(y)dy$ |
| $y=c$ | $y=f(x)$，$f\ge c$ | 垫圈（半径 $f-c$） | $V=\pi\int_a^b(f-c)^2dx$ |
| $x=c$ | $y=f(x)$，$x\ge c$ | 柱壳（半径 $x-c$） | $V=2\pi\int_a^b(x-c)f(x)dx$ |

<span class="hl-green">选法口诀</span>：<span class="hl-green">绕 $x$ 轴竖切用圆盘，绕 $y$ 轴竖切用柱壳；轴一平移，半径就改成"到轴的距离"</span>。区域与轴相交时，先拆成轴两侧分别算；区域有内边界（空心）时，绕 $y=c$ 的公式把 $(f-c)^2$ 换成 $(f-c)^2-(g-c)^2$，绕 $x=c$ 且 $x<c$ 时半径写 $c-x$。

> **【例 · 绕 $y=-1$ 旋转】** 区域由 $y=x^2$ 与 $y=1$ 围成，绕 $y=-1$ 旋转，求体积。
>
> 到轴的距离：上边界 $1-(-1)=2$，下边界 $x^2-(-1)=x^2+1$。故
>
> $$V=\pi\int_{-1}^1\left[2^2-(x^2+1)^2\right]dx=\pi\int_{-1}^1(3-2x^2-x^4)dx=\frac{64\pi}{15}$$

> **【例 · 圆锥 + 反常积分拼接】** 曲线 $y=\frac{1}{1+x^2}$ 的拐点为 $M\left(\frac1{\sqrt3},\frac34\right)$，无界区域由曲线、线段 $OM$、$x$ 轴围成，绕 $x$ 轴旋转，求体积。
>
> 边界在 $x=\frac1{\sqrt3}$ 处换：左边下边界是 $OM$，右边下边界是 $x$ 轴。$OM$ 的斜率 $m=\frac{3\sqrt3}{4}$，故
>
> $$V=\pi\int_0^{1/\sqrt3}\left[\frac{1}{(1+x^2)^2}-m^2x^2\right]dx+\pi\int_{1/\sqrt3}^{+\infty}\frac{dx}{(1+x^2)^2}$$
>
> 用 $\int\frac{dx}{(1+x^2)^2}=\frac12\left(\frac{x}{1+x^2}+\arctan x\right)$，得
>
> $$V=\pi\left(\frac{\pi}{4}-\frac{\sqrt3}{16}\right)$$
>
> <span class="hl-orange">要点</span>：规则体（圆锥）与积分体分开算，反常积分先确认收敛（$x\to\infty$ 时被积函数 $\sim x^{-4}$）。

> **【例 · 积分后再求最值】** 曲线 $y=\sqrt{x}e^{-x}$ 与 $x$ 轴、直线 $x=t$ 围成区域绕 $x$ 轴旋转，体积 $V(t)=\pi\int_0^t xe^{-2x}dx$，求 $V(t)$ 的上确界。
>
> $$V'(t)=\pi t e^{-2t}>0\quad(t>0)$$
>
> 故 $V(t)$ 在 $(0,+\infty)$ 上单调增，没有最大值，上确界在 $t\to+\infty$ 处取到：
>
> $$\sup V(t)=\lim_{t\to\infty}V(t)=\pi\int_0^\infty xe^{-2x}dx=\frac{\pi}{4}$$

<span class="hl-orange">这里同时考了"积分上限函数求导"和"反常积分"</span>；先算 $V(t)$ 再求导，不要对 $t$ 直接套圆盘公式。

> **【例 · 同一区域绕两轴】** 区域由 $y=A\sin x$（$0\le x\le\frac{\pi}{2}$，$A>0$）与 $x$ 轴围成，绕 $x$ 轴、$y$ 轴所得体积分别为 $V_1,V_2$，若 $V_1=V_2$，求 $A$。
>
> 绕 $x$ 轴用圆盘，绕 $y$ 轴用柱壳：
>
> $$V_1=\pi A^2\int_0^{\pi/2}\sin^2x\,dx=\frac{\pi^2A^2}{4}$$
>
> $$V_2=2\pi A\int_0^{\pi/2}x\sin x\,dx=2\pi A$$
>
> 由 $V_1=V_2$ 且 $A>0$，得 $A=\frac{8}{\pi}$。
>
> <span class="hl-orange">同一区域绕两轴，通常一个用圆盘、一个用柱壳；先分别列式再令相等</span>。

#### 3.4.4 弧长与旋转曲面面积

**弧长微元 $ds$（三种给法）**：

$$y=f(x):\quad ds=\sqrt{1+y'^2}\,dx$$

$$x=x(t),y=y(t):\quad ds=\sqrt{x'^2(t)+y'^2(t)}\,dt$$

$$r=r(\theta):\quad ds=\sqrt{r^2+r'^2}\,d\theta$$

**弧长**：$L=\int ds$。

**旋转曲面面积**：曲线绕轴旋转，半径 $r$ 是曲线到轴的距离，

$$S=2\pi\int r\,ds$$

绕 $x$ 轴时 $r=\lvert y\rvert$，绕 $y$ 轴时 $r=\lvert x\rvert$。<span class="hl-red">半径漏绝对值或把 $ds$ 写成 $dx$ 是高频错误</span>。

> **【例 · 变限积分曲线弧长】** $y=\int_0^x\tan t\,dt$，$0\le x\le\frac{\pi}{4}$，求弧长。
>
> $y'=\tan x$，$\sqrt{1+y'^2}=\sqrt{1+\tan^2x}=\sec x$，故
>
> $$L=\int_0^{\pi/4}\sec x\,dx=\ln(\sqrt2+1)$$

> **【例 · 根号自动化简】** $y=\int_{-\sqrt3}^x\sqrt{3-t^2}\,dt$，求弧长。
>
> $y'=\sqrt{3-x^2}$，$\sqrt{1+y'^2}=\sqrt{4-x^2}$，积分限为 $[-\sqrt3,\sqrt3]$：
>
> $$L=\int_{-\sqrt3}^{\sqrt3}\sqrt{4-x^2}\,dx=\sqrt3+\frac{4\pi}{3}$$

> <span class="hl-green">完全平方承诺</span>：凡真题考弧长，$\sqrt{1+y'^2}$ **必然配方成完全平方**（$1+\tan^2=\sec^2$、$1+(3-x^2)=4-x^2$、$1+\frac14(\sqrt x-\frac1{\sqrt x})^2=\frac{(x+1)^2}{4x}$），否则题目在考场上就无法完成。所以 $y'$ 长得丑不是回查理由，**开不出方才是**——开方失败说明 $y'$ 算错了，回查求导那几步（附录 5"消化机关"）。

> **【例 · 参数方程旋转面】** 圆 $x=\cos t,y=\sin t$（$0\le t\le\pi$）绕 $x$ 轴旋转，求曲面面积。
>
> $ds=\sqrt{\sin^2t+\cos^2t}\,dt=dt$，$r=y=\sin t$，故
>
> $$S=2\pi\int_0^\pi\sin t\,dt=4\pi$$

#### 3.4.5 质心与形心

**平面图形**（均匀密度，$S$ 为面积）：

$$\bar{x}=\frac{1}{S}\int_a^b x[f(x)-g(x)]dx,\qquad \bar{y}=\frac{1}{S}\int_a^b\frac12[f^2(x)-g^2(x)]dx$$

**平面曲线**（弧长 $L$）：

$$\bar{x}=\frac{1}{L}\int x\,ds,\qquad \bar{y}=\frac{1}{L}\int y\,ds$$

**旋转体**（绕 $x$ 轴，$V$ 为体积）：

$$\bar{x}=\frac{1}{V}\int_a^b\pi x f^2(x)dx,\qquad \bar{y}=0$$

**细棒**（线密度 $\rho(x)$）：

$$m=\int_a^b\rho(x)dx,\qquad \bar{x}=\frac{1}{m}\int_a^b x\rho(x)dx$$

> **【理解】** 质心 $=$ 静力矩 $/$ 质量。均匀密度时把 $\rho$ 提出去，用 $S$、$L$、$V$ 代替质量；<span class="hl-red">变密度细棒不能套平面图形公式</span>。形心就是均匀密度时的质心。

> **【例 · 平面图形形心】** 区域由 $y=x$ 与 $y=x^2$ 围成，求形心。
>
> $$S=\int_0^1(x-x^2)dx=\frac16$$
>
> $$\bar{x}=6\int_0^1x(x-x^2)dx=6\cdot\frac1{12}=\frac12$$
>
> $$\bar{y}=6\int_0^1\frac12(x^2-x^4)dx=3\cdot\frac2{15}=\frac25$$

> **【例 · 细棒质心】** 细棒位于 $x$ 轴 $[0,1]$，线密度 $\rho(x)=-x^2+2x+1$，求 $\bar{x}$。
>
> $$m=\int_0^1\rho(x)dx=\frac53,\qquad \int_0^1x\rho(x)dx=\frac{11}{12}$$
>
> $$\bar{x}=\frac{11/12}{5/3}=\frac{11}{20}$$

#### 3.4.6 物理应用

**（1）做功**

- 变力沿直线：$W=\int_a^bF(x)dx$；
- 抽水：在高度 $y$ 处取厚度 $dy$ 的水平薄层，体积 $A(y)dy$，重量 $\rho gA(y)dy$，提升距离 $H-y$，

$$W=\rho g\int A(y)(H-y)dy$$

> **【例 · 半球形容器抽水】** 半径 $R$ 的半球形容器装满水，把水全部抽到容器口，求功。
>
> 以容器底为原点、向上为 $y$ 轴，容器口在 $y=R$，球心在 $(0,R)$。高度 $y$ 处截面半径满足 $x^2=R^2-(y-R)^2=2Ry-y^2$，故 $A(y)=\pi(2Ry-y^2)$，提升距离 $R-y$：
>
> $$W=\rho g\pi\int_0^R(2Ry-y^2)(R-y)dy=\rho g\pi\int_0^R(2R^2y-3Ry^2+y^3)dy=\frac{\rho g\pi R^4}{4}$$

<span class="hl-orange">容器由两段圆弧拼成时</span>：截面半径 $x(y)$ 要按两段圆弧分别写出，提升距离仍是"容器口高度 $-y$"，在拼接点处把积分拆成两段即可。

> **【例 · 变力做功】** 单位质点 $P$ 从 $(0,0)$ 沿 $x$ 轴移到 $(1,0)$，质点 $Q$ 固定在 $(0,1)$，质量 $m$，求克服引力做的功。
>
> 距离 $r=\sqrt{x^2+1}$，引力沿 $x$ 轴的分力为 $\frac{Gmx}{(x^2+1)^{3/2}}$，故
>
> $$W=\int_0^1\frac{Gmx}{(x^2+1)^{3/2}}dx=Gm\left(1-\frac1{\sqrt2}\right)$$

**（2）水压力**

深度 $h$ 处取水平窄条，面积 $L(h)dh$，压强 $\rho gh$，

$$dF=\rho gh\cdot L(h)dh$$

这是静水压力；水深 $h$ 决定压强、压强决定小孔流速 $\sqrt{2gh}$ 的动态流出问题，列方程见 §6.1.1。

> **【例 · 三角形平板】** 等腰直角三角形平板铅直沉入水中，斜边与水面齐平，斜边长 $2a$，求一侧所受水压力。
>
> 顶点在斜边下方 $a$ 处。深度 $h$ 处窄条长度 $L(h)=2(a-h)$，故
>
> $$F=\rho g\int_0^a2h(a-h)dh=\rho g\left[ah^2-\frac{2h^3}{3}\right]_0^a=\frac{\rho g a^3}{3}$$

**（3）引力**

微元质量 $dm=\rho ds$ 当质点，$dF=\frac{Gm\,dm}{r^2}$，再沿坐标轴分解，<span class="hl-green">对称方向先抵消，只积剩下的分量</span>。

> **【例 · 细棒对质点】** 线密度为 $1$ 的细棒位于 $x$ 轴 $[-1,1]$，质量 $m$ 的质点位于 $(0,1)$，求细棒对质点的引力。
>
> 在 $x$ 处取 $dm=dx$，$r=\sqrt{x^2+1}$；水平分量左右对称抵消，只剩竖直分量，方向余弦 $\frac{1}{r}$：
>
> $$F=\int_{-1}^1\frac{Gm}{(1+x^2)^{3/2}}dx=2Gm\int_0^1\frac{dx}{(1+x^2)^{3/2}}=\sqrt2\,Gm$$
>
> 其中 $\int_0^1\frac{dx}{(1+x^2)^{3/2}}=\frac{x}{\sqrt{1+x^2}}\Big|_0^1=\frac1{\sqrt2}$。

> **【对照】引力积分里什么时候分子有 $x$**：$x$ 不是为了凑微分乘上去的，而是所求方向的方向余弦。质点 $P=(x,0)$、固定点 $Q=(0,1)$、$r=\sqrt{x^2+1}$ 时，连线方向的单位向量是 $\frac{(-x,1)}r$（方向随引力指向调整，分量绝对值不变）。
>
> - 质点沿 $x$ 轴移动、求做功时，位移只有水平分量，竖直分力不做功，所以只取
>
> $$dW_{\text{克服}}=\frac{Gm}{r^2}\cdot\frac{x}{r}\,dx=\frac{Gmx}{(x^2+1)^{3/2}}dx.$$
>
> - 对称细棒吸引 $(0,1)$ 处质点、求总引力时，左右两段的水平分量 $\frac{x}{r}$ 符号相反、积分抵消；竖直分量的投影是 $\frac1r$，所以剩下
>
> $$dF_y=\frac{Gm\,dm}{r^2}\cdot\frac1r=\frac{Gm\,dm}{(x^2+1)^{3/2}}.$$
>
> 因此，沿水平位移做功取水平投影，分子是水平距离 $x$；对称棒的总引力取未抵消的竖直投影，分子是竖直距离 $1$。若棒不对称或题目明确求水平分力，就不能用对称性把含 $x$ 的分量删掉。

**（4）容器油量（截面面积积分）**

柱体体积 $=$ 截面面积 $\times$ 柱长，核心是用定积分求不规则截面面积。

> **【例 · 椭圆柱贮油罐】** 椭圆柱贮油罐平放，椭圆截面长轴 $2a$、短轴 $2b$，油面高度 $\frac{3b}{2}$，求油的质量（罐长 $l$，油密度 $\rho$）。
>
> 以椭圆中心为原点，油面从 $y=-b$ 到 $y=\frac b2$。截面油面积
>
> $$S=\int_{-b}^{b/2}2a\sqrt{1-\frac{y^2}{b^2}}\,dy$$
>
> 令 $y=b\sin t$，$t\in[-\frac\pi2,\frac\pi6]$：
>
> $$S=2ab\int_{-\pi/2}^{\pi/6}\cos^2t\,dt=ab\left(\frac{2\pi}{3}+\frac{\sqrt3}{4}\right)$$
>
> 故 $m=\rho lS=\rho lab\left(\frac{2\pi}{3}+\frac{\sqrt3}{4}\right)$。

**（5）牛顿冷却定律**

$$\frac{dT}{dt}=-k(T-T_{\text{环境}})$$

可分离变量，解为 $T=T_{\text{环境}}+Ce^{-kt}$；用两个时刻的温度定 $C,k$，再预测。方程解法见 §6.2。<span class="hl-orange">这类题落点在微分方程，不在积分微元</span>。

#### 3.4.7 反常积分与含参几何量

**固定流程**：

1. **找异常点**：积分上限 $+\infty$，或被积函数在端点无界（瑕点）；多个异常点时先拆分（§3.3.2）；
2. **先判收敛**：定阶 → 比较 → 对 $p$ 积分下结论（§3.3.1）；
3. **分段计算**：瑕点处拆成 $\lim_{\varepsilon\to0^+}\int_{a+\varepsilon}^b$；
4. **含参再求最值**：先算出 $V(a)$，再对 $a$ 求导、令 $V'(a)=0$。

> **【例 · 无界区域面积与体积】** 曲线 $y=\frac{1}{x\sqrt{1+x^2}}$（$x\ge1$）与 $x$ 轴围成无界区域，求面积 $S$ 及绕 $x$ 轴旋转的体积 $V$。
>
> 先列式。区域 $D$ 可表示为
>
> $$D=\left\{(x,y)\ \middle|\ 1\le x<+\infty,\ 0\le y\le f(x)\right\},\qquad f(x)=\frac{1}{x\sqrt{1+x^2}}$$
>
> 其中 $x$ 的取值范围由条件 $x\ge1$ 确定，$y$ 的取值范围由下边界 $y=0$ 与上边界 $y=f(x)$ 确定。取 $x$ 为积分变量，变化区间为 $[1,+\infty)$，任一子区间 $[x,x+dx]$ 上对应的小块面积近似为 $f(x)\,dx$，故
>
> $$S=\int_1^{+\infty}f(x)\,dx=\int_1^{+\infty}\frac{dx}{x\sqrt{1+x^2}}$$
>
> 区域 $D$ 的下边界为 $x$ 轴，即旋转轴，截面为半径 $f(x)$ 的圆，面积为 $\pi f^2(x)$，故
>
> $$V=\pi\int_1^{+\infty}f^2(x)\,dx=\pi\int_1^{+\infty}\frac{dx}{x^2(1+x^2)}$$
>
> 题设只给出 $x\ge1$，$x$ 的变化区间上限即为 $+\infty$，这是无界区域的正常表述。上限为 $+\infty$ 的积分按定义
>
> $$\int_1^{+\infty}g(x)\,dx=\lim_{b\to+\infty}\int_1^b g(x)\,dx$$
>
> 极限存在时称反常积分收敛，所求面积、体积有确定数值；极限不存在时称发散。因此列式之后须先判别收敛性。
>
> 先判收敛：$x\to\infty$ 时 $y\sim x^{-2}$，面积收敛；$y^2\sim x^{-4}$，体积也收敛。
>
> 令 $x=\tan t$，$t\in[\frac\pi4,\frac\pi2)$：
>
> $$S=\int_1^\infty\frac{dx}{x\sqrt{1+x^2}}=\int_{\pi/4}^{\pi/2}\csc t\,dt=\ln(\sqrt2+1)$$
>
> $$V=\pi\int_1^\infty\frac{dx}{x^2(1+x^2)}=\pi\int_1^\infty\left(\frac1{x^2}-\frac1{1+x^2}\right)dx=\pi\left(1-\frac\pi4\right)$$

> **【例 · 含参体积求最小值】** 无界区域由 $y=\sqrt{x}\,a^{-x/(2a)}$、$x$ 轴及 $y$ 轴围成，绕 $x$ 轴旋转，体积记为 $V(a)$，求 $V(a)$ 的最小值（$a>1$）。
>
> 先算
>
> $$V(a)=\pi\int_0^\infty x a^{-x/a}dx=\pi\int_0^\infty xe^{-x\ln a/a}dx=\frac{\pi a^2}{(\ln a)^2}$$
>
> 令 $g(a)=\frac{a}{\ln a}$，则 $g'(a)=\frac{\ln a-1}{(\ln a)^2}$，驻点 $a=e$。故
>
> $$V_{\min}=V(e)=\pi e^2$$
>
> <span class="hl-orange">这类题的标准动作是"先积分（含参），再求最值"</span>，不要先代特殊值。

#### 3.4.8 低频模型（了解）

**函数平均值**：

$$\bar f=\frac{1}{b-a}\int_a^b f(x)dx$$

几何意义：与曲线围成等面积的矩形的高。

**平面薄板质心**：均匀密度时与平面图形质心公式相同；变面密度 $\sigma(x,y)$ 时

$$m=\iint_D\sigma(x,y)\,d\sigma,\qquad \bar x=\frac{1}{m}\iint_D x\sigma\,d\sigma,\qquad \bar y=\frac{1}{m}\iint_D y\sigma\,d\sigma$$

（二重积分计算见第五章。）

**转动惯量**：微元法 $I=\int r^2dm$，$r$ 是微元到转轴的距离。近年未单独考；若你的考纲列出，记住"$r^2dm$"这个微元即可，不必背具体图形的结果。

**常用曲线的计算结果**（数二大纲要求弧长、旋转体体积及侧面积；相关真题：1995 数二摆线弧长、1996 数一心形线全长、2016 数二星形线体积与表面积、2018 数二摆线）：

| 曲线 | 面积 | 弧长 | 旋转体体积 | 旋转曲面面积 |
|---|---|---|---|---|
| 心形线 $r=a(1+\cos\theta)$ | $\dfrac32\pi a^2$ | $8a$ | 绕极轴：$\dfrac83\pi a^3$ | 绕极轴：$\dfrac{64}{5}\pi a^2$ |
| 摆线一拱 $x=a(t-\sin t),\ y=a(1-\cos t)$，$0\le t\le2\pi$ | $3\pi a^2$ | $8a$ | 绕 $x$ 轴：$5\pi^2a^3$；绕 $y$ 轴：$6\pi^3a^3$ | 绕 $x$ 轴：$\dfrac{64}{3}\pi a^2$ |
| 星形线 $x=a\cos^3t,\ y=a\sin^3t$ | $\dfrac38\pi a^2$ | $6a$ | 绕 $x$ 轴：$\dfrac{32}{105}\pi a^3$ | 绕 $x$ 轴：$\dfrac{12}{5}\pi a^2$ |
| 双纽线 $r^2=a^2\cos2\theta$（两叶） | $a^2$ | | | |

所用公式即 §3.4.2、§3.4.4：面积 $S=\frac12\int r^2d\theta$ 或 $S=\int y\,dx$；弧长 $L=\int ds$；体积 $V=\pi\int y^2dx$ 或柱壳 $2\pi\int xy\,dx$；曲面面积 $S=2\pi\int y\,ds$。极坐标曲线绕极轴旋转时，体积仍用圆盘法，以 $x=r\cos\theta$、$y=r\sin\theta$ 代入 $V=\pi\int y^2dx$，$dx=(r'\cos\theta-r\sin\theta)d\theta$。

计算中有两处常用处理：

1. 半角公式去根号。摆线 $\sqrt{x'^2+y'^2}=\sqrt{2(1-\cos t)}=2\sin\dfrac t2$（$0\le t\le2\pi$）；心形线 $\sqrt{r^2+r'^2}=a\sqrt{(1+\cos\theta)^2+\sin^2\theta}=2a\cos\dfrac\theta2$（$0\le\theta\le\pi$）。开方结果带绝对值时，按积分区间确定符号。
2. 正余弦幂的积分用华里士公式（§3.2）。例如星形线体积中出现 $\int_0^{\pi/2}\sin^7t\cos^2t\,dt$，把 $\cos^2t$ 写成 $1-\sin^2t$，令 $u=\sin t$ 后逐项积分。

以心形线弧长为例：

$$L=2\int_0^\pi\sqrt{r^2+r'^2}\,d\theta=2\int_0^\pi2a\cos\frac\theta2\,d\theta=8a\Big[\sin\frac\theta2\Big]_0^\pi=8a$$

其余结果同法可得。表中数值用于检验，考场上曲线方程由题面给出，列式须按公式写出。

### 3.5 本章易错点

1. 变限积分求导要求被积函数只含 $t$；含 $x$ 时先拆项、换元或按绝对值分区间化归。题设只给 $f$ 连续时，不能用含参积分求导公式；化归后出现 $\frac1x$，$x=0$ 处用导数定义（§3.2）；
2. 可积不等于有原函数；变上限积分只有在 $f$ 连续时才是原函数，$f$ 有第一类间断点时它只是积分；
3. 定积分换元必须同时换上下限，不必回代；
4. 反常积分要先找异常点（可能有多个：$\pm\infty$、端点或内部瑕点），拆分后每段单独判敛散，<span class="hl-red">不能直接用牛莱公式</span>（§3.3.1–3.3.2，$\int_{-1}^1\frac{dx}{x^2}=-2$ 是标准错例）；
5. 奇偶性结论<span class="hl-orange">只适用于对称区间</span>；
6. 分部积分选 $u$ 顺序：反、对、幂、三、指（排在前的作 $u$）；
7. $\int\frac1x dx=\ln\lvert x\rvert +C$，<span class="hl-red">绝对值不能漏</span>；
8. 拆分积分时，原积分前的常系数要乘进拆开后的两项；
9. 面积、旋转体：先画图定边界；$f,g$ 上下不确定就加绝对值；旋转轴不在坐标轴上时，半径一律写"到轴的距离"（§3.4.2–3.4.3）；
10. 旋转曲面 $S=2\pi\int r\,ds$：$r$ 带绝对值，$ds$ 不能漏根号（§3.4.4）；
11. 无界区域先判收敛再算；物理题先取微元：抽水看提升距离，压力看深度，引力先分解（§3.4.6–3.4.7）。

---

## 第四章 多元函数微分学

### 4.1 基本概念

**平面点集**：邻域 $$U(P_0,\delta)=\{P\mid \lvert PP_0\rvert <\delta\}$$；内点、边界点、开集、区域。

**二元函数**：$z=f(x,y),\ (x,y)\in D$。

**二重极限**：

$$\lim_{(x,y)\to(x_0,y_0)}f(x,y)=A\iff \forall\varepsilon>0,\ \exists\delta>0,\ 0<\sqrt{(x-x_0)^2+(y-y_0)^2}<\delta\Rightarrow |f(x,y)-A|<\varepsilon$$

> 注意：点 $(x,y)$ 以**任意方式**趋于 $(x_0,y_0)$ 极限都为 $A$，若沿两条不同路径极限不同，则二重极限不存在。

**连续**：$\lim_{(x,y)\to(x_0,y_0)}f(x,y)=f(x_0,y_0)$。

**多元连续函数性质**：有界闭区域上连续函数有最大值最小值定理、介值定理。

### 4.2 偏导数与全微分

**偏导数**：

$$f_x(x_0,y_0)=\lim_{\Delta x\to0}\frac{f(x_0+\Delta x,y_0)-f(x_0,y_0)}{\Delta x}$$

$$f_y(x_0,y_0)=\lim_{\Delta y\to0}\frac{f(x_0,y_0+\Delta y)-f(x_0,y_0)}{\Delta y}$$

**高阶偏导**：$f_{xx},f_{xy},f_{yx},f_{yy}$。若混合偏导连续，则 $f_{xy}=f_{yx}$。

**全微分**：

$$dz=f_x(x,y)dx+f_y(x,y)dy$$

**可微、可导、连续的关系**（数二高频考点）：

- 偏导数连续 $\Rightarrow$ 可微；
- 可微 $\Rightarrow$ 连续、可微 $\Rightarrow$ 偏导数存在；
- <span class="hl-red">偏导数存在 $\not\Rightarrow$ 可微、偏导数存在 $\not\Rightarrow$ 连续</span>；
- <span class="hl-red">连续 $\not\Rightarrow$ 偏导数存在</span>。

**可微判别**：计算

$$\lim_{(\Delta x,\Delta y)\to(0,0)}\frac{\Delta z-f_x\Delta x-f_y\Delta y}{\sqrt{\Delta x^2+\Delta y^2}}$$

极限为 $0$ 则可微，否则不可微。

> **【理解】** 偏导数只沿 $x,y$ 两轴取值。例：$f(x,y)=\frac{xy}{x^2+y^2}$ 在原点两偏导均为 $0$，但沿 $y=kx$ 趋于 $0$ 得 $\frac{k}{1+k^2}$，极限不存在，故不连续、不可微。

**含参变限积分的偏导**：$F(x,y)=\int_0^{x-y}(x-y-t)f(t)dt$ 中，令 $u=x-y$，则 $F=u\int_0^uf(t)dt-\int_0^utf(t)dt$，故

$$\frac{\partial F}{\partial x}=\int_0^{x-y}f(t)dt,\qquad \frac{\partial F}{\partial y}=-\int_0^{x-y}f(t)dt.$$

### 4.3 多元复合函数求导

**链式法则**：设 $u=u(x,y),\ v=v(x,y)$，$z=f(u,v)$：

$$\frac{\partial z}{\partial x}=\frac{\partial z}{\partial u}\frac{\partial u}{\partial x}+\frac{\partial z}{\partial v}\frac{\partial v}{\partial x},\qquad \frac{\partial z}{\partial y}=\frac{\partial z}{\partial u}\frac{\partial u}{\partial y}+\frac{\partial z}{\partial v}\frac{\partial v}{\partial y}$$

**方法**：画树状图（$z$ 为根，中间变量为枝，自变量为叶），"沿线相乘、分线相加"。

**记号**：对第一个中间变量求导记 $f_1'$，对第二个记 $f_2'$；二阶记 $f_{11}'',f_{12}'',f_{22}''$，且 $f_{12}''=f_{21}''$。

**一自变量抽象复合**（$y=f\bigl(u(x),v(x)\bigr)$，题干写"$f$ 具有二阶连续偏导数"）：

$$\frac{dy}{dx}=f_1'\,u'+f_2'\,v'$$

求二阶时把 $f_1',f_2'$ 再当复合函数：对 $x$ 求导用乘积法则，并对 $f_1',f_2'$ 再套一次链式法则（各乘 $u',v'$）。结果是 $f_1',f_{11}''$ 等在特定点的取值。先写通式再代入；特殊点上大量交叉项会消失（如 $x=0$ 时 $\sin0=0$）。

**全微分形式不变性**：$dz=f_u du+f_v dv$。

**二阶常系数组合：先展开，再看哪些项抵消**。以 $u=2x+y,\ v=3x-y$、$g(x,y)=f(u,v)$ 为例。一阶链式为

$$g_x=2f_u+3f_v,\qquad g_y=f_u-f_v.$$

$f_u,f_v$ 仍是 $u,v$ 的函数，二阶求导时再套一次链式法则，并用 $f_{uv}=f_{vu}$：

$$g_{xx}=4f_{uu}+12f_{uv}+9f_{vv},$$

$$g_{xy}=2f_{uu}+f_{uv}-3f_{vv},$$

$$g_{yy}=f_{uu}-2f_{uv}+f_{vv}.$$

因此

$$g_{xx}+g_{xy}-6g_{yy}=25f_{uv}.$$

若方程右边为 $1$，就得到 $f_{uv}=\frac1{25}$。

算子因式分解只是上述计算的简写：

$$\partial_x^2+\partial_x\partial_y-6\partial_y^2=(\partial_x-2\partial_y)(\partial_x+3\partial_y),$$

而 $\partial_x-2\partial_y=5\partial_v$、$\partial_x+3\partial_y=5\partial_u$。看不懂简写时，按上面的二阶展开逐项算，不要直接跳结论。

由混合偏导积回原函数时，每次积分丢掉的是另一个变量的函数：

1. 先对 $v$ 积分：

   $$f_u=\frac{v}{25}+C(u).$$

   用 $f_u(u,0)=ue^{-u}$ 定出 $C(u)=ue^{-u}$。

2. 再对 $u$ 积分：

   $$f=\frac{uv}{25}-(u+1)e^{-u}+H(v),$$

   其中 $\int ue^{-u}du=-(u+1)e^{-u}$，$H(v)$ 是对 $u$ 积分时留下的任意函数。

3. 用 $f(0,v)=\frac{v^2}{50}-1$ 得 $H(v)=\frac{v^2}{50}$。

所以

$$f(u,v)=\frac{uv}{25}-(u+1)e^{-u}+\frac{v^2}{50}.$$

边界条件给的是哪个变量上的函数，就用来定哪一步留下的任意函数，不能统一写成常数 $C$。

### 4.4 隐函数求导

**一个方程 $F(x,y)=0$**：

$$\frac{dy}{dx}=-\frac{F_x}{F_y}\quad (F_y\ne0)$$

**$F(x,y,z)=0$ 确定 $z=z(x,y)$**：

$$\frac{\partial z}{\partial x}=-\frac{F_x}{F_z},\qquad \frac{\partial z}{\partial y}=-\frac{F_y}{F_z}\quad (F_z\ne0)$$

### 4.5 多元函数极值与最值

**无条件极值（"1+1"）**：

- 必要条件：$z=f(x,y)$ 在 $(x_0,y_0)$ 可导且为极值点 $\Rightarrow f_x=0,\ f_y=0$；
- 充分条件：令 $A=f_{xx}(x_0,y_0),\ B=f_{xy},\ C=f_{yy}$：
  - $AC-B^2>0$：有极值，$A>0$ 极小、$A<0$ 极大；
  - $AC-B^2<0$：无极值；
  - $AC-B^2=0$：无法判定。

**条件极值（拉格朗日乘数法）**：求 $f(x,y)$ 在 $\varphi(x,y)=0$ 下的极值，构造

$$L(x,y,\lambda)=f(x,y)+\lambda\varphi(x,y)$$

解方程组 $L_x=0,\ L_y=0,\ L_\lambda=0$。

**有界闭区域上最值**：先求区域内无条件极值，再求边界上条件极值，最后比较。

### 4.6 本章易错点

1. 偏导数存在函数不一定连续，也不一定可微（三者关系要画清）；
2. 求二重极限不能只验证直线路径，两条路径极限不同只用于证明不存在；
3. 抽象复合求二阶：$f_1',f_2'$ 仍是同结构的复合函数，要继续用链式法则；一自变量时答案落在点上的符号（如 $f_1'(1,1)$），先通式再代入；
4. 隐函数求导公式带负号，且分母偏导不为 $0$；
5. 拉格朗日函数中 $\lambda$ 是辅助变量，求出后要回代比较；
6. 极值判别式 $AC-B^2$ 符号记反是高频错误。

---

## 第五章 二重积分

### 5.1 概念与性质

**定义**：

$$\iint_D f(x,y)d\sigma=\lim_{\lambda\to0}\sum_{i=1}^n f(\xi_i,\eta_i)\Delta\sigma_i$$

**几何意义**：$f(x,y)\ge0$ 时为曲顶柱体体积；$f\equiv1$ 时 $\iint_D d\sigma=S_D$（区域面积）。

**网格分割中的面积因子**：把单位正方形每边 $n$ 等分时，每个小矩形面积是 $\frac1{n^2}$；若每边改成 $2n$ 等分，则面积是

$$\frac1{(2n)^2}=\frac1{4n^2},$$

不能仍写成 $\frac1{n^2}$。若区域是 $D=\{(x,y):0\le x\le y\le1\}$，它与关于 $y=x$ 对称的另一块三角形面积相等，公共对角线面积为 $0$。当 $f(x,y)=f(y,x)$ 时，

$$\iint_D f(x,y)\,dxdy=\frac12\iint_{[0,1]^2}f(x,y)\,dxdy.$$

写成黎曼和时，先按实际网格数乘每个小矩形的面积，再决定是否利用对称性乘 $\frac12$。用 $f\equiv1$ 可以快速校验系数：$n$ 等分时三角形内约有 $\frac{n(n+1)}2$ 个格点，乘以 $\frac1{n^2}$ 后趋于三角形面积 $\frac12$；若网格是 $2n$ 等分，同样的格点数必须乘 $\frac1{4n^2}$。

**性质**：线性、可加性、比较性、估值定理、积分中值定理（$\exists(\xi,\eta),\ \iint_D f\,d\sigma=f(\xi,\eta)S_D$）。

### 5.2 二重积分计算

**直角坐标**：

$$\iint_D f(x,y)d\sigma=\iint_D f(x,y)dx\,dy$$

- X 型区域（$a\le x\le b,\ \varphi_1(x)\le y\le\varphi_2(x)$）：

$$\int_a^b dx\int_{\varphi_1(x)}^{\varphi_2(x)} f(x,y)\,dy$$

- Y 型区域（$c\le y\le d,\ \psi_1(y)\le x\le\psi_2(y)$）：

$$\int_c^d dy\int_{\psi_1(y)}^{\psi_2(y)} f(x,y)\,dx$$

**极坐标**：$x=r\cos\theta,\ y=r\sin\theta,\ d\sigma=r\,dr\,d\theta$：

$$\iint_D f(x,y)d\sigma=\iint_D f(r\cos\theta,r\sin\theta)\,r\,dr\,d\theta$$

> 适用：区域为圆、圆环、扇形，或被积函数含 $x^2+y^2$、$\frac yx$、$\frac xy$。

> **【例 · 对称性先行，再极坐标】** 设 $D=\{(x,y)\mid \lvert x\rvert\le y,\ (x^2+y^2)^3\le y^4\}$，计算 $\displaystyle\iint_D\frac{x+y}{\sqrt{x^2+y^2}}\,dxdy$。
>
> 区域的两个条件在 $x\to-x$ 下都不变，故 $D$ 关于 $y$ 轴对称；$\dfrac{x}{\sqrt{x^2+y^2}}$ 关于 $x$ 是奇函数，它在 $D$ 上的积分为 $0$（§5.3），于是
>
> $$\iint_D\frac{x+y}{\sqrt{x^2+y^2}}\,dxdy=\iint_D\frac{y}{\sqrt{x^2+y^2}}\,dxdy$$
>
> 边界 $(x^2+y^2)^3\le y^4$ 在直角坐标下难以画出，代入 $x=r\cos\theta,\ y=r\sin\theta$ 得 $r^6\le r^4\sin^4\theta$，即 $r\le\sin^2\theta$；由 $\lvert x\rvert\le y$ 且 $y\ge0$ 得 $\theta\in\left[\dfrac\pi4,\dfrac{3\pi}4\right]$。被积函数 $\dfrac{y}{\sqrt{x^2+y^2}}=\sin\theta$，故
>
> $$\iint_D\frac{y}{\sqrt{x^2+y^2}}\,dxdy=\int_{\pi/4}^{3\pi/4}d\theta\int_0^{\sin^2\theta}\sin\theta\cdot r\,dr=\frac12\int_{\pi/4}^{3\pi/4}\sin^5\theta\,d\theta$$
>
> 令 $t=\cos\theta$，$\sin^5\theta\,d\theta=-(1-t^2)^2dt$：
>
> $$\frac12\int_{\pi/4}^{3\pi/4}\sin^5\theta\,d\theta=-\frac12\int_{\sqrt2/2}^{-\sqrt2/2}(1-t^2)^2dt=\int_0^{\sqrt2/2}(1-2t^2+t^4)dt=\frac{\sqrt2}{2}-\frac{\sqrt2}{6}+\frac{\sqrt2}{40}=\frac{43\sqrt2}{120}$$
>
> <span class="hl-orange">此题的顺序是关键</span>：先用对称性删去奇函数项，再化极坐标；若先极坐标化，就要分别处理 $\cos\theta$ 与 $\sin\theta$ 两部分，计算量翻倍。形如 $(x^2+y^2)^m\le y^n$ 的边界，极坐标化后成为 $r\le f(\theta)$，区域反而简单——直角坐标下"画不出"不等于极坐标下复杂。

> **【例 · 过原点的直线定 $\theta$，不过原点的曲线定 $r$】** 设 $D$ 位于第一象限，由曲线 $x^2+y^2-xy=1$、$x^2+y^2-xy=2$ 与直线 $y=\sqrt3x$、$y=0$ 围成，计算 $\displaystyle I=\iint_D\frac{1}{3x^2+y^2}\,dxdy$。（2023 数二 20）
>
> 四条边界中，$y=0$ 与 $y=\sqrt3x$ 是过原点的直线，它们决定 $\theta$ 的范围；两条曲线不过原点（代入 $(0,0)$ 得 $0\ne1,2$），决定 $r$ 的上下限。
>
> 直线 $y=\sqrt3x$ 在第一象限内 $x>0$，两边除以 $x$ 得 $\tan\theta=\sqrt3$，即 $\theta=\dfrac\pi3$；$y=0$ 对应 $\theta=0$。故 $0\le\theta\le\dfrac\pi3$。
>
> 代入 $x=r\cos\theta,\ y=r\sin\theta$：
>
> $$x^2+y^2-xy=r^2(1-\sin\theta\cos\theta)$$
>
> 于是固定 $\theta$ 时，射线从内曲线进入、外曲线穿出：
>
> $$r_1(\theta)=\frac{1}{\sqrt{1-\sin\theta\cos\theta}},\qquad r_2(\theta)=\frac{\sqrt2}{\sqrt{1-\sin\theta\cos\theta}},\qquad \frac{r_2}{r_1}=\sqrt2$$
>
> 被积函数与面积元：
>
> $$\frac{1}{3x^2+y^2}=\frac{1}{r^2(3\cos^2\theta+\sin^2\theta)},\qquad dxdy=r\,dr\,d\theta$$
>
> 故
>
> $$I=\int_0^{\pi/3}\frac{d\theta}{3\cos^2\theta+\sin^2\theta}\int_{r_1}^{r_2}\frac{dr}{r}=\frac12\ln\frac{r_2}{r_1}\int_0^{\pi/3}\frac{d\theta}{3\cos^2\theta+\sin^2\theta}=\frac{\ln2}{2}\int_0^{\pi/3}\frac{d\theta}{3\cos^2\theta+\sin^2\theta}$$
>
> 内层积分的结果 $\ln\sqrt2$ 与 $\theta$ 无关，原因是两条曲线与被积函数都是 $x,\ y$ 的齐次式，极坐标后 $r$ 的因子整体分离。外层积分分子分母同除 $\cos^2\theta$，令 $t=\tan\theta$，$\theta:0\to\dfrac\pi3$ 对应 $t:0\to\sqrt3$，$\dfrac{d\theta}{\cos^2\theta}=dt$：
>
> $$\int_0^{\pi/3}\frac{d\theta}{3\cos^2\theta+\sin^2\theta}=\int_0^{\sqrt3}\frac{dt}{3+t^2}=\frac{1}{\sqrt3}\arctan\frac{t}{\sqrt3}\Bigg|_0^{\sqrt3}=\frac{\pi}{4\sqrt3}$$
>
> 故
>
> $$I=\frac{\ln2}{2}\cdot\frac{\pi}{4\sqrt3}=\frac{\pi\ln2}{8\sqrt3}$$
>
> <span class="hl-orange">边界过不过原点，决定它用于定 $\theta$ 还是定 $r$</span>：过原点的直线给出 $\theta$ 的端点，不过原点的曲线给出 $r(\theta)$ 的上下限。形如 $x^2+y^2-xy=c$ 的齐次曲线与齐次被积函数，极坐标后 $r$ 与 $\theta$ 总是分离的，内层 $\int\frac{dr}{r}$ 的结果为常数，可直接提出。

**积分区域由参数方程给出**：

边界为单参数曲线 $x=x(t),\ y=y(t)\ (\alpha\le t\le\beta)$、另一边界为某坐标轴时，按三步走：

1. 先化成直角坐标累次积分（通常是 X 型）：$a\le x\le b,\ 0\le y\le y(x)$；
2. 内层对 $y$ 积分到底，结果只含 $x$，如 $\int_0^{y(x)}(x+2y)\,dy=x\,y(x)+y(x)^2$；
3. 外层再代参数：$x=x(t)$、$y(x)=y(t)$、$dx=x'(t)\,dt$，积分限换成 $t:\alpha\to\beta$。

<span class="hl-red">顺序不能颠倒</span>：内层若提前把 $y$ 当作 $t$ 的函数塞进去，$dy$ 就无法处理。

**例**：$D$ 由摆线一拱 $x=t-\sin t,\ y=1-\cos t\ (0\le t\le 2\pi)$ 与 $x$ 轴围成，求

$$I=\iint_D(x+2y)\,dx\,dy$$

区域写成 X 型：$0\le x\le 2\pi,\ 0\le y\le y(x)$，其中 $y(x)=1-\cos t$ 由 $x=t-\sin t$ 隐式确定。

$$I=\int_0^{2\pi}dx\int_0^{y(x)}(x+2y)\,dy=\int_0^{2\pi}\big[x\,y(x)+y(x)^2\big]dx$$

外层代参：$dx=(1-\cos t)\,dt$，$y(x)=1-\cos t$：

$$I=\int_0^{2\pi}\big[(t-\sin t)(1-\cos t)+(1-\cos t)^2\big](1-\cos t)\,dt=\underbrace{\int_0^{2\pi}(t-\sin t)(1-\cos t)^2dt}_{3\pi^2}+\underbrace{\int_0^{2\pi}(1-\cos t)^3dt}_{5\pi}$$

其中 $\int_0^{2\pi}\sin t(1-\cos t)^2dt=0$。故

<div class="hl-green" markdown="1">

$$I=3\pi^2+5\pi$$

</div>

<span class="hl-orange">**拓展：一般换元与雅可比**</span>（超出数二大纲主流，覆盖线性换元类技巧题）。若 $x=x(u,v),\ y=y(u,v)$ 把 $uv$ 平面区域 $D'$ 一一映到 $xy$ 平面区域 $D$，且

$$J=\frac{\partial(x,y)}{\partial(u,v)}=\begin{vmatrix}x_u & x_v\\ y_u & y_v\end{vmatrix}\ne0$$

则

$$\iint_D f(x,y)\,dx\,dy=\iint_{D'} f\big(x(u,v),y(u,v)\big)\,\lvert J\rvert\,du\,dv$$

被积函数整体换成 $f(x(u,v),y(u,v))$，面积元素换成 $\lvert J\rvert\,du\,dv$。极坐标即 $x=r\cos\theta,\ y=r\sin\theta$ 时 $J=r$ 的特例。线性换元例：$x=u+v,\ y=u-v$，此时 $J=-2$，$dx\,dy=2\,du\,dv$。

边界同时出现 $xy=\text{常数}$ 与 $\dfrac yx=\text{常数}$ 时（如双曲线和过原点射线围成的区域），可令 $u=xy,\ v=\dfrac yx$；第一象限 $v>0$，解出 $x=\sqrt{u/v},\ y=\sqrt{uv}$，雅可比为

$$J=\frac{\partial(x,y)}{\partial(u,v)}=\frac1{2v},$$

区域随之化为 $u,v$ 的矩形，被积函数中的 $x-y$ 再配合 $y=x$ 对称性处理（§5.3）。

### 5.3 对称性

**普通对称性**：

- $D$ 关于 $y$ 轴（$x=0$）对称：

$$\iint_D f\,d\sigma=\begin{cases}2\iint_{D_1} f\,d\sigma,&f(-x,y)=f(x,y)\ (\text{关于 }x\text{ 偶})\\0,&f(-x,y)=-f(x,y)\ (\text{关于 }x\text{ 奇})\end{cases}$$

- $D$ 关于 $x$ 轴（$y=0$）对称：同理，看 $f$ 关于 $y$ 的奇偶；
- 关于 $x=a$、$y=a$ 对称：用 $f(2a-x,y)$ 判别；
- 关于原点对称：用 $f(-x,-y)$ 判别。

**轮换对称性**：若 $x,y$ 对调后区域 $D$ 不变（$D$ 关于 $y=x$ 对称），则

$$\iint_D f(x,y)d\sigma=\iint_D f(y,x)d\sigma$$

若 $f(x,y)+f(y,x)=a$，则

<div class="hl-green" markdown="1">

$$I=\frac12\iint_D[f(x,y)+f(y,x)]d\sigma=\frac a2 S_D$$

</div>

### 5.4 交换积分次序

**步骤**：① 由原累次积分上下限画出区域 $D$；② 重新确定另一类型区域的上下限。

**例题**：$\int_0^1 dy\int_0^{y^2} y\sin(1-x)^2 dx$（对 $x$ 积分不好算，换序）。

$$\text{原式}=\int_0^1 dx\int_{\sqrt x}^1 y\sin(1-x)^2 dy=\int_0^1 \sin(1-x)^2\left(\frac12y^2\Big|_{\sqrt x}^1\right) dx=\frac12\int_0^1(1-x)\sin(1-x)^2 dx$$

**坐标系互换**：与换序同理，本质是同一个积分换一种描述。<span class="hl-green">区域边界是圆弧、或被积函数含 $x^2+y^2$、$\frac yx$</span> 时倾向极坐标；<span class="hl-green">边界是直线围成的多边形、被积函数为多项式</span> 时倾向直角坐标。互换前先画图，避免 $\theta$ 与 $r$ 的定限混乱。

### 5.5 题型信号速查

| 题面信号 | 想到 | 立刻能做什么 |
|---|---|---|
| 区域是圆 / 圆环 / 扇形 / 偏心圆，或含 $x^2+y^2$、$\frac yx$ | 极坐标 | 画射线定 $\theta$ 范围，由边界解出 $r$ 上下限，<span class="hl-red">别漏 $r$</span> |
| 累次积分内层积不出（如 $\sin(1-x)^2$、$e^{x^2}$） | 交换次序 | 由原上下限画区域，重定另一型边界 |
| 区域关于坐标轴、$x=a$、$y=a$、原点对称 | 普通对称性 | 先验区域对称，再配 $f$ 相应奇偶（§5.3） |
| 区域关于 $y=x$ 对称 | 轮换对称性 | 用 $\iint f(x,y)=\iint f(y,x)$；$f+f=a$ 时 $I=\frac a2S_D$ |
| 被积函数含 $\lvert\cdot\rvert$、$\max$、$\min$、分段定义 | 分块计算 | 按符号分界把 $D$ 拆成几块分别积 |
| 边界形如 $x=x(t),\ y=y(t)$，另一边界是坐标轴 | 参数区域 | 化 X 型 → 内层积 $y$ → 外层代 $t$，$dx=x'(t)dt$（§5.2） |
| 出现线性变换、椭圆域 $x^2/a^2+y^2/b^2\le1$ | 一般换元 | 求 $J$，面积元素乘 $\lvert J\rvert$（§5.2 拓展） |
| 积分上限含参、结果含参 | 含参综合 | 先对区域积完，再对参数求导（§5.6） |
| 比较两个二重积分大小或估计值 | 估值 / 中值 | 比较被积函数，或用估值定理、积分中值定理（§5.1） |

### 5.6 综合与证明套路

**含参积分求导**：积分上限（或结果）含参数 $x$ 时，先把对 $y$ 的积分积完得到一个关于 $x$ 的表达式，再对 $x$ 求导。若求导后出现 $f'(x)$ 与 $f(x)$ 的方程，就是与微分方程联立（第六章）的典型综合题。

**积分不等式**：常用两条路——① 比较被积函数大小（如 $x^2\le x$ 在 $[0,1]$ 上），由比较性直接放缩；② 先用估值定理或积分中值定理把积分化为 $f(\xi,\eta)S_D$，再把问题转成一元函数的最值。

### 5.7 本章易错点

1. 极坐标下面积元素是 <span class="hl-red">$r\,dr\,d\theta$</span>，$r$ 不能漏；
2. 用对称性前必须先验证区域对称性，且被积函数奇偶性要对应；
3. 交换次序要先画区域，不能直接改上下限；
4. 极坐标下 $\theta$ 范围与 $r$ 范围要根据图形确定；
5. 分段函数（含绝对值、max、min）要先分区域去符号；
6. 区域由参数方程给出时，<span class="hl-red">只对外层 $x$ 换元</span>，内层 $y$ 必须用直角坐标积到底；
7. 一般换元必须乘 $\lvert J\rvert$ 并取绝对值，注意换元须一一对应；
8. 轮换对称要求 <span class="hl-orange">区域 $D$ 关于 $y=x$ 对称</span>，仅有被积函数对称不够；
9. 含参求导前先确认可积可导，别把积分变量与参数混淆。

### 5.8 本章速查

**直角坐标**：$\displaystyle\iint_D f\,d\sigma=\int_a^b dx\int_{\varphi_1(x)}^{\varphi_2(x)}f\,dy=\int_c^d dy\int_{\psi_1(y)}^{\psi_2(y)}f\,dx$

**极坐标**：$\displaystyle\iint_D f\,d\sigma=\iint_{D'}f(r\cos\theta,r\sin\theta)\,r\,dr\,d\theta$

**一般换元**：$\displaystyle\iint_D f\,dxdy=\iint_{D'}f(x(u,v),y(u,v))\,\lvert J\rvert\,dudv,\quad J=\frac{\partial(x,y)}{\partial(u,v)}$

**对称性**：$D$ 关于 $y$ 轴对称，$f$ 关于 $x$ 奇则积分为 $0$，偶则为 $2\iint_{D_1}f$；关于 $x$ 轴同理。

**轮换对称**：$D$ 关于 $y=x$ 对称 $\Rightarrow \iint_D f(x,y)=\iint_D f(y,x)$，且 $f(x,y)+f(y,x)=a$ 时 $I=\frac a2S_D$。

**面积**：$\displaystyle\iint_D d\sigma=S_D$。

---

## 第六章 常微分方程

### 6.1 基本概念

**微分方程**：含未知函数导数（或微分）的方程。阶数（最高阶导数阶数）、解、通解（含独立常数个数等于阶数）、特解、初值条件。

> **【理解】** 通解里的 $C$ 要回原式定；变上限积分的隐初值见 §3.2。

#### 6.1.1 几何/物理条件 → 微分方程（建模链）

> **【定位】** 数二压轴题常走这条链：先由几何或物理条件列微分方程，解出曲线或运动规律，再回答弧长、面积、最值或极限位置。第一步不是积分，而是把题面语言翻译成未知函数及其导数的方程。

**三个高频几何翻译**：

| 几何条件 | 翻译 | 后续 |
|---|---|---|
| 切线在 $y$ 轴上的截距 | $Y-y=y'(X-x)$，令 $X=0$：$b=y-xy'$ | 与定点/距离列方程 |
| 法线在 $x$ 轴上的截距 | 法线斜率 $-\frac1{y'}$，令 $Y=0$：$a=x+yy'$ | 截距相等/成比例 |
| 面积、体积、弧长条件 | $S(x)=\int_a^x f(t)dt$ 等 | 对 $x$ 求导，化微分方程 |

**常见物理翻译**（大纲要求"会用微分方程解决一些简单的应用问题"）：

| 题面信号 | 翻译 | 方程类型 |
|---|---|---|
| 加速度 $a$ 用 $t,v$ 表示 | $v=s'(t)$，$\dfrac{dv}{dt}=f(t,v)$ | 一阶可分离/线性（§6.2） |
| 加速度 $a$ 用位置 $s$ 表示 | $\dfrac{dv}{dt}=v\dfrac{dv}{ds}=f(s)$ | 可分离 |
| 阻力（摩擦）与速度成正比 | $m\dfrac{dv}{dt}=F-kv$ | 一阶线性 |
| 量的变化率与量本身成正比 | $\dfrac{dy}{dt}=k(y-y_\infty)$ | 可分离（冷却律见 §3.4.6） |
| 水从小孔流出，液面下降 | $A(h)\dfrac{dh}{dt}=-S_0\sqrt{2gh}$ | 可分离 |

> **【理解】** 运动题的核心换算是链式法则 $a=\dfrac{dv}{dt}=\dfrac{dv}{ds}\cdot\dfrac{ds}{dt}=v\dfrac{dv}{ds}$：<span class="hl-green">加速度按时间给就用 $\frac{dv}{dt}$，按位置给就用 $v\frac{dv}{ds}$ 消去 $t$</span>。后者正是 §6.3 中 $y''=f(y,y')$ 型的降阶：令 $v=s'$，则 $s''=v\frac{dv}{ds}$。
>
> 流出方程由两个事实拼成：小孔流速 $v=\sqrt{2gh}$ 由水深 $h$ 处的压强决定（题目一般直接给出）；体积守恒 $A(h)\,dh=-S_0v\,dt$，其中 $A(h)$ 是液面高度 $h$ 处的截面面积，写法同 §3.4.6 的容器问题。

**固定流程**：

1. 设未知函数：几何题设曲线上的点 $(x,y)$，运动题设 $s(t)$ 或 $v(t)$，液面题设 $h(t)$，并写出切线/面积/受力/体积表达式；
2. 用题给条件列方程，消去辅助变量；
3. 整理成标准方程求解：一阶（可分离/齐次/线性，§6.2）或可降阶二阶（§6.3）；
4. 用定点或初始状态定 $C$（定 $C$ 常回到原几何式，别只用通解）；
5. 再算题目要的弧长、面积、体积、最值（§2.5），或 $\lim\limits_{t\to\infty}$（终极速度、稳态值）。

**例 · 切线截距**：曲线上任一点 $P(x,y)$ 到 $y$ 轴的距离等于该点处切线在 $y$ 轴上的截距，且曲线过 $(1,1)$，求曲线方程。

- 点到 $y$ 轴距离为 $x$（$x>0$）；切线在 $y$ 轴截距为 $y-xy'$；
- 条件：$x=y-xy'$，即 $y'-\frac1x y=-1$；
- 积分因子 $\frac1x$：$\left(\frac yx\right)'=-\frac1x$，故 $\frac yx=C-\ln x$，$y=x(C-\ln x)$；
- 代入 $y(1)=1$ 得 $C=1$，所以 $y=x(1-\ln x)$。

**例 · 侧面积等于体积的 2 倍**：设 $f(x)>0$，曲线 $y=f(x)$ 在 $[0,x]$ 上与 $x$ 轴围成的区域绕 $x$ 轴旋转，侧面积恒等于体积的 $2$ 倍，且 $f(0)=1$，求 $f(x)$。

- 侧面积 $S(x)=2\pi\int_0^x f(t)\sqrt{1+f'^2(t)}dt$，体积 $V(x)=\pi\int_0^x f^2(t)dt$；
- 条件 $S=2V$：$2\pi\int f\sqrt{1+f'^2}=2\pi\int f^2$，两边对 $x$ 求导得 $f\sqrt{1+f'^2}=f^2$；
- $f>0$ 约去 $f$：$\sqrt{1+f'^2}=f$，即 $f'^2=f^2-1$；
- 取正支（负支由对称性给同一结果），$\dfrac{df}{\sqrt{f^2-1}}=dx$，积分得 $\operatorname{arcosh}f=x+C$；
- $f(0)=1$ 得 $C=0$，故 $f(x)=\cosh x$。

**例 · 阻力下落（变加速，求终极速度）**：质量 $m$ 的物体由静止下落，阻力与速度成正比、比例系数 $k$，求 $v(t)$ 与终极速度。

- 受力：$m\dfrac{dv}{dt}=mg-kv$，$v(0)=0$；
- 分离变量 $\dfrac{dv}{mg-kv}=\dfrac{dt}{m}$，积分并用 $v(0)=0$ 定 $C$：$v=\dfrac{mg}{k}\left(1-e^{-\frac{k}{m}t}\right)$；
- 终极速度 $\lim\limits_{t\to\infty}v=\dfrac{mg}{k}$。<span class="hl-orange">快解：终极速度即加速度为零的平衡速度，令 $mg=kv_\infty$ 直接得 $v_\infty=\frac mgk$</span>；解出 $v(t)$ 只在要求规律或某时刻数值时才必要。

**例 · 加速度含速度，求最大行程（选 $s$ 作自变量）**：动点沿直线运动，初速 $v_0$，加速度 $a=-kv$（$k>0$），求最大行程。

- 加速度按 $v$（随位置变化）给，用 $v\dfrac{dv}{ds}=-kv$；$v>0$ 时约去 $v$：$\dfrac{dv}{ds}=-k$；
- 积分并用 $s=0$ 时 $v=v_0$：$v=v_0-ks$，令 $v=0$ 得 $s_{\max}=\dfrac{v_0}{k}$；
- 若走 $t$ 路线：$\dfrac{dv}{dt}=-kv$ 得 $v=v_0e^{-kt}$，再 $s=\displaystyle\int_0^\infty v_0e^{-kt}dt=\dfrac{v_0}{k}$，同结果但要多算一个反常积分。<span class="hl-green">问"走了多远"时优先选 $s$ 作自变量</span>。

**例 · 圆柱水箱流出（压强 → 方程）**：底面积 $A$ 的水箱装满水至高 $h_0$，底部小孔面积 $S_0$，流出速度 $v=\sqrt{2gh}$，求放空所需时间。

- 体积守恒：$A\dfrac{dh}{dt}=-S_0\sqrt{2gh}$，$h(0)=h_0$；
- 分离变量：$\dfrac{dh}{\sqrt h}=-\dfrac{S_0}{A}\sqrt{2g}\,dt$，积分得 $2(\sqrt{h_0}-\sqrt h)=\dfrac{S_0}{A}\sqrt{2g}\,t$；
- 令 $h=0$：$T=\dfrac{A}{S_0}\sqrt{\dfrac{2h_0}{g}}$。
- 非柱形水箱把 $A$ 换成 $A(h)$（按 §3.4.6 容器问题写截面），方程仍可分离。

> **【易错】** 面积条件含变限积分时，先令 $x=a$ 读出 $f(a)$（隐初值，§3.2），再求导；只求导不定初值，$C$ 会错。运动/液面题同理：列完方程先写下初始状态（$v(0)$、$h(0)$），否则定不了 $C$。

#### 6.1.2 由积分关系建立方程

**方法**：等式中含变限积分时，先换元把被积函数中的 $x$ 移出，再对 $x$ 求导；求导后令 $x=0$ 可得初值。

**例** 设 $f$ 连续，且

$$\int_0^xf(t)dt+\int_0^xtf(x-t)dt=ax^2,$$

求 $f$。

解 令 $u=x-t$，则 $\int_0^xtf(x-t)dt=x\int_0^xf(u)du-\int_0^xuf(u)du$，代入得

$$\int_0^xf(t)dt+x\int_0^xf(t)dt-\int_0^xtf(t)dt=ax^2.$$

两边对 $x$ 求导：

$$\int_0^xf(t)dt+f(x)=2ax.$$

令 $x=0$，得 $f(0)=0$。再求导得 $f'(x)+f(x)=2a$，故 $f(x)=Ce^{-x}+2a$；由 $f(0)=0$ 得 $C=-2a$，即 $f(x)=2a(1-e^{-x})$。

### 6.2 一阶微分方程

**可分离变量**：$\frac{dy}{dx}=f(x)g(y)$，则 $\int\frac{dy}{g(y)}=\int f(x)dx$。

**齐次方程**：$\frac{dy}{dx}=\varphi\left(\frac yx\right)$，令 $u=\frac yx$（$y=ux,\ y'=u+xu'$）。

**例（对称形式先整理，2025 数二 15）** 求 $(2y-3x)dx+(2x-5y)dy=0$ 满足 $y(1)=1$ 的解。

先移项写成导数形式：

$$\frac{dy}{dx}=\frac{3x-2y}{2x-5y}.$$

分子分母同为一次齐次式。令 $u=\frac yx$，$y'=u+xu'$，则

$$u+xu'=\frac{3-2u}{2-5u}\ \Rightarrow\ xu'=\frac{5u^2-4u+3}{2-5u}.$$

分离变量：

$$\frac{2-5u}{5u^2-4u+3}du=\frac{dx}{x}.$$

记 $D(u)=5u^2-4u+3$，则 $D'=10u-4=2(5u-2)$，分子 $2-5u=-\frac12D'$，故

$$-\frac12\ln D=\ln|x|+C_1\ \Rightarrow\ 5u^2-4u+3=\frac{C}{x^2}.$$

$D=5(u-\frac25)^2+\frac{11}{5}>0$，对数内可不加绝对值。回代 $u=y/x$：

$$3x^2-4xy+5y^2=C.$$

代入 $y(1)=1$ 得 $C=4$，特解为

$$3x^2-4xy+5y^2=4.$$

若题目要求显式，把它看成 $y$ 的二次方程：

$$y=\frac{2x\pm\sqrt{20-11x^2}}5,$$

由 $y(1)=1$ 取正号支。

> **【理解】** $Mdx+Ndy=0$ 不是新的方程类型，先移项成 $y'=f(x,y)$ 再判型；齐次方程的结果通常是隐式二次曲线，初值直接代回定 $C$，不要求显式时不必开方。本题同时满足 $\frac{\partial M}{\partial y}=\frac{\partial N}{\partial x}$（全微分方程），但全微分方程不属数二范围（见本节范围条），按齐次方程处理。

**一阶线性微分方程**：$y'+P(x)y=Q(x)$，通解

<div class="hl-green" markdown="1">

$$y=e^{-\int P\,dx}\left[\int Q(x)e^{\int P\,dx}dx+C\right]$$

</div>

> **【范围】** 数二一阶方程只考可分离、齐次、一阶线性三类；伯努利方程、全微分方程不要求。命名的欧拉方程题型不单独要求，但若题目给定 $x=e^t$ 之类的换元，按换元后的方程正常求解（变换式见 §6.4），不能因“欧拉方程不考”而跳过题给代换。

### 6.3 可降阶的高阶方程

**$y^{(n)}=f(x)$ 型**：连续积分 $n$ 次。

**$y''=f(x,y')$ 型（不显含 $y$）**：令 $p=y'$，则 $y''=p'$，化为 $p'=f(x,p)$。

**$y''=f(y,y')$ 型（不显含 $x$）**：令 $p=y'$，则 $y''=p\frac{dp}{dy}$，化为 $p\frac{dp}{dy}=f(y,p)$。变加速运动方程 $s''=f(s,s')$（加速度依赖位置与速度）即此型，$p\frac{dp}{ds}$ 就是 $v\frac{dv}{ds}$（例见 §6.1.1）。

### 6.4 高阶线性微分方程

**线性方程解的结构**：

$$y''+P(x)y'+Q(x)y=f(x)$$

- 齐次 $y''+Py'+Qy=0$：两个线性无关解 $y_1,y_2$（$\frac{y_1}{y_2}\ne$ 常数），通解 $Y=C_1y_1+C_2y_2$；
- 非齐次：通解 $$y=Y+y^*$$（$$y^*$$ 为一个特解）；
- 叠加原理：$f=f_1+f_2$ 时分别求特解相加。

**二阶常系数齐次**：$y''+py'+qy=0$，特征方程 $r^2+pr+q=0$：

| 特征根 | 通解 |
|---|---|
| 两不等实根 $r_1\ne r_2$ | $y=C_1e^{r_1x}+C_2e^{r_2x}$ |
| 两相等实根 $r_1=r_2=r$ | $y=(C_1+C_2x)e^{rx}$ |
| 一对共轭复根 $r=\alpha\pm i\beta$ | $y=e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$ |

**二阶常系数非齐次**：

- $f(x)=e^{\lambda x}P_m(x)$：设 $y^*=x^k e^{\lambda x}Q_m(x)$，其中 <span class="hl-red">$k$ 是 $\lambda$ 作为特征根的重数</span>（$0,1,2$）；
- $f(x)=e^{\lambda x}[P_l(x)\cos\omega x+P_n(x)\sin\omega x]$：设

$$y^*=x^k e^{\lambda x}[R_m(x)\cos\omega x+S_m(x)\sin\omega x],\quad m=\max(l,n)$$

$k$ 为 $\lambda+i\omega$ 是否为特征根（$0$ 或 $1$）。

#### 6.4.1 解的可积性：特征根实部的符号

> **【定位】** 题面给二阶常系数齐次方程，问"任一解 $y(x)$ 在 $[0,+\infty)$ 上反常积分收敛"，或问解是否趋于零——不必先写通解逐项积分，先把条件落到特征根的实部上。无穷积分的定阶与比较见 §3.3。

**三种根对应的解与可积性**：

| 特征根 | 通解中的项 | 积分收敛 / 解趋于零的条件 |
|---|---|---|
| 实根 $r$ | $e^{rx}$（重根再乘 $C_1+C_2x$） | $r<0$；$r=0$ 留下常值项，$r>0$ 指数增长，均发散 |
| 复根 $\alpha\pm i\beta$ | $e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$ | $\alpha<0$；$\alpha=0$ 是有界振荡，$\alpha>0$ 振幅放大，均发散 |

合并：<span class="hl-green">任一解在 $[0,+\infty)$ 上反常积分收敛（等价地，所有解趋于零）$\iff$ 全部特征根实部为负</span>。

**求参数范围的步骤**：

1. 写出特征方程，先按判别式分实根、复根两种情形；
2. 实根：两个根都要小于零，用韦达定理 $r_1+r_2<0$ 且 $r_1r_2>0$（和为负、积为正）；
3. 复根：只看实部 $\alpha<0$，虚部不管；
4. "任一解"指 $C_1,C_2$ 取遍，每个根对应的项都要满足；各情形内部取交集，情形之间取并集；
5. 端点单独排查：零根（积为零）给出常值解，纯虚根给出振荡解，都使积分发散，端点不取。

**例** 若微分方程 $y''-2ay'+(a+2)y=0$ 的任一解 $y(x)$ 都使 $\int_0^{+\infty}y(x)\,dx$ 收敛，求 $a$ 的范围。

特征方程 $r^2-2ar+(a+2)=0$，判别式 $\Delta=a^2-a-2=(a-2)(a+1)$。

- 实根（$\Delta\ge0$，即 $a\le-1$ 或 $a\ge2$）：两根为负要求 $r_1+r_2=2a<0$ 且 $r_1r_2=a+2>0$，即 $a<0$ 且 $a>-2$，与实根条件取交得 $-2<a\le-1$；$a\ge2$ 时和为正，有正根，排除；
- 复根（$\Delta<0$，即 $-1<a<2$）：实部 $\alpha=a<0$，得 $-1<a<0$；
- 合并：$-2<a<0$。

端点：$a=-2$ 时方程有零根，常值解 $y\equiv C$ 积分发散；$a=0$ 时根为 $\pm i\sqrt2$，振荡不衰减，积分发散；$a=2$ 时为重正根。三个端点都不取。

> **【理解】** 指数衰减快于任何幂函数（§3.3.1 定阶表），$e^{rx}$ 在 $r<0$ 时积分一定收敛，不需要再拿 $\frac1{x^p}$ 比较；重根多出的多项式因子 $x$ 压不过指数，条件不变。<span class="hl-red">可积比有界更严：实部等于零的解可以有界，但常值项和振荡项都积不出来</span>。

**题给换元：$x=e^t$ 化简变系数方程**。欧拉型方程不一定要求按题型记忆，但题目指定 $x=e^t$ 时要会逐项代换。令 $t=\ln x$，则

$$xy'=y_t,\qquad x^2y''=y_{tt}-y_t.$$

例如 $x^2y''+xy'-9y=0$ 代入后一阶项抵消，得 $y_{tt}-9y=0$，于是 $y=C_1x^3+C_2x^{-3}$。给 $y'(1)$ 时注意 $y_t=xy'$，只是在 $x=1$ 处数值恰好相同，一般点要乘 $x$。

### 6.5 微分算子法（快速求特解）

**算子定义**：$D=\frac{d}{dx}$，$D^2=\frac{d^2}{dx^2}$，方程 $y''+py'+qy=f(x)$ 写成

$$(D^2+pD+q)y=f(x)\quad\Rightarrow\quad y^*=\frac{1}{D^2+pD+q}f(x)=F(D)^{-1}f(x)$$

**基本规则**：

1. $\frac1{D-a}f(x)=e^{ax}\int e^{-ax}f(x)dx$；
2. $\frac1{F(D)}e^{kx}=\frac{e^{kx}}{F(k)}$（$F(k)\ne0$），$F(k)=0$ 时提 $x$：$\frac1{F(D)}e^{kx}=x\frac{e^{kx}}{F'(k)}$（$k$ 为单根），二重根再提 $x$；
3. $\frac1{F(D^2)}\sin ax=\frac{\sin ax}{F(-a^2)}$（$F(-a^2)\ne0$），为零则提 $x$，且 $\frac1{D^2+a^2}\sin ax=-\frac{x}{2a}\cos ax$；
4. $\frac1{F(D)}x^n$：将 $\frac1{F(D)}$ 展开为 $D$ 的幂级数（到 $D^n$ 项）后逐项作用。

### 6.6 本章易错点

1. 一阶线性方程通解公式中 $e^{\int P\,dx}$ 与 $e^{-\int P\,dx}$ 别用反；
2. 齐次方程（可分离变量的"齐次"）与齐次线性方程是两个概念；
3. 可降阶方程中，不显含 $y$ 令 $p=y'$ 用 $p'$；不显含 $x$ 用 $p\frac{dp}{dy}$；
4. 设特解时 $x^k$ 的 $k$ 由 $\lambda$ 与特征根关系确定，<span class="hl-red">漏乘 $x$ 是高频错误</span>；
5. 特征根为复根时通解是 $e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$，不要写 $e^{i\beta x}$；
6. 通解中常数个数必须等于方程阶数；
7. 运动题先选自变量再列方程：$a$ 按 $t$ 给用 $\frac{dv}{dt}$，按 $s$ 给用 $v\frac{dv}{ds}$；问"最远/最深"时选 $s$ 可绕开反常积分（§6.1.1）；
8. 伯努利方程、全微分方程不要求；欧拉方程不要求按题型直接套特征方程，但题给 $x=e^t$ 换元时必须会代换（§6.4）；建模应用题落点多在可分离、一阶线性、可降阶三类，纯解方程还会考齐次方程（§6.2）；
9. 问"任一解的无穷积分收敛 / 解趋于零 / 解有界"，先化到特征根实部的符号（§6.4.1）；只看系数符号（和为负）会漏掉乘积条件，防不住正根和零根。

---

## 附录：考场防算错自检清单

> **【定位】** 各章末"易错点"管的是<span class="hl-orange">知识型错误</span>（概念混、公式误用、条件遗漏）；本清单管的是<span class="hl-red">计算型错误</span>——思路对、方法对，但算错；附录 0 管动笔前的翻译动作（把题干措辞挖成能写的等式），附录 5 另管一种情况：**算对了但中间结果看起来像错的**，该继续算还是回查。数二 22 道题里，计算量大的题（极限、变限积分、二重积分、微分方程）失分主因往往不是不会，而是算错或不敢算。考前 30 分钟只过这一页。

### 附录 0 · 动笔前：隐含条件清单（触发词 → 必挖事实）

> 读题后、动笔前扫一遍：题干里每个**定性描述**和**结构表述**都要翻译成能写在草稿上的等式或数值。命题人默认你会挖，不会明文写。

| 题干触发词 | 立刻写下 | 回链 |
|---|---|---|
| 出现 $F(x)=\int_a^{g(x)}f(t)dt$ | ① $g(x)=a$ 的点处 $F=0$（上下限相等）；② $F'(x)=f[g(x)]\cdot g'(x)$ 免费到手；③ 下限型 $\int_0^x$ 令 $x=0$ 可读隐初值 | §3.2 |
| "对一切 $x$，$f(x\pm a)=f(x)+g(x)$" | ① 代 $x=0$、$x=a$、区间端点得等式；② 初始区间表达式**只管该区间**，其余区间由递推生成；③ 迭代看 $\sum g$ 消零定周期 | §1.1.1 Step 2 |
| 给 $\int_a^b f=A$、对称区间积分 | 先查奇偶：奇 ⇒ $0$、偶 ⇒ 半区间 $2$ 倍；周期函数每周期积分相等 | §3.2、§1.1.2 |
| "$f$ 连续 / 可导 / 有界 / 极限存在" | 翻译成等式：连续 ⇒ $f(a)=\lim\limits_{x\to a}f$；可导 ⇒ 左右导数相等且 $f(a)$ 存在；$x\to+\infty$ 有界 ⇒ 发散项系数为 $0$（如 $Ce^{kx}$ 中 $k>0$ 则 $C=0$） | §1.6、§2.1 |
| 几何条件（切线、法线、截距、过定点） | 切点在曲线上 + 斜率/截距方程，翻译成含 $y,y'$ 的方程 | §6.1.1 |
| 物理条件（初始时刻、由静止、液面高 $h_0$） | $s(0)$、$v(0)$、$h(0)$ 就是定 $C$ 的初值，列完方程先写下 | §6.1.1 |
| 定义域限制（$\sqrt{\cdot}$、$\ln$、分母） | 先写出 $x$ 的范围，端点与正负号讨论都从这里来 | §1.1.1 Step 0 |

> **【理解】** 与附录 2 的分工：本表在**动笔前**（把题干翻译成数学事实），附录 2 在**每步之后**（防止翻译对了但算错）。错题归因时先用本表查"是不是没翻译出来"，再用附录 4 查"是不是算错了"。

### 附录 1 · 书写纪律（做题过程中防错）

1. <span class="hl-green">一步只做一个操作</span>：变号、移项、通分、代入，四类动作分行写。两个操作挤在同一步心算，错误就藏在那里；出错后回查时也只需重算一行，不用重算整题；
2. **公式先写原型，再代入**：变限积分求导、牛莱公式、一阶线性通解、特征根公式——在草稿左侧默写完整原型，右侧再代入具体量。<span class="hl-red">凭记忆直接写代入后的式子</span>是公式型算错的主源；
3. **圈出三类记号**：① 积分上下限（尤其换元后的新限）；② 链式法则产生的内导系数；③ 整体负号（移项后的括号、拆项后每项前的系数）。这三类是数二计算错误率最高的记号，圈出来强迫自己看第二眼；
4. <span class="hl-red">幂的幂必停顿</span>：$(x^2)^3=x^6$、$e^{(x^2)^3}=e^{x^6}$ 这类"指数的指数"运算，写之前停半拍，指数相乘别相加；上限为复合函数的变限积分，先把 $u=\varphi(x)$ 单独写出再代入；
5. **草稿分区**：每道大题占固定一块草稿区域并标题号，跳步的中间结果写在对应区域内。检查时按区域回扫，不用重新算。

### 附录 2 · 逐动作自检表（落笔前三问）

| 刚做完的动作 | 必查项 | 典型错例 |
|---|---|---|
| 变限积分求导 | 乘内导了吗？代入的是上限整体吗？ | $\frac{d}{dx}\int_0^{x^2}f(t)dt=f(x^2)\cdot 2x$：丢 $2x$，或误写 $f(x)\cdot 2x$ |
| 定积分换元 | 上下限同时换了吗？ | 换了元没换限，或换了限又回代旧变量 |
| 不定积分算完 | 补 $+C$ 了吗？ | 丢 $C$，整题扣分 |
| 拆分积分 / 部分分式 | 原常系数乘进**每一项**了吗？ | $\frac12\int(f-g)dx$ 算成 $\frac12\int f\,dx-\int g\,dx$（§3.5 第 8 条） |
| 移项 / 去括号 | 负号后的括号，**每一项**都变号了吗？ | 只变首项符号 |
| 通分 | 公分母写全了吗？分子相应乘了吗？ | 分母对、分子漏乘同一因子 |
| 牛莱代入 | 上限值**减**下限值，顺序对吗？ | 写成 $F(a)-F(b)$，符号全反 |
| 循环型分部（$2I$ 型） | 解出后乘 $\frac12$、补 $+C$ 了吗？ | 移项对了，最后一步忘除系数（§3.1） |
| 微分方程定 $C$ | 回代的是**原方程/原条件**吗？ | 把 $C$ 代回求导后的式子而非原式，定错 $C$ |
| 特征方程求根 | 根与系数核对：$r_1+r_2=-p$、$r_1r_2=q$ 吗？ | 求根公式符号错，10 秒可验 |

### 附录 3 · 出结果后的 30 秒验算

按题型挑一条做，单条成本不超过 30 秒；<span class="hl-green">大题必做，选择填空至少做"符号与量级"检查</span>：

| 题型 | 验算动作 | 通过标准 |
|---|---|---|
| 不定积分 | 对结果求导 | 恰好还原被积函数 |
| 微分方程 | 把解（含 $C$）代回原方程 | 两边恒等；常数个数 $=$ 阶数 |
| 极限 | 代 $x=0.01$ 数值估算 | 与结果同量级、同符号 |
| 定积分求几何量（面积/体积/弧长） | 符号 + 退化情形检查 | 结果非负；区间收缩为一点、半径为 $0$ 时应得 $0$ |
| 对称区间上的定积分 | 奇偶性检查 | 被积函数为奇 ⇒ 结果必为 $0$；不为 $0$ 就是算错 |
| 最值题 | 与端点值、特殊点比较 | 最小值不应大于端点值（矛盾即算错） |
| 二重积分 | 被积函数符号 × 区域位置估算 | 区域在第一象限、被积函数恒正 ⇒ 结果必为正 |
| 泰勒 / 等价无穷小 | 用展开式反推低阶项 | 首项与背过的常用等价一致（如 $\tan x-x$ 首项 $\frac{x^3}{3}$） |

### 附录 4 · 数二高频算错点前五

1. <span class="hl-red">链式内导丢失</span>：变限积分上限为复合函数（§3.2）、复合函数逐层求导（§4.3）、相关变化率对 $t$ 求导（§2.6）——凡"外层套内层"，先写下内导再算外层；
2. <span class="hl-red">指数的指数</span>：$t=x^2$ 代换后 $t^3$ 变 $x^6$；泰勒展开里 $(x^2)^n$；二重积分换元后的幂次——指数**相乘**，别加成；
3. <span class="hl-red">分数系数</span>：$\int x^n$ 出来的 $\frac1{n+1}$、泰勒的 $\frac1{n!}$、华里士公式的连乘、循环型的 $\frac12$——分数单独成行书写，不与别的运算合并；
4. <span class="hl-red">符号翻转</span>：移项去括号、$(-1)^k$ 型分段符号、$(\cos x)'=-\sin x$、$\sqrt{x^2}=\lvert x\rvert$ 开方后的正负支、上下限交换产生的负号；
5. <span class="hl-red">上下限代入</span>：牛莱的 $F(b)-F(a)$ 顺序、换元后新旧限混用、瑕积分拆分后的各段限（§3.5 第 4 条）。

> **【用法】** 平时做题算错时，先到附录 4 对号"错在哪一类"，再到附录 2 找到对应的自检动作；同一类错误在真题/模拟卷中出现两次，就把附录 2 对应行抄进错题本，考前只看自己抄过的那几行。

### 附录 5 · 中间结果奇怪时：继续算还是回查

> **【定位】** 附录 1–4 管"算错了怎么防"；本节管**"算对了但看起来像错的"**。真题大题的中间量是命题人设计过的：<span class="hl-orange">丑往往是故意的，下一段必有化简机关</span>。判断去留的依据不是式子好不好看，而是下面两条客观判据。

**判据一：丑可能是设计，矛盾一定是错**

| 现象 | 判定 | 动作 |
|---|---|---|
| 奇怪但**合法**：结构丑、没见过、不像答案的样子 | 不构成回查理由 | 走判据二找机关 |
| 奇怪且**非法**：负数开根、$\ln$ 负数、面积/体积为负、对称区间上奇函数积分非零、代特殊值与原式不符 | 一定错了 | 回查最近 1–2 步 |

用 <span class="hl-green">10 秒客观检验</span>代替"感觉不对"：代一个好算的特殊值（端点、$x=0$、$t=1$），把你的中间结果与题面原式对一下。对得上 ⇒ 合法，继续；对不上 ⇒ 回查。

**判据二：消化机关 = 延迟验证器**

真题大题是流水线，每一段的丑都为下一段的机关服务：<span class="hl-green">丑 + 有机关 ≈ 设计</span>；<span class="hl-red">丑 + 无机关 + 下一步只是无方向的展开硬积 ≈ 真错</span>。常见机关：

| 机关 | 它消化什么 | 2021 数二实例 |
|---|---|---|
| 配方开方 | 弧长的 $\sqrt{1+y'^2}$：$y'$ 丑，但 $1+y'^2$ 必为完全平方（§3.4.4） | #19：$f'=\frac12\left(\sqrt x-\frac1{\sqrt x}\right)$，$1+f'^2=\dfrac{(x+1)^2}{4x}$，开方得 $\dfrac{x+1}{2\sqrt x}$ |
| 求导消积分号 | 所问是 $f'$ 而非 $f$：积分根本不必算出来 | #14：求 $f'\left(\frac\pi2\right)$，换序后对 $t$ 求导，积分号即消 |
| 交换积分次序 | 内层积不出（§5.5） | #14：内层积不出，画区域换序后可积 |
| 换元 / 拆项对消 | 参数、待定系数的丑在下一步整体消去 | 齐次方程 $u=\frac yx$（§6.2）、部分分式待定系数（§3.1） |

机关的价值不止是化简，还在于<span class="hl-green">验证</span>：#19 中若 $f$ 算对，开方必成功；开不出方，说明 $y'$ 错了。机关成不成，自动告诉你前几步对不对——**不需要预先知道中间结果对不对，往下算一步就知道了**。

**决策流程（每步有时间盒）**

1. **10 秒 · 矛盾检查**：符号、定义域、代特殊值。有矛盾 ⇒ 回查最近 1–2 步，不进第 2 步；
2. **10 秒 · 找机关**：下一步是否存在明确的结构性操作（开方 / 求导 / 换序 / 换元）？有 ⇒ <span class="hl-green">继续算</span>，机关会替你验证；没有 ⇒ 大概率真错，回查；
3. **过了机关仍丑** ⇒ 回查。此时错误已定位到机关前的少数几步，回查成本很低，不必从头重算；
4. **预算纪律**：大题卡住超过 15 分钟，把怪式子完整写在草稿固定区域、标题号后跳过，回头再战——这不是放弃，是把验证推迟到有整块时间时。

> **【理解】** "不敢往下算"的根源是拿**美观感**代替**验证**。对错只有一个标准：每一步变形是否有定理依据；结果奇怪时该触发的是附录 3 验算与本节的机关判断，而不是全盘推翻重来。

### 附录 6 · 反例总库

> **【定位】** 全书唯一的反例检索处，§1.7 讲怎么用，表在这里。给一个命题「$A\Rightarrow B$」，先按"范围"找行；每行只给典型反例，推导在"详解"回链处，不在这里重复。判定某个给定 $f$ 的四性走 §1.1；导数差商的六种错法在 §2.1.2，那张表是本题库导数部分的展开。

**表 · 按范围排**（每类命题只列典型反例）

| 范围 | 被否定的命题 / 缺失条件 | 反例 | 详解 |
|---|---|---|---|
| 函数性质 | 有界 $\Rightarrow$ 极限存在 / 单调 | $\sin x$（$x\to\infty$ 无极限，且非单调） | §1.1 |
| 函数性质 | 有界 $\Rightarrow$ 周期 | $\operatorname{arctan}x$ | §1.1 |
| 函数性质 | 单调 $\Rightarrow$ 有界 | $\tan x$ 在 $(-\frac{\pi}{2},\frac{\pi}{2})$ | §1.1 |
| 函数性质 | 周期 $\Rightarrow$ 有界 / 连续 | $\tan x$ / $\{x\}$ | §1.1 |
| 函数性质 | 奇函数 $\Rightarrow f'(0)=0$ | $f(x)=x$ | §1.1.3 |
| 函数性质 | 判奇偶时忽略定义域对称条件 | $\ln x$、$\frac1{x-1}$ 的定义域不对称 | §1.1.1 |
| 极限 | 有界数列 $\Rightarrow$ 收敛 | $(-1)^n$，偶、奇子列极限不同 | §1.2 |
| 极限 | $a_n>0$ 时 $a_n\to0$ $\Rightarrow$ 部分和 $S_n$ 有界 | $a_n\equiv1$：收敛于 $1$，但 $S_n=n$ | §1.2 |
| 极限 | 无界 $\Rightarrow$ 趋于 $+\infty$ | $U_n=1+n$（$n$ 奇）、$1$（$n$ 偶）：无界，但偶数子列恒为 $1$ | §1.2 |
| 极限 | 无界 $\Rightarrow$ 是无穷大（$\lvert a_n\rvert\to\infty$） | $(-1)^nn$：无界，但偶子列 $+\infty$、奇子列 $-\infty$，$\lvert a_n\rvert$ 不趋于无穷 | §1.2 |
| 极限 | 有界 $\times$ 无界 $\Rightarrow$ 无界 | $(0,1)$ 上 $f(x)=x$、$g(x)=\frac1x$：$f$ 有界、$g$ 无界，乘积恒为 $1$ | §1.4 |
| 极限 | 和 / 积的极限存在 $\Rightarrow$ 各项极限存在 | $\sin\frac1x$ 与 $-\sin\frac1x$；$(-1)^n$ 与自身相乘 | §1.3 |
| 极限 | 外层收敛 $\Rightarrow$ 里层收敛 | $x_n=(-1)^n\frac{\pi}{2}$：$\cos x_n\to0$，$x_n$ 不收敛 | §1.3 |
| 极限 | 洛必达所得导数比值无极限 $\Rightarrow$ 原极限不存在 | $\frac{x+\sin x}{x}$，$x\to\infty$ | §1.5.3 |
| 极限 | 等价无穷小可在加减中逐项替换 | $3\sin x-\sin 3x$（逐项替换得 $3x-3x=0$，实为 $4x^3$）；$x-\tan x$ | §1.4 |
| 极限 | $\alpha\sim\beta\Rightarrow\alpha^2\sim\beta^2$ 的逆 | $\beta=-\alpha$：平方后等价，但 $\frac\alpha\beta\to-1$ | §1.4 |
| 极限 | $f=o(g)\Rightarrow f+g=o(g)$ 或 $fg=o(f^2)$ | $f=x^2,\ g=x$：$\frac{f+g}g\to1$，$\frac{fg}{f^2}=\frac1x\to\infty$ | §1.4 |
| 极限 | 收敛 $\Rightarrow$ 单调；无穷小之比必有极限 | $\frac{(-1)^n}{n}\to0$，但符号交替、不单调；与 $\frac1n$ 的比值是 $(-1)^n$，无极限，故既不同阶也不等价 | §1.4 |
| 极限 | 复合求极限可省"内层不取 $k$" | $g(x)\equiv k$ 而 $f(k)$ 无定义（$f(u)=\frac{u^2-1}{u-1}$、$k=1$）：$f(g(x))$ 处处无定义，极限不存在 | §1.3 |
| 极限 | 复合极限必等于外层极限 $\lim_{u\to k}f(u)$ | $f(u)=0\ (u\ne0)$、$f(0)=1$，$g(x)\equiv0$：复合恒为 $1$，而 $\lim_{u\to0}f(u)=0$ | §1.3 |
| 连续与区间 | 连续 $\Rightarrow$ 可导 | $\lvert x\rvert$ 在 $0$ | §2.1 |
| 连续与区间 | 开区间上连续且有界 $\Rightarrow$ 能取到最值 | $f(x)=x$ 在 $(0,1)$ | §1.6 |
| 连续与区间 | 零点定理缺连续 / 闭区间仍有零点 | $f(x)=\operatorname{sgn}x\ (x\ne0),\ f(0)=1$；$\frac1x$ 在 $(0,1)$ | §1.6 |
| 连续与区间 | 复合连续 $\Rightarrow$ 内层连续 | $g(x)=D(x)$（有理 $1$、无理 $0$），$f(u)\equiv1$：$f(g(x))\equiv1$ | §1.6 |
| 连续与区间 | 复合连续 + 内层连续 $\Rightarrow$ 外层连续 | $g(x)\equiv0$，$f(u)=D(u)$：复合恒为 $1$，而 $f$ 在 $0$ 处不连续 | §1.6 |
| 和与积 | 两个间断函数的和必间断 | $\operatorname{sgn}x+(-\operatorname{sgn}x)=0$ | §1.6 |
| 和与积 | 间断函数加连续函数必间断 | $\operatorname{sgn}x+x$ 在 $0$ | §1.6 |
| 和与积 | 间断函数乘连续函数必间断（因子在该点为零） | $\operatorname{sgn}x\cdot x=\lvert x\rvert$ | §1.6 |
| 和与积 | 连续非零因子能消掉间断 | $\operatorname{sgn}x\cdot 1$ 在 $0$ | §1.6 |
| 导数 | 非标准差商极限存在 $\Rightarrow$ 可导 | $\lvert x\rvert$ 配 $\frac{f(h^2)-f(0)}h$ 或 $\frac{f(1-\cos h)}{h^2}$ | §2.1.2 |
| 导数 | 缺基准点的极限存在 $\Rightarrow$ 可导 | $\lvert x\rvert$ 配 $\frac{f(h)-f(-h)}{2h}$（连续也救不回来）；$\frac{f(2h)-f(h)}h$ 的反例依赖不连续 | §2.1.2 |
| 导数 | $\frac{f(x)}{g(x)}\to0$ 且 $g$ 低阶 $\Rightarrow$ 可导 | $\lvert x\rvert^{2/3}$ 配 $g=x^{1/3}$；同一条件下 $\lvert x\rvert^{4/3}$ 却可导 | §2.1.3 |
| 导数 | $\lvert f\rvert$ 可导 $\Rightarrow f$ 可导 | 去掉连续性：$f=1\ (x\ge0)$、$-1\ (x<0)$，$\lvert f\rvert\equiv1$ 处处可导 | §2.1.2 |
| 导数 | $f$ 可导 $\Rightarrow f'$ 连续 | $x^\alpha\cos\frac1{x^\beta}$，$\alpha-\beta\le1$ 时 $f'$ 在 $0$ 振荡 | §2.1.2 |
| 导数 | 单点 $f'(x_0)>0$ $\Rightarrow$ $f$ 在 $x_0$ 某邻域内单调增 | $f=x+x^2\sin\frac1{x^2}$：$f'(0)=1>0$，但 $f'$ 在 $0$ 的任何邻域内都取负值，故邻域内不单调。单点导数正只说明"右边每点都高于 $f(x_0)$、左边每点都低于 $f(x_0)$"，管不了邻域里任取两点谁大谁小 | §2.1 |
| 导数 | 分段点两侧二阶导都是有限数 $\Rightarrow f''$ 存在 | 2023 数二 #5：左右二阶导为 $\frac29$ 与 $-2$ | §2.3 |
| 导数 | 两曲线斜率相等 $\Rightarrow$ 相切 | $y=x$ 与 $y=x+1$（平行不相交） | §2.1 |
| 导数 | 含 $\lvert x\rvert$ 的函数在 $0$ 处都不可导 | $\lvert x\rvert\sin\lvert x\rvert$、$\cos\lvert x\rvert$ 可导，只有 $\cos\sqrt{\lvert x\rvert}$ 不可导 | §2.1.2 |
| 导数 | 驻点 $\Rightarrow$ 极值点 | $x^3$ 在 $0$ | §2.5 |
| 导数 | 极值点 $\Rightarrow$ 可导 | $\lvert x\rvert$ 在 $0$ | §2.5 |
| 导数 | $f''(x_0)=0\Rightarrow x_0$ 是拐点 | $x^4$ 在 $0$ | §2.5 |
| 导数 | 拐点处 $f''$ 必存在 | $x^{1/3}$ 在 $0$（$f''$ 不存在，两侧仍变号） | §2.5 |
| 积分 | 可积 $\Rightarrow$ 有原函数 | $\operatorname{sgn}x$ 在 $[-1,1]$ | §3.2 |
| 积分 | 牛顿—莱布尼茨公式对任意被积函数可用 | $\int_{-1}^1\frac{dx}{x^2}$，$0$ 处无界 | §3.3.1 |
| 积分 | 被积函数无界 $\Rightarrow$ 积分发散 | $\int_0^1\frac{dx}{\sqrt{x}}=2$ | §3.3 |
| 多元 | 偏导数存在 $\Rightarrow$ 连续 | $\frac{xy}{x^2+y^2}$，原点补值为 $0$ | §4.2 |
| 多元 | 连续 $\Rightarrow$ 偏导数存在 | $\lvert x\rvert+\lvert y\rvert$ 在原点 | §4.2 |

和、积在同一点或不同点的判断见本表；导数差商各结构的具体反例见 §2.1.2。本表只作索引，不重复展开推导。

**下手顺序**（按构造成本从低到高，搜到就停）：

1. <span class="hl-green">初等函数库</span>：$x$、$x^2$、$\sin x$、$\tan x$、$\operatorname{arctan}x$、$e^x$、$\ln x$、$1/x$；
2. <span class="hl-green">章首特殊函数</span>：$\lvert x\rvert$、$\operatorname{sgn}x$、$[x]$、$\{x\}$；
3. <span class="hl-green">振荡型</span>：$\sin\frac1x$、$x\sin\frac1x$、$(-1)^n$；
4. <span class="hl-green">分段函数与单点改造</span>：左右各写一截；或 $f(x)\equiv c\ (x\ne x_0)$、$f(x_0)=d$——只改点值不改邻域，极限与积分值都不动，受影响的是函数值、连续、可导、介值前提（出口：可去间断、极限存在而不可导、端点同号无零点、单点造极值）；
5. <span class="hl-green">乘积 / 平移破坏</span>：周期 $\times$ 多项式、周期 $+$ 线性（样板：§1.1.3 例 1 的 $x\tan x$）；
6. <span class="hl-green">定义域 / 区间类型</span>：定义域不对称、开区间对闭区间、一点挖洞。

数二极少需要 Dirichlet；真要用，只取它两条性质——处处不连续，以及"套一个常值就变连续"（$f\equiv1$ 复合 $D$、$g\equiv0$ 复合 $D$ 都得恒 $1$，见本表"连续与区间"两行）。

**对着选项的口诀**：

- 推翻周期：乘一个 $x$，或加一个 $x$；
- 推翻单调：让函数过零变号，或分段先升后降；
- 推翻有界：往间断点或无穷远处走一列 $x_k$；
- 推翻极限存在：造两条路径（左右、奇偶项、$\sin\frac1x$ 的峰与谷）；
- 推翻连续：改单点函数值，或左右公式不同；
- 推翻奇偶：先动定义域；定义域对称再分段破坏 $f(-x)$。
