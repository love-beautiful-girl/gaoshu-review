// 高等数学习题精选精解（专科版）第二版 · 第三章 积分学 · 第一节 不定积分
// PDF P81–P90（上半页，截至 [48]）· 教材 P77–P86 · 完整 4 部分核心内容 + 9 个题型 + 48 道习题精解（全部经 SymPy 核验）

window.CHAPTER_PARTS = window.CHAPTER_PARTS || {};
window.CHAPTER_PARTS["ch3a"] = {
  chapterId: 3,
  chapterTitle: "第三章 积分学",
  chapterShort: "积分学",
  pages: "P77–P124",
  sections: [
    { id: 1, name: "第一节 不定积分", short: "一·不定积分", pages: "P77–P86" }
  ],
  types: [
    { id: 1, sec: 1, name: "利用原函数与不定积分的定义求解问题" },
    { id: 2, sec: 1, name: "利用不定积分的性质讨论" },
    { id: 3, sec: 1, name: "使用基本积分公式计算不定积分" },
    { id: 4, sec: 1, name: "使用第一换元法求不定积分" },
    { id: 5, sec: 1, name: "使用第二换元法求不定积分" },
    { id: 6, sec: 1, name: "使用分部积分公式求不定积分" },
    { id: 7, sec: 1, name: "先作代换，再使用分部积分公式计算" },
    { id: 8, sec: 1, name: "已知函数的原函数，使用分部积分公式计算" },
    { id: 9, sec: 1, name: "有理函数的积分" }
  ],
  notes: [
    {
      sec: 1,
      title: "一、不定积分的概念、性质与几何意义",
      subtitle: "教材 P77–P78",
      html: `
        <div class="formula-grid">
          <div class="formula-item">
            <h4>1. 原函数与存在定理</h4>
            <p>若在区间 $I$ 上，可导函数 $F(x)$ 满足 <span class="cloze">$F'(x)=f(x)$</span>（或 $\\mathrm{d}F(x)=f(x)\\mathrm{d}x$），则 $F(x)$ 称为 $f(x)$ 在 $I$ 上的一个<strong>原函数</strong>。</p>
            <p><strong>原函数存在定理：</strong>若 $f(x)$ 在区间 $I$ 上<strong>连续</strong>，则 $f(x)$ 在 $I$ 上必存在原函数。</p>
          </div>
          <div class="formula-item">
            <h4>2. 不定积分的概念与几何意义</h4>
            <p>全体原函数称为不定积分：<span class="cloze">$\\int f(x)\\mathrm{d}x = F(x) + C$</span>（$C$ 为任意常数，切记勿漏）。</p>
            <p><strong>几何意义：</strong>一簇<strong>积分曲线</strong>，其中每一条曲线在点 $x$ 处的切线斜率都等于 $f(x)$，各曲线之间仅相差一个竖直平移量 $C$。</p>
          </div>
        </div>
        <div class="formula-grid">
          <div class="formula-item">
            <h4>3. 线性性质</h4>
            <p>① $\\int [f(x)\\pm g(x)]\\mathrm{d}x = \\int f(x)\\mathrm{d}x \\pm \\int g(x)\\mathrm{d}x$</p>
            <p>② $\\int k f(x)\\mathrm{d}x = k\\int f(x)\\mathrm{d}x\\;(k\\neq 0)$</p>
          </div>
          <div class="formula-item">
            <h4>4. 求导与积分的互逆关系（高频陷阱！）</h4>
            <p>① $\\dfrac{\\mathrm{d}}{\\mathrm{d}x}\\int f(x)\\mathrm{d}x = f(x)$（无 $C$）</p>
            <p>② $\\mathrm{d}\\int f(x)\\mathrm{d}x = f(x)\\mathrm{d}x$（<strong>别漏 $\\mathrm{d}x$！</strong>）</p>
            <p>③ $\\int F'(x)\\mathrm{d}x = \\int \\mathrm{d}F(x) = $ <span class="cloze">$F(x) + C$</span>（<strong>必有 $+C$！</strong>）</p>
          </div>
        </div>
        <div class="note-callout">
          <strong>考场避坑：</strong>① 同一函数的任意两个原函数之间相差一个常数：$F_1(x)-F_2(x)=C$；② 分段函数的原函数在分界点处<strong>必须连续</strong>（可导必连续！）。
        </div>
      `
    },
    {
      sec: 1,
      title: "基本积分公式（16 条必背）",
      subtitle: "教材 P78",
      html: `
        <table class="formula-table">
          <thead>
            <tr><th>公式</th><th>公式</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>(1) $\\int k\\mathrm{d}x = kx + C$</td>
              <td>(2) $\\int 1\\mathrm{d}x = x + C$</td>
            </tr>
            <tr>
              <td>(3) $\\int x^\\alpha\\mathrm{d}x = $ <span class="cloze">$\\dfrac{x^{\\alpha+1}}{\\alpha+1}+C\\;(\\alpha\\neq -1)$</span></td>
              <td>(4) $\\int \\dfrac{1}{x^2}\\mathrm{d}x = $ <span class="cloze">$-\\dfrac{1}{x}+C$</span></td>
            </tr>
            <tr>
              <td>(5) $\\int \\dfrac{1}{\\sqrt{x}}\\mathrm{d}x = $ <span class="cloze">$2\\sqrt{x}+C$</span></td>
              <td>(6) $\\int \\dfrac{1}{x}\\mathrm{d}x = $ <span class="cloze">$\\ln|x|+C$</span></td>
            </tr>
            <tr>
              <td>(7) $\\int a^x\\mathrm{d}x = $ <span class="cloze">$\\dfrac{a^x}{\\ln a}+C$</span></td>
              <td>(8) $\\int e^x\\mathrm{d}x = e^x + C$</td>
            </tr>
            <tr>
              <td>(9) $\\int \\cos x\\mathrm{d}x = \\sin x + C$</td>
              <td>(10) $\\int \\sin x\\mathrm{d}x = -\\cos x + C$</td>
            </tr>
            <tr>
              <td>(11) $\\int \\sec^2 x\\mathrm{d}x = \\tan x + C$</td>
              <td>(12) $\\int \\csc^2 x\\mathrm{d}x = -\\cot x + C$</td>
            </tr>
            <tr>
              <td>(13) $\\int \\sec x\\tan x\\mathrm{d}x = \\sec x + C$</td>
              <td>(14) $\\int \\csc x\\cot x\\mathrm{d}x = -\\csc x + C$</td>
            </tr>
            <tr>
              <td>(15) $\\int \\dfrac{1}{\\sqrt{1-x^2}}\\mathrm{d}x = $ <span class="cloze">$\\arcsin x+C=-\\arccos x+C$</span></td>
              <td>(16) $\\int \\dfrac{1}{1+x^2}\\mathrm{d}x = $ <span class="cloze">$\\arctan x+C=-\\operatorname{arccot} x+C$</span></td>
            </tr>
          </tbody>
        </table>
      `
    },
    {
      sec: 1,
      title: "二、不定积分的换元法",
      subtitle: "教材 P80",
      html: `
        <div class="formula-grid">
          <div class="formula-item">
            <h4>1. 第一换元法（凑微分法）</h4>
            <p>设 $\\int f(u)\\mathrm{d}u = F(u)+C$，且 $u=\\varphi(x)$ 可微，则</p>
            <p><span class="cloze">$\\int f[\\varphi(x)]\\varphi'(x)\\mathrm{d}x = \\int f[\\varphi(x)]\\mathrm{d}\\varphi(x) = F[\\varphi(x)]+C$</span></p>
            <p>核心：把被积式中的某个因子凑进 $\\mathrm{d}(\\cdots)$ 里。</p>
          </div>
          <div class="formula-item">
            <h4>2. 第二换元法</h4>
            <p>设 $x=\\varphi(t)$ 严格单调可微且 $\\varphi'(t)\\neq 0$，若 $\\int f[\\varphi(t)]\\varphi'(t)\\mathrm{d}t = \\Phi(t)+C$，则</p>
            <p><span class="cloze">$\\int f(x)\\mathrm{d}x = \\Phi[\\varphi^{-1}(x)]+C$</span></p>
            <p>注意：算完<strong>必须回代</strong>为 $x$ 的函数！</p>
          </div>
        </div>
        <table class="formula-table">
          <thead>
            <tr><th>被积函数含有的根式</th><th>推荐三角代换</th><th>去根号恒等式</th></tr>
          </thead>
          <tbody>
            <tr><td>$\\sqrt{a^2 - x^2}$</td><td><span class="cloze">$x = a\\sin t\\;\\left(-\\frac{\\pi}{2}\\lt t\\lt \\frac{\\pi}{2}\\right)$</span></td><td>$\\sqrt{a^2-x^2} = a\\cos t$</td></tr>
            <tr><td>$\\sqrt{a^2 + x^2}$</td><td><span class="cloze">$x = a\\tan t\\;\\left(-\\frac{\\pi}{2}\\lt t\\lt \\frac{\\pi}{2}\\right)$</span></td><td>$\\sqrt{a^2+x^2} = a\\sec t$</td></tr>
            <tr><td>$\\sqrt{x^2 - a^2}$</td><td><span class="cloze">$x = a\\sec t$</span></td><td>$\\sqrt{x^2-a^2} = a|\\tan t|$</td></tr>
          </tbody>
        </table>
      `
    },
    {
      sec: 1,
      title: "三、分部积分法 & 四、简单有理函数的积分",
      subtitle: "教材 P83, P85",
      html: `
        <div class="formula-grid">
          <div class="formula-item">
            <h4>分部积分公式</h4>
            <p><span class="cloze">$\\int u\\,\\mathrm{d}v = uv - \\int v\\,\\mathrm{d}u$</span></p>
            <p>即 $\\int u(x)v'(x)\\mathrm{d}x = u(x)v(x) - \\int v(x)u'(x)\\mathrm{d}x$。</p>
            <p><strong>选 $u$ 黄金口诀：</strong><span class="cloze"><strong>反、对、幂、指、三</strong></span>（排前面的留作 $u$ 求导，排后面的凑进 $\\mathrm{d}v$ 积分）。</p>
          </div>
          <div class="formula-item">
            <h4>有理函数积分步骤</h4>
            <p>① <strong>假分式</strong>（分子次数 $\\ge$ 分母次数）：先用多项式除法化为「整式 + 真分式」。</p>
            <p>② <strong>真分式</strong>：分母因式分解，用待定系数法拆为 4 类基本部分分式：</p>
            <p>$\\frac{A}{x-a}$、$\\frac{A}{(x-a)^n}$、$\\frac{Mx+N}{x^2+px+q}$、$\\frac{Mx+N}{(x^2+px+q)^n}\\;(4q-p^2\\gt 0)$。</p>
          </div>
        </div>
        <div class="note-callout">
          <strong>提速技巧：</strong>二次分母 $x^2+px+q$（无实根）先<strong>配方</strong>，分子配出分母导数 $(2x+p)$（凑出 $\\ln$），剩余常数项凑出 $\\arctan$！
        </div>
      `
    }
  ],
  knowledgeCards: [
    {
      id: "ch3a_table",
      title: "基本积分公式记忆口诀（16 条核心）",
      keywords: ["基本积分公式", "原函数", "不定积分", "\\int"],
      summary: "积分就是求导倒过来写，重点盯紧负号、ln|x| 和常数 +C",
      html: `
        <p><strong>① 最容易漏掉的 3 个细节：</strong><br>• 任何不定积分结果末尾<strong>必须写 $+C$</strong>；<br>• $\\int \\frac{1}{x}\\mathrm{d}x = \\ln|x| + C$，<strong>绝对值不能忘</strong>（因为 $x$ 可能为负）；<br>• $\\int x^\\alpha\\mathrm{d}x = \\frac{x^{\\alpha+1}}{\\alpha+1}+C$ 仅在 $\\alpha\\neq -1$ 时成立。</p>
        <p><strong>② 快速记负号口诀：</strong>“<strong>积出余字头（$\\cos,\\cot,\\csc$）全带负号！</strong>”<br>$\\int \\sin x\\mathrm{d}x = -\\cos x+C$；$\\int \\csc^2 x\\mathrm{d}x = -\\cot x+C$；$\\int \\csc x\\cot x\\mathrm{d}x = -\\csc x+C$。</p>
        <div class="kc-example">高频拓展公式（考场秒用）：<br>• $\\int \\frac{\\mathrm{d}x}{x^2+a^2} = \\frac{1}{a}\\arctan\\frac{x}{a}+C$<br>• $\\int \\frac{\\mathrm{d}x}{x^2-a^2} = \\frac{1}{2a}\\ln\\left|\\frac{x-a}{x+a}\\right|+C$<br>• $\\int \\frac{\\mathrm{d}x}{\\sqrt{x^2\\pm a^2}} = \\ln\\left|x+\\sqrt{x^2\\pm a^2}\\right|+C$</div>
      `
    },
    {
      id: "ch3a_sub1",
      title: "第一换元法（凑微分）8 大黄金模板",
      keywords: ["凑微分", "第一换元法", "\\mathrm{d}(", "f'("],
      summary: "看到「内层函数」和它的「导数」同时出现，就把导数吞进 d( ) 里",
      html: `
        <p>凑微分的本质就是逆用链式求导：$\\varphi'(x)\\mathrm{d}x = \\mathrm{d}[\\varphi(x)]$。背熟这 8 个常见“吞咽”变形，做题快一倍：</p>
        <div class="kc-example">
          • $\\mathrm{d}x = \\frac{1}{a}\\mathrm{d}(ax+b)$<br>
          • $x\\mathrm{d}x = \\frac{1}{2}\\mathrm{d}(x^2)$；$x^n\\mathrm{d}x = \\frac{1}{n+1}\\mathrm{d}(x^{n+1})$<br>
          • $\\frac{1}{x}\\mathrm{d}x = \\mathrm{d}(\\ln|x|)$；$\\frac{1}{2\\sqrt{x}}\\mathrm{d}x = \\mathrm{d}(\\sqrt{x})$<br>
          • $e^x\\mathrm{d}x = \\mathrm{d}(e^x)$；$e^{-x}\\mathrm{d}x = -\\mathrm{d}(e^{-x})$<br>
          • $\\cos x\\mathrm{d}x = \\mathrm{d}(\\sin x)$；$\\sin x\\mathrm{d}x = -\\mathrm{d}(\\cos x)$<br>
          • $\\sec^2 x\\mathrm{d}x = \\mathrm{d}(\\tan x)$；$\\frac{1}{1+x^2}\\mathrm{d}x = \\mathrm{d}(\\arctan x)$<br>
          • $\\frac{1}{\\sqrt{1-x^2}}\\mathrm{d}x = \\mathrm{d}(\\arcsin x)$；$-\\frac{1}{x^2}\\mathrm{d}x = \\mathrm{d}\\left(\\frac{1}{x}\\right)$
        </div>
      `
    },
    {
      id: "ch3a_sub2",
      title: "第二换元法（根式代换 & 三角代换）",
      keywords: ["第二换元法", "三角代换", "根式", "\\sqrt{a^2", "\\sqrt{4-x^2}", "\\sqrt{x^2"],
      summary: "遇到不好直接凑微分的根号，就设 x = φ(t) 把根号彻底消掉",
      html: `
        <p><strong>① 简单根式直接换元：</strong><br>• 只有一种根式如 $\\sqrt{1-x}$：令 $t = \\sqrt{1-x}$；<br>• 同时有 $\\sqrt[m]{x}$ 和 $\\sqrt[n]{x}$：令 $x = t^{\\operatorname{lcm}(m,n)}$（最小公倍数），如 $\\sqrt{x}$ 与 $\\sqrt[3]{x}$ 令 $x=t^6$。</p>
        <p><strong>② 二次根式三大三角代换（画直角三角形回代最稳！）：</strong><br>• $\\sqrt{a^2-x^2} \\Rightarrow$ 令 $x=a\\sin t$（变 $a\\cos t$）；<br>• $\\sqrt{a^2+x^2} \\Rightarrow$ 令 $x=a\\tan t$（变 $a\\sec t$）；<br>• $\\sqrt{x^2-a^2} \\Rightarrow$ 令 $x=a\\sec t$（变 $a|\\tan t|$）。</p>
        <div class="kc-example">回代秘诀：在草稿纸画一个直角三角形！比如 $x=a\\tan t$ 时，对边写 $x$、邻边写 $a$、斜边就是 $\\sqrt{x^2+a^2}$，于是 $\\sin t=\\frac{x}{\\sqrt{x^2+a^2}}$、$\\cos t=\\frac{a}{\\sqrt{x^2+a^2}}$ 一眼读出！</div>
      `
    },
    {
      id: "ch3a_parts",
      title: "分部积分法与「反对幂指三」选 u 口诀",
      keywords: ["分部积分", "\\arctan", "\\arcsin", "\\ln", "e^{ax}"],
      summary: "两种不同类型函数相乘时，按「反对幂指三」顺序排前面的留作 u",
      html: `
        <p><strong>公式：</strong>$\\int u\\,\\mathrm{d}v = uv - \\int v\\,\\mathrm{d}u$。</p>
        <p><strong>谁当 $u$？记住 5 字真言：「反、对、幂、指、三」</strong><br>
          反 = 反三角（$\\arcsin,\\arctan$）<br>
          对 = 对数（$\\ln x$）<br>
          幂 = 幂函数（$x^n$）<br>
          指 = 指数（$e^x, a^x$）<br>
          三 = 三角（$\\sin x, \\cos x$）<br>
          <strong>排在前面的留作 $u$（负责求导降维），排在后面的凑进 $\\mathrm{d}v$（负责积分）！</strong></p>
        <div class="kc-example">• 单个反三角/对数（如 $\\int \\arcsin x\\,\\mathrm{d}x$、$\\int \\ln(\\cdots)\\mathrm{d}x$）：把 $1$ 当作 $v'$，直接把反三角/对数留作 $u$！<br>• 「指 × 三」（如 $\\int e^{ax}\\sin bx\\,\\mathrm{d}x$）：连续分部积分 2 次，会出现原积分 $I$，移项解方程即可！</div>
      `
    },
    {
      id: "ch3a_partial",
      title: "有理函数积分：假分式拆分与待定系数法",
      keywords: ["有理函数", "部分分式", "待定系数", "假分式", "配方"],
      summary: "先长除（或凑项）变成真分式，再把分母拆开各算各的",
      html: `
        <p><strong>① 第一步先看分子、分母次数：</strong>若 $\\deg(\\text{分子})\\ge \\deg(\\text{分母})$，先做多项式除法（或像 $\\frac{x^3}{x+3}$ 加减凑项）化成「整式 + 真分式」。</p>
        <p><strong>② 分母拆开对应的待定形式：</strong><br>
          • 一次因式 $(x-a)$ $\\rightarrow$ $\\dfrac{A}{x-a}$<br>
          • $k$ 重一次因式 $(x-a)^k$ $\\rightarrow$ $\\dfrac{A_1}{x-a} + \\dfrac{A_2}{(x-a)^2} + \\cdots + \\dfrac{A_k}{(x-a)^k}$<br>
          • 不可约二次因式 $(x^2+px+q)$ $\\rightarrow$ $\\dfrac{Mx+N}{x^2+px+q}$<br>
        </p>
        <div class="kc-example">快速求系数小技巧：<strong>赋值法</strong>！通分后令 $x=a$ 可瞬间求出最高次项系数；二次分母 $\\frac{Mx+N}{x^2+px+q}$ 把分子配成 $\\frac{M}{2}(2x+p) + \\left(N-\\frac{Mp}{2}\\right)$，前半得 $\\ln$，后半配方得 $\\arctan$！</div>
      `
    },
    {
      id: "ch3a_trig",
      title: "三角函数积分 4 大变形套路",
      keywords: ["\\sin^", "\\cos^", "\\tan^", "降幂", "积化和差", "万能"],
      summary: "遇偶次降幂、遇奇次拆一个凑微分、遇乘积积化和差、遇 1+sin x 上下乘共轭",
      html: `
        <p><strong>① 积化和差（不同角相乘）：</strong>$\\sin A\\sin B = -\\frac{1}{2}[\\cos(A+B)-\\cos(A-B)]$。</p>
        <p><strong>② 偶次幂降幂：</strong>$\\sin^2 u = \\frac{1-\\cos 2u}{2}$，$\\cos^2 u = \\frac{1+\\cos 2u}{2}$。</p>
        <p><strong>③ 奇次幂拆 1 个凑微分：</strong>如 $\\sin^3 x = (1-\\cos^2 x)\\sin x$，再用 $\\sin x\\mathrm{d}x = -\\mathrm{d}(\\cos x)$。</p>
        <p><strong>④ $\\tan$ 系列与齐次分式：</strong>利用 $\\tan^2 x = \\sec^2 x - 1$；形如 $\\frac{1}{a\\sin^2 x + b\\cos^2 x}$ 上下同除 $\\cos^2 x$ 凑 $\\mathrm{d}(\\tan x)$！</p>
      `
    }
  ],
  tutorSteps: {
    7: [
      { t: "分段函数的原函数必须满足两条硬标准", c: "① 每一段上求导都等于对应的 $f(x)$；<br>② 在分界点 $x=1$ 处<strong>必须连续</strong>（左极限 = 右极限 = 函数值，因为可导必连续！）。" },
      { t: "先对每一段各自积分", c: "• $x\\lt 1$：$\\int 2(x-1)\\mathrm{d}x = (x-1)^2 + C_1$；<br>• $x\\ge 1$：$\\int \\ln x\\,\\mathrm{d}x = x\\ln x - x + C_2 = x(\\ln x - 1) + C_2$（用分部积分记住 $(\\int\\ln x\\,\\mathrm{d}x)'=\\ln x$！）。" },
      { t: "用选项快速排除 + 检验连续性", c: "选项 B、C 的右段求导都是 $\\ln x + 2\\neq \\ln x$，直接划掉！<br>只剩 A 和 D：把 $x=1$ 代进去看是否接得上：<br>• 左段 $(1-1)^2 = 0$；<br>• A 的右段 $1\\cdot(\\ln 1 - 1) = -1 \\neq 0$（断开了，✗）；<br>• D 的右段 $1\\cdot(\\ln 1 - 1) + 1 = 0$（完美接上，✓）！选 <strong>D</strong>。" }
    ],
    10: [
      { t: "认清核心突破口：等式两边同时求导！", c: "看到 $\\int (\\text{被积函数})\\mathrm{d}x = G(x) + C$，永远第一步就是<strong>两边同时对 $x$ 求导</strong>，把积分号直接消掉！" },
      { t: "左边求导直接脱掉积分号", c: "左边 $= f(x)e^{-\\frac{1}{x}}$。" },
      { t: "右边用链式法则求导（别漏负号！）", c: "右边 $= \\left(-e^{-\\frac{1}{x}} + C\\right)' = -e^{-\\frac{1}{x}}\\cdot\\left(-\\frac{1}{x}\\right)'$。<br>因为 $\\left(-\\frac{1}{x}\\right)' = -(x^{-1})' = +\\frac{1}{x^2}$，所以右边 $= -\\frac{1}{x^2}e^{-\\frac{1}{x}}$！" },
      { t: "两边消去 $e^{-1/x}$ 得答案", c: "因为 $e^{-\\frac{1}{x}} \\gt 0$ 永不为零，直接约掉得 $f(x) = -\\dfrac{1}{x^2}$，选 <strong>B</strong>！" }
    ],
    23: [
      { t: "遇到 $x^4+1$ 分母的经典母题怎么破局？", c: "分子是 $x^2-1$，分母是 $x^4+1$。<strong>神技：分子分母同时除以 $x^2$！</strong><br>$$\\int \\frac{x^2-1}{x^4+1}\\mathrm{d}x = \\int \\frac{1-\\frac{1}{x^2}}{x^2+\\frac{1}{x^2}}\\mathrm{d}x$$" },
      { t: "看分子凑微分，决定分母怎么配！", c: "分子 $\\left(1-\\frac{1}{x^2}\\right)\\mathrm{d}x = \\mathrm{d}\\left(x+\\frac{1}{x}\\right)$（加号变减号！）。<br>所以分母必须配成 $\\left(x+\\frac{1}{x}\\right)^2 - 2$！" },
      { t: "换元套公式", c: "令 $u = x+\\frac{1}{x}$，原式 $= \\int \\dfrac{\\mathrm{d}u}{u^2 - (\\sqrt{2})^2} = \\dfrac{1}{2\\sqrt{2}}\\ln\\left|\\dfrac{u-\\sqrt{2}}{u+\\sqrt{2}}\\right| + C$。" },
      { t: "回代并上下同乘 $x$ 化简", c: "得 $\\dfrac{1}{2\\sqrt{2}}\\ln\\dfrac{x^2-\\sqrt{2}x+1}{x^2+\\sqrt{2}x+1} + C$（分子分母判别式均为 $-2\\lt 0$，恒正，可去绝对值！）。" }
    ],
    27: [
      { t: "识别三角代换信号", c: "分母含有 $\\sqrt{x^2+1}$，标准信号：令 $x = \\tan t\\;\\left(-\\frac{\\pi}{2}\\lt t\\lt \\frac{\\pi}{2}\\right)$！<br>则 $\\mathrm{d}x = \\sec^2 t\\,\\mathrm{d}t$，$\\sqrt{x^2+1} = \\sec t$。" },
      { t: "整体代入并化为 $\\sin t, \\cos t$", c: "$$\\int \\frac{\\sec^2 t\\,\\mathrm{d}t}{(2\\tan^2 t+1)\\sec t} = \\int \\frac{\\sec t}{2\\tan^2 t+1}\\mathrm{d}t$$上下同乘 $\\cos^2 t$：$$= \\int \\frac{\\cos t}{2\\sin^2 t + \\cos^2 t}\\mathrm{d}t = \\int \\frac{\\mathrm{d}(\\sin t)}{1+\\sin^2 t}$$" },
      { t: "一步积分 + 三角形回代", c: "积出 $\\arctan(\\sin t) + C$。由 $x=\\tan t$ 知 $\\sin t = \\dfrac{\\tan t}{\\sqrt{1+\\tan^2 t}} = \\dfrac{x}{\\sqrt{x^2+1}}$，回代得 $\\arctan\\dfrac{x}{\\sqrt{x^2+1}} + C$！" }
    ],
    31: [
      { t: "指 × 三：先认准「循环回归法」", c: "记 $I = \\int e^{ax}\\sin bx\\,\\mathrm{d}x$。指数和三角求导/积分都不会消失，但<strong>分部积分 2 次一定会变回 $I$ 本身！</strong>" },
      { t: "第一次分部积分（把 $e^{ax}$ 凑进 $\\mathrm{d}v$）", c: "$$I = \\frac{1}{a}\\int \\sin bx\\,\\mathrm{d}(e^{ax}) = \\frac{1}{a}e^{ax}\\sin bx - \\frac{b}{a}\\int e^{ax}\\cos bx\\,\\mathrm{d}x$$" },
      { t: "第二次分部积分（保持同一边凑 $e^{ax}$！）", c: "切记第二次<strong>依然把 $e^{ax}$ 凑进 $\\mathrm{d}v$</strong>，千万别反过来把三角凑进去，否则会原地归零！<br>$$I = \\frac{1}{a}e^{ax}\\sin bx - \\frac{b}{a^2}e^{ax}\\cos bx - \\frac{b^2}{a^2}I$$" },
      { t: "移项解出 $I$ 并加 $C$", c: "$\\left(1+\\dfrac{b^2}{a^2}\\right)I = \\dfrac{e^{ax}(a\\sin bx - b\\cos bx)}{a^2}$，两边同乘 $\\dfrac{a^2}{a^2+b^2}$ 并补上常数 $C$：$$I = \\frac{e^{ax}(a\\sin bx - b\\cos bx)}{a^2+b^2} + C$$" }
    ],
    35: [
      { t: "反三角出现，按「反对幂指三」把 $\\arctan$ 留作 $u$！", c: "令 $u = \\arctan\\sqrt{e^x-1}$，$\\mathrm{d}v = e^{2x}\\mathrm{d}x \\Rightarrow v = \\frac{1}{2}e^{2x}$。<br>先分部积分：$$I = \\frac{1}{2}e^{2x}\\arctan\\sqrt{e^x-1} - \\frac{1}{2}\\int e^{2x}\\cdot\\frac{1}{1+(e^x-1)}\\cdot\\frac{e^x}{2\\sqrt{e^x-1}}\\mathrm{d}x$$" },
      { t: "惊喜化简：分母 $1+(e^x-1)=e^x$ 刚好约掉！", c: "后面剩下的积分化简为 $\\dfrac{1}{4}\\int \\dfrac{e^{2x}}{\\sqrt{e^x-1}}\\mathrm{d}x$！" },
      { t: "根式换元 $t = \\sqrt{e^x-1}$ 秒杀", c: "由 $e^x = t^2+1$ 得 $e^x\\mathrm{d}x = 2t\\,\\mathrm{d}t$，所以：<br>$$\\frac{1}{4}\\int \\frac{e^x\\cdot(e^x\\mathrm{d}x)}{\\sqrt{e^x-1}} = \\frac{1}{4}\\int \\frac{(t^2+1)\\cdot 2t\\,\\mathrm{d}t}{t} = \\frac{1}{2}\\int(t^2+1)\\mathrm{d}t = \\frac{1}{6}t^3+\\frac{1}{2}t+C$$" },
      { t: "回代合并", c: "提取 $\\frac{1}{6}t$ 得 $\\frac{1}{6}t(t^2+3) = \\frac{1}{6}(e^x+2)\\sqrt{e^x-1}$，最终答案：<br>$\\dfrac{1}{2}e^{2x}\\arctan\\sqrt{e^x-1} - \\dfrac{1}{6}(e^x+2)\\sqrt{e^x-1} + C$！" }
    ],
    37: [
      { t: "展开括号，别急着硬算分部积分！", c: "$(\\tan x + 1)^2 = \\tan^2 x + 2\\tan x + 1 = \\sec^2 x + 2\\tan x$（因为 $\\tan^2 x + 1 = \\sec^2 x$！）。" },
      { t: "发现隐藏的乘积导数 $[e^{2x}\\tan x]'$！", c: "被积式变成 $e^{2x}\\sec^2 x + 2e^{2x}\\tan x$。<br>看两项：$(\\tan x)' = \\sec^2 x$，$(e^{2x})' = 2e^{2x}$！" },
      { t: "一秒写出答案", c: "它正好就是 $[e^{2x}\\tan x]'$！所以直接得到 <strong>$e^{2x}\\tan x + C$</strong>！" }
    ],
    48: [
      { t: "写出部分分式待定形式", c: "分母有二重一次因式 $(x-1)^2$ 和不可约二次因式 $(x^2+x+1)$，设：<br>$$\\frac{3x+6}{(x-1)^2(x^2+x+1)} = \\frac{A}{x-1} + \\frac{B}{(x-1)^2} + \\frac{Cx+D}{x^2+x+1}$$" },
      { t: "赋值法先抢下 $B$", c: "通分：$3x+6 = A(x-1)(x^2+x+1) + B(x^2+x+1) + (Cx+D)(x-1)^2$。<br>令 $x=1$：$9 = 3B \\Rightarrow$ <strong>$B = 3$</strong>！" },
      { t: "对比系数求出 $A, C, D$", c: "看 $x^3$ 系数：$A+C=0 \\Rightarrow C=-A$；<br>看常数项：$6 = -A+B+D = -A+3+D \\Rightarrow D=A+3$；<br>再令 $x=-1$：$3 = -2A+3+4(D-C) = -2A+3+4(2A+3) = 6A+15 \\Rightarrow 6A=-12 \\Rightarrow$ <strong>$A=-2,\\;C=2,\\;D=1$</strong>！" },
      { t: "逐项积分（二次分母分子刚好是导数！）", c: "$$\\int\\left(\\frac{-2}{x-1}+\\frac{3}{(x-1)^2}+\\frac{2x+1}{x^2+x+1}\\right)\\mathrm{d}x = -2\\ln|x-1|-\\frac{3}{x-1}+\\ln(x^2+x+1)+C$$（注：$x^2+x+1=(x+\\frac{1}{2})^2+\\frac{3}{4}\\gt 0$ 恒正，不用加绝对值！）" }
    ]
  },
  questions: [
    // ==================== 题型 1：利用原函数与不定积分的定义求解问题 ====================
    {
      id: 1, sec: 1, typeId: 1, page: 78, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "下列函数中，不是 $e^{2x}-e^{-2x}$ 原函数的是（　）。",
      options: [
        { key: "A", text: "$\\dfrac{1}{2}(e^{2x}+e^{-2x})$" },
        { key: "B", text: "$\\dfrac{1}{2}(e^x+e^{-x})^2$" },
        { key: "C", text: "$\\dfrac{1}{2}(e^x-e^{-x})^2$" },
        { key: "D", text: "$\\dfrac{1}{2}(e^{2x}-e^{-2x})$" }
      ],
      answer: "D",
      hint: "把 A、B、C、D 逐一求导，看哪个导数不等于 $e^{2x}-e^{-2x}$。",
      solution: "A：$\\left[\\frac{1}{2}(e^{2x}+e^{-2x})\\right]' = e^{2x}-e^{-2x}$；<br>B：$\\frac{1}{2}(e^x+e^{-x})^2 = \\frac{1}{2}(e^{2x}+e^{-2x})+1$，导数为 $e^{2x}-e^{-2x}$；<br>C：$\\frac{1}{2}(e^x-e^{-x})^2 = \\frac{1}{2}(e^{2x}+e^{-2x})-1$，导数为 $e^{2x}-e^{-2x}$；<br>D：$\\left[\\frac{1}{2}(e^{2x}-e^{-2x})\\right]' = e^{2x}+e^{-2x} \\neq e^{2x}-e^{-2x}$。故选 <strong>D</strong>。",
      keyPoint: "A、B、C 彼此仅相差常数 $1$，都是同一个函数的原函数。"
    },
    {
      id: 2, sec: 1, typeId: 1, page: 78, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "若 $f(x)$ 的导函数为 $\\sin x$，则 $f(x)$ 的一个原函数是（　）。",
      options: [
        { key: "A", text: "$1+\\sin x$" },
        { key: "B", text: "$1-\\sin x$" },
        { key: "C", text: "$1+\\cos x$" },
        { key: "D", text: "$1-\\cos x$" }
      ],
      answer: "B",
      hint: "设 $F(x)$ 是 $f(x)$ 的原函数，则 $F'(x)=f(x)$，从而 $F''(x)=f'(x)=\\sin x$。",
      solution: "由 $f'(x)=\\sin x$ 可得 $f(x)=-\\cos x + C_1$。取 $C_1=0$ 得 $f(x)=-\\cos x$，再求其一个原函数：$F(x)=\\int (-\\cos x)\\mathrm{d}x = -\\sin x + C_2$。取 $C_2=1$ 即得 $1-\\sin x$。检验：$(1-\\sin x)'' = (-\\cos x)' = \\sin x$。故选 <strong>B</strong>。",
      keyPoint: "审清题意：求的是 $f(x)$ 的原函数（二次反导），而不是 $f(x)$ 本身！"
    },
    {
      id: 3, sec: 1, typeId: 1, page: 78, kind: "mcq", diff: 1, tags: ["易错陷阱"],
      prompt: "设 $\\int F'(x)\\mathrm{d}x = \\int G'(x)\\mathrm{d}x$，则下列结论中错误的是（　）。",
      options: [
        { key: "A", text: "$F(x)=G(x)$" },
        { key: "B", text: "$F(x)=G(x)+C$" },
        { key: "C", text: "$F'(x)=G'(x)$" },
        { key: "D", text: "$\\mathrm{d}\\int F'(x)\\mathrm{d}x = \\mathrm{d}\\int G'(x)\\mathrm{d}x$" }
      ],
      answer: "A",
      hint: "不定积分相等，只能说明两个原函数之间相差一个常数 $C$。",
      solution: "由 $\\int F'(x)\\mathrm{d}x = \\int G'(x)\\mathrm{d}x$ 可知 $F(x)+C_1 = G(x)+C_2$，即 $F(x)=G(x)+C$（B 正确，A 漏了常数 $C$ 错误）。两侧求导得 $F'(x)=G'(x)$（C 正确），两侧取微分得 $\\mathrm{d}\\int F'(x)\\mathrm{d}x = \\mathrm{d}\\int G'(x)\\mathrm{d}x$（D 正确）。故选 <strong>A</strong>。",
      keyPoint: "两个函数的不定积分相同 $\\iff$ 两函数导数相同 $\\iff$ 两函数相差一个常数 $C$。"
    },
    {
      id: 4, sec: 1, typeId: 1, page: 78, kind: "mcq", diff: 1, tags: [],
      prompt: "设 $F_1(x), F_2(x)$ 是区间 $I$ 内连续函数 $f(x)$ 的两个不同的原函数，且 $f(x)\\neq 0$，则在区间 $I$ 内必有（　）。",
      options: [
        { key: "A", text: "$F_1(x)+F_2(x)=C$" },
        { key: "B", text: "$F_1(x)\\cdot F_2(x)=C$" },
        { key: "C", text: "$F_1(x)=CF_2(x)$" },
        { key: "D", text: "$F_1(x)-F_2(x)=C$（$C$ 为常数）" }
      ],
      answer: "D",
      hint: "计算 $[F_1(x)-F_2(x)]'$。",
      solution: "因为 $F_1'(x)=f(x),\\;F_2'(x)=f(x)$，所以 $[F_1(x)-F_2(x)]' = f(x)-f(x)=0$。在区间 $I$ 上导数恒为 $0$ 的函数必为常数，故 $F_1(x)-F_2(x)=C$（且因两者不同，$C\\neq 0$）。故选 <strong>D</strong>。",
      keyPoint: "同一区间上任意两个原函数之差必为常数。"
    },
    {
      id: 5, sec: 1, typeId: 1, page: 79, kind: "mcq", diff: 1, tags: ["高频必考", "易错陷阱"],
      prompt: "下列等式中正确的是（　）。",
      options: [
        { key: "A", text: "$\\int f'(x)\\mathrm{d}x = f(x)$" },
        { key: "B", text: "$\\int \\mathrm{d}f(x) = f(x)$" },
        { key: "C", text: "$\\dfrac{\\mathrm{d}}{\\mathrm{d}x}\\int f(x)\\mathrm{d}x = f(x)$" },
        { key: "D", text: "$\\mathrm{d}\\int f(x)\\mathrm{d}x = f(x)$" }
      ],
      answer: "C",
      hint: "记住口诀：“先积后导等于自身；先导后积多一个 $C$；微分号外面必带 $\\mathrm{d}x$”。",
      solution: "A、B 均是“先导/微分后积分”，结果应为 $f(x)+C$，漏了 $+C$；D 是“先积分后微分”，结果应为 $f(x)\\mathrm{d}x$，漏了 $\\mathrm{d}x$；C 是“先积分后求导”，结果为 $f(x)$。故选 <strong>C</strong>。",
      keyPoint: "不定积分四大基本性质的经典辨析题，考前必看。"
    },
    {
      id: 6, sec: 1, typeId: 1, page: 79, kind: "fill", diff: 2, tags: ["经典母题", "技巧题"],
      prompt: "设 $f(x)$ 是周期为 $4$ 的可导奇函数，且 $f'(x)=2(x-1),\\;x\\in[0,2]$，则 $f(7)=$ ______。",
      answer: "$1$",
      hint: "先用周期性和奇函数把 $f(7)$ 化到 $[0,2]$ 内；再利用奇函数 $f(0)=0$ 确定积分常数。",
      solution: "由周期为 $4$ 和奇函数性质：$f(7)=f(7-8)=f(-1)=-f(1)$。<br>当 $x\\in[0,2]$ 时，$f(x)=\\int 2(x-1)\\mathrm{d}x = (x-1)^2 + C$。<br>因为 $f(x)$ 是定义在 $\\mathbf{R}$ 上的奇函数，故 $f(0)=0$，代入得 $(0-1)^2+C=0 \\Rightarrow C=-1$。<br>于是 $f(x)=(x-1)^2-1$（$x\\in[0,2]$），故 $f(1)=-1$，从而 $f(7)=-f(1)=1$。",
      keyPoint: "连续/可导奇函数必有 $f(0)=0$，这是确定积分常数 $C$ 的隐藏钥匙！"
    },
    {
      id: 7, sec: 1, typeId: 1, page: 79, kind: "mcq", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "已知函数 $f(x)=\\begin{cases} 2(x-1), & x\\lt 1, \\\\ \\ln x, & x\\ge 1, \\end{cases}$ 则 $f(x)$ 的一个原函数是（　）。",
      options: [
        { key: "A", text: "$F(x)=\\begin{cases} (x-1)^2, & x\\lt 1, \\\\ x(\\ln x-1), & x\\ge 1 \\end{cases}$" },
        { key: "B", text: "$F(x)=\\begin{cases} (x-1)^2, & x\\lt 1, \\\\ x(\\ln x+1)-1, & x\\ge 1 \\end{cases}$" },
        { key: "C", text: "$F(x)=\\begin{cases} (x-1)^2, & x\\lt 1, \\\\ x(\\ln x+1)+1, & x\\ge 1 \\end{cases}$" },
        { key: "D", text: "$F(x)=\\begin{cases} (x-1)^2, & x\\lt 1, \\\\ x(\\ln x-1)+1, & x\\ge 1 \\end{cases}$" }
      ],
      answer: "D",
      hint: "原函数在分段点 $x=1$ 处必须连续，且每一段求导等于 $f(x)$。",
      solution: "分段积分：当 $x\\lt 1$ 时，$F(x)=(x-1)^2+C_1$；当 $x\\ge 1$ 时，$F(x)=\\int\\ln x\\,\\mathrm{d}x = x(\\ln x-1)+C_2$（验证：$[x(\\ln x-1)]'=\\ln x-1+1=\\ln x$）。<br>由 $F(x)$ 在 $x=1$ 处连续，需 $C_1 = 1\\cdot(\\ln 1-1)+C_2 = C_2-1$。取 $C_1=0$，则 $C_2=1$，即得 D。故选 <strong>D</strong>。",
      keyPoint: "分段函数求原函数，不仅要各段导数对，还必须保证分界点处左极限 = 右极限（连续）。"
    },
    {
      id: 8, sec: 1, typeId: 1, page: 79, kind: "mcq", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "函数 $f(x)=\\begin{cases} \\dfrac{1}{\\sqrt{1+x^2}}, & x\\le 0, \\\\ (x+1)\\cos x, & x\\gt 0 \\end{cases}$ 的一个原函数为（　）。",
      options: [
        { key: "A", text: "$F(x)=\\begin{cases} \\ln(\\sqrt{1+x^2}-x), & x\\le 0, \\\\ (x+1)\\cos x-\\sin x, & x\\gt 0 \\end{cases}$" },
        { key: "B", text: "$F(x)=\\begin{cases} \\ln(\\sqrt{1+x^2}-x)+1, & x\\le 0, \\\\ (x+1)\\cos x-\\sin x, & x\\gt 0 \\end{cases}$" },
        { key: "C", text: "$F(x)=\\begin{cases} \\ln(\\sqrt{1+x^2}+x), & x\\le 0, \\\\ (x+1)\\sin x+\\cos x, & x\\gt 0 \\end{cases}$" },
        { key: "D", text: "$F(x)=\\begin{cases} \\ln(\\sqrt{1+x^2}+x)+1, & x\\le 0, \\\\ (x+1)\\sin x+\\cos x, & x\\gt 0 \\end{cases}$" }
      ],
      answer: "D",
      hint: "先求两段的导数排除符号错的选项，再检查 $x=0$ 处左右是否连续。",
      solution: "当 $x\\le 0$ 时，$\\left[\\ln(\\sqrt{1+x^2}+x)\\right]' = \\dfrac{\\frac{x}{\\sqrt{1+x^2}}+1}{\\sqrt{1+x^2}+x} = \\dfrac{1}{\\sqrt{1+x^2}}$（故排除 A、B）；<br>当 $x\\gt 0$ 时，$\\int(x+1)\\cos x\\,\\mathrm{d}x = (x+1)\\sin x - \\int\\sin x\\,\\mathrm{d}x = (x+1)\\sin x + \\cos x + C_2$。<br>在 $x=0$ 处连续：$F(0^-)=\\ln 1 + C_1 = C_1$，$F(0^+)=0+1+C_2=1+C_2$。取 $C_2=0$ 则 $C_1=1$。故选 <strong>D</strong>。",
      keyPoint: "记住常见积分：$\\int \\frac{\\mathrm{d}x}{\\sqrt{1+x^2}} = \\ln(x+\\sqrt{1+x^2})+C$。"
    },

    // ==================== 题型 2：利用不定积分的性质讨论 ====================
    {
      id: 9, sec: 1, typeId: 2, page: 79, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "若 $\\int f(x)\\mathrm{d}x = xe^x + C$，则函数 $f(x)=$ ______。",
      answer: "$(x+1)e^x$",
      hint: "两边同时对 $x$ 求导即可。",
      solution: "两边同时对 $x$ 求导得：$$f(x) = (xe^x+C)' = e^x + xe^x = (x+1)e^x.$$",
      keyPoint: "利用性质 $\\left(\\int f(x)\\mathrm{d}x\\right)' = f(x)$。"
    },
    {
      id: 10, sec: 1, typeId: 2, page: 79, kind: "mcq", diff: 1, tags: ["高频必考", "易错陷阱"],
      prompt: "如果等式 $\\int f(x)e^{-\\frac{1}{x}}\\mathrm{d}x = -e^{-\\frac{1}{x}}+C$，则函数 $f(x)=$（　）。",
      options: [
        { key: "A", text: "$-\\dfrac{1}{x}$" },
        { key: "B", text: "$-\\dfrac{1}{x^2}$" },
        { key: "C", text: "$\\dfrac{1}{x}$" },
        { key: "D", text: "$\\dfrac{1}{x^2}$" }
      ],
      answer: "B",
      hint: "两侧对 $x$ 求导，注意复合求导 $\\left(-\\frac{1}{x}\\right)' = +\\frac{1}{x^2}$。",
      solution: "两边对 $x$ 求导：$$f(x)e^{-\\frac{1}{x}} = -e^{-\\frac{1}{x}}\\cdot\\left(-\\frac{1}{x}\\right)' = -e^{-\\frac{1}{x}}\\cdot\\frac{1}{x^2}.$$消去 $e^{-\\frac{1}{x}}$ 得 $f(x) = -\\dfrac{1}{x^2}$。故选 <strong>B</strong>。",
      keyPoint: "负号极易算反，记住 $\\left(\\frac{1}{x}\\right)'=-\\frac{1}{x^2}$，所以 $\\left(-\\frac{1}{x}\\right)'=+\\frac{1}{x^2}$。"
    },
    {
      id: 11, sec: 1, typeId: 2, page: 79, kind: "solve", diff: 1, tags: [],
      prompt: "求 $\\int \\mathrm{d}\\int \\mathrm{d}f(x)$。",
      answer: "$f(x)+C$",
      hint: "从最右边的 $\\int\\mathrm{d}f(x)$ 开始由里向外逐层计算。",
      solution: "由不定积分的基本性质逐层计算：$$\\int \\mathrm{d}\\int \\mathrm{d}f(x) = \\int \\mathrm{d}[f(x)+C_1] = \\int \\mathrm{d}f(x) = f(x)+C.$$",
      keyPoint: "最外层是积分号 $\\int\\mathrm{d}(\\cdots)$，所以结果必须带任意常数 $+C$。"
    },

    // ==================== 题型 3：使用基本积分公式计算不定积分 ====================
    {
      id: 12, sec: 1, typeId: 3, page: 80, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "求下列不定积分：<br>(1) $\\int x^2\\sqrt[3]{x}\\,\\mathrm{d}x$；&nbsp;&nbsp;(2) $\\int (x-2)^2\\,\\mathrm{d}x$；&nbsp;&nbsp;(3) $\\int \\dfrac{(1-x)^2}{\\sqrt{x}}\\,\\mathrm{d}x$；<br>(4) $\\int \\dfrac{3x^4+3x^2+1}{x^2+1}\\,\\mathrm{d}x$；&nbsp;&nbsp;(5) $\\int 3^x e^x\\,\\mathrm{d}x$。",
      answer: "(1) $\\dfrac{3}{10}x^{\\frac{10}{3}}+C$；(2) $\\dfrac{1}{3}(x-2)^3+C$；(3) $2\\sqrt{x}-\\dfrac{4}{3}x^{\\frac{3}{2}}+\\dfrac{2}{5}x^{\\frac{5}{2}}+C$；(4) $x^3+\\arctan x+C$；(5) $\\dfrac{(3e)^x}{1+\\ln 3}+C$",
      hint: "先化为幂函数或指数函数之和，再直接套用基本积分公式。",
      solution: "(1) $\\int x^{2+\\frac{1}{3}}\\mathrm{d}x = \\int x^{\\frac{7}{3}}\\mathrm{d}x = \\dfrac{3}{10}x^{\\frac{10}{3}}+C$；<br>(2) $\\int (x-2)^2\\mathrm{d}(x-2) = \\dfrac{1}{3}(x-2)^3+C$（也可展开得 $\\frac{1}{3}x^3-2x^2+4x+C$）；<br>(3) $\\int \\dfrac{1-2x+x^2}{x^{1/2}}\\mathrm{d}x = \\int(x^{-\\frac{1}{2}}-2x^{\\frac{1}{2}}+x^{\\frac{3}{2}})\\mathrm{d}x = 2\\sqrt{x}-\\dfrac{4}{3}x^{\\frac{3}{2}}+\\dfrac{2}{5}x^{\\frac{5}{2}}+C$；<br>(4) 拆分分子：$3x^4+3x^2+1 = 3x^2(x^2+1)+1$，故原式 $= \\int\\left(3x^2+\\dfrac{1}{x^2+1}\\right)\\mathrm{d}x = x^3+\\arctan x+C$；<br>(5) $\\int (3e)^x\\mathrm{d}x = \\dfrac{(3e)^x}{\\ln(3e)}+C = \\dfrac{(3e)^x}{1+\\ln 3}+C$。",
      keyPoint: "$\\ln(3e) = \\ln 3 + \\ln e = 1 + \\ln 3$，常用于化简结果。"
    },
    {
      id: 13, sec: 1, typeId: 3, page: 80, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "求不定积分 $\\int \\dfrac{1+x+x^2}{x(1+x^2)}\\,\\mathrm{d}x$。",
      answer: "$\\ln|x|+\\arctan x+C$",
      hint: "把分子写成 $(1+x^2)+x$，直接拆成两项！",
      solution: "$$\\int \\frac{(1+x^2)+x}{x(1+x^2)}\\mathrm{d}x = \\int\\left(\\frac{1}{x}+\\frac{1}{1+x^2}\\right)\\mathrm{d}x = \\ln|x|+\\arctan x+C.$$",
      keyPoint: "巧用“加项凑整”把分式直接拆成基本公式，比待定系数快十倍。"
    },
    {
      id: 14, sec: 1, typeId: 3, page: 80, kind: "solve", diff: 2, tags: ["技巧题"],
      prompt: "求不定积分 $\\int \\dfrac{1+\\sin^2 x}{1-\\cos 2x}\\,\\mathrm{d}x$。",
      answer: "$-\\dfrac{1}{2}\\cot x + \\dfrac{1}{2}x + C$",
      hint: "利用倍角公式 $1-\\cos 2x = 2\\sin^2 x$。",
      solution: "$$\\int \\frac{1+\\sin^2 x}{2\\sin^2 x}\\mathrm{d}x = \\frac{1}{2}\\int(\\csc^2 x + 1)\\mathrm{d}x = -\\frac{1}{2}\\cot x + \\frac{1}{2}x + C.$$",
      keyPoint: "牢记降幂/倍角公式：$1-\\cos 2x = 2\\sin^2 x$，$1+\\cos 2x = 2\\cos^2 x$。"
    },

    // ==================== 题型 4：使用第一换元法求不定积分 ====================
    {
      id: 15, sec: 1, typeId: 4, page: 81, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "设 $F(x)$ 是 $f(x)$ 的一个原函数，则 $\\int e^{-x}f(e^{-x})\\,\\mathrm{d}x =$（　）。",
      options: [
        { key: "A", text: "$F(e^{-x})+C$" },
        { key: "B", text: "$-F(e^{-x})+C$" },
        { key: "C", text: "$F(e^x)+C$" },
        { key: "D", text: "$-F(e^x)+C$" }
      ],
      answer: "B",
      hint: "把 $e^{-x}\\mathrm{d}x$ 凑成 $-\\mathrm{d}(e^{-x})$。",
      solution: "$$\\int e^{-x}f(e^{-x})\\mathrm{d}x = -\\int f(e^{-x})\\mathrm{d}(e^{-x}) = -F(e^{-x})+C.$$故选 <strong>B</strong>。",
      keyPoint: "凑微分时别漏负号：$(e^{-x})' = -e^{-x}$。"
    },
    {
      id: 16, sec: 1, typeId: 4, page: 81, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设 $\\int xf(x)\\,\\mathrm{d}x = \\arcsin x + C$，求 $\\int \\dfrac{1}{f(x)}\\,\\mathrm{d}x$。",
      answer: "$-\\dfrac{1}{3}(1-x^2)^{\\frac{3}{2}}+C$",
      hint: "先对已知等式求导算出 $f(x)$，再用凑微分 $x\\mathrm{d}x = -\\frac{1}{2}\\mathrm{d}(1-x^2)$。",
      solution: "两边求导得 $xf(x) = \\dfrac{1}{\\sqrt{1-x^2}}$，故 $\\dfrac{1}{f(x)} = x\\sqrt{1-x^2}$。<br>因此 $$\\int \\frac{1}{f(x)}\\mathrm{d}x = \\int x\\sqrt{1-x^2}\\mathrm{d}x = -\\frac{1}{2}\\int (1-x^2)^{\\frac{1}{2}}\\mathrm{d}(1-x^2) = -\\frac{1}{3}(1-x^2)^{\\frac{3}{2}}+C.$$",
      keyPoint: "求 $1/f(x)$ 时无需强行把 $f(x)$ 分母化简，直接取倒数 $x\\sqrt{1-x^2}$ 即可。"
    },
    {
      id: 17, sec: 1, typeId: 4, page: 81, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "如果 $f(x)=e^{-x}$，则 $\\int \\dfrac{f'(\\ln x)}{x}\\,\\mathrm{d}x =$（　）。",
      options: [
        { key: "A", text: "$-\\dfrac{1}{x}+C$" },
        { key: "B", text: "$\\dfrac{1}{x}+C$" },
        { key: "C", text: "$-\\ln x+C$" },
        { key: "D", text: "$\\ln x+C$" }
      ],
      answer: "B",
      hint: "直接利用 $\\frac{1}{x}\\mathrm{d}x = \\mathrm{d}(\\ln x)$ 凑微分，不需要先对 $f$ 求导！",
      solution: "$$\\int \\frac{f'(\\ln x)}{x}\\mathrm{d}x = \\int f'(\\ln x)\\mathrm{d}(\\ln x) = f(\\ln x)+C = e^{-\\ln x}+C = \\frac{1}{x}+C.$$故选 <strong>B</strong>。",
      keyPoint: "注意到 $e^{-\\ln x} = (e^{\\ln x})^{-1} = \\frac{1}{x}$。"
    },
    {
      id: 18, sec: 1, typeId: 4, page: 81, kind: "solve", diff: 2, tags: ["技巧题"],
      prompt: "求不定积分 $\\int xf(x^2)f'(x^2)\\,\\mathrm{d}x$。",
      answer: "$\\dfrac{1}{4}[f(x^2)]^2+C$",
      hint: "先凑 $x\\mathrm{d}x = \\frac{1}{2}\\mathrm{d}(x^2)$，再凑 $f'(u)\\mathrm{d}u = \\mathrm{d}[f(u)]$！",
      solution: "$$\\int xf(x^2)f'(x^2)\\mathrm{d}x = \\frac{1}{2}\\int f(x^2)f'(x^2)\\mathrm{d}(x^2) = \\frac{1}{2}\\int f(x^2)\\mathrm{d}[f(x^2)] = \\frac{1}{4}[f(x^2)]^2+C.$$",
      keyPoint: "连续两次凑微分，求导验证：$\\left(\\frac{1}{4}[f(x^2)]^2\\right)' = \\frac{1}{2}f(x^2)f'(x^2)\\cdot 2x = xf(x^2)f'(x^2)$。"
    },
    {
      id: 19, sec: 1, typeId: 4, page: 81, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "已知 $f'(e^x)=xe^{-x}$，且 $f(1)=0$，则 $f(x)=$ ______。",
      answer: "$\\dfrac{1}{2}(\\ln x)^2$",
      hint: "令 $t=e^x$ 反解出 $f'(t)$，再积分并用 $f(1)=0$ 定常数。",
      solution: "令 $t=e^x$（$t\\gt 0$），则 $x=\\ln t,\\;e^{-x}=\\frac{1}{t}$，故 $f'(t)=\\dfrac{\\ln t}{t}$。<br>积分得 $f(t)=\\int \\ln t\\,\\mathrm{d}(\\ln t) = \\dfrac{1}{2}(\\ln t)^2 + C$。<br>由 $f(1)=0$ 得 $C=0$，故 $f(x)=\\dfrac{1}{2}(\\ln x)^2$（$x\\gt 0$）。",
      keyPoint: "先求出导函数 $f'(t)$ 的表达式，再凑 $\\mathrm{d}(\\ln t)$ 一步积分。"
    },
    {
      id: 20, sec: 1, typeId: 4, page: 81, kind: "solve", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "求下列三角函数的不定积分：<br>(1) $\\int \\sin x\\sin 3x\\,\\mathrm{d}x$；&nbsp;&nbsp;(2) $\\int \\sin^2 3x\\,\\mathrm{d}x$；&nbsp;&nbsp;(3) $\\int \\sin^3 x\\cos^2 x\\,\\mathrm{d}x$；<br>(4) $\\int \\sin^3 x\\,\\mathrm{d}x$；&nbsp;&nbsp;(5) $\\int \\cos^5 x\\,\\mathrm{d}x$；&nbsp;&nbsp;(6) $\\int \\tan^3 x\\,\\mathrm{d}x$。",
      answer: "(1) $\\dfrac{1}{4}\\sin 2x - \\dfrac{1}{8}\\sin 4x + C$；(2) $\\dfrac{1}{2}x - \\dfrac{1}{12}\\sin 6x + C$；(3) $-\\dfrac{1}{3}\\cos^3 x + \\dfrac{1}{5}\\cos^5 x + C$；(4) $-\\cos x + \\dfrac{1}{3}\\cos^3 x + C$；(5) $\\sin x - \\dfrac{2}{3}\\sin^3 x + \\dfrac{1}{5}\\sin^5 x + C$；(6) $\\dfrac{1}{2}\\tan^2 x + \\ln|\\cos x| + C$",
      hint: "(1) 积化和差；(2) 降幂；(3)(4)(5) 奇次幂拆出 1 个凑微分；(6) 用 $\\tan^2 x = \\sec^2 x - 1$。",
      solution: "(1) 积化和差：$\\frac{1}{2}\\int(\\cos 2x - \\cos 4x)\\mathrm{d}x = \\dfrac{1}{4}\\sin 2x - \\dfrac{1}{8}\\sin 4x + C$；<br>(2) 降幂：$\\frac{1}{2}\\int(1-\\cos 6x)\\mathrm{d}x = \\dfrac{1}{2}x - \\dfrac{1}{12}\\sin 6x + C$；<br>(3) 拆 $\\sin x$：$-\\int(1-\\cos^2 x)\\cos^2 x\\,\\mathrm{d}(\\cos x) = -\\dfrac{1}{3}\\cos^3 x + \\dfrac{1}{5}\\cos^5 x + C$；<br>(4) $-\\int(1-\\cos^2 x)\\mathrm{d}(\\cos x) = -\\cos x + \\dfrac{1}{3}\\cos^3 x + C$；<br>(5) $\\int(1-\\sin^2 x)^2\\mathrm{d}(\\sin x) = \\int(1-2\\sin^2 x+\\sin^4 x)\\mathrm{d}(\\sin x) = \\sin x - \\dfrac{2}{3}\\sin^3 x + \\dfrac{1}{5}\\sin^5 x + C$；<br>(6) $\\int \\tan x(\\sec^2 x-1)\\mathrm{d}x = \\int \\tan x\\,\\mathrm{d}(\\tan x) + \\int \\dfrac{\\mathrm{d}(\\cos x)}{\\cos x} = \\dfrac{1}{2}\\tan^2 x + \\ln|\\cos x| + C$。",
      keyPoint: "三角函数积分四大基本功：积化和差、降幂公式、奇次拆一凑微分、$\\tan^2 x = \\sec^2 x - 1$。"
    },
    {
      id: 21, sec: 1, typeId: 4, page: 81, kind: "solve", diff: 2, tags: ["高频必考", "技巧题"],
      prompt: "求下列不定积分：<br>(1) $\\int e^{\\sin x}\\cos x\\,\\mathrm{d}x$；&nbsp;&nbsp;(2) $\\int \\dfrac{1-\\sin x}{x+\\cos x}\\,\\mathrm{d}x$；&nbsp;&nbsp;(3) $\\int \\dfrac{\\mathrm{d}x}{1+\\sin x}$；&nbsp;&nbsp;(4) $\\int \\dfrac{\\mathrm{d}x}{\\sin^2 x+5\\cos^2 x}$。",
      answer: "(1) $e^{\\sin x}+C$；(2) $\\ln|x+\\cos x|+C$；(3) $\\tan x - \\sec x + C$；(4) $\\dfrac{1}{\\sqrt{5}}\\arctan\\left(\\dfrac{\\tan x}{\\sqrt{5}}\\right)+C$",
      hint: "(1)(2) 直接凑微分；(3) 上下同乘 $1-\\sin x$；(4) 上下同除 $\\cos^2 x$。",
      solution: "(1) $\\int e^{\\sin x}\\mathrm{d}(\\sin x) = e^{\\sin x}+C$；<br>(2) 分子恰为分母导数：$\\int \\dfrac{\\mathrm{d}(x+\\cos x)}{x+\\cos x} = \\ln|x+\\cos x|+C$；<br>(3) $\\int \\dfrac{1-\\sin x}{\\cos^2 x}\\mathrm{d}x = \\int(\\sec^2 x - \\sec x\\tan x)\\mathrm{d}x = \\tan x - \\sec x + C$；<br>(4) 上下同除 $\\cos^2 x$：$\\int \\dfrac{\\sec^2 x\\,\\mathrm{d}x}{\\tan^2 x + 5} = \\int \\dfrac{\\mathrm{d}(\\tan x)}{\\tan^2 x + (\\sqrt{5})^2} = \\dfrac{1}{\\sqrt{5}}\\arctan\\left(\\dfrac{\\tan x}{\\sqrt{5}}\\right)+C$。",
      keyPoint: "见到 $1\\pm\\sin x$ 或 $1\\pm\\cos x$ 在分母，优先上下同乘共轭因子！"
    },
    {
      id: 22, sec: 1, typeId: 4, page: 82, kind: "solve", diff: 2, tags: [],
      prompt: "求不定积分 $\\int \\dfrac{\\cos x}{1+\\cos x}\\,\\mathrm{d}x$。",
      answer: "$x - \\tan\\dfrac{x}{2} + C$",
      hint: "分子加 1 减 1 拆成 $1 - \\frac{1}{1+\\cos x}$，再用 $1+\\cos x = 2\\cos^2\\frac{x}{2}$。",
      solution: "$$\\int \\frac{(1+\\cos x)-1}{1+\\cos x}\\mathrm{d}x = \\int\\left(1 - \\frac{1}{2\\cos^2\\frac{x}{2}}\\right)\\mathrm{d}x = x - \\int \\sec^2\\frac{x}{2}\\,\\mathrm{d}\\left(\\frac{x}{2}\\right) = x - \\tan\\frac{x}{2} + C.$$",
      keyPoint: "用半角公式化简 $\\frac{1}{1+\\cos x} = \\frac{1}{2}\\sec^2\\frac{x}{2}$ 比乘共轭更简洁。"
    },
    {
      id: 23, sec: 1, typeId: 4, page: 82, kind: "solve", diff: 3, tags: ["经典母题", "技巧题", "高频必考"],
      prompt: "求不定积分 $\\int \\dfrac{x^2-1}{x^4+1}\\,\\mathrm{d}x$。",
      answer: "$\\dfrac{1}{2\\sqrt{2}}\\ln\\dfrac{x^2-\\sqrt{2}x+1}{x^2+\\sqrt{2}x+1}+C$",
      hint: "分子分母同时除以 $x^2$，凑 $\\mathrm{d}\\left(x+\\frac{1}{x}\\right)$。",
      solution: "分子分母同除 $x^2$：$$\\int \\frac{1-\\frac{1}{x^2}}{x^2+\\frac{1}{x^2}}\\mathrm{d}x = \\int \\frac{\\mathrm{d}\\left(x+\\frac{1}{x}\\right)}{\\left(x+\\frac{1}{x}\\right)^2 - 2}.$$令 $u = x+\\frac{1}{x}$，套用公式 $\\int \\frac{\\mathrm{d}u}{u^2-a^2}=\\frac{1}{2a}\\ln\\left|\\frac{u-a}{u+a}\\right|+C$：$$= \\frac{1}{2\\sqrt{2}}\\ln\\left|\\frac{u-\\sqrt{2}}{u+\\sqrt{2}}\\right|+C = \\frac{1}{2\\sqrt{2}}\\ln\\frac{x^2-\\sqrt{2}x+1}{x^2+\\sqrt{2}x+1}+C.$$（因 $x^2\\pm\\sqrt{2}x+1\\gt 0$ 恒成立，绝对值可省去。）",
      keyPoint: "对称分式 $\\frac{x^2\\pm 1}{x^4+1}$ 固定绝招：同除 $x^2$ 后凑 $x\\mp\\frac{1}{x}$！"
    },

    // ==================== 题型 5：使用第二换元法求不定积分 ====================
    {
      id: 24, sec: 1, typeId: 5, page: 82, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "求不定积分 $\\int \\dfrac{\\mathrm{d}x}{\\sqrt{x}(1+\\sqrt[3]{x})}$。",
      answer: "$6\\sqrt[6]{x} - 6\\arctan\\sqrt[6]{x} + C$",
      hint: "同时含 $\\sqrt{x}$ 与 $\\sqrt[3]{x}$，取最小公倍数令 $x = t^6$（$t\\gt 0$）。",
      solution: "令 $x=t^6\\;(t\\gt 0)$，则 $\\mathrm{d}x = 6t^5\\mathrm{d}t,\\;\\sqrt{x}=t^3,\\;\\sqrt[3]{x}=t^2$。代入得：$$\\int \\frac{6t^5\\mathrm{d}t}{t^3(1+t^2)} = 6\\int \\frac{t^2}{1+t^2}\\mathrm{d}t = 6\\int\\left(1-\\frac{1}{1+t^2}\\right)\\mathrm{d}t = 6t - 6\\arctan t + C.$$回代 $t = \\sqrt[6]{x}$ 得 $6\\sqrt[6]{x} - 6\\arctan\\sqrt[6]{x} + C$。",
      keyPoint: "多个同底根式共存时，令 $x = t^{\\text{最小公倍数}}$ 一次性消光所有根号！"
    },
    {
      id: 25, sec: 1, typeId: 5, page: 82, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "$\\int \\dfrac{\\mathrm{d}x}{(2-x)\\sqrt{1-x}} =$ ______。",
      answer: "$-2\\arctan\\sqrt{1-x}+C$",
      hint: "令 $t = \\sqrt{1-x}$，反解 $x = 1-t^2$。",
      solution: "令 $t=\\sqrt{1-x}\\;(t\\gt 0)$，则 $x=1-t^2,\\;\\mathrm{d}x=-2t\\,\\mathrm{d}t,\\;2-x=1+t^2$。代入得：$$\\int \\frac{-2t\\,\\mathrm{d}t}{(1+t^2)t} = -2\\int \\frac{\\mathrm{d}t}{1+t^2} = -2\\arctan t + C = -2\\arctan\\sqrt{1-x}+C.$$",
      keyPoint: "只有一种根式 $\\sqrt{ax+b}$ 时，直接设整个根式 $=t$。"
    },
    {
      id: 26, sec: 1, typeId: 5, page: 82, kind: "solve", diff: 2, tags: [],
      prompt: "求不定积分 $\\int x^3\\sqrt{4-x^2}\\,\\mathrm{d}x$。",
      answer: "$-\\dfrac{4}{3}(4-x^2)^{\\frac{3}{2}} + \\dfrac{1}{5}(4-x^2)^{\\frac{5}{2}} + C$",
      hint: "令 $t = \\sqrt{4-x^2}$ 比三角代换简单得多！注意 $x^3\\mathrm{d}x = x^2\\cdot x\\mathrm{d}x$。",
      solution: "令 $t = \\sqrt{4-x^2}$，则 $x^2 = 4-t^2$，两边微分得 $x\\mathrm{d}x = -t\\,\\mathrm{d}t$。代入：$$\\int x^2\\sqrt{4-x^2}\\,(x\\mathrm{d}x) = \\int (4-t^2)\\cdot t\\cdot(-t\\,\\mathrm{d}t) = \\int (t^4-4t^2)\\mathrm{d}t = \\frac{1}{5}t^5 - \\frac{4}{3}t^3 + C.$$回代得 $-\\dfrac{4}{3}(4-x^2)^{\\frac{3}{2}} + \\dfrac{1}{5}(4-x^2)^{\\frac{5}{2}} + C$（也可整理为 $-\\frac{1}{15}(4-x^2)^{\\frac{3}{2}}(3x^2+8)+C$）。",
      keyPoint: "遇到 $x^{\\text{奇数}}$ 乘 $\\sqrt{a^2\\pm x^2}$，直接令 $t=\\sqrt{a^2\\pm x^2}$ 完胜三角代换！"
    },
    {
      id: 27, sec: 1, typeId: 5, page: 82, kind: "solve", diff: 3, tags: ["经典母题", "技巧题"],
      prompt: "求不定积分 $\\int \\dfrac{\\mathrm{d}x}{(2x^2+1)\\sqrt{x^2+1}}$。",
      answer: "$\\arctan\\dfrac{x}{\\sqrt{x^2+1}}+C$",
      hint: "令 $x = \\tan t\\;\\left(-\\frac{\\pi}{2}\\lt t\\lt \\frac{\\pi}{2}\\right)$，化为关于 $\\sin t$ 的积分。",
      solution: "令 $x=\\tan t\\;\\left(-\\frac{\\pi}{2}\\lt t\\lt \\frac{\\pi}{2}\\right)$，则 $\\mathrm{d}x=\\sec^2 t\\,\\mathrm{d}t,\\;\\sqrt{x^2+1}=\\sec t$。$$\\int \\frac{\\sec^2 t\\,\\mathrm{d}t}{(2\\tan^2 t+1)\\sec t} = \\int \\frac{\\cos t\\,\\mathrm{d}t}{2\\sin^2 t+\\cos^2 t} = \\int \\frac{\\mathrm{d}(\\sin t)}{1+\\sin^2 t} = \\arctan(\\sin t)+C.$$由 $\\tan t=x$ 得 $\\sin t=\\dfrac{x}{\\sqrt{x^2+1}}$，故原式 $= \\arctan\\dfrac{x}{\\sqrt{x^2+1}}+C$。",
      keyPoint: "也可尝试倒代换 $x = \\frac{1}{t}$，同样能巧妙解出本题。"
    },
    {
      id: 28, sec: 1, typeId: 5, page: 82, kind: "solve", diff: 3, tags: ["高频必考", "易错陷阱"],
      prompt: "求不定积分 $\\int \\dfrac{x^2\\,\\mathrm{d}x}{(x^2-a^2)^{\\frac{3}{2}}}$（$a\\gt 0$）。",
      answer: "$\\ln\\left|x+\\sqrt{x^2-a^2}\\right| - \\dfrac{x}{\\sqrt{x^2-a^2}} + C$",
      hint: "可拆分分子 $x^2 = (x^2-a^2)+a^2$，或令 $x = a\\sec t$。",
      solution: "<strong>方法一（凑项更巧）：</strong>$$\\int \\frac{(x^2-a^2)+a^2}{(x^2-a^2)^{\\frac{3}{2}}}\\mathrm{d}x = \\int \\frac{\\mathrm{d}x}{\\sqrt{x^2-a^2}} + a^2\\int \\frac{\\mathrm{d}x}{(x^2-a^2)^{\\frac{3}{2}}}.$$前一项为 $\\ln\\left|x+\\sqrt{x^2-a^2}\\right|$；对后一项当 $x\\gt a$ 时令 $x=a\\sec t\\;(0\\lt t\\lt \\frac{\\pi}{2})$，得：$$a^2\\int \\frac{a\\sec t\\tan t\\,\\mathrm{d}t}{a^3\\tan^3 t} = \\int \\frac{\\cos t}{\\sin^2 t}\\mathrm{d}t = -\\csc t + C = -\\frac{x}{\\sqrt{x^2-a^2}} + C.$$合并得 $\\ln\\left|x+\\sqrt{x^2-a^2}\\right| - \\dfrac{x}{\\sqrt{x^2-a^2}} + C$（经求导验证对 $x\\lt -a$ 同样成立）。",
      keyPoint: "对 $x\\gt a$ 与 $x\\lt -a$ 分别核验时，绝对值与符号务必严密！"
    },
    {
      id: 29, sec: 1, typeId: 5, page: 82, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "求不定积分 $\\int \\dfrac{\\mathrm{d}x}{x\\sqrt{x^2+1}}$。",
      answer: "$\\ln\\left|\\dfrac{\\sqrt{x^2+1}-1}{x}\\right| + C$",
      hint: "令 $x = \\tan t$（或倒代换 $x = \\frac{1}{t}$）。",
      solution: "令 $x = \\tan t\\;\\left(-\\frac{\\pi}{2}\\lt t\\lt \\frac{\\pi}{2},\\;t\\neq 0\\right)$，则 $\\mathrm{d}x=\\sec^2 t\\,\\mathrm{d}t,\\;\\sqrt{x^2+1}=\\sec t$：$$\\int \\frac{\\sec^2 t\\,\\mathrm{d}t}{\\tan t\\sec t} = \\int \\csc t\\,\\mathrm{d}t = \\ln|\\csc t - \\cot t| + C.$$由 $\\tan t=x$ 得 $\\cot t=\\dfrac{1}{x},\\;\\csc t=\\dfrac{\\sqrt{x^2+1}}{x}$（同号），回代得 $$\\ln\\left|\\frac{\\sqrt{x^2+1}-1}{x}\\right| + C.$$（等价写法：$-\\ln\\left|\\dfrac{\\sqrt{x^2+1}+1}{x}\\right|+C$。）",
      keyPoint: "牢记基本补充公式：$\\int \\csc t\\,\\mathrm{d}t = \\ln|\\csc t - \\cot t| + C$。"
    },
    {
      id: 30, sec: 1, typeId: 5, page: 83, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "求不定积分 $\\int \\dfrac{\\sqrt{a^2-x^2}}{x^4}\\,\\mathrm{d}x$（$a\\gt 0$）。",
      answer: "$-\\dfrac{(a^2-x^2)^{\\frac{3}{2}}}{3a^2 x^3} + C$",
      hint: "令 $x = a\\sin t\\;\\left(-\\frac{\\pi}{2}\\lt t\\lt \\frac{\\pi}{2},\\;t\\neq 0\\right)$，把结果化为 $\\cot t$！",
      solution: "令 $x=a\\sin t$，则 $\\mathrm{d}x=a\\cos t\\,\\mathrm{d}t,\\;\\sqrt{a^2-x^2}=a\\cos t$：$$\\int \\frac{a^2\\cos^2 t}{a^4\\sin^4 t}\\mathrm{d}t = \\frac{1}{a^2}\\int \\cot^2 t\\csc^2 t\\,\\mathrm{d}t = -\\frac{1}{a^2}\\int \\cot^2 t\\,\\mathrm{d}(\\cot t) = -\\frac{1}{3a^2}\\cot^3 t + C.$$由 $\\cot t = \\dfrac{\\sqrt{a^2-x^2}}{x}$ 回代得 $-\\dfrac{(a^2-x^2)^{\\frac{3}{2}}}{3a^2 x^3} + C$（对 $0\\lt |x|\\lt a$ 均成立）。",
      keyPoint: "看见 $\\frac{\\cos^2 t}{\\sin^4 t}$ 立刻想到拆成 $\\cot^2 t\\csc^2 t = -\\cot^2 t\\,\\mathrm{d}(\\cot t)$！"
    },

    // ==================== 题型 6：使用分部积分公式求不定积分 ====================
    {
      id: 31, sec: 1, typeId: 6, page: 83, kind: "solve", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "求不定积分 $\\int e^{ax}\\sin bx\\,\\mathrm{d}x$（$a^2+b^2\\neq 0$）。",
      answer: "$\\dfrac{e^{ax}(a\\sin bx - b\\cos bx)}{a^2+b^2} + C$",
      hint: "记原积分为 $I$，连续两次分部积分（两次方向保持一致），移项解方程。",
      solution: "设 $I = \\int e^{ax}\\sin bx\\,\\mathrm{d}x$（设 $a\\neq 0$）。两次均将 $e^{ax}$ 凑入微分号：$$I = \\frac{1}{a}e^{ax}\\sin bx - \\frac{b}{a}\\int e^{ax}\\cos bx\\,\\mathrm{d}x$$$$= \\frac{1}{a}e^{ax}\\sin bx - \\frac{b}{a}\\left(\\frac{1}{a}e^{ax}\\cos bx + \\frac{b}{a}I\\right).$$整理得 $\\left(1+\\dfrac{b^2}{a^2}\\right)I = \\dfrac{e^{ax}(a\\sin bx - b\\cos bx)}{a^2}$，解得 $$I = \\frac{e^{ax}(a\\sin bx - b\\cos bx)}{a^2+b^2} + C.$$（当 $a=0,\\;b\\neq 0$ 时，公式仍给出 $-\\frac{\\cos bx}{b}+C$，同样成立！）",
      keyPoint: "指×三角是考研/专升本必背结论，记住分子是「$a\\sin bx - b\\cos bx$」！"
    },
    {
      id: 32, sec: 1, typeId: 6, page: 83, kind: "solve", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "求不定积分 $\\int \\ln(x+\\sqrt{x^2+1})\\,\\mathrm{d}x$。",
      answer: "$x\\ln(x+\\sqrt{x^2+1}) - \\sqrt{x^2+1} + C$",
      hint: "直接分部积分，利用已知导数 $[\\ln(x+\\sqrt{x^2+1})]' = \\frac{1}{\\sqrt{x^2+1}}$。",
      solution: "$$\\int \\ln(x+\\sqrt{x^2+1})\\mathrm{d}x = x\\ln(x+\\sqrt{x^2+1}) - \\int \\frac{x}{\\sqrt{x^2+1}}\\mathrm{d}x$$$$= x\\ln(x+\\sqrt{x^2+1}) - \\frac{1}{2}\\int \\frac{\\mathrm{d}(x^2+1)}{\\sqrt{x^2+1}} = x\\ln(x+\\sqrt{x^2+1}) - \\sqrt{x^2+1} + C.$$",
      keyPoint: "遇到单个对数函数，直接拿 $u=\\ln(\\cdots),\\;\\mathrm{d}v=\\mathrm{d}x$ 分部积分。"
    },
    {
      id: 33, sec: 1, typeId: 6, page: 83, kind: "solve", diff: 2, tags: ["技巧题"],
      prompt: "求不定积分 $\\int \\dfrac{x+\\ln^3 x}{(x\\ln x)^2}\\,\\mathrm{d}x$。",
      answer: "$-\\dfrac{1}{\\ln x} - \\dfrac{\\ln x}{x} - \\dfrac{1}{x} + C$",
      hint: "先拆成分式之和：$\\frac{1}{x\\ln^2 x} + \\frac{\\ln x}{x^2}$，第一项凑微分，第二项分部积分。",
      solution: "拆项得：$$\\int\\left(\\frac{1}{x\\ln^2 x} + \\frac{\\ln x}{x^2}\\right)\\mathrm{d}x.$$第一项：$\\int \\dfrac{\\mathrm{d}(\\ln x)}{\\ln^2 x} = -\\dfrac{1}{\\ln x}$；<br>第二项：$-\\int \\ln x\\,\\mathrm{d}\\left(\\dfrac{1}{x}\\right) = -\\dfrac{\\ln x}{x} + \\int \\dfrac{\\mathrm{d}x}{x^2} = -\\dfrac{\\ln x}{x} - \\dfrac{1}{x}$。<br>合并加常数得 $-\\dfrac{1}{\\ln x} - \\dfrac{\\ln x}{x} - \\dfrac{1}{x} + C$。",
      keyPoint: "分子是和、分母是单项式乘积时，第一反应永远是「先拆项」！"
    },
    {
      id: 34, sec: 1, typeId: 6, page: 84, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "求不定积分 $\\int \\dfrac{\\arctan e^x}{e^{2x}}\\,\\mathrm{d}x$。",
      answer: "$-\\dfrac{1}{2}e^{-2x}\\arctan e^x - \\dfrac{1}{2}e^{-x} - \\dfrac{1}{2}\\arctan e^x + C$",
      hint: "写成 $\\int e^{-2x}\\arctan e^x\\,\\mathrm{d}x$，分部积分后可换元 $t = e^x$。",
      solution: "分部积分：$$I = -\\frac{1}{2}\\int \\arctan e^x\\,\\mathrm{d}(e^{-2x}) = -\\frac{1}{2}e^{-2x}\\arctan e^x + \\frac{1}{2}\\int e^{-2x}\\cdot\\frac{e^x}{1+e^{2x}}\\mathrm{d}x.$$令 $t = e^x$，后一项化为：$$\\frac{1}{2}\\int \\frac{\\mathrm{d}t}{t^2(1+t^2)} = \\frac{1}{2}\\int\\left(\\frac{1}{t^2}-\\frac{1}{1+t^2}\\right)\\mathrm{d}t = -\\frac{1}{2t} - \\frac{1}{2}\\arctan t + C.$$回代合并得 $-\\dfrac{1}{2}e^{-2x}\\arctan e^x - \\dfrac{1}{2}e^{-x} - \\dfrac{1}{2}\\arctan e^x + C$。",
      keyPoint: "拆项神器：$\\dfrac{1}{t^2(1+t^2)} = \\dfrac{1}{t^2} - \\dfrac{1}{1+t^2}$！"
    },
    {
      id: 35, sec: 1, typeId: 6, page: 84, kind: "solve", diff: 3, tags: ["经典母题", "技巧题"],
      prompt: "求不定积分 $\\int e^{2x}\\arctan\\sqrt{e^x-1}\\,\\mathrm{d}x$。",
      answer: "$\\dfrac{1}{2}e^{2x}\\arctan\\sqrt{e^x-1} - \\dfrac{1}{6}(e^x+2)\\sqrt{e^x-1} + C$",
      hint: "先把 $e^{2x}\\mathrm{d}x = \\frac{1}{2}\\mathrm{d}(e^{2x})$ 分部积分，化简后令 $t=\\sqrt{e^x-1}$。",
      solution: "分部积分：$$I = \\frac{1}{2}e^{2x}\\arctan\\sqrt{e^x-1} - \\frac{1}{2}\\int e^{2x}\\cdot\\frac{1}{1+(e^x-1)}\\cdot\\frac{e^x}{2\\sqrt{e^x-1}}\\mathrm{d}x$$$$= \\frac{1}{2}e^{2x}\\arctan\\sqrt{e^x-1} - \\frac{1}{4}\\int \\frac{e^{2x}}{\\sqrt{e^x-1}}\\mathrm{d}x.$$对后一项令 $t=\\sqrt{e^x-1}$，则 $e^x=t^2+1,\\;e^x\\mathrm{d}x=2t\\,\\mathrm{d}t$：$$\\frac{1}{4}\\int \\frac{(t^2+1)\\cdot 2t\\,\\mathrm{d}t}{t} = \\frac{1}{2}\\int(t^2+1)\\mathrm{d}t = \\frac{1}{6}t^3+\\frac{1}{2}t = \\frac{1}{6}(e^x+2)\\sqrt{e^x-1}.$$故 $I = \\dfrac{1}{2}e^{2x}\\arctan\\sqrt{e^x-1} - \\dfrac{1}{6}(e^x+2)\\sqrt{e^x-1} + C$。",
      keyPoint: "$\\arctan\\sqrt{e^x-1}$ 求导后分母 $1+(e^x-1)=e^x$ 恰好与分子的 $e^x$ 消掉，非常漂亮！"
    },
    {
      id: 36, sec: 1, typeId: 6, page: 84, kind: "solve", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "求不定积分 $\\int (\\arcsin x)^2\\,\\mathrm{d}x$。",
      answer: "$x(\\arcsin x)^2 + 2\\sqrt{1-x^2}\\arcsin x - 2x + C$",
      hint: "连续两次分部积分，第一次留 $u=(\\arcsin x)^2$，第二次留 $u=\\arcsin x$。",
      solution: "第一次分部积分：$$I = x(\\arcsin x)^2 - 2\\int \\frac{x\\arcsin x}{\\sqrt{1-x^2}}\\mathrm{d}x = x(\\arcsin x)^2 + 2\\int \\arcsin x\\,\\mathrm{d}(\\sqrt{1-x^2}).$$第二次分部积分：$$= x(\\arcsin x)^2 + 2\\sqrt{1-x^2}\\arcsin x - 2\\int \\sqrt{1-x^2}\\cdot\\frac{1}{\\sqrt{1-x^2}}\\mathrm{d}x$$$$= x(\\arcsin x)^2 + 2\\sqrt{1-x^2}\\arcsin x - 2x + C.$$",
      keyPoint: "凑出 $-\\frac{x}{\\sqrt{1-x^2}}\\mathrm{d}x = \\mathrm{d}(\\sqrt{1-x^2})$ 是本题最关键的一步！"
    },
    {
      id: 37, sec: 1, typeId: 6, page: 84, kind: "solve", diff: 3, tags: ["技巧题", "高频必考"],
      prompt: "求不定积分 $\\int e^{2x}(\\tan x+1)^2\\,\\mathrm{d}x$。",
      answer: "$e^{2x}\\tan x + C$",
      hint: "展开平方并利用 $\\tan^2 x + 1 = \\sec^2 x$，拆成两项后只对其中一项分部积分（或直接看出乘积导数）。",
      solution: "展开被积函数：$$\\int e^{2x}(\\tan^2 x + 2\\tan x + 1)\\mathrm{d}x = \\int e^{2x}\\sec^2 x\\,\\mathrm{d}x + \\int 2e^{2x}\\tan x\\,\\mathrm{d}x.$$对前一项分部积分：$$\\int e^{2x}\\mathrm{d}(\\tan x) = e^{2x}\\tan x - \\int 2e^{2x}\\tan x\\,\\mathrm{d}x.$$与后一项恰好正负相消，得 $$e^{2x}\\tan x + C.$$",
      keyPoint: "见到 $e^{kx}[g(x)+\\frac{1}{k}g'(x)]$ 结构，直接认出原函数是 $\\frac{1}{k}e^{kx}g(x)+C$！"
    },

    // ==================== 题型 7：先作代换，再使用分部积分公式计算 ====================
    {
      id: 38, sec: 1, typeId: 7, page: 84, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设 $f'(x^2)=\\ln x\\;(x\\gt 0)$，求 $f(x)$。",
      answer: "$f(x)=\\dfrac{1}{2}x(\\ln x - 1) + C$",
      hint: "令 $t = x^2$（$t\\gt 0$），则 $x = \\sqrt{t}$，得 $f'(t)=\\frac{1}{2}\\ln t$。",
      solution: "令 $t = x^2\\;(t\\gt 0)$，则 $x = \\sqrt{t}$，故 $f'(t) = \\ln\\sqrt{t} = \\dfrac{1}{2}\\ln t$。<br>积分得：$$f(t) = \\frac{1}{2}\\int \\ln t\\,\\mathrm{d}t = \\frac{1}{2}(t\\ln t - t) + C = \\frac{1}{2}t(\\ln t - 1) + C.$$换回 $x$ 得 $f(x) = \\dfrac{1}{2}x(\\ln x - 1) + C$（$x\\gt 0$）。",
      keyPoint: "熟记必背积分：$\\int \\ln x\\,\\mathrm{d}x = x\\ln x - x + C$。"
    },
    {
      id: 39, sec: 1, typeId: 7, page: 84, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "$\\int \\dfrac{\\arcsin\\sqrt{x}}{\\sqrt{x}}\\,\\mathrm{d}x =$ ______。",
      answer: "$2\\sqrt{x}\\arcsin\\sqrt{x} + 2\\sqrt{1-x} + C$",
      hint: "令 $t = \\sqrt{x}$，则 $\\frac{\\mathrm{d}x}{\\sqrt{x}} = 2\\mathrm{d}t$，化为 $2\\int \\arcsin t\\,\\mathrm{d}t$。",
      solution: "令 $t = \\sqrt{x}$，则 $\\mathrm{d}x = 2t\\,\\mathrm{d}t$：$$\\int \\frac{\\arcsin t}{t}\\cdot 2t\\,\\mathrm{d}t = 2\\int \\arcsin t\\,\\mathrm{d}t = 2(t\\arcsin t + \\sqrt{1-t^2}) + C.$$回代得 $2\\sqrt{x}\\arcsin\\sqrt{x} + 2\\sqrt{1-x} + C$。",
      keyPoint: "熟记必背积分：$\\int \\arcsin t\\,\\mathrm{d}t = t\\arcsin t + \\sqrt{1-t^2} + C$。"
    },
    {
      id: 40, sec: 1, typeId: 7, page: 84, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "求不定积分 $\\int \\dfrac{e^{\\sqrt{x}}\\sin\\sqrt{x}}{2\\sqrt{x}}\\,\\mathrm{d}x$。",
      answer: "$\\dfrac{1}{2}e^{\\sqrt{x}}(\\sin\\sqrt{x} - \\cos\\sqrt{x}) + C$",
      hint: "凑 $\\frac{\\mathrm{d}x}{2\\sqrt{x}} = \\mathrm{d}(\\sqrt{x})$，令 $t=\\sqrt{x}$，再用 [31] 的结论！",
      solution: "令 $t = \\sqrt{x}$，则 $\\mathrm{d}t = \\dfrac{\\mathrm{d}x}{2\\sqrt{x}}$：$$\\int e^t\\sin t\\,\\mathrm{d}t = \\frac{1}{2}e^t(\\sin t - \\cos t) + C.$$回代得 $\\dfrac{1}{2}e^{\\sqrt{x}}(\\sin\\sqrt{x} - \\cos\\sqrt{x}) + C$。",
      keyPoint: "背熟 $\\int e^t\\sin t\\,\\mathrm{d}t = \\frac{1}{2}e^t(\\sin t - \\cos t)+C$，考场节省 3 分钟！"
    },
    {
      id: 41, sec: 1, typeId: 7, page: 84, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "求不定积分 $\\int e^{2x}\\cos e^x\\,\\mathrm{d}x$。",
      answer: "$e^x\\sin e^x + \\cos e^x + C$",
      hint: "把 $e^{2x}\\mathrm{d}x$ 拆成 $e^x\\cdot\\mathrm{d}(e^x)$，令 $t=e^x$ 后分部积分。",
      solution: "令 $t = e^x$，则 $e^x\\mathrm{d}x = \\mathrm{d}t$：$$\\int e^x\\cos e^x\\,\\mathrm{d}(e^x) = \\int t\\cos t\\,\\mathrm{d}t = t\\sin t - \\int \\sin t\\,\\mathrm{d}t = t\\sin t + \\cos t + C.$$回代得 $e^x\\sin e^x + \\cos e^x + C$。",
      keyPoint: "指数外乘三角内含指数时，先把一个 $e^x$ 凑进微分号！"
    },
    {
      id: 42, sec: 1, typeId: 7, page: 85, kind: "solve", diff: 3, tags: ["技巧题"],
      prompt: "设 $f(\\ln x) = \\dfrac{\\ln(1+x)}{x}$，求 $\\int f(x)\\,\\mathrm{d}x$。",
      answer: "$x - (1+e^{-x})\\ln(1+e^x) + C$",
      hint: "令 $t=\\ln x \\Rightarrow x=e^t$ 得 $f(t)=e^{-t}\\ln(1+e^t)$，再分部积分！",
      solution: "令 $t = \\ln x$，则 $x = e^t$，故 $f(t) = e^{-t}\\ln(1+e^t)$。因此：$$\\int f(x)\\mathrm{d}x = \\int e^{-x}\\ln(1+e^x)\\mathrm{d}x = -\\int \\ln(1+e^x)\\mathrm{d}(e^{-x})$$$$= -e^{-x}\\ln(1+e^x) + \\int e^{-x}\\cdot\\frac{e^x}{1+e^x}\\mathrm{d}x = -e^{-x}\\ln(1+e^x) + \\int \\frac{1}{1+e^x}\\mathrm{d}x.$$对后一项上下同乘 $e^{-x}$（或分子写成 $(1+e^x)-e^x$）：$$\\int \\frac{(1+e^x)-e^x}{1+e^x}\\mathrm{d}x = x - \\ln(1+e^x) + C.$$合并得 $x - (1+e^{-x})\\ln(1+e^x) + C$。",
      keyPoint: "经典技巧：$\\int \\dfrac{\\mathrm{d}x}{1+e^x} = \\int\\left(1-\\dfrac{e^x}{1+e^x}\\right)\\mathrm{d}x = x - \\ln(1+e^x) + C$。"
    },

    // ==================== 题型 8：已知函数的原函数，使用分部积分公式计算 ====================
    {
      id: 43, sec: 1, typeId: 8, page: 85, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "已知 $f(x)$ 的一个原函数为 $(1+\\sin x)\\ln x$，求 $\\int xf'(x)\\,\\mathrm{d}x$。",
      answer: "$x\\cos x\\ln x + (1+\\sin x) - (1+\\sin x)\\ln x + C$",
      hint: "直接分部积分 $\\int xf'(x)\\mathrm{d}x = xf(x) - \\int f(x)\\mathrm{d}x$，其中 $\\int f(x)\\mathrm{d}x$ 就是题目给的原函数！",
      solution: "设 $F(x)=(1+\\sin x)\\ln x$，则 $f(x) = F'(x) = \\cos x\\ln x + \\dfrac{1+\\sin x}{x}$。<br>分部积分得：$$\\int xf'(x)\\mathrm{d}x = \\int x\\,\\mathrm{d}f(x) = xf(x) - \\int f(x)\\mathrm{d}x = xf(x) - F(x) + C$$$$= x\\cos x\\ln x + (1+\\sin x) - (1+\\sin x)\\ln x + C.$$",
      keyPoint: "题型 8 万能公式：$\\int xf'(x)\\mathrm{d}x = xf(x) - F(x) + C$，无需再积第二次！"
    },
    {
      id: 44, sec: 1, typeId: 8, page: 85, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "已知 $\\sin x$ 是 $f(x)$ 的一个原函数，则 $\\int xf(x)\\,\\mathrm{d}x =$ ______。",
      answer: "$x\\sin x + \\cos x + C$",
      hint: "已知原函数 $F(x)=\\sin x$，故 $f(x)\\mathrm{d}x = \\mathrm{d}(\\sin x)$，直接分部积分！",
      solution: "$$\\int xf(x)\\mathrm{d}x = \\int x\\,\\mathrm{d}(\\sin x) = x\\sin x - \\int \\sin x\\,\\mathrm{d}x = x\\sin x + \\cos x + C.$$",
      keyPoint: "题目给什么原函数，就把 $f(x)\\mathrm{d}x$ 直接替换成 $\\mathrm{d}[F(x)]$。"
    },
    {
      id: 45, sec: 1, typeId: 8, page: 85, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设 $f(x)$ 的一个原函数为 $e^{x^2}$，求 $\\int xf''(x)\\,\\mathrm{d}x$。",
      answer: "$4x^3 e^{x^2} + C$",
      hint: "先分部积分降阶：$\\int xf''(x)\\mathrm{d}x = xf'(x) - f(x) + C$，再把 $f(x), f'(x)$ 求出代入。",
      solution: "由题意 $f(x) = (e^{x^2})' = 2xe^{x^2}$，故 $f'(x) = (2+4x^2)e^{x^2}$。<br>分部积分：$$\\int xf''(x)\\mathrm{d}x = xf'(x) - \\int f'(x)\\mathrm{d}x = xf'(x) - f(x) + C$$$$= x(2+4x^2)e^{x^2} - 2xe^{x^2} + C = 4x^3 e^{x^2} + C.$$",
      keyPoint: "一次项 $2xe^{x^2}$ 刚好正负抵消，结果非常简洁！"
    },

    // ==================== 题型 9：有理函数的积分 ====================
    {
      id: 46, sec: 1, typeId: 9, page: 86, kind: "solve", diff: 3, tags: ["高频必考", "经典母题"],
      prompt: "求下列不定积分：<br>(1) $\\int \\dfrac{x^3}{x+3}\\,\\mathrm{d}x$；&nbsp;&nbsp;(2) $\\int \\dfrac{1}{(x^2+1)(x+1)^2}\\,\\mathrm{d}x$；<br>(3) $\\int \\dfrac{4x+3}{(x-2)^3}\\,\\mathrm{d}x$；&nbsp;&nbsp;(4) $\\int \\dfrac{1}{x(x+1)(x^2+x+1)}\\,\\mathrm{d}x$。",
      answer: "(1) $\\dfrac{1}{3}x^3 - \\dfrac{3}{2}x^2 + 9x - 27\\ln|x+3| + C$；(2) $\\dfrac{1}{2}\\ln|x+1| - \\dfrac{1}{4}\\ln(x^2+1) - \\dfrac{1}{2(x+1)} + C$；(3) $-\\dfrac{4}{x-2} - \\dfrac{11}{2(x-2)^2} + C$；(4) $\\ln\\left|\\dfrac{x}{x+1}\\right| - \\dfrac{2}{\\sqrt{3}}\\arctan\\dfrac{2x+1}{\\sqrt{3}} + C$",
      hint: "(1) 假分式用 $x^3+27-27$ 因式分解；(2)(4) 部分分式待定系数法；(3) 令 $t=x-2$！",
      solution: "(1) $x^3 = (x^3+27)-27 = (x+3)(x^2-3x+9)-27$，故原式 $= \\int\\left(x^2-3x+9-\\dfrac{27}{x+3}\\right)\\mathrm{d}x = \\dfrac{1}{3}x^3 - \\dfrac{3}{2}x^2 + 9x - 27\\ln|x+3| + C$；<br>(2) 拆分为 $\\dfrac{A}{x+1}+\\dfrac{B}{(x+1)^2}+\\dfrac{Cx+D}{x^2+1}$。令 $x=-1$ 得 $B=\\frac{1}{2}$；对比系数得 $A=\\frac{1}{2},\\;C=-\\frac{1}{2},\\;D=0$。逐项积分得 $\\dfrac{1}{2}\\ln|x+1| - \\dfrac{1}{4}\\ln(x^2+1) - \\dfrac{1}{2(x+1)} + C$；<br>(3) 令 $t=x-2$，则 $4x+3=4t+11$：$\\int\\left(\\dfrac{4}{t^2}+\\dfrac{11}{t^3}\\right)\\mathrm{d}t = -\\dfrac{4}{x-2} - \\dfrac{11}{2(x-2)^2} + C$；<br>(4) 注意到 $x(x+1) = x^2+x$，令 $u=x^2+x$ 巧拆：$$\\frac{1}{u(u+1)} = \\frac{1}{u} - \\frac{1}{u+1} = \\frac{1}{x} - \\frac{1}{x+1} - \\frac{1}{\\left(x+\\frac{1}{2}\\right)^2+\\frac{3}{4}}.$$逐项积分得 $\\ln\\left|\\dfrac{x}{x+1}\\right| - \\dfrac{2}{\\sqrt{3}}\\arctan\\dfrac{2x+1}{\\sqrt{3}} + C$。",
      keyPoint: "第 (4) 小题发现 $x(x+1)=x^2+x$ 可瞬间拆成 $\\frac{1}{x^2+x}-\\frac{1}{x^2+x+1}$，免去四元方程组！"
    },
    {
      id: 47, sec: 1, typeId: 9, page: 86, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "求下列不定积分：<br>(1) $\\int \\dfrac{x+5}{x^2-6x+13}\\,\\mathrm{d}x$；&nbsp;&nbsp;(2) $\\int \\dfrac{x^3}{(x-1)^{10}}\\,\\mathrm{d}x$。",
      answer: "(1) $\\dfrac{1}{2}\\ln(x^2-6x+13) + 4\\arctan\\dfrac{x-3}{2} + C$；(2) $-\\dfrac{1}{6(x-1)^6} - \\dfrac{3}{7(x-1)^7} - \\dfrac{3}{8(x-1)^8} - \\dfrac{1}{9(x-1)^9} + C$",
      hint: "(1) 分子配出分母导数 $\\frac{1}{2}(2x-6)+8$，分母配方 $(x-3)^2+4$；(2) 令 $t=x-1$ 展开 $(t+1)^3$！",
      solution: "(1) $$\\int \\frac{\\frac{1}{2}(2x-6)+8}{(x-3)^2+2^2}\\mathrm{d}x = \\frac{1}{2}\\ln(x^2-6x+13) + 8\\cdot\\frac{1}{2}\\arctan\\frac{x-3}{2} + C$$$$= \\frac{1}{2}\\ln(x^2-6x+13) + 4\\arctan\\frac{x-3}{2} + C.$$<br>(2) 令 $t=x-1$，则 $x=t+1$：$$\\int \\frac{(t+1)^3}{t^{10}}\\mathrm{d}t = \\int (t^{-7}+3t^{-8}+3t^{-9}+t^{-10})\\mathrm{d}t$$$$= -\\frac{1}{6(x-1)^6} - \\frac{3}{7(x-1)^7} - \\frac{3}{8(x-1)^8} - \\frac{1}{9(x-1)^9} + C.$$",
      keyPoint: "分母是高次 $(x-a)^n$ 时，直接平移换元 $t=x-a$ 最快最不容易出错！"
    },
    {
      id: 48, sec: 1, typeId: 9, page: 86, kind: "solve", diff: 3, tags: ["高频必考", "经典母题"],
      prompt: "求不定积分 $\\int \\dfrac{3x+6}{(x-1)^2(x^2+x+1)}\\,\\mathrm{d}x$。",
      answer: "$-\\dfrac{3}{x-1} - 2\\ln|x-1| + \\ln(x^2+x+1) + C$",
      hint: "设部分分式 $\\frac{A}{x-1}+\\frac{B}{(x-1)^2}+\\frac{Cx+D}{x^2+x+1}$，先令 $x=1$ 求出 $B=3$。",
      solution: "设 $$\\frac{3x+6}{(x-1)^2(x^2+x+1)} = \\frac{A}{x-1} + \\frac{B}{(x-1)^2} + \\frac{Cx+D}{x^2+x+1}.$$通分得 $3x+6 = A(x-1)(x^2+x+1) + B(x^2+x+1) + (Cx+D)(x-1)^2$。<br>令 $x=1$ 得 $9=3B \\Rightarrow B=3$。<br>对比系数：由 $x^3$ 得 $A+C=0$；由常数项得 $-A+B+D=6 \\Rightarrow D=A+3$；由 $x^2$ 得 $B+D-2C=0 \\Rightarrow 3+(A+3)+2A=0 \\Rightarrow A=-2$，从而 $C=2,\\;D=1$。<br>因此原式 $$= \\int\\left(\\frac{-2}{x-1} + \\frac{3}{(x-1)^2} + \\frac{2x+1}{x^2+x+1}\\right)\\mathrm{d}x = -2\\ln|x-1| - \\frac{3}{x-1} + \\ln(x^2+x+1) + C.$$（因 $x^2+x+1\\gt 0$ 恒成立，无需绝对值。）",
      keyPoint: "本题恰好凑出 $Cx+D = 2x+1 = (x^2+x+1)'$，直接积出 $\\ln(x^2+x+1)$！"
    }
  ]
};
