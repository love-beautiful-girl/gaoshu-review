// 高等数学习题精选精解（专科版）第二版 · 第一章 函数 极限 连续
// 完整 4 节核心内容 + 27 个题型 + 104 道习题精解（全部经 SymPy 核验）

window.CHAPTER_SECTIONS = [
  { id: 1, name: "第一节 函数", short: "一·函数", pages: "P1–P4", range: [1, 16] },
  { id: 2, name: "第二节 极限", short: "二·极限", pages: "P5–P14", range: [17, 63] },
  { id: 3, name: "第三节 无穷小和无穷大", short: "三·无穷小", pages: "P15–P17", range: [64, 80] },
  { id: 4, name: "第四节 连续与间断", short: "四·连续间断", pages: "P18–P23", range: [81, 104] }
];

window.PROBLEM_TYPES = [
  { id: 1, sec: 1, name: "求一元函数的定义域" },
  { id: 2, sec: 1, name: "求初等函数的表达式" },
  { id: 3, sec: 1, name: "求分段函数的表达式" },
  { id: 4, sec: 1, name: "判断函数的奇偶性" },
  { id: 5, sec: 2, name: "有关数列极限存在性的判定" },
  { id: 6, sec: 2, name: "讨论函数极限的存在性" },
  { id: 7, sec: 2, name: "利用极限的性质讨论函数的有界性" },
  { id: 8, sec: 2, name: "利用分子或分母有理化求极限" },
  { id: 9, sec: 2, name: "先求和，再求极限" },
  { id: 10, sec: 2, name: "利用第一重要极限求极限" },
  { id: 11, sec: 2, name: "利用第二重要极限求极限" },
  { id: 12, sec: 2, name: "利用等价无穷小代换求极限" },
  { id: 13, sec: 2, name: "等价无穷小代换综合应用" },
  { id: 14, sec: 2, name: "利用洛必达法则求“∞−∞”型极限" },
  { id: 15, sec: 2, name: "利用洛必达法则求“1^∞”型极限" },
  { id: 16, sec: 2, name: "利用洛必达法则求“0·∞”型极限" },
  { id: 28, sec: 2, name: "利用导数定义求极限" },
  { id: 17, sec: 3, name: "无穷小与无穷大的定义" },
  { id: 18, sec: 3, name: "利用极限与无穷小的关系求极限" },
  { id: 19, sec: 3, name: "无穷小的比较" },
  { id: 20, sec: 4, name: "有关连续的定义" },
  { id: 21, sec: 4, name: "有关分段函数的连续性" },
  { id: 22, sec: 4, name: "利用洛必达法则讨论函数的连续性" },
  { id: 23, sec: 4, name: "求函数的间断点并判断类型" },
  { id: 24, sec: 4, name: "求函数的表达式并确定其连续性" },
  { id: 25, sec: 4, name: "证明根的存在性" },
  { id: 26, sec: 4, name: "利用零点定理证明" },
  { id: 27, sec: 4, name: "利用介值定理证明" }
];

window.CORE_NOTES = [
  {
    sec: 1,
    title: "第一节 函数 · 基本初等函数与定义域",
    subtitle: "教材 P1–P2",
    html: `
      <table class="formula-table">
        <thead>
          <tr><th>名称</th><th>表达式</th><th>定义域</th></tr>
        </thead>
        <tbody>
          <tr><td>常数函数</td><td>$y=C$</td><td>$(-\\infty,+\\infty)$</td></tr>
          <tr><td>幂函数</td><td>$y=x^\\alpha\\,(\\alpha\\in\\mathbf{R})$</td><td>视 $\\alpha$ 情况而定</td></tr>
          <tr><td>指数函数</td><td>$y=a^x\\,(a>0\\text{且}a\\neq 1)$</td><td>$(-\\infty,+\\infty)$</td></tr>
          <tr><td>对数函数</td><td>$y=\\log_a x\\,(a>0\\text{且}a\\neq 1)$</td><td><span class="cloze">$(0,+\\infty)$</span></td></tr>
          <tr><td>正弦 / 余弦</td><td>$y=\\sin x,\\; y=\\cos x$</td><td>$(-\\infty,+\\infty)$</td></tr>
          <tr><td>正切 / 正割</td><td>$y=\\tan x,\\; y=\\sec x$</td><td><span class="cloze">$x\\neq k\\pi+\\frac{\\pi}{2},\\,k\\in\\mathbf{Z}$</span></td></tr>
          <tr><td>余切 / 余割</td><td>$y=\\cot x,\\; y=\\csc x$</td><td><span class="cloze">$x\\neq k\\pi,\\,k\\in\\mathbf{Z}$</span></td></tr>
          <tr><td>反正弦 / 反余弦</td><td>$y=\\arcsin x,\\; y=\\arccos x$</td><td><span class="cloze">$[-1,1]$</span></td></tr>
          <tr><td>反正切 / 反余切</td><td>$y=\\arctan x,\\; y=\\operatorname{arccot} x$</td><td>$(-\\infty,+\\infty)$</td></tr>
        </tbody>
      </table>
      <div class="note-callout">
        <strong>求定义域五条铁律：</strong>分母 $\\neq 0$；偶次根号内 $\\ge 0$；对数真数 $> 0$（且若在分母则真数 $\\neq 1$）；$\\arcsin/\\arccos$ 内 $\\in [-1,1]$；多个式子取<strong>交集</strong>。
      </div>
    `
  },
  {
    sec: 1,
    title: "第一节 函数 · 四大性质（单调 / 奇偶 / 周期 / 有界）",
    subtitle: "教材 P2",
    html: `
      <div class="formula-grid">
        <div class="formula-item">
          <h4>常见奇函数 $f(-x)=-f(x)$</h4>
          <p><span class="cloze">$\\sin x,\\; \\tan x,\\; \\arcsin x,\\; \\arctan x$</span></p>
          <p><span class="cloze">$x^{2n+1},\\; a^x-a^{-x}$</span></p>
          <p><span class="cloze">$\\log_a(\\sqrt{1+x^2}\\pm x),\\; \\frac{1}{1\\pm a^x}-\\frac{1}{2}$</span></p>
        </div>
        <div class="formula-item">
          <h4>常见偶函数 $f(-x)=f(x)$</h4>
          <p><span class="cloze">$\\cos x,\\; |x|,\\; x^{2n},\\; a^x+a^{-x}$</span></p>
          <p><strong>运算口诀：</strong>奇×奇=偶，偶×偶=偶，奇×偶=奇。</p>
          <p><strong>复合口诀：</strong>内偶则偶，内奇同外（$f$ 奇 $g$ 奇 $\\Rightarrow f[g]$ 奇）。</p>
        </div>
      </div>
      <table class="formula-table">
        <thead><tr><th>函数表达式</th><th>最小正周期公式</th><th>有界性</th></tr></thead>
        <tbody>
          <tr><td>$y=A\\sin(\\omega x+b)$</td><td><span class="cloze">$T=\\frac{2\\pi}{|\\omega|}$</span></td><td>有界且 $-|A|\\le y\\le |A|$</td></tr>
          <tr><td>$y=A\\cos(\\omega x+b)$</td><td><span class="cloze">$T=\\frac{2\\pi}{|\\omega|}$</span></td><td>有界且 $-|A|\\le y\\le |A|$</td></tr>
          <tr><td>$y=A\\tan(\\omega x+b)$</td><td><span class="cloze">$T=\\frac{\\pi}{|\\omega|}$</span></td><td>无界</td></tr>
        </tbody>
      </table>
    `
  },
  {
    sec: 2,
    title: "第二节 极限 · 极限存在充要条件与性质",
    subtitle: "教材 P5–P7",
    html: `
      <div class="formula-grid">
        <div class="formula-item">
          <h4>数列极限性质</h4>
          <p><strong>唯一性：</strong>收敛数列的极限唯一。</p>
          <p><strong>有界性：</strong>收敛 $\\Rightarrow$ 必有界（反之不成立）。</p>
          <p><strong>保号性：</strong>$a_n>0\\,(n>N)\\Rightarrow a\\ge 0$；$a>0\\Rightarrow a_n>0\\,(n>N)$。</p>
          <p><strong>子列定理：</strong>$\\lim x_n=a\\iff$ <strong>所有</strong>余子列（如 $x_{2n},x_{2n+1}$ 或 $x_{3n},x_{3n+1},x_{3n+2}$）都收敛于 $a$。</p>
        </div>
        <div class="formula-item">
          <h4>函数极限充要条件</h4>
          <p><span class="cloze">$\\lim\\limits_{x\\to x_0}f(x)=A\\iff f(x_0^-)=f(x_0^+)=A$</span></p>
          <p><span class="cloze">$\\lim\\limits_{x\\to\\infty}f(x)=A\\iff \\lim\\limits_{x\\to +\\infty}f(x)=\\lim\\limits_{x\\to -\\infty}f(x)=A$</span></p>
          <p><strong>局部有界 & 保号性：</strong>若 $\\lim_{x\\to x_0}f(x)$ 存在，则 $f$ 在 $x_0$ 某去心邻域内有界。</p>
        </div>
      </div>
      <div class="note-callout">
        <strong>考场高频拆分点：</strong>遇分段函数分界点、$|x|$、$e^{1/x}$、$a^{1/x}$、$\\arctan(1/x)$ 时，<strong>必须分别求左、右极限！</strong>
      </div>
    `
  },
  {
    sec: 2,
    title: "第二节 极限 · 两个重要极限 & 等价无穷小表",
    subtitle: "教材 P10–P11",
    html: `
      <div class="formula-grid">
        <div class="formula-item">
          <h4>两个重要极限</h4>
          <p>(1) <span class="cloze">$\\lim\\limits_{x\\to 0}\\frac{\\sin x}{x}=1$</span></p>
          <p>(2) <span class="cloze">$\\lim\\limits_{x\\to 0}(1+x)^{\\frac{1}{x}}=e$</span> 或 <span class="cloze">$\\lim\\limits_{x\\to\\infty}\\left(1+\\frac{1}{x}\\right)^x=e$</span></p>
        </div>
        <div class="formula-item">
          <h4>“$1^\\infty$”型万能公式</h4>
          <p>若 $u\\to 0,\\; v\\to\\infty$ 且 $\\lim u\\cdot v=A$，则：</p>
          <p><span class="cloze">$\\lim (1+u)^v = e^{\\lim u\\cdot v} = e^A$</span></p>
        </div>
      </div>
      <table class="formula-table">
        <thead><tr><th>当 $\\alpha(x)\\to 0$ 时（常用一阶等价）</th><th>常用高阶等价 / 泰勒展开</th></tr></thead>
        <tbody>
          <tr>
            <td><span class="cloze">$\\sin\\alpha \\sim \\tan\\alpha \\sim \\arcsin\\alpha \\sim \\arctan\\alpha \\sim \\alpha$</span></td>
            <td><span class="cloze">$1-\\cos\\alpha \\sim \\frac{1}{2}\\alpha^2$</span></td>
          </tr>
          <tr>
            <td><span class="cloze">$e^{\\alpha}-1 \\sim \\ln(1+\\alpha) \\sim \\alpha$</span></td>
            <td><span class="cloze">$\\tan x - x \\sim \\frac{1}{3}x^3,\\; x-\\sin x \\sim \\frac{1}{6}x^3$</span></td>
          </tr>
          <tr>
            <td><span class="cloze">$(1+\\alpha)^k - 1 \\sim k\\alpha\\,(k\\neq 0)$</span></td>
            <td><span class="cloze">$\\tan x - \\sin x \\sim \\frac{1}{2}x^3,\\; x-\\ln(1+x)\\sim \\frac{1}{2}x^2$</span></td>
          </tr>
          <tr>
            <td><span class="cloze">$a^\\alpha - 1 \\sim \\alpha\\ln a\\,(a>0,a\\neq 1)$</span></td>
            <td><span class="cloze">$e^x = 1+x+\\frac{x^2}{2}+\\frac{x^3}{6}+o(x^3)$</span></td>
          </tr>
        </tbody>
      </table>
      <div class="note-callout">
        <strong>洛必达法则避坑：</strong>仅用于 $\\frac{0}{0}$ 或 $\\frac{\\infty}{\\infty}$ 型；遇到“$\\infty-\\infty$”先通分，“$0\\cdot\\infty$”先下放分母，“$1^\\infty$”先取对数 $e^{\\lim v\\ln u}$。<strong>加减法慎用等价无穷小</strong>（仅乘除因子可直接替换）！
      </div>
    `
  },
  {
    sec: 3,
    title: "第三节 无穷小和无穷大 · 定义与阶的比较",
    subtitle: "教材 P15",
    html: `
      <div class="formula-grid">
        <div class="formula-item">
          <h4>核心关系</h4>
          <p>同一变化过程中：</p>
          <p>$\\lim f(x)=0\\,(f\\neq 0)\\iff \\lim \\frac{1}{f(x)}=\\infty$。</p>
          <p><strong>有界变量 × 无穷小 = 无穷小</strong>。</p>
          <p><strong>极限与无穷小关系：</strong>$\\lim f(x)=A\\iff f(x)=A+\\alpha\\,(\\lim\\alpha=0)$。</p>
        </div>
        <div class="formula-item">
          <h4>无穷小的阶（设 $\\alpha,\\beta$ 为无穷小）</h4>
          <p>$\\lim\\frac{\\beta}{\\alpha}=0 \\Rightarrow$ <span class="cloze">$\\beta$ 比 $\\alpha$ 高阶，$\\beta=o(\\alpha)$</span></p>
          <p>$\\lim\\frac{\\beta}{\\alpha}=\\infty \\Rightarrow$ <span class="cloze">$\\beta$ 比 $\\alpha$ 低阶</span></p>
          <p>$\\lim\\frac{\\beta}{\\alpha}=c\\neq 0 \\Rightarrow$ <span class="cloze">同阶无穷小</span>（$c=1$ 时等价 $\\beta\\sim\\alpha$）</p>
          <p>$\\beta$ 与 $\\alpha^k$ 同阶 $\\Rightarrow$ $\\beta$ 是 $\\alpha$ 的 $k$ 阶无穷小。</p>
        </div>
      </div>
      <div class="note-callout">
        <strong>考场秒杀：</strong>无穷小 $x^p$ 与 $x^q$（$x\\to 0$），<strong>指数越大越高阶</strong>！变上限积分技巧：若 $f(t)\\sim c t^m$，则 $\\int_0^x f(t)\\,dt \\sim \\frac{c}{m+1}x^{m+1}$。
      </div>
    `
  },
  {
    sec: 4,
    title: "第四节 连续与间断 · 分类与闭区间定理",
    subtitle: "教材 P18, P20, P22",
    html: `
      <div class="formula-grid">
        <div class="formula-item">
          <h4>连续的充要条件</h4>
          <p><span class="cloze">$\\lim\\limits_{x\\to x_0^-}f(x)=\\lim\\limits_{x\\to x_0^+}f(x)=f(x_0)$</span></p>
          <p>初等函数在其<strong>定义区间</strong>内均连续。</p>
        </div>
        <div class="formula-item">
          <h4>间断点四大分类（必考大题！）</h4>
          <p><strong>第一类（左右极限都存在）：</strong></p>
          <p>① <span class="cloze">可去间断点</span>：左=右 $\\neq f(x_0)$ 或无定义</p>
          <p>② <span class="cloze">跳跃间断点</span>：左 $\\neq$ 右</p>
          <p><strong>第二类（左右至少一个不存在）：</strong></p>
          <p>③ <span class="cloze">无穷间断点</span>：极限趋于 $\\infty$</p>
          <p>④ <span class="cloze">振荡间断点</span>：来回振荡无极限（如 $\\sin\\frac{1}{x}$）</p>
        </div>
      </div>
      <table class="formula-table">
        <thead><tr><th>闭区间 $[a,b]$ 上连续函数的定理</th><th>核心结论</th></tr></thead>
        <tbody>
          <tr><td>最值与有界性定理</td><td>必取得最大值 $M$、最小值 $m$，且在 $[a,b]$ 上有界。</td></tr>
          <tr><td>介值定理</td><td><span class="cloze">能取到 $m$ 与 $M$ 之间的一切值（常用于含平均值证明）</span></td></tr>
          <tr><td>零点定理</td><td><span class="cloze">若 $f(a)\\cdot f(b)\\lt 0$，则 $\\exists\\xi\\in(a,b)$ 使 $f(\\xi)=0$</span></td></tr>
        </tbody>
      </table>
      <div class="note-callout">
        <strong>证明题套路：</strong>要证存在 $\\xi$ 使 $f(\\xi)=g(\\xi)$，先移项构造辅助函数 $F(x)=f(x)-g(x)$，验证闭区间连续与端点异号，再用零点定理；若要证“<strong>恰好</strong>有 $k$ 个实根”，先用零点定理证“至少 $k$ 个”，再用单调性/导数证“至多 $k$ 个”。
      </div>
    `
  }
];

