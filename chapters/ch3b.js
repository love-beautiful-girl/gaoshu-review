window.CHAPTER_PARTS = window.CHAPTER_PARTS || {};
window.CHAPTER_PARTS["ch3b"] = {
  chapterId: 3,
  chapterTitle: "第三章 积分学",
  chapterShort: "积分学",
  pages: "P77–P124",
  sections: [
    { id: 2, name: "第二节 定积分", short: "二·定积分", pages: "P86–P114" }
  ],
  types: [
    { id: 101, sec: 2, name: "利用定积分定义求极限" },
    { id: 102, sec: 2, name: "利用定积分的几何意义判断定积分" },
    { id: 103, sec: 2, name: "利用定积分的保号性比较积分的大小" },
    { id: 104, sec: 2, name: "利用积分区间的可加性计算定积分" },
    { id: 105, sec: 2, name: "利用估值定理估计积分值" },
    { id: 106, sec: 2, name: "定积分的结果与积分变量无关" },
    { id: 107, sec: 2, name: "求定积分的表达式" },
    { id: 108, sec: 2, name: "利用对称性计算定积分" },
    { id: 109, sec: 2, name: "与积分中值定理有关的证明" },
    { id: 110, sec: 2, name: "利用积分中值定理求连续函数的平均值" },
    { id: 111, sec: 2, name: "有关变限函数概念的问题" },
    { id: 112, sec: 2, name: "变限函数的导数" },
    { id: 113, sec: 2, name: "有关变限函数性态的讨论" },
    { id: 114, sec: 2, name: "含变限积分的函数求极限" },
    { id: 115, sec: 2, name: "由变限积分构成的函数进行无穷小比较" },
    { id: 116, sec: 2, name: "含有变限积分的函数讨论连续性、可导性" },
    { id: 117, sec: 2, name: "证明含有积分的不等式" },
    { id: 118, sec: 2, name: "有关变限函数的综合应用题" },
    { id: 119, sec: 2, name: "利用定积分换元法计算定积分" }
  ],
  notes: [
    {
      sec: 2,
      title: "一、定积分的概念与性质",
      subtitle: "教材 P86–P87",
      html: `
        <div class="formula-grid">
          <div class="formula-item">
            <h4>定积分定义与黎曼和求极限</h4>
            <p>$\\displaystyle \\int_a^b f(x)\\,\\mathrm{d}x = \\lim_{\\lambda\\to 0}\\sum_{i=1}^n f(\\xi_i)\\Delta x_i$</p>
            <p><span class="cloze">$\\displaystyle \\lim_{n\\to\\infty}\\frac{1}{n}\\sum_{i=1}^n f\\!\\left(\\frac{i}{n}\\right)=\\int_0^1 f(x)\\,\\mathrm{d}x$</span></p>
            <p><span class="cloze">$\\displaystyle \\lim_{n\\to\\infty}\\frac{b-a}{n}\\sum_{i=1}^n f\\!\\left(a+\\frac{b-a}{n}i\\right)=\\int_a^b f(x)\\,\\mathrm{d}x$</span></p>
          </div>
          <div class="formula-item">
            <h4>保号性、估值定理与中值定理</h4>
            <p>若 $f(x)\\le g(x)$，则 $\\int_a^b f(x)\\,\\mathrm{d}x \\le \\int_a^b g(x)\\,\\mathrm{d}x$（$a\\le b$）。</p>
            <p><strong>估值定理：</strong><span class="cloze">$m(b-a)\\le \\int_a^b f(x)\\,\\mathrm{d}x \\le M(b-a)$</span></p>
            <p><strong>积分中值定理：</strong>连续函数在 $[a,b]$ 上必存在 $\\xi\\in[a,b]$，使 <span class="cloze">$\\int_a^b f(x)\\,\\mathrm{d}x = f(\\xi)(b-a)$</span>。</p>
            <p><strong>积分平均值：</strong>$\\bar{f}=\\dfrac{1}{b-a}\\int_a^b f(x)\\,\\mathrm{d}x$。</p>
          </div>
        </div>
        <div class="note-callout">
          <strong>高频陷阱：</strong>定积分是一个<strong>常数</strong>，与积分变量用 $x$ 还是 $t$ 无关；交换上下限必须变号：$\\int_b^a f(x)\\,\\mathrm{d}x = -\\int_a^b f(x)\\,\\mathrm{d}x$。
        </div>
      `
    },
    {
      sec: 2,
      title: "二、微积分基本公式与变限积分",
      subtitle: "教材 P93",
      html: `
        <div class="formula-grid">
          <div class="formula-item">
            <h4>变上限 / 变下限积分求导公式</h4>
            <p>$\\displaystyle \\frac{\\mathrm{d}}{\\mathrm{d}x}\\int_a^x f(t)\\,\\mathrm{d}t = f(x)$</p>
            <p><span class="cloze">$\\displaystyle \\frac{\\mathrm{d}}{\\mathrm{d}x}\\int_{a(x)}^{b(x)} f(t)\\,\\mathrm{d}t = f[b(x)]b'(x) - f[a(x)]a'(x)$</span></p>
          </div>
          <div class="formula-item">
            <h4>牛顿–莱布尼茨公式</h4>
            <p>若 $F(x)$ 是连续函数 $f(x)$ 在 $[a,b]$ 上的一个原函数，则：</p>
            <p><span class="cloze">$\\displaystyle \\int_a^b f(x)\\,\\mathrm{d}x = F(b) - F(a)$</span></p>
          </div>
        </div>
        <div class="note-callout">
          <strong>铁律：</strong>若被积函数中同时出现外层变量 $x$（如 $\\int_0^x f(x-t)\\,\\mathrm{d}t$ 或 $\\int_0^x x\\sin t^2\\,\\mathrm{d}t$），<strong>必须先换元或把 $x$ 提到积分号外</strong>，再套求导公式！
        </div>
      `
    },
    {
      sec: 2,
      title: "三、定积分的换元法、分部积分法与常用公式",
      subtitle: "教材 P99–P100",
      html: `
        <table class="formula-table">
          <thead><tr><th>方法 / 公式</th><th>表达式</th><th>记忆要点</th></tr></thead>
          <tbody>
            <tr><td>换元积分法</td><td>$\\int_a^b f(x)\\,\\mathrm{d}x = \\int_\\alpha^\\beta f[\\varphi(t)]\\varphi'(t)\\,\\mathrm{d}t$</td><td><strong>换元必换限</strong>，不换回原变量</td></tr>
            <tr><td>分部积分法</td><td>$\\int_a^b u v'\\,\\mathrm{d}x = [uv]_a^b - \\int_a^b v u'\\,\\mathrm{d}x$</td><td>仍按「反对幂指三」选 $u$</td></tr>
            <tr><td>对称区间奇偶性</td><td><span class="cloze">$\\int_{-a}^a f(x)\\,\\mathrm{d}x = \\begin{cases}2\\int_0^a f(x)\\,\\mathrm{d}x, & f\\text{ 偶}\\\\0, & f\\text{ 奇}\\end{cases}$</span></td><td>对称区间先查奇偶性！</td></tr>
            <tr><td>区间再现 / 消 $x$ 公式</td><td><span class="cloze">$\\int_0^\\pi x f(\\sin x)\\,\\mathrm{d}x = \\frac{\\pi}{2}\\int_0^\\pi f(\\sin x)\\,\\mathrm{d}x$</span></td><td>令 $t=\\pi-x$ 证明</td></tr>
            <tr><td>华里士公式（点火公式）</td><td><span class="cloze">$\\int_0^{\\frac{\\pi}{2}}\\sin^n x\\,\\mathrm{d}x = \\begin{cases}\\frac{(n-1)!!}{n!!}\\cdot\\frac{\\pi}{2}, & n\\text{ 偶}\\\\\\frac{(n-1)!!}{n!!}, & n\\text{ 奇}\\end{cases}$</span></td><td>偶数结尾乘 $\\frac{\\pi}{2}$，奇数不乘</td></tr>
          </tbody>
        </table>
        <div class="note-callout">
          <strong>周期性性质：</strong>若 $f(x+T)=f(x)$，则任意长度为一个周期的区间积分相等：$\\int_a^{a+T} f(x)\\,\\mathrm{d}x = \\int_0^T f(x)\\,\\mathrm{d}x$。
        </div>
      `
    }
  ],
  knowledgeCards: [
    {
      id: "ch3b_nl",
      title: "牛顿–莱布尼茨公式（定积分怎么算）",
      keywords: ["\\int_", "定积分", "原函数", "牛顿", "莱布尼茨"],
      summary: "先找被积函数的原函数 F(x)，再算「上限代入减下限代入」F(b) − F(a)",
      html: `
        <p><strong>① 核心公式：</strong>若 $F'(x)=f(x)$ 且 $f$ 在 $[a,b]$ 上连续，则 $$\\int_a^b f(x)\\,\\mathrm{d}x = F(x)\\Big|_a^b = F(b)-F(a).$$</p>
        <p><strong>② 为什么不用加 $+C$？</strong>因为 $(F(b)+C)-(F(a)+C)=F(b)-F(a)$，常数 $C$ 刚好抵消掉了。</p>
        <div class="kc-example">例：$\\int_0^2 x^2\\,\\mathrm{d}x = \\left.\\dfrac{x^3}{3}\\right|_0^2 = \\dfrac{8}{3}-0 = \\dfrac{8}{3}$。记住顺序永远是<strong>上限减下限</strong>！</div>
      `
    },
    {
      id: "ch3b_varlimit",
      title: "变限积分求导（上限/下限含 x 怎么办）",
      keywords: ["\\int_a^x", "\\int_0^x", "变限", "\\frac{\\mathrm{d}}{\\mathrm{d}x}\\int"],
      summary: "记住三步：把 t 换成上限 × 上限导数 − 把 t 换成下限 × 下限导数",
      html: `
        <p><strong>① 万能公式：</strong>$$\\frac{\\mathrm{d}}{\\mathrm{d}x}\\int_{a(x)}^{b(x)} f(t)\\,\\mathrm{d}t = f[b(x)]\\cdot b'(x) - f[a(x)]\\cdot a'(x).$$</p>
        <p><strong>② 最容易忘的两件事：</strong><br>• 别忘乘<strong>上限/下限的导数</strong>（链式法则）！如上限是 $x^2$，必须再乘 $2x$。<br>• 如果被积函数里<strong>藏着 $x$</strong>（如 $f(x-t)$ 或 $xf(t)$），必须<strong>先换元或把 $x$ 提到外面</strong>再求导！</p>
        <div class="kc-example">例：$\\dfrac{\\mathrm{d}}{\\mathrm{d}x}\\int_{1/x}^{\\ln x} f(t)\\,\\mathrm{d}t = f(\\ln x)\\cdot\\dfrac{1}{x} - f\\!\\left(\\dfrac{1}{x}\\right)\\cdot\\left(-\\dfrac{1}{x^2}\\right) = \\dfrac{1}{x}f(\\ln x)+\\dfrac{1}{x^2}f\\!\\left(\\dfrac{1}{x}\\right)$。</div>
      `
    },
    {
      id: "ch3b_sym",
      title: "奇偶对称性与「奇函数积分 = 0」",
      keywords: ["偶函数", "奇函数", "\\int_{-", "对称"],
      summary: "只要上下限关于原点对称 [-a, a]，立刻查被积函数奇偶性：奇为 0，偶翻倍",
      html: `
        <p>在对称区间 $[-a,a]$ 上：</p>
        <p>• <strong>奇函数</strong>（$f(-x)=-f(x)$）：左右面积一正一负刚好抵消 $\\Rightarrow \\int_{-a}^a f(x)\\,\\mathrm{d}x = 0$；<br>• <strong>偶函数</strong>（$f(-x)=f(x)$）：左右完全对称 $\\Rightarrow \\int_{-a}^a f(x)\\,\\mathrm{d}x = 2\\int_0^a f(x)\\,\\mathrm{d}x$。</p>
        <div class="kc-example">高频伪装奇函数：$x\\cos x$、$x^2\\sin x$、$\\ln\\dfrac{2-x}{2+x}$、$\\ln(x+\\sqrt{1+x^2})$、$\\dfrac{\\sin x}{1+\\cos x}$。见到它们与 $[-a,a]$ 配对，直接划掉算 $0$！</div>
      `
    },
    {
      id: "ch3b_wallis",
      title: "华里士公式（点火公式）",
      keywords: ["\\sin^", "\\cos^", "华里士", "点火", "\\frac{\\pi}{2}"],
      summary: "积分区间必须是 [0, π/2]！偶数次方结尾 × π/2，奇数次方不乘",
      html: `
        <p>$$I_n = \\int_0^{\\pi/2}\\sin^n x\\,\\mathrm{d}x = \\int_0^{\\pi/2}\\cos^n x\\,\\mathrm{d}x = \\begin{cases} \\dfrac{n-1}{n}\\cdot\\dfrac{n-3}{n-2}\\cdots\\dfrac{1}{2}\\cdot\\dfrac{\\pi}{2}, & n\\text{ 为偶数}\\\\[8pt] \\dfrac{n-1}{n}\\cdot\\dfrac{n-3}{n-2}\\cdots\\dfrac{2}{3}\\cdot 1, & n\\text{ 为奇数} \\end{cases}$$</p>
        <p><strong>拓展到 $[0,\\pi]$：</strong>因为 $\\sin x$ 关于 $\\pi/2$ 对称，所以 $\\int_0^\\pi \\sin^n x\\,\\mathrm{d}x = 2\\int_0^{\\pi/2}\\sin^n x\\,\\mathrm{d}x$！</p>
        <div class="kc-example">记忆：从 $n$ 开始往左每步减 $2$，分母放 $n,n-2,\\dots$，分子放 $n-1,n-3,\\dots$；分母最后停在 $2$ 就再乘 $\\frac{\\pi}{2}$，停在 $3$ 就停住（乘 $1$）！</div>
      `
    }
  ],
  tutorSteps: {
    49: [
      { t: "第一步：认出「定积分定义求极限」的信号", c: "题目里有 $\\frac{1}{n}$ 乘以一长串结构相同的项相加，且角度里出现了 $\\frac{\\pi}{n},\\frac{2\\pi}{n},\\dots,\\frac{n\\pi}{n}$，这就是标准的黎曼和 $\\lim\\limits_{n\\to\\infty}\\frac{1}{n}\\sum\\limits_{k=1}^n f\\!\\left(\\frac{k}{n}\\right)$。" },
      { t: "第二步：把 k/n 换成 x 写出定积分", c: "令 $x=\\frac{k}{n}$，则 $\\frac{k\\pi}{n}=\\pi x$，$\\frac{1}{n}\\to\\mathrm{d}x$，区间 $[0,1]$，原极限等于 $\\int_0^1 \\sqrt{1+\\cos\\pi x}\\,\\mathrm{d}x$。" },
      { t: "第三步：用半角公式脱掉根号", c: "记住 $1+\\cos\\theta = 2\\cos^2\\frac{\\theta}{2}$，且当 $x\\in[0,1]$ 时 $\\frac{\\pi x}{2}\\in[0,\\frac{\\pi}{2}]$，$\\cos\\frac{\\pi x}{2}\\ge 0$，直接开出来：$\\sqrt{2}\\cos\\frac{\\pi x}{2}$。" },
      { t: "第四步：牛顿–莱布尼茨算出答案", c: "$\\sqrt{2}\\int_0^1\\cos\\frac{\\pi x}{2}\\,\\mathrm{d}x = \\sqrt{2}\\cdot\\frac{2}{\\pi}\\left[\\sin\\frac{\\pi x}{2}\\right]_0^1 = \\frac{2\\sqrt{2}}{\\pi}$。" }
    ],
    68: [
      { t: "第一步：抓住「定积分是常数」这个核心", c: "式子里的 $\\int_0^1 f(x)\\,\\mathrm{d}x$ 上下限都是具体数字，算完它就是一个普通的实数！果断记作 $A = \\int_0^1 f(x)\\,\\mathrm{d}x$。" },
      { t: "第二步：回代原方程", c: "方程变成 $f(x) = \\dfrac{1}{1+x^2} + A\\sqrt{1-x^2}$。" },
      { t: "第三步：两边同时在 [0,1] 上积分", c: "左边就是 $A$；右边第一项 $\\int_0^1\\frac{1}{1+x^2}\\,\\mathrm{d}x = \\arctan 1 - \\arctan 0 = \\frac{\\pi}{4}$；右边第二项 $\\int_0^1\\sqrt{1-x^2}\\,\\mathrm{d}x$ 是半径为 $1$ 的四分之一圆面积，等于 $\\frac{\\pi}{4}$。" },
      { t: "第四步：解一元一次方程", c: "$A = \\frac{\\pi}{4} + \\frac{\\pi}{4}A \\implies A\\left(1-\\frac{\\pi}{4}\\right)=\\frac{\\pi}{4} \\implies A = \\dfrac{\\pi}{4-\\pi}$。" }
    ],
    86: [
      { t: "第一步：看清上下限都是 x 的函数", c: "上限是 $b(x)=\\ln x$，下限是 $a(x)=\\frac{1}{x}$，两者都需要套链式法则求导！" },
      { t: "第二步：套变限积分求导公式", c: "$F'(x) = f(b(x))b'(x) - f(a(x))a'(x)$。" },
      { t: "第三步：小心下限求导的负号", c: "$(\\ln x)' = \\frac{1}{x}$，$\\left(\\frac{1}{x}\\right)' = -\\frac{1}{x^2}$，负负得正！所以 $F'(x) = \\frac{1}{x}f(\\ln x) + \\frac{1}{x^2}f\\!\\left(\\frac{1}{x}\\right)$，选 <strong>A</strong>。" }
    ],
    104: [
      { t: "第一步：判定 0/0 型", c: "当 $x\\to 0$ 时，上限下限重合，分子 $\\int_0^0\\cdots = 0$，分母 $1-\\cos 0 = 0$，满足洛必达法则条件。" },
      { t: "第二步：先用等价无穷小简化分母", c: "$1-\\cos x^2 \\sim \\frac{1}{2}(x^2)^2 = \\frac{1}{2}x^4$，分母干净多了！" },
      { t: "第三步：对分子用变限积分求导（洛必达）", c: "分子求导得 $x\\ln(1+x\\sin x)$，再利用 $\\ln(1+u)\\sim u$ 和 $\\sin x\\sim x$，得分子 $\\sim x\\cdot(x\\cdot x) = x^3$。" },
      { t: "第四步：收尾计算", c: "$\\lim\\limits_{x\\to 0}\\dfrac{x\\ln(1+x\\sin x)}{2x^3} = \\lim\\limits_{x\\to 0}\\dfrac{x^3}{2x^3} = \\dfrac{1}{2}$。" }
    ]
    ,
    108: [
      { t: "第一步：记住变限积分无穷小定阶神器", c: "若 $g(t)\\sim c t^p$，则 $\\int_0^{x^m} g(t)\\,\\mathrm{d}t$ 的阶数直接等于 <strong>$m(p+1)$</strong>！" },
      { t: "第二步：逐个算出 α、β、γ 的阶数", c: "• $\\alpha=\\int_0^x \\cos t^2\\,\\mathrm{d}t$：$p=0,\\;m=1 \\implies$ 阶数 $1\\times 1=1$；<br>• $\\gamma=\\int_0^{\\sqrt{x}} \\sin t^3\\,\\mathrm{d}t$：$p=3,\\;m=\\frac{1}{2} \\implies$ 阶数 $\\frac{1}{2}\\times 4=2$；<br>• $\\beta=\\int_0^{x^2} \\tan\\sqrt{t}\\,\\mathrm{d}t$：$p=\\frac{1}{2},\\;m=2 \\implies$ 阶数 $2\\times\\frac{3}{2}=3$。" },
      { t: "第三步：从低阶排到高阶", c: "「排在后面的是前一个的高阶无穷小」= 阶数从小到大排：$\\alpha(1)\\to\\gamma(2)\\to\\beta(3)$，选 <strong>B</strong>。" }
    ],
    125: [
      { t: "第一步：在分段点 x=1 拆成两段", c: "$\\int_{-1}^5 f(x)\\,\\mathrm{d}x = \\int_{-1}^1 \\frac{x^3}{\\sqrt{1+x^2}}\\,\\mathrm{d}x + \\int_1^5 \\frac{\\sqrt{2x-1}}{\\sqrt{2x-1}+1}\\,\\mathrm{d}x$。" },
      { t: "第二步：秒杀第一段", c: "第一段区间 $[-1,1]$ 关于原点对称，且 $\\frac{x^3}{\\sqrt{1+x^2}}$ 是奇函数，直接等于 $0$！" },
      { t: "第三步：整体换元算第二段", c: "令 $t=\\sqrt{2x-1}$，则 $x=\\frac{t^2+1}{2},\\;\\mathrm{d}x=t\\,\\mathrm{d}t$，$x=1\\Rightarrow t=1,\\;x=5\\Rightarrow t=3$，化为 $\\int_1^3 \\frac{t^2}{t+1}\\,\\mathrm{d}t = \\int_1^3 (t-1+\\frac{1}{t+1})\\,\\mathrm{d}t = 2+\\ln 2$。" }
    ]
  },
  questions: [
    {
      id: 49, sec: 2, typeId: 101, page: 88, kind: "fill", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "$\\displaystyle \\lim_{n\\to\\infty}\\frac{1}{n}\\left[\\sqrt{1+\\cos\\frac{\\pi}{n}}+\\sqrt{1+\\cos\\frac{2\\pi}{n}}+\\cdots+\\sqrt{1+\\cos\\frac{n\\pi}{n}}\\right] = \\underline{\\qquad}$.",
      answer: "$\\dfrac{2\\sqrt{2}}{\\pi}$",
      hint: "把和式改写为 $\\frac{1}{n}\\sum\\limits_{k=1}^n f\\!\\left(\\frac{k}{n}\\right)$，转化为 $[0,1]$ 上的定积分，再用半角公式 $1+\\cos\\theta = 2\\cos^2\\frac{\\theta}{2}$ 去根号。",
      solution: "原极限可化为定积分：<br>$$\\lim_{n\\to\\infty}\\frac{1}{n}\\sum_{k=1}^n \\sqrt{1+\\cos\\frac{k\\pi}{n}} = \\int_0^1 \\sqrt{1+\\cos\\pi x}\\,\\mathrm{d}x.$$因为当 $x\\in[0,1]$ 时，$\\frac{\\pi x}{2}\\in\\left[0,\\frac{\\pi}{2}\\right]$，$\\cos\\frac{\\pi x}{2}\\ge 0$，故：<br>$$\\sqrt{1+\\cos\\pi x} = \\sqrt{2\\cos^2\\frac{\\pi x}{2}} = \\sqrt{2}\\cos\\frac{\\pi x}{2}.$$于是：<br>$$\\text{原式} = \\sqrt{2}\\int_0^1 \\cos\\frac{\\pi x}{2}\\,\\mathrm{d}x = \\frac{2\\sqrt{2}}{\\pi}\\left.\\sin\\frac{\\pi x}{2}\\right|_0^1 = \\frac{2\\sqrt{2}}{\\pi}.$$",
      keyPoint: "见到 $\\frac{1}{n}\\sum f\\!\\left(\\frac{k}{n}\\right)$ 立刻转成 $\\int_0^1 f(x)\\,\\mathrm{d}x$；根号下 $1+\\cos\\theta$ 必用半角公式，注意判断 $\\cos\\frac{\\theta}{2}$ 的正负。"
    },
    {
      id: 50, sec: 2, typeId: 101, page: 88, kind: "mcq", diff: 2, tags: ["高频必考"],
      prompt: "$\\displaystyle \\lim_{n\\to\\infty}\\ln\\sqrt[n]{\\left(1+\\frac{1}{n}\\right)^2\\left(1+\\frac{2}{n}\\right)^2\\cdots\\left(1+\\frac{n}{n}\\right)^2} = \\text{（　）}$。",
      options: [
        { key: "A", text: "$\\displaystyle \\int_1^2 \\ln^2 x\\,\\mathrm{d}x$" },
        { key: "B", text: "$\\displaystyle 2\\int_1^2 \\ln x\\,\\mathrm{d}x$" },
        { key: "C", text: "$\\displaystyle 2\\int_1^2 \\ln(1+x)\\,\\mathrm{d}x$" },
        { key: "D", text: "$\\displaystyle \\int_1^2 \\ln^2(1+x)\\,\\mathrm{d}x$" }
      ],
      answer: "B",
      hint: "先用对数性质把乘积和 $n$ 次根号拆成 $\\frac{2}{n}\\sum\\limits_{k=1}^n \\ln\\!\\left(1+\\frac{k}{n}\\right)$，再看积分区间！",
      solution: "利用对数运算法则化简：<br>$$\\ln\\sqrt[n]{\\prod_{k=1}^n\\left(1+\\frac{k}{n}\\right)^2} = \\frac{2}{n}\\sum_{k=1}^n \\ln\\left(1+\\frac{k}{n}\\right).$$取极限得：<br>$$\\lim_{n\\to\\infty}\\frac{2}{n}\\sum_{k=1}^n \\ln\\left(1+\\frac{k}{n}\\right) = 2\\int_0^1 \\ln(1+x)\\,\\mathrm{d}x.$$令 $u=1+x$，当 $x\\in[0,1]$ 时 $u\\in[1,2]$，故原式 $= 2\\int_1^2 \\ln u\\,\\mathrm{d}u = 2\\int_1^2 \\ln x\\,\\mathrm{d}x$。选 <strong>B</strong>。",
      keyPoint: "对数与 $n$ 次根号连乘是变求和的经典套路；也可以直接把 $1+\\frac{k}{n}$ 看作区间 $[1,2]$ 上的分点。"
    },
    {
      id: 51, sec: 2, typeId: 101, page: 88, kind: "solve", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "求极限 $\\displaystyle \\lim_{n\\to\\infty}\\left[\\frac{\\sin\\frac{\\pi}{n}}{n+1}+\\frac{\\sin\\frac{2\\pi}{n}}{n+\\frac{1}{2}}+\\cdots+\\frac{\\sin\\pi}{n+\\frac{1}{n}}\\right]$。",
      answer: "$\\dfrac{2}{\\pi}$",
      hint: "分母不统一（$n+1, n+\\frac{1}{2}, \\dots, n+\\frac{1}{n}$）！用夹逼准则把分母统一放缩为 $n+1$ 和 $n$。",
      solution: "记和式为 $S_n = \\sum\\limits_{k=1}^n \\dfrac{\\sin\\frac{k\\pi}{n}}{n+\\frac{1}{k}}$。当 $1\\le k\\le n$ 时，$\\sin\\frac{k\\pi}{n}\\ge 0$，且 $n \\lt n+\\frac{1}{k} \\le n+1$，于是有：<br>$$\\frac{1}{n+1}\\sum_{k=1}^n \\sin\\frac{k\\pi}{n} \\le S_n \\le \\frac{1}{n}\\sum_{k=1}^n \\sin\\frac{k\\pi}{n}.$$因为<br>$$\\lim_{n\\to\\infty}\\frac{1}{n}\\sum_{k=1}^n \\sin\\frac{k\\pi}{n} = \\int_0^1 \\sin(\\pi x)\\,\\mathrm{d}x = \\left.-\\frac{1}{\\pi}\\cos(\\pi x)\\right|_0^1 = \\frac{2}{\\pi},$$且 $\\lim\\limits_{n\\to\\infty}\\frac{n}{n+1} = 1$，故左、右两边极限均为 $\\dfrac{2}{\\pi}$。由夹逼准则知 $\\lim\\limits_{n\\to\\infty} S_n = \\dfrac{2}{\\pi}$。",
      keyPoint: "分母含微扰项（如 $n+\\frac{1}{k}$）的 $n$ 项和极限，标准组合拳是：先夹逼准则统分母，再用定积分定义。"
    },
    {
      id: 52, sec: 2, typeId: 101, page: 88, kind: "mcq", diff: 1, tags: ["易错陷阱"],
      prompt: "设函数 $f(x)$ 在区间 $[0,1]$ 上连续，则 $\\displaystyle \\int_0^1 f(x)\\,\\mathrm{d}x = \\text{（　）}$。",
      options: [
        { key: "A", text: "$\\displaystyle \\lim_{n\\to\\infty}\\sum_{k=1}^n f\\!\\left(\\frac{2k-1}{2n}\\right)\\frac{1}{2n}$" },
        { key: "B", text: "$\\displaystyle \\lim_{n\\to\\infty}\\sum_{k=1}^n f\\!\\left(\\frac{2k-1}{2n}\\right)\\frac{1}{n}$" },
        { key: "C", text: "$\\displaystyle \\lim_{n\\to\\infty}\\sum_{k=1}^{2n} f\\!\\left(\\frac{k-1}{2n}\\right)\\frac{1}{n}$" },
        { key: "D", text: "$\\displaystyle \\lim_{n\\to\\infty}\\sum_{k=1}^{2n} f\\!\\left(\\frac{k}{2n}\\right)\\frac{2}{n}$" }
      ],
      answer: "B",
      hint: "检查「项数 × 步长 $\\Delta x_k$」是否恰好等于区间总长度 $1$！",
      solution: "将 $[0,1]$ 等分为 $n$ 个子区间，每个子区间长为 $\\Delta x_k = \\frac{1}{n}$，第 $k$ 个子区间 $\\left[\\frac{k-1}{n},\\frac{k}{n}\\right]$ 的中点为 $\\xi_k = \\frac{2k-1}{2n}$。由定积分定义：<br>$$\\int_0^1 f(x)\\,\\mathrm{d}x = \\lim_{n\\to\\infty}\\sum_{k=1}^n f\\!\\left(\\frac{2k-1}{2n}\\right)\\frac{1}{n}.$$核验各选项总宽度：A 为 $n\\cdot\\frac{1}{2n}=\\frac{1}{2}$；B 为 $n\\cdot\\frac{1}{n}=1$（正确）；C 为 $2n\\cdot\\frac{1}{n}=2$；D 为 $2n\\cdot\\frac{2}{n}=4$（注：原书 D 项下标印作 $x\\to 0$，系印刷笔误，应为 $n\\to\\infty$）。选 <strong>B</strong>。",
      keyPoint: "辨析黎曼和选项时，先看「区间个数 × 步长 $\\Delta x$」是否等于区间长度 $b-a$，能秒排 80% 干扰项。"
    },
    {
      id: 53, sec: 2, typeId: 101, page: 88, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "求极限 $\\displaystyle \\lim_{n\\to\\infty}\\sum_{k=1}^n \\frac{k}{n^2}\\ln\\left(1+\\frac{k}{n}\\right)$。",
      answer: "$\\dfrac{1}{4}$",
      hint: "把 $\\frac{k}{n^2}$ 拆成 $\\frac{1}{n}\\cdot\\frac{k}{n}$，得到 $\\int_0^1 x\\ln(1+x)\\,\\mathrm{d}x$，再用分部积分计算。",
      solution: "将原式拆写为标准黎曼和：<br>$$\\lim_{n\\to\\infty}\\frac{1}{n}\\sum_{k=1}^n \\frac{k}{n}\\ln\\left(1+\\frac{k}{n}\\right) = \\int_0^1 x\\ln(1+x)\\,\\mathrm{d}x.$$使用分部积分法（凑 $\\mathrm{d}\\left(\\frac{x^2-1}{2}\\right) = x\\,\\mathrm{d}x$ 更简便）：<br>$$\\begin{aligned}\\int_0^1 x\\ln(1+x)\\,\\mathrm{d}x &= \\left.\\frac{x^2-1}{2}\\ln(1+x)\\right|_0^1 - \\frac{1}{2}\\int_0^1 \\frac{x^2-1}{1+x}\\,\\mathrm{d}x \\\\ &= 0 - \\frac{1}{2}\\int_0^1 (x-1)\\,\\mathrm{d}x = -\\frac{1}{2}\\left.\\left(\\frac{x^2}{2}-x\\right)\\right|_0^1 = \\frac{1}{4}.\\end{aligned}$$",
      keyPoint: "算 $\\int x\\ln(1+x)\\,\\mathrm{d}x$ 时，选原函数 $v=\\frac{x^2-1}{2}$ 而非 $\\frac{x^2}{2}$，能直接约掉分母 $1+x$，极大减少计算量！"
    },
    {
      id: 54, sec: 2, typeId: 102, page: 88, kind: "mcq", diff: 2, tags: ["易错陷阱"],
      prompt: "设二阶可导函数 $f(x)$ 满足 $f(1)=f(-1)=1,\\;f(0)=-1$，且 $f''(x)\\gt 0$，则（　）。",
      options: [
        { key: "A", text: "$\\displaystyle \\int_{-1}^1 f(x)\\,\\mathrm{d}x \\gt 0$" },
        { key: "B", text: "$\\displaystyle \\int_{-1}^1 f(x)\\,\\mathrm{d}x \\lt 0$" },
        { key: "C", text: "$\\displaystyle \\int_{-1}^0 f(x)\\,\\mathrm{d}x \\gt \\int_0^1 f(x)\\,\\mathrm{d}x$" },
        { key: "D", text: "$\\displaystyle \\int_{-1}^0 f(x)\\,\\mathrm{d}x \\lt \\int_0^1 f(x)\\,\\mathrm{d}x$" }
      ],
      answer: "B",
      hint: "$f''(x)\\gt 0$ 说明曲线是严格下凸（凹）的：连接 $(-1,1),(0,-1)$ 和 $(0,-1),(1,1)$ 两条割线，曲线必位于割线下方！",
      solution: "因为 $f''(x)\\gt 0$，所以 $y=f(x)$ 在 $[-1,1]$ 上是严格凹（下凸）函数，曲线上任意两点间的弧段必严格位于对应弦（割线）的下方。<br>• 在 $[-1,0]$ 上，过 $(-1,1)$ 与 $(0,-1)$ 的割线为 $y=-2x-1$，故 $f(x)\\lt -2x-1$（$x\\in(-1,0)$），从而 $\\int_{-1}^0 f(x)\\,\\mathrm{d}x \\lt \\int_{-1}^0 (-2x-1)\\,\\mathrm{d}x = 0$。<br>• 在 $[0,1]$ 上，过 $(0,-1)$ 与 $(1,1)$ 的割线为 $y=2x-1$，故 $f(x)\\lt 2x-1$（$x\\in(0,1)$），从而 $\\int_0^1 f(x)\\,\\mathrm{d}x \\lt \\int_0^1 (2x-1)\\,\\mathrm{d}x = 0$。<br>两式相加得 $\\int_{-1}^1 f(x)\\,\\mathrm{d}x \\lt 0$。而题设未说明奇偶性，C、D 无法确定。选 <strong>B</strong>。",
      keyPoint: "几何意义妙用：凹函数（$f''\\gt 0$）图像在弦下方，面积小于梯形/三角形面积。"
    },
    {
      id: 55, sec: 2, typeId: 103, page: 89, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "设 $M = \\displaystyle\\int_{-\\frac{\\pi}{2}}^{\\frac{\\pi}{2}}\\frac{\\sin x}{1+x^2}\\cos^4 x\\,\\mathrm{d}x$，$N = \\displaystyle\\int_{-\\frac{\\pi}{2}}^{\\frac{\\pi}{2}}(\\sin^3 x + \\cos^4 x)\\,\\mathrm{d}x$，$P = \\displaystyle\\int_{-\\frac{\\pi}{2}}^{\\frac{\\pi}{2}}(x^2\\sin^3 x - \\cos^4 x)\\,\\mathrm{d}x$，则（　）。",
      options: [
        { key: "A", text: "$N \\lt P \\lt M$" },
        { key: "B", text: "$M \\lt P \\lt N$" },
        { key: "C", text: "$N \\lt M \\lt P$" },
        { key: "D", text: "$P \\lt M \\lt N$" }
      ],
      answer: "D",
      hint: "区间 $\\left[-\\frac{\\pi}{2},\\frac{\\pi}{2}\\right]$ 关于原点对称！先把所有奇函数项直接划掉成 $0$。",
      solution: "积分区间关于原点对称，利用奇函数积分为 $0$：<br>• $M$ 中被积函数 $\\frac{\\sin x}{1+x^2}\\cos^4 x$ 是奇函数 $\\implies M = 0$；<br>• $N$ 中 $\\sin^3 x$ 是奇函数 $\\implies N = \\int_{-\\pi/2}^{\\pi/2}\\cos^4 x\\,\\mathrm{d}x \\gt 0$；<br>• $P$ 中 $x^2\\sin^3 x$ 是奇函数 $\\implies P = -\\int_{-\\pi/2}^{\\pi/2}\\cos^4 x\\,\\mathrm{d}x \\lt 0$。<br>因此 $P \\lt M \\lt N$。选 <strong>D</strong>。",
      keyPoint: "对称区间比大小，第一反应永远是先用奇偶性把奇函数项清零，再看剩余项正负！"
    },
    {
      id: 56, sec: 2, typeId: 103, page: 89, kind: "mcq", diff: 2, tags: ["易错陷阱", "技巧题"],
      prompt: "设 $I_k = \\displaystyle\\int_0^{k\\pi} e^{x^2}\\sin x\\,\\mathrm{d}x\\;(k=1,2,3)$，则（　）。",
      options: [
        { key: "A", text: "$I_1 \\lt I_2 \\lt I_3$" },
        { key: "B", text: "$I_3 \\lt I_2 \\lt I_1$" },
        { key: "C", text: "$I_2 \\lt I_3 \\lt I_1$" },
        { key: "D", text: "$I_2 \\lt I_1 \\lt I_3$" }
      ],
      answer: "D",
      hint: "分段看每段 $[m\\pi,(m+1)\\pi]$ 的符号和绝对值大小：$e^{x^2}$ 严格递增且爆炸式变大！",
      solution: "记 $J_m = \\int_{(m-1)\\pi}^{m\\pi} e^{x^2}\\sin x\\,\\mathrm{d}x$，则 $I_1 = J_1,\\;I_2 = J_1 + J_2,\\;I_3 = J_1 + J_2 + J_3$。<br>由 $\\sin x$ 的正负及 $e^{x^2}$ 严格递增：<br>• $J_1 \\gt 0$；<br>• $J_2 \\lt 0$，且通过换元 $x=t+\\pi$ 得 $|J_2| = \\int_0^\\pi e^{(t+\\pi)^2}\\sin t\\,\\mathrm{d}t \\gt \\int_0^\\pi e^{t^2}\\sin t\\,\\mathrm{d}t = J_1$，故 $I_2 = J_1 + J_2 \\lt 0 \\lt I_1$；<br>• $J_3 \\gt 0$，且同理 $J_3 \\gt |J_2|$，故 $I_3 = I_2 + J_3 = J_1 + (J_2 + J_3) \\gt J_1 = I_1$。<br>综上 $I_2 \\lt 0 \\lt I_1 \\lt I_3$。选 <strong>D</strong>。",
      keyPoint: "振荡交错积分比大小：逐段对比相邻两段正负与绝对值，哪段权重递增快，后面那段就占主导。"
    },
    {
      id: 57, sec: 2, typeId: 103, page: 89, kind: "mcq", diff: 1, tags: ["易错陷阱"],
      prompt: "设 $f(x)$ 与 $g(x)$ 在 $[0,1]$ 上连续，且 $f(x)\\le g(x)$，则对任何 $c\\in(0,1)$（　）。",
      options: [
        { key: "A", text: "$\\displaystyle \\int_{\\frac{1}{2}}^c f(t)\\,\\mathrm{d}t \\ge \\int_{\\frac{1}{2}}^c g(t)\\,\\mathrm{d}t$" },
        { key: "B", text: "$\\displaystyle \\int_{\\frac{1}{2}}^c f(t)\\,\\mathrm{d}t \\le \\int_{\\frac{1}{2}}^c g(t)\\,\\mathrm{d}t$" },
        { key: "C", text: "$\\displaystyle \\int_c^1 f(t)\\,\\mathrm{d}t \\ge \\int_c^1 g(t)\\,\\mathrm{d}t$" },
        { key: "D", text: "$\\displaystyle \\int_c^1 f(t)\\,\\mathrm{d}t \\le \\int_c^1 g(t)\\,\\mathrm{d}t$" }
      ],
      answer: "D",
      hint: "定积分保号性成立的前提是「下限 $\\le$ 上限」！检查哪个选项能保证下限一定小于上限。",
      solution: "定积分比较定理要求积分下限 $\\le$ 上限。对于任意 $c\\in(0,1)$：<br>• $\\frac{1}{2}$ 与 $c$ 的大小关系不确定，故 A、B 均不一定成立；<br>• 必有 $c \\lt 1$，因此由 $f(t)\\le g(t)$ 可直接推出 $\\int_c^1 f(t)\\,\\mathrm{d}t \\le \\int_c^1 g(t)\\,\\mathrm{d}t$。选 <strong>D</strong>。",
      keyPoint: "用保号性比较定积分时，先确认「下限 $\\le$ 上限」；若下限 $>$ 上限，不等号必须掉头！"
    },
    {
      id: 58, sec: 2, typeId: 103, page: 89, kind: "mcq", diff: 2, tags: ["高频必考"],
      prompt: "比较 $I_1 = \\displaystyle\\int_0^1 \\frac{e^x}{1+\\sin x}\\,\\mathrm{d}x$，$I_2 = \\displaystyle\\int_0^1 \\left(\\frac{e^{2x}}{1+\\sin x}\\right)^2\\mathrm{d}x$，$I_3 = \\displaystyle\\int_0^1 \\left(\\frac{e^{3x}}{1+\\sin x}\\right)^3\\mathrm{d}x$ 的大小（　）。",
      options: [
        { key: "A", text: "$I_1 \\lt I_2 \\lt I_3$" },
        { key: "B", text: "$I_1 \\lt I_3 \\lt I_2$" },
        { key: "C", text: "$I_2 \\lt I_1 \\lt I_3$" },
        { key: "D", text: "$I_3 \\lt I_2 \\lt I_1$" }
      ],
      answer: "A",
      hint: "先判断 $x\\in(0,1]$ 时 $e^x$ 与 $1+\\sin x$ 谁大！再注意指数 $e^x \\lt e^{2x} \\lt e^{3x}$。",
      solution: "令 $h(x) = e^x - (1+\\sin x)$，则 $h(0)=0$，且 $h'(x) = e^x - \\cos x \\gt 0$（当 $x\\in(0,1]$ 时 $e^x\\gt 1\\ge \\cos x$）。因此 $x\\in(0,1]$ 时 $e^x \\gt 1+\\sin x \\gt 0$，即<br>$$\\frac{e^x}{1+\\sin x} \\gt 1.$$进一步因 $e^{3x} \\gt e^{2x} \\gt e^x \\gt 0$，有<br>$$1 \\lt \\frac{e^x}{1+\\sin x} \\lt \\frac{e^{2x}}{1+\\sin x} \\lt \\left(\\frac{e^{2x}}{1+\\sin x}\\right)^2 \\lt \\left(\\frac{e^{3x}}{1+\\sin x}\\right)^3.$$由定积分保号性得 $I_1 \\lt I_2 \\lt I_3$。选 <strong>A</strong>。",
      keyPoint: "比较幂次不同的被积函数时，关键是先判别底数大于 $1$ 还是小于 $1$。"
    },
    {
      id: 59, sec: 2, typeId: 103, page: 89, kind: "mcq", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "下列选项正确的是（　）。",
      options: [
        { key: "A", text: "$\\displaystyle \\int_0^1 e^{x^2}\\,\\mathrm{d}x \\le \\int_0^1 e^{x^3}\\,\\mathrm{d}x$" },
        { key: "B", text: "$\\displaystyle \\int_1^2 \\ln(1+x^2)\\,\\mathrm{d}x \\le \\int_1^2 \\ln(1+x^3)\\,\\mathrm{d}x$" },
        { key: "C", text: "$\\displaystyle \\int_{-\\pi}^\\pi x\\sin^3 x\\,\\mathrm{d}x \\le \\int_{-\\pi}^\\pi x\\cos^3 x\\,\\mathrm{d}x$" },
        { key: "D", text: "$\\displaystyle \\int_{-\\pi}^\\pi \\sqrt{1+\\sin x}\\,\\mathrm{d}x \\lt \\int_{-\\pi}^\\pi \\sqrt{1+\\cos x}\\,\\mathrm{d}x$" }
      ],
      answer: "B",
      hint: "注意区间：$[0,1]$ 上 $x^2 \\ge x^3$，而 $[1,2]$ 上 $x^2 \\le x^3$！D 项用周期性想想是否相等。",
      solution: "逐项判断：<br>• A：在 $[0,1]$ 上 $x^2\\ge x^3 \\implies e^{x^2}\\ge e^{x^3}$，不等号方向反了（错）；<br>• B：在 $[1,2]$ 上 $x^2\\le x^3 \\implies \\ln(1+x^2)\\le \\ln(1+x^3)$，积分后不等号不变（<strong>正确</strong>）；<br>• C：$x\\sin^3 x$ 为偶函数且积分为 $\\frac{4\\pi}{3}\\gt 0$，$x\\cos^3 x$ 为奇函数且积分为 $0$，左边 $>$ 右边（错）；<br>• D：两被积函数均以 $2\\pi$ 为周期且 $\\sin x = \\cos\\left(x-\\frac{\\pi}{2}\\right)$，故两个全周期积分<strong>相等</strong>（均等于 $4\\sqrt{2}$），不是严格小于（错）。<br>选 <strong>B</strong>。",
      keyPoint: "周期函数在任意长度为 $T$ 的区间上积分都相等，平移相位不改变积分值！"
    },
    {
      id: 60, sec: 2, typeId: 103, page: 89, kind: "mcq", diff: 3, tags: ["技巧题"],
      prompt: "设 $M = \\displaystyle\\int_{-\\frac{\\pi}{2}}^{\\frac{\\pi}{2}}\\frac{(1+x)^2}{1+x^2}\\,\\mathrm{d}x$，$N = \\displaystyle\\int_{-\\frac{\\pi}{2}}^{\\frac{\\pi}{2}}\\frac{1+x}{e^x}\\,\\mathrm{d}x$，$K = \\displaystyle\\int_{-\\frac{\\pi}{2}}^{\\frac{\\pi}{2}}(1+\\sqrt{\\cos x})\\,\\mathrm{d}x$，则（　）。",
      options: [
        { key: "A", text: "$M \\gt N \\gt K$" },
        { key: "B", text: "$M \\gt K \\gt N$" },
        { key: "C", text: "$K \\gt M \\gt N$" },
        { key: "D", text: "$K \\gt N \\gt M$" }
      ],
      answer: "C",
      hint: "把 $M$ 拆开用奇偶性可直接算出精确值 $M=\\pi$！再比较 $N$ 和 $K$ 与 $\\pi$ 的大小。",
      solution: "分别计算或估计：<br>• $M = \\int_{-\\pi/2}^{\\pi/2}\\left(1+\\frac{2x}{1+x^2}\\right)\\mathrm{d}x = \\pi + 0 = \\pi \\approx 3.14$；<br>• $K = \\pi + \\int_{-\\pi/2}^{\\pi/2}\\sqrt{\\cos x}\\,\\mathrm{d}x \\gt \\pi = M$（因被积项 $\\sqrt{\\cos x}\\gt 0$）；<br>• $N = \\int_{-\\pi/2}^{\\pi/2}(1+x)e^{-x}\\,\\mathrm{d}x = \\left[-(2+x)e^{-x}\\right]_{-\\pi/2}^{\\pi/2} = \\left(2-\\frac{\\pi}{2}\\right)e^{\\pi/2} - \\left(2+\\frac{\\pi}{2}\\right)e^{-\\pi/2}$。<br>（或直接利用不等式：由 $e^x\\ge 1+x$ 得 $N = \\int_{-\\pi/2}^{\\pi/2}(1+x)e^{-x}\\,\\mathrm{d}x \\lt \\int_{-\\pi/2}^{\\pi/2}1\\,\\mathrm{d}x = \\pi = M$！仅在 $x=0$ 处取等号！）<br>于是 $K \\gt M \\gt N$。选 <strong>C</strong>。",
      keyPoint: "神级不等式 $e^x \\ge 1+x \\iff (1+x)e^{-x} \\le 1$（仅 $x=0$ 取等），一秒秒杀 $N \\lt \\pi = M$！"
    },
    {
      id: 61, sec: 2, typeId: 103, page: 89, kind: "mcq", diff: 2, tags: ["高频必考"],
      prompt: "设 $I_1 = \\displaystyle\\int_0^1 \\frac{x}{2(1+\\cos x)}\\,\\mathrm{d}x$，$I_2 = \\displaystyle\\int_0^1 \\frac{\\ln(1+x)}{1+\\cos x}\\,\\mathrm{d}x$，$I_3 = \\displaystyle\\int_0^1 \\frac{2x}{1+\\sin x}\\,\\mathrm{d}x$，则（　）。",
      options: [
        { key: "A", text: "$I_1 \\lt I_2 \\lt I_3$" },
        { key: "B", text: "$I_2 \\lt I_1 \\lt I_3$" },
        { key: "C", text: "$I_1 \\lt I_3 \\lt I_2$" },
        { key: "D", text: "$I_3 \\lt I_2 \\lt I_1$" }
      ],
      answer: "A",
      hint: "在 $(0,1]$ 上记住经典链条：$\\frac{x}{2} \\lt \\ln(1+x) \\lt x$，并且 $\\sin x \\lt \\cos x$ 吗？比较分母！",
      solution: "在 $x\\in(0,1]$ 上：<br>1. 比较 $I_1$ 与 $I_2$：分母同为 $1+\\cos x \\gt 0$，分子比较 $\\frac{x}{2}$ 与 $\\ln(1+x)$。令 $g(x)=\\ln(1+x)-\\frac{x}{2}$，则 $g(0)=0$，$g'(x)=\\frac{1}{1+x}-\\frac{1}{2}=\\frac{1-x}{2(1+x)}\\gt 0\\;(0\\lt x\\lt 1)$，故 $\\ln(1+x)\\gt\\frac{x}{2}$，得 $I_1 \\lt I_2$。<br>2. 比较 $I_2$ 与 $I_3$：因 $\\ln(1+x)\\lt x$ 且 $1+\\cos x \\gt 1$（$x\\in(0,1]$），而 $1+\\sin x \\lt 2$，故<br>$$\\frac{\\ln(1+x)}{1+\\cos x} \\lt \\frac{x}{1} = x \\lt \\frac{2x}{1+\\sin x},$$从而 $I_2 \\lt I_3$。<br>综上 $I_1 \\lt I_2 \\lt I_3$。选 <strong>A</strong>。",
      keyPoint: "考场必备放缩链：当 $x\\in(0,1)$ 时，$\\dfrac{x}{2} \\lt \\ln(1+x) \\lt x$。"
    },
    {
      id: 62, sec: 2, typeId: 104, page: 89, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "$\\displaystyle \\int_{-1}^3 |2-x|\\,\\mathrm{d}x = \\text{（　）}$。",
      options: [
        { key: "A", text: "$1$" },
        { key: "B", text: "$4$" },
        { key: "C", text: "$5$" },
        { key: "D", text: "$6$" }
      ],
      answer: "C",
      hint: "找绝对值零点 $x=2$ 分段积分，或者直接画图算两个直角三角形面积之和！",
      solution: "在 $x=2$ 处拆分区间：<br>$$\\int_{-1}^3 |2-x|\\,\\mathrm{d}x = \\int_{-1}^2 (2-x)\\,\\mathrm{d}x + \\int_2^3 (x-2)\\,\\mathrm{d}x.$$几何上，这是两个等腰直角三角形的面积之和：<br>• 底为 $2-(-1)=3$、高为 $3$ 的三角形面积：$\\frac{1}{2}\\times 3\\times 3 = \\frac{9}{2}$；<br>• 底为 $3-2=1$、高为 $1$ 的三角形面积：$\\frac{1}{2}\\times 1\\times 1 = \\frac{1}{2}$。<br>总面积 $= \\frac{9}{2} + \\frac{1}{2} = 5$。选 <strong>C</strong>。",
      keyPoint: "绝对值一次函数定积分用「两个三角形面积相加」，既快又不容易算错符号！"
    },
    {
      id: 63, sec: 2, typeId: 104, page: 89, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "$\\displaystyle \\int_0^2 \\max\\{x,\\,2-x\\}\\,\\mathrm{d}x = \\underline{\\qquad}$.",
      answer: "$3$",
      hint: "令 $x = 2-x$ 得交点 $x=1$；在 $[0,1]$ 上 $2-x$ 大，在 $[1,2]$ 上 $x$ 大。",
      solution: "比较 $x$ 与 $2-x$ 的大小：交点为 $x=1$。<br>$$\\max\\{x,2-x\\} = \\begin{cases}2-x, & 0\\le x\\le 1,\\\\ x, & 1\\lt x\\le 2.\\end{cases}$$故<br>$$\\int_0^2 \\max\\{x,2-x\\}\\,\\mathrm{d}x = \\int_0^1 (2-x)\\,\\mathrm{d}x + \\int_1^2 x\\,\\mathrm{d}x = \\left.\\left(2x-\\frac{x^2}{2}\\right)\\right|_0^1 + \\left.\\frac{x^2}{2}\\right|_1^2 = \\frac{3}{2} + \\frac{3}{2} = 3.$$",
      keyPoint: "遇 $\\max$ / $\\min$，先解方程找交点，再按大小分段用区间可加性。"
    },
    {
      id: 64, sec: 2, typeId: 104, page: 90, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "设 $f(x)$ 在 $[-1,2]$ 上连续，$\\displaystyle\\int_{-1}^0 f(x)\\,\\mathrm{d}x = 2$，$\\displaystyle\\int_0^1 f(2x)\\,\\mathrm{d}x = 1$，则 $\\displaystyle\\int_{-1}^2 f(x)\\,\\mathrm{d}x = \\text{（　）}$。",
      options: [
        { key: "A", text: "$1$" },
        { key: "B", text: "$2$" },
        { key: "C", text: "$3$" },
        { key: "D", text: "$4$" }
      ],
      answer: "D",
      hint: "对 $\\int_0^1 f(2x)\\,\\mathrm{d}x = 1$ 换元 $u=2x$，别忘 $\\mathrm{d}x = \\frac{1}{2}\\mathrm{d}u$！",
      solution: "令 $u=2x$，则 $\\mathrm{d}x = \\frac{1}{2}\\mathrm{d}u$，且 $x=0\\Rightarrow u=0$，$x=1\\Rightarrow u=2$：<br>$$1 = \\int_0^1 f(2x)\\,\\mathrm{d}x = \\frac{1}{2}\\int_0^2 f(u)\\,\\mathrm{d}u \\implies \\int_0^2 f(x)\\,\\mathrm{d}x = 2.$$由积分区间可加性：<br>$$\\int_{-1}^2 f(x)\\,\\mathrm{d}x = \\int_{-1}^0 f(x)\\,\\mathrm{d}x + \\int_0^2 f(x)\\,\\mathrm{d}x = 2 + 2 = 4.$$选 <strong>D</strong>。",
      keyPoint: "换元务必「换元、换限、换微分 $\\mathrm{d}x$」三件套一起换，漏掉 $\\frac{1}{2}$ 就会误选 C！"
    },
    {
      id: 65, sec: 2, typeId: 104, page: 90, kind: "solve", diff: 2, tags: ["易错陷阱"],
      prompt: "求定积分 $\\displaystyle \\int_0^\\pi \\sqrt{\\sin^3 x - \\sin^5 x}\\,\\mathrm{d}x$。",
      answer: "$\\dfrac{4}{5}$",
      hint: "提取 $\\sin^3 x$ 后得 $\\sqrt{1-\\sin^2 x} = |\\cos x|$！千万别忘记在 $x=\\frac{\\pi}{2}$ 处变号！",
      solution: "当 $x\\in[0,\\pi]$ 时，$\\sin x\\ge 0$，故：<br>$$\\sqrt{\\sin^3 x - \\sin^5 x} = \\sqrt{\\sin^3 x(1-\\sin^2 x)} = \\sin^{\\frac{3}{2}} x\\,|\\cos x|.$$在 $x=\\frac{\\pi}{2}$ 处分段去绝对值：<br>$$\\begin{aligned}\\text{原式} &= \\int_0^{\\frac{\\pi}{2}} \\sin^{\\frac{3}{2}} x\\cos x\\,\\mathrm{d}x - \\int_{\\frac{\\pi}{2}}^\\pi \\sin^{\\frac{3}{2}} x\\cos x\\,\\mathrm{d}x \\\\ &= \\left.\\frac{2}{5}\\sin^{\\frac{5}{2}} x\\right|_0^{\\frac{\\pi}{2}} - \\left.\\frac{2}{5}\\sin^{\\frac{5}{2}} x\\right|_{\\frac{\\pi}{2}}^\\pi = \\frac{2}{5} - \\left(-\\frac{2}{5}\\right) = \\frac{4}{5}.\\end{aligned}$$",
      keyPoint: "超级陷阱：$\\sqrt{\\cos^2 x} = |\\cos x|$，在 $[0,\\pi]$ 上必须以 $\\frac{\\pi}{2}$ 为界拆成两段（或用对称性翻倍）！"
    },
    {
      id: 66, sec: 2, typeId: 104, page: 90, kind: "fill", diff: 2, tags: ["技巧题"],
      prompt: "设连续函数 $f(x)$ 满足 $f(x+2)-f(x)=x$，$\\displaystyle\\int_0^2 f(x)\\,\\mathrm{d}x = 0$，则 $\\displaystyle\\int_1^3 f(x)\\,\\mathrm{d}x = \\underline{\\qquad}$.",
      answer: "$\\dfrac{1}{2}$",
      hint: "把 $\\int_1^3 f(x)\\,\\mathrm{d}x$ 拆成 $\\int_1^2 + \\int_2^3$，再对第二段换元 $x=t+2$！",
      solution: "拆分区间并换元：<br>$$\\int_1^3 f(x)\\,\\mathrm{d}x = \\int_1^2 f(x)\\,\\mathrm{d}x + \\int_2^3 f(x)\\,\\mathrm{d}x.$$对第二项令 $x=t+2$，则：<br>$$\\int_2^3 f(x)\\,\\mathrm{d}x = \\int_0^1 f(t+2)\\,\\mathrm{d}t = \\int_0^1 [f(t)+t]\\,\\mathrm{d}t = \\int_0^1 f(t)\\,\\mathrm{d}t + \\int_0^1 t\\,\\mathrm{d}t.$$代回原式得：<br>$$\\int_1^3 f(x)\\,\\mathrm{d}x = \\left(\\int_0^1 f(x)\\,\\mathrm{d}x + \\int_1^2 f(x)\\,\\mathrm{d}x\\right) + \\int_0^1 t\\,\\mathrm{d}t = \\int_0^2 f(x)\\,\\mathrm{d}x + \\frac{1}{2} = 0 + \\frac{1}{2} = \\frac{1}{2}.$$",
      keyPoint: "见到递推关系 $f(x+T)-f(x)=g(x)$，就把多出来的区间平移 $T$ 拼回已知区间！"
    },
    {
      id: 67, sec: 2, typeId: 105, page: 90, kind: "proof", diff: 2, tags: ["高频必考"],
      prompt: "证明：$\\displaystyle \\frac{1}{2} \\le \\int_{\\frac{\\pi}{4}}^{\\frac{\\pi}{2}} \\frac{\\sin x}{x}\\,\\mathrm{d}x \\le \\frac{\\sqrt{2}}{2}$。",
      answer: "证 $\\dfrac{\\sin x}{x}$ 在 $\\left[\\dfrac{\\pi}{4},\\dfrac{\\pi}{2}\\right]$ 单调递减，再用估值定理",
      hint: "求导 $f'(x) = \\frac{x\\cos x - \\sin x}{x^2}$，利用 $\\tan x \\gt x$（$x\\in(0,\\frac{\\pi}{2})$）说明 $f'(x)\\lt 0$！",
      solution: "<strong>证明：</strong>设 $f(x)=\\dfrac{\\sin x}{x}$，它在 $\\left[\\frac{\\pi}{4},\\frac{\\pi}{2}\\right]$ 上连续。当 $x\\in\\left(\\frac{\\pi}{4},\\frac{\\pi}{2}\\right)$ 时，<br>$$f'(x) = \\frac{x\\cos x - \\sin x}{x^2} = \\frac{\\cos x(x-\\tan x)}{x^2}.$$因为在该区间内 $\\cos x\\gt 0$ 且 $\\tan x \\gt x$（令 $h(x)=\\tan x-x$，有 $h(0)=0, h'(x)=\\tan^2 x\\gt 0$），故 $f'(x)\\lt 0$，$f(x)$ 在 $\\left[\\frac{\\pi}{4},\\frac{\\pi}{2}\\right]$ 上单调递减。<br>于是最大值 $M = f\\!\\left(\\frac{\\pi}{4}\\right) = \\frac{2\\sqrt{2}}{\\pi}$，最小值 $m = f\\!\\left(\\frac{\\pi}{2}\\right) = \\frac{2}{\\pi}$。由定积分估值定理：<br>$$\\frac{2}{\\pi}\\left(\\frac{\\pi}{2}-\\frac{\\pi}{4}\\right) \\le \\int_{\\frac{\\pi}{4}}^{\\frac{\\pi}{2}}\\frac{\\sin x}{x}\\,\\mathrm{d}x \\le \\frac{2\\sqrt{2}}{\\pi}\\left(\\frac{\\pi}{2}-\\frac{\\pi}{4}\\right),$$即 $\\dfrac{1}{2} \\le \\displaystyle\\int_{\\frac{\\pi}{4}}^{\\frac{\\pi}{2}}\\frac{\\sin x}{x}\\,\\mathrm{d}x \\le \\dfrac{\\sqrt{2}}{2}$。证毕。",
      keyPoint: "估算不可积的定积分上下界，标准三步：求最值 $m,M$ → 套 $m(b-a)\\le \\int\\le M(b-a)$ → 化简。"
    },
    {
      id: 68, sec: 2, typeId: 106, page: 90, kind: "fill", diff: 1, tags: ["高频必考", "经典母题"],
      prompt: "若 $f(x) = \\dfrac{1}{1+x^2} + \\sqrt{1-x^2}\\displaystyle\\int_0^1 f(x)\\,\\mathrm{d}x$，则 $\\displaystyle\\int_0^1 f(x)\\,\\mathrm{d}x = \\underline{\\qquad}$.",
      answer: "$\\dfrac{\\pi}{4-\\pi}$",
      hint: "把常数 $\\int_0^1 f(x)\\,\\mathrm{d}x$ 设成 $A$，再对两边同时在 $[0,1]$ 上积分！",
      solution: "令常数 $A = \\int_0^1 f(x)\\,\\mathrm{d}x$，则 $f(x) = \\frac{1}{1+x^2} + A\\sqrt{1-x^2}$。<br>两边在 $[0,1]$ 上同时积分：<br>$$A = \\int_0^1 \\frac{1}{1+x^2}\\,\\mathrm{d}x + A\\int_0^1 \\sqrt{1-x^2}\\,\\mathrm{d}x.$$其中 $\\int_0^1 \\frac{1}{1+x^2}\\,\\mathrm{d}x = \\left.\\arctan x\\right|_0^1 = \\frac{\\pi}{4}$；$\\int_0^1 \\sqrt{1-x^2}\\,\\mathrm{d}x$ 为单位圆第一象限四分之一面积，等于 $\\frac{\\pi}{4}$。<br>于是 $A = \\frac{\\pi}{4} + \\frac{\\pi}{4}A \\implies A = \\dfrac{\\pi}{4-\\pi}$。",
      keyPoint: "凡是等式中含有常数定积分 $\\int_a^b f(x)\\,\\mathrm{d}x$，一律先设为字母 $A$，两边同积分列出代数方程！"
    },
    {
      id: 69, sec: 2, typeId: 106, page: 90, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设 $f(x) = x^2 - x\\displaystyle\\int_0^2 f(x)\\,\\mathrm{d}x + 2\\displaystyle\\int_0^1 f(x)\\,\\mathrm{d}x$，求 $f(x)$。",
      answer: "$f(x) = x^2 - \\dfrac{4}{3}x + \\dfrac{2}{3}$",
      hint: "有两个不同的常数积分！分别设为 $A=\\int_0^2 f(x)\\,\\mathrm{d}x$ 和 $B=\\int_0^1 f(x)\\,\\mathrm{d}x$，列二元一次方程组。",
      solution: "设 $A = \\int_0^2 f(x)\\,\\mathrm{d}x$，$B = \\int_0^1 f(x)\\,\\mathrm{d}x$，则 $f(x) = x^2 - Ax + 2B$。<br>• 两边在 $[0,2]$ 上积分：$A = \\int_0^2(x^2-Ax+2B)\\,\\mathrm{d}x = \\frac{8}{3} - 2A + 4B \\implies 3A - 4B = \\frac{8}{3}$；<br>• 两边在 $[0,1]$ 上积分：$B = \\int_0^1(x^2-Ax+2B)\\,\\mathrm{d}x = \\frac{1}{3} - \\frac{A}{2} + 2B \\implies \\frac{A}{2} - B = \\frac{1}{3} \\implies A - 2B = \\frac{2}{3}$。<br>联立解得 $A = \\frac{4}{3},\\; B = \\frac{1}{3}$。代回得 $f(x) = x^2 - \\dfrac{4}{3}x + \\dfrac{2}{3}$。",
      keyPoint: "几个不同定积分就设几个常数未知数，分别在对应区间上积分，解线性方程组即可。"
    },
    {
      id: 70, sec: 2, typeId: 106, page: 90, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "设 $f(x) = x - \\displaystyle\\int_0^\\pi f(x)\\cos x\\,\\mathrm{d}x$，求 $f(x)$。",
      answer: "$f(x) = x + 2$",
      hint: "设 $A = \\int_0^\\pi f(x)\\cos x\\,\\mathrm{d}x$，两边同乘 $\\cos x$ 后再在 $[0,\\pi]$ 上积分！",
      solution: "令 $A = \\int_0^\\pi f(x)\\cos x\\,\\mathrm{d}x$，则 $f(x) = x - A$。<br>两边同乘 $\\cos x$ 并在 $[0,\\pi]$ 上积分：<br>$$A = \\int_0^\\pi (x-A)\\cos x\\,\\mathrm{d}x = \\int_0^\\pi x\\cos x\\,\\mathrm{d}x - A\\int_0^\\pi \\cos x\\,\\mathrm{d}x.$$其中 $\\int_0^\\pi \\cos x\\,\\mathrm{d}x = 0$，且用分部积分：<br>$$\\int_0^\\pi x\\cos x\\,\\mathrm{d}x = \\left.x\\sin x\\right|_0^\\pi - \\int_0^\\pi \\sin x\\,\\mathrm{d}x = 0 + \\left.\\cos x\\right|_0^\\pi = -2.$$故 $A = -2$，从而 $f(x) = x + 2$。",
      keyPoint: "设出的常数若是带权积分 $\\int f(x)w(x)\\,\\mathrm{d}x$，两边积分前记得先同乘权函数 $w(x)$！"
    },
    {
      id: 71, sec: 2, typeId: 106, page: 90, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设 $f'(x)\\cdot\\displaystyle\\int_0^2 f(x)\\,\\mathrm{d}x = 50$，且 $f(0)=0,\\;f(x)\\ge 0$，求 $\\displaystyle\\int_0^2 f(x)\\,\\mathrm{d}x$ 及 $f(x)$。",
      answer: "$\\displaystyle\\int_0^2 f(x)\\,\\mathrm{d}x = 10$，$f(x) = 5x$",
      hint: "设 $A = \\int_0^2 f(x)\\,\\mathrm{d}x$（显然 $A\\gt 0$），求出 $f'(x)=\\frac{50}{A}$，结合 $f(0)=0$ 得 $f(x)=\\frac{50}{A}x$，再积回去！",
      solution: "令 $A = \\int_0^2 f(x)\\,\\mathrm{d}x$。由题设 $A\\neq 0$ 且 $f(x)\\ge 0$，故 $A\\gt 0$。<br>方程化为 $f'(x) = \\frac{50}{A}$。积分得 $f(x) = \\frac{50}{A}x + C$，由 $f(0)=0$ 得 $C=0$，即 $f(x)=\\frac{50}{A}x$。<br>两边在 $[0,2]$ 上积分：<br>$$A = \\int_0^2 \\frac{50}{A}x\\,\\mathrm{d}x = \\frac{50}{A}\\cdot 2 = \\frac{100}{A} \\implies A^2 = 100.$$因 $A\\gt 0$，故 $A=10$，从而 $f(x)=5x$。",
      keyPoint: "定积分等于常数，所以求导题里同样可以先设为 $A$，变成最简单的常微分方程。"
    },
    {
      id: 72, sec: 2, typeId: 107, page: 91, kind: "solve", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "求定积分 $\\displaystyle \\int_0^1 t\\,|t-x|\\,\\mathrm{d}t$。",
      answer: "$\\begin{cases}\\dfrac{1}{3}-\\dfrac{x}{2}, & x\\le 0,\\\\[6pt]\\dfrac{x^3}{3}-\\dfrac{x}{2}+\\dfrac{1}{3}, & 0\\lt x\\lt 1,\\\\[6pt]\\dfrac{x}{2}-\\dfrac{1}{3}, & x\\ge 1.\\end{cases}$",
      hint: "注意积分变量是 $t\\in[0,1]$，$x$ 是参数！必须讨论 $x$ 在 $[0,1]$ 的左侧、内部、右侧三种情况！",
      solution: "因 $t\\in[0,1]$，按参数 $x$ 与区间 $[0,1]$ 的位置关系分三种情况：<br>• <strong>当 $x\\le 0$ 时</strong>，$t-x\\ge 0$：<br>$$\\int_0^1 t(t-x)\\,\\mathrm{d}t = \\left.\\left(\\frac{t^3}{3}-\\frac{xt^2}{2}\\right)\\right|_0^1 = \\frac{1}{3}-\\frac{x}{2}.$$<br>• <strong>当 $0\\lt x\\lt 1$ 时</strong>，在 $t=x$ 处分段：<br>$$\\int_0^x t(x-t)\\,\\mathrm{d}t + \\int_x^1 t(t-x)\\,\\mathrm{d}t = \\frac{x^3}{6} + \\left(\\frac{1}{3}-\\frac{x}{2}+\\frac{x^3}{6}\\right) = \\frac{x^3}{3}-\\frac{x}{2}+\\frac{1}{3}.$$<br>• <strong>当 $x\\ge 1$ 时</strong>，$t-x\\le 0$：<br>$$\\int_0^1 t(x-t)\\,\\mathrm{d}t = \\frac{x}{2}-\\frac{1}{3}.$$<br>检验：在 $x=0$ 与 $x=1$ 处三段函数值连续衔接（分别为 $\\frac{1}{3}$ 和 $\\frac{1}{6}$）。",
      keyPoint: "含参数绝对值定积分：分清参数与积分变量，把参数在区间左、中、右三段全讨论，最后代入断点自检连续性！"
    },
    {
      id: 73, sec: 2, typeId: 107, page: 91, kind: "solve", diff: 3, tags: ["易错陷阱", "技巧题"],
      prompt: "求定积分 $\\displaystyle \\int_0^x f(t)g(x-t)\\,\\mathrm{d}t\\;(x\\ge 0)$，其中当 $x\\ge 0$ 时，$f(x)=x$，$g(x)=\\begin{cases}\\sin x, & 0\\le x\\lt \\frac{\\pi}{2},\\\\ 0, & x\\ge \\frac{\\pi}{2}.\\end{cases}$",
      answer: "$\\begin{cases}x-\\sin x, & 0\\le x\\lt \\dfrac{\\pi}{2},\\\\[6pt] x-1, & x\\ge \\dfrac{\\pi}{2}.\\end{cases}$",
      hint: "$g(x-t)$ 非零的条件是 $0\\le x-t\\lt \\frac{\\pi}{2}$，即 $x-\\frac{\\pi}{2}\\lt t\\le x$，再与 $t\\in[0,x]$ 取交集！",
      solution: "因为 $0\\le t\\le x$，故 $x-t\\ge 0$。当 $x-t\\lt \\frac{\\pi}{2}$ 即 $t\\gt x-\\frac{\\pi}{2}$ 时，$g(x-t)=\\sin(x-t)$；否则为 $0$。<br>• <strong>当 $0\\le x\\lt \\frac{\\pi}{2}$ 时</strong>，$x-\\frac{\\pi}{2}\\lt 0$，整个区间 $[0,x]$ 上均满足 $x-t\\lt \\frac{\\pi}{2}$：<br>$$\\text{原式} = \\int_0^x t\\sin(x-t)\\,\\mathrm{d}t \\xlongequal{u=x-t} \\int_0^x (x-u)\\sin u\\,\\mathrm{d}u = x-\\sin x.$$<br>• <strong>当 $x\\ge \\frac{\\pi}{2}$ 时</strong>，仅在 $\\left[x-\\frac{\\pi}{2},x\\right]$ 上被积函数非零：<br>$$\\text{原式} = \\int_{x-\\frac{\\pi}{2}}^x t\\sin(x-t)\\,\\mathrm{d}t \\xlongequal{u=x-t} \\int_0^{\\frac{\\pi}{2}} (x-u)\\sin u\\,\\mathrm{d}u = x\\left[-\\cos u\\right]_0^{\\frac{\\pi}{2}} - \\left[-u\\cos u+\\sin u\\right]_0^{\\frac{\\pi}{2}} = x - 1.$$",
      keyPoint: "卷积积分 $\\int_0^x f(t)g(x-t)\\,\\mathrm{d}t$ 先令 $u=x-t$，往往能瞬间把复杂的分段条件变简单！"
    },
    {
      id: 74, sec: 2, typeId: 108, page: 91, kind: "fill", diff: 1, tags: ["高频必考", "经典母题"],
      prompt: "$\\displaystyle \\int_{-1}^1 \\left(x^2\\ln\\frac{2-x}{2+x} + \\frac{x}{\\sqrt{5-4x}}\\right)\\mathrm{d}x = \\underline{\\qquad}$.",
      answer: "$\\dfrac{1}{6}$",
      hint: "第一项是偶 × 奇 = 奇函数，积分直接为 $0$！第二项令 $t=\\sqrt{5-4x}$ 轻松换元。",
      solution: "因为区间 $[-1,1]$ 关于原点对称，且 $x^2\\ln\\frac{2-x}{2+x}$ 是奇函数，故第一项积分为 $0$。<br>对第二项令 $t=\\sqrt{5-4x}$，则 $x=\\frac{5-t^2}{4}$，$\\mathrm{d}x = -\\frac{t}{2}\\,\\mathrm{d}t$，$x=-1\\Rightarrow t=3$，$x=1\\Rightarrow t=1$：<br>$$\\int_{-1}^1 \\frac{x}{\\sqrt{5-4x}}\\,\\mathrm{d}x = \\int_3^1 \\frac{5-t^2}{4t}\\left(-\\frac{t}{2}\\right)\\mathrm{d}t = \\frac{1}{8}\\int_1^3 (5-t^2)\\,\\mathrm{d}t = \\frac{1}{8}\\left.\\left(5t-\\frac{t^3}{3}\\right)\\right|_1^3 = \\frac{1}{8}\\left(6 - \\frac{14}{3}\\right) = \\frac{1}{6}.$$",
      keyPoint: "经典伪装奇函数：$\\ln\\dfrac{a-x}{a+x}$ 是奇函数，乘以任何偶次幂 $x^{2k}$ 仍是奇函数！"
    },
    {
      id: 75, sec: 2, typeId: 108, page: 91, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "求定积分 $\\displaystyle \\int_{-1}^1 \\left[\\frac{1}{(2x+3)^3} + x^6\\ln(x+\\sqrt{1+x^2})\\right]\\mathrm{d}x$。",
      answer: "$\\dfrac{6}{25}$",
      hint: "$\\ln(x+\\sqrt{1+x^2})$ 是经典奇函数！第二项直接归零，第一项凑微分 $\\mathrm{d}(2x+3)$。",
      solution: "区间 $[-1,1]$ 关于原点对称。第二项中 $\\ln(x+\\sqrt{1+x^2})$ 是奇函数，$x^6$ 是偶函数，乘积为奇函数，故其积分为 $0$。<br>只需计算第一项：<br>$$\\int_{-1}^1 \\frac{1}{(2x+3)^3}\\,\\mathrm{d}x = \\frac{1}{2}\\left.\\left(-\\frac{1}{2(2x+3)^2}\\right)\\right|_{-1}^1 = -\\frac{1}{4}\\left(\\frac{1}{25} - \\frac{1}{1}\\right) = \\frac{6}{25}.$$",
      keyPoint: "考研/专升本必背三大奇函数：$\\ln\\frac{a-x}{a+x}$、$\\ln(x+\\sqrt{a^2+x^2})$、$\\frac{a^x-a^{-x}}{2}$。"
    },
    {
      id: 76, sec: 2, typeId: 108, page: 91, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "$\\displaystyle \\int_{-\\frac{\\pi}{2}}^{\\frac{\\pi}{2}}\\left(\\frac{\\sin x}{1+\\cos x} + |x|\\right)\\mathrm{d}x = \\underline{\\qquad}$.",
      answer: "$\\dfrac{\\pi^2}{4}$",
      hint: "$\\frac{\\sin x}{1+\\cos x}$ 是奇函数，积分为 $0$；$|x|$ 是偶函数，积分为 $2\\int_0^{\\pi/2} x\\,\\mathrm{d}x$。",
      solution: "利用奇偶性：<br>$$\\text{原式} = 0 + 2\\int_0^{\\frac{\\pi}{2}} x\\,\\mathrm{d}x = \\left.x^2\\right|_0^{\\frac{\\pi}{2}} = \\frac{\\pi^2}{4}.$$",
      keyPoint: "先拆奇偶，再算一半区间，是处理对称区间积分的最快策略。"
    },
    {
      id: 77, sec: 2, typeId: 108, page: 91, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "$\\displaystyle \\int_{-\\pi}^\\pi (\\sin^3 x + \\sqrt{\\pi^2-x^2})\\,\\mathrm{d}x = \\underline{\\qquad}$.",
      answer: "$\\dfrac{\\pi^3}{2}$",
      hint: "$\\sin^3 x$ 是奇函数直接为 $0$；$\\sqrt{\\pi^2-x^2}$ 就是半径为 $\\pi$ 的上半圆！",
      solution: "$\\sin^3 x$ 为奇函数，在 $[-\\pi,\\pi]$ 上积分为 $0$。<br>$\\int_{-\\pi}^\\pi \\sqrt{\\pi^2-x^2}\\,\\mathrm{d}x$ 表示半径为 $\\pi$ 的上半圆面积：<br>$$\\frac{1}{2}\\cdot\\pi\\cdot \\pi^2 = \\frac{\\pi^3}{2}.$$",
      keyPoint: "看见 $\\int_{-a}^a \\sqrt{a^2-x^2}\\,\\mathrm{d}x$ 不要三角代换，直接写半圆面积 $\\frac{1}{2}\\pi a^2$！"
    },
    {
      id: 78, sec: 2, typeId: 109, page: 91, kind: "proof", diff: 3, tags: ["高频必考", "经典母题"],
      prompt: "设 $f(x)$ 在 $[0,1]$ 上可导，$F(x) = \\displaystyle\\int_0^x t^2 f(t)\\,\\mathrm{d}t$，且 $F(1) = f(1)$，证明：在 $(0,1)$ 内至少存在一点 $\\xi$，使得 $f'(\\xi) = -\\dfrac{2f(\\xi)}{\\xi}$。",
      answer: "构造 $g(x) = x^2 f(x)$，用积分中值定理找 $g(\\eta)=g(1)$，再用罗尔定理",
      hint: "把结论变形为 $\\xi^2 f'(\\xi) + 2\\xi f(\\xi) = 0$，一眼认出这是 $[x^2 f(x)]'$！",
      solution: "<strong>证明：</strong>要证结论等价于 $\\xi^2 f'(\\xi) + 2\\xi f(\\xi) = 0$，故构造辅助函数 $g(x) = x^2 f(x)$。<br>因 $f(x)$ 在 $[0,1]$ 上可导（从而连续），由积分中值定理（或拉格朗日中值定理应用于 $F(x)$）存在 $\\eta\\in(0,1)$，使得：<br>$$F(1) = F(1)-F(0) = F'(\\eta)(1-0) = \\eta^2 f(\\eta) = g(\\eta).$$又已知 $F(1)=f(1)=1^2 f(1)=g(1)$，故 $g(\\eta)=g(1)$。<br>由于 $g(x)$ 在 $[\\eta,1]$ 上连续、在 $(\\eta,1)$ 内可导，由罗尔定理，至少存在一点 $\\xi\\in(\\eta,1)\\subset(0,1)$，使得 $g'(\\xi)=0$，即<br>$$2\\xi f(\\xi) + \\xi^2 f'(\\xi) = 0 \\implies f'(\\xi) = -\\frac{2f(\\xi)}{\\xi}.$$证毕。",
      keyPoint: "对 $F(x)=\\int_0^x t^2 f(t)\\,\\mathrm{d}t$ 用拉格朗日中值定理，自动给出开区间内的 $\\eta\\in(0,1)$，完美避开闭区间端点的严谨性瑕疵！"
    },
    {
      id: 79, sec: 2, typeId: 109, page: 92, kind: "proof", diff: 2, tags: ["高频必考"],
      prompt: "设 $f(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，且 $\\dfrac{1}{b-a}\\displaystyle\\int_a^b f(x)\\,\\mathrm{d}x = f(b)$，证明：在 $(a,b)$ 内至少存在一点 $\\xi$，使得 $f'(\\xi) = 0$。",
      answer: "对 $F(x)=\\int_a^x f(t)\\,\\mathrm{d}t$ 用拉格朗日中值定理得 $f(\\eta)=f(b)$，再对 $f$ 用罗尔定理",
      hint: "把条件写成 $\\int_a^b f(x)\\,\\mathrm{d}x = f(b)(b-a)$，结合中值定理找出 $\\eta\\in(a,b)$ 使 $f(\\eta)=f(b)$！",
      solution: "<strong>证明：</strong>令 $F(x) = \\int_a^x f(t)\\,\\mathrm{d}t$，则 $F(x)$ 在 $[a,b]$ 上连续可导且 $F'(x)=f(x)$。<br>对 $F(x)$ 在 $[a,b]$ 上应用拉格朗日中值定理，存在 $\\eta\\in(a,b)$，使得<br>$$\\int_a^b f(x)\\,\\mathrm{d}x = F(b)-F(a) = f(\\eta)(b-a).$$结合已知条件得 $f(\\eta) = f(b)$。由于 $f(x)$ 在 $[\\eta,b]$ 上连续、在 $(\\eta,b)$ 内可导，由罗尔定理，至少存在一点 $\\xi\\in(\\eta,b)\\subset(a,b)$，使得 $f'(\\xi)=0$。证毕。",
      keyPoint: "「积分平均值等于端点值」必推导函数有零点：拉格朗日找同值点 $\\eta\\in(a,b)$ + 罗尔定理。"
    },
    {
      id: 80, sec: 2, typeId: 109, page: 92, kind: "proof", diff: 3, tags: ["高频必考"],
      prompt: "设 $f(x)$ 在 $[0,3]$ 上连续，在 $(0,3)$ 内存在二阶导数，且 $2f(0) = \\displaystyle\\int_0^2 f(x)\\,\\mathrm{d}x = f(2)+f(3)$。<br>(1) 证明：存在 $\\eta\\in(0,2)$ 使得 $f(\\eta)=f(0)$；<br>(2) 证明：存在 $\\xi\\in(0,3)$ 使得 $f''(\\xi)=0$。",
      answer: "(1) 对 $\\int_0^x f(t)\\,\\mathrm{d}t$ 用拉格朗日中值定理；(2) 用介值定理再找一点，连续两次罗尔定理",
      hint: "由 $2f(0)=f(2)+f(3)$ 得 $f(0)$ 介于 $f(2)$ 与 $f(3)$ 之间，于是在 $[2,3]$ 上还有一点 $\\zeta$ 使 $f(\\zeta)=f(0)$！",
      solution: "<strong>证明：</strong><br><strong>(1)</strong> 令 $F(x)=\\int_0^x f(t)\\,\\mathrm{d}t$，则 $F'(x)=f(x)$。在 $[0,2]$ 上对 $F(x)$ 用拉格朗日中值定理，存在 $\\eta\\in(0,2)$，使得<br>$$\\int_0^2 f(x)\\,\\mathrm{d}x = F(2)-F(0) = 2f(\\eta).$$又已知 $\\int_0^2 f(x)\\,\\mathrm{d}x = 2f(0)$，故 $f(\\eta)=f(0)$。<br><strong>(2)</strong> 由 $f(0) = \\frac{f(2)+f(3)}{2}$ 知 $f(0)$ 介于 $f(2)$ 与 $f(3)$ 之间。因 $f$ 在 $[2,3]$ 上连续，由介值定理存在 $\\zeta\\in[2,3]$，使 $f(\\zeta)=f(0)$。<br>现在有 $0 \\lt \\eta \\lt 2 \\le \\zeta \\le 3$，且 $f(0)=f(\\eta)=f(\\zeta)$。分别在 $[0,\\eta]$ 与 $[\\eta,\\zeta]$ 上应用罗尔定理，得 $\\xi_1\\in(0,\\eta)$ 和 $\\xi_2\\in(\\eta,\\zeta)$ 使 $f'(\\xi_1)=f'(\\xi_2)=0$。<br>再在 $[\\xi_1,\\xi_2]$ 上对 $f'(x)$ 应用罗尔定理，即得 $\\xi\\in(\\xi_1,\\xi_2)\\subset(0,3)$，使得 $f''(\\xi)=0$。证毕。",
      keyPoint: "要证 $f''(\\xi)=0$，套路永远是凑齐 <strong>3 个函数值相等的点</strong>，连续用 3 次罗尔定理（2 次出 $f'$，1 次出 $f''$）。"
    },
    {
      id: 81, sec: 2, typeId: 109, page: 92, kind: "proof", diff: 3, tags: ["经典母题", "技巧题"],
      prompt: "设 $f(x)$ 在区间 $[0,1]$ 上连续，在 $(0,1)$ 内可导，且满足 $f(1) = 3\\displaystyle\\int_0^{\\frac{1}{3}} e^{1-x^2}f(x)\\,\\mathrm{d}x$，证明：存在 $\\xi\\in(0,1)$，使得 $f'(\\xi) = 2\\xi f(\\xi)$。",
      answer: "构造 $g(x) = e^{-x^2}f(x)$，先用中值定理得 $g(\\eta)=g(1)$，再用罗尔定理",
      hint: "把 $e^1$ 除到左边得 $e^{-1}f(1) = 3\\int_0^{1/3} e^{-x^2}f(x)\\,\\mathrm{d}x$，辅助函数 $g(x)=e^{-x^2}f(x)$ 直接现身！",
      solution: "<strong>证明：</strong>由题设两边同乘 $e^{-1}$，得<br>$$e^{-1}f(1) = 3\\int_0^{\\frac{1}{3}} e^{-x^2}f(x)\\,\\mathrm{d}x.$$构造辅助函数 $g(x) = e^{-x^2}f(x)$，它满足在 $[0,1]$ 上连续、在 $(0,1)$ 内可导，且上式即 $g(1) = \\dfrac{1}{\\frac{1}{3}-0}\\int_0^{\\frac{1}{3}} g(x)\\,\\mathrm{d}x$。<br>对 $G(x)=\\int_0^x g(t)\\,\\mathrm{d}t$ 在 $\\left[0,\\frac{1}{3}\\right]$ 上用拉格朗日中值定理，存在 $\\eta\\in\\left(0,\\frac{1}{3}\\right)$ 使 $g(\\eta) = 3\\int_0^{\\frac{1}{3}} g(x)\\,\\mathrm{d}x = g(1)$。<br>在 $[\\eta,1]$ 上对 $g(x)$ 应用罗尔定理，至少存在一点 $\\xi\\in(\\eta,1)\\subset(0,1)$，使得 $g'(\\xi)=0$，即<br>$$e^{-\\xi^2}[f'(\\xi)-2\\xi f(\\xi)]=0 \\implies f'(\\xi)=2\\xi f(\\xi).$$证毕。",
      keyPoint: "看到 $\\int_0^{1/3}$ 配系数 $3$，立刻认出这是区间 $\\left[0,\\frac{1}{3}\\right]$ 上的积分平均值 $\\frac{1}{b-a}\\int_a^b$！"
    },
    {
      id: 82, sec: 2, typeId: 109, page: 92, kind: "proof", diff: 3, tags: ["高频必考"],
      prompt: "(1) 证明积分中值定理：若函数 $f(x)$ 在闭区间 $[a,b]$ 上连续，则至少存在一点 $\\xi\\in[a,b]$，使得 $\\displaystyle\\int_a^b f(x)\\,\\mathrm{d}x = f(\\xi)(b-a)$。<br>(2) 已知 $\\varphi(x)$ 具有二阶导数，$\\varphi(2)\\gt \\varphi(1)$，$\\varphi(2)\\gt \\displaystyle\\int_2^3 \\varphi(x)\\,\\mathrm{d}x$，证明：至少存在一点 $\\xi\\in(1,3)$，使得 $\\varphi''(\\xi)\\lt 0$。",
      answer: "(1) 最值定理 + 估值定理 + 介值定理；(2) 拉格朗日/中值定理得 $\\varphi'(\\xi_1)\\gt 0,\\;\\varphi'(\\xi_2)\\lt 0$，再对 $\\varphi'$ 用拉格朗日中值定理",
      hint: "第 (2) 问把 $\\varphi(2)\\gt \\int_2^3\\varphi(x)\\,\\mathrm{d}x = \\varphi(c)$（$c\\in(2,3)$），分别在 $[1,2]$ 和 $[2,c]$ 上用拉格朗日中值定理！",
      solution: "<strong>证明：</strong><br><strong>(1)</strong> 因 $f(x)$ 在 $[a,b]$ 上连续，由最值定理知存在最小值 $m$ 和最大值 $M$，满足 $m\\le f(x)\\le M$。由定积分估值定理：<br>$$m(b-a)\\le \\int_a^b f(x)\\,\\mathrm{d}x \\le M(b-a) \\implies m \\le \\frac{1}{b-a}\\int_a^b f(x)\\,\\mathrm{d}x \\le M.$$由连续函数的介值定理，至少存在一点 $\\xi\\in[a,b]$，使得 $f(\\xi) = \\frac{1}{b-a}\\int_a^b f(x)\\,\\mathrm{d}x$，即 $\\int_a^b f(x)\\,\\mathrm{d}x = f(\\xi)(b-a)$。<br><strong>(2)</strong> 由第 (1) 问的积分中值定理，存在 $c\\in[2,3]$，使 $\\int_2^3 \\varphi(x)\\,\\mathrm{d}x = \\varphi(c)(3-2) = \\varphi(c)$。由题设知 $\\varphi(c)\\lt \\varphi(2)$，故 $c\\in(2,3]$。<br>分别在 $[1,2]$ 和 $[2,c]$ 上对 $\\varphi(x)$ 应用拉格朗日中值定理，存在 $\\xi_1\\in(1,2)$ 和 $\\xi_2\\in(2,c)\\subset(2,3)$，使得：<br>$$\\varphi'(\\xi_1) = \\frac{\\varphi(2)-\\varphi(1)}{2-1} \\gt 0,\\qquad \\varphi'(\\xi_2) = \\frac{\\varphi(c)-\\varphi(2)}{c-2} \\lt 0.$$再在 $[\\xi_1,\\xi_2]$ 上对 $\\varphi'(x)$ 应用拉格朗日中值定理，存在 $\\xi\\in(\\xi_1,\\xi_2)\\subset(1,3)$，使得：<br>$$\\varphi''(\\xi) = \\frac{\\varphi'(\\xi_2)-\\varphi'(\\xi_1)}{\\xi_2-\\xi_1} \\lt 0.$$证毕。",
      keyPoint: "要证 $\\varphi''(\\xi)\\lt 0$，本质是证 $\\varphi'$ 出现了「先正后负」的下降趋势！"
    },
    {
      id: 83, sec: 2, typeId: 109, page: 92, kind: "proof", diff: 2, tags: ["高频必考"],
      prompt: "证明：$\\displaystyle \\lim_{n\\to\\infty}\\int_0^1 \\frac{x^n\\sin^3 x}{1+\\sin^3 x}\\,\\mathrm{d}x = 0$。",
      answer: "利用 $0\\le \\dfrac{\\sin^3 x}{1+\\sin^3 x}\\le 1$ 放缩得 $0\\le I_n\\le \\dfrac{1}{n+1}\\to 0$",
      hint: "当 $x\\in[0,1]$ 时，$\\sin^3 x\\ge 0$，分母 $1+\\sin^3 x$ 比分子还大！直接把分式放大为 $1$！",
      solution: "<strong>证明：</strong>当 $x\\in[0,1]$ 时，$0\\le \\sin x \\lt 1$，因此 $0\\le \\dfrac{\\sin^3 x}{1+\\sin^3 x} \\le 1$。两边同乘 $x^n\\ge 0$ 得：<br>$$0 \\le \\frac{x^n\\sin^3 x}{1+\\sin^3 x} \\le x^n.$$在 $[0,1]$ 上积分：<br>$$0 \\le \\int_0^1 \\frac{x^n\\sin^3 x}{1+\\sin^3 x}\\,\\mathrm{d}x \\le \\int_0^1 x^n\\,\\mathrm{d}x = \\frac{1}{n+1}.$$因为 $\\lim\\limits_{n\\to\\infty}\\frac{1}{n+1}=0$，由夹逼准则知 $\\lim\\limits_{n\\to\\infty}\\int_0^1 \\frac{x^n\\sin^3 x}{1+\\sin^3 x}\\,\\mathrm{d}x = 0$。证毕。",
      keyPoint: "证明含 $x^n$ 的积分极限为 $0$，最常用招式就是把非 $x^n$ 部分放缩成常数 $M$，积出 $\\frac{M}{n+1}\\to 0$！"
    },
    {
      id: 84, sec: 2, typeId: 110, page: 93, kind: "solve", diff: 3, tags: ["高频必考", "技巧题"],
      prompt: "已知函数 $f(x)$ 在 $\\left[0,\\frac{3\\pi}{2}\\right]$ 上连续，在 $\\left(0,\\frac{3\\pi}{2}\\right)$ 内是函数 $\\dfrac{\\cos x}{2x-3\\pi}$ 的一个原函数，且 $f(0)=0$。<br>(1) 求 $f(x)$ 在区间 $\\left[0,\\frac{3\\pi}{2}\\right]$ 上的平均值；<br>(2) 证明：$f(x)$ 在区间 $\\left(0,\\frac{3\\pi}{2}\\right)$ 内存在唯一零点。",
      answer: "(1) $\\dfrac{1}{3\\pi}$；(2) 用 $f'$ 符号判断单调性 + 平均值 $\\gt 0$ 结合零点定理证唯一零点",
      hint: "算 $\\int_0^{3\\pi/2} f(x)\\,\\mathrm{d}x$ 时，分部积分凑 $\\mathrm{d}\\left(x-\\frac{3\\pi}{2}\\right)$，刚好把分母 $2x-3\\pi$ 消掉！",
      solution: "<strong>(1)</strong> 由题设 $f'(x) = \\dfrac{\\cos x}{2x-3\\pi}$，$f(0)=0$。用分部积分计算（选 $v=x-\\frac{3\\pi}{2}$ 以消去分母）：<br>$$\\begin{aligned}\\int_0^{\\frac{3\\pi}{2}} f(x)\\,\\mathrm{d}x &= \\left.\\left(x-\\frac{3\\pi}{2}\\right)f(x)\\right|_0^{\\frac{3\\pi}{2}} - \\int_0^{\\frac{3\\pi}{2}} \\left(x-\\frac{3\\pi}{2}\\right)\\frac{\\cos x}{2x-3\\pi}\\,\\mathrm{d}x \\\\ &= 0 - \\frac{1}{2}\\int_0^{\\frac{3\\pi}{2}}\\cos x\\,\\mathrm{d}x = -\\frac{1}{2}\\left.\\sin x\\right|_0^{\\frac{3\\pi}{2}} = \\frac{1}{2}.\\end{aligned}$$故平均值 $\\bar{f} = \\dfrac{1}{\\frac{3\\pi}{2}}\\cdot\\dfrac{1}{2} = \\dfrac{1}{3\\pi}$。<br><strong>(2)</strong> 当 $x\\in\\left(0,\\frac{3\\pi}{2}\\right)$ 时，$2x-3\\pi\\lt 0$：<br>• 在 $\\left(0,\\frac{\\pi}{2}\\right)$ 内 $\\cos x\\gt 0\\implies f'(x)\\lt 0$，$f(x)$ 严格递减，因 $f(0)=0$，故在 $\\left(0,\\frac{\\pi}{2}\\right]$ 上 $f(x)\\lt 0$（无零点）；<br>• 在 $\\left(\\frac{\\pi}{2},\\frac{3\\pi}{2}\\right)$ 内 $\\cos x\\lt 0\\implies f'(x)\\gt 0$，$f(x)$ 严格递增。又由 (1) 知积分平均值为 $\\frac{1}{3\\pi}\\gt 0$，由积分中值定理存在 $c\\in\\left(0,\\frac{3\\pi}{2}\\right)$ 使 $f(c)=\\frac{1}{3\\pi}\\gt 0$，且 $c$ 必在 $\\left(\\frac{\\pi}{2},\\frac{3\\pi}{2}\\right)$ 内。<br>因 $f\\!\\left(\\frac{\\pi}{2}\\right)\\lt 0$、$f(c)\\gt 0$，且 $f$ 在 $\\left[\\frac{\\pi}{2},\\frac{3\\pi}{2}\\right]$ 上连续严格递增，由零点定理与单调性知 $f(x)$ 在 $\\left(0,\\frac{3\\pi}{2}\\right)$ 内存在唯一零点。证毕。",
      keyPoint: "绝妙分部积分：选取带常数的原函数 $v = x - \\frac{3\\pi}{2}$，不仅消掉分母，还让边界项在两端同时为 $0$！"
    },
    {
      id: 85, sec: 2, typeId: 111, page: 94, kind: "solve", diff: 1, tags: ["易错陷阱"],
      prompt: "（多项选择题）若 $f(x)$ 是连续函数，$a,b$ 为常数，则下列说法正确的有（　）。<br>A. $\\displaystyle\\int_a^b f(x)\\,\\mathrm{d}x$ 是常数<br>B. $\\displaystyle\\int_a^x f(t)\\,\\mathrm{d}t$ 是关于 $x$ 的函数<br>C. $\\displaystyle\\int_a^b x f(t)\\,\\mathrm{d}t$ 是关于 $x$ 的函数<br>D. $\\displaystyle\\int_a^{\\frac{b}{x}} x f(tx)\\,\\mathrm{d}t$ 是关于 $x$ 和 $t$ 的函数",
      answer: "ABC",
      hint: "定积分的结果只与上下限和被积函数里的自由变量有关，绝不含积分变量 $t$！",
      solution: "逐项判断：<br>• A：上下限 $a,b$ 均为常数，结果是常数（<strong>正确</strong>）；<br>• B：积分变量 $t$ 被积掉，上限含 $x$，结果是关于 $x$ 的函数（<strong>正确</strong>）；<br>• C：$x$ 相对于积分变量 $t$ 是常数，可提到积分号外：$x\\int_a^b f(t)\\,\\mathrm{d}t$，它是关于 $x$ 的函数（<strong>正确</strong>）；<br>• D：积分变量 $t$ 被积掉，结果<strong>不含 $t$</strong>，只与 $x$ 有关（且令 $u=tx$ 可化为 $\\int_{ax}^b f(u)\\,\\mathrm{d}u$）（错）。<br>故正确选项为 <strong>ABC</strong>。",
      keyPoint: "定积分是个“吃掉积分变量”的黑盒：输出里绝对不会再出现 $\\mathrm{d}$ 后面的那个变量！"
    },
    {
      id: 86, sec: 2, typeId: 112, page: 94, kind: "mcq", diff: 1, tags: ["高频必考", "经典母题"],
      prompt: "设 $f(x)$ 为连续函数，且 $F(x) = \\displaystyle\\int_{\\frac{1}{x}}^{\\ln x} f(t)\\,\\mathrm{d}t$，则 $F'(x) = \\text{（　）}$。",
      options: [
        { key: "A", text: "$\\dfrac{1}{x}f(\\ln x) + \\dfrac{1}{x^2}f\\!\\left(\\dfrac{1}{x}\\right)$" },
        { key: "B", text: "$f(\\ln x) + f\\!\\left(\\dfrac{1}{x}\\right)$" },
        { key: "C", text: "$\\dfrac{1}{x}f(\\ln x) - \\dfrac{1}{x^2}f\\!\\left(\\dfrac{1}{x}\\right)$" },
        { key: "D", text: "$f(\\ln x) - f\\!\\left(\\dfrac{1}{x}\\right)$" }
      ],
      answer: "A",
      hint: "套变限积分求导公式 $f[b(x)]b'(x) - f[a(x)]a'(x)$，特别小心 $\\left(\\frac{1}{x}\\right)' = -\\frac{1}{x^2}$！",
      solution: "由变限积分求导公式：<br>$$\\begin{aligned}F'(x) &= f(\\ln x)\\cdot(\\ln x)' - f\\!\\left(\\frac{1}{x}\\right)\\cdot\\left(\\frac{1}{x}\\right)' \\\\ &= \\frac{1}{x}f(\\ln x) - f\\!\\left(\\frac{1}{x}\\right)\\cdot\\left(-\\frac{1}{x^2}\\right) = \\frac{1}{x}f(\\ln x) + \\frac{1}{x^2}f\\!\\left(\\frac{1}{x}\\right).\\end{aligned}$$选 <strong>A</strong>。",
      keyPoint: "变限积分求导两大易错点：① 忘记乘上下限的导数；② 漏掉下限求导的负号（负负得正）。"
    },
    {
      id: 87, sec: 2, typeId: 112, page: 94, kind: "mcq", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "已知函数 $F(x) = \\displaystyle\\int_0^x e^{x^2+t^2}\\,\\mathrm{d}t$，则 $F'(x) = \\text{（　）}$。",
      options: [
        { key: "A", text: "$2xF(x) + e^{2x^2}$" },
        { key: "B", text: "$F(x) + e^{2x^2}$" },
        { key: "C", text: "$2e^{2x^2}$" },
        { key: "D", text: "$e^{2x^2}$" }
      ],
      answer: "A",
      hint: "被积函数里藏着 $x$！先把 $e^{x^2}$ 提到积分号外面，再用乘积求导法则！",
      solution: "先把不含 $t$ 的因子提到积分号外：<br>$$F(x) = e^{x^2}\\int_0^x e^{t^2}\\,\\mathrm{d}t.$$按乘积求导法则：<br>$$F'(x) = 2xe^{x^2}\\int_0^x e^{t^2}\\,\\mathrm{d}t + e^{x^2}\\cdot e^{x^2} = 2xF(x) + e^{2x^2}.$$选 <strong>A</strong>。",
      keyPoint: "积分号里只要混入了 $x$，严禁直接把 $t$ 换成 $x$！必须先「提取」或「换元」把 $x$ 请出去！"
    },
    {
      id: 88, sec: 2, typeId: 112, page: 94, kind: "fill", diff: 1, tags: ["高频必考", "经典母题"],
      prompt: "设 $f(x)$ 连续，则 $\\dfrac{\\mathrm{d}}{\\mathrm{d}x}\\displaystyle\\int_0^x f(x-t)\\,\\mathrm{d}t = \\underline{\\qquad}$.",
      answer: "$f(x)$",
      hint: "被积函数里有 $x-t$，先令 $u=x-t$ 换元把 $x$ 移到上下限上，再求导！",
      solution: "令 $u=x-t$，则 $\\mathrm{d}t=-\\mathrm{d}u$，$t=0\\Rightarrow u=x$，$t=x\\Rightarrow u=0$：<br>$$\\int_0^x f(x-t)\\,\\mathrm{d}t = \\int_x^0 f(u)(-\\mathrm{d}u) = \\int_0^x f(u)\\,\\mathrm{d}u.$$两边对 $x$ 求导得 $f(x)$。",
      keyPoint: "重要常用结论：$\\int_0^x f(x-t)\\,\\mathrm{d}t = \\int_0^x f(t)\\,\\mathrm{d}t$，求导直接得 $f(x)$！"
    },
    {
      id: 89, sec: 2, typeId: 112, page: 94, kind: "mcq", diff: 2, tags: ["高频必考"],
      prompt: "设 $f(x)$ 连续，则 $\\dfrac{\\mathrm{d}}{\\mathrm{d}x}\\left[\\displaystyle\\int_0^x t f(x^2-t^2)\\,\\mathrm{d}t\\right] = \\text{（　）}$。",
      options: [
        { key: "A", text: "$xf(x^2)$" },
        { key: "B", text: "$-xf(x^2)$" },
        { key: "C", text: "$2xf(x^2)$" },
        { key: "D", text: "$-2xf(x^2)$" }
      ],
      answer: "A",
      hint: "令 $u = x^2 - t^2$，则 $t\\,\\mathrm{d}t = -\\frac{1}{2}\\mathrm{d}u$！换元后 $x$ 就彻底离开积分号了！",
      solution: "令 $u = x^2 - t^2$，则 $-2t\\,\\mathrm{d}t = \\mathrm{d}u \\implies t\\,\\mathrm{d}t = -\\frac{1}{2}\\mathrm{d}u$。当 $t=0$ 时 $u=x^2$；当 $t=x$ 时 $u=0$。<br>$$\\int_0^x t f(x^2-t^2)\\,\\mathrm{d}t = \\int_{x^2}^0 f(u)\\left(-\\frac{1}{2}\\right)\\mathrm{d}u = \\frac{1}{2}\\int_0^{x^2} f(u)\\,\\mathrm{d}u.$$两边对 $x$ 求导：<br>$$\\frac{1}{2}f(x^2)\\cdot 2x = xf(x^2).$$选 <strong>A</strong>。",
      keyPoint: "遇 $t\\cdot f(x^2-t^2)$ 凑整体换元 $u=x^2-t^2$，变上限再套链式求导。"
    },
    {
      id: 90, sec: 2, typeId: 112, page: 94, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "设 $f(x)$ 连续，$\\varphi(x) = \\displaystyle\\int_0^{x^2} xf(t)\\,\\mathrm{d}t$。若 $\\varphi(1)=1,\\;\\varphi'(1)=5$，则 $f(1) = \\underline{\\qquad}$.",
      answer: "$2$",
      hint: "先把 $x$ 提到积分号外面写成 $\\varphi(x) = x\\int_0^{x^2} f(t)\\,\\mathrm{d}t$，再求导并代入 $x=1$！",
      solution: "提取 $x$ 得 $\\varphi(x) = x\\int_0^{x^2} f(t)\\,\\mathrm{d}t$。<br>由 $\\varphi(1)=1$ 得 $\\int_0^1 f(t)\\,\\mathrm{d}t = 1$。<br>求导得：<br>$$\\varphi'(x) = \\int_0^{x^2} f(t)\\,\\mathrm{d}t + x\\cdot f(x^2)\\cdot 2x = \\int_0^{x^2} f(t)\\,\\mathrm{d}t + 2x^2 f(x^2).$$代入 $x=1$：$5 = 1 + 2f(1) \\implies f(1) = 2$。",
      keyPoint: "乘积求导后直接代 $x=1$，前面的积分正好就是已知的 $\\varphi(1)=1$！"
    },
    {
      id: 91, sec: 2, typeId: 112, page: 94, kind: "fill", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "设可导函数 $y=y(x)$ 由方程 $\\displaystyle\\int_0^{x+y} e^{-t^2}\\,\\mathrm{d}t = \\displaystyle\\int_0^x x\\sin t^2\\,\\mathrm{d}t$ 确定，则 $\\left.\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}\\right|_{x=0} = \\underline{\\qquad}$.",
      answer: "$-1$",
      hint: "先代 $x=0$ 求出对应的 $y(0)=0$；再对两边求导（右侧务必先把 $x$ 提出去！）。",
      solution: "先令 $x=0$，方程化为 $\\int_0^{y(0)} e^{-t^2}\\,\\mathrm{d}t = 0$。因 $e^{-t^2}\\gt 0$，必有 $y(0)=0$。<br>将方程右边写为 $x\\int_0^x \\sin t^2\\,\\mathrm{d}t$，两边同时对 $x$ 求导：<br>$$e^{-(x+y)^2}(1+y') = \\int_0^x \\sin t^2\\,\\mathrm{d}t + x\\sin x^2.$$代入 $x=0,\\;y=0$ 得 $1\\cdot(1+y'(0)) = 0 \\implies y'(0) = -1$。",
      keyPoint: "变限积分确定的隐函数求导三步：① 代 $x_0$ 定 $y_0$；② 先把被积函数中的 $x$ 提出再求导；③ 代入求解。"
    },
    {
      id: 92, sec: 2, typeId: 112, page: 94, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "设 $\\begin{cases}x = e^{-t},\\\\ y = \\displaystyle\\int_0^t \\ln(1+u^2)\\,\\mathrm{d}u,\\end{cases}$ 求 $\\left.\\dfrac{\\mathrm{d}^2 y}{\\mathrm{d}x^2}\\right|_{t=0} = \\underline{\\qquad}$.",
      answer: "$0$",
      hint: "参数方程二阶导：$\\dfrac{\\mathrm{d}^2 y}{\\mathrm{d}x^2} = \\dfrac{\\mathrm{d}}{\\mathrm{d}t}\\!\\left(\\dfrac{y'_t}{x'_t}\\right)\\cdot\\dfrac{1}{x'_t}$。",
      solution: "先求一阶导数：$x'_t = -e^{-t}$，$y'_t = \\ln(1+t^2)$，故<br>$$\\frac{\\mathrm{d}y}{\\mathrm{d}x} = \\frac{y'_t}{x'_t} = -e^t\\ln(1+t^2).$$再求二阶导数：<br>$$\\frac{\\mathrm{d}^2 y}{\\mathrm{d}x^2} = \\frac{\\frac{\\mathrm{d}}{\\mathrm{d}t}[-e^t\\ln(1+t^2)]}{-e^{-t}} = e^{2t}\\left[\\ln(1+t^2) + \\frac{2t}{1+t^2}\\right].$$代入 $t=0$ 得 $\\left.\\dfrac{\\mathrm{d}^2 y}{\\mathrm{d}x^2}\\right|_{t=0} = 1\\cdot(0+0) = 0$。",
      keyPoint: "参数方程二阶导切记最后还要再除以一次 $x'_t$，不要把 $\\frac{\\mathrm{d}}{\\mathrm{d}t}\\!\\left(\\frac{\\mathrm{d}y}{\\mathrm{d}x}\\right)$ 直接当答案！"
    },
    {
      id: 93, sec: 2, typeId: 113, page: 94, kind: "mcq", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "设 $f(x)$ 为偶函数，则 $\\varphi(x) = \\displaystyle\\int_a^x f(t)\\,\\mathrm{d}t$ 的奇偶性与 $a$（　）。",
      options: [
        { key: "A", text: "有关" },
        { key: "B", text: "无关" },
        { key: "C", text: "可能有关" },
        { key: "D", text: "都不对" }
      ],
      answer: "A",
      hint: "把 $\\varphi(x)$ 拆成 $\\int_a^0 f(t)\\,\\mathrm{d}t + \\int_0^x f(t)\\,\\mathrm{d}t$！奇函数必须满足 $\\varphi(0)=0$！",
      solution: "将积分拆开：$$\\varphi(x) = \\int_a^0 f(t)\\,\\mathrm{d}t + \\int_0^x f(t)\\,\\mathrm{d}t = C + \\int_0^x f(t)\\,\\mathrm{d}t.$$因为 $f(x)$ 是偶函数，所以 $\\int_0^x f(t)\\,\\mathrm{d}t$ 是奇函数。若 $\\varphi(x)$ 为奇函数，必有 $\\varphi(0)=C=\\int_a^0 f(t)\\,\\mathrm{d}t=0$（例如 $a=0$ 时必为奇函数，而 $a\\neq 0$ 且 $f(x)\\equiv 1$ 时 $\\varphi(x)=x-a$ 非奇非偶）。故奇偶性与 $a$ <strong>有关</strong>。选 <strong>A</strong>。",
      keyPoint: "口诀：偶函数的原函数中，只有 $\\int_0^x f(t)\\,\\mathrm{d}t$ 一定是奇函数；而奇函数的<strong>所有</strong>原函数 $\\int_a^x f(t)\\,\\mathrm{d}t$ 都是偶函数（与 $a$ 无关）！"
    },
    {
      id: 94, sec: 2, typeId: 113, page: 94, kind: "mcq", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "设 $f(x)$ 为奇函数，除 $x=0$ 外，处处连续，$x=0$ 是其第一类间断点，则 $\\displaystyle\\int_0^x f(t)\\,\\mathrm{d}t$ 是（　）。",
      options: [
        { key: "A", text: "连续的奇函数" },
        { key: "B", text: "连续的偶函数" },
        { key: "C", text: "在 $x=0$ 间断的奇函数" },
        { key: "D", text: "在 $x=0$ 间断的偶函数" }
      ],
      answer: "B",
      hint: "变上限积分只要被积函数「可积」（有限个第一类间断点完全可积！），积分出来的函数 $F(x)$ <strong>一定连续</strong>！",
      solution: "因为 $f(x)$ 仅有一个第一类间断点 $x=0$，故 $f(x)$ 在任意有限区间上可积。由变上限积分的性质可知，$F(x)=\\int_0^x f(t)\\,\\mathrm{d}t$ <strong>处处连续</strong>（包括 $x=0$）。<br>又因 $f$ 为奇函数，令 $u=-t$ 得：$$F(-x) = \\int_0^{-x} f(t)\\,\\mathrm{d}t = -\\int_0^x f(-u)\\,\\mathrm{d}u = \\int_0^x f(u)\\,\\mathrm{d}u = F(x),$$故 $F(x)$ 为偶函数。选 <strong>B</strong>。",
      keyPoint: "变上限积分的“平滑升级”效应：可积 $\\Rightarrow$ $F$ 连续；连续 $\\Rightarrow$ $F$ 可导！"
    },
    {
      id: 95, sec: 2, typeId: 113, page: 95, kind: "proof", diff: 2, tags: ["高频必考"],
      prompt: "设函数 $f(x)$ 在 $(-\\infty,+\\infty)$ 内连续，且 $F(x) = \\displaystyle\\int_0^x (x-2t)f(t)\\,\\mathrm{d}t$。证明：<br>(1) 若 $f(x)$ 是偶函数，则 $F(x)$ 也是偶函数；<br>(2) 若 $f(x)$ 单调不增，则 $F(x)$ 单调不减。",
      answer: "(1) 算 $F(-x)$ 换元 $t=-u$ 得 $F(-x)=F(x)$；(2) 拆开求导得 $F'(x)=\\int_0^x [f(t)-f(x)]\\,\\mathrm{d}t\\ge 0$",
      hint: "(2) 先把 $x$ 提到积分号外：$F(x)=x\\int_0^x f(t)\\,\\mathrm{d}t - 2\\int_0^x t f(t)\\,\\mathrm{d}t$，求导后再把 $xf(x)$ 塞回积分里！",
      solution: "<strong>证明：</strong><br><strong>(1)</strong> 若 $f(-t)=f(t)$，则令 $t=-u$：<br>$$F(-x) = \\int_0^{-x}(-x-2t)f(t)\\,\\mathrm{d}t = \\int_0^x (-x+2u)f(-u)(-\\mathrm{d}u) = \\int_0^x (x-2u)f(u)\\,\\mathrm{d}u = F(x),$$故 $F(x)$ 为偶函数。<br><strong>(2)</strong> 将 $F(x)$ 改写为 $F(x) = x\\int_0^x f(t)\\,\\mathrm{d}t - 2\\int_0^x tf(t)\\,\\mathrm{d}t$，求导得：<br>$$F'(x) = \\int_0^x f(t)\\,\\mathrm{d}t + xf(x) - 2xf(x) = \\int_0^x f(t)\\,\\mathrm{d}t - xf(x) = \\int_0^x [f(t)-f(x)]\\,\\mathrm{d}t.$$因 $f$ 单调不增：<br>• 当 $x\\ge 0$ 时，$0\\le t\\le x \\implies f(t)-f(x)\\ge 0 \\implies F'(x)\\ge 0$；<br>• 当 $x\\lt 0$ 时，$x\\le t\\le 0 \\implies f(t)-f(x)\\le 0$，且下限 $0$ 大于上限 $x$，故 $\\int_0^x = -\\int_x^0 \\ge 0$，仍有 $F'(x)\\ge 0$。<br>综上，对一切 $x\\in(-\\infty,+\\infty)$ 均有 $F'(x)\\ge 0$，故 $F(x)$ 单调不减。证毕。",
      keyPoint: "别漏掉 $x\\lt 0$ 的情况！当上下限颠倒时，负被积函数 × 负区间方向 = 正！"
    },
    {
      id: 96, sec: 2, typeId: 113, page: 95, kind: "mcq", diff: 2, tags: ["高频必考"],
      prompt: "设奇函数 $f(x)$ 在 $(-\\infty,+\\infty)$ 上具有连续导数，则（　）。",
      options: [
        { key: "A", text: "$\\displaystyle \\int_0^x [\\cos f(t) + f'(t)]\\,\\mathrm{d}t$ 是奇函数" },
        { key: "B", text: "$\\displaystyle \\int_0^x [\\cos f(t) + f'(t)]\\,\\mathrm{d}t$ 是偶函数" },
        { key: "C", text: "$\\displaystyle \\int_0^x [\\cos f'(t) + f(t)]\\,\\mathrm{d}t$ 是奇函数" },
        { key: "D", text: "$\\displaystyle \\int_0^x [\\cos f'(t) + f(t)]\\,\\mathrm{d}t$ 是偶函数" }
      ],
      answer: "A",
      hint: "先记住：$f$ 是奇函数 $\\implies f'$ 是偶函数！再套复合奇偶性：「内偶则偶」。",
      solution: "因为 $f(x)$ 是奇函数，所以 $f'(x)$ 是<strong>偶函数</strong>。<br>• A 项：$\\cos f(t)$ 为“内奇外偶”=偶函数，$f'(t)$ 为偶函数，两者相加仍为偶函数，故其下限为 $0$ 的变上限积分 $\\int_0^x [\\cos f(t)+f'(t)]\\,\\mathrm{d}t$ 必为<strong>奇函数</strong>（<strong>正确</strong>）；<br>• B 项：与 A 相反，错；<br>• C、D 项：$\\cos f'(t)$ 为偶函数，$f(t)$ 为奇函数，相加后非奇非偶，其变上限积分亦非奇非偶，错。<br>选 <strong>A</strong>。",
      keyPoint: "铁律：奇函数的导数是偶函数，偶函数的导数是奇函数；而 $\\int_0^x(\\text{偶})\\,\\mathrm{d}t$ 是奇函数，$\\int_0^x(\\text{奇})\\,\\mathrm{d}t$ 是偶函数。"
    },
    {
      id: 97, sec: 2, typeId: 113, page: 95, kind: "mcq", diff: 2, tags: ["高频必考"],
      prompt: "设函数 $f(x) = \\displaystyle\\int_0^x e^{\\cos t}\\,\\mathrm{d}t$，$g(x) = \\displaystyle\\int_0^{\\sin x} e^{t^2}\\,\\mathrm{d}t$，则（　）。",
      options: [
        { key: "A", text: "$f(x)$ 为奇函数，$g(x)$ 为偶函数" },
        { key: "B", text: "$f(x)$ 为偶函数，$g(x)$ 为奇函数" },
        { key: "C", text: "$f(x)$ 与 $g(x)$ 均为奇函数" },
        { key: "D", text: "$f(x)$ 与 $g(x)$ 均为周期函数" }
      ],
      answer: "C",
      hint: "$e^{\\cos t}$ 和 $e^{t^2}$ 都是偶函数！所以它们的 $\\int_0^u$ 都是关于 $u$ 的奇函数；再把 $u=\\sin x$（奇函数）代进去！",
      solution: "• 对 $f(x)$：被积函数 $e^{\\cos t}$ 是偶函数，故 $f(x) = \\int_0^x e^{\\cos t}\\,\\mathrm{d}t$ 是<strong>奇函数</strong>。<br>• 对 $g(x)$：记 $H(u) = \\int_0^u e^{t^2}\\,\\mathrm{d}t$，因 $e^{t^2}$ 是偶函数，故 $H(u)$ 为奇函数。又 $\\sin x$ 为奇函数，故 $g(x) = H(\\sin x)$ 是奇复合奇 = <strong>奇函数</strong>。（也可直接验算 $g(-x) = \\int_0^{-\\sin x} e^{t^2}\\,\\mathrm{d}t = -\\int_0^{\\sin x} e^{t^2}\\,\\mathrm{d}t = -g(x)$。）<br>• 因 $e^{\\cos t}\\gt 0$，$f(x)$ 严格递增，故 $f(x)$ 不是周期函数（排除 D）。<br>选 <strong>C</strong>。",
      keyPoint: "变上限含复合函数判断奇偶性，直接代 $-x$ 验证 $g(-x)$ 最稳妥！"
    },
    {
      id: 98, sec: 2, typeId: 113, page: 95, kind: "mcq", diff: 2, tags: ["高频必考"],
      prompt: "设函数 $f(x) = \\displaystyle\\int_0^{\\sin x} \\sin t^3\\,\\mathrm{d}t$，$g(x) = \\displaystyle\\int_0^x f(t)\\,\\mathrm{d}t$，则（　）。",
      options: [
        { key: "A", text: "$f(x)$ 为奇函数，$g(x)$ 为奇函数" },
        { key: "B", text: "$f(x)$ 为奇函数，$g(x)$ 为偶函数" },
        { key: "C", text: "$f(x)$ 为偶函数，$g(x)$ 为偶函数" },
        { key: "D", text: "$f(x)$ 为偶函数，$g(x)$ 为奇函数" }
      ],
      answer: "D",
      hint: "$\\sin t^3$ 是奇函数 $\\implies H(u)=\\int_0^u \\sin t^3\\,\\mathrm{d}t$ 是偶函数！再代入 $u=\\sin x$ 得「内奇外偶 = 偶」。",
      solution: "记 $H(u) = \\int_0^u \\sin t^3\\,\\mathrm{d}t$。因为被积函数 $\\sin t^3$ 是奇函数，故 $H(u)$ 为<strong>偶函数</strong>。<br>于是 $f(x) = H(\\sin x)$ 满足 $f(-x) = H(-\\sin x) = H(\\sin x) = f(x)$，即 $f(x)$ 为<strong>偶函数</strong>。<br>再由偶函数的变上限积分（下限为 $0$）必为奇函数，知 $g(x) = \\int_0^x f(t)\\,\\mathrm{d}t$ 为<strong>奇函数</strong>。选 <strong>D</strong>。",
      keyPoint: "一层层往外剥：奇 → $\\int_0^u$ 偶 → 代 $\\sin x$（内奇外偶）得偶 → $\\int_0^x$ 奇！"
    },
    {
      id: 99, sec: 2, typeId: 113, page: 95, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "设 $F(x) = \\displaystyle\\int_1^x \\left(2 - \\frac{1}{\\sqrt{t}}\\right)\\mathrm{d}t\\;(x\\gt 0)$，则函数 $F(x)$ 的单调减少区间是 $\\underline{\\qquad}$.",
      answer: "$\\left(0,\\,\\dfrac{1}{4}\\right]$（或 $\\left(0,\\,\\dfrac{1}{4}\\right)$）",
      hint: "直接求导 $F'(x) = 2 - \\frac{1}{\\sqrt{x}}$，解不等式 $F'(x) \\lt 0$！别忘了题目限制 $x\\gt 0$！",
      solution: "对变上限积分求导得：$F'(x) = 2 - \\dfrac{1}{\\sqrt{x}}\\;(x\\gt 0)$。<br>令 $F'(x)\\lt 0$，即 $\\dfrac{1}{\\sqrt{x}} \\gt 2 \\implies \\sqrt{x} \\lt \\dfrac{1}{2} \\implies 0 \\lt x \\lt \\dfrac{1}{4}$。<br>故 $F(x)$ 的单调减少区间是 $\\left(0,\\,\\dfrac{1}{4}\\right]$。",
      keyPoint: "求变上限积分单调区间，根本不用积出来，直接求导解 $F'(x)\\lt 0$！"
    },
    {
      id: 100, sec: 2, typeId: 113, page: 95, kind: "solve", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "求函数 $f(x) = \\displaystyle\\int_0^{x^2} (2-t)e^{-t}\\,\\mathrm{d}t$ 的最大值与最小值。",
      answer: "最大值为 $1 + e^{-2}$，最小值为 $0$",
      hint: "求导得 $f'(x) = 2x(2-x^2)e^{-x^2}$，找驻点 $x=0,\\pm\\sqrt{2}$，<strong>还要检查 $x\\to\\pm\\infty$ 时的极限</strong>！",
      solution: "对 $f(x)$ 求导得：<br>$$f'(x) = 2x(2-x^2)e^{-x^2}.$$令 $f'(x)=0$，得驻点 $x=-\\sqrt{2},\\;0,\\;\\sqrt{2}$。列表判断单调性：<br>• $(-\\infty,-\\sqrt{2})$：$f'\\gt 0$，递增；<br>• $(-\\sqrt{2},0)$：$f'\\lt 0$，递减；<br>• $(0,\\sqrt{2})$：$f'\\gt 0$，递增；<br>• $(\\sqrt{2},+\\infty)$：$f'\\lt 0$，递减。<br>因为 $f(x)$ 为偶函数，直接计算：<br>• $f(0) = 0$；<br>• $f(\\pm\\sqrt{2}) = \\int_0^2 (2-t)e^{-t}\\,\\mathrm{d}t = \\left[(t-1)e^{-t}\\right]_0^2 = e^{-2} + 1$；<br>• $\\lim\\limits_{x\\to\\pm\\infty} f(x) = \\int_0^{+\\infty}(2-t)e^{-t}\\,\\mathrm{d}t = \\left[(t-1)e^{-t}\\right]_0^{+\\infty} = 1 \\in (0,\\,1+e^{-2})$。<br>比较可知，$f(x)$ 在 $x=\\pm\\sqrt{2}$ 处取得<strong>最大值 $1+e^{-2}$</strong>，在 $x=0$ 处取得<strong>最小值 $0$</strong>。",
      keyPoint: "在开区间 $(-\\infty,+\\infty)$ 上求最值，除了算驻点函数值，必须验证 $x\\to\\pm\\infty$ 的极限（这里是 $1$，正好夹在 $0$ 与 $1+e^{-2}$ 之间）！"
    },
    {
      id: 101, sec: 2, typeId: 113, page: 95, kind: "solve", diff: 3, tags: ["高频必考"],
      prompt: "求函数 $f(x) = \\displaystyle\\int_1^{x^2} (x^2-t)e^{-t^2}\\,\\mathrm{d}t$ 的单调区间与极值。",
      answer: "单调递增区间 $(-1,0)$、$(1,+\\infty)$；单调递减区间 $(-\\infty,-1)$、$(0,1)$；极小值 $f(\\pm 1)=0$，极大值 $f(0)=\\displaystyle\\int_0^1 t e^{-t^2}\\,\\mathrm{d}t = \\dfrac{1-e^{-1}}{2}$",
      hint: "把 $x^2$ 提出来写成 $f(x) = x^2\\int_1^{x^2} e^{-t^2}\\,\\mathrm{d}t - \\int_1^{x^2} t e^{-t^2}\\,\\mathrm{d}t$，求导发现 $2x^3 e^{-x^4}$ 刚好抵消！",
      solution: "将 $x^2$ 提出并求导：<br>$$f(x) = x^2\\int_1^{x^2} e^{-t^2}\\,\\mathrm{d}t - \\int_1^{x^2} t e^{-t^2}\\,\\mathrm{d}t,$$<br>$$f'(x) = 2x\\int_1^{x^2} e^{-t^2}\\,\\mathrm{d}t + 2x^3 e^{-x^4} - 2x^3 e^{-x^4} = 2x\\int_1^{x^2} e^{-t^2}\\,\\mathrm{d}t.$$因 $e^{-t^2}\\gt 0$，故 $\\int_1^{x^2} e^{-t^2}\\,\\mathrm{d}t$ 与 $x^2-1$ 同号！因此 $f'(x)$ 与 $x(x-1)(x+1)$ 同号，驻点为 $x=-1,\\;0,\\;1$：<br>• $(-\\infty,-1)$：$f'\\lt 0$，单调递减；<br>• $(-1,0)$：$f'\\gt 0$，单调递增；<br>• $(0,1)$：$f'\\lt 0$，单调递减；<br>• $(1,+\\infty)$：$f'\\gt 0$，单调递增。<br>故：<br>• 极小值 $f(-1)=f(1)=0$；<br>• 极大值 $f(0) = \\int_1^0 (-t)e^{-t^2}\\,\\mathrm{d}t = \\int_0^1 t e^{-t^2}\\,\\mathrm{d}t = \\left.-\\frac{1}{2}e^{-t^2}\\right|_0^1 = \\dfrac{1-e^{-1}}{2}$。",
      keyPoint: "对 $f(x)=\\int_a^{u(x)}(u(x)-t)g(t)\\,\\mathrm{d}t$ 求导，展开后边界项必定抵消，只剩 $u'(x)\\int_a^{u(x)} g(t)\\,\\mathrm{d}t$！"
    },
    {
      id: 102, sec: 2, typeId: 113, page: 95, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "设 $F(x) = \\displaystyle\\int_0^x \\frac{1}{1+t^2}\\,\\mathrm{d}t + \\int_0^{\\frac{1}{x}} \\frac{1}{1+t^2}\\,\\mathrm{d}t\\;(x\\gt 0)$，则（　）。",
      options: [
        { key: "A", text: "$F(x)\\equiv 0$" },
        { key: "B", text: "$F(x)\\equiv \\dfrac{\\pi}{2}$" },
        { key: "C", text: "$F(x)=\\arctan x$" },
        { key: "D", text: "$F(x)=2\\arctan x$" }
      ],
      answer: "B",
      hint: "求导得 $F'(x) = 0$，说明 $F(x)$ 是常数！直接代入 $x=1$ 即可秒出常数！",
      solution: "直接求导：<br>$$F'(x) = \\frac{1}{1+x^2} + \\frac{1}{1+\\frac{1}{x^2}}\\cdot\\left(-\\frac{1}{x^2}\\right) = \\frac{1}{1+x^2} - \\frac{1}{x^2+1} \\equiv 0.$$故 $F(x)$ 在 $(0,+\\infty)$ 上恒为常数。取 $x=1$ 得：<br>$$F(1) = 2\\int_0^1 \\frac{1}{1+t^2}\\,\\mathrm{d}t = 2\\arctan 1 = \\frac{\\pi}{2}.$$（也可直接写出 $\\arctan x + \\arctan\\frac{1}{x} = \\frac{\\pi}{2}$。）选 <strong>B</strong>。",
      keyPoint: "看到恒等式选择题，求导证明 $F'(x)\\equiv 0$，再代一个最简单的特值（如 $x=1$），10 秒满分。"
    },
    {
      id: 103, sec: 2, typeId: 113, page: 96, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "设 $I = \\displaystyle\\int_a^{a+k\\pi} |\\sin x|\\,\\mathrm{d}x$，$k$ 为正整数（教材印作整数），则 $I$ 的值（　）。",
      options: [
        { key: "A", text: "只与 $a$ 有关" },
        { key: "B", text: "只与 $k$ 有关" },
        { key: "C", text: "与 $a,k$ 均有关" },
        { key: "D", text: "与 $a,k$ 均无关" }
      ],
      answer: "B",
      hint: "$|\\sin x|$ 是以 $\\pi$ 为周期的周期函数！任何长度为 $k\\pi$ 的区间，积分都等于 $k\\int_0^\\pi \\sin x\\,\\mathrm{d}x = 2k$！",
      solution: "因为 $|\\sin(x+\\pi)| = |-\\sin x| = |\\sin x|$，所以 $|\\sin x|$ 是以 $T=\\pi$ 为周期的函数。由周期函数积分性质：<br>$$I = \\int_a^{a+k\\pi} |\\sin x|\\,\\mathrm{d}x = k\\int_0^\\pi \\sin x\\,\\mathrm{d}x = 2k.$$显然 $I$ 的值只与 $k$ 有关，与起点 $a$ 无关。选 <strong>B</strong>。",
      keyPoint: "记住 $|\\sin x|$ 与 $|\\cos x|$ 的周期是 $\\pi$（不是 $2\\pi$！），且每个拱形面积都是 $2$！"
    },
    {
      id: 104, sec: 2, typeId: 114, page: 96, kind: "fill", diff: 1, tags: ["高频必考", "经典母题"],
      prompt: "$\\displaystyle \\lim_{x\\to 0}\\frac{\\displaystyle\\int_0^x t\\ln(1+t\\sin t)\\,\\mathrm{d}t}{1-\\cos x^2} = \\underline{\\qquad}$.",
      answer: "$\\dfrac{1}{2}$",
      hint: "$\\frac{0}{0}$ 型极限！分母先等价代换 $1-\\cos x^2 \\sim \\frac{1}{2}x^4$，再对分子用洛必达法则。",
      solution: "先对分母作等价无穷小代换：$1-\\cos x^2 \\sim \\frac{1}{2}x^4$。再用洛必达法则：<br>$$\\lim_{x\\to 0}\\frac{\\int_0^x t\\ln(1+t\\sin t)\\,\\mathrm{d}t}{\\frac{1}{2}x^4} = \\lim_{x\\to 0}\\frac{x\\ln(1+x\\sin x)}{2x^3} = \\lim_{x\\to 0}\\frac{x\\cdot x\\sin x}{2x^3} = \\lim_{x\\to 0}\\frac{x^3}{2x^3} = \\frac{1}{2}.$$",
      keyPoint: "变限积分求极限的标准连招：分母等价无穷小化简 → 洛必达脱积分号 → 等价无穷小收尾。"
    },
    {
      id: 105, sec: 2, typeId: 114, page: 96, kind: "solve", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "设函数 $f(x)$ 连续，且 $f(0)\\neq 0$，求极限 $\\displaystyle \\lim_{x\\to 0}\\frac{\\displaystyle\\int_0^x (x-t)f(t)\\,\\mathrm{d}t}{x\\displaystyle\\int_0^x f(x-t)\\,\\mathrm{d}t}$。",
      answer: "$\\dfrac{1}{2}$",
      hint: "分子先把 $x$ 提到积分号外再洛必达；分母先把 $f(x-t)$ 换元成 $f(u)$！",
      solution: "先整理分子与分母：<br>• 分子 $= x\\int_0^x f(t)\\,\\mathrm{d}t - \\int_0^x tf(t)\\,\\mathrm{d}t$，求导得 $\\int_0^x f(t)\\,\\mathrm{d}t + xf(x) - xf(x) = \\int_0^x f(t)\\,\\mathrm{d}t$。<br>• 分母令 $u=x-t$ 化为 $x\\int_0^x f(u)\\,\\mathrm{d}u$，求导得 $\\int_0^x f(u)\\,\\mathrm{d}u + xf(x)$。<br>使用一次洛必达法则后，分子分母同除以 $x$（因题设仅知 $f$ 连续，未说明 $f$ 可导，故利用 $\\lim\\limits_{x\\to 0}\\frac{1}{x}\\int_0^x f(t)\\,\\mathrm{d}t = f(0)$）：<br>$$\\text{原式} = \\lim_{x\\to 0}\\frac{\\int_0^x f(t)\\,\\mathrm{d}t}{\\int_0^x f(t)\\,\\mathrm{d}t + xf(x)} = \\lim_{x\\to 0}\\frac{\\frac{1}{x}\\int_0^x f(t)\\,\\mathrm{d}t}{\\frac{1}{x}\\int_0^x f(t)\\,\\mathrm{d}t + f(x)} = \\frac{f(0)}{f(0)+f(0)} = \\frac{1}{2}.$$",
      keyPoint: "神级严谨细节：题设只说 $f$ <strong>连续</strong>（没说可导），求到最后一步绝对不能对 $f(x)$ 求导，要分子分母同除 $x$ 用连续性/积分中值定理！"
    },
    {
      id: 106, sec: 2, typeId: 114, page: 96, kind: "solve", diff: 2, tags: ["技巧题"],
      prompt: "求极限 $\\displaystyle \\lim_{x\\to 0^+}\\frac{\\displaystyle\\int_0^x \\sqrt{x-t}\\,e^t\\,\\mathrm{d}t}{\\sqrt{x^3}}$。",
      answer: "$\\dfrac{2}{3}$",
      hint: "这里不能直接对 $x$ 求导（因为被积函数里有 $\\sqrt{x-t}$），先令 $t = xu$ 换元把 $x^{3/2}$ 全部提出来约掉！",
      solution: "令 $t = xu$（$x\\gt 0$），则 $\\mathrm{d}t = x\\,\\mathrm{d}u$，且 $t=0\\Rightarrow u=0$，$t=x\\Rightarrow u=1$：<br>$$\\int_0^x \\sqrt{x-t}\\,e^t\\,\\mathrm{d}t = \\int_0^1 \\sqrt{x(1-u)}\\,e^{xu}\\,x\\,\\mathrm{d}u = x^{\\frac{3}{2}}\\int_0^1 \\sqrt{1-u}\\,e^{xu}\\,\\mathrm{d}u.$$与分母 $\\sqrt{x^3}=x^{\\frac{3}{2}}$ 约掉后，直接取极限（或由积分中值定理 $e^{x\\xi}\\to 1$）：<br>$$\\text{原式} = \\lim_{x\\to 0^+}\\int_0^1 \\sqrt{1-u}\\,e^{xu}\\,\\mathrm{d}u = \\int_0^1 \\sqrt{1-u}\\,\\mathrm{d}u = \\left.-\\frac{2}{3}(1-u)^{\\frac{3}{2}}\\right|_0^1 = \\frac{2}{3}.$$",
      keyPoint: "被积函数含 $\\sqrt{x-t}$ 且积分限为 $[0,x]$ 时，直接伸缩换元 $t=xu$，秒约分母！"
    },
    {
      id: 107, sec: 2, typeId: 114, page: 96, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "求极限 $\\displaystyle \\lim_{x\\to 0}\\left(\\frac{1+\\displaystyle\\int_0^x e^{t^2}\\,\\mathrm{d}t}{e^x-1} - \\frac{1}{\\sin x}\\right)$。",
      answer: "$\\dfrac{1}{2}$",
      hint: "$\"\\infty-\\infty\"$ 型先通分！分母等价代换为 $x^2$，再连续用两次洛必达法则。",
      solution: "通分并化简分母 $(e^x-1)\\sin x \\sim x^2$：<br>$$\\text{原式} = \\lim_{x\\to 0}\\frac{\\sin x\\left(1+\\int_0^x e^{t^2}\\,\\mathrm{d}t\\right) - (e^x-1)}{x^2}.$$第一次用洛必达法则：<br>$$= \\lim_{x\\to 0}\\frac{\\cos x\\left(1+\\int_0^x e^{t^2}\\,\\mathrm{d}t\\right) + \\sin x\\,e^{x^2} - e^x}{2x}.$$第二次用洛必达法则：<br>$$= \\lim_{x\\to 0}\\frac{-\\sin x\\left(1+\\int_0^x e^{t^2}\\,\\mathrm{d}t\\right) + 2\\cos x\\,e^{x^2} + 2x\\sin x\\,e^{x^2} - e^x}{2} = \\frac{0+2+0-1}{2} = \\frac{1}{2}.$$",
      keyPoint: "通分后遇到乘积项 $\\sin x\\cdot\\left(1+\\int_0^x\\cdots\\right)$，求导务必耐心按乘积法则写全，每步代入 $x=0$ 验证是否仍是 $0/0$。"
    },
    {
      id: 108, sec: 2, typeId: 115, page: 96, kind: "mcq", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "把 $x\\to 0^+$ 时的无穷小量 $\\alpha = \\displaystyle\\int_0^x \\cos t^2\\,\\mathrm{d}t$，$\\beta = \\displaystyle\\int_0^{x^2} \\tan\\sqrt{t}\\,\\mathrm{d}t$，$\\gamma = \\displaystyle\\int_0^{\\sqrt{x}} \\sin t^3\\,\\mathrm{d}t$ 排列起来，使排在后面的是前一个的高阶无穷小，则正确的排列次序是（　）。",
      options: [
        { key: "A", text: "$\\alpha,\\beta,\\gamma$" },
        { key: "B", text: "$\\alpha,\\gamma,\\beta$" },
        { key: "C", text: "$\\beta,\\alpha,\\gamma$" },
        { key: "D", text: "$\\beta,\\gamma,\\alpha$" }
      ],
      answer: "B",
      hint: "秒杀公式：若 $g(t)\\sim c t^p$，则 $\\int_0^{x^m} g(t)\\,\\mathrm{d}t \\sim \\dfrac{c}{p+1} x^{m(p+1)}$！（直接记阶数 $m(p+1)$！）",
      solution: "用「阶数 $= m(p+1)$」秒算（或各自求导看阶数）：<br>• $\\alpha = \\int_0^x \\cos t^2\\,\\mathrm{d}t$：被积函数 $\\to 1$（$p=0$），上限 $x^1$（$m=1$）$\\implies$ 阶数为 $1\\times(0+1)=1$（$\\alpha\\sim x$）；<br>• $\\gamma = \\int_0^{\\sqrt{x}} \\sin t^3\\,\\mathrm{d}t$：被积函数 $\\sim t^3$（$p=3$），上限 $x^{1/2}$（$m=\\frac{1}{2}$）$\\implies$ 阶数为 $\\frac{1}{2}\\times(3+1)=2$（$\\gamma\\sim \\frac{1}{4}x^2$）；<br>• $\\beta = \\int_0^{x^2} \\tan\\sqrt{t}\\,\\mathrm{d}t$：被积函数 $\\sim t^{1/2}$（$p=\\frac{1}{2}$），上限 $x^2$（$m=2$）$\\implies$ 阶数为 $2\\times\\left(\\frac{1}{2}+1\\right)=3$（$\\beta\\sim \\frac{2}{3}x^3$）。<br>阶数从低到高为 $\\alpha(1\\text{阶}) \\to \\gamma(2\\text{阶}) \\to \\beta(3\\text{阶})$。选 <strong>B</strong>。",
      keyPoint: "变限积分无穷小定阶神器：$\\int_0^{a x^m} c t^p\\,\\mathrm{d}t$ 的阶数直接等于 <strong>$m(p+1)$</strong>，10 秒一题！"
    },
    {
      id: 109, sec: 2, typeId: 115, page: 96, kind: "mcq", diff: 2, tags: ["高频必考"],
      prompt: "设 $f(x)$ 有连续的导数，$f(0)=0,\\;f'(0)\\neq 0$，$F(x) = \\displaystyle\\int_0^x (x^2-t^2)f(t)\\,\\mathrm{d}t$，且当 $x\\to 0$ 时，$F'(x)$ 与 $x^k$ 是同阶无穷小，则 $k = \\text{（　）}$。",
      options: [
        { key: "A", text: "$1$" },
        { key: "B", text: "$2$" },
        { key: "C", text: "$3$" },
        { key: "D", text: "$4$" }
      ],
      answer: "C",
      hint: "先求导得 $F'(x) = 2x\\int_0^x f(t)\\,\\mathrm{d}t$，因为 $f(t)\\sim f'(0)t$，所以 $\\int_0^x f(t)\\,\\mathrm{d}t$ 是 2 阶，再乘 $2x$ 就是 3 阶！",
      solution: "将 $x^2$ 提出来并求导：<br>$$F(x) = x^2\\int_0^x f(t)\\,\\mathrm{d}t - \\int_0^x t^2 f(t)\\,\\mathrm{d}t \\implies F'(x) = 2x\\int_0^x f(t)\\,\\mathrm{d}t + x^2 f(x) - x^2 f(x) = 2x\\int_0^x f(t)\\,\\mathrm{d}t.$$计算极限：<br>$$\\lim_{x\\to 0}\\frac{F'(x)}{x^k} = \\lim_{x\\to 0}\\frac{2\\int_0^x f(t)\\,\\mathrm{d}t}{x^{k-1}} \\xlongequal{\\text{洛必达}} \\lim_{x\\to 0}\\frac{2f(x)}{(k-1)x^{k-2}}.$$因 $f(0)=0,\\;f'(0)\\neq 0$，即 $f(x)\\sim f'(0)x$，要使极限为非零常数，必有 $k-2=1 \\implies k=3$。选 <strong>C</strong>。",
      keyPoint: "先算 $F'(x)$ 再看阶数，千万别忘了题干问的是 <strong>$F'(x)$</strong> 而不是 $F(x)$（$F(x)$ 是 4 阶）！"
    },
    {
      id: 110, sec: 2, typeId: 115, page: 97, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "当 $x\\to 0$ 时，$\\displaystyle\\int_0^{x^2} (e^{t^3}-1)\\,\\mathrm{d}t$ 是 $x^7$ 的（　）。",
      options: [
        { key: "A", text: "低阶无穷小" },
        { key: "B", text: "等价无穷小" },
        { key: "C", text: "高阶无穷小" },
        { key: "D", text: "同阶但非等价无穷小" }
      ],
      answer: "C",
      hint: "$e^{t^3}-1 \\sim t^3$（$p=3$），上限 $x^2$（$m=2$），阶数 $= m(p+1) = 2\\times 4 = 8$ 阶！",
      solution: "用变限积分定阶公式（或洛必达法则）：<br>$$\\lim_{x\\to 0}\\frac{\\int_0^{x^2}(e^{t^3}-1)\\,\\mathrm{d}t}{x^7} = \\lim_{x\\to 0}\\frac{(e^{x^6}-1)\\cdot 2x}{7x^6} = \\lim_{x\\to 0}\\frac{x^6\\cdot 2x}{7x^6} = \\lim_{x\\to 0}\\frac{2x}{7} = 0.$$故它是 $x^7$ 的<strong>高阶无穷小</strong>（实际是 $8$ 阶）。选 <strong>C</strong>。",
      keyPoint: "被积函数 $t^3$ 积一次变 $t^4$，再把 $x^2$ 代进去变成 $(x^2)^4=x^8$，比 $x^7$ 高一阶！"
    },
    {
      id: 111, sec: 2, typeId: 115, page: 97, kind: "mcq", diff: 2, tags: ["高频必考"],
      prompt: "当 $x\\to 0^+$ 时，下列无穷小量中最高阶的是（　）。",
      options: [
        { key: "A", text: "$\\displaystyle \\int_0^x (e^{t^2}-1)\\,\\mathrm{d}t$" },
        { key: "B", text: "$\\displaystyle \\int_0^x \\ln(1+\\sqrt{t^3})\\,\\mathrm{d}t$" },
        { key: "C", text: "$\\displaystyle \\int_0^{\\sin x} \\sin t^2\\,\\mathrm{d}t$" },
        { key: "D", text: "$\\displaystyle \\int_0^{1-\\cos x} \\sqrt{\\sin^3 t}\\,\\mathrm{d}t$" }
      ],
      answer: "D",
      hint: "直接套阶数公式 $m(p+1)$ 算出四个选项的阶数！",
      solution: "逐项计算无穷小阶数：<br>• A：$e^{t^2}-1\\sim t^2$（$p=2$），上限 $x$（$m=1$）$\\implies$ 阶数 $= 1\\times 3 = 3$；<br>• B：$\\ln(1+t^{3/2})\\sim t^{3/2}$（$p=\\frac{3}{2}$），上限 $x$（$m=1$）$\\implies$ 阶数 $= 1\\times\\frac{5}{2} = 2.5$；<br>• C：$\\sin t^2\\sim t^2$（$p=2$），上限 $\\sin x\\sim x$（$m=1$）$\\implies$ 阶数 $= 1\\times 3 = 3$；<br>• D：$\\sqrt{\\sin^3 t}\\sim t^{3/2}$（$p=\\frac{3}{2}$），上限 $1-\\cos x\\sim \\frac{1}{2}x^2$（$m=2$）$\\implies$ 阶数 $= 2\\times\\frac{5}{2} = 5$！<br>显然 $5$ 阶最高。选 <strong>D</strong>。",
      keyPoint: "选择题用阶数公式 $m(p+1)$ 对比四个选项，最快 15 秒锁定最高阶！"
    },
    {
      id: 112, sec: 2, typeId: 116, page: 97, kind: "mcq", diff: 2, tags: ["易错陷阱"],
      prompt: "设 $f(x)$ 在 $\\mathbf{R}$ 上连续，且在 $x\\neq 0$ 时可导，则函数 $F(x) = x\\displaystyle\\int_0^x f(t)\\,\\mathrm{d}t$（　）。",
      options: [
        { key: "A", text: "$F'(0)$ 不存在" },
        { key: "B", text: "$F'(x)$ 不存在" },
        { key: "C", text: "$F'(x)$ 连续" },
        { key: "D", text: "$F'(0)$ 存在，但 $F''(0)$ 不存在" }
      ],
      answer: "C",
      hint: "因为 $f(x)$ 在 $\\mathbf{R}$ 上连续，所以 $\\int_0^x f(t)\\,\\mathrm{d}t$ 处处可导且导数 $f(x)$ 连续！乘上 $x$ 后一阶导数依然处处连续！",
      solution: "因为 $f(x)$ 在 $\\mathbf{R}$ 上连续，故 $G(x)=\\int_0^x f(t)\\,\\mathrm{d}t$ 在 $\\mathbf{R}$ 上处处可导，且 $G'(x)=f(x)$ 连续。<br>因此 $F(x)=xG(x)$ 在 $\\mathbf{R}$ 上处处可导，且：<br>$$F'(x) = \\int_0^x f(t)\\,\\mathrm{d}t + xf(x).$$由于 $\\int_0^x f(t)\\,\\mathrm{d}t$ 和 $xf(x)$ 在 $\\mathbf{R}$ 上均连续，故 $F'(x)$ 在 $\\mathbf{R}$ 上<strong>处处连续</strong>！<br>（至于 D 项，若 $f(x)=x$ 则 $F''(0)$ 存在，故 D 错。）选 <strong>C</strong>。",
      keyPoint: "只要 $f$ 连续，$F'(x)=\\int_0^x f(t)\\,\\mathrm{d}t + xf(x)$ 就是一个连续函数的和，必然处处连续！"
    },
    {
      id: 113, sec: 2, typeId: 116, page: 97, kind: "solve", diff: 3, tags: ["易错陷阱", "技巧题"],
      prompt: "设函数 $f(x) = \\displaystyle\\lim_{n\\to\\infty}\\frac{\\mathrm{d}}{\\mathrm{d}x}\\left(\\int_{-1}^x \\frac{1+t}{1+t^{4n}}\\,\\mathrm{d}t\\right)$，求 $f(x)$ 的间断点。",
      answer: "间断点为 $x = 1$（跳跃间断点）",
      hint: "先对 $x$ 求导脱掉积分号，得到 $\\lim\\limits_{n\\to\\infty}\\dfrac{1+x}{1+x^{4n}}$！再按 $|x|\\lt 1,\\;|x|=1,\\;|x|\\gt 1$ 讨论！",
      solution: "先求导再取极限：<br>$$f(x) = \\lim_{n\\to\\infty}\\frac{1+x}{1+x^{4n}}.$$因为 $4n$ 为偶数，故 $x^{4n} = |x|^{4n}$：<br>• 当 $|x|\\lt 1$ 时，$x^{4n}\\to 0 \\implies f(x) = 1+x$；<br>• 当 $|x|=1$ 时，$x^{4n}=1 \\implies f(1)=1,\\;f(-1)=0$；<br>• 当 $|x|\\gt 1$ 时，$x^{4n}\\to +\\infty \\implies f(x) = 0$。<br>检验分界点 $x=-1$ 和 $x=1$：<br>• 在 $x=-1$ 处：$\\lim\\limits_{x\\to -1^-} f(x)=0$，$\\lim\\limits_{x\\to -1^+} f(x)=1+(-1)=0 = f(-1)$，<strong>连续！</strong><br>• 在 $x=1$ 处：$\\lim\\limits_{x\\to 1^-} f(x)=2$，$\\lim\\limits_{x\\to 1^+} f(x)=0$，左右极限存在但不相等，故 <strong>$x=1$ 是跳跃间断点（第一类）</strong>。",
      keyPoint: "超级陷阱：分子 $(1+x)$ 在 $x=-1$ 处恰好等于 $0$，把 $x=-1$ 救活成连续点了！一定要逐点算左右极限！"
    },
    {
      id: 114, sec: 2, typeId: 116, page: 97, kind: "solve", diff: 3, tags: ["高频必考", "经典母题"],
      prompt: "已知函数 $f(x)$ 连续，且 $\\displaystyle\\lim_{x\\to 0}\\frac{f(x)}{x} = 1$，$g(x) = \\displaystyle\\int_0^1 f(xt)\\,\\mathrm{d}t$，求 $g'(x)$ 并证明 $g'(x)$ 在 $x=0$ 处连续。",
      answer: "$g'(x)=\\begin{cases}\\dfrac{f(x)}{x}-\\dfrac{1}{x^2}\\displaystyle\\int_0^x f(u)\\,\\mathrm{d}u, & x\\neq 0,\\\\[6pt]\\dfrac{1}{2}, & x=0.\\end{cases}$",
      hint: "$x\\neq 0$ 时先换元 $u=xt$ 再求导；$x=0$ 时<strong>必须用导数定义</strong>求 $g'(0)$！",
      solution: "<strong>① 求 $g'(x)$：</strong><br>• 当 $x=0$ 时，$g(0)=\\int_0^1 f(0)\\,\\mathrm{d}t$。由 $\\lim\\limits_{x\\to 0}\\frac{f(x)}{x}=1$ 及 $f$ 连续知 $f(0)=0$，故 $g(0)=0$。由导数定义：<br>$$g'(0) = \\lim_{x\\to 0}\\frac{g(x)-g(0)}{x} = \\lim_{x\\to 0}\\frac{1}{x}\\int_0^1 f(xt)\\,\\mathrm{d}t \\xlongequal{u=xt} \\lim_{x\\to 0}\\frac{\\int_0^x f(u)\\,\\mathrm{d}u}{x^2} \\xlongequal{\\text{洛必达}} \\lim_{x\\to 0}\\frac{f(x)}{2x} = \\frac{1}{2}.$$<br>• 当 $x\\neq 0$ 时，换元 $u=xt$ 得 $g(x)=\\frac{1}{x}\\int_0^x f(u)\\,\\mathrm{d}u$，求导得：<br>$$g'(x) = \\frac{x f(x) - \\int_0^x f(u)\\,\\mathrm{d}u}{x^2} = \\frac{f(x)}{x} - \\frac{1}{x^2}\\int_0^x f(u)\\,\\mathrm{d}u.$$<br><strong>② 证 $g'(x)$ 在 $x=0$ 处连续：</strong><br>$$\\lim_{x\\to 0} g'(x) = \\lim_{x\\to 0}\\frac{f(x)}{x} - \\lim_{x\\to 0}\\frac{\\int_0^x f(u)\\,\\mathrm{d}u}{x^2} = 1 - \\frac{1}{2} = \\frac{1}{2} = g'(0).$$故 $g'(x)$ 在 $x=0$ 处连续。证毕。",
      keyPoint: "只要换元 $u=xt$ 除以了 $x$，就必须把 $x=0$ 单独拎出来用导数定义算，这是压轴大题满分关键！"
    },
    {
      id: 115, sec: 2, typeId: 116, page: 97, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设 $f(x) = \\begin{cases}\\dfrac{\\sin ax}{\\sqrt{1-\\cos x}}, & x\\lt 0,\\\\[6pt] \\sqrt{2}, & x=0,\\\\[6pt] \\dfrac{1}{x-\\sin x}\\displaystyle\\int_0^x \\frac{t^2}{\\sqrt{b+t^2}}\\,\\mathrm{d}t, & x\\gt 0\\end{cases}$ 在 $x=0$ 处连续，求 $a,b$。",
      answer: "$a = -1,\\quad b = 2$",
      hint: "注意 $x\\to 0^-$ 时 $\\sqrt{1-\\cos x}\\sim \\frac{|x|}{\\sqrt{2}} = -\\frac{x}{\\sqrt{2}}$（负号！）；右侧用洛必达得 $\\frac{2}{\\sqrt{b}}=\\sqrt{2}$。",
      solution: "函数在 $x=0$ 处连续，即 $\\lim\\limits_{x\\to 0^-} f(x) = f(0) = \\lim\\limits_{x\\to 0^+} f(x) = \\sqrt{2}$。<br>• <strong>左极限：</strong>因 $x\\lt 0$，$|x|=-x$，故 $\\sqrt{1-\\cos x} \\sim \\frac{|x|}{\\sqrt{2}} = -\\frac{x}{\\sqrt{2}}$：<br>$$\\lim_{x\\to 0^-}\\frac{\\sin ax}{\\sqrt{1-\\cos x}} = \\lim_{x\\to 0^-}\\frac{ax}{-\\frac{x}{\\sqrt{2}}} = -\\sqrt{2}\\,a = \\sqrt{2} \\implies a = -1.$$<br>• <strong>右极限：</strong>（需 $b\\gt 0$，否则 $b=0$ 时积分为 $\\int_0^x t\\,\\mathrm{d}t = \\frac{x^2}{2}$，除 $x^3/6$ 发散；$b\\lt 0$ 时在 $0$ 附近无定义）用洛必达法则：<br>$$\\lim_{x\\to 0^+}\\frac{\\int_0^x \\frac{t^2}{\\sqrt{b+t^2}}\\,\\mathrm{d}t}{x-\\sin x} = \\lim_{x\\to 0^+}\\frac{\\frac{x^2}{\\sqrt{b+x^2}}}{1-\\cos x} = \\lim_{x\\to 0^+}\\frac{x^2}{\\frac{1}{2}x^2\\sqrt{b}} = \\frac{2}{\\sqrt{b}} = \\sqrt{2} \\implies b = 2.$$",
      keyPoint: "看到 $\\sqrt{1-\\cos x}$ 在 $x\\to 0^-$ 时，务必记住它等于 $\\frac{|x|}{\\sqrt{2}} = -\\frac{x}{\\sqrt{2}}$，否则 $a$ 会符号算反！"
    },
    {
      id: 116, sec: 2, typeId: 116, page: 98, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设 $f(x) = \\begin{cases}\\dfrac{2}{x^2}(1-\\cos x), & x\\lt 0,\\\\[6pt] 1, & x=0,\\\\[6pt] \\dfrac{1}{x}\\displaystyle\\int_0^x \\cos t^2\\,\\mathrm{d}t, & x\\gt 0,\\end{cases}$ 讨论 $f(x)$ 在 $x=0$ 处的连续性与可导性。",
      answer: "$f(x)$ 在 $x=0$ 处连续且可导，$f'(0)=0$",
      hint: "先查左右极限等于 $f(0)=1$；再用导数定义分别算左导数 $f'_-(0)$ 和右导数 $f'_+(0)$！",
      solution: "<strong>① 连续性：</strong><br>• $\\lim\\limits_{x\\to 0^-} f(x) = \\lim\\limits_{x\\to 0^-}\\frac{2\\cdot\\frac{1}{2}x^2}{x^2} = 1 = f(0)$；<br>• $\\lim\\limits_{x\\to 0^+} f(x) = \\lim\\limits_{x\\to 0^+}\\frac{\\int_0^x \\cos t^2\\,\\mathrm{d}t}{x} \\xlongequal{\\text{洛必达}} \\lim\\limits_{x\\to 0^+}\\cos x^2 = 1 = f(0)$。<br>故 $f(x)$ 在 $x=0$ 处<strong>连续</strong>。<br><strong>② 可导性（用导数定义）：</strong><br>• 左导数：<br>$$f'_-(0) = \\lim_{x\\to 0^-}\\frac{2(1-\\cos x)-x^2}{x^3} \\xlongequal{\\text{洛必达}} \\lim_{x\\to 0^-}\\frac{2\\sin x - 2x}{3x^2} = \\lim_{x\\to 0^-}\\frac{2\\cos x - 2}{6x} = 0.$$<br>• 右导数：<br>$$f'_+(0) = \\lim_{x\\to 0^+}\\frac{\\int_0^x \\cos t^2\\,\\mathrm{d}t - x}{x^2} \\xlongequal{\\text{洛必达}} \\lim_{x\\to 0^+}\\frac{\\cos x^2 - 1}{2x} = \\lim_{x\\to 0^+}\\frac{-\\frac{1}{2}x^4}{2x} = 0.$$<br>因 $f'_-(0)=f'_+(0)=0$，故 $f(x)$ 在 $x=0$ 处<strong>可导</strong>，且 $f'(0)=0$。",
      keyPoint: "分段点可导性讨论黄金铁律：先验连续，再用导数定义分别求左、右导数！"
    },
    {
      id: 117, sec: 2, typeId: 117, page: 98, kind: "proof", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "设 $f(x)$ 在 $[a,b]$ 上连续，且单调增加，证明：$\\displaystyle \\int_a^b t f(t)\\,\\mathrm{d}t \\ge \\frac{a+b}{2}\\int_a^b f(t)\\,\\mathrm{d}t$。",
      answer: "把右边移到左边构造变上限积分 $F(x) = \\int_a^x t f(t)\\,\\mathrm{d}t - \\frac{a+x}{2}\\int_a^x f(t)\\,\\mathrm{d}t$，求导证明 $F'(x)\\ge 0$",
      hint: "把常数上限 $b$ 换成变量 $x$，构造 $F(x)$！求导两次（或直接放缩 $F'(x)$）！",
      solution: "<strong>证明：</strong>构造辅助函数<br>$$F(x) = \\int_a^x t f(t)\\,\\mathrm{d}t - \\frac{a+x}{2}\\int_a^x f(t)\\,\\mathrm{d}t,\\quad x\\in[a,b].$$显然 $F(a)=0$。求导得：<br>$$F'(x) = xf(x) - \\frac{1}{2}\\int_a^x f(t)\\,\\mathrm{d}t - \\frac{a+x}{2}f(x) = \\frac{1}{2}\\left[(x-a)f(x) - \\int_a^x f(t)\\,\\mathrm{d}t\\right] = \\frac{1}{2}\\int_a^x [f(x)-f(t)]\\,\\mathrm{d}t.$$因为 $f(x)$ 单调增加，当 $t\\in[a,x]$ 时有 $f(x)-f(t)\\ge 0$，故 $F'(x)\\ge 0$。<br>因此 $F(x)$ 在 $[a,b]$ 上单调增加，从而 $F(b)\\ge F(a)=0$，即<br>$$\\int_a^b t f(t)\\,\\mathrm{d}t \\ge \\frac{a+b}{2}\\int_a^b f(t)\\,\\mathrm{d}t.$$证毕。",
      keyPoint: "变上限积分证不等式万能模板：把右边终点 $b$ 改为 $x$ → 移项作差设 $F(x)$ → 验证 $F(a)=0$ 且 $F'(x)\\ge 0$！"
    },
    {
      id: 118, sec: 2, typeId: 118, page: 98, kind: "solve", diff: 3, tags: ["高频必考"],
      prompt: "设 $F(x) = \\begin{cases}\\dfrac{\\displaystyle\\int_0^x tf(t)\\,\\mathrm{d}t}{x^2}, & x\\neq 0,\\\\[6pt] 0, & x=0,\\end{cases}$ 其中 $f(x)$ 有连续的导数，且 $f(0)=0$。<br>(1) 判断 $F(x)$ 的连续性；<br>(2) 求 $F'(x)$，并判断 $F'(x)$ 在 $x=0$ 处的连续性。",
      answer: "(1) $F(x)$ 在 $(-\\infty,+\\infty)$ 上处处连续；(2) $F'(0)=\\dfrac{f'(0)}{3}$ 且 $F'(x)$ 在 $x=0$ 处连续",
      hint: "算 $F'(0)$ 和 $\\lim\\limits_{x\\to 0} F'(x)$ 时，连续用洛必达直到出现 $f'(0)$！",
      solution: "<strong>(1) 连续性：</strong>当 $x\\neq 0$ 时，$F(x)$ 由初等函数与可导的变上限积分复合而成，显然连续。在 $x=0$ 处：<br>$$\\lim_{x\\to 0} F(x) = \\lim_{x\\to 0}\\frac{\\int_0^x tf(t)\\,\\mathrm{d}t}{x^2} \\xlongequal{\\text{洛必达}} \\lim_{x\\to 0}\\frac{xf(x)}{2x} = \\frac{f(0)}{2} = 0 = F(0).$$故 $F(x)$ 在 $(-\\infty,+\\infty)$ 上<strong>处处连续</strong>。<br><strong>(2) 求 $F'(x)$ 及在 $x=0$ 处连续性：</strong><br>• 当 $x\\neq 0$ 时，$F'(x) = \\dfrac{x^2\\cdot xf(x) - 2x\\int_0^x tf(t)\\,\\mathrm{d}t}{x^4} = \\dfrac{x^2 f(x) - 2\\int_0^x tf(t)\\,\\mathrm{d}t}{x^3}$。<br>• 当 $x=0$ 时，由导数定义：<br>$$F'(0) = \\lim_{x\\to 0}\\frac{F(x)-0}{x} = \\lim_{x\\to 0}\\frac{\\int_0^x tf(t)\\,\\mathrm{d}t}{x^3} \\xlongequal{\\text{洛必达}} \\lim_{x\\to 0}\\frac{xf(x)}{3x^2} = \\lim_{x\\to 0}\\frac{f(x)-f(0)}{3x} = \\frac{f'(0)}{3}.$$<br>• 检验 $\\lim\\limits_{x\\to 0} F'(x)$：<br>$$\\lim_{x\\to 0}\\frac{x^2 f(x)-2\\int_0^x tf(t)\\,\\mathrm{d}t}{x^3} \\xlongequal{\\text{洛必达}} \\lim_{x\\to 0}\\frac{2xf(x)+x^2 f'(x)-2xf(x)}{3x^2} = \\lim_{x\\to 0}\\frac{f'(x)}{3} = \\frac{f'(0)}{3} = F'(0).$$因 $f'(x)$ 连续，故 $F'(x)$ 在 $x=0$ 处<strong>连续</strong>。",
      keyPoint: "用一次洛必达时，$2xf(x)$ 与 $-2xf(x)$ 神奇抵消，直接得到 $\\frac{f'(0)}{3}$！"
    },
    {
      id: 119, sec: 2, typeId: 118, page: 98, kind: "proof", diff: 2, tags: ["高频必考"],
      prompt: "(1) 函数 $f(x)$ 在 $[a,b]$ 连续，$F(x) = \\displaystyle\\int_a^x f(t)\\,\\mathrm{d}t$（教材印作下限 $0$，按 $[a,b]$ 证法相同），证明：$F(x)$ 在 $[a,b]$ 可导，且 $F'(x)=f(x)$；<br>(2) $f(x)$ 是周期为 $2$ 的连续函数，证明对任意实数 $t$ 都有 $\\displaystyle\\int_t^{t+2} f(x)\\,\\mathrm{d}x = \\int_0^2 f(x)\\,\\mathrm{d}x$。",
      answer: "(1) 用导数定义 + 积分中值定理；(2) 对 $g(t)=\\int_t^{t+2} f(x)\\,\\mathrm{d}x$ 求导得 $g'(t)=f(t+2)-f(t)=0$",
      hint: "(2) 的最快证法：把左边的 $t$ 当变量求导！证明它是常数后代 $t=0$！",
      solution: "<strong>证明：</strong><br><strong>(1)</strong> 任取 $x\\in[a,b]$ 及增量 $\\Delta x$（使 $x+\\Delta x\\in[a,b]$，端点处取单侧增量），则：<br>$$\\Delta F = F(x+\\Delta x)-F(x) = \\int_x^{x+\\Delta x} f(t)\\,\\mathrm{d}t.$$由积分中值定理，存在 $\\xi$ 介于 $x$ 与 $x+\\Delta x$ 之间，使得 $\\Delta F = f(\\xi)\\Delta x$。于是 $\\dfrac{\\Delta F}{\\Delta x} = f(\\xi)$。<br>当 $\\Delta x\\to 0$ 时，$\\xi\\to x$。因 $f$ 连续，故 $F'(x) = \\lim\\limits_{\\Delta x\\to 0} f(\\xi) = f(x)$。<br><strong>(2)</strong> 令 $g(t) = \\int_t^{t+2} f(x)\\,\\mathrm{d}x$。由变限积分求导公式与周期性 $f(t+2)=f(t)$：<br>$$g'(t) = f(t+2) - f(t) \\equiv 0.$$故 $g(t)$ 为常数，从而 $g(t) = g(0) = \\int_0^2 f(x)\\,\\mathrm{d}x$。证毕。",
      keyPoint: "要证明含参数的积分是“定值”，最优雅的方法永远是：<strong>求导证明等于 0</strong>！"
    },
    {
      id: 120, sec: 2, typeId: 118, page: 99, kind: "solve", diff: 3, tags: ["经典母题", "技巧题"],
      prompt: "对于一切实数 $t$，函数 $f(t)$ 是连续的正函数且可导，同时有 $f(-t)=f(t)$。函数 $g(x) = \\displaystyle\\int_{-a}^a |x-t| f(t)\\,\\mathrm{d}t,\\; a\\gt 0,\\; x\\in[-a,a]$。<br>(1) 证明 $g'(x)$ 是单调增加的；<br>(2) 求出使 $g(x)$ 取最小值的 $x$ 值；<br>(3) 将 $g(x)$ 的最小值当作 $a$ 的函数，使其等于 $f(a)-a^2-1$，并求 $f(x)$。",
      answer: "(1) $g''(x)=2f(x)\\gt 0$；(2) $x=0$；(3) $f(x) = 2e^{x^2} - 1$",
      hint: "在 $t=x$ 处拆掉绝对值！求导两次会惊奇地发现 $g''(x)=2f(x)\\gt 0$！",
      solution: "<strong>(1)</strong> 在 $t=x$ 处拆绝对值：<br>$$g(x) = \\int_{-a}^x (x-t)f(t)\\,\\mathrm{d}t + \\int_x^a (t-x)f(t)\\,\\mathrm{d}t.$$对 $x$ 求导（$x\\in(-a,a)$）：<br>$$g'(x) = \\int_{-a}^x f(t)\\,\\mathrm{d}t - \\int_x^a f(t)\\,\\mathrm{d}t.$$再求导得 $g''(x) = f(x) + f(x) = 2f(x) \\gt 0$（因 $f$ 是正函数），故 $g'(x)$ 在 $[-a,a]$ 上<strong>严格单调增加</strong>。<br><strong>(2)</strong> 因 $f(t)$ 是偶函数，代入 $x=0$ 得：<br>$$g'(0) = \\int_{-a}^0 f(t)\\,\\mathrm{d}t - \\int_0^a f(t)\\,\\mathrm{d}t = 0.$$结合 $g'(x)$ 单调增加知：$g(x)$ 在 $[-a,0]$ 递减、在 $[0,a]$ 递增，故在 <strong>$x=0$</strong> 处取得最小值。<br><strong>(3)</strong> 最小值 $g(0) = \\int_{-a}^a |t|f(t)\\,\\mathrm{d}t = 2\\int_0^a tf(t)\\,\\mathrm{d}t = f(a)-a^2-1$。<br>先代 $a=0$ 得 $0 = f(0)-1 \\implies f(0)=1$。两边对 $a$ 求导得 $2af(a) = f'(a) - 2a$，即 $f'(a) - 2af(a) = 2a$。<br>两边同乘积分因子 $e^{-a^2}$ 得：<br>$$\\left[e^{-a^2}f(a)\\right]' = 2ae^{-a^2} = \\left(-e^{-a^2}\\right)'.$$积分得 $e^{-a^2}f(a) = -e^{-a^2} + C$。由 $f(0)=1$ 得 $C=2$，故<br>$$f(x) = 2e^{x^2} - 1.$$验算：$2\\int_0^a t(2e^{t^2}-1)\\,\\mathrm{d}t = 2e^{a^2}-2-a^2 = f(a)-a^2-1$，完全吻合！",
      keyPoint: "变限积分综合压轴题经典三步：① 拆绝对值求导两遍得 $g''=2f\\gt 0$；② 偶函数定驻点 $x=0$；③ 求导变一阶线性微分方程，别忘初值 $f(0)=1$（且移项一定核对正负号！）。"
    },
    {
      id: 121, sec: 2, typeId: 119, page: 100, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "（多项选择题）设 $f(x)$ 在 $[-a,a]$ 上连续，则下列式子一定正确的是（　）。<br>A. $\\displaystyle\\int_{-a}^a f(x)\\,\\mathrm{d}x = 0$<br>B. $\\displaystyle\\int_{-a}^a f(x)\\,\\mathrm{d}x = 2\\int_0^a f(x)\\,\\mathrm{d}x$<br>C. $\\displaystyle\\int_a^b f(x)\\,\\mathrm{d}x = \\int_a^b f(a+b-x)\\,\\mathrm{d}x$<br>D. $\\displaystyle\\int_{-a}^a f(x)\\,\\mathrm{d}x = \\int_0^a [f(x)+f(-x)]\\,\\mathrm{d}x$",
      answer: "CD",
      hint: "A 要求 $f$ 奇，B 要求 $f$ 偶；C 和 D 对<strong>任意</strong>连续函数都成立！",
      solution: "逐项核验：<br>• A：仅当 $f$ 为奇函数时成立，一般不成立；<br>• B：仅当 $f$ 为偶函数时成立，一般不成立；<br>• C：令 $t=a+b-x$，则 $\\int_a^b f(a+b-x)\\,\\mathrm{d}x = \\int_b^a f(t)(-\\mathrm{d}t) = \\int_a^b f(t)\\,\\mathrm{d}t$，<strong>恒成立</strong>（区间再现公式）；<br>• D：将 $\\int_{-a}^a = \\int_{-a}^0 + \\int_0^a$，对第一项令 $t=-x$ 即得 $\\int_0^a [f(x)+f(-x)]\\,\\mathrm{d}x$，<strong>恒成立</strong>。<br>故正确选项为 <strong>CD</strong>。",
      keyPoint: "区间再现公式 $\\int_a^b f(x)\\,\\mathrm{d}x = \\int_a^b f(a+b-x)\\,\\mathrm{d}x$ 是定积分换元证明第一神器！"
    },
    {
      id: 122, sec: 2, typeId: 119, page: 100, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "$\\displaystyle \\int_0^2 \\frac{2x-4}{x^2+2x+4}\\,\\mathrm{d}x = \\underline{\\qquad}$.",
      answer: "$\\ln 3 - \\dfrac{\\sqrt{3}\\pi}{3}$",
      hint: "把分子拆成分母的导数 $(2x+2)$ 减去常数 $6$！第一项出 $\\ln$，第二项配方出 $\\arctan$。",
      solution: "分子配凑分母导数 $(x^2+2x+4)' = 2x+2$：<br>$$\\int_0^2 \\frac{(2x+2)-6}{x^2+2x+4}\\,\\mathrm{d}x = \\int_0^2 \\frac{\\mathrm{d}(x^2+2x+4)}{x^2+2x+4} - 6\\int_0^2 \\frac{\\mathrm{d}(x+1)}{(x+1)^2+3}.$$分别积分：<br>$$= \\left.\\ln(x^2+2x+4)\\right|_0^2 - \\frac{6}{\\sqrt{3}}\\left.\\arctan\\frac{x+1}{\\sqrt{3}}\\right|_0^2 = \\ln\\frac{12}{4} - 2\\sqrt{3}\\left(\\frac{\\pi}{3}-\\frac{\\pi}{6}\\right) = \\ln 3 - \\frac{\\sqrt{3}\\pi}{3}.$$",
      keyPoint: "一次除以二次（不可分解）黄金套路：分子强行凑成「分母导数 + 常数」。"
    },
    {
      id: 123, sec: 2, typeId: 119, page: 100, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "$\\displaystyle \\int_0^1 \\frac{2x+3}{x^2-x+1}\\,\\mathrm{d}x = \\underline{\\qquad}$.",
      answer: "$\\dfrac{8\\sqrt{3}\\pi}{9}$",
      hint: "分子拆成 $(2x-1)+4$！注意分母在 $x=0$ 与 $x=1$ 处值相等（都是 $1$），所以 $\\ln$ 项直接为 $0$！",
      solution: "分子配凑分母导数 $2x-1$：<br>$$\\int_0^1 \\frac{(2x-1)+4}{x^2-x+1}\\,\\mathrm{d}x = \\left.\\ln(x^2-x+1)\\right|_0^1 + 4\\int_0^1 \\frac{\\mathrm{d}\\left(x-\\frac{1}{2}\\right)}{\\left(x-\\frac{1}{2}\\right)^2+\\frac{3}{4}}.$$第一项 $= \\ln 1 - \\ln 1 = 0$；第二项：<br>$$4\\cdot\\frac{2}{\\sqrt{3}}\\left.\\arctan\\frac{2x-1}{\\sqrt{3}}\\right|_0^1 = \\frac{8}{\\sqrt{3}}\\left(\\frac{\\pi}{6}-\\left(-\\frac{\\pi}{6}\\right)\\right) = \\frac{8\\sqrt{3}\\pi}{9}.$$",
      keyPoint: "配方后算 $\\arctan$ 系数别慌，牢记 $\\int\\frac{\\mathrm{d}u}{u^2+a^2}=\\frac{1}{a}\\arctan\\frac{u}{a}$，这里 $a=\\frac{\\sqrt{3}}{2}$。"
    },
    {
      id: 124, sec: 2, typeId: 119, page: 100, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "求定积分 $\\displaystyle \\int_0^{\\frac{\\pi}{4}} \\frac{1}{\\cos^2 x + 3}\\,\\mathrm{d}x$。",
      answer: "$\\dfrac{\\sqrt{3}}{6}\\arctan\\dfrac{\\sqrt{3}}{2}$",
      hint: "分子分母同除以 $\\cos^2 x$！把 $3\\sec^2 x$ 换成 $3(1+\\tan^2 x)$，凑 $\\mathrm{d}(\\tan x)$！",
      solution: "分子分母同除 $\\cos^2 x$，利用 $\\sec^2 x = 1+\\tan^2 x$：<br>$$\\int_0^{\\frac{\\pi}{4}} \\frac{\\sec^2 x}{1 + 3(1+\\tan^2 x)}\\,\\mathrm{d}x = \\int_0^{\\frac{\\pi}{4}} \\frac{\\mathrm{d}(\\tan x)}{4 + 3\\tan^2 x}.$$令 $u=\\tan x$（$u\\in[0,1]$）：<br>$$= \\int_0^1 \\frac{\\mathrm{d}u}{4+3u^2} = \\frac{1}{3}\\int_0^1 \\frac{\\mathrm{d}u}{u^2 + \\left(\\frac{2}{\\sqrt{3}}\\right)^2} = \\frac{1}{3}\\cdot\\frac{\\sqrt{3}}{2}\\left.\\arctan\\frac{\\sqrt{3}u}{2}\\right|_0^1 = \\frac{\\sqrt{3}}{6}\\arctan\\frac{\\sqrt{3}}{2}.$$",
      keyPoint: "分母是 $a\\sin^2 x + b\\cos^2 x + c$ 型，闭眼分子分母同除 $\\cos^2 x$，换元 $u=\\tan x$！"
    },
    {
      id: 125, sec: 2, typeId: 119, page: 100, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设 $f(x) = \\begin{cases}\\dfrac{x^3}{\\sqrt{1+x^2}}, & x\\lt 1,\\\\[8pt] \\dfrac{\\sqrt{2x-1}}{\\sqrt{2x-1}+1}, & x\\ge 1,\\end{cases}$ 求定积分 $\\displaystyle\\int_{-1}^5 f(x)\\,\\mathrm{d}x$。",
      answer: "$2 + \\ln 2$",
      hint: "在 $x=1$ 分段！第一段 $[-1,1]$ 是奇函数直接为 $0$！第二段令 $t=\\sqrt{2x-1}$！",
      solution: "在分段点 $x=1$ 拆开：<br>$$\\int_{-1}^5 f(x)\\,\\mathrm{d}x = \\int_{-1}^1 \\frac{x^3}{\\sqrt{1+x^2}}\\,\\mathrm{d}x + \\int_1^5 \\frac{\\sqrt{2x-1}}{\\sqrt{2x-1}+1}\\,\\mathrm{d}x.$$• 第一段：被积函数是奇函数且区间关于原点对称，故值为 $0$。<br>• 第二段：令 $t=\\sqrt{2x-1}$，则 $x=\\frac{t^2+1}{2},\\;\\mathrm{d}x=t\\,\\mathrm{d}t$，且 $x=1\\Rightarrow t=1$，$x=5\\Rightarrow t=3$：<br>$$\\int_1^3 \\frac{t^2}{t+1}\\,\\mathrm{d}t = \\int_1^3 \\left(t - 1 + \\frac{1}{t+1}\\right)\\mathrm{d}t = \\left.\\left(\\frac{t^2}{2} - t + \\ln(t+1)\\right)\\right|_1^3 = \\left(\\frac{9}{2}-3+\\ln 4\\right) - \\left(\\frac{1}{2}-1+\\ln 2\\right) = 2 + \\ln 2.$$",
      keyPoint: "分段函数定积分先看第一段有没有对称奇函数白送分；第二段无理根式直接整体代换 $t=\\sqrt{2x-1}$。"
    },
    {
      id: 126, sec: 2, typeId: 119, page: 100, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "求定积分 $\\displaystyle \\int_0^{\\frac{\\sqrt{2}}{2}} \\frac{\\arcsin x}{\\sqrt{(1-x^2)^3}}\\,\\mathrm{d}x$。",
      answer: "$\\dfrac{\\pi}{4} - \\dfrac{1}{2}\\ln 2$",
      hint: "令 $t=\\arcsin x$（则 $x=\\sin t,\\;\\mathrm{d}x=\\cos t\\,\\mathrm{d}t$），立刻变成超级友好的 $\\int_0^{\\pi/4} t\\sec^2 t\\,\\mathrm{d}t$！",
      solution: "令 $t=\\arcsin x$，则 $x=\\sin t,\\;\\mathrm{d}x=\\cos t\\,\\mathrm{d}t,\\;\\sqrt{1-x^2}=\\cos t$。当 $x=0$ 时 $t=0$；当 $x=\\frac{\\sqrt{2}}{2}$ 时 $t=\\frac{\\pi}{4}$。<br>$$\\text{原式} = \\int_0^{\\frac{\\pi}{4}} \\frac{t\\cos t}{\\cos^3 t}\\,\\mathrm{d}t = \\int_0^{\\frac{\\pi}{4}} t\\sec^2 t\\,\\mathrm{d}t = \\int_0^{\\frac{\\pi}{4}} t\\,\\mathrm{d}(\\tan t).$$用分部积分法：<br>$$= \\left.t\\tan t\\right|_0^{\\frac{\\pi}{4}} - \\int_0^{\\frac{\\pi}{4}} \\tan t\\,\\mathrm{d}t = \\frac{\\pi}{4} + \\left.\\ln|\\cos t|\\right|_0^{\\frac{\\pi}{4}} = \\frac{\\pi}{4} - \\frac{1}{2}\\ln 2.$$",
      keyPoint: "看到 $\\arcsin x$ 配 $(1-x^2)^{3/2}$，无脑令 $t=\\arcsin x$，瞬间降维打击！"
    }
  ]
};
