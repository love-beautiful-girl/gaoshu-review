// 高等数学习题精选精解（专科版）第二版 · 第三章 积分学 · 第二节 定积分（下）
// PDF P105–P118 · 教材 P101–P114 · 广义积分与定积分应用核心内容 + 18 个题型 + 77 道习题精解（Q[127]–Q[203]，全部经 SymPy 核验）

window.CHAPTER_PARTS = window.CHAPTER_PARTS || {};
window.CHAPTER_PARTS["ch3b2"] = {
  chapterId: 3,
  chapterTitle: "第三章 积分学",
  chapterShort: "积分学",
  pages: "P77–P124",
  sections: [
    { id: 2, name: "第二节 定积分", short: "二·定积分", pages: "P86–P114" }
  ],
  types: [
    { id: 151, sec: 2, name: "利用定积分换元法计算定积分" },
    { id: 152, sec: 2, name: "利用定积分换元法证明等式" },
    { id: 153, sec: 2, name: "利用定积分分部积分法计算定积分" },
    { id: 154, sec: 2, name: "被积函数中含有变上、下限的定积分计算" },
    { id: 155, sec: 2, name: "利用分部积分法证明等式" },
    { id: 156, sec: 2, name: "有关定积分计算的综合题" },
    { id: 157, sec: 2, name: "有关无穷区间上广义积分的定义" },
    { id: 158, sec: 2, name: "利用换元法计算无穷区间上广义积分" },
    { id: 159, sec: 2, name: "利用分部积分法计算无穷区间上广义积分" },
    { id: 160, sec: 2, name: "利用有理函数的积分计算无穷区间上广义积分" },
    { id: 161, sec: 2, name: "有关无穷区间上广义积分的最值问题" },
    { id: 162, sec: 2, name: "有关无界函数广义积分的定义" },
    { id: 163, sec: 2, name: "利用换元法计算无界函数广义积分" },
    { id: 164, sec: 2, name: "直角坐标系下利用定积分求平面图形的面积" },
    { id: 165, sec: 2, name: "与平面图形面积有关的应用题" },
    { id: 166, sec: 2, name: "绕坐标轴旋转所得旋转体体积的计算" },
    { id: 167, sec: 2, name: "用广义积分表示平面图形的面积与旋转体体积" },
    { id: 168, sec: 2, name: "与旋转体体积有关的应用题" }
  ],
  notes: [
    {
      sec: 2,
      title: "四、广义积分（反常积分）",
      subtitle: "教材 P104–P105",
      html: `
        <div class="formula-grid">
          <div class="formula-item">
            <h4>1. 无穷区间上的广义积分</h4>
            <p>设 $f(x)$ 在 $[a,+\\infty)$ 上有定义，在任意 $[a,b]$ 上可积，则定义：</p>
            <p><span class="cloze">$\\int_a^{+\\infty} f(x)\\mathrm{d}x = \\lim_{b\\to+\\infty}\\int_a^b f(x)\\mathrm{d}x$</span></p>
            <p>类似地：$\\int_{-\\infty}^b f(x)\\mathrm{d}x = \\lim_{a\\to-\\infty}\\int_a^b f(x)\\mathrm{d}x$；</p>
            <p>$\\int_{-\\infty}^{+\\infty} f(x)\\mathrm{d}x = \\int_{-\\infty}^c f(x)\\mathrm{d}x + \\int_c^{+\\infty} f(x)\\mathrm{d}x$（<strong>两极限必须同时存在</strong>才收敛！）。</p>
          </div>
          <div class="formula-item">
            <h4>2. 无界函数的广义积分（瑕积分）</h4>
            <p><strong>瑕点：</strong>若 $f(x)$ 在点 $a$ 的任一邻域内都无界，称 $a$ 为 $f(x)$ 的<strong>瑕点</strong>（无界间断点）。</p>
            <p>① 左端点 $a$ 为瑕点：<span class="cloze">$\\int_a^b f(x)\\mathrm{d}x = \\lim_{t\\to a^+}\\int_t^b f(x)\\mathrm{d}x$</span></p>
            <p>② 右端点 $b$ 为瑕点：<span class="cloze">$\\int_a^b f(x)\\mathrm{d}x = \\lim_{t\\to b^-}\\int_a^t f(x)\\mathrm{d}x$</span></p>
            <p>③ 区间内点 $c\\in(a,b)$ 为瑕点：必须拆为 $\\int_a^c + \\int_c^b$，<strong>两侧极限同时存在</strong>才收敛！</p>
          </div>
        </div>
        <div class="note-callout">
          <strong>两大必背 $p$-积分判别尺：</strong><br>
          ① 无穷限 $\\int_a^{+\\infty}\\dfrac{\\mathrm{d}x}{x^p}\\;(a\\gt 0)$：<span class="cloze">$p\\gt 1$ 收敛，$p\\le 1$ 发散</span>（次方越大衰减越快，越容易收敛）；<br>
          ② 有限瑕点 $\\int_a^b\\dfrac{\\mathrm{d}x}{(x-a)^p}$：<span class="cloze">$p\\lt 1$ 收敛，$p\\ge 1$ 发散</span>（次方越小发散越慢，越容易收敛）。<br>
          <strong>考场避坑：</strong>遇到区间内部有瑕点（如 $\\int_{\\sqrt{5}}^5\\frac{x}{\\sqrt{|x^2-9|}}\\mathrm{d}x$ 在 $x=3$ 无界），务必先在瑕点处分段！
        </div>
      `
    },
    {
      sec: 2,
      title: "五、定积分的应用（面积与旋转体体积）",
      subtitle: "教材 P107–P108",
      html: `
        <div class="formula-grid">
          <div class="formula-item">
            <h4>1. 平面图形的面积</h4>
            <p><strong>① $X$ 型区域：</strong>由 $y=f_1(x),\\;y=f_2(x)\\;(f_1\\le f_2)$ 与 $x=a,\\;x=b$ 围成：</p>
            <p><span class="cloze">$A = \\int_a^b [f_2(x) - f_1(x)]\\mathrm{d}x$</span>（上减下）</p>
            <p><strong>② $Y$ 型区域：</strong>由 $x=g_1(y),\\;x=g_2(y)\\;(g_1\\le g_2)$ 与 $y=c,\\;y=d$ 围成：</p>
            <p><span class="cloze">$A = \\int_c^d [g_2(y) - g_1(y)]\\mathrm{d}y$</span>（右减左）</p>
          </div>
          <div class="formula-item">
            <h4>2. 旋转体的体积</h4>
            <p><strong>① 绕 $x$ 轴旋转：</strong>由 $y=f(x),\\;x=a,\\;x=b$ 及 $x$ 轴围成：</p>
            <p><span class="cloze">$V_x = \\pi\\int_a^b y^2\\mathrm{d}x = \\pi\\int_a^b f^2(x)\\mathrm{d}x$</span></p>
            <p><strong>② 绕 $y$ 轴旋转（圆盘法）：</strong>由 $x=g(y),\\;y=c,\\;y=d$ 及 $y$ 轴围成：</p>
            <p><span class="cloze">$V_y = \\pi\\int_c^d x^2\\mathrm{d}y = \\pi\\int_c^d g^2(y)\\mathrm{d}y$</span></p>
            <p><strong>③ 绕 $y$ 轴旋转（柱壳法，免反解 $x$！）：</strong>$V_y = 2\\pi\\int_a^b x|f(x)|\\mathrm{d}x\\;(0\\le a\\lt b)$。</p>
          </div>
        </div>
        <div class="note-callout">
          <strong>解题黄金流程：</strong>① 先画草图并求曲线交点；② 看曲线是否穿越坐标轴（有正有负必加绝对值分段积分）；③ 选 $X$ 型或 $Y$ 型以「不分段或少分段」为优；④ 旋转体若由两条曲线围成，绕 $x$ 轴是 $\\pi\\int_a^b(y_{\\text{外}}^2 - y_{\\text{内}}^2)\\mathrm{d}x$（<strong>先平方再相减</strong>，切勿写成 $(y_2-y_1)^2$！）。补充：旋转体侧面积 $S_x = 2\\pi\\int y\\,\\mathrm{d}s$，其中弧微分 $\\mathrm{d}s = \\sqrt{1+(y')^2}\\mathrm{d}x = \\sqrt{(x')^2+(y')^2}\\mathrm{d}t$。
        </div>
      `
    }
  ],
  knowledgeCards: [
    {
      id: "ch3b2_parts_def",
      title: "定积分分部积分法与「先代边界」技巧",
      keywords: ["分部积分", "f''", "f'", "\\arcsin", "\\ln"],
      summary: "定积分分部积分要同步带上下限，且遇到抽象函数导数必把高阶导数凑进 dv",
      html: `
        <p><strong>公式：</strong>$\\int_a^b u\\,\\mathrm{d}v = \\big[uv\\big]_a^b - \\int_a^b v\\,\\mathrm{d}u$。</p>
        <p><strong>三大高频题型：</strong><br>
          ① <strong>具体函数</strong>：依然遵循「反对幂指三」选 $u$；<br>
          ② <strong>抽象函数含 $f'(x)$ 或 $f''(x)$</strong>（如 $\\int_0^1 x f''(x)\\mathrm{d}x$）：把 $f''(x)\\mathrm{d}x$ 凑成 $\\mathrm{d}f'(x)$，把幂函数留作 $u$，每做一次降一阶导数；<br>
          ③ <strong>已知 $f(x)$ 的原函数 $F(x)$</strong>（如 [136]）：先把 $f'(x)\\mathrm{d}x = \\mathrm{d}f(x)$，再把 $f(x)\\mathrm{d}x = \\mathrm{d}F(x)$，连做两步就能彻底消掉未知函数！</p>
        <div class="kc-example">贴士：每次算出 $\\big[uv\\big]_a^b$ 就立刻代入上下限化简，常常出现 $0$ 直接消掉一大坨！</div>
      `
    },
    {
      id: "ch3b2_var_limit",
      title: "被积函数含变限积分的双重处理策略",
      keywords: ["变上限", "变限积分", "\\int_1^x", "\\int_0^x"],
      summary: "把变限积分整体当成 u 做分部积分，求导瞬间把内层积分号脱掉",
      html: `
        <p><strong>① 外层积分套内层变限积分</strong>（如 $\\int_0^1 x f(x)\\mathrm{d}x$，其中 $f(x)=\\int_1^{x^2}\\frac{\\sin t}{t}\\mathrm{d}t$）：<br>
          千万别试图先积出 $f(x)$（往往积不出来！）。直接把外层的 $x\\mathrm{d}x$ 凑成 $\\mathrm{d}\\left(\\frac{1}{2}x^2\\right)$，将 $f(x)$ 留作 $u$ 做分部积分：一求导 $f'(x)$ 就把内层积分号脱掉了，而且边界项 $\\big[\\frac{1}{2}x^2 f(x)\\big]_0^1$ 在 $x=0$ 和 $x=1$ 处都正好为 $0$！</p>
        <p><strong>② 变限积分内含 $f(2x-t)$</strong>（如 [142]）：<br>
          先换元 $u=2x-t$ 把 $x$ 从 $f$ 里面「请」出来，拆成不含 $x$ 的纯积分乘以 $x$ 的多项式，再两边对 $x$ 求导！</p>
      `
    },
    {
      id: "ch3b2_improper_inf",
      title: "无穷限广义积分与 $p$-积分秒杀判别法",
      keywords: ["广义积分", "反常积分", "收敛", "发散", "+\\infty"],
      summary: "无穷限看衰减速度：指数最快、幂次 p>1 次之、对数最慢；1/(x(ln x)^p) 换元秒变 p-积分",
      html: `
        <p><strong>① 衰减速度天梯（$x\\to+\\infty$）：</strong><br>
          $e^{-ax^2} \\gg e^{-ax} \\gg x^{-p}\\;(p\\gt 1) \\gg x^{-1} \\gg (x\\ln x)^{-1}$。<br>
          只要分子是多项式、分母带指数 $e^{ax}\\;(a\\gt 0)$，在 $[a,+\\infty)$ 上必收敛！</p>
        <p><strong>② 对数族 $\\int_e^{+\\infty}\\dfrac{\\mathrm{d}x}{x(\\ln x)^p}$：</strong><br>
          令 $u=\\ln x$，直接变成 $\\int_1^{+\\infty}\\dfrac{\\mathrm{d}u}{u^p}$！所以<strong>同样是 $p\\gt 1$ 收敛，$p\\le 1$ 发散</strong>。</p>
        <div class="kc-example">避坑：$\\int_{-\\infty}^{+\\infty} f(x)\\mathrm{d}x$ 即使 $f(x)$ 是奇函数，也不能说它等于 $0$！必须先判断 $\\int_0^{+\\infty} f(x)\\mathrm{d}x$ 单独收敛才行。</div>
      `
    },
    {
      id: "ch3b2_improper_unb",
      title: "无界函数广义积分（瑕积分）避坑指南",
      keywords: ["瑕点", "瑕积分", "无界", "绝对值"],
      summary: "先找分母为零或对数趋于无穷的点，再在瑕点处拆开并比较 (x-a)^p 的幂次",
      html: `
        <p><strong>第一步：扫描全区间找所有瑕点！</strong><br>
          不要只看端点，更要看区间<strong>内部</strong>有没有让分母为 $0$ 的点（例如 [172] 中 $x=3\\in(\\sqrt{5},5)$，[171] 中端点 $x=0$ 和 $x=1$ 都是潜在瑕点）。</p>
        <p><strong>第二步：等价无穷大 + 瑕积分 $p$-判别尺：</strong><br>
          在瑕点 $a$ 附近，若 $|f(x)|\\sim \\dfrac{C}{|x-a|^p}$，则 <strong>$p\\lt 1$ 收敛，$p\\ge 1$ 发散</strong>！<br>
          特别地，对于 $\\int_0^1 \\frac{\\ln x}{x^p}\\mathrm{d}x$：$\\ln x$ 的发散速度慢于任何负幂 $x^{-\\varepsilon}$，所以依然是 $p\\lt 1$ 收敛，$p\\ge 1$ 发散（$p=1$ 时原函数为 $\\frac{1}{2}\\ln^2 x\\to+\\infty$ 发散）。</p>
      `
    },
    {
      id: "ch3b2_area",
      title: "定积分求平面图形面积：画图、定型、去绝对值",
      keywords: ["平面图形", "面积", "切线", "围成"],
      summary: "求交点定上下限，谁在上面谁减谁，穿轴区域必分段",
      html: `
        <p><strong>① 核心口诀：</strong><br>
          • 选 $x$ 作积分变量（竖条）：$\\int_a^b (y_{\\text{上}} - y_{\\text{下}})\\mathrm{d}x$；<br>
          • 选 $y$ 作积分变量（横条）：$\\int_c^d (x_{\\text{右}} - x_{\\text{左}})\\mathrm{d}y$。</p>
        <p><strong>② 常见提速技巧：</strong><br>
          • 遇到直线/切线围成的三角形或梯形部分，直接用小学几何公式 $\\frac{1}{2}\\text{底}\\times\\text{高}$ 减去或加上曲边面积，比硬积直线快得多！<br>
          • 抛物线 $y=px^2+qx\\;(p\\lt 0)$ 与 $x$ 轴围成的拱形面积有万能结论 $S=\\dfrac{|p|}{6}(x_2-x_1)^3$，考场可用来验算！</p>
      `
    },
    {
      id: "ch3b2_volume",
      title: "旋转体体积两大神器（圆盘法 & 柱壳法）与表面积",
      keywords: ["旋转体", "体积", "绕 x 轴", "绕 y 轴", "表面积"],
      summary: "绕 x 轴首选圆盘/垫片法，绕 y 轴若难反解 x 就用柱壳法 2π∫xy dx，切记外圆平方减内圆平方",
      html: `
        <p><strong>① 圆盘 / 垫片法（垂直于旋转轴切片）：</strong><br>
          • 绕 $x$ 轴：$V_x = \\pi\\int_a^b \\big(y_{\\text{外}}^2 - y_{\\text{内}}^2\\big)\\mathrm{d}x$；<br>
          • 绕 $y$ 轴：$V_y = \\pi\\int_c^d \\big(x_{\\text{外}}^2 - x_{\\text{内}}^2\\big)\\mathrm{d}y$。</p>
        <p><strong>② 柱壳法（平行于旋转轴剥洋葱，绕 $y$ 轴神技！）：</strong><br>
          当区域表示为 $y_1(x)\\le y\\le y_2(x)\\;(0\\le a\\le x\\le b)$ 时，绕 $y$ 轴旋转的体积直接写：<br>
          $V_y = 2\\pi\\int_a^b x\\big[y_2(x)-y_1(x)\\big]\\mathrm{d}x$，完全免去反解 $x(y)$ 和分段的烦恼！（如 [187]、[193]、[194]）</p>
        <p><strong>③ 旋转体侧面积（拓展必会，见 [196]）：</strong><br>
          绕 $x$ 轴：$S_x = 2\\pi\\int y\\,\\mathrm{d}s$，参数方程下 $\\mathrm{d}s = \\sqrt{[x'(t)]^2+[y'(t)]^2}\\mathrm{d}t$。</p>
        <div class="kc-example">避坑警告：两曲线围成区域绕 $x$ 轴旋转时，体积是 $\\pi\\int(y_2^2-y_1^2)\\mathrm{d}x$，<strong>绝不是</strong> $\\pi\\int(y_2-y_1)^2\\mathrm{d}x$！另外，直线段绕轴旋转就是圆锥/圆台，直接用 $\\frac{1}{3}\\pi r^2 h$ 更省时！</div>
      `
    }
  ],
  tutorSteps: {
    131: [
      { t: "为什么这类题能把被积函数里的 $x$ 消掉？", c: "观察区间 $[0,\\pi]$ 和 $\\sin x$：区间中点是 $\\frac{\\pi}{2}$，而且 $\\sin(\\pi - x) = \\sin x$ 保持不变！这就是「区间再现换元」的黄金信号。" },
      { t: "令 $t = \\pi - x$（换元必换限！）", c: "当 $x=0$ 时 $t=\\pi$；当 $x=\\pi$ 时 $t=0$；$\\mathrm{d}x = -\\mathrm{d}t$。<br>记 $I = \\int_0^\\pi x f(\\sin x)\\mathrm{d}x$，代入得：$$I = \\int_\\pi^0 (\\pi - t)f(\\sin(\\pi-t))(-\\mathrm{d}t) = \\int_0^\\pi (\\pi - t)f(\\sin t)\\mathrm{d}t$$" },
      { t: "拆开积分，利用定积分与变量字母无关移项", c: "$$I = \\pi\\int_0^\\pi f(\\sin t)\\mathrm{d}t - \\int_0^\\pi t f(\\sin t)\\mathrm{d}t = \\pi\\int_0^\\pi f(\\sin x)\\mathrm{d}x - I$$移项得 $2I = \\pi\\int_0^\\pi f(\\sin x)\\mathrm{d}x$，即 $I = \\dfrac{\\pi}{2}\\int_0^\\pi f(\\sin x)\\mathrm{d}x$！（顺便记住这个万能公式，[134] 可直接秒杀！）" }
    ],
    142: [
      { t: "先除掉藏在 $f(2x-t)$ 里面的 $x$", c: "等式左边是 $\\int_0^x t f(2x-t)\\mathrm{d}t$，积分变量是 $t$，但 $f$ 里面混着 $x$，<strong>不能直接对 $x$ 求导！</strong><br>立刻作换元 $u = 2x - t$：则 $t = 2x - u$，$\\mathrm{d}t = -\\mathrm{d}u$；当 $t=0$ 时 $u=2x$，当 $t=x$ 时 $u=x$。" },
      { t: "把 $x$ 提到积分号外面", c: "$$\\text{左边} = \\int_{2x}^x (2x-u)f(u)(-\\mathrm{d}u) = 2x\\int_x^{2x} f(u)\\mathrm{d}u - \\int_x^{2x} u f(u)\\mathrm{d}u$$现在两个积分里都不含 $x$ 了，只出现在上下限！" },
      { t: "等式两边同时对 $x$ 求导，奇迹抵消！", c: "左边求导：<br>$2\\int_x^{2x} f(u)\\mathrm{d}u + 2x[2f(2x)-f(x)] - [2x\\cdot f(2x)\\cdot 2 - x f(x)] = 2\\int_x^{2x} f(u)\\mathrm{d}u - x f(x)$。<br>（看！含 $f(2x)$ 的项 $+4xf(2x)$ 和 $-4xf(2x)$ 完美抵消了！）<br>右边求导：$\\left(\\frac{1}{2}\\arctan x^2\\right)' = \\dfrac{x}{1+x^4}$。" },
      { t: "代入 $x=1$ 一秒出答案", c: "令 $x=1$：$2\\int_1^2 f(u)\\mathrm{d}u - 1\\cdot f(1) = \\dfrac{1}{1+1} = \\dfrac{1}{2}$。<br>已知 $f(1)=1$，故 $2\\int_1^2 f(x)\\mathrm{d}x = \\dfrac{3}{2} \\Rightarrow \\int_1^2 f(x)\\mathrm{d}x = \\dfrac{3}{4}$！" }
    ],
    148: [
      { t: "见到绝对值积分，先看分界点 $t=x$ 在不在 $[0,1]$ 里！", c: "积分区间是 $t\\in[0,1]$，已知 $x\\gt 0$，所以要分两种情况讨论 $x$ 与 $1$ 的大小关系：<br>• 情况①：$0\\lt x\\le 1$，分界点 $t=x$ 落在区间内，必须拆成 $\\int_0^x + \\int_x^1$；<br>• 情况②：$x\\gt 1$，整个区间上恒有 $t^2\\lt x^2$，绝对值直接去掉变 $x^2-t^2$！" },
      { t: "分别算出分段表达式并求导", c: "• $0\\lt x\\le 1$：$f(x) = \\int_0^x(x^2-t^2)\\mathrm{d}t + \\int_x^1(t^2-x^2)\\mathrm{d}t = \\dfrac{4}{3}x^3 - x^2 + \\dfrac{1}{3}$，故 $f'(x) = 4x^2 - 2x$；<br>• $x\\gt 1$：$f(x) = \\int_0^1(x^2-t^2)\\mathrm{d}t = x^2 - \\dfrac{1}{3}$，故 $f'(x) = 2x$。<br>验证分界点 $x=1$ 处左右导数：$f'_-(1)=4-2=2$，$f'_+(1)=2$，所以 $x=1$ 处可导，$f'(1)=2$！" },
      { t: "找驻点判断单调性，求最小值", c: "令 $f'(x)=0$，在 $(0,+\\infty)$ 内唯一驻点为 $x=\\dfrac{1}{2}$。<br>• $0\\lt x\\lt \\frac{1}{2}$ 时 $f'(x)\\lt 0$（单调减）；<br>• $x\\gt \\frac{1}{2}$ 时 $f'(x)\\gt 0$（单调增）。<br>故最小值在 $x=\\dfrac{1}{2}$ 处取得，$f\\left(\\dfrac{1}{2}\\right) = \\dfrac{4}{3}\\cdot\\dfrac{1}{8} - \\dfrac{1}{4} + \\dfrac{1}{3} = \\dfrac{1}{4}$！" }
    ],
    163: [
      { t: "左右分开算：先用重要极限搞定左边", c: "左边是 $1^\\infty$ 型极限：<br>$$\\lim_{x\\to\\infty}\\left(\\frac{x-a}{x+a}\\right)^x = \\lim_{x\\to\\infty}\\left(1 + \\frac{-2a}{x+a}\\right)^x = e^{\\lim_{x\\to\\infty}\\frac{-2ax}{x+a}} = e^{-2a}$$" },
      { t: "右边用两次分部积分算出无穷限广义积分", c: "把 $e^{-2x}\\mathrm{d}x = -\\frac{1}{2}\\mathrm{d}(e^{-2x})$：<br>$$\\int_a^{+\\infty} 4x^2 e^{-2x}\\mathrm{d}x = \\Big[-2x^2 e^{-2x}\\Big]_a^{+\\infty} + 4\\int_a^{+\\infty} x e^{-2x}\\mathrm{d}x$$再做一次分部积分：$$= 2a^2 e^{-2a} + \\Big[-2x e^{-2x}\\Big]_a^{+\\infty} + 2\\int_a^{+\\infty} e^{-2x}\\mathrm{d}x = (2a^2+2a+1)e^{-2a}$$（注：$\\lim_{x\\to+\\infty}x^k e^{-2x}=0$，上限全为 $0$！）" },
      { t: "建立方程，千万别漏掉第二个根！", c: "由 $e^{-2a} = (2a^2+2a+1)e^{-2a}$，消去恒正的 $e^{-2a}$ 得：$2a^2+2a=0 \\Rightarrow 2a(a+1)=0$。<br>解得 <strong>$a=0$ 或 $a=-1$</strong>（两个值都满足题意，考场最易漏写 $a=-1$！）。" }
    ],
    171: [
      { t: "火眼金睛找瑕点：区间两端都要查！", c: "积分区间 $[0,1]$ 上，被积函数 $\\dfrac{\\ln x}{x^p(1-x)^{1-p}}$ 在 $x=0$（有 $\\ln x$ 和 $x^p$）与 $x=1$（有 $(1-x)^{1-p}$）两处都可能是瑕点！<br>所以必须拆成 $\\int_0^{1/2} + \\int_{1/2}^1$，<strong>两端都收敛才算收敛！</strong>" },
      { t: "先看左端 $x\\to 0^+$", c: "当 $x\\to 0^+$ 时，$(1-x)^{1-p}\\to 1$，被积函数等价于 $\\dfrac{\\ln x}{x^p}$。<br>回顾经典结论：$\\int_0^{1/2}\\dfrac{\\ln x}{x^p}\\mathrm{d}x$ 收敛的充要条件是 <strong>$p\\lt 1$</strong>（当 $p=1$ 时 $\\int \\frac{\\ln x}{x}\\mathrm{d}x = \\frac{1}{2}\\ln^2 x$ 在 $0^+$ 发散！）。" },
      { t: "再看右端 $x\\to 1^-$（等价无穷小秒杀！）", c: "当 $x\\to 1^-$ 时，$x^p\\to 1$，而 $\\ln x = \\ln[1-(1-x)] \\sim -(1-x)$！<br>于是被积函数等价于：$$\\frac{-(1-x)}{(1-x)^{1-p}} = -\\frac{1}{(1-x)^{-p}}$$套用有限瑕点 $p$-判别尺：收敛 $\\iff -p\\lt 1 \\iff$ <strong>$p\\gt -1$</strong>！" },
      { t: "取交集得出最终范围", c: "同时满足 $p\\lt 1$ 与 $p\\gt -1$，得 <strong>$-1\\lt p\\lt 1$</strong>，选 <strong>A</strong>！" }
    ],
    182: [
      { t: "设切点 $(x_0, y_0)$，把 $p, q$ 都用单个参数 $x_0$ 表示！", c: "切点在第一象限且在直线 $x+y=5$ 上，故 $0\\lt x_0\\lt 5$，$y_0 = 5-x_0$。<br>由相切的两个条件（函数值相等 + 导数相等）：<br>① $p x_0^2 + q x_0 = 5 - x_0$；<br>② $2p x_0 + q = -1 \\Rightarrow q = -1 - 2p x_0$。<br>把②代入①：$-p x_0^2 - x_0 = 5 - x_0 \\Rightarrow p = -\\dfrac{5}{x_0^2}$，进而 $q = \\dfrac{10}{x_0} - 1$！" },
      { t: "求抛物线与 $x$ 轴围成的面积 $S(x_0)$", c: "抛物线 $y=x(px+q)$ 与 $x$ 轴交于 $x=0$ 和 $x=-\\dfrac{q}{p}$。<br>$$S = \\int_0^{-q/p}(px^2+qx)\\mathrm{d}x = \\frac{q^3}{6p^2} = \\frac{(10-x_0)^3 / x_0^3}{6\\cdot 25 / x_0^4} = \\frac{x_0(10-x_0)^3}{150}$$" },
      { t: "求导找最大值点", c: "$S'(x_0) = \\dfrac{(10-x_0)^3 - 3x_0(10-x_0)^2}{150} = \\dfrac{(10-x_0)^2(10-4x_0)}{150}$。<br>在 $(0,5)$ 内令 $S'(x_0)=0$ 得唯一驻点 $x_0 = \\dfrac{5}{2}$（左侧 $S'\\gt 0$，右侧 $S'\\lt 0$，为极大值即最大值！）。" },
      { t: "回代算 $p, q$ 和 $S_{\\max}$", c: "• $p = -\\dfrac{5}{(5/2)^2} = -\\dfrac{4}{5}$；<br>• $q = \\dfrac{10}{5/2} - 1 = 3$；<br>• $S_{\\max} = \\dfrac{\\frac{5}{2}\\cdot\\left(\\frac{15}{2}\\right)^3}{150} = \\dfrac{225}{32}$！" }
    ],
    191: [
      { t: "先确定切点 $A$ 与交点 $B$ 的坐标", c: "设切点 $A(a, \\ln a)$，切线方程为 $y - \\ln a = \\dfrac{1}{a}(x-a)$。<br>因切线过点 $(0,1)$，代入得 $1 - \\ln a = -1 \\Rightarrow \\ln a = 2 \\Rightarrow a = e^2$，故 <strong>$A(e^2, 2)$</strong>。<br>又 $y=\\ln x$ 与 $x$ 轴交于 <strong>$B(1,0)$</strong>。" },
      { t: "用「曲边面积 − 三角形」轻松算面积 $S$", c: "因为 $y=\\ln x$ 上凸，在 $[1, e^2]$ 上曲线位于弦 $AB$ 上方！<br>区域 $D$ 面积 $=$ 曲边梯形面积 $-$ 直角三角形面积：<br>$$S = \\int_1^{e^2}\\ln x\\,\\mathrm{d}x - \\frac{1}{2}(e^2-1)\\cdot 2 = \\big[x\\ln x - x\\big]_1^{e^2} - (e^2-1) = (e^2+1) - (e^2-1) = 2$$" },
      { t: "用「曲边旋转体 − 圆锥」算旋转体体积 $V$", c: "弦 $AB$ 绕 $x$ 轴转出的是底面半径 $r=2$、高 $h=e^2-1$ 的圆锥，体积为 $\\dfrac{1}{3}\\pi r^2 h = \\dfrac{4}{3}\\pi(e^2-1)$！<br>而 $\\int_1^{e^2}(\\ln x)^2\\mathrm{d}x = \\big[x(\\ln x)^2 - 2x\\ln x + 2x\\big]_1^{e^2} = 2e^2 - 2$。<br>故 $V = \\pi(2e^2-2) - \\dfrac{4}{3}\\pi(e^2-1) = \\dfrac{2}{3}\\pi(e^2-1)$！" }
    ],
    196: [
      { t: "先搞清楚两个图形谁在外面、谁在里面", c: "圆弧 $y=\\sqrt{1-x^2}$ 与星形线 $x=\\cos^3 t,\\;y=\\sin^3 t$ 在第一象限有相同的两个端点 $(1,0)$ 和 $(0,1)$。<br>由于 $x^2+y^2 = \\cos^6 t + \\sin^6 t \\le \\cos^2 t + \\sin^2 t = 1$，所以星形线完全位于圆弧<strong>内侧</strong>！" },
      { t: "算旋转体体积：半球减去星形线旋转体", c: "• 半径 $1$ 的半球体积：$V_{\\text{球}} = \\dfrac{2}{3}\\pi$；<br>• 星形线绕 $x$ 轴旋转体体积（$x$ 从 $0$ 到 $1$ 对应 $t$ 从 $\\frac{\\pi}{2}$ 到 $0$）：<br>$$V_{\\text{星}} = \\pi\\int_0^1 y^2\\mathrm{d}x = \\pi\\int_{\\frac{\\pi}{2}}^0 \\sin^6 t\\cdot(-3\\cos^2 t\\sin t)\\mathrm{d}t = 3\\pi\\int_0^{\\frac{\\pi}{2}}(\\sin^7 t - \\sin^9 t)\\mathrm{d}t$$用华里士公式：$3\\pi\\left(\\frac{6\\cdot 4\\cdot 2}{7\\cdot 5\\cdot 3} - \\frac{8\\cdot 6\\cdot 4\\cdot 2}{9\\cdot 7\\cdot 5\\cdot 3}\\right) = \\dfrac{16}{105}\\pi$。<br>故 $V = \\dfrac{2}{3}\\pi - \\dfrac{16}{105}\\pi = \\dfrac{18}{35}\\pi$！" },
      { t: "算旋转体表面积：半球面 + 星形线内表面（注意是相加！）", c: "旋转后表面由外侧半球面和内侧星形线旋转面两部分共同构成，所以表面积是<strong>相加</strong>！<br>• 外侧半球面面积：$S_{\\text{球}} = 2\\pi\\cdot 1^2 = 2\\pi$；<br>• 星形线弧微分：$\\mathrm{d}s = \\sqrt{(-3\\cos^2 t\\sin t)^2+(3\\sin^2 t\\cos t)^2}\\mathrm{d}t = 3\\sin t\\cos t\\,\\mathrm{d}t$；<br>• 内侧面积：$S_{\\text{星}} = 2\\pi\\int_0^{\\frac{\\pi}{2}} \\sin^3 t\\cdot 3\\sin t\\cos t\\,\\mathrm{d}t = 6\\pi\\int_0^{\\frac{\\pi}{2}}\\sin^4 t\\,\\mathrm{d}(\\sin t) = \\dfrac{6}{5}\\pi$。<br>总表面积 $S = 2\\pi + \\dfrac{6}{5}\\pi = \\dfrac{16}{5}\\pi$！" }
    ]
  },
  questions: [
    // ==================== 题型 28（续）：利用定积分换元法计算定积分 ====================
    {
      id: 127, sec: 2, typeId: 151, page: 101, kind: "solve", diff: 2, tags: ["技巧题"],
      prompt: "求定积分 $\\displaystyle\\int_0^1 x(1-x^4)^{\\frac{3}{2}}\\mathrm{d}x$。",
      answer: "$\\dfrac{3\\pi}{32}$",
      hint: "先令 $u=x^2$ 将 $x\\mathrm{d}x$ 凑成 $\\frac{1}{2}\\mathrm{d}u$，化为 $\\frac{1}{2}\\int_0^1 (1-u^2)^{\\frac{3}{2}}\\mathrm{d}u$，再作三角代换 $u=\\sin t$。",
      solution: "令 $u=x^2$，则 $x\\mathrm{d}x = \\dfrac{1}{2}\\mathrm{d}u$；当 $x=0$ 时 $u=0$，当 $x=1$ 时 $u=1$。<br>原式 $= \\dfrac{1}{2}\\int_0^1 (1-u^2)^{\\frac{3}{2}}\\mathrm{d}u$。<br>再令 $u=\\sin t\\;\\left(0\\le t\\le\\dfrac{\\pi}{2}\\right)$，则 $\\mathrm{d}u=\\cos t\\,\\mathrm{d}t$，$(1-u^2)^{\\frac{3}{2}}=\\cos^3 t$。<br>于是原式 $= \\dfrac{1}{2}\\int_0^{\\frac{\\pi}{2}} \\cos^4 t\\,\\mathrm{d}t = \\dfrac{1}{2}\\cdot\\dfrac{3}{4}\\cdot\\dfrac{1}{2}\\cdot\\dfrac{\\pi}{2} = \\dfrac{3\\pi}{32}$。",
      keyPoint: "两步换元配合华里士（点火）公式 $\\int_0^{\\frac{\\pi}{2}}\\cos^4 t\\,\\mathrm{d}t = \\frac{3}{4}\\cdot\\frac{1}{2}\\cdot\\frac{\\pi}{2}$ 最为快捷。"
    },
    {
      id: 128, sec: 2, typeId: 151, page: 101, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "$\\displaystyle\\int_0^1 \\sqrt{2x-x^2}\\,\\mathrm{d}x = \\underline{\\qquad}$。",
      answer: "$\\dfrac{\\pi}{4}$",
      hint: "配方 $2x-x^2 = 1-(x-1)^2$，可结合几何意义（四分之一单位圆面积）或三角代换秒解。",
      solution: "<strong>方法一（几何意义秒解）：</strong>$y=\\sqrt{2x-x^2}$ 即 $(x-1)^2+y^2=1\\;(y\\ge 0)$，表示圆心在 $(1,0)$、半径为 $1$ 的上半圆。积分区间 $[0,1]$ 对应其左半部分，即半径为 $1$ 的四分之一圆，面积为 $\\dfrac{1}{4}\\pi\\cdot 1^2 = \\dfrac{\\pi}{4}$。<br><strong>方法二（三角换元）：</strong>配方得 $\\int_0^1\\sqrt{1-(x-1)^2}\\mathrm{d}x$，令 $x-1=\\sin t$，得 $\\int_{-\\frac{\\pi}{2}}^0\\cos^2 t\\,\\mathrm{d}t = \\dfrac{1}{2}\\cdot\\dfrac{\\pi}{2} = \\dfrac{\\pi}{4}$。",
      keyPoint: "见到 $\\sqrt{2ax-x^2}$ 立刻配方为 $\\sqrt{a^2-(x-a)^2}$，直接联想圆的面积！"
    },
    {
      id: 129, sec: 2, typeId: 151, page: 101, kind: "fill", diff: 2, tags: ["高频必考", "技巧题"],
      prompt: "$\\displaystyle\\int_0^2 x\\sqrt{2x-x^2}\\,\\mathrm{d}x = \\underline{\\qquad}$。",
      answer: "$\\dfrac{\\pi}{2}$",
      hint: "令 $t = x - 1$ 将积分区间变为对称区间 $[-1,1]$，利用奇偶性与半圆面积秒解。",
      solution: "配方 $2x-x^2 = 1-(x-1)^2$，令 $t=x-1$，则 $x=t+1$，$\\mathrm{d}x=\\mathrm{d}t$，积分限变为 $[-1,1]$：<br>$$\\int_{-1}^1 (t+1)\\sqrt{1-t^2}\\,\\mathrm{d}t = \\int_{-1}^1 t\\sqrt{1-t^2}\\,\\mathrm{d}t + \\int_{-1}^1 \\sqrt{1-t^2}\\,\\mathrm{d}t$$其中 $t\\sqrt{1-t^2}$ 为 $[-1,1]$ 上的奇函数，积分为 $0$；第二项是半径为 $1$ 的半圆面积 $\\dfrac{\\pi}{2}$。故原式 $= \\dfrac{\\pi}{2}$。",
      keyPoint: "平移换元化对称区间 + 「奇零偶倍」+ 半圆面积，三步秒杀无需三角展开！"
    },
    {
      id: 130, sec: 2, typeId: 151, page: 101, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "$\\displaystyle\\int_0^1 \\dfrac{\\arcsin\\sqrt{x}}{\\sqrt{x(1-x)}}\\mathrm{d}x = \\text{（　）}$。",
      options: [
        { key: "A", text: "$\\dfrac{\\pi^2}{4}$" },
        { key: "B", text: "$\\dfrac{\\pi^2}{8}$" },
        { key: "C", text: "$\\dfrac{\\pi}{4}$" },
        { key: "D", text: "$\\dfrac{\\pi}{8}$" }
      ],
      answer: "A",
      hint: "注意 $(\\arcsin\\sqrt{x})' = \\dfrac{1}{\\sqrt{1-x}}\\cdot\\dfrac{1}{2\\sqrt{x}} = \\dfrac{1}{2\\sqrt{x(1-x)}}$，直接凑微分！",
      solution: "因为 $\\mathrm{d}(\\arcsin\\sqrt{x}) = \\dfrac{1}{\\sqrt{1-x}}\\cdot\\dfrac{1}{2\\sqrt{x}}\\mathrm{d}x = \\dfrac{\\mathrm{d}x}{2\\sqrt{x(1-x)}}$，所以<br>$$\\int_0^1 \\frac{\\arcsin\\sqrt{x}}{\\sqrt{x(1-x)}}\\mathrm{d}x = 2\\int_0^1 \\arcsin\\sqrt{x}\\,\\mathrm{d}(\\arcsin\\sqrt{x}) = \\Big[(\\arcsin\\sqrt{x})^2\\Big]_0^1 = \\left(\\frac{\\pi}{2}\\right)^2 - 0 = \\frac{\\pi^2}{4}$$故选 <strong>A</strong>。",
      keyPoint: "也可令 $x=\\sin^2 t\\;\\left(0\\le t\\le\\frac{\\pi}{2}\\right)$，原式直接化为 $\\int_0^{\\frac{\\pi}{2}} 2t\\,\\mathrm{d}t = \\frac{\\pi^2}{4}$。"
    },

    // ==================== 题型 29：利用定积分换元法证明等式 ====================
    {
      id: 131, sec: 2, typeId: 152, page: 101, kind: "proof", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "证明：若 $f(x)$ 连续，则 $\\displaystyle\\int_0^\\pi x f(\\sin x)\\mathrm{d}x = \\dfrac{\\pi}{2}\\int_0^\\pi f(\\sin x)\\mathrm{d}x$。",
      answer: "令 $t=\\pi-x$ 换元，利用 $\\sin(\\pi-t)=\\sin t$ 得 $I = \\pi\\int_0^\\pi f(\\sin t)\\mathrm{d}t - I$，移项即证。",
      hint: "作区间再现换元 $t = \\pi - x$。",
      solution: "<strong>证明：</strong>记 $I = \\int_0^\\pi x f(\\sin x)\\mathrm{d}x$。令 $t = \\pi - x$，则 $x = \\pi - t$，$\\mathrm{d}x = -\\mathrm{d}t$；当 $x=0$ 时 $t=\\pi$，当 $x=\\pi$ 时 $t=0$。代入得：<br>$$I = \\int_\\pi^0 (\\pi - t)f(\\sin(\\pi - t))(-\\mathrm{d}t) = \\int_0^\\pi (\\pi - t)f(\\sin t)\\mathrm{d}t = \\pi\\int_0^\\pi f(\\sin t)\\mathrm{d}t - \\int_0^\\pi t f(\\sin t)\\mathrm{d}t$$因定积分与积分变量字母无关，故 $I = \\pi\\int_0^\\pi f(\\sin x)\\mathrm{d}x - I$。<br>移项得 $2I = \\pi\\int_0^\\pi f(\\sin x)\\mathrm{d}x$，即 $\\displaystyle\\int_0^\\pi x f(\\sin x)\\mathrm{d}x = \\dfrac{\\pi}{2}\\int_0^\\pi f(\\sin x)\\mathrm{d}x$。证毕。",
      keyPoint: "必背二级结论！凡是 $\\int_0^\\pi x f(\\sin x)\\mathrm{d}x$ 都可以直接把 $x$ 换成常数 $\\frac{\\pi}{2}$ 提出来。"
    },

    // ==================== 题型 30：利用定积分分部积分法计算定积分 ====================
    {
      id: 132, sec: 2, typeId: 153, page: 101, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "求定积分 $\\displaystyle\\int_0^{\\frac{\\pi}{4}} \\dfrac{x}{1+\\cos 2x}\\mathrm{d}x$。",
      answer: "$\\dfrac{\\pi}{8} - \\dfrac{1}{4}\\ln 2$",
      hint: "利用倍角公式 $1+\\cos 2x = 2\\cos^2 x$，则 $\\dfrac{1}{1+\\cos 2x}\\mathrm{d}x = \\dfrac{1}{2}\\sec^2 x\\,\\mathrm{d}x = \\dfrac{1}{2}\\mathrm{d}(\\tan x)$，再分部积分。",
      solution: "由 $1+\\cos 2x = 2\\cos^2 x$，得<br>$$\\int_0^{\\frac{\\pi}{4}} \\frac{x}{1+\\cos 2x}\\mathrm{d}x = \\frac{1}{2}\\int_0^{\\frac{\\pi}{4}} x\\sec^2 x\\,\\mathrm{d}x = \\frac{1}{2}\\int_0^{\\frac{\\pi}{4}} x\\,\\mathrm{d}(\\tan x)$$$$= \\frac{1}{2}\\Big[x\\tan x\\Big]_0^{\\frac{\\pi}{4}} - \\frac{1}{2}\\int_0^{\\frac{\\pi}{4}} \\tan x\\,\\mathrm{d}x = \\frac{\\pi}{8} + \\frac{1}{2}\\Big[\\ln|\\cos x|\\Big]_0^{\\frac{\\pi}{4}}$$$$= \\frac{\\pi}{8} + \\frac{1}{2}\\ln\\frac{\\sqrt{2}}{2} = \\frac{\\pi}{8} - \\frac{1}{4}\\ln 2$$",
      keyPoint: "记住 $\\int \\tan x\\,\\mathrm{d}x = -\\ln|\\cos x| + C$，且 $\\ln\\frac{\\sqrt{2}}{2} = -\\frac{1}{2}\\ln 2$。"
    },
    {
      id: 133, sec: 2, typeId: 153, page: 101, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "求定积分 $\\displaystyle\\int_0^{\\frac{1}{2}} \\dfrac{x\\arcsin x}{\\sqrt{1-x^2}}\\mathrm{d}x$。",
      answer: "$\\dfrac{1}{2} - \\dfrac{\\sqrt{3}\\pi}{12}$",
      hint: "把 $\\dfrac{x}{\\sqrt{1-x^2}}\\mathrm{d}x$ 凑成 $-\\mathrm{d}(\\sqrt{1-x^2})$，保留 $\\arcsin x$ 作 $u$ 进行分部积分！",
      solution: "注意到 $\\mathrm{d}(\\sqrt{1-x^2}) = -\\dfrac{x}{\\sqrt{1-x^2}}\\mathrm{d}x$，故用分部积分：<br>$$\\int_0^{\\frac{1}{2}} \\frac{x\\arcsin x}{\\sqrt{1-x^2}}\\mathrm{d}x = -\\int_0^{\\frac{1}{2}} \\arcsin x\\,\\mathrm{d}(\\sqrt{1-x^2})$$$$= -\\Big[\\sqrt{1-x^2}\\arcsin x\\Big]_0^{\\frac{1}{2}} + \\int_0^{\\frac{1}{2}} \\sqrt{1-x^2}\\cdot\\frac{1}{\\sqrt{1-x^2}}\\mathrm{d}x$$$$= -\\frac{\\sqrt{3}}{2}\\cdot\\frac{\\pi}{6} + \\int_0^{\\frac{1}{2}} 1\\,\\mathrm{d}x = \\frac{1}{2} - \\frac{\\sqrt{3}\\pi}{12}$$",
      keyPoint: "也可先令 $x=\\sin t$ 变为 $\\int_0^{\\frac{\\pi}{6}} t\\sin t\\,\\mathrm{d}t$，再分部积分同样轻松得出 $\\frac{1}{2}-\\frac{\\sqrt{3}\\pi}{12}$。"
    },
    {
      id: 134, sec: 2, typeId: 153, page: 101, kind: "solve", diff: 2, tags: ["高频必考", "技巧题"],
      prompt: "求定积分 $\\displaystyle\\int_0^\\pi x(\\sin x)^3\\mathrm{d}x$。",
      answer: "$\\dfrac{2\\pi}{3}$",
      hint: "直接套用 [131] 的结论 $\\int_0^\\pi x f(\\sin x)\\mathrm{d}x = \\frac{\\pi}{2}\\int_0^\\pi f(\\sin x)\\mathrm{d}x$，免去做繁琐分部积分！",
      solution: "利用题 [131] 结论（令 $t=\\pi-x$ 可得）：<br>$$\\int_0^\\pi x\\sin^3 x\\,\\mathrm{d}x = \\frac{\\pi}{2}\\int_0^\\pi \\sin^3 x\\,\\mathrm{d}x = \\pi\\int_0^{\\frac{\\pi}{2}} \\sin^3 x\\,\\mathrm{d}x$$再由对称性与凑微分（或华里士公式）：<br>$$= \\pi\\int_0^{\\frac{\\pi}{2}}(1-\\cos^2 x)\\,\\mathrm{d}(-\\cos x) = \\pi\\left[-\\cos x + \\frac{1}{3}\\cos^3 x\\right]_0^{\\frac{\\pi}{2}} = \\pi\\left(1 - \\frac{1}{3}\\right) = \\frac{2\\pi}{3}$$",
      keyPoint: "一题两用：区间再现消去 $x$，再由 $\\sin(\\pi-x)=\\sin x$ 将 $[0,\\pi]$ 折半为 $2\\int_0^{\\frac{\\pi}{2}}$，配合华里士公式 $\\int_0^{\\frac{\\pi}{2}}\\sin^3 x\\,\\mathrm{d}x = \\frac{2}{3}$ 一秒出答案！"
    },
    {
      id: 135, sec: 2, typeId: 153, page: 101, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "$\\displaystyle\\int_1^{e^2} \\dfrac{\\ln x}{\\sqrt{x}}\\mathrm{d}x = \\underline{\\qquad}$。",
      answer: "$4$",
      hint: "将 $\\dfrac{1}{\\sqrt{x}}\\mathrm{d}x$ 凑成 $\\mathrm{d}(2\\sqrt{x})$，对 $\\ln x$ 用分部积分。",
      solution: "$$\\int_1^{e^2} \\frac{\\ln x}{\\sqrt{x}}\\mathrm{d}x = \\int_1^{e^2} \\ln x\\,\\mathrm{d}(2\\sqrt{x}) = \\Big[2\\sqrt{x}\\ln x\\Big]_1^{e^2} - 2\\int_1^{e^2} \\sqrt{x}\\cdot\\frac{1}{x}\\mathrm{d}x$$$$= 2e\\cdot 2 - 0 - 2\\Big[2\\sqrt{x}\\Big]_1^{e^2} = 4e - 4(e - 1) = 4$$",
      keyPoint: "也可先令 $u=\\sqrt{x}$ 化为 $4\\int_1^e \\ln u\\,\\mathrm{d}u = 4[u\\ln u - u]_1^e = 4$。"
    },
    {
      id: 136, sec: 2, typeId: 153, page: 101, kind: "fill", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "设 $f(x)$ 有一个原函数 $\\dfrac{\\sin x}{x}$，则 $\\displaystyle\\int_{\\frac{\\pi}{2}}^\\pi x f'(x)\\mathrm{d}x = \\underline{\\qquad}$。",
      answer: "$\\dfrac{4-\\pi}{\\pi}$（或 $\\dfrac{4}{\\pi}-1$）",
      hint: "由原函数定义知 $f(x) = \\left(\\dfrac{\\sin x}{x}\\right)' = \\dfrac{x\\cos x - \\sin x}{x^2}$，先对 $\\int_{\\frac{\\pi}{2}}^\\pi x f'(x)\\mathrm{d}x$ 分部积分再代入！",
      solution: "因为 $F(x)=\\dfrac{\\sin x}{x}$ 是 $f(x)$ 的原函数，所以<br>$f(x) = F'(x) = \\dfrac{x\\cos x - \\sin x}{x^2}$。<br>由分部积分法：<br>$$\\int_{\\frac{\\pi}{2}}^\\pi x f'(x)\\mathrm{d}x = \\Big[x f(x)\\Big]_{\\frac{\\pi}{2}}^\\pi - \\int_{\\frac{\\pi}{2}}^\\pi f(x)\\mathrm{d}x = \\Big[x f(x) - F(x)\\Big]_{\\frac{\\pi}{2}}^\\pi$$分别代入端值：<br>• $x f(x) = \\cos x - \\dfrac{\\sin x}{x}$，故 $x f(x) - F(x) = \\cos x - \\dfrac{2\\sin x}{x}$；<br>• 在 $x=\\pi$ 处：$\\cos\\pi - 0 = -1$；<br>• 在 $x=\\dfrac{\\pi}{2}$ 处：$0 - \\dfrac{2\\cdot 1}{\\pi/2} = -\\dfrac{4}{\\pi}$。<br>相减得：$-1 - \\left(-\\dfrac{4}{\\pi}\\right) = \\dfrac{4}{\\pi} - 1 = \\dfrac{4-\\pi}{\\pi}$。",
      keyPoint: "千万别把 $f(x)$ 再求一次导去硬积！先分部积分把 $\\int x f'(x)\\mathrm{d}x$ 化成 $x f(x) - F(x)$，直接代端点即可。"
    },
    {
      id: 137, sec: 2, typeId: 153, page: 102, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "已知 $f(2)=\\dfrac{1}{2},\\;f'(2)=0$ 且 $\\displaystyle\\int_0^2 f(x)\\mathrm{d}x = 1$，则 $\\displaystyle\\int_0^1 x^2 f''(2x)\\mathrm{d}x = \\underline{\\qquad}$。",
      answer: "$0$",
      hint: "先令 $u=2x$ 统一自变量为 $f''(u)$，再连续两次分部积分。",
      solution: "令 $u=2x$，则 $x=\\dfrac{u}{2}$，$\\mathrm{d}x = \\dfrac{1}{2}\\mathrm{d}u$，积分限变为 $[0,2]$：<br>$$\\int_0^1 x^2 f''(2x)\\mathrm{d}x = \\frac{1}{8}\\int_0^2 u^2 f''(u)\\mathrm{d}u = \\frac{1}{8}\\left(\\Big[u^2 f'(u)\\Big]_0^2 - 2\\int_0^2 u f'(u)\\mathrm{d}u\\right)$$$$= \\frac{1}{8}\\left(4f'(2) - 2\\Big[u f(u)\\Big]_0^2 + 2\\int_0^2 f(u)\\mathrm{d}u\\right)$$$$= \\frac{1}{8}\\left(4\\times 0 - 2\\times 2\\times\\frac{1}{2} + 2\\times 1\\right) = \\frac{1}{8}(0 - 2 + 2) = 0$$",
      keyPoint: "遇到 $f''(2x)$ 先做线性换元 $u=2x$，能大幅降低分部积分时漏掉系数 $\\frac{1}{2}$ 的风险！"
    },
    {
      id: 138, sec: 2, typeId: 153, page: 102, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "设函数 $f(x)$ 具有二阶连续导数，若曲线 $y=f(x)$ 过点 $(0,0)$ 且与曲线 $y=2^x$ 在点 $(1,2)$ 处相切，则 $\\displaystyle\\int_0^1 x f''(x)\\mathrm{d}x = \\underline{\\qquad}$。",
      answer: "$2\\ln 2 - 2$",
      hint: "由题意提取三个条件：$f(0)=0$，$f(1)=2$，$f'(1)=(2^x)'|_{x=1}=2\\ln 2$，再对积分做一次分部积分。",
      solution: "由曲线过点 $(0,0)$ 得 $f(0)=0$；<br>由与 $y=2^x$ 在 $(1,2)$ 处相切，得 $f(1)=2$ 且 $f'(1) = (2^x)'\\Big|_{x=1} = 2^1\\ln 2 = 2\\ln 2$。<br>由分部积分法：<br>$$\\int_0^1 x f''(x)\\mathrm{d}x = \\Big[x f'(x)\\Big]_0^1 - \\int_0^1 f'(x)\\mathrm{d}x = f'(1) - \\big[f(1) - f(0)\\big] = 2\\ln 2 - (2 - 0) = 2\\ln 2 - 2$$",
      keyPoint: "相切 = 共点（函数值相等）+ 共切线（导数值相等）；记住 $(a^x)' = a^x\\ln a$。"
    },

    // ==================== 题型 31：被积函数中含有变上、下限的定积分计算 ====================
    {
      id: 139, sec: 2, typeId: 154, page: 102, kind: "solve", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "设 $f(x) = \\displaystyle\\int_1^{x^2} \\dfrac{\\sin t}{t}\\mathrm{d}t$，求 $\\displaystyle\\int_0^1 x f(x)\\mathrm{d}x$。",
      answer: "$\\dfrac{\\cos 1 - 1}{2}$",
      hint: "把 $x\\mathrm{d}x$ 凑成 $\\mathrm{d}\\left(\\frac{1}{2}x^2\\right)$ 后分部积分，求导时注意上限是 $x^2$ 要乘以 $(x^2)'=2x$！",
      solution: "用分部积分法：<br>$$\\int_0^1 x f(x)\\mathrm{d}x = \\frac{1}{2}\\int_0^1 f(x)\\,\\mathrm{d}(x^2) = \\frac{1}{2}\\Big[x^2 f(x)\\Big]_0^1 - \\frac{1}{2}\\int_0^1 x^2 f'(x)\\mathrm{d}x$$因为 $f(1) = \\int_1^1 \\dfrac{\\sin t}{t}\\mathrm{d}t = 0$，所以边界项 $\\Big[x^2 f(x)\\Big]_0^1 = 1\\cdot 0 - 0 = 0$。<br>又 $f'(x) = \\dfrac{\\sin(x^2)}{x^2}\\cdot(x^2)' = \\dfrac{2\\sin(x^2)}{x}$，代入得：<br>$$\\text{原式} = -\\frac{1}{2}\\int_0^1 x^2\\cdot\\frac{2\\sin(x^2)}{x}\\mathrm{d}x = -\\int_0^1 x\\sin(x^2)\\mathrm{d}x = -\\frac{1}{2}\\int_0^1 \\sin(x^2)\\,\\mathrm{d}(x^2) = \\frac{1}{2}\\Big[\\cos(x^2)\\Big]_0^1 = \\frac{\\cos 1 - 1}{2}$$",
      keyPoint: "遇到不可积函数（如 $\\frac{\\sin t}{t}$）的变限积分，永远是用分部积分把内层积分号求导脱掉！"
    },
    {
      id: 140, sec: 2, typeId: 154, page: 102, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "已知函数 $f(x) = x\\displaystyle\\int_1^x \\dfrac{\\sin t^2}{t}\\mathrm{d}t$，则 $\\displaystyle\\int_0^1 f(x)\\mathrm{d}x = \\underline{\\qquad}$。",
      answer: "$\\dfrac{\\cos 1 - 1}{4}$",
      hint: "记 $g(x)=\\int_1^x \\frac{\\sin t^2}{t}\\mathrm{d}t$，对 $\\int_0^1 x g(x)\\mathrm{d}x$ 分部积分。",
      solution: "记 $g(x) = \\int_1^x \\dfrac{\\sin t^2}{t}\\mathrm{d}t$，则 $g(1)=0$，$g'(x) = \\dfrac{\\sin x^2}{x}$。<br>由分部积分法：<br>$$\\int_0^1 f(x)\\mathrm{d}x = \\frac{1}{2}\\int_0^1 g(x)\\,\\mathrm{d}(x^2) = \\frac{1}{2}\\Big[x^2 g(x)\\Big]_0^1 - \\frac{1}{2}\\int_0^1 x^2\\cdot\\frac{\\sin x^2}{x}\\mathrm{d}x$$$$= 0 - \\frac{1}{2}\\int_0^1 x\\sin x^2\\,\\mathrm{d}x = -\\frac{1}{4}\\int_0^1 \\sin(x^2)\\,\\mathrm{d}(x^2) = \\frac{1}{4}\\Big[\\cos(x^2)\\Big]_0^1 = \\frac{\\cos 1 - 1}{4}$$",
      keyPoint: "对比 [139] 与 [140]：两者都通过分部积分消去 $\\frac{1}{x}$，最终归结为 $\\int_0^1 x\\sin(x^2)\\mathrm{d}x$。"
    },
    {
      id: 141, sec: 2, typeId: 154, page: 102, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "已知函数 $f(x) = \\displaystyle\\int_1^x \\sqrt{1+t^4}\\,\\mathrm{d}t$，则 $\\displaystyle\\int_0^1 x^2 f(x)\\mathrm{d}x = \\underline{\\qquad}$。",
      answer: "$\\dfrac{1-2\\sqrt{2}}{18}$",
      hint: "将 $x^2\\mathrm{d}x$ 凑成 $\\mathrm{d}\\left(\\frac{1}{3}x^3\\right)$ 做分部积分，求导后正好出现 $x^3\\sqrt{1+x^4}$ 可凑微分！",
      solution: "由 $f(1)=0$，$f'(x)=\\sqrt{1+x^4}$，作分部积分：<br>$$\\int_0^1 x^2 f(x)\\mathrm{d}x = \\frac{1}{3}\\Big[x^3 f(x)\\Big]_0^1 - \\frac{1}{3}\\int_0^1 x^3\\sqrt{1+x^4}\\,\\mathrm{d}x = 0 - \\frac{1}{12}\\int_0^1 (1+x^4)^{\\frac{1}{2}}\\,\\mathrm{d}(1+x^4)$$$$= -\\frac{1}{12}\\cdot\\frac{2}{3}\\Big[(1+x^4)^{\\frac{3}{2}}\\Big]_0^1 = -\\frac{1}{18}\\left(2^{\\frac{3}{2}} - 1\\right) = \\frac{1 - 2\\sqrt{2}}{18}$$",
      keyPoint: "注意 $f(x)$ 在 $[0,1]$ 上是下限大于上限，所以积分结果 $\\frac{1-2\\sqrt{2}}{18}\\lt 0$ 完全合理！"
    },
    {
      id: 142, sec: 2, typeId: 154, page: 102, kind: "solve", diff: 3, tags: ["高频必考", "经典母题", "技巧题"],
      prompt: "设函数 $f(x)$ 连续，且 $\\displaystyle\\int_0^x t f(2x-t)\\mathrm{d}t = \\dfrac{1}{2}\\arctan x^2,\\;f(1)=1$，求 $\\displaystyle\\int_1^2 f(x)\\mathrm{d}x$ 的值。",
      answer: "$\\dfrac{3}{4}$",
      hint: "先作换元 $u=2x-t$ 将 $x$ 移出 $f$ 的括号，再对等式两边求导，最后令 $x=1$。",
      solution: "对左边作换元 $u = 2x - t$，则 $t = 2x - u$，$\\mathrm{d}t = -\\mathrm{d}u$；当 $t=0$ 时 $u=2x$，当 $t=x$ 时 $u=x$。于是<br>$$\\int_0^x t f(2x-t)\\mathrm{d}t = \\int_{2x}^x (2x-u)f(u)(-\\mathrm{d}u) = 2x\\int_x^{2x} f(u)\\mathrm{d}u - \\int_x^{2x} u f(u)\\mathrm{d}u = \\frac{1}{2}\\arctan x^2$$等式两边对 $x$ 求导：<br>$$2\\int_x^{2x} f(u)\\mathrm{d}u + 2x\\big[2f(2x)-f(x)\\big] - \\big[2x\\cdot f(2x)\\cdot 2 - x f(x)\\big] = \\frac{1}{2}\\cdot\\frac{2x}{1+x^4}$$化简得（$4x f(2x)$ 恰好抵消）：<br>$$2\\int_x^{2x} f(u)\\mathrm{d}u - x f(x) = \\frac{x}{1+x^4}$$令 $x=1$，代入 $f(1)=1$：<br>$$2\\int_1^2 f(u)\\mathrm{d}u - 1 = \\frac{1}{2} \\implies \\int_1^2 f(x)\\mathrm{d}x = \\frac{3}{4}$$",
      keyPoint: "被积函数内含自变量 $x$ 时，必须先换元分离变量再求导！"
    },
    {
      id: 143, sec: 2, typeId: 154, page: 102, kind: "solve", diff: 3, tags: ["技巧题"],
      prompt: "计算 $\\displaystyle\\int_0^1 \\dfrac{f(x)}{\\sqrt{x}}\\mathrm{d}x$，其中 $f(x) = \\displaystyle\\int_1^x \\dfrac{\\ln(t+1)}{t}\\mathrm{d}t$。",
      answer: "$8 - 2\\pi - 4\\ln 2$",
      hint: "先将 $\\frac{1}{\\sqrt{x}}\\mathrm{d}x = \\mathrm{d}(2\\sqrt{x})$ 分部积分，再令 $u=\\sqrt{x}$ 化为 $-4\\int_0^1 \\ln(u^2+1)\\mathrm{d}u$。",
      solution: "注意到 $f(1)=0$，且当 $x\\to 0^+$ 时 $\\dfrac{\\ln(t+1)}{t}\\to 1$ 连续有界，故 $f(0)$ 有限，从而 $\\lim_{x\\to 0^+}2\\sqrt{x}f(x) = 0$。<br>用分部积分法：<br>$$\\int_0^1 \\frac{f(x)}{\\sqrt{x}}\\mathrm{d}x = \\Big[2\\sqrt{x}f(x)\\Big]_0^1 - 2\\int_0^1 \\sqrt{x}\\cdot\\frac{\\ln(x+1)}{x}\\mathrm{d}x = -2\\int_0^1 \\frac{\\ln(x+1)}{\\sqrt{x}}\\mathrm{d}x$$令 $u=\\sqrt{x}$，则 $x=u^2$，$\\mathrm{d}x=2u\\,\\mathrm{d}u$：<br>$$= -4\\int_0^1 \\ln(u^2+1)\\mathrm{d}u = -4\\left(\\Big[u\\ln(u^2+1)\\Big]_0^1 - \\int_0^1 \\frac{2u^2}{u^2+1}\\mathrm{d}u\\right)$$$$= -4\\ln 2 + 8\\int_0^1 \\left(1 - \\frac{1}{u^2+1}\\right)\\mathrm{d}u = -4\\ln 2 + 8\\left(1 - \\frac{\\pi}{4}\\right) = 8 - 2\\pi - 4\\ln 2$$",
      keyPoint: "分部积分两次 + 根式换元 $u=\\sqrt{x}$；注意 $\\frac{2u^2}{u^2+1} = 2 - \\frac{2}{u^2+1}$ 的经典拆项。"
    },

    // ==================== 题型 32：利用分部积分法证明等式 ====================
    {
      id: 144, sec: 2, typeId: 155, page: 102, kind: "proof", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "若函数 $f''(x)$ 在 $[0,\\pi]$ 上连续，且 $f(0)=2,\\;f(\\pi)=1$，证明：$$\\int_0^\\pi \\big[f(x)+f''(x)\\big]\\sin x\\,\\mathrm{d}x = 3$$",
      answer: "对 $\\int_0^\\pi f''(x)\\sin x\\,\\mathrm{d}x$ 连续两次分部积分，消去 $\\int_0^\\pi f(x)\\sin x\\,\\mathrm{d}x$ 后得 $f(\\pi)+f(0)=3$。",
      hint: "单独把 $\\int_0^\\pi f''(x)\\sin x\\,\\mathrm{d}x$ 拿出来，连续做两次分部积分把 $f''$ 降到 $f$！",
      solution: "<strong>证明：</strong>对 $\\int_0^\\pi f''(x)\\sin x\\,\\mathrm{d}x$ 连续两次分部积分：<br>$$\\int_0^\\pi f''(x)\\sin x\\,\\mathrm{d}x = \\Big[f'(x)\\sin x\\Big]_0^\\pi - \\int_0^\\pi f'(x)\\cos x\\,\\mathrm{d}x = 0 - \\left(\\Big[f(x)\\cos x\\Big]_0^\\pi + \\int_0^\\pi f(x)\\sin x\\,\\mathrm{d}x\\right)$$$$= -\\big[f(\\pi)(-1) - f(0)\\cdot 1\\big] - \\int_0^\\pi f(x)\\sin x\\,\\mathrm{d}x = f(\\pi) + f(0) - \\int_0^\\pi f(x)\\sin x\\,\\mathrm{d}x$$将 $-\\int_0^\\pi f(x)\\sin x\\,\\mathrm{d}x$ 移至左侧，即得：<br>$$\\int_0^\\pi \\big[f(x) + f''(x)\\big]\\sin x\\,\\mathrm{d}x = f(\\pi) + f(0) = 1 + 2 = 3$$证毕。",
      keyPoint: "见到 $[f(x)+f''(x)]\\sin x$ 立刻联想到两次分部积分使 $\\sin x$ 经 $\\cos x$ 变回 $-\\sin x$ 从而与 $f(x)\\sin x$ 抵消！"
    },
    {
      id: 145, sec: 2, typeId: 155, page: 102, kind: "proof", diff: 2, tags: ["经典母题"],
      prompt: "设 $f(x)$ 为连续函数，证明：$$\\int_0^x f(t)(x-t)\\mathrm{d}t = \\int_0^x \\left[\\int_0^t f(u)\\mathrm{d}u\\right]\\mathrm{d}t$$",
      answer: "令 $F(t)=\\int_0^t f(u)\\mathrm{d}u$，对左端用分部积分即证（或将两端对 $x$ 求导验证导数相等且 $x=0$ 处值均为 $0$）。",
      hint: "记 $F(t) = \\int_0^t f(u)\\mathrm{d}u$，则 $f(t)\\mathrm{d}t = \\mathrm{d}F(t)$，对左端直接分部积分。",
      solution: "<strong>证明（方法一 · 分部积分法）：</strong>记 $F(t) = \\int_0^t f(u)\\mathrm{d}u$，则 $F(0)=0$，$F'(t)=f(t)$。<br>对左端用分部积分法（注意此处 $x$ 视为常数，$t$ 是积分变量）：<br>$$\\int_0^x (x-t)f(t)\\mathrm{d}t = \\int_0^x (x-t)\\,\\mathrm{d}F(t) = \\Big[(x-t)F(t)\\Big]_0^x - \\int_0^x F(t)\\cdot(-1)\\mathrm{d}t$$$$= (0 - x\\cdot 0) + \\int_0^x F(t)\\mathrm{d}t = \\int_0^x \\left[\\int_0^t f(u)\\mathrm{d}u\\right]\\mathrm{d}t$$证毕。<br><strong>方法二（求导法）：</strong>令 $g(x)=\\text{左}-\\text{右}$，易验证 $g(0)=0$ 且 $g'(x)=\\int_0^x f(t)\\mathrm{d}t - \\int_0^x f(u)\\mathrm{d}u = 0$，故 $g(x)\\equiv 0$。",
      keyPoint: "这是著名的柯西重积分化单积分公式（$n=2$ 情形），分部积分一步到位。"
    },
    {
      id: 146, sec: 2, typeId: 155, page: 103, kind: "proof", diff: 3, tags: ["技巧题"],
      prompt: "设 $f'(x)$ 为连续函数，$F(x) = \\displaystyle\\int_0^x f(t)f'(2a-t)\\mathrm{d}t$，证明：$$F(2a) - 2F(a) = \\big[f(a)\\big]^2 - f(0)\\cdot f(2a)$$",
      answer: "将 $F(2a)$ 拆为 $\\int_0^a + \\int_a^{2a}$，对后段换元 $u=2a-t$ 后分部积分即证。",
      hint: "把 $F(2a) = \\int_0^{2a}$ 拆成 $F(a) + \\int_a^{2a}$，对 $\\int_a^{2a}$ 令 $u=2a-t$ 再分部积分！",
      solution: "<strong>证明：</strong>将 $F(2a)$ 在 $t=a$ 处拆分：<br>$$F(2a) = \\int_0^a f(t)f'(2a-t)\\mathrm{d}t + \\int_a^{2a} f(t)f'(2a-t)\\mathrm{d}t = F(a) + \\int_a^{2a} f(t)f'(2a-t)\\mathrm{d}t$$对后一项作换元 $u = 2a - t$，则 $t = 2a - u$，$\\mathrm{d}t = -\\mathrm{d}u$，积分限变为 $u\\in[0,a]$：<br>$$\\int_a^{2a} f(t)f'(2a-t)\\mathrm{d}t = \\int_0^a f(2a-u)f'(u)\\mathrm{d}u = \\int_0^a f(2a-u)\\,\\mathrm{d}f(u)$$用分部积分法（注意 $\\mathrm{d}[f(2a-u)] = -f'(2a-u)\\mathrm{d}u$）：<br>$$= \\Big[f(2a-u)f(u)\\Big]_0^a + \\int_0^a f(u)f'(2a-u)\\mathrm{d}u = \\big[f(a)\\big]^2 - f(2a)f(0) + F(a)$$代回原式得 $F(2a) = 2F(a) + \\big[f(a)\\big]^2 - f(0)\\cdot f(2a)$，移项即证。",
      keyPoint: "「拆区间 + 对称换元 $u=2a-t$ + 分部积分」三连击，注意链式求导的负号把减号变成加号！"
    },

    // ==================== 题型 33：有关定积分计算的综合题 ====================
    {
      id: 147, sec: 2, typeId: 156, page: 103, kind: "solve", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "设 $f(x) = \\begin{cases} 2x + \\dfrac{3}{2}x^2, & -1\\le x\\lt 0, \\\\ \\dfrac{x e^x}{(e^x+1)^2}, & 0\\le x\\le 1, \\end{cases}$ 求函数 $F(x) = \\displaystyle\\int_{-1}^x f(t)\\mathrm{d}t$ 的表达式。",
      answer: "$F(x) = \\begin{cases} \\dfrac{1}{2}x^3 + x^2 - \\dfrac{1}{2}, & -1\\le x\\lt 0, \\\\ \\dfrac{x e^x}{e^x+1} - \\ln(e^x+1) + \\ln 2 - \\dfrac{1}{2}, & 0\\le x\\le 1. \\end{cases}$",
      hint: "分段积分！当 $0\\le x\\le 1$ 时必须先加上 $\\int_{-1}^0 f(t)\\mathrm{d}t = -\\frac{1}{2}$，再对 $\\int_0^x \\frac{t e^t}{(e^t+1)^2}\\mathrm{d}t$ 凑 $\\mathrm{d}\\left(-\\frac{1}{e^t+1}\\right)$ 分部积分。",
      solution: "<strong>① 当 $-1\\le x\\lt 0$ 时：</strong><br>$$F(x) = \\int_{-1}^x \\left(2t + \\frac{3}{2}t^2\\right)\\mathrm{d}t = \\left[t^2 + \\frac{1}{2}t^3\\right]_{-1}^x = \\frac{1}{2}x^3 + x^2 - \\frac{1}{2}$$<strong>② 当 $0\\le x\\le 1$ 时：</strong><br>$$F(x) = \\int_{-1}^0 \\left(2t+\\frac{3}{2}t^2\\right)\\mathrm{d}t + \\int_0^x \\frac{t e^t}{(e^t+1)^2}\\mathrm{d}t = -\\frac{1}{2} + \\int_0^x t\\,\\mathrm{d}\\left(-\\frac{1}{e^t+1}\\right)$$对后项分部积分：<br>$$\\int_0^x t\\,\\mathrm{d}\\left(-\\frac{1}{e^t+1}\\right) = \\left[-\\frac{t}{e^t+1}\\right]_0^x + \\int_0^x \\frac{1}{e^t+1}\\mathrm{d}t = -\\frac{x}{e^x+1} + \\int_0^x \\left(1 - \\frac{e^t}{e^t+1}\\right)\\mathrm{d}t$$$$= -\\frac{x}{e^x+1} + x - \\ln(e^x+1) + \\ln 2 = \\frac{x e^x}{e^x+1} - \\ln(e^x+1) + \\ln 2$$加上前面的 $-\\dfrac{1}{2}$，得：<br>$$F(x) = \\begin{cases} \\dfrac{1}{2}x^3 + x^2 - \\dfrac{1}{2}, & -1\\le x\\lt 0, \\\\ \\dfrac{x e^x}{e^x+1} - \\ln(e^x+1) + \\ln 2 - \\dfrac{1}{2}, & 0\\le x\\le 1. \\end{cases}$$",
      keyPoint: "变限积分一定在分界点 $x=0$ 处连续！验算：两段代入 $x=0$ 均等于 $-\\frac{1}{2}$，无误。"
    },
    {
      id: 148, sec: 2, typeId: 156, page: 103, kind: "solve", diff: 3, tags: ["高频必考", "易错陷阱", "经典母题"],
      prompt: "设函数 $f(x) = \\displaystyle\\int_0^1 |t^2 - x^2|\\,\\mathrm{d}t\\;(x\\gt 0)$，求 $f'(x)$，并求 $f(x)$ 的最小值。",
      answer: "$f'(x) = \\begin{cases} 4x^2 - 2x, & 0\\lt x\\le 1, \\\\ 2x, & x\\gt 1; \\end{cases}$ 最小值为 $f\\left(\\dfrac{1}{2}\\right) = \\dfrac{1}{4}$。",
      hint: "按 $x$ 与 $1$ 的大小分 $0\\lt x\\le 1$ 和 $x\\gt 1$ 两段去绝对值，再检验 $x=1$ 处的左右导数。",
      solution: "<strong>① 分段去掉绝对值：</strong><br>• 当 $0\\lt x\\le 1$ 时：<br>$$f(x) = \\int_0^x (x^2-t^2)\\mathrm{d}t + \\int_x^1 (t^2-x^2)\\mathrm{d}t = \\left[x^2 t - \\frac{t^3}{3}\\right]_0^x + \\left[\\frac{t^3}{3} - x^2 t\\right]_x^1 = \\frac{4}{3}x^3 - x^2 + \\frac{1}{3}$$• 当 $x\\gt 1$ 时，对 $t\\in[0,1]$ 恒有 $x^2\\ge t^2$：<br>$$f(x) = \\int_0^1 (x^2-t^2)\\mathrm{d}t = x^2 - \\frac{1}{3}$$<strong>② 求导数 $f'(x)$：</strong><br>• $0\\lt x\\lt 1$ 时，$f'(x) = 4x^2 - 2x$；<br>• $x\\gt 1$ 时，$f'(x) = 2x$；<br>• 在 $x=1$ 处，$f$ 连续且 $f'_-(1) = 4-2 = 2 = f'_+(1)$，故 $f'(1) = 2$。<br>综上：$f'(x) = \\begin{cases} 4x^2-2x, & 0\\lt x\\le 1, \\\\ 2x, & x\\gt 1. \\end{cases}$<br><strong>③ 求最小值：</strong>令 $f'(x)=0$，在 $(0,+\\infty)$ 内得唯一驻点 $x = \\dfrac{1}{2}$。当 $0\\lt x\\lt \\dfrac{1}{2}$ 时 $f'(x)\\lt 0$；当 $x\\gt \\dfrac{1}{2}$ 时 $f'(x)\\gt 0$。故 $f(x)$ 在 $x=\\dfrac{1}{2}$ 处取得最小值 $f\\left(\\dfrac{1}{2}\\right) = \\dfrac{1}{4}$。",
      keyPoint: "切记讨论 $x\\gt 1$ 的情况！且分界点 $x=1$ 处必须检查左右导数才能写出 $f'(1)$。"
    },
    {
      id: 149, sec: 2, typeId: 156, page: 103, kind: "solve", diff: 2, tags: ["技巧题"],
      prompt: "设函数 $f(x)$ 在 $(-\\infty,+\\infty)$ 内满足 $f(x) = f(x-\\pi) + \\sin x$，且 $f(x) = x,\\;x\\in[0,\\pi)$，计算 $\\displaystyle\\int_\\pi^{3\\pi} f(x)\\mathrm{d}x$。",
      answer: "$\\pi^2 - 2$",
      hint: "把积分区间拆成 $[\\pi,2\\pi]$ 与 $[2\\pi,3\\pi]$，利用递推关系把 $f(x)$ 逐段转化到 $[0,\\pi)$ 上！",
      solution: "将积分拆成两段，分别利用递推式 $f(x) = f(x-\\pi) + \\sin x$：<br>• 当 $x\\in[\\pi, 2\\pi)$ 时，$x-\\pi\\in[0,\\pi)$，故 $f(x) = (x-\\pi) + \\sin x$；<br>• 当 $x\\in[2\\pi, 3\\pi)$ 时，$x-\\pi\\in[\\pi,2\\pi)$，故<br>$$f(x) = f(x-\\pi) + \\sin x = (x-2\\pi) + \\sin(x-\\pi) + \\sin x = (x-2\\pi) - \\sin x + \\sin x = x - 2\\pi$$因此：<br>$$\\int_\\pi^{3\\pi} f(x)\\mathrm{d}x = \\int_\\pi^{2\\pi} (x-\\pi+\\sin x)\\mathrm{d}x + \\int_{2\\pi}^{3\\pi} (x-2\\pi)\\mathrm{d}x$$$$= \\int_0^\\pi t\\,\\mathrm{d}t + \\Big[-\\cos x\\Big]_\\pi^{2\\pi} + \\int_0^\\pi t\\,\\mathrm{d}t = \\frac{\\pi^2}{2} + (-1 - 1) + \\frac{\\pi^2}{2} = \\pi^2 - 2$$",
      keyPoint: "注意 $\\sin(x-\\pi) = -\\sin x$，所以在 $[2\\pi,3\\pi)$ 上两个正弦项刚好抵消！"
    },
    {
      id: 150, sec: 2, typeId: 156, page: 103, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设 $f(x) = \\displaystyle\\int_0^1 |t(t-x)|\\,\\mathrm{d}t,\\;0\\lt x\\lt 1$，求 $f(x)$ 的极值、单调区间和凹凸区间。",
      answer: "极小值 $f\\left(\\dfrac{\\sqrt{2}}{2}\\right) = \\dfrac{1}{3} - \\dfrac{\\sqrt{2}}{6}$；单调减区间 $\\left(0,\\dfrac{\\sqrt{2}}{2}\\right)$，单调增区间 $\\left(\\dfrac{\\sqrt{2}}{2},1\\right)$；在 $(0,1)$ 内恒凹（下凸），无拐点。",
      hint: "在 $t=x$ 处拆开积分算出 $f(x)$ 的三次多项式，再求 $f'(x)$ 和 $f''(x)$。",
      solution: "因为 $0\\lt x\\lt 1$ 且 $t\\ge 0$，在 $[0,x]$ 上 $t(t-x)\\le 0$，在 $[x,1]$ 上 $t(t-x)\\ge 0$：<br>$$f(x) = \\int_0^x t(x-t)\\mathrm{d}t + \\int_x^1 t(t-x)\\mathrm{d}t = \\left[\\frac{x}{2}t^2 - \\frac{t^3}{3}\\right]_0^x + \\left[\\frac{t^3}{3} - \\frac{x}{2}t^2\\right]_x^1 = \\frac{1}{3}x^3 - \\frac{1}{2}x + \\frac{1}{3}$$求一阶与二阶导数：<br>• $f'(x) = x^2 - \\dfrac{1}{2}$；令 $f'(x)=0$，在 $(0,1)$ 内得唯一驻点 $x = \\dfrac{\\sqrt{2}}{2}$；<br>• $f''(x) = 2x$。<br><strong>结论：</strong><br>① 单调区间：在 $\\left(0,\\dfrac{\\sqrt{2}}{2}\\right)$ 上 $f'(x)\\lt 0$，单调减少；在 $\\left(\\dfrac{\\sqrt{2}}{2},1\\right)$ 上 $f'(x)\\gt 0$，单调增加；<br>② 极值：在 $x=\\dfrac{\\sqrt{2}}{2}$ 处取得极小值 $f\\left(\\dfrac{\\sqrt{2}}{2}\\right) = \\dfrac{1}{3}\\cdot\\dfrac{\\sqrt{2}}{4} - \\dfrac{\\sqrt{2}}{4} + \\dfrac{1}{3} = \\dfrac{1}{3} - \\dfrac{\\sqrt{2}}{6}$；<br>③ 凹凸区间：在 $(0,1)$ 内恒有 $f''(x) = 2x \\gt 0$，故曲线在 $(0,1)$ 内为<strong>凹的</strong>（下凸），无凸区间。",
      keyPoint: "这里已限定 $0\\lt x\\lt 1$，因此无需讨论 $x\\gt 1$，直接拆为 $\\int_0^x + \\int_x^1$ 即可。"
    },
    {
      id: 151, sec: 2, typeId: 156, page: 104, kind: "proof", diff: 3, tags: ["高频必考", "经典母题"],
      prompt: "设 $a_n = \\displaystyle\\int_0^1 x^n\\sqrt{1-x^2}\\,\\mathrm{d}x\\;(n=0,1,2,\\cdots)$。<br>（1）证明：数列 $\\{a_n\\}$ 单调减少，且 $a_n = \\dfrac{n-1}{n+2}a_{n-2}\\;(n=2,3,\\cdots)$；<br>（2）求极限 $\\displaystyle\\lim_{n\\to\\infty}\\dfrac{a_n}{a_{n-1}}$。",
      answer: "（1）单调性用定积分保号性，递推式用分部积分证得；（2）$\\displaystyle\\lim_{n\\to\\infty}\\dfrac{a_n}{a_{n-1}} = 1$。",
      hint: "（1）将 $x\\sqrt{1-x^2}\\mathrm{d}x$ 凑成 $\\mathrm{d}\\left[-\\frac{1}{3}(1-x^2)^{\\frac{3}{2}}\\right]$ 分部积分；（2）利用 $a_{n-2}\\gt a_{n-1}\\gt a_n\\gt 0$ 和夹逼准则！",
      solution: "<strong>（1）证明单调性：</strong>在 $(0,1)$ 上有 $0\\lt x^{n+1}\\lt x^n$ 且 $\\sqrt{1-x^2}\\gt 0$，由定积分比较性质得 $a_{n+1} \\lt a_n$，故数列 $\\{a_n\\}$ 严格单调减少。<br><strong>证明递推式（$n\\ge 2$）：</strong><br>$$a_n = \\int_0^1 x^{n-1}\\cdot x\\sqrt{1-x^2}\\,\\mathrm{d}x = -\\frac{1}{3}\\int_0^1 x^{n-1}\\,\\mathrm{d}\\big[(1-x^2)^{\\frac{3}{2}}\\big]$$$$= -\\frac{1}{3}\\Big[x^{n-1}(1-x^2)^{\\frac{3}{2}}\\Big]_0^1 + \\frac{n-1}{3}\\int_0^1 x^{n-2}(1-x^2)\\sqrt{1-x^2}\\,\\mathrm{d}x = \\frac{n-1}{3}(a_{n-2} - a_n)$$整理得 $(n+2)a_n = (n-1)a_{n-2}$，即 $a_n = \\dfrac{n-1}{n+2}a_{n-2}$。<br><strong>（2）求极限：</strong>由单调递减且各项为正，有 $0\\lt a_n\\lt a_{n-1}\\lt a_{n-2}$，结合递推式得：<br>$$\\frac{n-1}{n+2} = \\frac{a_n}{a_{n-2}} \\lt \\frac{a_n}{a_{n-1}} \\lt 1$$因为 $\\lim_{n\\to\\infty}\\dfrac{n-1}{n+2} = 1$，由夹逼准则得 $\\displaystyle\\lim_{n\\to\\infty}\\dfrac{a_n}{a_{n-1}} = 1$。",
      keyPoint: "定积分递推式 + 单调性 + 夹逼准则求比值极限，是专升本与考研压轴经典套路！"
    },

    // ==================== 题型 34：有关无穷区间上广义积分的定义 ====================
    {
      id: 152, sec: 2, typeId: 157, page: 105, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "下列广义积分收敛的是（　）。",
      options: [
        { key: "A", text: "$\\displaystyle\\int_e^{+\\infty}\\dfrac{\\ln x}{x}\\mathrm{d}x$" },
        { key: "B", text: "$\\displaystyle\\int_e^{+\\infty}\\dfrac{\\mathrm{d}x}{x\\sqrt{\\ln x}}$" },
        { key: "C", text: "$\\displaystyle\\int_e^{+\\infty}\\dfrac{\\mathrm{d}x}{x\\ln x}$" },
        { key: "D", text: "$\\displaystyle\\int_e^{+\\infty}\\dfrac{\\mathrm{d}x}{x\\sqrt{\\ln^3 x}}$" }
      ],
      answer: "D",
      hint: "令 $u=\\ln x$，四个选项全部化为 $\\int_1^{+\\infty} \\frac{\\mathrm{d}u}{u^p}$，按 $p\\gt 1$ 收敛秒判！",
      solution: "作换元 $u=\\ln x$（$\\mathrm{d}u=\\frac{\\mathrm{d}x}{x}$，积分限 $[1,+\\infty)$）：<br>• A：$\\int_1^{+\\infty} u\\,\\mathrm{d}u$（$p=-1\\le 1$，发散）；<br>• B：$\\int_1^{+\\infty} u^{-\\frac{1}{2}}\\mathrm{d}u$（$p=\\frac{1}{2}\\le 1$，发散）；<br>• C：$\\int_1^{+\\infty} u^{-1}\\mathrm{d}u$（$p=1\\le 1$，发散）；<br>• D：$\\int_1^{+\\infty} u^{-\\frac{3}{2}}\\mathrm{d}u = \\left[-2u^{-\\frac{1}{2}}\\right]_1^{+\\infty} = 2$（$p=\\frac{3}{2}\\gt 1$，收敛）。<br>故选 <strong>D</strong>。",
      keyPoint: "记住对数型 $p$-积分：$\\int_e^{+\\infty}\\frac{\\mathrm{d}x}{x(\\ln x)^p}$ 当且仅当 $p\\gt 1$ 时收敛。"
    },
    {
      id: 153, sec: 2, typeId: 157, page: 105, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "下列广义积分发散的是（　）。",
      options: [
        { key: "A", text: "$\\displaystyle\\int_0^{+\\infty} 3x e^{-x^2}\\mathrm{d}x$" },
        { key: "B", text: "$\\displaystyle\\int_{-\\infty}^{-1} \\dfrac{1}{2x^3}\\mathrm{d}x$" },
        { key: "C", text: "$\\displaystyle\\int_{-\\infty}^{+\\infty} \\dfrac{3}{1+x^2}\\mathrm{d}x$" },
        { key: "D", text: "$\\displaystyle\\int_0^{+\\infty} \\dfrac{6x}{x^2+1}\\mathrm{d}x$" }
      ],
      answer: "D",
      hint: "逐项计算原函数在无穷远处的极限：D 中原函数是 $3\\ln(x^2+1)$，趋于 $+\\infty$！",
      solution: "• A：$\\left[-\\dfrac{3}{2}e^{-x^2}\\right]_0^{+\\infty} = \\dfrac{3}{2}$（收敛）；<br>• B：$\\left[-\\dfrac{1}{4x^2}\\right]_{-\\infty}^{-1} = -\\dfrac{1}{4}$（收敛）；<br>• C：$\\big[3\\arctan x\\big]_{-\\infty}^{+\\infty} = 3\\pi$（收敛）；<br>• D：$\\big[3\\ln(x^2+1)\\big]_0^{+\\infty} = +\\infty$（发散）。<br>故选 <strong>D</strong>。",
      keyPoint: "选项 D 当 $x\\to+\\infty$ 时 $\\frac{6x}{x^2+1}\\sim\\frac{6}{x}$（$p=1$），一眼看出发散！"
    },
    {
      id: 154, sec: 2, typeId: 157, page: 105, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "下列反常积分收敛的是（　）。",
      options: [
        { key: "A", text: "$\\displaystyle\\int_2^{+\\infty} \\dfrac{1}{\\sqrt{x}}\\mathrm{d}x$" },
        { key: "B", text: "$\\displaystyle\\int_2^{+\\infty} \\dfrac{\\ln x}{x}\\mathrm{d}x$" },
        { key: "C", text: "$\\displaystyle\\int_2^{+\\infty} \\dfrac{1}{x\\ln x}\\mathrm{d}x$" },
        { key: "D", text: "$\\displaystyle\\int_2^{+\\infty} \\dfrac{x}{e^x}\\mathrm{d}x$" }
      ],
      answer: "D",
      hint: "A 为 $p=\\frac{1}{2}\\le 1$，B、C 换元 $u=\\ln x$ 均发散，D 含指数衰减 $e^{-x}$ 必收敛！",
      solution: "• A：$p=\\dfrac{1}{2}\\le 1$，发散；<br>• B：原函数 $\\dfrac{1}{2}(\\ln x)^2\\to+\\infty$，发散；<br>• C：原函数 $\\ln(\\ln x)\\to+\\infty$，发散；<br>• D：分部积分得 $\\left[-(x+1)e^{-x}\\right]_2^{+\\infty} = 3e^{-2}$，收敛。<br>故选 <strong>D</strong>。",
      keyPoint: "指数函数 $e^x$ 增长远快于任意多项式，故 $\\int_a^{+\\infty} x^k e^{-x}\\mathrm{d}x$ 恒收敛。"
    },
    {
      id: 155, sec: 2, typeId: 157, page: 105, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "下列反常积分发散的是（　）。",
      options: [
        { key: "A", text: "$\\displaystyle\\int_0^{+\\infty} x e^{-x}\\mathrm{d}x$" },
        { key: "B", text: "$\\displaystyle\\int_0^{+\\infty} x e^{-x^2}\\mathrm{d}x$" },
        { key: "C", text: "$\\displaystyle\\int_0^{+\\infty} \\dfrac{\\arctan x}{1+x^2}\\mathrm{d}x$" },
        { key: "D", text: "$\\displaystyle\\int_0^{+\\infty} \\dfrac{x}{1+x^2}\\mathrm{d}x$" }
      ],
      answer: "D",
      hint: "A、B 含负指数衰减收敛，C 凑 $\\mathrm{d}(\\arctan x)$ 收敛到 $\\frac{\\pi^2}{8}$，D 原函数为 $\\frac{1}{2}\\ln(1+x^2)$ 发散！",
      solution: "• A：$\\big[-(x+1)e^{-x}\\big]_0^{+\\infty} = 1$（收敛）；<br>• B：$\\left[-\\dfrac{1}{2}e^{-x^2}\\right]_0^{+\\infty} = \\dfrac{1}{2}$（收敛）；<br>• C：$\\left[\\dfrac{1}{2}(\\arctan x)^2\\right]_0^{+\\infty} = \\dfrac{\\pi^2}{8}$（收敛）；<br>• D：$\\left[\\dfrac{1}{2}\\ln(1+x^2)\\right]_0^{+\\infty} = +\\infty$（发散）。<br>故选 <strong>D</strong>。",
      keyPoint: "当 $x\\to+\\infty$ 时 $\\frac{x}{1+x^2}\\sim\\frac{1}{x}$，属于 $p=1$ 发散型。"
    },

    // ==================== 题型 35：利用换元法计算无穷区间上广义积分 ====================
    {
      id: 156, sec: 2, typeId: 158, page: 105, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "$\\displaystyle\\int_0^{+\\infty} \\dfrac{\\mathrm{d}x}{x^2+4x+8} = \\underline{\\qquad}$。",
      answer: "$\\dfrac{\\pi}{8}$",
      hint: "分母配方 $x^2+4x+8 = (x+2)^2 + 2^2$，套用 $\\int\\frac{\\mathrm{d}u}{u^2+a^2} = \\frac{1}{a}\\arctan\\frac{u}{a}$。",
      solution: "$$\\int_0^{+\\infty} \\frac{\\mathrm{d}x}{(x+2)^2+4} = \\left[\\frac{1}{2}\\arctan\\frac{x+2}{2}\\right]_0^{+\\infty} = \\frac{1}{2}\\left(\\frac{\\pi}{2} - \\frac{\\pi}{4}\\right) = \\frac{\\pi}{8}$$",
      keyPoint: "二次无实根分母必配方成 $u^2+a^2$，别忘了 $\\arctan(+\\infty)=\\frac{\\pi}{2}$ 与 $\\arctan 1 = \\frac{\\pi}{4}$。"
    },
    {
      id: 157, sec: 2, typeId: 158, page: 106, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "求广义积分 $\\displaystyle\\int_0^{+\\infty} \\dfrac{x}{(1+x)^3}\\mathrm{d}x$。",
      answer: "$\\dfrac{1}{2}$",
      hint: "令 $u=1+x$（或分子配成 $(1+x)-1$ 拆项）。",
      solution: "令 $u=1+x$，则 $x=u-1$，$\\mathrm{d}x=\\mathrm{d}u$，积分限变为 $[1,+\\infty)$：<br>$$\\int_1^{+\\infty} \\frac{u-1}{u^3}\\mathrm{d}u = \\int_1^{+\\infty} \\left(u^{-2} - u^{-3}\\right)\\mathrm{d}u = \\left[-\\frac{1}{u} + \\frac{1}{2u^2}\\right]_1^{+\\infty} = 0 - \\left(-1 + \\frac{1}{2}\\right) = \\frac{1}{2}$$",
      keyPoint: "分母为单项高次幂 $(1+x)^n$ 时，令 $u=1+x$ 展开分子即可逐项积分。"
    },
    {
      id: 158, sec: 2, typeId: 158, page: 106, kind: "solve", diff: 1, tags: ["高频必考", "经典母题"],
      prompt: "试确定积分 $\\displaystyle\\int_1^{+\\infty} \\dfrac{\\mathrm{d}x}{x^a}$ 在 $a$ 取什么值时收敛，取什么值时发散。",
      answer: "当 $a\\gt 1$ 时收敛（积分值为 $\\dfrac{1}{a-1}$）；当 $a\\le 1$ 时发散。",
      hint: "按 $a=1$ 和 $a\\neq 1$ 分类写出原函数，再对上限 $b\\to+\\infty$ 取极限。",
      solution: "• <strong>当 $a=1$ 时：</strong><br>$$\\int_1^{+\\infty}\\frac{\\mathrm{d}x}{x} = \\lim_{b\\to+\\infty}\\Big[\\ln x\\Big]_1^b = \\lim_{b\\to+\\infty}\\ln b = +\\infty$$故发散。<br>• <strong>当 $a\\neq 1$ 时：</strong><br>$$\\int_1^{+\\infty} x^{-a}\\mathrm{d}x = \\lim_{b\\to+\\infty}\\left[\\frac{x^{1-a}}{1-a}\\right]_1^b = \\frac{1}{1-a}\\lim_{b\\to+\\infty}\\left(b^{1-a} - 1\\right)$$当 $a\\gt 1$ 时，$1-a\\lt 0$，$\\lim_{b\\to+\\infty} b^{1-a} = 0$，极限为 $\\dfrac{1}{a-1}$（收敛）；<br>当 $a\\lt 1$ 时，$1-a\\gt 0$，$\\lim_{b\\to+\\infty} b^{1-a} = +\\infty$（发散）。<br><strong>综上：</strong>当 $a\\gt 1$ 时收敛，当 $a\\le 1$ 时发散。",
      keyPoint: "这就是最核心的无穷限 $p$-积分基准定理，务必滚瓜烂熟！"
    },
    {
      id: 159, sec: 2, typeId: 158, page: 106, kind: "fill", diff: 1, tags: ["高频必考", "易错陷阱"],
      prompt: "已知 $\\displaystyle\\int_{-\\infty}^{+\\infty} e^{k|x|}\\mathrm{d}x = 1$，则 $k = \\underline{\\qquad}$。",
      answer: "$-2$",
      hint: "被积函数为偶函数，化为 $2\\int_0^{+\\infty} e^{kx}\\mathrm{d}x = 1$，收敛必有 $k\\lt 0$！",
      solution: "因为 $e^{k|x|}$ 为偶函数，所以<br>$$\\int_{-\\infty}^{+\\infty} e^{k|x|}\\mathrm{d}x = 2\\int_0^{+\\infty} e^{kx}\\mathrm{d}x$$要使该广义积分收敛，必须满足 $k\\lt 0$，此时<br>$$2\\int_0^{+\\infty} e^{kx}\\mathrm{d}x = 2\\left[\\frac{e^{kx}}{k}\\right]_0^{+\\infty} = 2\\left(0 - \\frac{1}{k}\\right) = -\\frac{2}{k} = 1 \\implies k = -2$$",
      keyPoint: "由偶函数对称性去掉绝对值，同时别忘了检查收敛条件 $k\\lt 0$！"
    },
    {
      id: 160, sec: 2, typeId: 158, page: 106, kind: "mcq", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "反常积分 ① $\\displaystyle\\int_{-\\infty}^0 \\dfrac{1}{x^2}e^{\\frac{1}{x}}\\mathrm{d}x$，② $\\displaystyle\\int_0^{+\\infty} \\dfrac{1}{x^2}e^{\\frac{1}{x}}\\mathrm{d}x$ 的敛散性为（　）。",
      options: [
        { key: "A", text: "① 收敛，② 收敛" },
        { key: "B", text: "① 收敛，② 发散" },
        { key: "C", text: "① 发散，② 收敛" },
        { key: "D", text: "① 发散，② 发散" }
      ],
      answer: "B",
      hint: "原函数是 $-e^{\\frac{1}{x}}$！仔细区分 $x\\to 0^-$ 时 $e^{\\frac{1}{x}}\\to 0$，而 $x\\to 0^+$ 时 $e^{\\frac{1}{x}}\\to +\\infty$！",
      solution: "注意到 $\\mathrm{d}\\left(-e^{\\frac{1}{x}}\\right) = \\dfrac{1}{x^2}e^{\\frac{1}{x}}\\mathrm{d}x$：<br>• ①：在 $x\\to 0^-$ 时 $\\dfrac{1}{x}\\to -\\infty \\Rightarrow e^{\\frac{1}{x}}\\to 0$；在 $x\\to -\\infty$ 时 $\\dfrac{1}{x}\\to 0 \\Rightarrow e^{\\frac{1}{x}}\\to 1$。故<br>$$\\int_{-\\infty}^0 \\frac{1}{x^2}e^{\\frac{1}{x}}\\mathrm{d}x = \\lim_{b\\to 0^-}(-e^{\\frac{1}{b}}) - \\lim_{a\\to -\\infty}(-e^{\\frac{1}{a}}) = 0 - (-1) = 1\\;\\text{（收敛）}$$• ②：在 $x\\to 0^+$ 时 $\\dfrac{1}{x}\\to +\\infty \\Rightarrow e^{\\frac{1}{x}}\\to +\\infty$，故 $\\int_0^1 \\frac{1}{x^2}e^{\\frac{1}{x}}\\mathrm{d}x = +\\infty$（发散）。<br>故选 <strong>B</strong>。",
      keyPoint: "经典陷阱：$e^{\\frac{1}{x}}$ 在 $0$ 处的左右极限截然不同（$0^-$ 为 $0$，$0^+$ 为 $+\\infty$）！"
    },
    {
      id: 161, sec: 2, typeId: 158, page: 106, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "$\\displaystyle\\int_{-\\infty}^{+\\infty} |x|\\cdot 3^{-x^2}\\mathrm{d}x = \\underline{\\qquad}$。",
      answer: "$\\dfrac{1}{\\ln 3}$",
      hint: "偶函数化为 $2\\int_0^{+\\infty} x\\cdot 3^{-x^2}\\mathrm{d}x$，再令 $u=x^2$。",
      solution: "被积函数为偶函数，故<br>$$\\int_{-\\infty}^{+\\infty} |x|\\cdot 3^{-x^2}\\mathrm{d}x = 2\\int_0^{+\\infty} x\\cdot 3^{-x^2}\\mathrm{d}x = \\int_0^{+\\infty} 3^{-x^2}\\,\\mathrm{d}(x^2) = \\left[-\\frac{3^{-u}}{\\ln 3}\\right]_0^{+\\infty} = 0 - \\left(-\\frac{1}{\\ln 3}\\right) = \\frac{1}{\\ln 3}$$",
      keyPoint: "套用指数积分公式 $\\int a^u\\mathrm{d}u = \\frac{a^u}{\\ln a} + C$，注意带负号时 $\\int 3^{-u}\\mathrm{d}u = -\\frac{3^{-u}}{\\ln 3} + C$。"
    },

    // ==================== 题型 36：利用分部积分法计算无穷区间上广义积分 ====================
    {
      id: 162, sec: 2, typeId: 159, page: 106, kind: "mcq", diff: 2, tags: ["高频必考"],
      prompt: "如果 $\\displaystyle\\lim_{x\\to\\infty}\\left(\\dfrac{1+x}{x}\\right)^{ax} = \\int_{-\\infty}^a t e^t\\,\\mathrm{d}t$，则 $a = \\text{（　）}$。",
      options: [
        { key: "A", text: "$0$" },
        { key: "B", text: "$1$" },
        { key: "C", text: "$2$" },
        { key: "D", text: "$3$" }
      ],
      answer: "C",
      hint: "左边由重要极限得 $e^a$，右边分部积分得 $(a-1)e^a$，联立解出 $a$。",
      solution: "• 左边 $= \\lim_{x\\to\\infty}\\left(1+\\dfrac{1}{x}\\right)^{ax} = e^a$；<br>• 右边分部积分：<br>$$\\int_{-\\infty}^a t e^t\\,\\mathrm{d}t = \\Big[t e^t\\Big]_{-\\infty}^a - \\int_{-\\infty}^a e^t\\,\\mathrm{d}t = a e^a - e^a = (a-1)e^a$$（注：$\\lim_{t\\to -\\infty} t e^t = 0$）。<br>由 $e^a = (a-1)e^a$ 且 $e^a\\gt 0$，得 $a-1 = 1 \\Rightarrow a = 2$。故选 <strong>C</strong>。",
      keyPoint: "重要极限与反常积分结合的经典综合题，记住 $\\lim_{t\\to-\\infty} t e^t = 0$。"
    },
    {
      id: 163, sec: 2, typeId: 159, page: 106, kind: "solve", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "已知 $\\displaystyle\\lim_{x\\to\\infty}\\left(\\dfrac{x-a}{x+a}\\right)^x = \\int_a^{+\\infty} 4x^2 e^{-2x}\\mathrm{d}x$，求常数 $a$ 的值。",
      answer: "$a = 0$ 或 $a = -1$",
      hint: "左边用重要极限得 $e^{-2a}$，右边两次分部积分得 $(2a^2+2a+1)e^{-2a}$，注意方程有两个实根！",
      solution: "• <strong>计算左边：</strong><br>$$\\lim_{x\\to\\infty}\\left(\\frac{x-a}{x+a}\\right)^x = \\lim_{x\\to\\infty}\\left(1 + \\frac{-2a}{x+a}\\right)^x = e^{\\lim_{x\\to\\infty}\\frac{-2ax}{x+a}} = e^{-2a}$$• <strong>计算右边（连续两次分部积分）：</strong><br>$$\\int_a^{+\\infty} 4x^2 e^{-2x}\\mathrm{d}x = \\Big[-2x^2 e^{-2x}\\Big]_a^{+\\infty} + 4\\int_a^{+\\infty} x e^{-2x}\\mathrm{d}x$$$$= 2a^2 e^{-2a} + \\Big[-2x e^{-2x}\\Big]_a^{+\\infty} + 2\\int_a^{+\\infty} e^{-2x}\\mathrm{d}x = 2a^2 e^{-2a} + 2a e^{-2a} + e^{-2a} = (2a^2+2a+1)e^{-2a}$$由等式成立得 $(2a^2+2a+1)e^{-2a} = e^{-2a}$，消去 $e^{-2a}\\gt 0$ 得 $2a^2+2a=0$，解得 $a=0$ 或 $a=-1$。",
      keyPoint: "两个根 $a=0$ 和 $a=-1$ 均使等式成立，切勿只写 $a=0$ 而漏掉 $a=-1$！"
    },
    {
      id: 164, sec: 2, typeId: 159, page: 106, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "求广义积分 $\\displaystyle\\int_1^{+\\infty} \\dfrac{\\arctan x}{x^2}\\mathrm{d}x$。",
      answer: "$\\dfrac{\\pi}{4} + \\dfrac{1}{2}\\ln 2$",
      hint: "把 $\\frac{1}{x^2}\\mathrm{d}x$ 凑成 $\\mathrm{d}\\left(-\\frac{1}{x}\\right)$ 分部积分，后面拆成 $\\frac{1}{x} - \\frac{x}{1+x^2}$。",
      solution: "用分部积分法：<br>$$\\int_1^{+\\infty} \\frac{\\arctan x}{x^2}\\mathrm{d}x = \\int_1^{+\\infty} \\arctan x\\,\\mathrm{d}\\left(-\\frac{1}{x}\\right) = \\left[-\\frac{\\arctan x}{x}\\right]_1^{+\\infty} + \\int_1^{+\\infty} \\frac{1}{x(1+x^2)}\\mathrm{d}x$$因为 $\\lim_{x\\to+\\infty}\\dfrac{\\arctan x}{x} = 0$，所以边界项 $= 0 - \\left(-\\dfrac{\\pi}{4}\\right) = \\dfrac{\\pi}{4}$。<br>对后项拆项：<br>$$\\int_1^{+\\infty}\\left(\\frac{1}{x} - \\frac{x}{1+x^2}\\right)\\mathrm{d}x = \\left[\\ln x - \\frac{1}{2}\\ln(1+x^2)\\right]_1^{+\\infty} = \\left[\\ln\\frac{x}{\\sqrt{1+x^2}}\\right]_1^{+\\infty} = \\ln 1 - \\ln\\frac{1}{\\sqrt{2}} = \\frac{1}{2}\\ln 2$$相加得 $\\dfrac{\\pi}{4} + \\dfrac{1}{2}\\ln 2$。",
      keyPoint: "把 $\\ln x - \\frac{1}{2}\\ln(1+x^2)$ 合并成 $\\ln\\frac{x}{\\sqrt{1+x^2}}$ 再取 $x\\to+\\infty$ 极限，避免 $\\infty - \\infty$ 误判发散！"
    },
    {
      id: 165, sec: 2, typeId: 159, page: 107, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "设函数 $f(x) = \\begin{cases} \\lambda e^{-\\lambda x}, & x\\gt 0, \\\\ 0, & x\\le 0, \\end{cases}\\;\\lambda\\gt 0$，则 $\\displaystyle\\int_{-\\infty}^{+\\infty} x f(x)\\mathrm{d}x = \\underline{\\qquad}$。",
      answer: "$\\dfrac{1}{\\lambda}$",
      hint: "利用分段性质化为 $\\int_0^{+\\infty} \\lambda x e^{-\\lambda x}\\mathrm{d}x$，做一次分部积分即可（即概率论指数分布的期望）。",
      solution: "$$\\int_{-\\infty}^{+\\infty} x f(x)\\mathrm{d}x = \\int_0^{+\\infty} x\\cdot\\lambda e^{-\\lambda x}\\mathrm{d}x = -\\int_0^{+\\infty} x\\,\\mathrm{d}(e^{-\\lambda x})$$$$= \\Big[-x e^{-\\lambda x}\\Big]_0^{+\\infty} + \\int_0^{+\\infty} e^{-\\lambda x}\\mathrm{d}x = 0 + \\left[-\\frac{1}{\\lambda}e^{-\\lambda x}\\right]_0^{+\\infty} = \\frac{1}{\\lambda}$$",
      keyPoint: "记住 $\\int_0^{+\\infty} x^n e^{-\\lambda x}\\mathrm{d}x = \\dfrac{n!}{\\lambda^{n+1}}\\;(\\lambda\\gt 0)$，此处 $n=1$ 直接得 $\\lambda\\cdot\\frac{1!}{\\lambda^2} = \\frac{1}{\\lambda}$！"
    },
    {
      id: 166, sec: 2, typeId: 159, page: 107, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "$\\displaystyle\\int_0^{+\\infty} \\dfrac{\\ln(1+x)}{(1+x)^2}\\mathrm{d}x = \\underline{\\qquad}$。",
      answer: "$1$",
      hint: "把 $\\frac{1}{(1+x)^2}\\mathrm{d}x$ 凑成 $\\mathrm{d}\\left(-\\frac{1}{1+x}\\right)$ 进行分部积分。",
      solution: "$$\\int_0^{+\\infty} \\frac{\\ln(1+x)}{(1+x)^2}\\mathrm{d}x = \\int_0^{+\\infty} \\ln(1+x)\\,\\mathrm{d}\\left(-\\frac{1}{1+x}\\right) = \\left[-\\frac{\\ln(1+x)}{1+x}\\right]_0^{+\\infty} + \\int_0^{+\\infty} \\frac{\\mathrm{d}x}{(1+x)^2}$$由洛必达法则知 $\\lim_{x\\to+\\infty}\\dfrac{\\ln(1+x)}{1+x}=0$，故边界项为 $0$，于是<br>$$\\text{原式} = \\left[-\\frac{1}{1+x}\\right]_0^{+\\infty} = 0 - (-1) = 1$$",
      keyPoint: "也可令 $u=1+x$ 化为 $\\int_1^{+\\infty}\\frac{\\ln u}{u^2}\\mathrm{d}u = 1$。"
    },

    // ==================== 题型 37：利用有理函数的积分计算无穷区间上广义积分 ====================
    {
      id: 167, sec: 2, typeId: 160, page: 107, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "$\\displaystyle\\int_5^{+\\infty} \\dfrac{1}{x^2-4x+3}\\mathrm{d}x = \\underline{\\qquad}$。",
      answer: "$\\dfrac{1}{2}\\ln 2$",
      hint: "因式分解 $x^2-4x+3 = (x-1)(x-3)$，裂项为 $\\frac{1}{2}\\left(\\frac{1}{x-3}-\\frac{1}{x-1}\\right)$，合并对数后再取极限！",
      solution: "裂项分解：$\\dfrac{1}{(x-1)(x-3)} = \\dfrac{1}{2}\\left(\\dfrac{1}{x-3} - \\dfrac{1}{x-1}\\right)$。<br>$$\\int_5^{+\\infty} \\frac{\\mathrm{d}x}{x^2-4x+3} = \\frac{1}{2}\\left[\\ln\\frac{x-3}{x-1}\\right]_5^{+\\infty} = \\frac{1}{2}\\left(\\ln 1 - \\ln\\frac{2}{4}\\right) = -\\frac{1}{2}\\ln\\frac{1}{2} = \\frac{1}{2}\\ln 2$$",
      keyPoint: "两项对数 $\\ln(x-3) - \\ln(x-1)$ 必须先合并成 $\\ln\\frac{x-3}{x-1}$ 再代上限 $+\\infty$！"
    },
    {
      id: 168, sec: 2, typeId: 160, page: 107, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "$\\displaystyle\\int_0^{+\\infty} \\dfrac{1}{x^2+2x+2}\\mathrm{d}x = \\underline{\\qquad}$。",
      answer: "$\\dfrac{\\pi}{4}$",
      hint: "分母配方 $x^2+2x+2 = (x+1)^2 + 1$。",
      solution: "$$\\int_0^{+\\infty} \\frac{\\mathrm{d}x}{(x+1)^2+1} = \\Big[\\arctan(x+1)\\Big]_0^{+\\infty} = \\frac{\\pi}{2} - \\frac{\\pi}{4} = \\frac{\\pi}{4}$$",
      keyPoint: "分母判别式 $\\Delta\\lt 0$ 时直接配方化为 $\\arctan$，简洁高效。"
    },
    {
      id: 169, sec: 2, typeId: 160, page: 107, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "$\\displaystyle\\int_2^{+\\infty} \\dfrac{5}{x^4+3x^2-4}\\mathrm{d}x = \\underline{\\qquad}$。",
      answer: "$\\dfrac{1}{2}\\ln 3 - \\dfrac{\\pi}{8}$",
      hint: "把分母看作 $x^2$ 的二次式分解：$x^4+3x^2-4 = (x^2-1)(x^2+4)$，于是 $\\frac{5}{(x^2-1)(x^2+4)} = \\frac{1}{x^2-1} - \\frac{1}{x^2+4}$！",
      solution: "因式分解并裂项：$\\dfrac{5}{x^4+3x^2-4} = \\dfrac{5}{(x^2-1)(x^2+4)} = \\dfrac{1}{x^2-1} - \\dfrac{1}{x^2+4}$。<br>分别积分：<br>$$\\int_2^{+\\infty}\\left(\\frac{1}{x^2-1} - \\frac{1}{x^2+4}\\right)\\mathrm{d}x = \\left[\\frac{1}{2}\\ln\\frac{x-1}{x+1} - \\frac{1}{2}\\arctan\\frac{x}{2}\\right]_2^{+\\infty}$$$$= \\left(0 - \\frac{\\pi}{4}\\right) - \\left(\\frac{1}{2}\\ln\\frac{1}{3} - \\frac{1}{2}\\cdot\\frac{\\pi}{4}\\right) = \\frac{1}{2}\\ln 3 - \\frac{\\pi}{8}$$",
      keyPoint: "双二次分母拆成 $\\frac{1}{x^2-1}$ 与 $\\frac{1}{x^2+4}$，分子恰好是 $(x^2+4)-(x^2-1)=5$，无需待定系数！"
    },

    // ==================== 题型 38：有关无穷区间上广义积分的最值问题 ====================
    {
      id: 170, sec: 2, typeId: 161, page: 107, kind: "mcq", diff: 2, tags: ["技巧题"],
      prompt: "若函数 $f(\\alpha) = \\displaystyle\\int_2^{+\\infty} \\dfrac{1}{x(\\ln x)^{\\alpha+1}}\\mathrm{d}x$ 在 $\\alpha=\\alpha_0$ 处取得最小值，则 $\\alpha_0 = \\text{（　）}$。",
      options: [
        { key: "A", text: "$-\\dfrac{1}{\\ln(\\ln 2)}$" },
        { key: "B", text: "$-\\ln(\\ln 2)$" },
        { key: "C", text: "$\\dfrac{1}{\\ln 2}$" },
        { key: "D", text: "$\\ln 2$" }
      ],
      answer: "A",
      hint: "先算出广义积分 $f(\\alpha) = \\dfrac{1}{\\alpha(\\ln 2)^\\alpha}\\;(\\alpha\\gt 0)$，再取对数求导找最小值点！（注：原书被积末尾误印为 $\\mathrm{d}\\alpha$，实为 $\\mathrm{d}x$）",
      solution: "令 $u=\\ln x$，则 $\\mathrm{d}u = \\dfrac{\\mathrm{d}x}{x}$，积分收敛需 $\\alpha+1\\gt 1$ 即 $\\alpha\\gt 0$：<br>$$f(\\alpha) = \\int_{\\ln 2}^{+\\infty} u^{-(\\alpha+1)}\\mathrm{d}u = \\left[-\\frac{u^{-\\alpha}}{\\alpha}\\right]_{\\ln 2}^{+\\infty} = \\frac{1}{\\alpha(\\ln 2)^\\alpha}\\;(\\alpha\\gt 0)$$为求 $f(\\alpha)$ 的最小值，等价于求 $\\ln f(\\alpha) = -\\ln\\alpha - \\alpha\\ln(\\ln 2)$ 的最小值：<br>$$\\big(\\ln f(\\alpha)\\big)' = -\\frac{1}{\\alpha} - \\ln(\\ln 2) = 0 \\implies \\alpha_0 = -\\frac{1}{\\ln(\\ln 2)}$$（因为 $0\\lt \\ln 2\\lt 1$，故 $\\ln(\\ln 2)\\lt 0$，$\\alpha_0\\gt 0$，且在 $\\alpha_0$ 左侧导数负、右侧导数正，确为最小值点）。故选 <strong>A</strong>。",
      keyPoint: "对乘积/幂指型正函数求极值时，先取自然对数再求导比直接求导简洁十倍！"
    },

    // ==================== 题型 39：有关无界函数广义积分的定义 ====================
    {
      id: 171, sec: 2, typeId: 162, page: 107, kind: "mcq", diff: 3, tags: ["高频必考", "易错陷阱", "经典母题"],
      prompt: "设 $p$ 为常数，若反常积分 $\\displaystyle\\int_0^1 \\dfrac{\\ln x}{x^p(1-x)^{1-p}}\\mathrm{d}x$ 收敛，则 $p$ 的取值范围是（　）。",
      options: [
        { key: "A", text: "$(-1, 1)$" },
        { key: "B", text: "$(-1, 2)$" },
        { key: "C", text: "$(-\\infty, 1)$" },
        { key: "D", text: "$(-\\infty, 2)$" }
      ],
      answer: "A",
      hint: "区间 $[0,1]$ 的两个端点 $x=0$ 和 $x=1$ 都是潜在瑕点！拆成 $\\int_0^{1/2}+\\int_{1/2}^1$ 分别判断收敛条件再取交集。",
      solution: "将积分拆为 $I_1 = \\int_0^{\\frac{1}{2}}\\dfrac{\\ln x}{x^p(1-x)^{1-p}}\\mathrm{d}x$ 与 $I_2 = \\int_{\\frac{1}{2}}^1\\dfrac{\\ln x}{x^p(1-x)^{1-p}}\\mathrm{d}x$：<br><strong>① 考察 $I_1$（瑕点 $x=0$）：</strong>当 $x\\to 0^+$ 时，$(1-x)^{1-p}\\to 1$，被积函数等价于 $\\dfrac{\\ln x}{x^p}$。<br>• 若 $p\\ge 1$，则在 $(0,\\frac{1}{2})$ 上 $|\\frac{\\ln x}{x^p}|\\ge \\frac{|\\ln x|}{x}$，而 $\\int_0^{\\frac{1}{2}}\\frac{-\\ln x}{x}\\mathrm{d}x = \\left[-\\frac{1}{2}(\\ln x)^2\\right]_0^{\\frac{1}{2}} = +\\infty$，发散；<br>• 若 $p\\lt 1$，取 $q\\in(p,1)$，因 $\\lim_{x\\to 0^+} x^{q-p}\\ln x = 0$，由比较判别法 $I_1$ 收敛。故 $I_1$ 收敛 $\\iff p\\lt 1$。<br><strong>② 考察 $I_2$（瑕点 $x=1$）：</strong>当 $x\\to 1^-$ 时，$x^p\\to 1$ 且 $\\ln x = \\ln[1-(1-x)]\\sim -(1-x)$，故<br>$$\\frac{\\ln x}{x^p(1-x)^{1-p}} \\sim -\\frac{1-x}{(1-x)^{1-p}} = -\\frac{1}{(1-x)^{-p}}$$由瑕积分 $p$-判别法，$I_2$ 收敛 $\\iff -p\\lt 1 \\iff p\\gt -1$。<br>综上，$I_1$ 与 $I_2$ 同时收敛 $\\iff -1\\lt p\\lt 1$。故选 <strong>A</strong>。",
      keyPoint: "右端点 $x\\to 1^-$ 时一定要用等价无穷小 $\\ln x \\sim x-1$ 与分母约分，不能把 $\\ln x$ 当成非零常数！"
    },

    // ==================== 题型 40：利用换元法计算无界函数广义积分 ====================
    {
      id: 172, sec: 2, typeId: 163, page: 107, kind: "fill", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "$\\displaystyle\\int_{\\sqrt{5}}^5 \\dfrac{x}{\\sqrt{|x^2-9|}}\\mathrm{d}x = \\underline{\\qquad}$。",
      answer: "$6$",
      hint: "区间内部 $x=3$ 是瑕点！必须以 $x=3$ 为界拆成 $\\int_{\\sqrt{5}}^3 + \\int_3^5$ 去绝对值并分别计算！",
      solution: "因为 $x=3\\in(\\sqrt{5},5)$ 是被积函数的瑕点，按 $x=3$ 拆分：<br>$$\\int_{\\sqrt{5}}^5 \\frac{x}{\\sqrt{|x^2-9|}}\\mathrm{d}x = \\int_{\\sqrt{5}}^3 \\frac{x}{\\sqrt{9-x^2}}\\mathrm{d}x + \\int_3^5 \\frac{x}{\\sqrt{x^2-9}}\\mathrm{d}x$$$$= \\lim_{t\\to 3^-}\\Big[-\\sqrt{9-x^2}\\Big]_{\\sqrt{5}}^t + \\lim_{s\\to 3^+}\\Big[\\sqrt{x^2-9}\\Big]_s^5 = (0 + \\sqrt{9-5}) + (\\sqrt{25-9} - 0) = 2 + 4 = 6$$",
      keyPoint: "区间内瑕点必须拆开！两段分别凑微分 $\\frac{1}{2}\\mathrm{d}(9-x^2)$ 和 $\\frac{1}{2}\\mathrm{d}(x^2-9)$，均收敛，相加得 $6$。"
    },

    // ==================== 题型 41：直角坐标系下利用定积分求平面图形的面积 ====================
    {
      id: 173, sec: 2, typeId: 164, page: 108, kind: "mcq", diff: 1, tags: ["高频必考", "经典母题"],
      prompt: "设在区间 $[a,b]$ 上，$f(x)\\gt 0,\\;f'(x)\\lt 0,\\;f''(x)\\gt 0$。令 $S_1 = \\displaystyle\\int_a^b f(x)\\mathrm{d}x,\\;S_2 = f(b)(b-a),\\;S_3 = \\dfrac{1}{2}\\big[f(a)+f(b)\\big](b-a)$，则（　）。",
      options: [
        { key: "A", text: "$S_1 \\lt S_2 \\lt S_3$" },
        { key: "B", text: "$S_2 \\lt S_1 \\lt S_3$" },
        { key: "C", text: "$S_3 \\lt S_1 \\lt S_2$" },
        { key: "D", text: "$S_2 \\lt S_3 \\lt S_1$" }
      ],
      answer: "B",
      hint: "数形结合！画出「在 $x$ 轴上方、单调递减、凹弧（下凸）」的曲线，比较曲边梯形 $S_1$、小矩形 $S_2$、直边梯形 $S_3$ 的面积！",
      solution: "由已知条件：<br>• $f(x)\\gt 0$：曲线在 $x$ 轴上方；<br>• $f'(x)\\lt 0$：曲线在 $[a,b]$ 上严格单调递减，故 $f(b)$ 是最小值，小矩形面积 $S_2 = f(b)(b-a) \\lt \\int_a^b f(x)\\mathrm{d}x = S_1$；<br>• $f''(x)\\gt 0$：曲线在 $[a,b]$ 上严格下凸（凹的），即曲线完全位于端点 $(a,f(a))$ 与 $(b,f(b))$ 连线（弦）的下方，故曲边梯形面积 $S_1$ 小于直边梯形面积 $S_3 = \\dfrac{1}{2}[f(a)+f(b)](b-a)$。<br>综上，$S_2 \\lt S_1 \\lt S_3$。故选 <strong>B</strong>。",
      keyPoint: "「画草图法」秒杀定积分与几何面积比较题：$f''\\gt 0$ 曲线在弦下，$f''\\lt 0$ 曲线在弦上！"
    },
    {
      id: 174, sec: 2, typeId: 164, page: 108, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "由曲线 $y = x + \\dfrac{1}{x}$ 和直线 $x=2$ 及 $y=2$ 所围成的图形面积 $S = \\underline{\\qquad}$。",
      answer: "$\\ln 2 - \\dfrac{1}{2}$",
      hint: "先求 $y=x+\\frac{1}{x}$ 与 $y=2$ 的交点：$x+\\frac{1}{x}=2 \\Rightarrow x=1$；在 $[1,2]$ 上 $x+\\frac{1}{x}\\ge 2$。",
      solution: "联立 $x+\\dfrac{1}{x}=2$ 得 $(x-1)^2=0 \\Rightarrow x=1$（即相切于点 $(1,2)$）。<br>在区间 $[1,2]$ 上，恒有 $x+\\dfrac{1}{x}\\ge 2$，故所围图形面积为：<br>$$S = \\int_1^2 \\left(x + \\frac{1}{x} - 2\\right)\\mathrm{d}x = \\left[\\frac{1}{2}x^2 + \\ln x - 2x\\right]_1^2 = (2 + \\ln 2 - 4) - \\left(\\frac{1}{2} + 0 - 2\\right) = \\ln 2 - \\frac{1}{2}$$",
      keyPoint: "由均值不等式 $x+\\frac{1}{x}\\ge 2\\;(x\\gt 0)$ 立刻确认曲线在直线 $y=2$ 上方。"
    },
    {
      id: 175, sec: 2, typeId: 164, page: 108, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "由曲线 $y = \\dfrac{4}{x}$ 和直线 $y=x$ 及 $y=4x$ 在第一象限中围成的平面图形面积为 $\\underline{\\qquad}$。",
      answer: "$4\\ln 2$",
      hint: "先求三个交点：$(0,0)$、$(1,4)$、$(2,2)$，以 $x=1$ 为界分 $[0,1]$ 与 $[1,2]$ 两段积分！",
      solution: "求第一象限内各交点：<br>• $y=x$ 与 $y=4x$ 交于 $(0,0)$；<br>• $y=4x$ 与 $y=\\dfrac{4}{x}$ 交于 $(1,4)$；<br>• $y=x$ 与 $y=\\dfrac{4}{x}$ 交于 $(2,2)$。<br>以 $x=1$ 为界分两段（上边界从 $y=4x$ 切换为 $y=\\frac{4}{x}$，下边界始终为 $y=x$）：<br>$$S = \\int_0^1 (4x - x)\\mathrm{d}x + \\int_1^2 \\left(\\frac{4}{x} - x\\right)\\mathrm{d}x = \\left[\\frac{3}{2}x^2\\right]_0^1 + \\left[4\\ln x - \\frac{1}{2}x^2\\right]_1^2 = \\frac{3}{2} + \\left(4\\ln 2 - 2 + \\frac{1}{2}\\right) = 4\\ln 2$$",
      keyPoint: "两条直线与双曲线围成曲边三角形，结果中常数项 $\\frac{3}{2}$ 与 $-\\frac{3}{2}$ 恰好抵消，只剩 $4\\ln 2$！（注：教材图 3-1 曲线标注误印为 $y=\\frac{x}{4}$，以题干 $y=\\frac{4}{x}$ 为准）"
    },
    {
      id: 176, sec: 2, typeId: 164, page: 108, kind: "mcq", diff: 1, tags: ["高频必考", "易错陷阱"],
      prompt: "曲线 $y = x(x-1)(2-x)$ 与 $x$ 轴所围图形的面积可表示为（　）。",
      options: [
        { key: "A", text: "$-\\displaystyle\\int_0^2 x(x-1)(2-x)\\mathrm{d}x$" },
        { key: "B", text: "$\\displaystyle\\int_0^1 x(x-1)(2-x)\\mathrm{d}x - \\int_1^2 x(x-1)(2-x)\\mathrm{d}x$" },
        { key: "C", text: "$-\\displaystyle\\int_0^1 x(x-1)(2-x)\\mathrm{d}x + \\int_1^2 x(x-1)(2-x)\\mathrm{d}x$" },
        { key: "D", text: "$\\displaystyle\\int_0^2 x(x-1)(2-x)\\mathrm{d}x$" }
      ],
      answer: "C",
      hint: "标出零点 $x=0,1,2$，分别代入 $x=0.5$ 和 $x=1.5$ 判断 $y$ 的正负号！",
      solution: "曲线与 $x$ 轴交于 $x=0,\\;1,\\;2$：<br>• 当 $x\\in(0,1)$ 时，$x\\gt 0,\\;x-1\\lt 0,\\;2-x\\gt 0 \\Rightarrow y\\lt 0$（曲线在 $x$ 轴下方，取负号）；<br>• 当 $x\\in(1,2)$ 时，$x\\gt 0,\\;x-1\\gt 0,\\;2-x\\gt 0 \\Rightarrow y\\gt 0$（曲线在 $x$ 轴上方，取正号）。<br>故面积 $S = \\int_0^2 |y|\\,\\mathrm{d}x = -\\int_0^1 x(x-1)(2-x)\\mathrm{d}x + \\int_1^2 x(x-1)(2-x)\\mathrm{d}x$。故选 <strong>C</strong>。",
      keyPoint: "求面积必须写 $\\int |y|\\mathrm{d}x$！绝不能不判符号直接从 $0$ 积到 $2$（直接积分会正负抵消得 $0$）。"
    },
    {
      id: 177, sec: 2, typeId: 164, page: 108, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "曲线 $y = -x^3+x^2+2x$ 与 $x$ 轴所围的图形的面积 $A = \\underline{\\qquad}$。",
      answer: "$\\dfrac{37}{12}$",
      hint: "因式分解 $y = -x(x-2)(x+1)$，零点为 $-1,0,2$，在 $[-1,0]$ 上 $y\\le 0$，在 $[0,2]$ 上 $y\\ge 0$。",
      solution: "因式分解得 $y = -x(x^2-x-2) = -x(x-2)(x+1)$，与 $x$ 轴交于 $x=-1,\\;0,\\;2$。<br>• 在 $[-1,0]$ 上，$y\\le 0$；<br>• 在 $[0,2]$ 上，$y\\ge 0$。<br>故面积为：<br>$$A = \\int_{-1}^0 (x^3-x^2-2x)\\mathrm{d}x + \\int_0^2 (-x^3+x^2+2x)\\mathrm{d}x$$$$= \\left[\\frac{x^4}{4}-\\frac{x^3}{3}-x^2\\right]_{-1}^0 + \\left[-\\frac{x^4}{4}+\\frac{x^3}{3}+x^2\\right]_0^2 = \\frac{5}{12} + \\frac{8}{3} = \\frac{37}{12}$$",
      keyPoint: "注意 $[-1,0]$ 段面积为 $0 - (\\frac{1}{4}+\\frac{1}{3}-1) = \\frac{5}{12}\\gt 0$，算完每段都应核对是否为正！"
    },
    {
      id: 178, sec: 2, typeId: 164, page: 109, kind: "mcq", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "如图，曲线段 $DA$ 的方程为 $y=f(x)$（$D$ 在 $y$ 轴正半轴上，$A(a,f(a))$ 在第一象限，过 $A$ 分别作垂线交 $x$ 轴于 $B(a,0)$、交 $y$ 轴于 $C(0,f(a))$），函数 $f(x)$ 在区间 $[0,a]$ 上有连续的导数，则定积分 $\\displaystyle\\int_0^a x f'(x)\\mathrm{d}x$ 等于（　）。",
      options: [
        { key: "A", text: "曲边梯形 $ABOD$ 面积" },
        { key: "B", text: "梯形 $ABOD$ 面积" },
        { key: "C", text: "曲边三角形 $ACD$ 面积" },
        { key: "D", text: "三角形 $ACD$ 面积" }
      ],
      answer: "C",
      hint: "对 $\\int_0^a x f'(x)\\mathrm{d}x$ 做一次分部积分，变成 $a f(a) - \\int_0^a f(x)\\mathrm{d}x$，再看几何图形！",
      solution: "由分部积分法：<br>$$\\int_0^a x f'(x)\\mathrm{d}x = \\Big[x f(x)\\Big]_0^a - \\int_0^a f(x)\\mathrm{d}x = a f(a) - \\int_0^a f(x)\\mathrm{d}x$$从几何意义看：$a f(a)$ 是矩形 $OBAC$ 的面积，$\\int_0^a f(x)\\mathrm{d}x$ 是曲边梯形 $ABOD$ 的面积，两者之差恰好是左上角<strong>曲边三角形 $ACD$ 的面积</strong>。故选 <strong>C</strong>。",
      keyPoint: "也可直接理解为 $Y$ 型面积：$\\int_0^a x\\,\\mathrm{d}y = \\int_{f(0)}^{f(a)} x(y)\\mathrm{d}y$，正好是曲线 $DA$ 与 $y$ 轴之间曲边三角形 $ACD$ 的面积！"
    },

    // ==================== 题型 42：与平面图形面积有关的应用题 ====================
    {
      id: 179, sec: 2, typeId: 165, page: 109, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "从点 $(2,0)$ 引两条直线与曲线 $y=x^3$ 相切，求这两条切线与曲线 $y=x^3$ 所围图形的面积 $S$。",
      answer: "$\\dfrac{27}{4}$",
      hint: "设切点 $(x_0, x_0^3)$，写出切线方程并代入 $(2,0)$ 解出两个切点 $x_0=0$ 与 $x_0=3$！",
      solution: "设切点为 $(x_0, x_0^3)$，由 $y'=3x^2$ 得切线方程：<br>$y - x_0^3 = 3x_0^2(x - x_0)$。<br>因切线过点 $(2,0)$，代入得：$-x_0^3 = 3x_0^2(2 - x_0) \\Rightarrow 2x_0^2(x_0 - 3) = 0$，解得 $x_0 = 0$ 或 $x_0 = 3$。<br>• 当 $x_0=0$ 时，切线为 $y=0$（即 $x$ 轴）；<br>• 当 $x_0=3$ 时，切点为 $(3,27)$，切线为 $y = 27(x-2)$。<br>在 $[0,3]$ 上曲线 $y=x^3$ 位于两切线上方，所围图形面积 $=$ 曲边梯形面积 $-$ 右侧直角三角形面积：<br>$$S = \\int_0^3 x^3\\mathrm{d}x - \\frac{1}{2}(3-2)\\cdot 27 = \\left[\\frac{x^4}{4}\\right]_0^3 - \\frac{27}{2} = \\frac{81}{4} - \\frac{54}{4} = \\frac{27}{4}$$",
      keyPoint: "求「过曲线外一点的切线」一定要先设切点 $(x_0, y_0)$，切勿把 $(2,0)$ 当作切点！"
    },
    {
      id: 180, sec: 2, typeId: 165, page: 109, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "在第一象限内，求曲线 $y=-x^2+1$ 上的一点，使该点处的切线与所给曲线及两坐标轴围成的图形面积最小，并求此最小面积。",
      answer: "所求点为 $\\left(\\dfrac{\\sqrt{3}}{3},\\;\\dfrac{2}{3}\\right)$，最小面积为 $\\dfrac{4\\sqrt{3}}{9} - \\dfrac{2}{3}$。",
      hint: "设第一象限内切点 $(a, 1-a^2)\\;(0\\lt a\\lt 1)$，求出切线与两轴截距构成的直角三角形面积，再减去曲边面积 $\\frac{2}{3}$！",
      solution: "设所求切点为 $(a, 1-a^2)$，其中 $0\\lt a\\lt 1$。由 $y'=-2x$，切线方程为：<br>$$y - (1-a^2) = -2a(x-a) \\implies y = -2ax + (1+a^2)$$该切线与 $y$ 轴交于 $(0, 1+a^2)$，与 $x$ 轴交于 $\\left(\\dfrac{1+a^2}{2a}, 0\\right)$。<br>因抛物线 $y=-x^2+1$ 上凸，切线完全位于曲线上方，所围图形面积 $=$ 切线与两坐标轴围成的直角三角形面积 $-$ 抛物线在第一象限下的面积：<br>$$S(a) = \\frac{1}{2}(1+a^2)\\cdot\\frac{1+a^2}{2a} - \\int_0^1 (1-x^2)\\mathrm{d}x = \\frac{(1+a^2)^2}{4a} - \\frac{2}{3}$$求导找最值：<br>$$S'(a) = \\frac{4a(1+a^2)\\cdot 4a - 4(1+a^2)^2}{16a^2} = \\frac{(1+a^2)(3a^2-1)}{4a^2}$$令 $S'(a)=0$，在 $(0,1)$ 内得唯一驻点 $a = \\dfrac{\\sqrt{3}}{3}$。左侧 $S'\\lt 0$，右侧 $S'\\gt 0$，故在 $a=\\dfrac{\\sqrt{3}}{3}$ 处面积最小。<br>此时 $y = 1 - \\dfrac{1}{3} = \\dfrac{2}{3}$，点为 $\\left(\\dfrac{\\sqrt{3}}{3}, \\dfrac{2}{3}\\right)$，最小面积 $S_{\\min} = \\dfrac{(4/3)^2}{4\\sqrt{3}/3} - \\dfrac{2}{3} = \\dfrac{4\\sqrt{3}}{9} - \\dfrac{2}{3}$。",
      keyPoint: "将所求不规则区域转化为「大直角三角形 $-$ 定值曲边面积 $\\frac{2}{3}$」，一步写出目标函数！"
    },
    {
      id: 181, sec: 2, typeId: 165, page: 109, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "已知曲线 $y = a\\sqrt{x}\\;(a\\gt 0)$ 与曲线 $y = \\ln\\sqrt{x}$ 在点 $(x_0, y_0)$ 处有公共切线，求：<br>（1）常数 $a$ 及切点 $(x_0, y_0)$；<br>（2）两曲线与 $x$ 轴围成的平面图形的面积 $S$。",
      answer: "（1）$a = \\dfrac{1}{e}$，切点 $(e^2, 1)$；（2）$S = \\dfrac{e^2}{6} - \\dfrac{1}{2}$。",
      hint: "（1）有公共切线即函数值相等且导数值相等；（2）用 $Y$ 型积分（对 $y$ 从 $0$ 积到 $1$）免分段更简单！",
      solution: "<strong>（1）求 $a$ 与切点：</strong><br>两曲线在 $(x_0, y_0)$ 处有公共切线，须满足：<br>$$\\begin{cases} a\\sqrt{x_0} = \\ln\\sqrt{x_0} = \\dfrac{1}{2}\\ln x_0, \\\\ \\dfrac{a}{2\\sqrt{x_0}} = \\dfrac{1}{2x_0}. \\end{cases}$$由第二式得 $a\\sqrt{x_0} = 1$，代入第一式得 $\\dfrac{1}{2}\\ln x_0 = 1 \\Rightarrow x_0 = e^2$。<br>于是 $y_0 = 1$，$a = \\dfrac{1}{\\sqrt{e^2}} = \\dfrac{1}{e}$，切点为 $(e^2, 1)$。<br><strong>（2）求面积 $S$：</strong><br><strong>方法一（$Y$ 型积分，不分段！）：</strong>反解得 $x = e^2 y^2$（左）与 $x = e^{2y}$（右），$y\\in[0,1]$：<br>$$S = \\int_0^1 \\left(e^{2y} - e^2 y^2\\right)\\mathrm{d}y = \\left[\\frac{1}{2}e^{2y} - \\frac{e^2}{3}y^3\\right]_0^1 = \\left(\\frac{e^2}{2} - \\frac{e^2}{3}\\right) - \\frac{1}{2} = \\frac{e^2}{6} - \\frac{1}{2}$$<strong>方法二（$X$ 型）：</strong>$S = \\int_0^{e^2}\\frac{1}{e}\\sqrt{x}\\,\\mathrm{d}x - \\int_1^{e^2}\\frac{1}{2}\\ln x\\,\\mathrm{d}x = \\frac{2}{3}e^2 - \\frac{1}{2}(e^2+1) = \\frac{e^2}{6} - \\frac{1}{2}$。",
      keyPoint: "对比两种积分方向：选 $y$ 作积分变量不仅不用分段，而且不用对 $\\ln x$ 做分部积分，省时一半！"
    },
    {
      id: 182, sec: 2, typeId: 165, page: 110, kind: "solve", diff: 3, tags: ["高频必考", "经典母题"],
      prompt: "已知抛物线 $y = px^2+qx\\;(p\\lt 0,\\;q\\gt 0)$ 在第一象限内与直线 $x+y=5$ 相切，且此抛物线与 $x$ 轴所围成的平面图形面积为 $S$。求出 $p$ 与 $q$ 为何值时 $S$ 最大，并求出最大值。",
      answer: "当 $p = -\\dfrac{4}{5},\\;q = 3$ 时，$S$ 取得最大值 $\\dfrac{225}{32}$。",
      hint: "设第一象限内切点为 $(x_0, 5-x_0)\\;(0\\lt x_0\\lt 5)$，用 $x_0$ 表示出 $p$ 与 $q$，代入面积公式 $S = \\frac{q^3}{6p^2}$ 再求导！",
      solution: "设切点为 $(x_0, y_0)$，因切点在第一象限且在直线 $y=5-x$ 上，有 $0\\lt x_0\\lt 5$，$y_0 = 5 - x_0$。<br>由相切条件（函数值与导数值均相等）：<br>$$\\begin{cases} p x_0^2 + q x_0 = 5 - x_0, \\\\ 2p x_0 + q = -1. \\end{cases}$$由第二式 $q = -1 - 2p x_0$ 代入第一式得：$-p x_0^2 - x_0 = 5 - x_0 \\Rightarrow p = -\\dfrac{5}{x_0^2}$，进而 $q = \\dfrac{10}{x_0} - 1$（由 $0\\lt x_0\\lt 5$ 知 $p\\lt 0,\\;q\\gt 0$ 满足条件）。<br>抛物线与 $x$ 轴交于 $x=0$ 与 $x=-\\dfrac{q}{p}$，故面积：<br>$$S = \\int_0^{-q/p}(px^2+qx)\\mathrm{d}x = \\left[\\frac{p}{3}x^3 + \\frac{q}{2}x^2\\right]_0^{-q/p} = \\frac{q^3}{6p^2} = \\frac{(10-x_0)^3/x_0^3}{6\\cdot 25/x_0^4} = \\frac{x_0(10-x_0)^3}{150}$$求导得：<br>$$S'(x_0) = \\frac{(10-x_0)^2(10-4x_0)}{150}$$在 $(0,5)$ 内令 $S'(x_0)=0$ 得唯一驻点 $x_0 = \\dfrac{5}{2}$；左侧 $S'\\gt 0$，右侧 $S'\\lt 0$，故在 $x_0=\\dfrac{5}{2}$ 处取最大值。<br>此时 $p = -\\dfrac{5}{(5/2)^2} = -\\dfrac{4}{5}$，$q = \\dfrac{10}{5/2} - 1 = 3$，$S_{\\max} = \\dfrac{\\frac{5}{2}\\cdot\\left(\\frac{15}{2}\\right)^3}{150} = \\dfrac{225}{32}$。",
      keyPoint: "以切点横坐标 $x_0$ 为中间参数，瞬间把二元约束最值变成一元函数求导，丝滑解出！"
    },
    {
      id: 183, sec: 2, typeId: 165, page: 110, kind: "solve", diff: 3, tags: ["技巧题"],
      prompt: "已知曲线 $L: \\begin{cases} x = f(t), \\\\ y = \\cos t, \\end{cases}\\;\\left(0\\le t\\lt \\dfrac{\\pi}{2}\\right)$，其中函数 $f(t)$ 具有连续导数，且 $f(0)=0,\\;f'(t)\\gt 0\\;\\left(0\\lt t\\lt \\dfrac{\\pi}{2}\\right)$。若曲线 $L$ 的切线与 $x$ 轴的交点到切点的距离恒为 $1$，求函数 $f(t)$ 的表达式，并求以曲线 $L$ 及 $x$ 轴和 $y$ 轴为边界的区域面积。",
      answer: "$f(t) = \\ln(\\sec t + \\tan t) - \\sin t\\;\\left(0\\le t\\lt \\dfrac{\\pi}{2}\\right)$；区域面积为 $\\dfrac{\\pi}{4}$。",
      hint: "写出切线在 $x$ 轴的截距，利用勾股定理列出关于 $f'(t)$ 的方程，解得 $f'(t) = \\sec t - \\cos t$！",
      solution: "<strong>① 求 $f(t)$：</strong><br>曲线在参数 $t$ 处切线斜率为 $\\dfrac{\\mathrm{d}y}{\\mathrm{d}x} = \\dfrac{-\\sin t}{f'(t)}$，切线方程为：<br>$$Y - \\cos t = -\\frac{\\sin t}{f'(t)}\\big(X - f(t)\\big)$$令 $Y=0$，得切线与 $x$ 轴交点横坐标满足 $X - f(t) = \\dfrac{\\cos t\\,f'(t)}{\\sin t}$。<br>由交点到切点 $(f(t),\\cos t)$ 的距离恒为 $1$，有：<br>$$\\left(\\frac{\\cos t\\,f'(t)}{\\sin t}\\right)^2 + \\cos^2 t = 1 \\implies \\frac{\\cos^2 t}{\\sin^2 t}[f'(t)]^2 = 1 - \\cos^2 t = \\sin^2 t$$因 $0\\lt t\\lt \\dfrac{\\pi}{2}$ 且 $f'(t)\\gt 0$，开方得：<br>$$f'(t) = \\frac{\\sin^2 t}{\\cos t} = \\frac{1 - \\cos^2 t}{\\cos t} = \\sec t - \\cos t$$结合初值 $f(0)=0$ 积分：<br>$$f(t) = \\int_0^t (\\sec u - \\cos u)\\mathrm{d}u = \\ln(\\sec t + \\tan t) - \\sin t\\;\\left(0\\le t\\lt \\frac{\\pi}{2}\\right)$$<strong>② 求区域面积：</strong><br>当 $t$ 从 $0$ 增至 $\\dfrac{\\pi}{2}$ 时，$x=f(t)$ 从 $0$ 单调增至 $+\\infty$，$y=\\cos t$ 从 $1$ 单调减至 $0$，故广义面积为：<br>$$S = \\int_0^{+\\infty} y\\,\\mathrm{d}x = \\int_0^{\\frac{\\pi}{2}} \\cos t\\cdot f'(t)\\mathrm{d}t = \\int_0^{\\frac{\\pi}{2}} \\cos t\\cdot\\frac{\\sin^2 t}{\\cos t}\\mathrm{d}t = \\int_0^{\\frac{\\pi}{2}} \\sin^2 t\\,\\mathrm{d}t = \\frac{\\pi}{4}$$",
      keyPoint: "这是一条著名的曳物线（Tractrix）！注意算面积时直接代入 $f'(t)=\\frac{\\sin^2 t}{\\cos t}$，与 $\\cos t$ 瞬间约分！"
    },
    {
      id: 184, sec: 2, typeId: 165, page: 110, kind: "proof", diff: 3, tags: ["经典母题"],
      prompt: "设曲线 $y=x^2$ 与它两条相互垂直的切线所围平面图形的面积为 $S$，其中一条切线与曲线相切于点 $A(a, a^2),\\;a\\gt 0$。证明：当 $a=\\dfrac{1}{2}$ 时，面积 $S$ 最小。",
      answer: "求出另一切点 $b=-\\dfrac{1}{4a}$ 及两切线交点 $x_0=\\dfrac{a+b}{2}$，得 $S(a) = \\dfrac{1}{12}\\left(a+\\dfrac{1}{4a}\\right)^3$，由均值不等式（或求导）知 $a=\\dfrac{1}{2}$ 时 $S$ 最小。",
      hint: "设另一条切线的切点为 $B(b, b^2)$，利用斜率乘积 $2a\\cdot 2b = -1$ 得 $b=-\\frac{1}{4a}$，算出面积 $S(a)$！",
      solution: "<strong>证明：</strong>设另一条切线的切点为 $B(b, b^2)$。因两条切线斜率分别为 $2a,\\;2b$ 且互相垂直，有 $2a\\cdot 2b = -1 \\Rightarrow b = -\\dfrac{1}{4a}\\lt 0$。<br>两条切线方程分别为：$L_1: y = 2ax - a^2$，$L_2: y = 2bx - b^2$。<br>联立求两切线交点横坐标：$2ax - a^2 = 2bx - b^2 \\Rightarrow x_0 = \\dfrac{a+b}{2}$。<br>因抛物线 $y=x^2$ 下凸，位于两切线上方，所围图形面积为：<br>$$S = \\int_b^{x_0}\\big[x^2 - (2bx-b^2)\\big]\\mathrm{d}x + \\int_{x_0}^a\\big[x^2 - (2ax-a^2)\\big]\\mathrm{d}x$$$$= \\int_b^{x_0}(x-b)^2\\mathrm{d}x + \\int_{x_0}^a (x-a)^2\\mathrm{d}x = \\frac{(x_0-b)^3}{3} + \\frac{(a-x_0)^3}{3} = \\frac{(a-b)^3}{12}$$将 $b = -\\dfrac{1}{4a}$ 代入得：<br>$$S(a) = \\frac{1}{12}\\left(a + \\frac{1}{4a}\\right)^3\\;(a\\gt 0)$$由均值不等式，$a + \\dfrac{1}{4a} \\ge 2\\sqrt{a\\cdot\\dfrac{1}{4a}} = 1$，当且仅当 $a = \\dfrac{1}{4a}$ 即 $a = \\dfrac{1}{2}$ 时等号成立（亦可求导 $S'(a)=\\frac{1}{4}(a+\\frac{1}{4a})^2(1-\\frac{1}{4a^2})=0$ 验证）。<br>故当 $a=\\dfrac{1}{2}$ 时，面积 $S$ 取得最小值 $\\dfrac{1}{12}$。证毕。",
      keyPoint: "抛物线 $y=x^2$ 与任意两条切线围成的面积恒等于 $\\dfrac{(a-b)^3}{12}$，配成完全平方 $(x-a)^2$ 积分极其优雅！"
    },
    {
      id: 185, sec: 2, typeId: 165, page: 110, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "已知曲线 $L: y=\\dfrac{4}{9}x^2\\;(x\\ge 0)$，点 $O(0,0)$，点 $A(0,1)$。设 $P$ 是 $L$ 上的动点，$S$ 是直线 $OA$ 与直线 $AP$ 及曲线 $L$ 所围图形的面积。若 $P$ 运动到点 $(3,4)$ 时沿 $x$ 轴正向的速度是 $4$，求此时 $S$ 关于时间 $t$ 的变化率。",
      answer: "$10$",
      hint: "设动点 $P\\left(x, \\frac{4}{9}x^2\\right)$，用直角梯形面积减去曲边面积写出 $S(x)$，再用链式法则 $\\frac{\\mathrm{d}S}{\\mathrm{d}t} = \\frac{\\mathrm{d}S}{\\mathrm{d}x}\\cdot\\frac{\\mathrm{d}x}{\\mathrm{d}t}$！",
      solution: "设动点 $P$ 的坐标为 $\\left(x, \\dfrac{4}{9}x^2\\right)\\;(x\\gt 0)$。<br>因抛物线 $y=\\dfrac{4}{9}x^2$ 下凸，线段 $AP$ 位于曲线 $L$ 上方，故 $OA$、$AP$ 与 $L$ 围成的面积 $S$ 等于直角梯形面积（上底 $OA=1$，下底 $y_P=\\frac{4}{9}x^2$，高 $x$）减去曲线 $L$ 下的面积：<br>$$S(x) = \\frac{1}{2}\\left(1 + \\frac{4}{9}x^2\\right)x - \\int_0^x \\frac{4}{9}u^2\\mathrm{d}u = \\frac{1}{2}x + \\frac{2}{9}x^3 - \\frac{4}{27}x^3 = \\frac{1}{2}x + \\frac{2}{27}x^3$$利用复合函数求导法则（相关变化率）：<br>$$\\frac{\\mathrm{d}S}{\\mathrm{d}t} = \\frac{\\mathrm{d}S}{\\mathrm{d}x}\\cdot\\frac{\\mathrm{d}x}{\\mathrm{d}t} = \\left(\\frac{1}{2} + \\frac{2}{9}x^2\\right)\\frac{\\mathrm{d}x}{\\mathrm{d}t}$$代入 $x=3$ 及 $\\dfrac{\\mathrm{d}x}{\\mathrm{d}t}=4$：<br>$$\\left.\\frac{\\mathrm{d}S}{\\mathrm{d}t}\\right|_{x=3} = \\left(\\frac{1}{2} + \\frac{2}{9}\\times 9\\right)\\times 4 = \\frac{5}{2}\\times 4 = 10$$",
      keyPoint: "定积分求面积 + 相关变化率（链式求导）的结合题，用梯形公式省去写直线 $AP$ 方程的麻烦！"
    },
    {
      id: 186, sec: 2, typeId: 165, page: 111, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设 $t\\gt 0$，平面有界区域 $D$ 由曲线 $y=x e^{-2x}$ 与直线 $x=t,\\;x=2t$ 及 $x$ 轴围成，$D$ 的面积为 $S(t)$，求 $S(t)$ 的最大值。",
      answer: "$\\dfrac{3}{64} + \\dfrac{1}{16}\\ln 2$（或 $\\dfrac{3+4\\ln 2}{64}$）",
      hint: "不必先积出 $S(t)$ 再求导！直接用变限积分求导公式 $S'(t) = 2\\cdot(2t)e^{-4t} - t e^{-2t}$ 找驻点 $t=\\ln 2$，最后只需算 $S(\\ln 2)$！",
      solution: "因 $x\\gt 0$ 时 $y=x e^{-2x}\\gt 0$，故面积为：<br>$$S(t) = \\int_t^{2t} x e^{-2x}\\mathrm{d}x$$直接由变限积分求导公式：<br>$$S'(t) = 2t e^{-4t}\\cdot 2 - t e^{-2t} = t e^{-4t}\\left(4 - e^{2t}\\right)$$在 $t\\gt 0$ 内令 $S'(t)=0$，得 $e^{2t}=4 \\Rightarrow t = \\ln 2$。<br>当 $0\\lt t\\lt \\ln 2$ 时 $S'(t)\\gt 0$；当 $t\\gt \\ln 2$ 时 $S'(t)\\lt 0$，故 $t=\\ln 2$ 是唯一最大值点。<br>用分部积分计算最大值 $S(\\ln 2)$：<br>$$S(\\ln 2) = \\int_{\\ln 2}^{2\\ln 2} x e^{-2x}\\mathrm{d}x = \\left[-\\frac{2x+1}{4}e^{-2x}\\right]_{\\ln 2}^{2\\ln 2} = -\\frac{4\\ln 2+1}{4}\\cdot\\frac{1}{16} + \\frac{2\\ln 2+1}{4}\\cdot\\frac{1}{4}$$$$= \\frac{4(2\\ln 2+1) - (4\\ln 2+1)}{64} = \\frac{3 + 4\\ln 2}{64} = \\frac{3}{64} + \\frac{1}{16}\\ln 2$$",
      keyPoint: "先变限求导找极值点，再把具体数值 $t=\\ln 2$ 代入算积分，计算量减半！（对比题 [203]！）"
    },

    // ==================== 题型 43：绕坐标轴旋转所得旋转体体积的计算 ====================
    {
      id: 187, sec: 2, typeId: 166, page: 111, kind: "solve", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "求曲线 $y=x^2-2x$ 与 $y=0,\\;x=1,\\;x=3$ 所围成的平面图形的面积 $S$，并求该平面图形绕 $y$ 轴旋转一周所得旋转体的体积 $V$。",
      answer: "$S = 2$，$V = 9\\pi$",
      hint: "注意曲线在 $x=2$ 处穿越 $x$ 轴（$[1,2]$ 在下方，$[2,3]$ 在上方）！绕 $y$ 轴体积首选柱壳法 $V = 2\\pi\\int_1^3 x|x^2-2x|\\mathrm{d}x$！",
      solution: "抛物线 $y=x^2-2x=x(x-2)$ 在 $[1,2]$ 上 $y\\le 0$，在 $[2,3]$ 上 $y\\ge 0$。<br><strong>① 求面积 $S$：</strong><br>$$S = \\int_1^2 (2x-x^2)\\mathrm{d}x + \\int_2^3 (x^2-2x)\\mathrm{d}x = \\left[x^2-\\frac{x^3}{3}\\right]_1^2 + \\left[\\frac{x^3}{3}-x^2\\right]_2^3 = \\frac{2}{3} + \\frac{4}{3} = 2$$<strong>② 求绕 $y$ 轴旋转体体积 $V$：</strong><br>两部分分别在 $x$ 轴下方与上方，绕 $y$ 轴旋转互不重叠。用<strong>柱壳法</strong>：<br>$$V = 2\\pi\\int_1^2 x(2x-x^2)\\mathrm{d}x + 2\\pi\\int_2^3 x(x^2-2x)\\mathrm{d}x$$$$= 2\\pi\\left[\\frac{2}{3}x^3 - \\frac{1}{4}x^4\\right]_1^2 + 2\\pi\\left[\\frac{1}{4}x^4 - \\frac{2}{3}x^3\\right]_2^3 = 2\\pi\\cdot\\frac{11}{12} + 2\\pi\\cdot\\frac{43}{12} = 2\\pi\\cdot\\frac{54}{12} = 9\\pi$$",
      keyPoint: "绕 $y$ 轴旋转体用柱壳法 $2\\pi\\int x|y|\\mathrm{d}x$ 比反解 $x=1+\\sqrt{1+y}$ 简捷得多，而且不易漏掉 $y\\in[-1,0]$ 部分！"
    },
    {
      id: 188, sec: 2, typeId: 166, page: 111, kind: "solve", diff: 3, tags: ["高频必考"],
      prompt: "求曲线 $x^2+y^2=1$ 与 $y^2=\\dfrac{3}{2}x$ 所围成的两个图形中较小的一块分别绕 $x$ 轴、$y$ 轴旋转所产生的立体的体积。",
      answer: "绕 $x$ 轴体积 $V_x = \\dfrac{19}{48}\\pi$；绕 $y$ 轴体积 $V_y = \\dfrac{7\\sqrt{3}}{10}\\pi$。",
      hint: "先求两曲线交点：$\\left(\\frac{1}{2}, \\pm\\frac{\\sqrt{3}}{2}\\right)$。较小的一块在右侧（抛物线与右圆弧之间），上下对称！",
      solution: "联立 $x^2+\\dfrac{3}{2}x-1=0 \\Rightarrow (2x-1)(x+2)=0$，得交点 $\\left(\\dfrac{1}{2}, \\pm\\dfrac{\\sqrt{3}}{2}\\right)$。<br>较小的一块位于抛物线 $x=\\dfrac{2}{3}y^2$ 右侧与单位圆 $x=\\sqrt{1-y^2}$ 左侧之间，关于 $x$ 轴对称。<br><strong>① 绕 $x$ 轴旋转体体积 $V_x$：</strong><br>因图形关于 $x$ 轴对称，只需将上半部分（$y\\ge 0$）绕 $x$ 轴旋转一周即可覆盖整个立体：<br>• $x\\in\\left[0,\\dfrac{1}{2}\\right]$ 时上边界为 $y^2=\\dfrac{3}{2}x$；<br>• $x\\in\\left[\\dfrac{1}{2},1\\right]$ 时上边界为 $y^2=1-x^2$。<br>$$V_x = \\pi\\int_0^{\\frac{1}{2}} \\frac{3}{2}x\\,\\mathrm{d}x + \\pi\\int_{\\frac{1}{2}}^1 (1-x^2)\\mathrm{d}x = \\pi\\cdot\\frac{3}{16} + \\pi\\left[x-\\frac{x^3}{3}\\right]_{\\frac{1}{2}}^1 = \\frac{3}{16}\\pi + \\frac{5}{24}\\pi = \\frac{19}{48}\\pi$$<strong>② 绕 $y$ 轴旋转体体积 $V_y$：</strong><br>由对称性，取 $y\\in\\left[0,\\dfrac{\\sqrt{3}}{2}\\right]$ 用圆盘垫片法再乘 $2$：<br>$$V_y = 2\\pi\\int_0^{\\frac{\\sqrt{3}}{2}} \\left[(1-y^2) - \\left(\\frac{2}{3}y^2\\right)^2\\right]\\mathrm{d}y = 2\\pi\\left[y - \\frac{1}{3}y^3 - \\frac{4}{45}y^5\\right]_0^{\\frac{\\sqrt{3}}{2}}$$$$= 2\\pi\\cdot\\frac{\\sqrt{3}}{2}\\left(1 - \\frac{1}{4} - \\frac{4}{45}\\cdot\\frac{9}{16}\\right) = \\sqrt{3}\\pi\\left(\\frac{3}{4} - \\frac{1}{20}\\right) = \\frac{7\\sqrt{3}}{10}\\pi$$",
      keyPoint: "易错点：关于 $x$ 轴对称的区域绕 $x$ 轴旋转时，<strong>不要乘以 2</strong>（上半部分转 $360^\\circ$ 已经包含下半部分）；绕 $y$ 轴旋转时才因上下对称乘以 $2$！"
    },
    {
      id: 189, sec: 2, typeId: 166, page: 111, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "求曲线 $y=e^x,\\;y=\\sin x$ 与 $x=0,\\;x=1$ 所围成的图形绕 $x$ 轴旋转所成立体的体积。",
      answer: "$\\dfrac{\\pi}{2}\\left(e^2 - 2 + \\dfrac{1}{2}\\sin 2\\right)$",
      hint: "在 $[0,1]$ 上恒有 $e^x \\gt \\sin x \\ge 0$，直接用垫片法 $\\pi\\int_0^1 (e^{2x} - \\sin^2 x)\\mathrm{d}x$！",
      solution: "在 $[0,1]$ 上，$e^x \\ge 1 \\gt \\sin x \\ge 0$，由绕 $x$ 轴旋转体垫片公式：<br>$$V = \\pi\\int_0^1 \\left[(e^x)^2 - \\sin^2 x\\right]\\mathrm{d}x = \\pi\\int_0^1 \\left(e^{2x} - \\frac{1-\\cos 2x}{2}\\right)\\mathrm{d}x$$$$= \\pi\\left[\\frac{1}{2}e^{2x} - \\frac{1}{2}x + \\frac{1}{4}\\sin 2x\\right]_0^1 = \\pi\\left(\\frac{e^2}{2} - \\frac{1}{2} + \\frac{1}{4}\\sin 2 - \\frac{1}{2}\\right) = \\frac{\\pi}{2}\\left(e^2 - 2 + \\frac{1}{2}\\sin 2\\right)$$",
      keyPoint: "切记是 $y_2^2 - y_1^2$，不要误算成 $(e^x - \\sin x)^2$；代入下限 $x=0$ 时别漏掉 $\\frac{1}{2}e^0 = \\frac{1}{2}$！"
    },
    {
      id: 190, sec: 2, typeId: 166, page: 112, kind: "solve", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "在曲线 $y=x^2\\;(x\\ge 0)$ 上某点 $A$ 处作一切线，使之与曲线以及 $x$ 轴所围成图形的面积为 $\\dfrac{1}{12}$，求：<br>（1）切点 $A$ 的坐标；<br>（2）过切点 $A$ 的切线方程；<br>（3）由上述所围平面图形绕 $x$ 轴旋转一周所成旋转体的体积。",
      answer: "（1）$A(1,1)$；（2）$y = 2x - 1$；（3）$V = \\dfrac{\\pi}{30}$。",
      hint: "设 $A(a, a^2)\\;(a\\gt 0)$，切线与 $x$ 轴交于 $\\left(\\frac{a}{2}, 0\\right)$，面积 $= \\int_0^a x^2\\mathrm{d}x - \\text{三角形面积} = \\frac{a^3}{12}$！",
      solution: "<strong>（1）求切点 $A$：</strong><br>设切点 $A(a, a^2)\\;(a\\gt 0)$，切线斜率 $y'(a)=2a$，切线方程为 $y - a^2 = 2a(x-a)$，即 $y = 2ax - a^2$。它与 $x$ 轴交于点 $\\left(\\dfrac{a}{2}, 0\\right)$。<br>由面积条件（曲边面积减三角形面积）：<br>$$S = \\int_0^a x^2\\mathrm{d}x - \\frac{1}{2}\\left(a - \\frac{a}{2}\\right)a^2 = \\frac{a^3}{3} - \\frac{a^3}{4} = \\frac{a^3}{12} = \\frac{1}{12} \\implies a = 1$$故切点为 <strong>$A(1,1)$</strong>。<br><strong>（2）切线方程：</strong>将 $a=1$ 代入得 <strong>$y = 2x - 1$</strong>。<br><strong>（3）旋转体体积：</strong><br>用抛物线旋转体体积减去切线形成的圆锥体积（底面半径 $r=1$，高 $h=1-\\frac{1}{2}=\\frac{1}{2}$）：<br>$$V = \\pi\\int_0^1 (x^2)^2\\mathrm{d}x - \\frac{1}{3}\\pi\\cdot 1^2\\cdot\\frac{1}{2} = \\frac{\\pi}{5} - \\frac{\\pi}{6} = \\frac{\\pi}{30}$$",
      keyPoint: "考研真题经典母题！算切线绕 $x$ 轴转出的体积直接套圆锥公式 $\\frac{1}{3}\\pi r^2 h$，既快又零出错！"
    },
    {
      id: 191, sec: 2, typeId: 166, page: 112, kind: "solve", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "过点 $(0,1)$ 作曲线 $L: y=\\ln x$ 的切线，切点为 $A$，又 $L$ 与 $x$ 轴交于 $B$ 点，区域 $D$ 由 $L$ 与直线 $AB$ 围成，求区域 $D$ 的面积及 $D$ 绕 $x$ 轴旋转一周所得旋转体的体积。",
      answer: "面积 $S = 2$；体积 $V = \\dfrac{2}{3}\\pi(e^2 - 1)$。",
      hint: "先求切点 $A(e^2, 2)$ 与交点 $B(1,0)$；注意 $D$ 由 $L$ 与弦 $AB$ 围成，分别用「曲边减三角形」和「曲边旋转体减圆锥」求解！",
      solution: "设切点 $A(a, \\ln a)$，切线方程为 $y - \\ln a = \\dfrac{1}{a}(x-a)$。<br>将 $(0,1)$ 代入得 $1 - \\ln a = -1 \\Rightarrow \\ln a = 2 \\Rightarrow a = e^2$，故 $A(e^2, 2)$。<br>又曲线 $y=\\ln x$ 与 $x$ 轴交于 $B(1,0)$。<br><strong>① 求面积 $S$：</strong>因 $y=\\ln x$ 上凸，在 $[1,e^2]$ 上曲线位于弦 $AB$ 上方：<br>$$S = \\int_1^{e^2} \\ln x\\,\\mathrm{d}x - \\frac{1}{2}(e^2-1)\\cdot 2 = \\Big[x\\ln x - x\\Big]_1^{e^2} - (e^2-1) = (e^2+1) - (e^2-1) = 2$$<strong>② 求旋转体体积 $V$：</strong><br>先用分部积分算 $\\int_1^{e^2}(\\ln x)^2\\mathrm{d}x$：<br>$$\\int_1^{e^2}(\\ln x)^2\\mathrm{d}x = \\Big[x(\\ln x)^2\\Big]_1^{e^2} - 2\\int_1^{e^2}\\ln x\\,\\mathrm{d}x = 4e^2 - 2(e^2+1) = 2e^2 - 2$$弦 $AB$ 绕 $x$ 轴转出底面半径 $r=2$、高 $h=e^2-1$ 的圆锥，体积为 $\\dfrac{1}{3}\\pi\\cdot 2^2(e^2-1) = \\dfrac{4}{3}\\pi(e^2-1)$。<br>故 $V = \\pi(2e^2-2) - \\dfrac{4}{3}\\pi(e^2-1) = \\dfrac{2}{3}\\pi(e^2 - 1)$。",
      keyPoint: "审清题意：区域 $D$ 是曲线 $L$ 与<strong>直线 $AB$</strong>（不是切线！）围成的弓形区域。"
    },
    {
      id: 192, sec: 2, typeId: 166, page: 112, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "设平面区域 $D$ 由曲线 $y=\\sqrt{x}\\sin\\pi x\\;(0\\le x\\le 1)$ 与 $x$ 轴围成，则 $D$ 绕 $x$ 轴旋转所成的旋转体的体积为 $\\underline{\\qquad}$。",
      answer: "$\\dfrac{\\pi}{4}$",
      hint: "套公式 $V = \\pi\\int_0^1 x\\sin^2(\\pi x)\\mathrm{d}x$，利用区间再现 $t=1-x$ 或降幂公式 $\\sin^2(\\pi x) = \\frac{1-\\cos 2\\pi x}{2}$ 秒解！",
      solution: "$$V = \\pi\\int_0^1 x\\sin^2(\\pi x)\\mathrm{d}x = \\pi\\int_0^1 x\\cdot\\frac{1-\\cos 2\\pi x}{2}\\mathrm{d}x = \\frac{\\pi}{2}\\int_0^1 x\\,\\mathrm{d}x - \\frac{\\pi}{2}\\int_0^1 x\\cos 2\\pi x\\,\\mathrm{d}x$$其中 $\\int_0^1 x\\,\\mathrm{d}x = \\dfrac{1}{2}$，而分部积分得：<br>$$\\int_0^1 x\\cos 2\\pi x\\,\\mathrm{d}x = \\left[\\frac{x\\sin 2\\pi x}{2\\pi}\\right]_0^1 - \\frac{1}{2\\pi}\\int_0^1 \\sin 2\\pi x\\,\\mathrm{d}x = 0 + \\left[\\frac{\\cos 2\\pi x}{4\\pi^2}\\right]_0^1 = 0$$故 $V = \\dfrac{\\pi}{2}\\cdot\\dfrac{1}{2} = \\dfrac{\\pi}{4}$。",
      keyPoint: "秒杀技巧：由对称换元 $t=1-x$ 知 $\\sin(\\pi(1-x))=\\sin\\pi x$，故 $\\int_0^1 x\\sin^2\\pi x\\,\\mathrm{d}x = \\frac{1}{2}\\int_0^1\\sin^2\\pi x\\,\\mathrm{d}x = \\frac{1}{4}$，乘 $\\pi$ 秒得 $\\frac{\\pi}{4}$！"
    },
    {
      id: 193, sec: 2, typeId: 166, page: 112, kind: "fill", diff: 2, tags: ["高频必考", "技巧题"],
      prompt: "设平面区域 $D = \\left\\{(x,y)\\;\\middle|\\;\\dfrac{x}{2}\\le y\\le \\dfrac{1}{1+x^2},\\;0\\le x\\le 1\\right\\}$，则 $D$ 绕 $y$ 轴旋转所成的旋转体的体积为 $\\underline{\\qquad}$。",
      answer: "$\\pi\\left(\\ln 2 - \\dfrac{1}{3}\\right)$",
      hint: "绕 $y$ 轴旋转用柱壳法 $V = 2\\pi\\int_0^1 x\\left(\\frac{1}{1+x^2} - \\frac{x}{2}\\right)\\mathrm{d}x$，一步搞定免分段！",
      solution: "用柱壳法（避免按 $y=\\frac{1}{2}$ 分段并反解 $x$）：<br>$$V = 2\\pi\\int_0^1 x\\left(\\frac{1}{1+x^2} - \\frac{x}{2}\\right)\\mathrm{d}x = 2\\pi\\left[\\frac{1}{2}\\ln(1+x^2) - \\frac{x^3}{6}\\right]_0^1 = \\pi\\left(\\ln 2 - \\frac{1}{3}\\right)$$",
      keyPoint: "柱壳法在此题堪称降维打击：两行出答案！若用圆盘法则需拆成 $[0,\\frac{1}{2}]$ 和 $[\\frac{1}{2},1]$ 两段反解 $x$。"
    },
    {
      id: 194, sec: 2, typeId: 166, page: 112, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设 $A\\gt 0$，$D$ 是由曲线段 $y=A\\sin x\\;\\left(0\\le x\\le\\dfrac{\\pi}{2}\\right)$ 及直线 $y=0,\\;x=\\dfrac{\\pi}{2}$ 所围成的平面区域，$V_1,\\;V_2$ 分别表示 $D$ 绕 $x$ 轴与绕 $y$ 轴旋转所成旋转体的体积，若 $V_1=V_2$，求 $A$ 的值。",
      answer: "$A = \\dfrac{8}{\\pi}$",
      hint: "分别用圆盘法算 $V_1 = \\pi\\int_0^{\\pi/2} A^2\\sin^2 x\\,\\mathrm{d}x$，用柱壳法算 $V_2 = 2\\pi\\int_0^{\\pi/2} A x\\sin x\\,\\mathrm{d}x$！",
      solution: "• <strong>绕 $x$ 轴旋转体体积 $V_1$：</strong><br>$$V_1 = \\pi\\int_0^{\\frac{\\pi}{2}} A^2\\sin^2 x\\,\\mathrm{d}x = \\pi A^2\\cdot\\frac{\\pi}{4} = \\frac{\\pi^2}{4}A^2$$• <strong>绕 $y$ 轴旋转体体积 $V_2$（柱壳法）：</strong><br>$$V_2 = 2\\pi\\int_0^{\\frac{\\pi}{2}} x\\cdot A\\sin x\\,\\mathrm{d}x = 2\\pi A\\left(\\Big[-x\\cos x\\Big]_0^{\\frac{\\pi}{2}} + \\int_0^{\\frac{\\pi}{2}} \\cos x\\,\\mathrm{d}x\\right) = 2\\pi A(0 + 1) = 2\\pi A$$由 $V_1 = V_2$ 且 $A\\gt 0$，得 $\\dfrac{\\pi^2}{4}A^2 = 2\\pi A \\implies A = \\dfrac{8}{\\pi}$。",
      keyPoint: "绕 $y$ 轴用柱壳法避开了反三角函数 $\\arcsin\\frac{y}{A}$ 的复杂积分！"
    },
    {
      id: 195, sec: 2, typeId: 166, page: 113, kind: "solve", diff: 3, tags: ["技巧题"],
      prompt: "设函数 $f(x)$ 的定义域为 $(0,+\\infty)$，且满足 $2f(x) + x^2 f\\left(\\dfrac{1}{x}\\right) = \\dfrac{x^2+2x}{\\sqrt{1+x^2}}$。求 $f(x)$，并求曲线 $y=f(x)$ 与 $y=\\dfrac{1}{2},\\;y=\\dfrac{\\sqrt{3}}{2}$ 及 $y$ 轴所围图形绕 $x$ 轴旋转所成旋转体的体积。",
      answer: "$f(x) = \\dfrac{x}{\\sqrt{1+x^2}}$；体积 $V = \\dfrac{\\pi^2}{6}$。",
      hint: "用 $\\frac{1}{x}$ 代换 $x$ 联立消去 $f\\left(\\frac{1}{x}\\right)$ 得 $f(x)=\\frac{x}{\\sqrt{1+x^2}}$；求绕 $x$ 轴体积可用柱壳法 $2\\pi\\int_{1/2}^{\\sqrt{3}/2} y\\cdot x(y)\\mathrm{d}y$ 一步出答案！",
      solution: "<strong>① 解函数方程求 $f(x)$：</strong><br>记原式为①：$2f(x) + x^2 f\\left(\\dfrac{1}{x}\\right) = \\dfrac{x^2+2x}{\\sqrt{1+x^2}}$。<br>以 $\\dfrac{1}{x}$ 代 $x$（$x\\gt 0$）：<br>$$2f\\left(\\frac{1}{x}\\right) + \\frac{1}{x^2}f(x) = \\frac{\\frac{1}{x^2}+\\frac{2}{x}}{\\sqrt{1+\\frac{1}{x^2}}} = \\frac{1+2x}{x\\sqrt{1+x^2}}$$两边同乘 $x^2$ 得②：$f(x) + 2x^2 f\\left(\\dfrac{1}{x}\\right) = \\dfrac{2x^2+x}{\\sqrt{1+x^2}}$。<br>由 $2\\times$① $-$ ② 得：$3f(x) = \\dfrac{3x}{\\sqrt{1+x^2}} \\implies f(x) = \\dfrac{x}{\\sqrt{1+x^2}}\\; (x\\gt 0)$。<br><strong>② 求绕 $x$ 轴旋转体体积 $V$：</strong><br>反解 $x(y)$：由 $y = \\dfrac{x}{\\sqrt{1+x^2}}\\; (x\\gt 0,\\;0\\lt y\\lt 1)$ 得 $x = \\dfrac{y}{\\sqrt{1-y^2}}$。<br>对 $Y$ 型区域绕 $x$ 轴旋转用<strong>柱壳法</strong>：<br>$$V = 2\\pi\\int_{\\frac{1}{2}}^{\\frac{\\sqrt{3}}{2}} y\\cdot\\frac{y}{\\sqrt{1-y^2}}\\mathrm{d}y$$令 $y=\\sin t\\;\\left(t\\in\\left[\\dfrac{\\pi}{6},\\dfrac{\\pi}{3}\\right]\\right)$：<br>$$V = 2\\pi\\int_{\\frac{\\pi}{6}}^{\\frac{\\pi}{3}} \\sin^2 t\\,\\mathrm{d}t = \\pi\\int_{\\frac{\\pi}{6}}^{\\frac{\\pi}{3}}(1-\\cos 2t)\\mathrm{d}t = \\pi\\left[t - \\frac{1}{2}\\sin 2t\\right]_{\\frac{\\pi}{6}}^{\\frac{\\pi}{3}} = \\pi\\left(\\frac{\\pi}{3}-\\frac{\\pi}{6}\\right) = \\frac{\\pi^2}{6}$$（注：亦可用垫片法分 $\\left[0,\\frac{1}{\\sqrt{3}}\\right]$ 与 $\\left[\\frac{1}{\\sqrt{3}},\\sqrt{3}\\right]$ 两段积分，结果同为 $\\frac{\\pi^2}{6}$）。",
      keyPoint: "对 $Y$ 型区域绕 $x$ 轴旋转用柱壳法 $2\\pi\\int_c^d y x(y)\\mathrm{d}y$，配合 $y=\\sin t$ 发现 $\\sin\\frac{2\\pi}{3}=\\sin\\frac{\\pi}{3}$ 抵消，极其漂亮！"
    },
    {
      id: 196, sec: 2, typeId: 166, page: 113, kind: "solve", diff: 3, tags: ["经典母题", "技巧题"],
      prompt: "设 $D$ 是由曲线 $y=\\sqrt{1-x^2}\\;(0\\le x\\le 1)$ 与 $\\begin{cases} x=\\cos^3 t, \\\\ y=\\sin^3 t, \\end{cases}\\;\\left(0\\le t\\le\\dfrac{\\pi}{2}\\right)$ 围成的平面区域，求 $D$ 绕 $x$ 轴旋转一周所得旋转体的体积和表面积。",
      answer: "体积 $V = \\dfrac{18}{35}\\pi$；表面积 $S = \\dfrac{16}{5}\\pi$。",
      hint: "两曲线交于 $(1,0)$ 和 $(0,1)$，星形线在圆弧内侧。体积 = 半球体积 − 星形线旋转体体积；表面积 = 半球面面积 + 星形线旋转面面积！",
      solution: "在第一象限内，圆弧 $y=\\sqrt{1-x^2}$ 与星形线 $x=\\cos^3 t,\\;y=\\sin^3 t$ 共端点 $(1,0)$、$(0,1)$，且 $\\cos^6 t + \\sin^6 t \\le \\cos^2 t + \\sin^2 t = 1$，故星形线位于圆弧内侧。<br><strong>① 旋转体体积 $V$：</strong><br>• 半径 $1$ 的半球体积：$V_1 = \\dfrac{2}{3}\\pi$；<br>• 星形线绕 $x$ 轴旋转体体积（$x$ 从 $0$ 到 $1$ 对应 $t$ 从 $\\frac{\\pi}{2}$ 到 $0$）：<br>$$V_2 = \\pi\\int_0^1 y^2\\mathrm{d}x = \\pi\\int_{\\frac{\\pi}{2}}^0 \\sin^6 t\\cdot(-3\\cos^2 t\\sin t)\\mathrm{d}t = 3\\pi\\int_0^{\\frac{\\pi}{2}}\\sin^7 t(1-\\sin^2 t)\\mathrm{d}t$$$$= 3\\pi\\left(\\frac{6\\cdot 4\\cdot 2}{7\\cdot 5\\cdot 3} - \\frac{8\\cdot 6\\cdot 4\\cdot 2}{9\\cdot 7\\cdot 5\\cdot 3}\\right) = 3\\pi\\cdot\\frac{16}{35}\\left(1 - \\frac{8}{9}\\right) = \\frac{16}{105}\\pi$$故 $V = V_1 - V_2 = \\dfrac{2}{3}\\pi - \\dfrac{16}{105}\\pi = \\dfrac{18}{35}\\pi$。<br><strong>② 旋转体表面积 $S$：</strong><br>旋转体表面由外侧半球面与内侧星形线旋转面组成（<strong>两者相加</strong>）：<br>• 半球面面积：$S_1 = 2\\pi\\cdot 1^2 = 2\\pi$；<br>• 星形线弧微分：$\\mathrm{d}s = \\sqrt{(-3\\cos^2 t\\sin t)^2 + (3\\sin^2 t\\cos t)^2}\\mathrm{d}t = 3\\sin t\\cos t\\,\\mathrm{d}t$；<br>• 星形线旋转面面积：$S_2 = 2\\pi\\int_0^{\\frac{\\pi}{2}} \\sin^3 t\\cdot 3\\sin t\\cos t\\,\\mathrm{d}t = 6\\pi\\int_0^{\\frac{\\pi}{2}}\\sin^4 t\\,\\mathrm{d}(\\sin t) = \\dfrac{6}{5}\\pi$。<br>故总表面积 $S = S_1 + S_2 = 2\\pi + \\dfrac{6}{5}\\pi = \\dfrac{16}{5}\\pi$。",
      keyPoint: "易错点：挖空型旋转体的体积是「外减内」，但表面积是「外加内」！"
    },

    // ==================== 题型 44：用广义积分表示平面图形的面积与旋转体体积 ====================
    {
      id: 197, sec: 2, typeId: 167, page: 113, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "位于曲线 $y=x e^{-x}\\;(0\\le x\\lt +\\infty)$ 下方，$x$ 轴上方的无界图形的面积是 $\\underline{\\qquad}$。",
      answer: "$1$",
      hint: "面积即广义积分 $\\int_0^{+\\infty} x e^{-x}\\mathrm{d}x$，分部积分一步求解。",
      solution: "$$S = \\int_0^{+\\infty} x e^{-x}\\mathrm{d}x = \\Big[-x e^{-x}\\Big]_0^{+\\infty} + \\int_0^{+\\infty} e^{-x}\\mathrm{d}x = 0 + \\Big[-e^{-x}\\Big]_0^{+\\infty} = 1$$",
      keyPoint: "套用 Gamma 函数公式 $\\int_0^{+\\infty} x^n e^{-x}\\mathrm{d}x = n!$，$n=1$ 秒得 $1! = 1$。"
    },
    {
      id: 198, sec: 2, typeId: 167, page: 113, kind: "solve", diff: 3, tags: ["经典母题", "技巧题"],
      prompt: "设 $n$ 是正整数，记 $S_n$ 为曲线 $y=e^{-x}\\sin x\\;(0\\le x\\le n\\pi)$ 与 $x$ 轴所围图形的面积，求 $S_n$，并求 $\\displaystyle\\lim_{n\\to\\infty} S_n$。",
      answer: "$S_n = \\dfrac{(1+e^{-\\pi})(1-e^{-n\\pi})}{2(1-e^{-\\pi})}$（等价于 $\\dfrac{(e^\\pi+1)(1-e^{-n\\pi})}{2(e^\\pi-1)}$）；$\\displaystyle\\lim_{n\\to\\infty} S_n = \\dfrac{e^\\pi+1}{2(e^\\pi-1)}$。",
      hint: "曲线在每个 $[k\\pi, (k+1)\\pi]$ 上形成一个拱，后一个拱的面积是前一个拱的 $e^{-\\pi}$ 倍！构成等比数列求和！",
      solution: "记第 $k$ 个拱（$k=0,1,\\cdots,n-1$）的面积为 $a_k$：<br>$$a_k = \\int_{k\\pi}^{(k+1)\\pi} |e^{-x}\\sin x|\\mathrm{d}x$$令 $x = k\\pi + u$，得 $|\\sin(k\\pi+u)| = \\sin u\\;(u\\in[0,\\pi])$，故<br>$$a_k = e^{-k\\pi}\\int_0^\\pi e^{-u}\\sin u\\,\\mathrm{d}u = e^{-k\\pi} a_0$$用循环分部积分算 $a_0$：<br>$$a_0 = \\int_0^\\pi e^{-u}\\sin u\\,\\mathrm{d}u = \\left[-\\frac{e^{-u}(\\sin u+\\cos u)}{2}\\right]_0^\\pi = \\frac{1 + e^{-\\pi}}{2}$$于是 $\\{a_k\\}$ 是以 $a_0 = \\dfrac{1+e^{-\\pi}}{2}$ 为首项、$q = e^{-\\pi}$ 为公比的等比数列，求和得：<br>$$S_n = \\sum_{k=0}^{n-1} a_k = \\frac{1+e^{-\\pi}}{2}\\cdot\\frac{1-e^{-n\\pi}}{1-e^{-\\pi}} = \\frac{(e^\\pi+1)(1-e^{-n\\pi})}{2(e^\\pi-1)}$$令 $n\\to\\infty$，因 $e^{-n\\pi}\\to 0$，得：<br>$$\\lim_{n\\to\\infty} S_n = \\frac{e^\\pi + 1}{2(e^\\pi - 1)}$$",
      keyPoint: "周期函数乘衰减指数的绝对值积分，必化为「首拱积分 × 等比数列求和」！"
    },
    {
      id: 199, sec: 2, typeId: 167, page: 113, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "已知平面区域 $D = \\left\\{(x,y)\\;\\middle|\\;0\\le y\\le\\dfrac{1}{x\\sqrt{1+x^2}},\\;x\\ge 1\\right\\}$，求：<br>（1）$D$ 的面积；<br>（2）$D$ 绕 $x$ 轴旋转所成旋转体的体积。",
      answer: "（1）$S = \\ln(1+\\sqrt{2})$；（2）$V = \\pi\\left(1 - \\dfrac{\\pi}{4}\\right)$。",
      hint: "（1）作倒代换 $x=\\frac{1}{t}$ 将无穷限直接变成有限积分 $\\int_0^1 \\frac{\\mathrm{d}t}{\\sqrt{t^2+1}}$！（2）拆项 $\\frac{1}{x^2(1+x^2)} = \\frac{1}{x^2} - \\frac{1}{1+x^2}$！",
      solution: "<strong>（1）求面积 $S$：</strong><br>$$S = \\int_1^{+\\infty} \\frac{\\mathrm{d}x}{x\\sqrt{1+x^2}}$$令 $x = \\dfrac{1}{t}$，则 $\\mathrm{d}x = -\\dfrac{\\mathrm{d}t}{t^2}$，当 $x\\in[1,+\\infty)$ 时 $t\\in(0,1]$：<br>$$S = \\int_1^0 \\frac{-\\mathrm{d}t/t^2}{\\frac{1}{t}\\sqrt{1+\\frac{1}{t^2}}} = \\int_0^1 \\frac{\\mathrm{d}t}{\\sqrt{t^2+1}} = \\Big[\\ln(t+\\sqrt{t^2+1})\\Big]_0^1 = \\ln(1+\\sqrt{2})$$<strong>（2）求体积 $V$：</strong><br>$$V = \\pi\\int_1^{+\\infty} \\frac{\\mathrm{d}x}{x^2(1+x^2)} = \\pi\\int_1^{+\\infty}\\left(\\frac{1}{x^2} - \\frac{1}{1+x^2}\\right)\\mathrm{d}x = \\pi\\left[-\\frac{1}{x} - \\arctan x\\right]_1^{+\\infty}$$$$= \\pi\\left[\\left(0 - \\frac{\\pi}{2}\\right) - \\left(-1 - \\frac{\\pi}{4}\\right)\\right] = \\pi\\left(1 - \\frac{\\pi}{4}\\right)$$",
      keyPoint: "（1）中的倒代换 $x=\\frac{1}{t}$ 不仅消去分母的 $x$，还顺手把无穷上限变成了 $0$，一箭双雕！"
    },

    // ==================== 题型 45：与旋转体体积有关的应用题 ====================
    {
      id: 200, sec: 2, typeId: 168, page: 114, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设曲线 $y=ax^2\\;(a\\gt 0,\\;x\\ge 0)$ 与 $y=1-x^2$ 交于点 $A$，过坐标原点 $O$ 和点 $A$ 的直线与曲线 $y=ax^2$ 围成一平面图形。问 $a$ 为何值时，该图形绕 $x$ 轴旋转一周所得的旋转体体积最大？最大体积是多少？",
      answer: "当 $a = 4$ 时，旋转体体积最大，最大体积为 $\\dfrac{32\\sqrt{5}}{1875}\\pi$。",
      hint: "先求交点 $A\\left(\\frac{1}{\\sqrt{a+1}}, \\frac{a}{a+1}\\right)$，用圆锥体积减去抛物线旋转体体积得 $V(a) = \\frac{2\\pi a^2}{15(a+1)^{5/2}}$，求导即可！",
      solution: "联立 $ax^2 = 1-x^2\\;(x\\ge 0)$ 得交点 $A$ 的坐标：$x_A = \\dfrac{1}{\\sqrt{a+1}}$，$y_A = \\dfrac{a}{a+1}$。<br>在 $[0, x_A]$ 上直线 $OA$ 位于抛物线 $y=ax^2$ 上方，绕 $x$ 轴旋转体体积 $=$ 圆锥体积（底面半径 $y_A$、高 $x_A$）$-$ 抛物线旋转体体积：<br>$$V(a) = \\frac{1}{3}\\pi y_A^2 x_A - \\pi\\int_0^{x_A} (ax^2)^2\\mathrm{d}x = \\frac{1}{3}\\pi a^2 x_A^5 - \\frac{1}{5}\\pi a^2 x_A^5 = \\frac{2\\pi}{15}a^2 x_A^5 = \\frac{2\\pi}{15}\\cdot\\frac{a^2}{(a+1)^{\\frac{5}{2}}}$$对 $V(a)$ 求导（仅看分子部分）：<br>$$\\left(\\frac{a^2}{(a+1)^{\\frac{5}{2}}}\\right)' = \\frac{2a(a+1)^{\\frac{5}{2}} - \\frac{5}{2}a^2(a+1)^{\\frac{3}{2}}}{(a+1)^5} = \\frac{a(4-a)}{2(a+1)^{\\frac{7}{2}}}$$在 $a\\gt 0$ 内令 $V'(a)=0$ 得唯一驻点 $a = 4$。当 $0\\lt a\\lt 4$ 时 $V'\\gt 0$；当 $a\\gt 4$ 时 $V'\\lt 0$，故 $a=4$ 时体积最大。<br>最大体积为：<br>$$V_{\\max} = V(4) = \\frac{2\\pi}{15}\\cdot\\frac{16}{5^{\\frac{5}{2}}} = \\frac{32\\pi}{15\\cdot 25\\sqrt{5}} = \\frac{32\\sqrt{5}}{1875}\\pi$$",
      keyPoint: "注意 $y_A = a x_A^2$，所以 $y_A^2 x_A = a^2 x_A^5$，两项恰好是同类项 $\\frac{1}{3}-\\frac{1}{5}=\\frac{2}{15}$，瞬间化简！"
    },
    {
      id: 201, sec: 2, typeId: 168, page: 114, kind: "solve", diff: 3, tags: ["高频必考", "经典母题"],
      prompt: "设函数 $f(x)$ 在闭区间 $[0,1]$ 上连续，在开区间 $(0,1)$ 内大于零，并满足 $$x f'(x) = f(x) + \\frac{3a}{2}x^2\\;\\text{（}a\\text{ 为常数），}$$又曲线 $y=f(x)$ 与 $x=1,\\;y=0$ 所围的图形 $S$ 的面积值为 $2$，求函数 $y=f(x)$，并问 $a$ 为何值时，图形 $S$ 绕 $x$ 轴旋转一周所得的旋转体的体积最小。",
      answer: "$f(x) = \\dfrac{3a}{2}x^2 + (4-a)x\\;(-8\\le a\\le 4)$；当 $a = -5$ 时旋转体体积最小（最小体积为 $\\dfrac{9\\pi}{2}$）。",
      hint: "把方程改写为 $\\dfrac{x f'(x) - f(x)}{x^2} = \\dfrac{3a}{2}$，左边恰好是 $\\left(\\dfrac{f(x)}{x}\\right)'$！积分再用面积等于 $2$ 确定常数 $C$！",
      solution: "<strong>① 求函数 $f(x)$：</strong><br>对 $x\\in(0,1)$，方程两边同除以 $x^2$：<br>$$\\frac{x f'(x) - f(x)}{x^2} = \\frac{3a}{2} \\implies \\left(\\frac{f(x)}{x}\\right)' = \\frac{3a}{2}$$积分得 $\\dfrac{f(x)}{x} = \\dfrac{3a}{2}x + C$，即 $f(x) = \\dfrac{3a}{2}x^2 + Cx$（在 $[0,1]$ 上连续）。<br>由面积条件 $\\int_0^1 f(x)\\mathrm{d}x = 2$：<br>$$\\int_0^1 \\left(\\frac{3a}{2}x^2 + Cx\\right)\\mathrm{d}x = \\frac{a}{2} + \\frac{C}{2} = 2 \\implies C = 4 - a$$故 $f(x) = \\dfrac{3a}{2}x^2 + (4-a)x$。<br>又因 $f(x)=x\\left(\\frac{3a}{2}x + 4 - a\\right)\\gt 0$ 在 $(0,1)$ 内恒成立，需端点处线性因子均非负：$4-a\\ge 0$ 且 $\\frac{a}{2}+4\\ge 0$，即 $-8\\le a\\le 4$。<br><strong>② 求体积最小时的 $a$：</strong><br>$$V(a) = \\pi\\int_0^1 \\left[\\frac{3a}{2}x^2 + (4-a)x\\right]^2\\mathrm{d}x = \\pi\\int_0^1 \\left[\\frac{9a^2}{4}x^4 + 3a(4-a)x^3 + (4-a)^2 x^2\\right]\\mathrm{d}x$$$$= \\pi\\left[\\frac{9}{20}a^2 + \\frac{3}{4}a(4-a) + \\frac{1}{3}(4-a)^2\\right] = \\pi\\left(\\frac{1}{30}a^2 + \\frac{1}{3}a + \\frac{16}{3}\\right)$$这是开口向上的二次函数，对称轴为 $a = -\\dfrac{1/3}{2/30} = -5\\in[-8, 4]$。<br>故当 <strong>$a = -5$</strong> 时旋转体体积最小，最小体积为 $V(-5) = \\dfrac{9\\pi}{2}$。",
      keyPoint: "看到 $x f'(x) - f(x)$ 立刻除以 $x^2$ 凑成商的导数 $\\left(\\frac{f(x)}{x}\\right)'$！同时别忘了校验 $a=-5$ 满足 $f(x)\\gt 0$ 的范围 $[-8,4]$。"
    },
    {
      id: 202, sec: 2, typeId: 168, page: 114, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设 $D_1$ 是由抛物线 $y=2x^2$ 和直线 $x=a,\\;x=2$ 及 $y=0$ 所围成的平面区域；$D_2$ 是由抛物线 $y=2x^2$ 和直线 $y=0,\\;x=a$ 所围成的平面区域，其中 $0\\lt a\\lt 2$。求：<br>（1）$D_1$ 绕 $x$ 轴旋转而成的旋转体体积 $V_1$；$D_2$ 绕 $y$ 轴旋转而成的旋转体体积 $V_2$；<br>（2）当 $a$ 为何值时，$V_1+V_2$ 取得最大值？并求此最大值。",
      answer: "（1）$V_1 = \\dfrac{4\\pi}{5}(32 - a^5)$，$V_2 = \\pi a^4$；（2）当 $a = 1$ 时，$V_1+V_2$ 取得最大值 $\\dfrac{129\\pi}{5}$。",
      hint: "（1）$V_1$ 用绕 $x$ 轴圆盘法，$V_2$ 用绕 $y$ 轴柱壳法 $2\\pi\\int_0^a x\\cdot 2x^2\\mathrm{d}x$；（2）对 $V(a)=V_1+V_2$ 求导找 $(0,2)$ 内的驻点。",
      solution: "<strong>（1）分别求 $V_1$ 和 $V_2$：</strong><br>• $D_1$ 绕 $x$ 轴旋转（圆盘法）：<br>$$V_1 = \\pi\\int_a^2 (2x^2)^2\\mathrm{d}x = 4\\pi\\left[\\frac{x^5}{5}\\right]_a^2 = \\frac{4\\pi}{5}(32 - a^5)$$• $D_2$ 绕 $y$ 轴旋转（柱壳法）：<br>$$V_2 = 2\\pi\\int_0^a x\\cdot 2x^2\\mathrm{d}x = 4\\pi\\left[\\frac{x^4}{4}\\right]_0^a = \\pi a^4$$<strong>（2）求 $V(a)=V_1+V_2$ 的最大值：</strong><br>$$V(a) = \\frac{128\\pi}{5} - \\frac{4\\pi}{5}a^5 + \\pi a^4\\;(0\\lt a\\lt 2)$$求导得：<br>$$V'(a) = -4\\pi a^4 + 4\\pi a^3 = 4\\pi a^3(1-a)$$在 $(0,2)$ 内令 $V'(a)=0$ 得唯一驻点 $a = 1$。当 $0\\lt a\\lt 1$ 时 $V'\\gt 0$；当 $1\\lt a\\lt 2$ 时 $V'\\lt 0$，故在 $a=1$ 处取得最大值：<br>$$V_{\\max} = V(1) = \\frac{128\\pi}{5} - \\frac{4\\pi}{5} + \\pi = \\frac{129\\pi}{5}$$",
      keyPoint: "用柱壳法求 $V_2$ 只需一行（也可用圆柱 $\\pi a^2\\cdot 2a^2$ 减去抛物线绕 $y$ 轴体积 $\\pi\\int_0^{2a^2}\\frac{y}{2}\\mathrm{d}y = \\pi a^4$ 验算，均为 $\\pi a^4$）。"
    },
    {
      id: 203, sec: 2, typeId: 168, page: 114, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设 $t\\gt 0$，平面有界区域 $D$ 由曲线 $y=\\sqrt{x}e^{-x}$ 与直线 $x=t,\\;x=2t$ 及 $x$ 轴围成，$D$ 绕 $x$ 轴旋转一周所得旋转体的体积为 $V(t)$，求 $V(t)$ 的最大值。",
      answer: "$\\dfrac{\\pi(3 + 4\\ln 2)}{64}$（或 $\\pi\\left(\\dfrac{3}{64} + \\dfrac{1}{16}\\ln 2\\right)$）",
      hint: "写出 $V(t) = \\pi\\int_t^{2t} x e^{-2x}\\mathrm{d}x$，直接用变限求导得 $t=\\ln 2$！（与题 [186] 仅差因子 $\\pi$）",
      solution: "由绕 $x$ 轴旋转体体积公式：<br>$$V(t) = \\pi\\int_t^{2t} \\left(\\sqrt{x}e^{-x}\\right)^2\\mathrm{d}x = \\pi\\int_t^{2t} x e^{-2x}\\mathrm{d}x$$用变限积分求导公式得：<br>$$V'(t) = \\pi\\left(2\\cdot 2t e^{-4t} - t e^{-2t}\\right) = \\pi t e^{-4t}\\left(4 - e^{2t}\\right)$$在 $t\\gt 0$ 内令 $V'(t)=0$，解得唯一驻点 $t = \\ln 2$。当 $0\\lt t\\lt \\ln 2$ 时 $V'\\gt 0$；当 $t\\gt \\ln 2$ 时 $V'\\lt 0$，故 $t=\\ln 2$ 为最大值点。<br>用分部积分求最大体积：<br>$$V_{\\max} = V(\\ln 2) = \\pi\\left[-\\frac{2x+1}{4}e^{-2x}\\right]_{\\ln 2}^{2\\ln 2} = \\pi\\left(-\\frac{4\\ln 2+1}{64} + \\frac{2\\ln 2+1}{16}\\right) = \\frac{\\pi(3 + 4\\ln 2)}{64}$$",
      keyPoint: "对比 [186] 与 [203]：变限旋转体体积求最值，永远是先变限求导定驻点，再代具体驻点算定积分！"
    }
  ]
};