window.QUESTIONS = [
  // ===== 第一节 函数 [1]-[16] =====
  {
    id: 1, sec: 1, typeId: 1, page: 3, kind: "mcq", diff: 1, tags: ["高频必考"],
    prompt: "函数 $y = \\arcsin(1-x) + \\frac{1}{2}\\lg\\frac{1+x}{1-x}$ 的定义域是（　）。",
    options: [
      { key: "A", text: "$(0,1)$" },
      { key: "B", text: "$[0,1)$" },
      { key: "C", text: "$(0,1]$" },
      { key: "D", text: "$[0,1]$" }
    ],
    answer: "B",
    hint: "分别列出 $\\arcsin(1-x)$ 与 $\\lg\\frac{1+x}{1-x}$ 的限制条件，最后取交集。",
    solution: "要使函数有意义，须满足：$$\\begin{cases} -1 \\le 1-x \\le 1, \\\\ \\dfrac{1+x}{1-x} > 0. \\end{cases}$$由 $-1 \\le 1-x \\le 1$ 得 $0 \\le x \\le 2$；由 $\\frac{1+x}{1-x} > 0$ 得 $(1+x)(1-x) > 0$，即 $-1 \\lt  x \\lt  1$。两者取交集得 $[0,1)$，故选 **B**。",
    keyPoint: "分式不等式 $\\frac{A}{B}>0$ 等价于 $A\\cdot B>0$，注意端点 $x=1$ 使分母为零必须剔除。"
  },
  {
    id: 2, sec: 1, typeId: 1, page: 3, kind: "fill", diff: 2, tags: ["易错陷阱", "高频必考"],
    prompt: "函数 $f(x) = \\sqrt{4-x^2} + \\dfrac{1}{\\ln\\cos x}$ 的定义域是 ______。",
    answer: "$(-\\frac{\\pi}{2},0)\\cup(0,\\frac{\\pi}{2})$",
    hint: "不要漏掉分母 $\\ln\\cos x \\neq 0$（即 $\\cos x \\neq 1$）！同时记住 $\\frac{\\pi}{2} \\approx 1.57 \\lt  2$。",
    solution: "须同时满足：$$\\begin{cases} 4-x^2 \\ge 0, \\\\ \\cos x > 0, \\\\ \\ln\\cos x \\neq 0 \\end{cases} \\iff \\begin{cases} -2 \\le x \\le 2, \\\\ 2k\\pi - \\frac{\\pi}{2} \\lt  x \\lt  2k\\pi + \\frac{\\pi}{2}, \\\\ x \\neq 2k\\pi\\;(k\\in\\mathbf{Z}). \\end{cases}$$因为 $\\frac{\\pi}{2} \\approx 1.57 \\lt  2 \\lt  \\frac{3\\pi}{2}$，所以取交集并挖去 $x=0$，得定义域为 $\\left(-\\frac{\\pi}{2},0\\right)\\cup\\left(0,\\frac{\\pi}{2}\\right)$。",
    keyPoint: "容易忘记挖去 $\\ln\\cos x=0\\Rightarrow x=0$ 这一点！"
  },
  {
    id: 3, sec: 1, typeId: 1, page: 3, kind: "mcq", diff: 1, tags: ["易错陷阱"],
    prompt: "函数 $y = \\dfrac{\\sqrt{x+1}+1}{|x|+x-1}$ 的定义域为（　）。",
    options: [
      { key: "A", text: "$[-1,+\\infty)$" },
      { key: "B", text: "$\\left[-1,\\frac{1}{2}\\right)$" },
      { key: "C", text: "$\\left(\\frac{1}{2},+\\infty\\right)$" },
      { key: "D", text: "$\\left[-1,\\frac{1}{2}\\right)\\cup\\left(\\frac{1}{2},+\\infty\\right)$" }
    ],
    answer: "D",
    hint: "根号要求 $x+1\\ge 0$；对分母 $|x|+x-1\\neq 0$ 按 $x\\lt 0$ 和 $x\\ge 0$ 分类讨论。",
    solution: "由 $x+1\\ge 0$ 得 $x\\ge -1$。分母要求 $|x|+x-1\\neq 0$：当 $-1\\le x\\lt 0$ 时，分母为 $-x+x-1=-1\\neq 0$，恒成立；当 $x\\ge 0$ 时，分母为 $2x-1\\neq 0$，即 $x\\neq\\frac{1}{2}$。综上定义域为 $\\left[-1,\\frac{1}{2}\\right)\\cup\\left(\\frac{1}{2},+\\infty\\right)$，故选 **D**。",
    keyPoint: "带绝对值的方程/不等式，分 $x\\ge 0$ 与 $x\\lt 0$ 讨论最稳妥。"
  },
  {
    id: 4, sec: 1, typeId: 1, page: 3, kind: "fill", diff: 1, tags: ["高频必考"],
    prompt: "已知 $f(x)=\\sin x$，$f[\\varphi(x)]=1-x^2$，则 $\\varphi(x)$ 的定义域为 ______。",
    answer: "$[-\\sqrt{2},\\sqrt{2}]$",
    hint: "$\\sin[\\varphi(x)] = 1-x^2$，利用正弦函数的值域 $[-1,1]$ 即可。",
    solution: "由题意 $\\sin[\\varphi(x)] = 1-x^2$。由于 $|\\sin u|\\le 1$，故 $-1\\le 1-x^2\\le 1$，即 $0\\le x^2\\le 2$，解得 $-\\sqrt{2}\\le x\\le \\sqrt{2}$。因此 $\\varphi(x)$ 的定义域为 $[-\\sqrt{2},\\sqrt{2}]$。",
    keyPoint: "已知 $f[\\varphi(x)]$ 表达式时，外层函数 $f$ 的值域反过来约束 $x$ 的范围。"
  },
  {
    id: 5, sec: 1, typeId: 1, page: 3, kind: "fill", diff: 2, tags: [],
    prompt: "已知 $f(x)=e^{x^2}$，$f[\\varphi(x)]=1-x$，且 $\\varphi(x)\\ge 0$，则 $\\varphi(x)=$ ______，定义域为 ______。",
    answer: "$\\sqrt{\\ln(1-x)}$，$(-\\infty,0]$",
    hint: "先解出 $e^{[\\varphi(x)]^2} = 1-x$，取对数后再开方（注意 $\\varphi(x)\\ge 0$）。",
    solution: "由 $f[\\varphi(x)] = e^{[\\varphi(x)]^2} = 1-x$，两端取自然对数得 $[\\varphi(x)]^2 = \\ln(1-x)$。因 $\\varphi(x)\\ge 0$，故 $\\varphi(x) = \\sqrt{\\ln(1-x)}$。要使表达式有意义，须 $1-x>0$ 且 $\\ln(1-x)\\ge 0$，即 $1-x\\ge 1$，解得 $x\\le 0$，定义域为 $(-\\infty,0]$。",
    keyPoint: "注意根号内要求 $\\ln(1-x)\\ge 0$，等价于 $1-x\\ge 1$。"
  },
  {
    id: 6, sec: 1, typeId: 1, page: 3, kind: "fill", diff: 2, tags: ["高频必考"],
    prompt: "已知 $f(\\log_a x)=\\sqrt{x}\\,(a\\neq 1,a>0)$，则 $f(x)=$ ______，定义域为 ______。",
    answer: "$a^{\\frac{x}{2}}$，$(-\\infty,+\\infty)$",
    hint: "令 $t = \\log_a x$ 反解出 $x = a^t$，同时注意 $t$ 的值域就是 $f(t)$ 的定义域！",
    solution: "令 $t = \\log_a x$（其中 $x>0$），则 $x = a^t$，且 $t$ 的取值范围是 $(-\\infty,+\\infty)$。代入得 $f(t) = \\sqrt{a^t} = a^{\\frac{t}{2}}$。换回自变量 $x$，得 $f(x) = a^{\\frac{x}{2}}$，定义域为 $(-\\infty,+\\infty)$。",
    keyPoint: "换元法求 $f(x)$ 时，新元 $t$ 的取值范围就是 $f(x)$ 的定义域。"
  },
  {
    id: 7, sec: 1, typeId: 1, page: 3, kind: "fill", diff: 2, tags: [],
    prompt: "已知 $f(x)=\\tan x$，$f[g(x)]=x^2-2$，且 $|g(x)|\\le\\frac{\\pi}{4}$，则 $g(x)$ 的定义域为 ______。",
    answer: "$[-\\sqrt{3},-1]\\cup[1,\\sqrt{3}]$",
    hint: "利用 $\\tan x$ 在 $[-\\frac{\\pi}{4},\\frac{\\pi}{4}]$ 上单调递增，值域为 $[-1,1]$。",
    solution: "因为 $\\tan[g(x)] = x^2-2$ 且 $-\\frac{\\pi}{4}\\le g(x)\\le\\frac{\\pi}{4}$，由正切函数单调性知 $-1\\le \\tan[g(x)]\\le 1$，即 $-1\\le x^2-2\\le 1 \\Rightarrow 1\\le x^2\\le 3$，解得 $x\\in[-\\sqrt{3},-1]\\cup[1,\\sqrt{3}]$。",
    keyPoint: "切记 $x^2\\ge 1$ 包含负区间 $x\\le -1$，不要只写 $[1,\\sqrt{3}]$。"
  },
  {
    id: 8, sec: 1, typeId: 2, page: 3, kind: "fill", diff: 2, tags: ["易错陷阱"],
    prompt: "若函数 $f(x)=\\dfrac{1+\\sqrt{1+x^2}}{x}$，则 $f\\!\\left(\\dfrac{1}{x}\\right)=$ ______。",
    answer: "$\\begin{cases} x+\\sqrt{x^2+1}, & x>0 \\\\ x-\\sqrt{x^2+1}, & x\\lt 0 \\end{cases}$（或写成 $x+\\dfrac{x}{|x|}\\sqrt{x^2+1}$）",
    hint: "化简 $\\sqrt{\\frac{1}{x^2}} = \\frac{1}{|x|}$，千万别直接写成 $\\frac{1}{x}$！",
    solution: "$$f\\!\\left(\\frac{1}{x}\\right) = \\frac{1+\\sqrt{1+\\frac{1}{x^2}}}{\\frac{1}{x}} = x\\left(1+\\frac{\\sqrt{x^2+1}}{|x|}\\right) = x + \\frac{x}{|x|}\\sqrt{x^2+1} = \\begin{cases} x+\\sqrt{x^2+1}, & x>0, \\\\ x-\\sqrt{x^2+1}, & x\\lt 0. \\end{cases}$$",
    keyPoint: "高数第一大细节陷阱：$\\sqrt{x^2} = |x|$，必须分 $x>0$ 和 $x\\lt 0$ 讨论！"
  },
  {
    id: 9, sec: 1, typeId: 2, page: 3, kind: "solve", diff: 2, tags: [],
    prompt: "设函数 $f(x)=\\sin x$，$f[g(x)]=1-x^2$，求 $g(x)$。",
    answer: "$g(x)=\\arcsin(1-x^2)+2k\\pi$ 或 $\\pi-\\arcsin(1-x^2)+2k\\pi\\,(k\\in\\mathbf{Z})$，定义域 $[-\\sqrt{2},\\sqrt{2}]$",
    hint: "由 $\\sin[g(x)] = 1-x^2$ 反解，注意正弦函数的周期性与对称性（以及定义域）。",
    solution: "由题意 $\\sin[g(x)]=1-x^2$，首先需 $-1\\le 1-x^2\\le 1$，得定义域为 $[-\\sqrt{2},\\sqrt{2}]$。若取主值区间 $[-\\frac{\\pi}{2},\\frac{\\pi}{2}]$，则 $g(x)=\\arcsin(1-x^2)$；一般解为 $$g(x)=\\arcsin(1-x^2)+2k\\pi \\quad\\text{或}\\quad g(x)=\\pi-\\arcsin(1-x^2)+2k\\pi\\;(k\\in\\mathbf{Z}),\\;x\\in[-\\sqrt{2},\\sqrt{2}].$$",
    keyPoint: "解三角方程时要同时写清定义域 $[-\\sqrt{2},\\sqrt{2}]$，若题目未限制值域则补充 $+2k\\pi$。"
  },
  {
    id: 10, sec: 1, typeId: 2, page: 3, kind: "solve", diff: 2, tags: ["技巧题", "高频必考"],
    prompt: "设 $f\\!\\left(\\dfrac{x+1}{x-1}\\right) = 3f(x) - 2x$，求 $f(x)$。",
    answer: "$f(x) = \\dfrac{3x^2-2x+1}{4(x-1)}\\;(x\\neq 1)$",
    hint: "注意到 $t(x)=\\frac{x+1}{x-1}$ 是对合变换（$t(t(x))=x$）！把方程中的 $x$ 整体换成 $\\frac{x+1}{x-1}$ 再联立消元。",
    solution: "先验证对合性：将 $x$ 替换为 $\\dfrac{x+1}{x-1}$ 时，$$\\frac{\\frac{x+1}{x-1}+1}{\\frac{x+1}{x-1}-1} = \\frac{2x}{2} = x.$$于是原方程变为：$$f(x) = 3f\\!\\left(\\frac{x+1}{x-1}\\right) - 2\\cdot\\frac{x+1}{x-1}.$$将原式 $f\\!\\left(\\frac{x+1}{x-1}\\right) = 3f(x)-2x$ 代入上式：$$f(x) = 3[3f(x)-2x] - \\frac{2(x+1)}{x-1} = 9f(x) - 6x - \\frac{2(x+1)}{x-1}.$$移项整理：$$8f(x) = 6x + \\frac{2(x+1)}{x-1} = \\frac{6x^2-6x+2x+2}{x-1} = \\frac{6x^2-4x+2}{x-1},$$故 $f(x) = \\dfrac{3x^2-2x+1}{4(x-1)}\\;(x\\neq 1)$。",
    keyPoint: "看到 $f(x)$ 与 $f\\!\\left(\\frac{x+1}{x-1}\\right)$ 或 $f\\!\\left(\\frac{1}{x}\\right)$、$f(-x)$ 共存，直接用“代换+消元法”。"
  },
  {
    id: 11, sec: 1, typeId: 2, page: 4, kind: "solve", diff: 1, tags: ["技巧题"],
    prompt: "若 $a_0 + a_1 x + a_2 x^2 + \\cdots + a_8 x^8 = (2x-1)^8$，求 $a_1 + a_2 + \\cdots + a_7$。",
    answer: "$-256$",
    hint: "赋值法！分别令 $x=1$ 和 $x=0$，再减去最高次项系数 $a_8$。",
    solution: "令 $x=1$，得 $a_0+a_1+\\cdots+a_8 = (2\\cdot 1 - 1)^8 = 1$；<br>令 $x=0$，得 $a_0 = (-1)^8 = 1$；<br>由二项式展开知 $x^8$ 的系数为 $a_8 = 2^8 = 256$。<br>因此 $a_1+a_2+\\cdots+a_7 = 1 - a_0 - a_8 = 1 - 1 - 256 = -256$。",
    keyPoint: "求多项式部分系数和时，优先考虑赋值 $x=1,0,-1$。"
  },
  {
    id: 12, sec: 1, typeId: 3, page: 4, kind: "mcq", diff: 1, tags: ["高频必考"],
    prompt: "设 $f(x)=\\begin{cases} e^{-x}, & x\\le 0, \\\\ \\cos x, & x>0, \\end{cases}$ 则 $f(-x)=$（　）。",
    options: [
      { key: "A", text: "$\\begin{cases} -e^{-x}, & x\\le 0 \\\\ -\\cos x, & x>0 \\end{cases}$" },
      { key: "B", text: "$\\begin{cases} e^{-x}, & x\\le 0 \\\\ \\cos x, & x>0 \\end{cases}$" },
      { key: "C", text: "$\\begin{cases} -\\cos x, & x\\lt 0 \\\\ e^{-x}, & x\\ge 0 \\end{cases}$" },
      { key: "D", text: "$\\begin{cases} \\cos x, & x\\lt 0 \\\\ e^{x}, & x\\ge 0 \\end{cases}$" }
    ],
    answer: "D",
    hint: "把解析式和定义区间里的**每一个 $x$** 都替换成 $-x$。",
    solution: "$$f(-x) = \\begin{cases} e^{-(-x)}, & -x\\le 0, \\\\ \\cos(-x), & -x>0 \\end{cases} = \\begin{cases} e^x, & x\\ge 0, \\\\ \\cos x, & x\\lt 0. \\end{cases}$$调整上下顺序即得 **D**。",
    keyPoint: "分段函数代入自变量变换时，表达式和分段区间要同步替换。"
  },
  {
    id: 13, sec: 1, typeId: 3, page: 4, kind: "mcq", diff: 1, tags: ["经典母题"],
    prompt: "设 $f(x)=\\begin{cases} 1, & |x|\\le 1, \\\\ 0, & |x|>1, \\end{cases}$ 则 $f\\{f[f(x)]\\}=$（　）。",
    options: [
      { key: "A", text: "$0$" },
      { key: "B", text: "$1$" },
      { key: "C", text: "$\\begin{cases} 1, & |x|\\le 1 \\\\ 0, & |x|>1 \\end{cases}$" },
      { key: "D", text: "$\\begin{cases} 0, & |x|\\le 1 \\\\ 1, & |x|>1 \\end{cases}$" }
    ],
    answer: "B",
    hint: "看内层函数 $f(x)$ 的值域：不管 $x$ 取什么，$f(x)$ 只有 $0$ 和 $1$ 两个值，它们都满足 $|u|\\le 1$！",
    solution: "对任意实数 $x$，恒有 $f(x)\\in\\{0,1\\}$，因此 $|f(x)|\\le 1$ 恒成立。于是 $f[f(x)] = 1$，进而 $f\\{f[f(x)]\\} = f(1) = 1$，故选 **B**。",
    keyPoint: "多层分段复合先看内层值域落在外层哪个分段里，往往瞬间化简成常数！"
  },
  {
    id: 14, sec: 1, typeId: 3, page: 4, kind: "mcq", diff: 2, tags: ["高频必考"],
    prompt: "设 $g(x)=\\begin{cases} 2-x, & x\\le 0, \\\\ x+2, & x>0, \\end{cases}$ $f(x)=\\begin{cases} x^2, & x\\lt 0, \\\\ -x, & x\\ge 0, \\end{cases}$ 则 $g[f(x)]=$（　）。",
    options: [
      { key: "A", text: "$\\begin{cases} 2+x^2, & x\\lt 0 \\\\ 2-x, & x\\ge 0 \\end{cases}$" },
      { key: "B", text: "$\\begin{cases} 2-x^2, & x\\lt 0 \\\\ 2+x^2, & x\\ge 0 \\end{cases}$" },
      { key: "C", text: "$\\begin{cases} 2-x^2, & x\\lt 0 \\\\ 2-x, & x\\ge 0 \\end{cases}$" },
      { key: "D", text: "$\\begin{cases} 2+x^2, & x\\lt 0 \\\\ 2+x, & x\\ge 0 \\end{cases}$" }
    ],
    answer: "D",
    hint: "按 $f(x)$ 的分段讨论：当 $x\\lt 0$ 时 $f(x)=x^2>0$，该代 $g$ 的哪一段？",
    solution: "当 $x\\lt 0$ 时，$f(x)=x^2>0$，代入 $g$ 的第二段：$g[f(x)] = x^2+2 = 2+x^2$；<br>当 $x\\ge 0$ 时，$f(x)=-x\\le 0$，代入 $g$ 的第一段：$g[f(x)] = 2-(-x) = 2+x$。<br>故选 **D**。",
    keyPoint: "分段复合函数 $g[f(x)]$ 核心是判断 $f(x)$ 的正负/范围，以决定代入 $g$ 的哪一段。"
  },
  {
    id: 15, sec: 1, typeId: 4, page: 4, kind: "solve", diff: 1, tags: ["高频必考"],
    prompt: "若 $f(x)$ 为奇函数，判断下列函数的奇偶性：<br>(1) $xf(x)$；　(2) $(x^2+1)f(x)$；　(3) $|f(x)|$；　(4) $-f(-x)$；　(5) $f(x)\\!\\left(\\dfrac{1}{2^x+1}-\\dfrac{1}{2}\\right)$。",
    answer: "(1) 偶　(2) 奇　(3) 偶　(4) 奇　(5) 偶",
    hint: "分别计算 $g(-x)$，注意记住结论：$h(x)=\\frac{1}{a^x+1}-\\frac{1}{2}$ 是经典奇函数！",
    solution: "因为 $f(-x)=-f(x)$（定义域关于原点对称）：<br>(1) $(-x)f(-x) = (-x)(-f(x)) = xf(x)$，**偶函数**。<br>(2) $((-x)^2+1)f(-x) = -(x^2+1)f(x)$，**奇函数**。<br>(3) $|f(-x)| = |-f(x)| = |f(x)|$，**偶函数**。<br>(4) $-f(-x) = -(-f(x)) = f(x)$，为原来的奇函数，**奇函数**。<br>(5) 记 $h(x)=\\frac{1}{2^x+1}-\\frac{1}{2}=\\frac{1-2^x}{2(1+2^x)}$，有 $h(-x)=\\frac{1-2^{-x}}{2(1+2^{-x})}=\\frac{2^x-1}{2(2^x+1)}=-h(x)$（奇函数）。奇函数×奇函数=**偶函数**。",
    keyPoint: "看到 $\\frac{1}{a^x+1}-\\frac{1}{2}$ 直接条件反射为奇函数！"
  },
  {
    id: 16, sec: 1, typeId: 4, page: 4, kind: "mcq", diff: 1, tags: ["高频必考"],
    prompt: "设 $f(x)$ 为奇函数，$g(x)$ 为偶函数，且它们可以构成复合函数 $f[f(x)],\\,g[f(x)],\\,f[g(x)],\\,g[g(x)]$，则其中为奇函数的是（　）。",
    options: [
      { key: "A", text: "$f[f(x)]$" },
      { key: "B", text: "$g[f(x)]$" },
      { key: "C", text: "$f[g(x)]$" },
      { key: "D", text: "$g[g(x)]$" }
    ],
    answer: "A",
    hint: "口诀：复合函数奇偶性“内偶则偶，内奇同外”。",
    solution: "逐项检验：<br>• $f[f(-x)] = f[-f(x)] = -f[f(x)]$（奇函数）；<br>• $g[f(-x)] = g[-f(x)] = g[f(x)]$（偶）；<br>• $f[g(-x)] = f[g(x)]$（偶）；<br>• $g[g(-x)] = g[g(x)]$（偶）。<br>故选 **A**。",
    keyPoint: "复合函数只有“外奇内奇”才为奇函数，其余三种全是偶函数。"
  },

  // ===== 第二节 极限 [17]-[63] =====
  {
    id: 17, sec: 2, typeId: 5, page: 5, kind: "mcq", diff: 2, tags: ["易错陷阱"],
    prompt: "设 $\\{a_n\\},\\{b_n\\},\\{c_n\\}$ 均为非负数列，且 $\\lim\\limits_{n\\to\\infty}a_n=0,\\,\\lim\\limits_{n\\to\\infty}b_n=1,\\,\\lim\\limits_{n\\to\\infty}c_n=\\infty$，则必有（　）。",
    options: [
      { key: "A", text: "$a_n \\lt  b_n$ 对任意 $n$ 成立" },
      { key: "B", text: "$b_n \\lt  c_n$ 对任意 $n$ 成立" },
      { key: "C", text: "极限 $\\lim\\limits_{n\\to\\infty}a_n c_n$ 不存在" },
      { key: "D", text: "极限 $\\lim\\limits_{n\\to\\infty}b_n c_n$ 不存在" }
    ],
    answer: "D",
    hint: "极限只管“充分大”后的趋势（前有限项随便改），且 $0\\cdot\\infty$ 为未定式，但 $1\\cdot\\infty = \\infty$！",
    solution: "A、B 错在“对任意 $n$”：极限性质（保号性）只对充分大的 $n>N$ 成立，前有限项可以任意大/小。<br>C 错：$0\\cdot\\infty$ 型极限可能存在，如 $a_n=\\frac{1}{n},\\,c_n=n$ 时 $a_n c_n=1$。<br>D 正确：由 $b_n\\to 1$ 知 $n>N$ 时 $b_n>\\frac{1}{2}$，又 $c_n\\to +\\infty$，故 $b_n c_n > \\frac{1}{2}c_n \\to +\\infty$，极限不存在（为无穷大）。故选 **D**。",
    keyPoint: "区分“极限不存在”与“极限为 $\\infty$”：在严格意义上，极限为 $\\infty$ 也属于极限不存在。"
  },
  {
    id: 18, sec: 2, typeId: 5, page: 6, kind: "mcq", diff: 1, tags: ["高频必考"],
    prompt: "设 $\\{x_n\\}$ 是数列，下列命题中**不正确**的是（　）。",
    options: [
      { key: "A", text: "若 $\\lim\\limits_{n\\to\\infty}x_n=a$，则 $\\lim\\limits_{n\\to\\infty}x_{2n}=\\lim\\limits_{n\\to\\infty}x_{2n+1}=a$" },
      { key: "B", text: "若 $\\lim\\limits_{n\\to\\infty}x_{2n}=\\lim\\limits_{n\\to\\infty}x_{2n+1}=a$，则 $\\lim\\limits_{n\\to\\infty}x_n=a$" },
      { key: "C", text: "若 $\\lim\\limits_{n\\to\\infty}x_n=a$，则 $\\lim\\limits_{n\\to\\infty}x_{3n}=\\lim\\limits_{n\\to\\infty}x_{3n+1}=a$" },
      { key: "D", text: "若 $\\lim\\limits_{n\\to\\infty}x_{3n}=\\lim\\limits_{n\\to\\infty}x_{3n+1}=a$，则 $\\lim\\limits_{n\\to\\infty}x_n=a$" }
    ],
    answer: "D",
    hint: "子列必须覆盖**所有正整数下标**才能反推原数列收敛。",
    solution: "按模 $3$ 分类，正整数分为 $3n,\\,3n+1,\\,3n+2$ 三类。选项 D 遗漏了子列 $\\{x_{3n+2}\\}$，反例：$x_{3n}=x_{3n+1}=1,\\,x_{3n+2}=0$，则 $\\lim x_{3n}=\\lim x_{3n+1}=1$，但 $\\{x_n\\}$ 发散。故选 **D**。",
    keyPoint: "原数列收敛 $\\iff$ 它的某几个并起来能覆盖全部下标的子列都收敛于同一常数。"
  },
  {
    id: 19, sec: 2, typeId: 5, page: 6, kind: "mcq", diff: 3, tags: ["易错陷阱", "技巧题"],
    prompt: "已知数列 $\\{a_n\\}\\,(a_n\\neq 0)$，若 $\\{a_n\\}$ 发散，则（　）。",
    options: [
      { key: "A", text: "$\\left\\{a_n+\\dfrac{1}{a_n}\\right\\}$ 发散" },
      { key: "B", text: "$\\left\\{a_n-\\dfrac{1}{a_n}\\right\\}$ 发散" },
      { key: "C", text: "$\\left\\{e^{a_n}+\\dfrac{1}{e^{a_n}}\\right\\}$ 发散" },
      { key: "D", text: "$\\left\\{e^{a_n}-\\dfrac{1}{e^{a_n}}\\right\\}$ 发散" }
    ],
    answer: "D",
    hint: "找**严格单调的连续双射** $f$！这样 $f(a_n)$ 收敛才能唯一反推出 $a_n$ 收敛。",
    solution: "反例排除 A、B、C：<br>• A：令 $a_{2k}=2,\\,a_{2k-1}=\\frac{1}{2}$，则 $a_n+\\frac{1}{a_n}\\equiv\\frac{5}{2}$ 收敛。<br>• B：令 $a_{2k}=1,\\,a_{2k-1}=-1$，则 $a_n-\\frac{1}{a_n}\\equiv 0$ 收敛。<br>• C：令 $a_n=(-1)^n$，则 $e^{a_n}+e^{-a_n}\\equiv e+e^{-1}$ 收敛。<br>• D：函数 $f(x)=e^x-e^{-x}$ 在 $\\mathbf{R}$ 上严格单调递增且反函数 $f^{-1}(y)=\\ln\\!\\left(\\frac{y+\\sqrt{y^2+4}}{2}\\right)$ 连续。若 $\\{f(a_n)\\}$ 收敛于 $L$，则 $a_n=f^{-1}(f(a_n))\\to f^{-1}(L)$，与 $\\{a_n\\}$ 发散矛盾！故选 **D**。",
    keyPoint: "“反证+反函数连续性”是解决抽象发散选择题的降维打击。"
  },
  {
    id: 20, sec: 2, typeId: 5, page: 6, kind: "mcq", diff: 2, tags: ["易错陷阱", "高频必考"],
    prompt: "设数列 $\\{x_n\\}$ 收敛，则（　）。",
    options: [
      { key: "A", text: "当 $\\lim\\limits_{n\\to\\infty}\\sin x_n=0$ 时，$\\lim\\limits_{n\\to\\infty}x_n=0$" },
      { key: "B", text: "当 $\\lim\\limits_{n\\to\\infty}(x_n+\\sqrt{|x_n|})=0$ 时，$\\lim\\limits_{n\\to\\infty}x_n=0$" },
      { key: "C", text: "当 $\\lim\\limits_{n\\to\\infty}(x_n+x_n^2)=0$ 时，$\\lim\\limits_{n\\to\\infty}x_n=0$" },
      { key: "D", text: "当 $\\lim\\limits_{n\\to\\infty}(x_n+\\sin x_n)=0$ 时，$\\lim\\limits_{n\\to\\infty}x_n=0$" }
    ],
    answer: "D",
    hint: "设 $\\lim x_n = A$，代入各个方程看哪个方程**只有唯一解 $A=0$**！",
    solution: "设 $\\lim_{n\\to\\infty}x_n=A$：<br>• A：$\\sin A=0$ 可取 $A=\\pi$（反例 $x_n\\equiv\\pi$）；<br>• B：$A+\\sqrt{|A|}=0$ 可取 $A=-1$（反例 $x_n\\equiv -1$）；<br>• C：$A+A^2=0$ 可取 $A=-1$（反例 $x_n\\equiv -1$）；<br>• D：$A+\\sin A=0$。考察 $h(t)=t+\\sin t$，$h'(t)=1+\\cos t\\ge 0$ 且仅在孤立点为 $0$，故 $h(t)$ 严格单调递增，又 $h(0)=0$，因此唯一实根为 $A=0$！故选 **D**。",
    keyPoint: "B 选项的 $x_n\\equiv -1$ 是超级高频陷阱，千万记住。"
  },
  {
    id: 21, sec: 2, typeId: 5, page: 6, kind: "mcq", diff: 3, tags: ["技巧题"],
    prompt: "已知数列 $\\{x_n\\}$，其中 $-\\dfrac{\\pi}{2}\\le x_n\\le\\dfrac{\\pi}{2}$，则（　）。",
    options: [
      { key: "A", text: "若 $\\lim\\limits_{n\\to\\infty}\\cos(\\sin x_n)$ 存在，则 $\\lim\\limits_{n\\to\\infty}x_n$ 存在" },
      { key: "B", text: "若 $\\lim\\limits_{n\\to\\infty}\\sin(\\cos x_n)$ 存在，则 $\\lim\\limits_{n\\to\\infty}x_n$ 存在" },
      { key: "C", text: "若 $\\lim\\limits_{n\\to\\infty}\\cos(\\sin x_n)$ 存在且 $\\lim\\limits_{n\\to\\infty}\\sin x_n$ 存在，则 $\\lim\\limits_{n\\to\\infty}x_n$ 不一定存在" },
      { key: "D", text: "若 $\\lim\\limits_{n\\to\\infty}\\sin(\\cos x_n)$ 存在且 $\\lim\\limits_{n\\to\\infty}\\cos x_n$ 存在，则 $\\lim\\limits_{n\\to\\infty}x_n$ 不一定存在" }
    ],
    answer: "D",
    hint: "在 $[-\\frac{\\pi}{2},\\frac{\\pi}{2}]$ 上，**$\\sin x$ 是单调函数**，而 **$\\cos x$ 是偶函数（不单调）**！拿 $x_n=(-1)^n\\frac{\\pi}{4}$ 一试便知！",
    solution: "取反例 $x_n = (-1)^n\\dfrac{\\pi}{4}\\in\\left[-\\frac{\\pi}{2},\\frac{\\pi}{2}\\right]$，显然 $\\lim x_n$ 不存在，但 $\\cos x_n \\equiv \\frac{\\sqrt{2}}{2}$、$\\sin x_n=(-1)^n\\frac{\\sqrt{2}}{2}$ 均使得：<br>• $\\cos(\\sin x_n) \\equiv \\cos\\frac{\\sqrt{2}}{2}$（极限存在）$\\Rightarrow$ 排除 A；<br>• $\\sin(\\cos x_n) \\equiv \\sin\\frac{\\sqrt{2}}{2}$ 且 $\\cos x_n \\equiv \\frac{\\sqrt{2}}{2}$（极限都存在）$\\Rightarrow$ 排除 B，且证实 **D 正确**！<br>• 对 C：因为 $\\sin x$ 在 $[-\\frac{\\pi}{2},\\frac{\\pi}{2}]$ 上严格单调且反函数 $\\arcsin$ 连续，若 $\\lim\\sin x_n$ 存在则 $\\lim x_n$ 必存在，故 C 错。故选 **D**。",
    keyPoint: "区间 $[-\\pi/2,\\pi/2]$ 上 $\\cos x$ 对称偶性会让正负号丢失，一个反例 $x_n=(-1)^n\\frac{\\pi}{4}$ 秒杀。"
  },
  {
    id: 22, sec: 2, typeId: 6, page: 8, kind: "mcq", diff: 1, tags: ["高频必考"],
    prompt: "设对任意的 $x$，总有 $\\varphi(x)\\le f(x)\\le g(x)$，且 $\\lim\\limits_{x\\to\\infty}[g(x)-\\varphi(x)]=0$，则 $\\lim\\limits_{x\\to\\infty}f(x)$（　）。",
    options: [
      { key: "A", text: "存在且等于零" },
      { key: "B", text: "存在但不一定为零" },
      { key: "C", text: "一定不存在" },
      { key: "D", text: "不一定存在" }
    ],
    answer: "D",
    hint: "夹逼准则的前提是两侧函数各自的极限都存在且相等，光差趋于 $0$ 行吗？试试三个都等于 $\\sin x$！",
    solution: "取 $\\varphi(x)=f(x)=g(x)=\\sin x$，满足 $\\varphi\\le f\\le g$ 且 $g-\\varphi\\equiv 0$，但 $\\lim_{x\\to\\infty}f(x)$ 不存在；若取 $\\varphi=g=f=0$ 则存在。故 **不一定存在**，选 **D**。",
    keyPoint: "夹逼准则不能偷工减料：$\\lim(g-\\varphi)=0$ 推不出 $\\lim\\varphi$ 与 $\\lim g$ 存在。"
  },
  {
    id: 23, sec: 2, typeId: 6, page: 8, kind: "solve", diff: 1, tags: ["高频必考", "经典母题"],
    prompt: "求函数 $f(x)=\\dfrac{|x|}{x}$，$g(x)=\\dfrac{1-a^{\\frac{1}{x}}}{1+a^{\\frac{1}{x}}}\\,(a>1)$ 当 $x\\to 0$ 时的左、右极限，并说明 $x\\to 0$ 时极限是否存在。",
    answer: "$f(0^-)=-1,\\,f(0^+)=1$（极限不存在）；$g(0^-)=1,\\,g(0^+)=-1$（极限不存在）",
    hint: "$a>1$ 时：当 $x\\to 0^-$，$\\frac{1}{x}\\to -\\infty$，所以 $a^{1/x}\\to 0$；当 $x\\to 0^+$，$\\frac{1}{x}\\to +\\infty$，所以 $a^{1/x}\\to +\\infty$。",
    solution: "(1) 对于 $f(x)=\\dfrac{|x|}{x}$：$$\\lim_{x\\to 0^-}f(x)=\\lim_{x\\to 0^-}\\frac{-x}{x}=-1,\\quad \\lim_{x\\to 0^+}f(x)=\\lim_{x\\to 0^+}\\frac{x}{x}=1.$$因左右极限不相等，故 $\\lim\\limits_{x\\to 0}f(x)$ 不存在。<br><br>(2) 对于 $g(x)=\\dfrac{1-a^{1/x}}{1+a^{1/x}}\\,(a>1)$：<br>当 $x\\to 0^-$ 时，$\\frac{1}{x}\\to -\\infty$，$a^{1/x}\\to 0$，故 $\\lim\\limits_{x\\to 0^-}g(x)=\\frac{1-0}{1+0}=1$；<br>当 $x\\to 0^+$ 时，$\\frac{1}{x}\\to +\\infty$，$a^{1/x}\\to +\\infty$，分子分母同除 $a^{1/x}$ 得 $\\lim\\limits_{x\\to 0^+}g(x)=\\lim\\limits_{x\\to 0^+}\\frac{a^{-1/x}-1}{a^{-1/x}+1}=-1$。<br>因左右极限不相等，故 $\\lim\\limits_{x\\to 0}g(x)$ 不存在。",
    keyPoint: "记住 $a^{1/x}\\,(a>1)$ 的左右极限：$0^-\\to 0$，$0^+\\to +\\infty$（可去「图像实验室」拖动体验）。"
  },
  {
    id: 24, sec: 2, typeId: 6, page: 8, kind: "mcq", diff: 1, tags: ["高频必考"],
    prompt: "当 $x\\to 1$ 时，函数 $\\dfrac{x^2-1}{x-1}e^{\\frac{1}{x-1}}$ 的极限（　）。",
    options: [
      { key: "A", text: "等于 $2$" },
      { key: "B", text: "等于 $0$" },
      { key: "C", text: "为 $\\infty$" },
      { key: "D", text: "不存在但不为 $\\infty$" }
    ],
    answer: "D",
    hint: "因式分解得 $(x+1)e^{1/(x-1)}$，分别算 $x\\to 1^-$ 和 $x\\to 1^+$。",
    solution: "当 $x\\neq 1$ 时，原式 $= (x+1)e^{\\frac{1}{x-1}}$。<br>• $x\\to 1^-$ 时，$\\frac{1}{x-1}\\to -\\infty$，$e^{\\frac{1}{x-1}}\\to 0$，故左极限 $= 2\\cdot 0 = 0$；<br>• $x\\to 1^+$ 时，$\\frac{1}{x-1}\\to +\\infty$，$e^{\\frac{1}{x-1}}\\to +\\infty$，故右极限 $= +\\infty$。<br>左右极限不等且并非同为无穷大，故极限**不存在但不为 $\\infty$**，选 **D**。",
    keyPoint: "看到 $e^{1/(x-x_0)}$ 必拆左右极限，一侧为 $0$ 一侧为 $+\\infty$。"
  },
  {
    id: 25, sec: 2, typeId: 6, page: 8, kind: "solve", diff: 1, tags: ["高频必考"],
    prompt: "设 $f(x)=\\begin{cases} e^{\\frac{1}{x}}+1, & x\\lt 0, \\\\ 1, & x=0, \\\\ 1+x\\sin\\frac{1}{x}, & x>0, \\end{cases}$ 求 $\\lim\\limits_{x\\to 0}f(x)$。",
    answer: "$1$",
    hint: "分段点处分别求左右极限，右边利用“无穷小×有界量=无穷小”。",
    solution: "左极限：$\\lim\\limits_{x\\to 0^-}f(x)=\\lim\\limits_{x\\to 0^-}\\left(e^{\\frac{1}{x}}+1\\right)=0+1=1$；<br>右极限：由于 $|\\sin\\frac{1}{x}|\\le 1$ 有界，$\\lim\\limits_{x\\to 0^+}x\\sin\\frac{1}{x}=0$，故 $\\lim\\limits_{x\\to 0^+}f(x)=1+0=1$。<br>因左极限 $=$ 右极限 $=1$，所以 $\\lim\\limits_{x\\to 0}f(x)=1$。",
    keyPoint: "求极限与 $f(0)$ 的取值无关，只看左右极限是否都存在且相等。"
  },
  {
    id: 26, sec: 2, typeId: 6, page: 8, kind: "mcq", diff: 2, tags: ["易错陷阱", "高频必考"],
    prompt: "设函数 $f(x)$ 满足 $\\lim\\limits_{x\\to 1}\\dfrac{f(x)}{\\ln x}=1$，则（　）。",
    options: [
      { key: "A", text: "$f(1)=0$" },
      { key: "B", text: "$\\lim\\limits_{x\\to 1}f(x)=0$" },
      { key: "C", text: "$f'(1)=1$" },
      { key: "D", text: "$\\lim\\limits_{x\\to 1}f'(x)=1$" }
    ],
    answer: "B",
    hint: "题目有没有说 $f(x)$ 在 $x=1$ 处**连续**或**有定义**？没说的话 A、C、D 全部推不出！",
    solution: "由极限乘法法则：$$\\lim_{x\\to 1}f(x) = \\lim_{x\\to 1}\\left(\\frac{f(x)}{\\ln x}\\cdot\\ln x\\right) = 1\\cdot 0 = 0,$$故 **B** 一定正确。题目未给出 $f(x)$ 在 $x=1$ 处有定义或连续，因此无法推出 $f(1)=0$、$f'(1)=1$ 或 $\\lim_{x\\to 1}f'(x)=1$。",
    keyPoint: "极限条件只反映去心邻域，推不出 $f(x_0)$ 的值，除非题目明说“在 $x_0$ 连续”。"
  },
  {
    id: 27, sec: 2, typeId: 6, page: 8, kind: "solve", diff: 2, tags: ["高频必考", "易错陷阱"],
    prompt: "已知 $\\lim\\limits_{x\\to 0}\\left[a\\arctan\\dfrac{1}{x} + (1+|x|)^{\\frac{1}{x}}\\right]$ 存在，求 $a$ 的值。",
    answer: "$a = \\dfrac{e^{-1}-e}{\\pi} = \\dfrac{1-e^2}{e\\pi}$",
    hint: "这里有 $\\arctan\\frac{1}{x}$ 和 $|x|$ 两个需要拆左右的因子！分别算 $x\\to 0^+$ 和 $x\\to 0^-$ 再令它们相等。",
    solution: "右极限（$x\\to 0^+$ 时 $|x|=x,\\,\\arctan\\frac{1}{x}\\to\\frac{\\pi}{2}$）：$$\\lim_{x\\to 0^+}\\left[a\\arctan\\frac{1}{x}+(1+x)^{\\frac{1}{x}}\\right] = \\frac{\\pi}{2}a + e.$$左极限（$x\\to 0^-$ 时 $|x|=-x,\\,\\arctan\\frac{1}{x}\\to -\\frac{\\pi}{2}$）：$$\\lim_{x\\to 0^-}\\left[a\\arctan\\frac{1}{x}+(1-x)^{\\frac{1}{x}}\\right] = -\\frac{\\pi}{2}a + \\lim_{x\\to 0^-}\\left[(1-x)^{-\\frac{1}{x}}\\right]^{-1} = -\\frac{\\pi}{2}a + e^{-1}.$$由极限存在知左右极限相等：$$\\frac{\\pi}{2}a + e = -\\frac{\\pi}{2}a + e^{-1} \\implies \\pi a = e^{-1}-e \\implies a = \\frac{1-e^2}{e\\pi}.$$",
    keyPoint: "注意 $x\\to 0^-$ 时 $(1-x)^{1/x} = [(1-x)^{-1/x}]^{-1} \\to e^{-1}$，符号千万别弄反！"
  },
  {
    id: 28, sec: 2, typeId: 7, page: 9, kind: "mcq", diff: 2, tags: ["高频必考"],
    prompt: "如果 $f(x)=\\dfrac{|x|}{x(x-1)(x-2)^2}$，那么以下区间是 $f(x)$ 的有界区间的是（　）。",
    options: [
      { key: "A", text: "$(-1,0)$" },
      { key: "B", text: "$(0,1)$" },
      { key: "C", text: "$(1,2)$" },
      { key: "D", text: "$(2,3)$" }
    ],
    answer: "A",
    hint: "开区间上有界：检查内部是否连续，且**两个端点处的单侧极限是否都有限**！",
    solution: "函数在 $x=0,1,2$ 处无定义：<br>• $x\\to 1$ 时 $f(x)\\to\\infty$，排除 B、C；<br>• $x\\to 2$ 时 $f(x)\\to\\infty$，排除 C、D；<br>• 在 $(-1,0)$ 上，$f(x)=\\dfrac{-1}{(x-1)(x-2)^2}$ 连续，且 $\\lim\\limits_{x\\to -1^+}f(x)=\\frac{1}{18}$， $\\lim\\limits_{x\\to 0^-}f(x)=\\frac{1}{4}$ 均为有限值，故 $f(x)$ 在 $(-1,0)$ 上有界！选 **A**。",
    keyPoint: "开区间 $(a,b)$ 上连续函数有界 $\\iff$ 端点 $a^+$ 与 $b^-$ 处的极限都有限。"
  },
  {
    id: 29, sec: 2, typeId: 8, page: 9, kind: "fill", diff: 1, tags: ["高频必考"],
    prompt: "极限 $\\lim\\limits_{n\\to\\infty}\\left(\\sqrt{n+3\\sqrt{n}}-\\sqrt{n-\\sqrt{n}}\\right)=$ ______。",
    answer: "$2$",
    hint: "经典的“$\\infty-\\infty$”根式差，分子有理化！",
    solution: "分子有理化：$$\\lim_{n\\to\\infty}\\frac{(n+3\\sqrt{n})-(n-\\sqrt{n})}{\\sqrt{n+3\\sqrt{n}}+\\sqrt{n-\\sqrt{n}}} = \\lim_{n\\to\\infty}\\frac{4\\sqrt{n}}{\\sqrt{n+3\\sqrt{n}}+\\sqrt{n-\\sqrt{n}}} = \\lim_{n\\to\\infty}\\frac{4}{\\sqrt{1+\\frac{3}{\\sqrt{n}}}+\\sqrt{1-\\frac{1}{\\sqrt{n}}}} = \\frac{4}{1+1}=2.$$",
    keyPoint: "根式相减且最高次系数相同时，直接乘共轭有理化，上下同除主项 $\\sqrt{n}$。"
  },
  {
    id: 30, sec: 2, typeId: 8, page: 9, kind: "fill", diff: 1, tags: ["高频必考"],
    prompt: "极限 $\\lim\\limits_{x\\to 1}\\dfrac{\\sqrt{3-x}-\\sqrt{1+x}}{x^2+x-2}=$ ______。",
    answer: "$-\\dfrac{\\sqrt{2}}{6}$",
    hint: "分子有理化后约去公因子 $(x-1)$（也可用洛必达验证）。",
    solution: "分子有理化并分解分母：$$\\lim_{x\\to 1}\\frac{(3-x)-(1+x)}{(x-1)(x+2)(\\sqrt{3-x}+\\sqrt{1+x})} = \\lim_{x\\to 1}\\frac{-2(x-1)}{(x-1)(x+2)(\\sqrt{3-x}+\\sqrt{1+x})} = \\frac{-2}{3\\cdot 2\\sqrt{2}} = -\\frac{\\sqrt{2}}{6}.$$",
    keyPoint: "分子有理化专门针对 $\\frac{0}{0}$ 型含根号极限，约掉零因子即出答案。"
  },
  {
    id: 31, sec: 2, typeId: 8, page: 9, kind: "solve", diff: 2, tags: ["易错陷阱", "高频必考"],
    prompt: "求极限 $\\lim\\limits_{x\\to -\\infty} x\\left(\\sqrt{x^2+100}+x\\right)$。",
    answer: "$-50$",
    hint: "注意是 $x\\to -\\infty$！所以 $\\sqrt{x^2} = |x| = -x$，千万别写成 $+x$！",
    solution: "先分子有理化：$$\\lim_{x\\to -\\infty} x\\cdot\\frac{(x^2+100)-x^2}{\\sqrt{x^2+100}-x} = \\lim_{x\\to -\\infty}\\frac{100x}{\\sqrt{x^2+100}-x}.$$因为 $x\\to -\\infty$ 时 $x\\lt 0$，所以 $\\sqrt{x^2+100} = |x|\\sqrt{1+\\frac{100}{x^2}} = -x\\sqrt{1+\\frac{100}{x^2}}$。代入得：$$\\lim_{x\\to -\\infty}\\frac{100x}{-x\\left(\\sqrt{1+\\frac{100}{x^2}}+1\\right)} = \\frac{100}{-2} = -50.$$",
    keyPoint: "凡见 $x\\to -\\infty$ 和 $\\sqrt{x^2}$，第一时间标红提醒自己 $\\sqrt{x^2}=-x$！"
  },
  {
    id: 32, sec: 2, typeId: 8, page: 10, kind: "solve", diff: 2, tags: ["易错陷阱"],
    prompt: "求极限 $\\lim\\limits_{x\\to -\\infty}\\dfrac{\\sqrt{4x^2+x-1}+x+1}{\\sqrt{x^2+\\sin x}}$。",
    answer: "$1$",
    hint: "分子分母同除 $|x|=-x$（因为 $x\\to -\\infty$）！",
    solution: "因为 $x\\to -\\infty$，有 $|x|=-x>0$。分子分母同除以 $-x$（即 $\\sqrt{x^2}$）：$$\\lim_{x\\to -\\infty}\\frac{\\sqrt{4+\\frac{1}{x}-\\frac{1}{x^2}}-1-\\frac{1}{x}}{\\sqrt{1+\\frac{\\sin x}{x^2}}} = \\frac{\\sqrt{4}-1}{\\sqrt{1}} = \\frac{2-1}{1} = 1.$$（其中 $\\lim\\limits_{x\\to -\\infty}\\frac{\\sin x}{x^2}=0$ 因有界量除以无穷大为零。）",
    keyPoint: "同除 $-x$ 时，根号外面的 $+x$ 会变成 $-1$，一定要核对正负号。"
  },
  {
    id: 33, sec: 2, typeId: 9, page: 10, kind: "fill", diff: 2, tags: ["技巧题", "经典母题"],
    prompt: "极限 $\\lim\\limits_{n\\to\\infty}\\left(\\dfrac{1}{4}+\\dfrac{1}{28}+\\cdots+\\dfrac{1}{9n^2-3n-2}\\right)=$ ______。",
    answer: "$\\dfrac{1}{3}$",
    hint: "把通项分母因式分解：$9n^2-3n-2=(3n-2)(3n+1)$，然后裂项相消！",
    solution: "通项裂项：$$\\frac{1}{9n^2-3n-2} = \\frac{1}{(3n-2)(3n+1)} = \\frac{1}{3}\\left(\\frac{1}{3n-2}-\\frac{1}{3n+1}\\right).$$前 $n$ 项和为：$$S_n = \\frac{1}{3}\\left[\\left(1-\\frac{1}{4}\\right)+\\left(\\frac{1}{4}-\\frac{1}{7}\\right)+\\cdots+\\left(\\frac{1}{3n-2}-\\frac{1}{3n+1}\\right)\\right] = \\frac{1}{3}\\left(1-\\frac{1}{3n+1}\\right).$$取极限得 $\\lim\\limits_{n\\to\\infty}S_n = \\dfrac{1}{3}$。",
    keyPoint: "看到 $\\frac{1}{an^2+bn+c}$ 型求和，立刻想十字相乘 + 裂项相消！"
  },
  {
    id: 34, sec: 2, typeId: 9, page: 10, kind: "fill", diff: 1, tags: ["高频必考"],
    prompt: "设函数 $f(x)=a^x\\,(a>0,a\\neq 1)$，则 $\\lim\\limits_{n\\to\\infty}\\dfrac{1}{n^2}\\ln[f(1)f(2)\\cdots f(n)]=$ ______。",
    answer: "$\\dfrac{1}{2}\\ln a$",
    hint: "$f(1)f(2)\\cdots f(n) = a^{1+2+\\cdots+n} = a^{\\frac{n(n+1)}{2}}$，再取对数。",
    solution: "$$\\ln[f(1)f(2)\\cdots f(n)] = \\ln\\left(a^{1+2+\\cdots+n}\\right) = \\frac{n(n+1)}{2}\\ln a.$$因此 $$\\lim_{n\\to\\infty}\\frac{1}{n^2}\\cdot\\frac{n(n+1)}{2}\\ln a = \\frac{1}{2}\\ln a.$$",
    keyPoint: "对数把连乘变连加，配合等差求和公式 $\\sum_{k=1}^n k = \\frac{n(n+1)}{2}$。"
  },
  {
    id: 35, sec: 2, typeId: 10, page: 10, kind: "solve", diff: 1, tags: ["高频必考"],
    prompt: "求极限 $\\lim\\limits_{x\\to 0}\\dfrac{x-\\sin 3x}{x+\\sin 3x}$。",
    answer: "$-\\dfrac{1}{2}$",
    hint: "分子分母同除以 $x$，利用 $\\lim_{x\\to 0}\\frac{\\sin 3x}{x}=3$。",
    solution: "分子分母同除以 $x$：$$\\lim_{x\\to 0}\\frac{1-3\\cdot\\frac{\\sin 3x}{3x}}{1+3\\cdot\\frac{\\sin 3x}{3x}} = \\frac{1-3}{1+3} = -\\frac{1}{2}.$$",
    keyPoint: "最基础的第一重要极限变形，注意凑系数 $3$。"
  },
  {
    id: 36, sec: 2, typeId: 10, page: 10, kind: "fill", diff: 1, tags: ["高频必考"],
    prompt: "$\\lim\\limits_{x\\to 0}\\dfrac{3\\sin x+x^2\\cos\\frac{1}{x}}{(1+\\cos x)\\ln(1+x)}=$ ______。",
    answer: "$\\dfrac{3}{2}$",
    hint: "分子分母同除 $x$，注意 $x\\cos\\frac{1}{x}$ 是“无穷小×有界量=0”。",
    solution: "分子分母同除 $x$：$$\\lim_{x\\to 0}\\frac{3\\frac{\\sin x}{x}+x\\cos\\frac{1}{x}}{(1+\\cos x)\\frac{\\ln(1+x)}{x}} = \\frac{3\\cdot 1 + 0}{(1+1)\\cdot 1} = \\frac{3}{2}.$$",
    keyPoint: "不要被 $\\cos\\frac{1}{x}$ 吓到，它有界，前面乘 $x$ 趋于 $0$（不能对它用洛必达）。"
  },
  {
    id: 37, sec: 2, typeId: 11, page: 11, kind: "fill", diff: 2, tags: ["高频必考"],
    prompt: "极限 $\\lim\\limits_{x\\to 0}\\left(\\dfrac{1+e^x}{2}\\right)^{\\cot x}=$ ______。",
    answer: "$e^{\\frac{1}{2}}$（即 $\\sqrt{e}$）",
    hint: "“$1^\\infty$”型！直接上万能公式 $e^{\\lim(u-1)v}$。",
    solution: "这是“$1^\\infty$”型未定式，利用公式 $\\lim u^v = e^{\\lim(u-1)v}$：$$\\lim_{x\\to 0}\\left(\\frac{1+e^x}{2}-1\\right)\\cot x = \\lim_{x\\to 0}\\frac{e^x-1}{2}\\cdot\\frac{\\cos x}{\\sin x} = \\lim_{x\\to 0}\\frac{x}{2x}\\cos x = \\frac{1}{2}.$$故原极限 $= e^{\\frac{1}{2}} = \\sqrt{e}$。",
    keyPoint: "所有 $1^\\infty$ 型秒杀模板：凑成 $e^{\\lim[\\text{底数}-1]\\times\\text{指数}}$。"
  },
  {
    id: 38, sec: 2, typeId: 11, page: 11, kind: "fill", diff: 2, tags: ["高频必考"],
    prompt: "极限 $\\lim\\limits_{x\\to 0}(x+2^x)^{\\frac{2}{x}}=$ ______。",
    answer: "$4e^2$",
    hint: "指数部分是 $\\lim_{x\\to 0}\\frac{2}{x}(x+2^x-1)$，拆成 $x$ 与 $2^x-1\\sim x\\ln 2$！",
    solution: "为“$1^\\infty$”型：$$\\lim_{x\\to 0}\\frac{2}{x}(x+2^x-1) = \\lim_{x\\to 0}2\\left(1+\\frac{2^x-1}{x}\\right) = 2(1+\\ln 2) = 2 + \\ln 4.$$故原极限 $= e^{2+\\ln 4} = 4e^2$。",
    keyPoint: "记住 $e^{\\ln 4}=4$，以及 $a^x-1\\sim x\\ln a$。"
  },
  {
    id: 39, sec: 2, typeId: 11, page: 11, kind: "fill", diff: 2, tags: ["经典母题"],
    prompt: "极限 $\\lim\\limits_{n\\to\\infty}\\left[\\dfrac{1}{1\\cdot 2}+\\dfrac{1}{2\\cdot 3}+\\cdots+\\dfrac{1}{n(n+1)}\\right]^n=$ ______。",
    answer: "$e^{-1}$（即 $\\dfrac{1}{e}$）",
    hint: "括号里先裂项相消得 $1-\\frac{1}{n+1}=\\frac{n}{n+1}$！",
    solution: "括号内裂项求和：$$\\left(1-\\frac{1}{2}\\right)+\\left(\\frac{1}{2}-\\frac{1}{3}\\right)+\\cdots+\\left(\\frac{1}{n}-\\frac{1}{n+1}\\right) = 1-\\frac{1}{n+1}.$$于是原式 $= \\lim\\limits_{n\\to\\infty}\\left(1-\\frac{1}{n+1}\\right)^n = e^{\\lim\\limits_{n\\to\\infty}\\frac{-n}{n+1}} = e^{-1}$。",
    keyPoint: "无穷项之和不能直接拆成极限再乘方，必须先求和再取极限！"
  },
  {
    id: 40, sec: 2, typeId: 11, page: 11, kind: "fill", diff: 1, tags: ["易错陷阱"],
    prompt: "极限 $\\lim\\limits_{n\\to\\infty}\\left(\\dfrac{n+1}{n}\\right)^{(-1)^n}=$ ______。",
    answer: "$1$",
    hint: "别被 $(-1)^n$ 吓到！它不是 $1^\\infty$，而是 **$1^{\\pm 1}$**！",
    solution: "底数 $\\frac{n+1}{n}=1+\\frac{1}{n}\\to 1$，而指数 $(-1)^n$ 只取 $1$ 和 $-1$：<br>• 当 $n$ 为偶数时：$\\left(1+\\frac{1}{n}\\right)^1\\to 1$；<br>• 当 $n$ 为奇数时：$\\left(1+\\frac{1}{n}\\right)^{-1}\\to 1$。<br>奇偶子列极限均为 $1$，故原极限 $= 1$。",
    keyPoint: "先定型再动手！只有 $1^\\infty$ 才需要用 $e$，这里是普通的 $1^{\\pm 1}$。"
  },
  {
    id: 41, sec: 2, typeId: 11, page: 11, kind: "fill", diff: 1, tags: ["高频必考"],
    prompt: "极限 $\\lim\\limits_{x\\to 0}[1+\\ln(1+x)]^{\\frac{2}{x}}=$ ______。",
    answer: "$e^2$",
    hint: "套 $1^\\infty$ 公式：$\\lim\\limits_{x\\to 0}\\ln(1+x)\\cdot\\frac{2}{x}$。",
    solution: "原式 $= \\exp\\!\\left(\\lim\\limits_{x\\to 0}\\frac{2\\ln(1+x)}{x}\\right) = \\exp\\!\\left(\\lim\\limits_{x\\to 0}\\frac{2x}{x}\\right) = e^2$。",
    keyPoint: "等价无穷小 $\\ln(1+x)\\sim x$ 配合 $1^\\infty$ 公式，一步到位。"
  },
  {
    id: 42, sec: 2, typeId: 12, page: 11, kind: "fill", diff: 1, tags: ["高频必考"],
    prompt: "极限 $\\lim\\limits_{x\\to\\infty} x\\sin\\dfrac{2x}{x^2+1}=$ ______。",
    answer: "$2$",
    hint: "$x\\to\\infty$ 时 $\\frac{2x}{x^2+1}\\to 0$，所以 $\\sin\\frac{2x}{x^2+1}\\sim\\frac{2x}{x^2+1}$。",
    solution: "当 $x\\to\\infty$ 时，$\\frac{2x}{x^2+1}\\to 0$，故 $$\\lim_{x\\to\\infty}x\\sin\\frac{2x}{x^2+1} = \\lim_{x\\to\\infty}x\\cdot\\frac{2x}{x^2+1} = \\lim_{x\\to\\infty}\\frac{2x^2}{x^2+1} = 2.$$",
    keyPoint: "等价无穷小的关键是“整体 $\\alpha(x)\\to 0$”，而不一定是 $x\\to 0$。"
  },
  {
    id: 43, sec: 2, typeId: 12, page: 11, kind: "fill", diff: 1, tags: ["高频必考"],
    prompt: "极限 $\\lim\\limits_{x\\to 0}\\dfrac{x\\ln(1+x)}{1-\\cos x}=$ ______。",
    answer: "$2$",
    hint: "分子 $\\ln(1+x)\\sim x$，分母 $1-\\cos x\\sim\\frac{1}{2}x^2$。",
    solution: "当 $x\\to 0$ 时，$\\ln(1+x)\\sim x$，$1-\\cos x\\sim\\frac{1}{2}x^2$，故 $$\\lim_{x\\to 0}\\frac{x\\cdot x}{\\frac{1}{2}x^2} = 2.$$",
    keyPoint: "乘除结构直接等价替换是最快的考场解法。"
  },
  {
    id: 44, sec: 2, typeId: 13, page: 11, kind: "fill", diff: 2, tags: ["高频必考"],
    prompt: "若 $\\lim\\limits_{x\\to 0}\\dfrac{(1+ax^2)^{\\sin x}-1}{x^3}=6$，则 $a=$ ______。",
    answer: "$6$",
    hint: "先写成 $e^{\\sin x\\ln(1+ax^2)}-1\\sim \\sin x\\ln(1+ax^2)\\sim x\\cdot ax^2=ax^3$！",
    solution: "当 $x\\to 0$ 时：$$(1+ax^2)^{\\sin x}-1 = e^{\\sin x\\ln(1+ax^2)}-1 \\sim \\sin x\\cdot\\ln(1+ax^2) \\sim x\\cdot ax^2 = ax^3.$$于是 $\\lim\\limits_{x\\to 0}\\frac{ax^3}{x^3}=a=6$。",
    keyPoint: "遇到 $u(x)^{v(x)}-1$ 且 $u\\to 1,v\\to 0$，牢记恒等式 $u^v-1=e^{v\\ln u}-1\\sim v(u-1)$。"
  },
  {
    id: 45, sec: 2, typeId: 13, page: 11, kind: "fill", diff: 3, tags: ["技巧题", "高频必考"],
    prompt: "极限 $\\lim\\limits_{x\\to\\infty} x^2\\left(2 - x\\sin\\dfrac{1}{x} - \\cos\\dfrac{1}{x}\\right)=$ ______。",
    answer: "$\\dfrac{2}{3}$",
    hint: "倒代换！令 $t=\\frac{1}{x}\\to 0$，把式子变成 $\\lim\\limits_{t\\to 0}\\dfrac{2t - \\sin t - t\\cos t}{t^3}$！",
    solution: "令 $t=\\frac{1}{x}$，当 $x\\to\\infty$ 时 $t\\to 0$，原式化为：$$\\lim_{t\\to 0}\\frac{2-\\frac{\\sin t}{t}-\\cos t}{t^2} = \\lim_{t\\to 0}\\frac{2t-\\sin t-t\\cos t}{t^3}.$$方法一（泰勒展开）：$\\sin t=t-\\frac{t^3}{6}+o(t^3)$，$t\\cos t=t(1-\\frac{t^2}{2}+o(t^2))=t-\\frac{t^3}{2}+o(t^3)$，分子 $=\\left(\\frac{1}{6}+\\frac{1}{2}\\right)t^3+o(t^3)=\\frac{2}{3}t^3+o(t^3)$，故极限为 $\\frac{2}{3}$。<br>方法二（拆分）：$\\lim\\limits_{t\\to 0}\\left[\\frac{t-\\sin t}{t^3}+\\frac{1-\\cos t}{t^2}\\right]=\\frac{1}{6}+\\frac{1}{2}=\\frac{2}{3}$。",
    keyPoint: "倒代换 $t=1/x$ + 拆分常用极限 $\\frac{t-\\sin t}{t^3}\\to\\frac{1}{6}$ 与 $\\frac{1-\\cos t}{t^2}\\to\\frac{1}{2}$，又快又准！"
  },
  {
    id: 46, sec: 2, typeId: 13, page: 12, kind: "solve", diff: 2, tags: ["高频必考"],
    prompt: "已知实数 $a,b$ 满足 $\\lim\\limits_{x\\to +\\infty}\\left[(ax+b)e^{\\frac{1}{x}}-x\\right]=2$，求 $a,b$。",
    answer: "$a=1,\\; b=1$",
    hint: "把 $e^{1/x}$ 写成 $1+\\frac{1}{x}+o(\\frac{1}{x})$ 展开整理，让 $x$ 的一次项系数为 $0$、常数项为 $2$。",
    solution: "当 $x\\to +\\infty$ 时，$\\frac{1}{x}\\to 0$，故 $e^{\\frac{1}{x}}=1+\\frac{1}{x}+o\\!\\left(\\frac{1}{x}\\right)$。代入得：$$(ax+b)\\left(1+\\frac{1}{x}+o\\!\\left(\\frac{1}{x}\\right)\\right)-x = (a-1)x + (a+b) + o(1).$$（也可将原式写成 $x\\left[a\\left(e^{1/x}-1\\right)+(a-1)\\right]+be^{1/x}$。）<br>要使极限为有限常数 $2$，必须：$$\\begin{cases} a-1=0, \\\\ a+b=2, \\end{cases} \\implies a=1,\\; b=1.$$",
    keyPoint: "“渐近线型”求参题：$x\\to +\\infty$ 时一次项必须抵消，剩余常数项即极限值。"
  },
  {
    id: 47, sec: 2, typeId: 14, page: 12, kind: "solve", diff: 2, tags: ["经典母题", "高频必考"],
    prompt: "求极限 $\\lim\\limits_{x\\to 1}\\left(\\dfrac{x}{x-1}-\\dfrac{1}{\\ln x}\\right)$。",
    answer: "$\\dfrac{1}{2}$",
    hint: "通分变成 $\\frac{0}{0}$ 型，连续用两次洛必达法则！",
    solution: "通分得 $\\frac{0}{0}$ 型，用洛必达法则：$$\\lim_{x\\to 1}\\frac{x\\ln x - x + 1}{(x-1)\\ln x} \\stackrel{\\text{L'H}}{=} \\lim_{x\\to 1}\\frac{\\ln x + 1 - 1}{\\ln x + \\frac{x-1}{x}} = \\lim_{x\\to 1}\\frac{x\\ln x}{x\\ln x + x - 1} \\stackrel{\\text{L'H}}{=} \\lim_{x\\to 1}\\frac{\\ln x + 1}{\\ln x + 2} = \\frac{1}{2}.$$",
    keyPoint: "“$\\infty-\\infty$”标准动作：通分 $\\to$ 等价代换/洛必达。"
  },
  {
    id: 48, sec: 2, typeId: 14, page: 13, kind: "fill", diff: 2, tags: ["高频必考"],
    prompt: "极限 $\\lim\\limits_{x\\to 0}\\left(\\dfrac{1}{x^2}-\\dfrac{1}{x\\tan x}\\right)=$ ______。",
    answer: "$\\dfrac{1}{3}$",
    hint: "通分后分母 $x^2\\tan x\\sim x^3$，分子 $\\tan x - x\\sim\\frac{1}{3}x^3$！",
    solution: "通分：$$\\lim_{x\\to 0}\\frac{\\tan x - x}{x^2\\tan x} = \\lim_{x\\to 0}\\frac{\\tan x - x}{x^3} \\stackrel{\\text{L'H}}{=} \\lim_{x\\to 0}\\frac{\\sec^2 x - 1}{3x^2} = \\lim_{x\\to 0}\\frac{\\tan^2 x}{3x^2} = \\frac{1}{3}.$$",
    keyPoint: "记熟 $\\tan x - x\\sim\\frac{1}{3}x^3$，这类题 3 秒出答案。"
  },
  {
    id: 49, sec: 2, typeId: 14, page: 13, kind: "solve", diff: 3, tags: ["高频必考"],
    prompt: "求极限 $\\lim\\limits_{x\\to 0}\\left[\\dfrac{a}{x}-\\left(\\dfrac{1}{x^2}-a^2\\right)\\ln(1+ax)\\right]\\,(a\\neq 0)$。",
    answer: "$\\dfrac{a^2}{2}$",
    hint: "先拆出 $a^2\\ln(1+ax)\\to 0$，只算 $\\lim\\limits_{x\\to 0}\\dfrac{ax-\\ln(1+ax)}{x^2}$！",
    solution: "展开括号：$$\\lim_{x\\to 0}\\left[\\frac{ax-\\ln(1+ax)}{x^2} + a^2\\ln(1+ax)\\right].$$因为 $\\lim\\limits_{x\\to 0}a^2\\ln(1+ax)=0$，而第一项为 $\\frac{0}{0}$ 型，用洛必达法则（或等价 $u-\\ln(1+u)\\sim\\frac{1}{2}u^2$）：$$\\lim_{x\\to 0}\\frac{ax-\\ln(1+ax)}{x^2} \\stackrel{\\text{L'H}}{=} \\lim_{x\\to 0}\\frac{a-\\frac{a}{1+ax}}{2x} = \\lim_{x\\to 0}\\frac{a^2 x}{2x(1+ax)} = \\frac{a^2}{2}.$$",
    keyPoint: "先剥离确定极限为 $0$ 的项，化简后再洛必达能省一半计算量！"
  },
  {
    id: 50, sec: 2, typeId: 15, page: 13, kind: "solve", diff: 2, tags: ["高频必考"],
    prompt: "求极限 $\\lim\\limits_{x\\to +\\infty}\\left(\\cos\\dfrac{a}{x}+k\\sin\\dfrac{a}{x}\\right)^x\\,(a,k\\neq 0)$。",
    answer: "$e^{ak}$",
    hint: "套 $1^\\infty$ 公式：算 $\\lim\\limits_{x\\to +\\infty}x\\left(\\cos\\frac{a}{x}-1+k\\sin\\frac{a}{x}\\right)$。",
    solution: "记 $L=\\lim\\limits_{x\\to +\\infty}x\\ln\\left(\\cos\\frac{a}{x}+k\\sin\\frac{a}{x}\\right)=\\lim\\limits_{x\\to +\\infty}x\\left(\\cos\\frac{a}{x}-1+k\\sin\\frac{a}{x}\\right)$。令 $t=\\frac{1}{x}\\to 0^+$：$$L = \\lim_{t\\to 0^+}\\frac{\\cos(at)-1+k\\sin(at)}{t} = \\lim_{t\\to 0^+}\\left[-\\frac{\\frac{1}{2}a^2 t^2}{t} + k\\frac{at}{t}\\right] = 0 + ak = ak.$$故原极限 $= e^{ak}$。",
    keyPoint: "在 $1^\\infty$ 型里，$\\cos(at)-1$ 是二阶无穷小，除以 $t$ 后直接归零！"
  },
  {
    id: 51, sec: 2, typeId: 15, page: 13, kind: "fill", diff: 2, tags: ["高频必考"],
    prompt: "极限 $\\lim\\limits_{x\\to 0}\\left[2-\\dfrac{\\ln(1+x)}{x}\\right]^{\\frac{1}{x}}=$ ______。",
    answer: "$e^{\\frac{1}{2}}$（即 $\\sqrt{e}$）",
    hint: "底数减 1 得到 $1-\\frac{\\ln(1+x)}{x}=\\frac{x-\\ln(1+x)}{x}$。",
    solution: "为“$1^\\infty$”型，指数极限为：$$\\lim_{x\\to 0}\\frac{1}{x}\\left(1-\\frac{\\ln(1+x)}{x}\\right) = \\lim_{x\\to 0}\\frac{x-\\ln(1+x)}{x^2} \\stackrel{\\text{L'H}}{=} \\lim_{x\\to 0}\\frac{1-\\frac{1}{1+x}}{2x} = \\frac{1}{2}.$$故原极限 $= e^{\\frac{1}{2}} = \\sqrt{e}$。",
    keyPoint: "常用二阶公式 $x-\\ln(1+x)\\sim\\frac{1}{2}x^2$，一定要背熟。"
  },
  {
    id: 52, sec: 2, typeId: 15, page: 13, kind: "solve", diff: 3, tags: ["技巧题", "高频必考"],
    prompt: "求极限 $\\lim\\limits_{x\\to 0}(\\cos 2x + 2x\\sin x)^{\\frac{1}{x^4}}$。",
    answer: "$e^{\\frac{1}{3}}$",
    hint: "这里分母是 $x^4$，需要展开到 $x^4$ 项！用泰勒公式（或连用洛必达）。",
    solution: "为“$1^\\infty$”型，指数部分为 $\\lim\\limits_{x\\to 0}\\dfrac{\\cos 2x + 2x\\sin x - 1}{x^4}$。<br>用泰勒展开到 $x^4$ 项：$$\\cos 2x = 1 - \\frac{(2x)^2}{2!} + \\frac{(2x)^4}{4!} + o(x^4) = 1 - 2x^2 + \\frac{2}{3}x^4 + o(x^4),$$$$2x\\sin x = 2x\\left(x - \\frac{x^3}{6} + o(x^3)\\right) = 2x^2 - \\frac{1}{3}x^4 + o(x^4).$$相加减 $1$ 得分子 $= \\left(\\frac{2}{3}-\\frac{1}{3}\\right)x^4 + o(x^4) = \\frac{1}{3}x^4 + o(x^4)$。<br>因此指数极限 $= \\frac{1}{3}$，原极限 $= e^{\\frac{1}{3}}$。",
    keyPoint: "注意 $x^2$ 项正好完全抵消（$-2x^2+2x^2=0$），泰勒公式比连求四次导数快十倍！"
  },
  {
    id: 53, sec: 2, typeId: 15, page: 13, kind: "solve", diff: 3, tags: ["技巧题", "经典母题"],
    prompt: "求极限 $\\lim\\limits_{x\\to +\\infty}\\left(x^{\\frac{1}{x}}-1\\right)^{\\frac{1}{\\ln x}}$。",
    answer: "$e^{-1}$（即 $\\dfrac{1}{e}$）",
    hint: "这是“$0^0$”型！取对数变成 $\\dfrac{\\ln(e^{\\frac{\\ln x}{x}}-1)}{\\ln x}$，注意 $e^u-1\\sim u$。",
    solution: "取对数：$$\\ln L = \\lim_{x\\to +\\infty}\\frac{\\ln\\left(x^{\\frac{1}{x}}-1\\right)}{\\ln x} = \\lim_{x\\to +\\infty}\\frac{\\ln\\left(e^{\\frac{\\ln x}{x}}-1\\right)}{\\ln x}.$$因为 $x\\to +\\infty$ 时 $\\frac{\\ln x}{x}\\to 0^+$，故 $e^{\\frac{\\ln x}{x}}-1 = \\frac{\\ln x}{x}(1+o(1))$，取对数：$$\\ln\\left(e^{\\frac{\\ln x}{x}}-1\\right) = \\ln(\\ln x) - \\ln x + o(1).$$于是：$$\\ln L = \\lim_{x\\to +\\infty}\\frac{\\ln(\\ln x)-\\ln x+o(1)}{\\ln x} = 0 - 1 + 0 = -1,$$故原极限 $L = e^{-1} = \\dfrac{1}{e}$。",
    keyPoint: "$\ln(A\\cdot B)=\\ln A+\\ln B$ 拆对数后，主项 $-\\ln x/\\ln x=-1$ 一眼看穿！"
  },
  {
    id: 54, sec: 2, typeId: 15, page: 13, kind: "solve", diff: 2, tags: ["高频必考"],
    prompt: "求极限 $\\lim\\limits_{x\\to 0}\\left[\\dfrac{\\ln(1+x)}{x}\\right]^{\\frac{1}{e^x-1}}$。",
    answer: "$e^{-\\frac{1}{2}}$（即 $\\dfrac{1}{\\sqrt{e}}$）",
    hint: "套 $1^\\infty$ 公式，分母 $e^x-1\\sim x$，化成 $\\lim\\limits_{x\\to 0}\\dfrac{\\ln(1+x)-x}{x^2}$！",
    solution: "为“$1^\\infty$”型，指数部分为：$$\\lim_{x\\to 0}\\frac{1}{e^x-1}\\left(\\frac{\\ln(1+x)}{x}-1\\right) = \\lim_{x\\to 0}\\frac{\\ln(1+x)-x}{x(e^x-1)} = \\lim_{x\\to 0}\\frac{\\ln(1+x)-x}{x^2} = -\\frac{1}{2}.$$故原极限 $= e^{-\\frac{1}{2}}$。",
    keyPoint: "又用到 $\\ln(1+x)-x\\sim -\\frac{1}{2}x^2$，和第 51 题是孪生兄弟！"
  },
  {
    id: 55, sec: 2, typeId: 15, page: 13, kind: "fill", diff: 2, tags: ["高频必考"],
    prompt: "极限 $\\lim\\limits_{x\\to\\frac{\\pi}{4}}(\\tan x)^{\\frac{1}{\\cos x-\\sin x}}=$ ______。",
    answer: "$e^{-\\sqrt{2}}$",
    hint: "用 $1^\\infty$ 公式：$\\dfrac{\\tan x - 1}{\\cos x - \\sin x} = \\dfrac{\\sin x - \\cos x}{\\cos x(\\cos x - \\sin x)} = -\\dfrac{1}{\\cos x}$！",
    solution: "为“$1^\\infty$”型，指数部分：$$\\lim_{x\\to\\frac{\\pi}{4}}\\frac{\\tan x - 1}{\\cos x - \\sin x} = \\lim_{x\\to\\frac{\\pi}{4}}\\frac{\\sin x - \\cos x}{\\cos x(\\cos x - \\sin x)} = \\lim_{x\\to\\frac{\\pi}{4}}\\left(-\\frac{1}{\\cos x}\\right) = -\\sqrt{2}.$$故原极限 $= e^{-\\sqrt{2}}$。",
    keyPoint: "先别急着求导，三角恒等约分 $\\frac{\\sin x-\\cos x}{\\cos x-\\sin x}=-1$ 直接秒杀！"
  },
  {
    id: 56, sec: 2, typeId: 15, page: 13, kind: "mcq", diff: 2, tags: ["高频必考", "经典母题"],
    prompt: "若 $\\lim\\limits_{x\\to 0}(e^x+ax^2+bx)^{\\frac{1}{x^2}}=1$，则（　）。",
    options: [
      { key: "A", text: "$a=\\frac{1}{2},\\,b=-1$" },
      { key: "B", text: "$a=-\\frac{1}{2},\\,b=-1$" },
      { key: "C", text: "$a=\\frac{1}{2},\\,b=1$" },
      { key: "D", text: "$a=-\\frac{1}{2},\\,b=1$" }
    ],
    answer: "B",
    hint: "极限为 $1=e^0$ 等价于 $\\lim\\limits_{x\\to 0}\\dfrac{e^x+ax^2+bx-1}{x^2}=0$！把 $e^x$ 展开到 $x^2$。",
    solution: "由 $1^\\infty$ 公式，原极限为 $1=e^0$ 等价于：$$\\lim_{x\\to 0}\\frac{e^x+ax^2+bx-1}{x^2} = 0.$$因为 $e^x = 1 + x + \\frac{1}{2}x^2 + o(x^2)$，代入分子得：$$(1+b)x + \\left(a+\\frac{1}{2}\\right)x^2 + o(x^2).$$要使除以 $x^2$ 的极限为 $0$，须 $1+b=0$ 且 $a+\\frac{1}{2}=0$，即 $a=-\\frac{1}{2},\\,b=-1$。故选 **B**。",
    keyPoint: "记住 $e^x=1+x+\\frac{x^2}{2}+o(x^2)$，比用两次洛必达快得多。"
  },
  {
    id: 57, sec: 2, typeId: 16, page: 14, kind: "solve", diff: 1, tags: ["高频必考"],
    prompt: "求极限 $\\lim\\limits_{x\\to 0}\\dfrac{1}{x}\\left(\\dfrac{1}{\\sin x}-\\dfrac{1}{\\tan x}\\right)$。",
    answer: "$\\dfrac{1}{2}$",
    hint: "括号里通分得 $\\dfrac{1-\\cos x}{\\sin x}$！",
    solution: "通分整理：$$\\lim_{x\\to 0}\\frac{1}{x}\\cdot\\frac{1-\\cos x}{\\sin x} = \\lim_{x\\to 0}\\frac{\\frac{1}{2}x^2}{x\\cdot x} = \\frac{1}{2}.$$",
    keyPoint: "三角分式先通分/化切为弦，再等价替换。"
  },
  {
    id: 58, sec: 2, typeId: 16, page: 14, kind: "fill", diff: 1, tags: ["经典母题"],
    prompt: "极限 $\\lim\\limits_{x\\to 0^+}x\\ln x=$ ______。",
    answer: "$0$",
    hint: "把 $x$ 放到分母变成 $\\frac{\\ln x}{1/x}$ 后用洛必达法则！",
    solution: "化为 $\\frac{\\infty}{\\infty}$ 型：$$\\lim_{x\\to 0^+}\\frac{\\ln x}{\\frac{1}{x}} \\stackrel{\\text{L'H}}{=} \\lim_{x\\to 0^+}\\frac{\\frac{1}{x}}{-\\frac{1}{x^2}} = \\lim_{x\\to 0^+}(-x) = 0.$$",
    keyPoint: "必背结论：对任何 $\\alpha>0$，$\\lim_{x\\to 0^+}x^\\alpha\\ln x = 0$（幂函数比对数跑得快！）。"
  },
  {
    id: 59, sec: 2, typeId: 16, page: 14, kind: "fill", diff: 2, tags: ["高频必考"],
    prompt: "极限 $\\lim\\limits_{x\\to +\\infty}x^2[\\arctan(x+1)-\\arctan x]=$ ______。",
    answer: "$1$",
    hint: "方法一：化为 $\\frac{\\arctan(x+1)-\\arctan x}{1/x^2}$ 用洛必达；方法二：用拉格朗日中值定理！",
    solution: "化为 $\\frac{0}{0}$ 型并应用洛必达法则：$$\\lim_{x\\to +\\infty}\\frac{\\arctan(x+1)-\\arctan x}{x^{-2}} \\stackrel{\\text{L'H}}{=} \\lim_{x\\to +\\infty}\\frac{\\frac{1}{1+(x+1)^2}-\\frac{1}{1+x^2}}{-2x^{-3}} = \\lim_{x\\to +\\infty}\\frac{x^3[-(2x+1)]}{-2(1+x^2)[1+(x+1)^2]} = \\lim_{x\\to +\\infty}\\frac{2x^4+x^3}{2x^4+\\cdots} = 1.$$（亦可用拉格朗日中值定理：$x^2\\cdot\\frac{1}{1+\\xi^2}\\to 1$，$x\\lt \\xi\\lt x+1$。）",
    keyPoint: "看到 $f(x+1)-f(x)$ 配 $x^2$，既可下放洛必达，也可用拉格朗日中值定理秒杀！"
  },

  // ===== 第二节 七、利用导数定义求极限 [60]-[63] =====
  {
    id: 60, sec: 2, typeId: 28, page: 14, kind: "mcq", diff: 1, tags: ["高频必考"],
    prompt: "若函数 $f(x)$ 在 $x=1$ 处连续，且 $\\lim\\limits_{x\\to 1}\\dfrac{f(x)}{x-1}=2$，则 $\\lim\\limits_{x\\to 0}\\dfrac{f(1-2x)}{x}=$（　）。",
    options: [
      { key: "A", text: "$-4$" },
      { key: "B", text: "$-1$" },
      { key: "C", text: "$1$" },
      { key: "D", text: "$4$" }
    ],
    answer: "A",
    hint: "由连续与分母趋于 $0$ 得 $f(1)=0$，因此 $f'(1)=2$；再凑导数定义！",
    solution: "因 $\\lim\\limits_{x\\to 1}\\frac{f(x)}{x-1}=2$ 且 $f$ 在 $x=1$ 连续，故 $f(1)=\\lim\\limits_{x\\to 1}f(x)=0$，且 $$f'(1)=\\lim_{x\\to 1}\\frac{f(x)-f(1)}{x-1}=2.$$于是 $$\\lim_{x\\to 0}\\frac{f(1-2x)}{x} = -2\\lim_{x\\to 0}\\frac{f(1-2x)-f(1)}{-2x} = -2f'(1) = -4.$$故选 **A**。",
    keyPoint: "凑导数定义一定要核对增量系数：这里分子增量是 $-2x$，所以前面乘 $-2$。"
  },
  {
    id: 61, sec: 2, typeId: 28, page: 14, kind: "fill", diff: 1, tags: ["高频必考"],
    prompt: "已知函数 $f(x)$ 在 $x=0$ 处可导，且 $f'(0)=2$，则 $\\lim\\limits_{x\\to 0}\\dfrac{f(x)-f(0)}{\\sqrt{1+x}-1}=$ ______。",
    answer: "$4$",
    hint: "利用等价无穷小 $\\sqrt{1+x}-1\\sim\\frac{1}{2}x$（或有理化）！",
    solution: "$$\\lim_{x\\to 0}\\frac{f(x)-f(0)}{\\sqrt{1+x}-1} = \\lim_{x\\to 0}\\frac{f(x)-f(0)}{x}\\cdot\\frac{x}{\\sqrt{1+x}-1} = f'(0)\\cdot\\lim_{x\\to 0}(\\sqrt{1+x}+1) = 2\\times 2 = 4.$$",
    keyPoint: "凑出标准差商 $\\frac{f(x)-f(0)}{x}$ 后再处理分母等价无穷小。"
  },
  {
    id: 62, sec: 2, typeId: 28, page: 14, kind: "mcq", diff: 2, tags: ["高频必考"],
    prompt: "$y=f(x)$ 由参数方程 $\\begin{cases} x=1+t^3, \\\\ y=e^{t^2} \\end{cases}$ 确定，则 $\\lim\\limits_{x\\to +\\infty}x\\left[f\\!\\left(2+\\dfrac{2}{x}\\right)-f(2)\\right]=$（　）。",
    options: [
      { key: "A", text: "$2e$" },
      { key: "B", text: "$\\dfrac{4}{3}e$" },
      { key: "C", text: "$\\dfrac{2}{3}e$" },
      { key: "D", text: "$\\dfrac{e}{3}$" }
    ],
    answer: "B",
    hint: "先令 $h=\\frac{2}{x}\\to 0$ 识别出极限 $=2f'(2)$，再由 $x=2\\Rightarrow t=1$ 用参数方程求导！",
    solution: "令 $h=\\frac{2}{x}$，当 $x\\to +\\infty$ 时 $h\\to 0$：$$\\lim_{x\\to +\\infty}x\\left[f\\!\\left(2+\\frac{2}{x}\\right)-f(2)\\right] = 2\\lim_{h\\to 0}\\frac{f(2+h)-f(2)}{h} = 2f'(2).$$由参数方程，当 $x=2$ 时 $1+t^3=2\\Rightarrow t=1$。故 $$f'(2) = \\left.\\frac{dy/dt}{dx/dt}\\right|_{t=1} = \\left.\\frac{2te^{t^2}}{3t^2}\\right|_{t=1} = \\frac{2e}{3}.$$所以原极限 $= 2\\times\\frac{2e}{3} = \\frac{4}{3}e$，故选 **B**。",
    keyPoint: "参数方程求导在某点取值时，别忘了先反解出对应的参数 $t$ 值！"
  },
  {
    id: 63, sec: 2, typeId: 28, page: 14, kind: "mcq", diff: 3, tags: ["易错陷阱", "高频必考"],
    prompt: "设函数 $f(x)$ 在区间 $(-1,1)$ 内有定义，且 $\\lim\\limits_{x\\to 0}f(x)=0$，则（　）。",
    options: [
      { key: "A", text: "当 $\\lim\\limits_{x\\to 0}\\dfrac{f(x)}{\\sqrt{|x|}}=0$ 时，$f(x)$ 在 $x=0$ 处可导" },
      { key: "B", text: "当 $\\lim\\limits_{x\\to 0}\\dfrac{f(x)}{\\sqrt{x^2}}=0$ 时，$f(x)$ 在 $x=0$ 处可导" },
      { key: "C", text: "当 $f(x)$ 在 $x=0$ 处可导时，$\\lim\\limits_{x\\to 0}\\dfrac{f(x)}{\\sqrt{|x|}}=0$" },
      { key: "D", text: "当 $f(x)$ 在 $x=0$ 处可导时，$\\lim\\limits_{x\\to 0}\\dfrac{f(x)}{\\sqrt{x^2}}=0$" }
    ],
    answer: "C",
    hint: "大坑！题目只给了 $\\lim_{x\\to 0}f(x)=0$，**没给 $f(0)=0$**！只有假设“可导”才能推出连续即 $f(0)=0$。",
    solution: "• A、B 错：题设未给出 $f(0)=0$。取 $f(x)=\\begin{cases}0,& x\\neq 0\\\\1,& x=0\\end{cases}$，满足 A、B 的条件，但 $f$ 在 $x=0$ 不连续，故不可导。<br>• C 正确：若 $f$ 在 $x=0$ 可导，则必在 $x=0$ 连续，故 $f(0)=\\lim\\limits_{x\\to 0}f(x)=0$。于是 $$\\lim_{x\\to 0}\\frac{f(x)}{\\sqrt{|x|}} = \\lim_{x\\to 0}\\frac{f(x)-f(0)}{x}\\cdot\\frac{x}{\\sqrt{|x|}} = f'(0)\\cdot 0 = 0.$$<br>• D 错：反例 $f(x)=x$，此时 $\\frac{x}{|x|}$ 在 $x\\to 0$ 时左右极限为 $\\pm 1$，极限不存在。<br>故选 **C**。",
    keyPoint: "看到题设只给 $\\lim f(x)=0$ 而没给 $f(0)=0$ 时，先警惕“可去间断点”反例！"
  },

  // ===== 第三节 无穷小和无穷大 [64]-[80] =====
  {
    id: 64, sec: 3, typeId: 17, page: 16, kind: "mcq", diff: 1, tags: ["高频必考"],
    prompt: "函数 $f(x)=x\\sin x$（　）。",
    options: [
      { key: "A", text: "当 $x\\to\\infty$ 时为无穷大" },
      { key: "B", text: "在 $(-\\infty,+\\infty)$ 内有界" },
      { key: "C", text: "在 $(-\\infty,+\\infty)$ 内无界" },
      { key: "D", text: "当 $x\\to\\infty$ 时有有限极限" }
    ],
    answer: "C",
    hint: "对比两串点：$x_k = 2k\\pi+\\frac{\\pi}{2}$ 与 $y_k = k\\pi$！",
    solution: "取 $x_k=2k\\pi+\\frac{\\pi}{2}\\to +\\infty$，则 $f(x_k)=2k\\pi+\\frac{\\pi}{2}\\to +\\infty$，故函数在 $(-\\infty,+\\infty)$ 内**无界**；<br>再取 $y_k=k\\pi\\to +\\infty$，则 $f(y_k)=0$，故它**不是** $x\\to\\infty$ 时的无穷大，也不存在有限极限。故选 **C**。",
    keyPoint: "无穷大 $\\Rightarrow$ 必无界，但无界 $\\nRightarrow$ 无穷大！$x\\sin x$ 是教科书级反例。"
  },
  {
    id: 65, sec: 3, typeId: 17, page: 16, kind: "mcq", diff: 1, tags: ["高频必考", "经典母题"],
    prompt: "当 $x\\to 0$ 时，变量 $\\dfrac{1}{x^2}\\sin\\dfrac{1}{x}$ 是（　）。",
    options: [
      { key: "A", text: "无穷小" },
      { key: "B", text: "无穷大" },
      { key: "C", text: "有界的，但不是无穷小量" },
      { key: "D", text: "无界的，但不是无穷大" }
    ],
    answer: "D",
    hint: "与第 64 题完全同源（倒代换 $t=1/x$），取两列点趋于 $0$ 检验。",
    solution: "取 $x_k = \\frac{1}{2k\\pi+\\frac{\\pi}{2}}\\to 0$，函数值 $=\\left(2k\\pi+\\frac{\\pi}{2}\\right)^2\\to +\\infty$，故**无界**；<br>再取 $y_k = \\frac{1}{k\\pi}\\to 0$，函数值 $=0$，故**不是无穷大**。<br>选 **D**。",
    keyPoint: "无界但非无穷大：存在一列趋于 $\\infty$，同时存在另一列保持为 $0$（或有界）。"
  },
  {
    id: 66, sec: 3, typeId: 17, page: 16, kind: "mcq", diff: 2, tags: ["易错陷阱"],
    prompt: "设数列 $x_n$ 与 $y_n$ 满足 $\\lim\\limits_{n\\to\\infty}x_n y_n = 0$，则下列正确的是（　）。",
    options: [
      { key: "A", text: "若 $x_n$ 发散，则 $y_n$ 必发散" },
      { key: "B", text: "若 $x_n$ 无界，则 $y_n$ 必有界" },
      { key: "C", text: "若 $x_n$ 有界，则 $y_n$ 必为无穷小" },
      { key: "D", text: "若 $\\dfrac{1}{x_n}$ 为无穷小，则 $y_n$ 必为无穷小" }
    ],
    answer: "D",
    hint: "把 $\\frac{1}{x_n}$ 乘到 $x_n y_n$ 上！两个无穷小之积仍是无穷小！",
    solution: "A 反例：$x_n=(-1)^n,\\,y_n=0$；<br>B 反例：$x_{2k}=k,\\,x_{2k-1}=0$，同时 $y_{2k}=0,\\,y_{2k-1}=k$，两者都无界但 $x_n y_n\\equiv 0$；<br>C 反例：$x_n\\equiv 0,\\,y_n\\equiv 1$；<br>D 正确：由 $y_n = (x_n y_n)\\cdot\\frac{1}{x_n}$，已知 $\\lim x_n y_n=0$ 且 $\\lim\\frac{1}{x_n}=0$，两个无穷小之积必为无穷小，故 $\\lim y_n=0$。选 **D**。",
    keyPoint: "遇到恒等变形 $y_n=(x_n y_n)\\cdot\\frac{1}{x_n}$，直接用无穷小乘法法则一步证完。"
  },
  {
    id: 67, sec: 3, typeId: 18, page: 16, kind: "solve", diff: 2, tags: ["高频必考"],
    prompt: "设 $\\lim\\limits_{x\\to 0}\\dfrac{\\ln\\!\\left(1+\\frac{f(x)}{\\sin x}\\right)}{a^x-1}=A\\;(a>0,a\\neq 1)$，求 $\\lim\\limits_{x\\to 0}\\dfrac{f(x)}{x^2}$。",
    answer: "$A\\ln a$",
    hint: "利用极限与无穷小的关系：分子 $= (A+\\alpha)(a^x-1)\\to 0$，再用 $\\ln(1+u)\\sim u$！",
    solution: "由极限与无穷小的关系，存在 $\\alpha(x)\\to 0\\,(x\\to 0)$ 使 $$\\ln\\!\\left(1+\\frac{f(x)}{\\sin x}\\right) = (A+\\alpha)(a^x-1).$$因 $x\\to 0$ 时 $a^x-1\\to 0$，故 $\\ln\\!\\left(1+\\frac{f(x)}{\\sin x}\\right)\\to 0$，从而 $\\frac{f(x)}{\\sin x}\\to 0$。<br>于是 $\\frac{f(x)}{\\sin x}\\sim\\ln\\!\\left(1+\\frac{f(x)}{\\sin x}\\right)$，故：$$\\lim_{x\\to 0}\\frac{f(x)}{x^2} = \\lim_{x\\to 0}\\frac{f(x)}{\\sin x}\\cdot\\frac{\\sin x}{x}\\cdot\\frac{1}{x} = \\lim_{x\\to 0}\\frac{\\ln\\!\\left(1+\\frac{f(x)}{\\sin x}\\right)}{a^x-1}\\cdot\\frac{a^x-1}{x}\\cdot\\frac{\\sin x}{x} = A\\cdot\\ln a\\cdot 1 = A\\ln a.$$",
    keyPoint: "等价代换 $\\ln(1+u)\\sim u$ 前，务必先说明 $u=\\frac{f(x)}{\\sin x}\\to 0$，写证明/解答题才能拿满分！"
  },
  {
    id: 68, sec: 3, typeId: 19, page: 16, kind: "mcq", diff: 2, tags: ["高频必考"],
    prompt: "设 $a_1=x(\\cos\\sqrt{x}-1)$，$a_2=\\sqrt{x}\\ln(1+\\sqrt[3]{x})$，$a_3=\\sqrt[3]{x+1}-1$。当 $x\\to 0^+$ 时，以上 3 个无穷小量按照**从低阶到高阶**的排序是（　）。",
    options: [
      { key: "A", text: "$a_1,\\,a_2,\\,a_3$" },
      { key: "B", text: "$a_2,\\,a_3,\\,a_1$" },
      { key: "C", text: "$a_2,\\,a_1,\\,a_3$" },
      { key: "D", text: "$a_3,\\,a_2,\\,a_1$" }
    ],
    answer: "B",
    hint: "把三个都等价成 $c\\cdot x^k$，**指数 $k$ 越小越低阶，越大越高阶**！",
    solution: "当 $x\\to 0^+$ 时：<br>• $a_1 = x(\\cos\\sqrt{x}-1) \\sim x\\left(-\\frac{1}{2}x\\right) = -\\frac{1}{2}x^2$（$2$ 阶）；<br>• $a_2 = \\sqrt{x}\\ln(1+\\sqrt[3]{x}) \\sim x^{\\frac{1}{2}}\\cdot x^{\\frac{1}{3}} = x^{\\frac{5}{6}}$（$\\frac{5}{6}$ 阶）；<br>• $a_3 = (1+x)^{\\frac{1}{3}}-1 \\sim \\frac{1}{3}x$（$1$ 阶）。<br>因为 $\\frac{5}{6} \\lt  1 \\lt  2$，所以从低阶到高阶排序为 $a_2,\\,a_3,\\,a_1$，选 **B**。",
    keyPoint: "千万看清题目问的是“从低到高”还是“从高到低”！"
  },
  {
    id: 69, sec: 3, typeId: 19, page: 16, kind: "mcq", diff: 2, tags: ["高频必考"],
    prompt: "当 $x\\to 0$ 时，$e^{x\\cos x^2}-e^x$ 与 $x^n$ 是同阶无穷小，则 $n=$（　）。",
    options: [
      { key: "A", text: "$5$" },
      { key: "B", text: "$4$" },
      { key: "C", text: "$\\dfrac{5}{2}$" },
      { key: "D", text: "$2$" }
    ],
    answer: "A",
    hint: "先提取公因子 $e^x$！然后 $e^u-1\\sim u$、$\\cos x^2 - 1\\sim -\\frac{1}{2}(x^2)^2$！",
    solution: "提取公因子 $e^x$：$$e^{x\\cos x^2}-e^x = e^x\\left[e^{x(\\cos x^2-1)}-1\\right] \\sim 1\\cdot x(\\cos x^2-1) \\sim x\\cdot\\left(-\\frac{1}{2}x^4\\right) = -\\frac{1}{2}x^5.$$故 $n=5$，选 **A**。",
    keyPoint: "遇 $e^A - e^B$ 永远先提公因子 $e^B(e^{A-B}-1) \\sim e^B(A-B)$！"
  },
  {
    id: 70, sec: 3, typeId: 19, page: 16, kind: "mcq", diff: 1, tags: ["高频必考"],
    prompt: "当 $x\\to 0$ 时，下列 4 个无穷小量中比其他 3 个更高阶的无穷小量是（　）。",
    options: [
      { key: "A", text: "$\\ln(1+x)$" },
      { key: "B", text: "$e^x-1$" },
      { key: "C", text: "$\\tan x-\\sin x$" },
      { key: "D", text: "$1-\\cos x$" }
    ],
    answer: "C",
    hint: "直接写阶数：A(1阶)、B(1阶)、C(3阶)、D(2阶)。",
    solution: "• $\\ln(1+x)\\sim x$（$1$ 阶）；<br>• $e^x-1\\sim x$（$1$ 阶）；<br>• $\\tan x-\\sin x = \\tan x(1-\\cos x) \\sim x\\cdot\\frac{1}{2}x^2 = \\frac{1}{2}x^3$（$3$ 阶）；<br>• $1-\\cos x\\sim\\frac{1}{2}x^2$（$2$ 阶）。<br>故选 **C**。",
    keyPoint: "秒背：$\\tan x-\\sin x\\sim\\frac{1}{2}x^3$，是高频三阶无穷小。"
  },
  {
    id: 71, sec: 3, typeId: 19, page: 17, kind: "mcq", diff: 1, tags: ["高频必考"],
    prompt: "当 $x\\to 0$ 时，$x-\\tan x$ 与 $x^k$ 是同阶无穷小，则 $k=$（　）。",
    options: [
      { key: "A", text: "$1$" },
      { key: "B", text: "$2$" },
      { key: "C", text: "$3$" },
      { key: "D", text: "$4$" }
    ],
    answer: "C",
    hint: "背过的三阶等价：$x-\\tan x\\sim -\\frac{1}{3}x^3$（也可用洛必达检验）。",
    solution: "由 $\\tan x = x + \\frac{1}{3}x^3 + o(x^3)$，得 $x-\\tan x = -\\frac{1}{3}x^3 + o(x^3)$，与 $x^3$ 同阶，故 $k=3$，选 **C**。",
    keyPoint: "对比记忆：$\\tan x-x\\sim\\frac{1}{3}x^3$，$x-\\sin x\\sim\\frac{1}{6}x^3$，$\\tan x-\\sin x\\sim\\frac{1}{2}x^3$。"
  },
  {
    id: 72, sec: 3, typeId: 19, page: 17, kind: "mcq", diff: 1, tags: ["高频必考"],
    prompt: "设 $p(x)=a+bx+cx^2+dx^3$。当 $x\\to 0$ 时，$p(x)-\\tan x$ 是比 $x^3$ 高阶的无穷小，则下列选项中**错误**的是（　）。",
    options: [
      { key: "A", text: "$a=0$" },
      { key: "B", text: "$b=1$" },
      { key: "C", text: "$c=0$" },
      { key: "D", text: "$d=\\dfrac{1}{6}$" }
    ],
    answer: "D",
    hint: "$p(x)$ 就是 $\\tan x$ 的 3 阶麦克劳林多项式！对比 $\\tan x = x + \\frac{1}{3}x^3 + o(x^3)$。",
    solution: "因为 $\\tan x = x + \\frac{1}{3}x^3 + o(x^3)$，要使 $p(x)-\\tan x = o(x^3)$，必须 $a=0,\\,b=1,\\,c=0,\\,d=\\frac{1}{3}$。故错误的是 **D**（$\\frac{1}{6}$ 是 $\\sin x$ 展开系数符号变正后的数）。",
    keyPoint: "记住 $\\sin x$ 是 $-\\frac{1}{6}x^3$，$\\tan x$ 是 $+\\frac{1}{3}x^3$，别记混！"
  },
  {
    id: 73, sec: 3, typeId: 19, page: 17, kind: "mcq", diff: 2, tags: ["高频必考"],
    prompt: "当 $x\\to 0$ 时，$(1-\\cos x)\\ln(1+x^2)$ 是比 $x\\sin x^n$ 高阶的无穷小，而 $x\\sin x^n$ 是比 $(e^{x^2}-1)$ 高阶的无穷小，则正整数 $n=$（　）。",
    options: [
      { key: "A", text: "$1$" },
      { key: "B", text: "$2$" },
      { key: "C", text: "$3$" },
      { key: "D", text: "$4$" }
    ],
    answer: "B",
    hint: "把三者的阶数写出来夹在中间：$2 \\lt  n+1 \\lt  4$！",
    solution: "当 $x\\to 0$ 时：<br>• $(1-\\cos x)\\ln(1+x^2) \\sim \\frac{1}{2}x^2\\cdot x^2 = \\frac{1}{2}x^4$（$4$ 阶）；<br>• $x\\sin x^n \\sim x\\cdot x^n = x^{n+1}$（$n+1$ 阶）；<br>• $e^{x^2}-1 \\sim x^2$（$2$ 阶）。<br>由题意得 $4 > n+1 > 2 \\Rightarrow 1 \\lt  n \\lt  3$。因 $n$ 为正整数，故 $n=2$，选 **B**。",
    keyPoint: "阶数比较直接变成不等式，3 秒搞定。"
  },
  {
    id: 74, sec: 3, typeId: 19, page: 17, kind: "mcq", diff: 2, tags: ["高频必考"],
    prompt: "当 $x\\to 0^+$ 时，若 $\\ln^\\alpha(1+2x)$，$(1-\\cos x)^{\\frac{1}{\\alpha}}$ 均是比 $x$ 高阶的无穷小，则 $\\alpha$ 的取值范围是（　）。",
    options: [
      { key: "A", text: "$(2,+\\infty)$" },
      { key: "B", text: "$(1,2)$" },
      { key: "C", text: "$\\left(\\frac{1}{2},1\\right)$" },
      { key: "D", text: "$\\left(0,\\frac{1}{2}\\right)$" }
    ],
    answer: "B",
    hint: "分别算两个的阶数都大于 $1$：$\\alpha > 1$ 且 $\\frac{2}{\\alpha} > 1$。",
    solution: "当 $x\\to 0^+$ 时：<br>• $\\ln^\\alpha(1+2x) \\sim (2x)^\\alpha$，比 $x$ 高阶 $\\iff \\alpha > 1$；<br>• $(1-\\cos x)^{\\frac{1}{\\alpha}} \\sim \\left(\\frac{x^2}{2}\\right)^{\\frac{1}{\\alpha}} = 2^{-\\frac{1}{\\alpha}} x^{\\frac{2}{\\alpha}}$，比 $x$ 高阶 $\\iff \\frac{2}{\\alpha} > 1 \\iff 0 \\lt  \\alpha \\lt  2$。<br>取交集得 $1 \\lt  \\alpha \\lt  2$，选 **B**。",
    keyPoint: "注意 $x\\to 0^+$ 保证了非整数次幂 $(2x)^\\alpha$ 有定义。"
  },
  {
    id: 75, sec: 3, typeId: 19, page: 17, kind: "mcq", diff: 2, tags: [],
    prompt: "设 $\\cos x - 1 = x\\sin\\alpha(x)$，其中 $|\\alpha(x)|\\lt \\dfrac{\\pi}{2}$，则当 $x\\to 0$ 时，$\\alpha(x)$ 是（　）。",
    options: [
      { key: "A", text: "比 $x$ 高阶的无穷小" },
      { key: "B", text: "比 $x$ 低阶的无穷小" },
      { key: "C", text: "与 $x$ 同阶但不等价的无穷小" },
      { key: "D", text: "与 $x$ 等价的无穷小" }
    ],
    answer: "C",
    hint: "解出 $\\sin\\alpha(x) = \\frac{\\cos x - 1}{x} \\sim -\\frac{1}{2}x$，因为 $|\\alpha|\\lt \\frac{\\pi}{2}$ 故 $\\alpha(x)=\\arcsin\\!\\left(\\frac{\\cos x-1}{x}\\right)\\sim -\\frac{1}{2}x$！",
    solution: "由题意 $\\sin\\alpha(x)=\\dfrac{\\cos x-1}{x}\\to 0$。因 $|\\alpha(x)|\\lt \\frac{\\pi}{2}$，故 $\\alpha(x)=\\arcsin\\!\\left(\\frac{\\cos x-1}{x}\\right)\\to 0$，且 $$\\lim_{x\\to 0}\\frac{\\alpha(x)}{x} = \\lim_{x\\to 0}\\frac{\\arcsin\\!\\left(\\frac{\\cos x-1}{x}\\right)}{\\frac{\\cos x-1}{x}}\\cdot\\frac{\\cos x-1}{x^2} = 1\\cdot\\left(-\\frac{1}{2}\\right) = -\\frac{1}{2}.$$比值为非零常数且不等于 $1$，故为**与 $x$ 同阶但不等价的无穷小**，选 **C**。",
    keyPoint: "条件 $|\\alpha(x)|\\lt \\frac{\\pi}{2}$ 的作用是保证反三角函数 $\\arcsin$ 单值成立。"
  },
  {
    id: 76, sec: 3, typeId: 19, page: 17, kind: "fill", diff: 2, tags: ["高频必考"],
    prompt: "当 $x\\to 0$ 时，函数 $f(x)=ax+bx^2+\\ln(1+x)$ 与 $g(x)=e^{x^2}-\\cos x$ 是等价无穷小，则 $ab=$ ______。",
    answer: "$-2$",
    hint: "展开到 $x^2$ 项：$g(x)=\\frac{3}{2}x^2+o(x^2)$，$f(x)=(a+1)x+(b-\\frac{1}{2})x^2+o(x^2)$。",
    solution: "当 $x\\to 0$ 时：$$g(x) = (e^{x^2}-1)+(1-\\cos x) = x^2 + \\frac{1}{2}x^2 + o(x^2) = \\frac{3}{2}x^2 + o(x^2),$$$$f(x) = ax + bx^2 + \\left(x - \\frac{1}{2}x^2 + o(x^2)\\right) = (a+1)x + \\left(b-\\frac{1}{2}\\right)x^2 + o(x^2).$$由 $\\lim\\limits_{x\\to 0}\\frac{f(x)}{g(x)}=1$ 得：$$\\begin{cases} a+1=0, \\\\ b-\\frac{1}{2}=\\frac{3}{2}, \\end{cases} \\implies a=-1,\\; b=2.$$故 $ab = -2$。",
    keyPoint: "注意 $g(x)=e^{x^2}-\\cos x$ 拆成 $(e^{x^2}-1)+(1-\\cos x)$，一眼得 $\\frac{3}{2}x^2$！"
  },
  {
    id: 77, sec: 3, typeId: 19, page: 17, kind: "solve", diff: 3, tags: ["经典母题", "技巧题"],
    prompt: "已知 $a,b$ 为常数，若 $\\left(1+\\dfrac{1}{n}\\right)^n - e$ 与 $\\dfrac{b}{n^a}$ 在 $n\\to\\infty$ 时是等价无穷小，求 $a,b$。",
    answer: "$a=1,\\; b=-\\dfrac{e}{2}$",
    hint: "提取 $e$ 写成 $e\\left[e^{n\\ln(1+1/n)-1}-1\\right]$，用 $\\ln(1+t)=t-\\frac{t^2}{2}+o(t^2)$！",
    solution: "当 $n\\to\\infty$ 时，记 $t=\\frac{1}{n}\\to 0^+$：$$\\left(1+\\frac{1}{n}\\right)^n - e = e\\left[e^{n\\ln\\left(1+\\frac{1}{n}\\right)-1}-1\\right].$$因为 $n\\ln\\left(1+\\frac{1}{n}\\right)-1 = n\\left(\\frac{1}{n}-\\frac{1}{2n^2}+o\\!\\left(\\frac{1}{n^2}\\right)\\right)-1 = -\\frac{1}{2n}+o\\!\\left(\\frac{1}{n}\\right)\\to 0$，利用 $e^u-1\\sim u$ 得：$$\\left(1+\\frac{1}{n}\\right)^n - e \\sim e\\left(-\\frac{1}{2n}\\right) = -\\frac{e}{2n}.$$与 $\\frac{b}{n^a}$ 等价，故 $a=1,\\; b=-\\dfrac{e}{2}$。",
    keyPoint: "超经典结论：$\\left(1+\\frac{1}{n}\\right)^n$ 从下方趋近 $e$，误差主项恰好是 $-\\dfrac{e}{2n}$！"
  },
  {
    id: 78, sec: 3, typeId: 19, page: 17, kind: "fill", diff: 2, tags: ["高频必考", "技巧题"],
    prompt: "当 $x\\to 0$ 时，$\\displaystyle\\int_0^x \\dfrac{(1+t^2)\\sin t^2}{1+\\cos t^2}\\,dt$ 与 $x^k$ 是同阶无穷小，则 $k=$ ______。",
    answer: "$3$",
    hint: "秒杀口诀：被积函数 $\\sim \\frac{1}{2}t^2$，积分一次指数加 $1$ 变成 $\\frac{1}{6}x^3$！（也可用洛必达求导验证）",
    solution: "用洛必达法则求极限：$$\\lim_{x\\to 0}\\frac{\\int_0^x \\frac{(1+t^2)\\sin t^2}{1+\\cos t^2}\\,dt}{x^k} \\stackrel{\\text{L'H}}{=} \\lim_{x\\to 0}\\frac{(1+x^2)\\sin x^2}{(1+\\cos x^2)\\cdot kx^{k-1}} = \\lim_{x\\to 0}\\frac{1\\cdot x^2}{2\\cdot kx^{k-1}} = \\lim_{x\\to 0}\\frac{x^{3-k}}{2k}.$$要使该极限为非零常数，必有 $3-k=0$，即 $k=3$（此时极限值为 $\\frac{1}{6}$）。",
    keyPoint: "变上限积分定阶公式：若 $f(t)\\sim c t^m$，则 $\\int_0^x f(t)\\,dt\\sim\\frac{c}{m+1}x^{m+1}$。"
  },
  {
    id: 79, sec: 3, typeId: 19, page: 17, kind: "mcq", diff: 2, tags: ["易错陷阱", "高频必考"],
    prompt: "当 $x\\to 0$ 时，$\\alpha(x),\\beta(x)$ 是非零无穷小量，给出以下四个命题：<br>① 若 $\\alpha(x)\\sim\\beta(x)$，则 $\\alpha^2(x)\\sim\\beta^2(x)$；<br>② 若 $\\alpha^2(x)\\sim\\beta^2(x)$，则 $\\alpha(x)\\sim\\beta(x)$；<br>③ 若 $\\alpha(x)\\sim\\beta(x)$，则 $\\alpha(x)-\\beta(x)=o(\\alpha(x))$；<br>④ 若 $\\alpha(x)-\\beta(x)=o(\\alpha(x))$，则 $\\alpha(x)\\sim\\beta(x)$。<br>其中所有真命题的序号是（　）。",
    options: [
      { key: "A", text: "①②" },
      { key: "B", text: "①④" },
      { key: "C", text: "①③④" },
      { key: "D", text: "②③④" }
    ],
    answer: "C",
    hint: "检查 ②：平方会丢掉正负号！令 $\\alpha(x)=x,\\,\\beta(x)=-x$！",
    solution: "• ① 真：$\\lim\\frac{\\alpha^2}{\\beta^2}=\\left(\\lim\\frac{\\alpha}{\\beta}\\right)^2=1^2=1$；<br>• ② 假：反例 $\\alpha(x)=x,\\,\\beta(x)=-x$，则 $\\alpha^2=\\beta^2$ 等价，但 $\\frac{\\alpha}{\\beta}=-1\\neq 1$；<br>• ③ 真：$\\lim\\frac{\\alpha-\\beta}{\\alpha}=1-\\lim\\frac{\\beta}{\\alpha}=1-1=0$，故 $\\alpha-\\beta=o(\\alpha)$；<br>• ④ 真：由 $\\lim\\frac{\\alpha-\\beta}{\\alpha}=0$ 得 $\\lim\\frac{\\beta}{\\alpha}=1$，即 $\\alpha\\sim\\beta$。<br>故真命题为 ①③④，选 **C**。",
    keyPoint: "③④ 合并就是等价无穷小的黄金充要条件：$\\alpha\\sim\\beta\\iff\\alpha-\\beta=o(\\alpha)$。"
  },
  {
    id: 80, sec: 3, typeId: 19, page: 17, kind: "mcq", diff: 3, tags: ["技巧题", "经典母题"],
    prompt: "已知 $\\{x_n\\},\\{y_n\\}$ 满足：$x_1=y_1=\\dfrac{1}{2}$，$x_{n+1}=\\sin x_n$，$y_{n+1}=y_n^2\\,(n=1,2,\\cdots)$，则当 $n\\to\\infty$ 时（　）。",
    options: [
      { key: "A", text: "$x_n$ 是 $y_n$ 的高阶无穷小" },
      { key: "B", text: "$y_n$ 是 $x_n$ 的高阶无穷小" },
      { key: "C", text: "$x_n$ 与 $y_n$ 是等价无穷小" },
      { key: "D", text: "$x_n$ 与 $y_n$ 是同阶但不等价的无穷小" }
    ],
    answer: "B",
    hint: "构造商数列 $z_n = \\dfrac{y_n}{x_n}$，计算相邻项之比 $\\dfrac{z_{n+1}}{z_n}$！",
    solution: "易知 $0 \\lt  x_{n+1} = \\sin x_n \\lt  x_n$ 且 $0 \\lt  y_{n+1} = y_n^2 \\lt  y_n$，由单调有界准则得 $\\lim\\limits_{n\\to\\infty}x_n = \\lim\\limits_{n\\to\\infty}y_n = 0$。<br>考察比值 $z_n = \\dfrac{y_n}{x_n} > 0$：$$\\frac{z_{n+1}}{z_n} = \\frac{y_{n+1}/x_{n+1}}{y_n/x_n} = \\frac{y_n^2}{y_n}\\cdot\\frac{x_n}{\\sin x_n} = y_n\\cdot\\frac{x_n}{\\sin x_n} \\xrightarrow{n\\to\\infty} 0\\cdot 1 = 0.$$由比值判别（或 $n$ 充分大后 $z_{n+1} \\lt  \\frac{1}{2}z_n$），知 $\\lim\\limits_{n\\to\\infty}z_n = \\lim\\limits_{n\\to\\infty}\\frac{y_n}{x_n} = 0$。<br>故 $y_n$ 是 $x_n$ 的高阶无穷小，选 **B**。",
    keyPoint: "直觉也很清楚：$y_n = (1/2)^{2^{n-1}}$ 双指数级衰减，远快于 $x_{n+1}=\\sin x_n$（约 $n^{-1/2}$）。"
  },

  // ===== 第四节 连续与间断 [81]-[104] =====
  {
    id: 81, sec: 4, typeId: 20, page: 19, kind: "fill", diff: 1, tags: ["高频必考"],
    prompt: "设 $f(x)$ 在 $x=2$ 处连续，且 $\\lim\\limits_{x\\to 2}\\dfrac{f(x)-3}{x-2}$ 存在，则 $f(2)=$ ______。",
    answer: "$3$",
    hint: "分母趋于 $0$ 而分式极限存在，分子极限必为 $0$；再加上“连续”就把极限值转成函数值！",
    solution: "因 $\\lim\\limits_{x\\to 2}\\frac{f(x)-3}{x-2}$ 存在且分母 $x-2\\to 0$，故 $$\\lim_{x\\to 2}[f(x)-3] = \\lim_{x\\to 2}\\left(\\frac{f(x)-3}{x-2}\\cdot(x-2)\\right) = 0 \\implies \\lim_{x\\to 2}f(x)=3.$$又 $f(x)$ 在 $x=2$ 处连续，所以 $f(2)=\\lim\\limits_{x\\to 2}f(x)=3$。",
    keyPoint: "注意对比第 26 题：这一题多给了“连续”两个字，所以能直接得出 $f(2)=3$。"
  },
  {
    id: 82, sec: 4, typeId: 21, page: 19, kind: "solve", diff: 1, tags: ["高频必考"],
    prompt: "讨论 $f(x)=\\begin{cases} \\dfrac{x}{1+e^{\\frac{1}{x}}}, & x\\neq 0, \\\\ 0, & x=0 \\end{cases}$ 的连续性。",
    answer: "在 $(-\\infty,+\\infty)$ 上处处连续",
    hint: "$x\\neq 0$ 由初等函数连续性直接得出；只需在 $x=0$ 分别算左、右极限并与 $f(0)=0$ 比较。",
    solution: "当 $x\\neq 0$ 时，$f(x)$ 是初等函数且分母 $1+e^{1/x}>0$，故在 $(-\\infty,0)$ 与 $(0,+\\infty)$ 内均连续。<br>在 $x=0$ 处：<br>• 左极限：$\\lim\\limits_{x\\to 0^-}\\dfrac{x}{1+e^{1/x}} = \\dfrac{0}{1+0} = 0$；<br>• 右极限：$\\lim\\limits_{x\\to 0^+}\\dfrac{x}{1+e^{1/x}} = \\dfrac{0}{+\\infty} = 0$。<br>因 $\\lim\\limits_{x\\to 0^-}f(x)=\\lim\\limits_{x\\to 0^+}f(x)=f(0)=0$，故 $f(x)$ 在 $x=0$ 处也连续。<br>综上，$f(x)$ 在 $(-\\infty,+\\infty)$ 上处处连续。",
    keyPoint: "解答题标准书写：先说明非分段点连续，再在分段点算左极限、右极限、函数值三者相等。"
  },
  {
    id: 83, sec: 4, typeId: 21, page: 19, kind: "solve", diff: 1, tags: ["高频必考"],
    prompt: "若 $f(x)=\\begin{cases} e^{\\frac{1}{x}}, & x\\lt 0, \\\\ 3x, & 0\\le x\\lt 1, \\\\ e^{2ax}-e^{ax}+1, & x\\ge 1 \\end{cases}$ 在 $x=1$ 处连续，求 $a$ 的值。",
    answer: "$a = \\ln 2$",
    hint: "只关注 $x=1$ 处：左极限 $=3$，右极限 $=$ 函数值 $= e^{2a}-e^a+1$，解关于 $e^a$ 的二次方程！",
    solution: "由在 $x=1$ 处连续，须有 $\\lim\\limits_{x\\to 1^-}f(x)=\\lim\\limits_{x\\to 1^+}f(x)=f(1)$：<br>• $\\lim\\limits_{x\\to 1^-}f(x) = \\lim\\limits_{x\\to 1^-}3x = 3$；<br>• $\\lim\\limits_{x\\to 1^+}f(x) = f(1) = e^{2a}-e^a+1$。<br>于是 $e^{2a}-e^a+1=3 \\Rightarrow e^{2a}-e^a-2=0 \\Rightarrow (e^a-2)(e^a+1)=0$。<br>因为 $e^a>0$，舍去 $e^a=-1$，得 $e^a=2$，即 $a=\\ln 2$。",
    keyPoint: "别忘了检验根的正负：$e^a>0$，所以只能取 $e^a=2$。"
  },
  {
    id: 84, sec: 4, typeId: 21, page: 19, kind: "mcq", diff: 1, tags: ["高频必考"],
    prompt: "若函数 $f(x)=\\begin{cases} \\dfrac{1-\\cos\\sqrt{x}}{ax}, & x>0, \\\\ b, & x\\le 0 \\end{cases}$ 在 $x=0$ 处连续，则（　）。",
    options: [
      { key: "A", text: "$ab=\\dfrac{1}{2}$" },
      { key: "B", text: "$ab=-\\dfrac{1}{2}$" },
      { key: "C", text: "$ab=0$" },
      { key: "D", text: "$ab=2$" }
    ],
    answer: "A",
    hint: "算右极限：$\\frac{1-\\cos\\sqrt{x}}{ax}\\sim\\frac{x/2}{ax}=\\frac{1}{2a}$，令其等于 $b$！",
    solution: "函数在 $x=0$ 处左极限 $=f(0)=b$；右极限为：$$\\lim_{x\\to 0^+}\\frac{1-\\cos\\sqrt{x}}{ax} = \\lim_{x\\to 0^+}\\frac{\\frac{1}{2}(\\sqrt{x})^2}{ax} = \\frac{1}{2a}.$$由连续性知 $\\frac{1}{2a}=b$，即 $ab=\\dfrac{1}{2}$。故选 **A**。",
    keyPoint: "等价无穷小 $1-\\cos\\sqrt{x}\\sim\\frac{1}{2}x$ 一步到位。"
  },
  {
    id: 85, sec: 4, typeId: 21, page: 19, kind: "mcq", diff: 2, tags: ["高频必考", "易错陷阱"],
    prompt: "若函数 $f(x)=\\begin{cases} e^{\\frac{a}{x}}, & x\\lt 0, \\\\ 0, & x=0, \\\\ \\dfrac{\\sin x}{x^a}, & x>0 \\end{cases}$ 在 $(-\\infty,+\\infty)$ 内处处连续，则常数 $a$ 的取值范围是（　）。",
    options: [
      { key: "A", text: "$(-\\infty,0)$" },
      { key: "B", text: "$(0,+\\infty)$" },
      { key: "C", text: "$(0,1)$" },
      { key: "D", text: "$(1,+\\infty)$" }
    ],
    answer: "C",
    hint: "左右极限必须**同时等于 $0$**！左极限 $e^{a/x}\\to 0$ 要 $a>0$；右极限 $\\frac{\\sin x}{x^a}\\sim x^{1-a}\\to 0$ 要 $1-a>0$。",
    solution: "只需保证在 $x=0$ 处连续：<br>• 左极限 $\\lim\\limits_{x\\to 0^-}e^{\\frac{a}{x}} = 0 \\iff$ 当 $x\\to 0^-$ 时 $\\frac{a}{x}\\to -\\infty \\iff a>0$；<br>• 右极限 $\\lim\\limits_{x\\to 0^+}\\frac{\\sin x}{x^a} = \\lim\\limits_{x\\to 0^+}x^{1-a} = 0 \\iff 1-a>0 \\iff a\\lt 1$。<br>综上，$0 \\lt  a \\lt  1$，故选 **C**。",
    keyPoint: "两边各自给一个严格不等式，交集刚好开区间 $(0,1)$（端点 $a=0$ 或 $1$ 时极限为 $1\\neq 0$）。"
  },
  {
    id: 86, sec: 4, typeId: 21, page: 19, kind: "mcq", diff: 2, tags: ["高频必考"],
    prompt: "设函数 $f(x)=\\begin{cases} -1, & x\\lt 0, \\\\ 1, & x\\ge 0, \\end{cases}$ $g(x)=\\begin{cases} 2-ax, & x\\le -1, \\\\ x, & -1\\lt x\\lt 0, \\\\ x-b, & x\\ge 0, \\end{cases}$ 若 $f(x)+g(x)$ 在 $\\mathbf{R}$ 上连续，则（　）。",
    options: [
      { key: "A", text: "$a=3,\\,b=1$" },
      { key: "B", text: "$a=3,\\,b=2$" },
      { key: "C", text: "$a=-3,\\,b=1$" },
      { key: "D", text: "$a=-3,\\,b=2$" }
    ],
    answer: "D",
    hint: "把 $h(x)=f(x)+g(x)$ 按三段 $(-\\infty,-1],\\,(-1,0),\\,[0,+\\infty)$ 写出来，分别在 $x=-1$ 和 $x=0$ 处衔接！",
    solution: "写出和函数：$$h(x)=f(x)+g(x)=\\begin{cases} 1-ax, & x\\le -1, \\\\ x-1, & -1\\lt x\\lt 0, \\\\ x-b+1, & x\\ge 0. \\end{cases}$$• 在 $x=-1$ 处连续：$h(-1^-)=1+a = h(-1^+)=-2 \\implies a=-3$；<br>• 在 $x=0$ 处连续：$h(0^-)=-1 = h(0^+)=1-b \\implies b=2$。<br>故选 **D**。",
    keyPoint: "两个不连续函数的和完全可能连续，关键是把各分段区间对齐相加。"
  },
  {
    id: 87, sec: 4, typeId: 21, page: 20, kind: "mcq", diff: 2, tags: ["易错陷阱", "高频必考"],
    prompt: "设函数 $f(x)=\\lim\\limits_{n\\to\\infty}\\dfrac{1+x}{1+nx^{2n}}$，则 $f(x)$（　）。",
    options: [
      { key: "A", text: "在 $x=1,\\,x=-1$ 处均连续" },
      { key: "B", text: "在 $x=1$ 处连续，$x=-1$ 处不连续" },
      { key: "C", text: "在 $x=1,\\,x=-1$ 处都不连续" },
      { key: "D", text: "在 $x=1$ 处不连续，$x=-1$ 处连续" }
    ],
    answer: "D",
    hint: "按 $|x|\\lt 1,\\,x=1,\\,x=-1,\\,|x|>1$ 四种情况先求出 $f(x)$ 的分段表达式！",
    solution: "先求极限得 $f(x)$：$$f(x) = \\begin{cases} 0, & |x|>1, \\\\ 0, & x=1\\;\\left(\\lim\\frac{2}{1+n}=0\\right), \\\\ 0, & x=-1, \\\\ 1+x, & |x|\\lt 1. \\end{cases}$$• 在 $x=1$ 处：$f(1^-)=2\\neq f(1^+)=0=f(1)$，**不连续**（跳跃间断点）；<br>• 在 $x=-1$ 处：$f(-1^-)=0=f(-1^+)=f(-1)=0$，**连续**！<br>故选 **D**。",
    keyPoint: "注意 $x=-1$ 时分子 $1+x=0$ 正好把两边的台阶平滑接上了！"
  },
  {
    id: 88, sec: 4, typeId: 22, page: 20, kind: "fill", diff: 1, tags: ["高频必考"],
    prompt: "若 $f(x)=\\begin{cases} \\dfrac{\\sin 2x+e^{2ax}-1}{x}, & x\\neq 0, \\\\ a, & x=0 \\end{cases}$ 在 $(-\\infty,+\\infty)$ 上连续，则 $a=$ ______。",
    answer: "$-2$",
    hint: "注意等式是 $2+2a = a$，不是 $2+2a = 0$！",
    solution: "由在 $x=0$ 处连续，有：$$\\lim_{x\\to 0}\\frac{\\sin 2x+e^{2ax}-1}{x} \\stackrel{\\text{L'H}}{=} \\lim_{x\\to 0}(2\\cos 2x + 2ae^{2ax}) = 2 + 2a = f(0) = a.$$解得 $a = -2$。",
    keyPoint: "解方程别忘了右边是 $f(0)=a$ 而不是 $0$！"
  },
  {
    id: 89, sec: 4, typeId: 22, page: 20, kind: "fill", diff: 2, tags: ["高频必考"],
    prompt: "若 $f(x)=\\begin{cases} (\\cos x)^{x^{-2}}, & x\\neq 0, \\\\ a, & x=0 \\end{cases}$ 在 $x=0$ 处连续，则 $a=$ ______。",
    answer: "$e^{-\\frac{1}{2}}$（即 $\\dfrac{1}{\\sqrt{e}}$）",
    hint: "算 $\\lim_{x\\to 0}(\\cos x)^{1/x^2}$，“$1^\\infty$”型！",
    solution: "由连续性知：$$a = \\lim_{x\\to 0}(\\cos x)^{\\frac{1}{x^2}} = \\exp\\!\\left(\\lim_{x\\to 0}\\frac{\\ln\\cos x}{x^2}\\right) \\stackrel{\\text{L'H}}{=} \\exp\\!\\left(\\lim_{x\\to 0}\\frac{-\\tan x}{2x}\\right) = e^{-\\frac{1}{2}}.$$（亦可直接用 $\\cos x - 1\\sim -\\frac{1}{2}x^2$ 秒杀。）",
    keyPoint: "高频结论：$\\lim_{x\\to 0}(\\cos x)^{1/x^2} = e^{-1/2}$。"
  },
  {
    id: 90, sec: 4, typeId: 23, page: 21, kind: "mcq", diff: 2, tags: ["高频必考", "经典母题"],
    prompt: "设函数 $f(x)=\\dfrac{1}{e^{\\frac{x}{x-1}}-1}$，则（　）。",
    options: [
      { key: "A", text: "$x=0,\\,x=1$ 都是 $f(x)$ 的第一类间断点" },
      { key: "B", text: "$x=0,\\,x=1$ 都是 $f(x)$ 的第二类间断点" },
      { key: "C", text: "$x=0$ 是 $f(x)$ 的第一类间断点，$x=1$ 是 $f(x)$ 的第二类间断点" },
      { key: "D", text: "$x=0$ 是 $f(x)$ 的第二类间断点，$x=1$ 是 $f(x)$ 的第一类间断点" }
    ],
    answer: "D",
    hint: "分别看 $x\\to 0$ 和 $x\\to 1^\\pm$！可去「图像实验室」直接看这题的真实图像！",
    solution: "无定义点为 $x=0$ 和 $x=1$：<br>• $x\\to 0$ 时，$\\frac{x}{x-1}\\to 0$，$e^{\\frac{x}{x-1}}-1\\to 0$，故 $f(x)\\to\\infty$，因此 $x=0$ 是**无穷间断点（第二类）**；<br>• $x\\to 1^-$ 时，$\\frac{x}{x-1}\\to -\\infty$，$e^{\\frac{x}{x-1}}\\to 0$，故 $f(1^-)=\\frac{1}{0-1}=-1$；<br>• $x\\to 1^+$ 时，$\\frac{x}{x-1}\\to +\\infty$，$e^{\\frac{x}{x-1}}\\to +\\infty$，故 $f(1^+)=0$。<br>左右极限都存在但不相等，故 $x=1$ 是**跳跃间断点（第一类）**。选 **D**。",
    keyPoint: "看到 $e^{1/(x-1)}$ 在分母位置时反而往往把 $\\infty$ 压成有限常数，变成**第一类跳跃间断点**！"
  },
  {
    id: 91, sec: 4, typeId: 23, page: 21, kind: "mcq", diff: 2, tags: ["易错陷阱", "高频必考"],
    prompt: "设函数 $f(x)=\\dfrac{\\ln|x|}{|x-1|}\\sin x$，则 $f(x)$ 有（　）。",
    options: [
      { key: "A", text: "$1$ 个可去间断点，$1$ 个跳跃间断点" },
      { key: "B", text: "$1$ 个可去间断点，$1$ 个无穷间断点" },
      { key: "C", text: "$2$ 个跳跃间断点" },
      { key: "D", text: "$2$ 个无穷间断点" }
    ],
    answer: "A",
    hint: "别被 $x=0$ 的 $\\ln|x|$ 吓到！后面乘了 $\\sin x$（$x\\ln|x|\\to 0$）！而 $x=1$ 处 $\\ln|x|\\sim x-1$ 遇到 $|x-1|$！",
    solution: "无定义点为 $x=0$ 和 $x=1$：<br>• 在 $x=0$ 处：$\\lim\\limits_{x\\to 0}\\frac{\\ln|x|}{|x-1|}\\sin x = \\lim\\limits_{x\\to 0}\\frac{x\\ln|x|}{|x-1|}\\cdot\\frac{\\sin x}{x} = 0\\cdot 1 = 0$，极限存在，故为**可去间断点**；<br>• 在 $x=1$ 处：因为 $\\ln x = \\ln[1+(x-1)]\\sim x-1$，故 $$\\lim_{x\\to 1^-}\\frac{\\ln|x|}{|x-1|}\\sin x = \\lim_{x\\to 1^-}\\frac{x-1}{-(x-1)}\\sin 1 = -\\sin 1,$$$$\\lim_{x\\to 1^+}\\frac{\\ln|x|}{|x-1|}\\sin x = \\lim_{x\\to 1^+}\\frac{x-1}{x-1}\\sin 1 = \\sin 1.$$左右极限存在不等，故为**跳跃间断点**。选 **A**。",
    keyPoint: "一题同时考了两个高频技巧：$x\\ln|x|\\to 0$ 与 $\\frac{x-1}{|x-1|}=\\operatorname{sgn}(x-1)$！"
  },
  {
    id: 92, sec: 4, typeId: 23, page: 21, kind: "mcq", diff: 3, tags: ["高频必考"],
    prompt: "函数 $f(x)=|x|^{\\frac{1}{(1-x)(x-2)}}$ 的第一类间断点的个数为（　）。",
    options: [
      { key: "A", text: "$3$" },
      { key: "B", text: "$2$" },
      { key: "C", text: "$1$" },
      { key: "D", text: "$0$" }
    ],
    answer: "C",
    hint: "候选间断点 $x=0,1,2$，分别算极限（$x=1,2$ 取对数）。",
    solution: "无定义点为 $x=0,1,2$：<br>• $x=0$：指数 $\\to -\\frac{1}{2}$，故 $|x|^{-1/2}\\to +\\infty$，**无穷间断点（第二类）**；<br>• $x=1$：取对数 $\\lim\\limits_{x\\to 1}\\frac{\\ln|x|}{(1-x)(x-2)} = \\lim\\limits_{x\\to 1}\\frac{x-1}{-(x-1)(x-2)} = 1$，故 $\\lim\\limits_{x\\to 1}f(x)=e$，**可去间断点（第一类）**；<br>• $x=2$：$\\ln|x|\\to\\ln 2>0$，而 $(1-x)(x-2)\\to 0$（左正右负），故 $\\lim\\limits_{x\\to 2^-}f(x)=+\\infty$、$\\lim\\limits_{x\\to 2^+}f(x)=0$，**无穷间断点（第二类）**。<br>仅 $x=1$ 是第一类间断点，共 $1$ 个，选 **C**。",
    keyPoint: "幂指函数的间断点判定：取对数 $\\ln f(x)$ 最清晰！"
  },
  {
    id: 93, sec: 4, typeId: 23, page: 21, kind: "mcq", diff: 2, tags: ["高频必考", "经典母题"],
    prompt: "函数 $f(x)=\\dfrac{e^{\\frac{1}{x-1}}\\ln|1+x|}{(e^x-1)(x-2)}$ 的第二类间断点的个数为（　）。",
    options: [
      { key: "A", text: "$1$" },
      { key: "B", text: "$2$" },
      { key: "C", text: "$3$" },
      { key: "D", text: "$4$" }
    ],
    answer: "C",
    hint: "四个无定义点：$x=-1,0,1,2$，逐一核查！",
    solution: "四个间断点：<br>• $x=-1$：$\\ln|1+x|\\to -\\infty$，其余因子有限非零，故 $f(x)\\to\\infty$，**第二类（无穷）**；<br>• $x=0$：$\\frac{\\ln|1+x|}{e^x-1}\\to 1$，故 $\\lim\\limits_{x\\to 0}f(x)=\\frac{e^{-1}}{-2}=-\\frac{1}{2e}$，**第一类（可去）**；<br>• $x=1$：$x\\to 1^-$ 时 $e^{1/(x-1)}\\to 0$（左极限 $0$）；$x\\to 1^+$ 时 $e^{1/(x-1)}\\to +\\infty$，其余因子 $\\frac{\\ln 2}{(e-1)(-1)}\\neq 0$（右极限 $-\\infty$），**第二类（无穷）**；<br>• $x=2$：分母 $x-2\\to 0$，分子 $e\\ln 3\\neq 0$，故 $f(x)\\to\\infty$，**第二类（无穷）**。<br>共 $3$ 个第二类间断点，选 **C**。",
    keyPoint: "只要左、右极限中**至少有一个**不存在（包括趋于 $\\infty$），就是第二类间断点！"
  },
  {
    id: 94, sec: 4, typeId: 23, page: 21, kind: "mcq", diff: 2, tags: ["易错陷阱", "高频必考"],
    prompt: "函数 $f(x)=\\dfrac{x^2-x}{x^2-1}\\sqrt{1+\\dfrac{1}{x^2}}$ 的无穷间断点的个数为（　）。",
    options: [
      { key: "A", text: "$0$" },
      { key: "B", text: "$1$" },
      { key: "C", text: "$2$" },
      { key: "D", text: "$3$" }
    ],
    answer: "B",
    hint: "别忘了 $x=0$ 处 $\\sqrt{1/x^2}=\\frac{1}{|x|}$ 会与分子的 $x$ 约成 $\\frac{x}{|x|}$！",
    solution: "无定义点为 $x=-1,0,1$。化简（$x\\neq -1,0,1$）：$$f(x) = \\frac{x(x-1)}{(x-1)(x+1)}\\cdot\\frac{\\sqrt{x^2+1}}{|x|} = \\frac{x}{|x|}\\cdot\\frac{\\sqrt{x^2+1}}{x+1}.$$逐点判断：<br>• $x=0$：$f(0^-)=-1,\\,f(0^+)=1$，**跳跃间断点**（第一类）；<br>• $x=1$：$\\lim\\limits_{x\\to 1}f(x)=\\frac{\\sqrt{2}}{2}$，**可去间断点**（第一类）；<br>• $x=-1$：分母 $x+1\\to 0$，分子趋于 $-\\sqrt{2}\\neq 0$，故 $f(x)\\to\\infty$，**无穷间断点**（第二类）。<br>仅 $1$ 个无穷间断点，选 **B**。",
    keyPoint: "一定要把 $\\sqrt{1+1/x^2}$ 拆成 $\\frac{\\sqrt{x^2+1}}{|x|}$，否则会误判 $x=0$！"
  },
  {
    id: 95, sec: 4, typeId: 23, page: 21, kind: "mcq", diff: 2, tags: ["高频必考"],
    prompt: "函数 $f(x)=\\lim\\limits_{t\\to 0}\\left(1+\\dfrac{\\sin t}{x}\\right)^{\\frac{x^2}{t}}$ 在 $(-\\infty,+\\infty)$ 内（　）。",
    options: [
      { key: "A", text: "连续" },
      { key: "B", text: "有可去间断点" },
      { key: "C", text: "有跳跃间断点" },
      { key: "D", text: "有无穷间断点" }
    ],
    answer: "B",
    hint: "先求 $t\\to 0$ 的极限得到 $f(x)=e^x$，但别忘了 $x=0$ 时原式分母为零无定义！",
    solution: "当 $x\\neq 0$ 时，是 $t\\to 0$ 的“$1^\\infty$”型极限：$$f(x) = \\exp\\!\\left(\\lim_{t\\to 0}\\frac{\\sin t}{x}\\cdot\\frac{x^2}{t}\\right) = e^x.$$而当 $x=0$ 时，原表达式 $\\frac{\\sin t}{x}$ 无意义，即 $f(0)$ 无定义。<br>由于 $\\lim\\limits_{x\\to 0}f(x)=\\lim\\limits_{x\\to 0}e^x=1$ 存在但 $f(0)$ 无定义，故 $x=0$ 是**可去间断点**。选 **B**。",
    keyPoint: "由极限定义的函数，求完极限后**务必回头检查原式分母是否为零**！"
  },
  {
    id: 96, sec: 4, typeId: 23, page: 21, kind: "mcq", diff: 1, tags: ["高频必考"],
    prompt: "设函数 $f(x)=\\lim\\limits_{n\\to\\infty}\\dfrac{1+x}{1+x^{2n}}$，讨论函数 $f(x)$ 的间断点，其结论为（　）。",
    options: [
      { key: "A", text: "不存在间断点" },
      { key: "B", text: "存在间断点 $x=1$" },
      { key: "C", text: "存在间断点 $x=0$" },
      { key: "D", text: "存在间断点 $x=-1$" }
    ],
    answer: "B",
    hint: "和第 87 题几乎一样！注意 $f(1)=\\frac{1+1}{1+1}=1$。",
    solution: "先求分段表达式：$$f(x) = \\begin{cases} 0, & |x|>1, \\\\ 1, & x=1, \\\\ 0, & x=-1, \\\\ 1+x, & |x|\\lt 1. \\end{cases}$$• 在 $x=-1$ 处：$f(-1^-)=0=f(-1^+)=f(-1)=0$，连续；<br>• 在 $x=1$ 处：$f(1^-)=2\\neq f(1^+)=0$（且 $f(1)=1$），为**跳跃间断点**。故选 **B**。",
    keyPoint: "看清 $x^{2n}$ 在 $|x|\\lt 1,=1,>1$ 时的极限分别是 $0,1,+\\infty$。"
  },
  {
    id: 97, sec: 4, typeId: 24, page: 21, kind: "solve", diff: 2, tags: ["经典母题", "高频必考"],
    prompt: "讨论函数 $f(x)=\\lim\\limits_{n\\to\\infty}\\dfrac{1-x^{2n}}{1+x^{2n}}\\cdot x$ 的连续性。若有间断点，判别其类型。",
    answer: "在 $x=\\pm 1$ 处间断，均为第一类跳跃间断点；其余处连续",
    hint: "先按 $|x|\\lt 1,\\,|x|=1,\\,|x|>1$ 写出分段函数（可去「图像实验室」拖动滑块 $n$ 看收敛过程！）。",
    solution: "先按 $|x|$ 与 $1$ 的大小关系求极限：$$f(x) = \\begin{cases} x, & |x|\\lt 1, \\\\ 0, & |x|=1, \\\\ -x, & |x|>1. \\end{cases}$$在 $(-\\infty,-1),\\,(-1,1),\\,(1,+\\infty)$ 上均为初等函数，故连续。下面检验分界点 $x=-1$ 和 $x=1$：<br>• 在 $x=1$ 处：$f(1^-)=1$，$f(1^+)=-1$，左右极限存在但不相等，故为**跳跃间断点（第一类）**；<br>• 在 $x=-1$ 处：$f(-1^-)=1$，$f(-1^+)=-1$，左右极限存在但不相等，故为**跳跃间断点（第一类）**。<br>（即 $f(x)$ 在 $\\mathbf{R}\\setminus\\{-1,1\\}$ 上连续，$x=\\pm 1$ 是其跳跃间断点。）",
    keyPoint: "这种含 $x^{2n}$ 的极限函数题，是高数期中/期末/专升本的超高频大题！"
  },
  {
    id: 98, sec: 4, typeId: 24, page: 22, kind: "solve", diff: 3, tags: ["技巧题"],
    prompt: "极限 $\\lim\\limits_{t\\to x}\\left(\\dfrac{\\sin t}{\\sin x}\\right)^{\\frac{x}{\\sin t-\\sin x}}$，记此极限为 $f(x)$，求函数 $f(x)$ 的间断点并指出其类型。",
    answer: "$x=0$ 为第一类可去间断点；$x=k\\pi\\,(k\\in\\mathbf{Z},k\\neq 0)$ 为第二类无穷间断点",
    hint: "当 $\\sin x\\neq 0$ 时凑 $1^\\infty$ 得 $f(x)=e^{\\frac{x}{\\sin x}}$，再按 $k=0$ 与 $k\\neq 0$ 分类讨论 $x=k\\pi$！",
    solution: "当 $\\sin x\\neq 0$（即 $x\\neq k\\pi,\\,k\\in\\mathbf{Z}$）时，为 $t\\to x$ 的“$1^\\infty$”型极限：$$f(x) = \\lim_{t\\to x}\\left(1+\\frac{\\sin t-\\sin x}{\\sin x}\\right)^{\\frac{\\sin x}{\\sin t-\\sin x}\\cdot\\frac{x}{\\sin x}} = e^{\\frac{x}{\\sin x}}.$$当 $x=k\\pi\\,(k\\in\\mathbf{Z})$ 时，原式分母 $\\sin x=0$ 无意义，故间断点集合为 $\\{k\\pi\\mid k\\in\\mathbf{Z}\\}$：<br>• 当 $k=0$（即 $x=0$）时：$\\lim\\limits_{x\\to 0}e^{\\frac{x}{\\sin x}} = e^1 = e$ 存在，故 $x=0$ 是**可去间断点（第一类）**；<br>• 当 $k\\in\\mathbf{Z},\\,k\\neq 0$（即 $x=k\\pi$）时：在 $x=k\\pi$ 的两侧，$\\frac{x}{\\sin x}$ 分别趋于 $+\\infty$ 和 $-\\infty$，因此 $f(x)=e^{\\frac{x}{\\sin x}}$ 的单侧极限一侧为 $+\\infty$、一侧为 $0$，故 $x=k\\pi\\,(k\\neq 0)$ 均为**无穷间断点（第二类）**。",
    keyPoint: "务必把 $x=0$ 从 $x=k\\pi$ 中单独摘出来，它是唯一的可去间断点！"
  },
  {
    id: 99, sec: 4, typeId: 25, page: 22, kind: "proof", diff: 2, tags: ["高频必考", "经典母题"],
    prompt: "证明方程 $x^3-9x-1=0$ 恰有 $3$ 个实根。",
    answer: "见完整证明（先找 4 个点变号证至少 3 个，再用代数定理/单调性证至多 3 个）",
    hint: "取特殊点 $x=-4,-1,1,4$ 计算符号变化！",
    solution: "设 $f(x)=x^3-9x-1$，显然 $f(x)$ 在 $\\mathbf{R}$ 上连续。<br><strong>(1) 证至少有 $3$ 个实根：</strong><br>计算函数值：<br>• $f(-4)=-64+36-1=-29 \\lt  0$；<br>• $f(-1)=-1+9-1=7 > 0$；<br>• $f(1)=1-9-1=-9 \\lt  0$；<br>• $f(4)=64-36-1=27 > 0$。<br>由零点定理，在 $(-4,-1),\\,(-1,1),\\,(1,4)$ 内各至少存在一个实根，故方程至少有 $3$ 个实根。<br><strong>(2) 证至多有 $3$ 个实根：</strong><br>因为 $f(x)$ 是一元三次多项式（或由 $f'(x)=3x^2-9$ 知 $f$ 在 $(-\\infty,-\\sqrt{3})$、$(-\\sqrt{3},\\sqrt{3})$、$(\\sqrt{3},+\\infty)$ 这三个区间内分别严格单调），所以至多有 $3$ 个实根。<br>综上，方程恰有 $3$ 个实根。",
    keyPoint: "证明“恰有 $k$ 个实根”的黄金模板：零点定理证“至少 $k$ 个” + 单调区间/次数证“至多 $k$ 个”。"
  },
  {
    id: 100, sec: 4, typeId: 25, page: 22, kind: "mcq", diff: 2, tags: ["高频必考"],
    prompt: "已知方程 $x^5-5x+k=0$ 有 $3$ 个不同的实根，则 $k$ 的取值范围是（　）。",
    options: [
      { key: "A", text: "$(-\\infty,-4)$" },
      { key: "B", text: "$(4,+\\infty)$" },
      { key: "C", text: "$[-4,4]$" },
      { key: "D", text: "$(-4,4)$" }
    ],
    answer: "D",
    hint: "求导找极值点 $x=\\pm 1$，要穿 $x$ 轴 3 次必须“极大值 $>0$ 且极小值 $\\lt 0$”！",
    solution: "令 $f(x)=x^5-5x+k$，则 $f'(x)=5x^4-5=5(x^2+1)(x-1)(x+1)$。<br>驻点为 $x=-1$ 和 $x=1$：<br>• $(-\\infty,-1)$ 上 $f'>0$，递增；<br>• $(-1,1)$ 上 $f'\\lt 0$，递减；<br>• $(1,+\\infty)$ 上 $f'>0$，递增。<br>故极大值为 $f(-1)=4+k$，极小值为 $f(1)=-4+k$。要使方程有 $3$ 个不同实根，须极大值 $>0$ 且极小值 $\\lt 0$，即：$$\\begin{cases} 4+k>0, \\\\ -4+k\\lt 0, \\end{cases} \\implies -4 \\lt  k \\lt  4.$$选 **D**。（若 $k=\\pm 4$ 则恰有 $2$ 个不同实根。）",
    keyPoint: "先确定“极大值 $>0$，极小值 $\\lt 0$”，再检验端点 $k=\\pm 4$ 是否符合（重根算 1 个，剔除）。"
  },
  {
    id: 101, sec: 4, typeId: 26, page: 22, kind: "proof", diff: 1, tags: ["高频必考", "经典母题"],
    prompt: "若 $f(x)$ 在 $[a,b]$ 上连续，且 $f(a)\\lt a,\\,f(b)>b$，证明：在 $(a,b)$ 内至少存在一点 $\\xi$，使得 $f(\\xi)=\\xi$。",
    answer: "构造 $F(x)=f(x)-x$，验证 $F(a)\\lt 0,\\,F(b)>0$ 后用零点定理",
    hint: "把要证的等式移项到一边：$f(\\xi)-\\xi=0$，直接把它作为辅助函数 $F(x)$！",
    solution: "<strong>证明：</strong>构造辅助函数 $F(x) = f(x) - x$。<br>因为 $f(x)$ 与 $x$ 都在 $[a,b]$ 上连续，所以 $F(x)$ 在 $[a,b]$ 上连续。<br>又由题设知：<br>• $F(a) = f(a) - a \\lt  0$；<br>• $F(b) = f(b) - b > 0$。<br>故 $F(a)\\cdot F(b) \\lt  0$。由闭区间上连续函数的零点定理，在开区间 $(a,b)$ 内至少存在一点 $\\xi$，使得 $F(\\xi)=0$，即 $f(\\xi)=\\xi$。证毕。",
    keyPoint: "零点定理最基础母题：把 $\\xi$ 换成 $x$ 移项即得辅助函数。"
  },
  {
    id: 102, sec: 4, typeId: 26, page: 23, kind: "proof", diff: 2, tags: ["高频必考"],
    prompt: "设函数 $f(x)$ 在 $[0,1]$ 上连续，且 $f(1)=1$，证明：对于任意实数 $\\lambda\\in(0,1)$，存在 $\\xi\\in(0,1)$，使得 $f(\\xi)=\\dfrac{\\lambda}{\\xi^2}$。",
    answer: "构造 $F(x)=x^2 f(x)-\\lambda$，验证 $F(0)=-\\lambda\\lt 0,\\,F(1)=1-\\lambda>0$",
    hint: "先去分母！把 $f(\\xi)=\\frac{\\lambda}{\\xi^2}$ 改写成 $\\xi^2 f(\\xi)-\\lambda=0$，这样 $x=0$ 处也有定义且值超级简单！",
    solution: "<strong>证明：</strong>去分母移项，构造辅助函数 $F(x) = x^2 f(x) - \\lambda$。<br>因为 $f(x)$ 在 $[0,1]$ 上连续，故 $F(x)$ 在 $[0,1]$ 上连续。<br>计算端点值：<br>• $F(0) = 0\\cdot f(0) - \\lambda = -\\lambda \\lt  0$（因 $\\lambda\\in(0,1)$）；<br>• $F(1) = 1^2\\cdot f(1) - \\lambda = 1 - \\lambda > 0$（因 $f(1)=1,\\,\\lambda\\lt 1$）。<br>故 $F(0)\\cdot F(1)\\lt 0$。由零点定理知，至少存在一点 $\\xi\\in(0,1)$，使得 $F(\\xi)=0$，即 $\\xi^2 f(\\xi)=\\lambda$，因为 $\\xi\\neq 0$，两边同除 $\\xi^2$ 得 $f(\\xi)=\\dfrac{\\lambda}{\\xi^2}$。证毕。",
    keyPoint: "碰到要证的等式分母含 $\\xi$，务必先去分母再构造辅助函数，否则在 $x=0$ 处无法连续！"
  },
  {
    id: 103, sec: 4, typeId: 27, page: 23, kind: "proof", diff: 2, tags: ["高频必考", "经典母题"],
    prompt: "设 $f(x)$ 在 $[a,b]$ 上连续，且 $a\\lt x_1\\lt x_2\\lt \\cdots\\lt x_n\\lt b$，证明：在 $[a,b]$ 内至少存在一点 $\\xi$，使得 $f(\\xi)=\\dfrac{f(x_1)+f(x_2)+\\cdots+f(x_n)}{n}$。",
    answer: "用最值定理夹住算术平均值，再用介值定理",
    hint: "记 $m=\\min_{[a,b]}f(x),\\,M=\\max_{[a,b]}f(x)$，显然 $m\\le \\text{平均值}\\le M$！",
    solution: "<strong>证明：</strong>因为 $f(x)$ 在闭区间 $[a,b]$ 上连续，由最值定理知，$f(x)$ 在 $[a,b]$ 上必取得最大值 $M$ 与最小值 $m$。<br>对任意 $i=1,2,\\cdots,n$，有 $m \\le f(x_i) \\le M$。<br>将这 $n$ 个不等式相加再同除以 $n$，得：$$m \\le \\frac{f(x_1)+f(x_2)+\\cdots+f(x_n)}{n} \\le M.$$由闭区间上连续函数的介值定理，在 $[a,b]$ 内至少存在一点 $\\xi$，使得 $$f(\\xi) = \\frac{f(x_1)+f(x_2)+\\cdots+f(x_n)}{n}.$$（甚至可进一步取区间 $[x_1,x_n]\\subset(a,b)$！）证毕。",
    keyPoint: "凡看到“$f(\\xi)=$ 若干个函数值的平均值/加权平均值”，闭眼上最值定理 + 介值定理！"
  },
  {
    id: 104, sec: 4, typeId: 27, page: 23, kind: "proof", diff: 2, tags: ["高频必考"],
    prompt: "设 $f(x)$ 在 $[a,b]$ 上连续，且 $a\\lt c\\lt d\\lt b$，证明：在 $(a,b)$ 内至少存在一点 $\\xi$，使得 $pf(c)+qf(d)=(p+q)f(\\xi)$，其中 $p,q$ 为任意正常数。",
    answer: "改写为 $f(\\xi)=\\dfrac{pf(c)+qf(d)}{p+q}$，在 $[c,d]$ 上用介值定理",
    hint: "同除 $(p+q)$，证明它在 $\\min\\{f(c),f(d)\\}$ 与 $\\max\\{f(c),f(d)\\}$ 之间！",
    solution: "<strong>证明：</strong>因为 $p>0,\\,q>0$，故 $p+q>0$，原命题等价于证明存在 $\\xi\\in(a,b)$ 使 $$f(\\xi) = \\frac{pf(c)+qf(d)}{p+q}.$$记 $m=\\min\\{f(c),f(d)\\},\\;M=\\max\\{f(c),f(d)\\}$。因 $p,q>0$，有：$$m = \\frac{pm+qm}{p+q} \\le \\frac{pf(c)+qf(d)}{p+q} \\le \\frac{pM+qM}{p+q} = M.$$又 $f(x)$ 在闭区间 $[c,d]\\subset(a,b)$ 上连续，且 $m,M$ 分别为 $f$ 在区间端点 $c,d$ 处取到的值。由介值定理，在 $[c,d]$（从而在 $(a,b)$）内至少存在一点 $\\xi$，使得 $f(\\xi)=\\dfrac{pf(c)+qf(d)}{p+q}$，即 $pf(c)+qf(d)=(p+q)f(\\xi)$。证毕。",
    keyPoint: "小细节：在闭区间 $[c,d]$ 上用介值定理得到的 $\\xi\\in[c,d]$，天然落在开区间 $(a,b)$ 内！"
  }
];
