// 高等数学习题精选精解（专科版）第二版 · 第二章 微分学 · 第一节 一元函数微分学（前半：P24–P41，[1]–[85]）
// 涵盖：一、导数概念与性质  二、一元函数求导运算  三、高阶导数  四、一元函数微分  五、微分中值定理（罗尔/拉格朗日/柯西）

window.CHAPTER_PARTS = window.CHAPTER_PARTS || {};
window.CHAPTER_PARTS["ch2a1"] = {
  chapterId: 2,
  chapterTitle: "第二章 微分学",
  chapterShort: "微分学",
  pages: "P24–P76",
  sections: [
    { id: 1, name: "第一节 一元函数微分学", short: "一·一元微分", pages: "P24–P60" }
  ],
  types: [
    { id: 1, sec: 1, name: "根据导数定义，利用所给极限式子求导数" },
    { id: 2, sec: 1, name: "利用导数的定义求函数的表达式或导函数" },
    { id: 3, sec: 1, name: "讨论分段函数分段点处的可导性" },
    { id: 4, sec: 1, name: "导数的几何意义" },
    { id: 5, sec: 1, name: "可导与连续之间的关系" },
    { id: 6, sec: 1, name: "利用导数定义讨论有关函数的连续性、间断点" },
    { id: 7, sec: 1, name: "利用求导公式及求导法则求具体函数的导数" },
    { id: 8, sec: 1, name: "利用求导公式及求导法则求抽象复合函数的导数" },
    { id: 9, sec: 1, name: "求分段函数导数" },
    { id: 10, sec: 1, name: "求隐函数导数" },
    { id: 11, sec: 1, name: "利用对数求导法求导" },
    { id: 12, sec: 1, name: "求参数方程确定函数的导数" },
    { id: 13, sec: 1, name: "求初等函数的二阶、三阶导数" },
    { id: 14, sec: 1, name: "求隐函数的二阶导数" },
    { id: 15, sec: 1, name: "求参数方程确定的函数的二阶导数" },
    { id: 16, sec: 1, name: "求 n 阶导数的通项" },
    { id: 17, sec: 1, name: "有关高阶导数的综合题" },
    { id: 18, sec: 1, name: "一元函数的微分" },
    { id: 19, sec: 1, name: "利用罗尔定理构造辅助函数证明等式" },
    { id: 20, sec: 1, name: "利用罗尔定理证明根的存在性" },
    { id: 21, sec: 1, name: "利用拉格朗日中值定理求极限" },
    { id: 22, sec: 1, name: "利用拉格朗日中值定理或单调性证明不等式" },
    { id: 23, sec: 1, name: "利用拉格朗日中值定理构造辅助函数证明" }
  ],
  notes: [
    {
      sec: 1,
      title: "一、导数的概念与性质",
      subtitle: "教材 P24–P25",
      html: `
        <div class="formula-grid">
          <div class="formula-item">
            <h4>1. 某点处的导数定义</h4>
            <p><span class="cloze">$f'(x_0) = \\lim\\limits_{\\Delta x\\to 0}\\dfrac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x} = \\lim\\limits_{x\\to x_0}\\dfrac{f(x)-f(x_0)}{x-x_0}$</span></p>
            <p>记作 $f'(x_0),\\; y'|_{x=x_0},\\; \\left.\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}\\right|_{x=x_0}$ 或 $\\left.\\dfrac{\\mathrm{d}f(x)}{\\mathrm{d}x}\\right|_{x=x_0}$。</p>
          </div>
          <div class="formula-item">
            <h4>2. 左、右导数与可导充要条件</h4>
            <p>$f'_-(x_0) = \\lim\\limits_{\\Delta x\\to 0^-}\\dfrac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x} = \\lim\\limits_{x\\to x_0^-}\\dfrac{f(x)-f(x_0)}{x-x_0}$</p>
            <p>$f'_+(x_0) = \\lim\\limits_{\\Delta x\\to 0^+}\\dfrac{f(x_0+\\Delta x)-f(x_0)}{\\Delta x} = \\lim\\limits_{x\\to x_0^+}\\dfrac{f(x)-f(x_0)}{x-x_0}$</p>
            <p><strong>充要条件：</strong><span class="cloze">$f'_-(x_0)$ 与 $f'_+(x_0)$ 都存在且相等</span>。</p>
          </div>
        </div>
        <div class="formula-grid">
          <div class="formula-item">
            <h4>3. 导数的几何意义</h4>
            <p>$f'(x_0)$ 是曲线 $y=f(x)$ 在点 $M(x_0,f(x_0))$ 处的<strong>切线斜率</strong>。</p>
            <p><strong>切线方程：</strong><span class="cloze">$y - y_0 = f'(x_0)(x - x_0)$</span></p>
            <p><strong>法线方程：</strong><span class="cloze">$y - y_0 = -\\dfrac{1}{f'(x_0)}(x - x_0)$</span>（$f'(x_0)\\neq 0$）</p>
          </div>
          <div class="formula-item">
            <h4>4. 可导性与连续性</h4>
            <p><strong>定理：</strong>可导 $\\Rightarrow$ 一定连续；反之连续<strong>不一定</strong>可导（反例：$y=|x|$ 在 $x=0$ 处）。</p>
            <p><strong>等价命题：</strong>不连续 $\\Rightarrow$ 一定不可导！分段点判断可导性先看是否连续。</p>
          </div>
        </div>
      `
    },
    {
      sec: 1,
      title: "二、一元函数的求导运算（16 个基本公式 + 法则）",
      subtitle: "教材 P29–P30",
      html: `
        <table class="formula-table">
          <thead>
            <tr><th>基本函数导数</th><th>基本函数导数</th></tr>
          </thead>
          <tbody>
            <tr><td>$(c)' = 0$</td><td>$(x^\\mu)' = \\mu x^{\\mu-1}\\,(\\mu\\in\\mathbf{R})$</td></tr>
            <tr><td>$(\\sin x)' = \\cos x$</td><td>$(\\cos x)' = -\\sin x$</td></tr>
            <tr><td>$(\\tan x)' = \\sec^2 x$</td><td>$(\\cot x)' = -\\csc^2 x$</td></tr>
            <tr><td>$(\\sec x)' = \\sec x\\tan x$</td><td>$(\\csc x)' = -\\csc x\\cot x$</td></tr>
            <tr><td>$(a^x)' = a^x\\ln a\\,(a>0,a\\neq 1)$</td><td>$(e^x)' = e^x$</td></tr>
            <tr><td>$(\\log_a x)' = \\dfrac{1}{x\\ln a}\\,(a>0,a\\neq 1)$</td><td>$(\\ln x)' = \\dfrac{1}{x}$</td></tr>
            <tr><td>$(\\arcsin x)' = \\dfrac{1}{\\sqrt{1-x^2}}$</td><td>$(\\arccos x)' = -\\dfrac{1}{\\sqrt{1-x^2}}$</td></tr>
            <tr><td>$(\\arctan x)' = \\dfrac{1}{1+x^2}$</td><td>$(\\operatorname{arccot} x)' = -\\dfrac{1}{1+x^2}$</td></tr>
          </tbody>
        </table>
        <div class="formula-grid">
          <div class="formula-item">
            <h4>四则、复合与反函数法则</h4>
            <p>$(u\\pm v)' = u'\\pm v'$, $\\;(uv)' = u'v + uv'$, $\\;\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}$</p>
            <p><strong>复合（链式）：</strong>$[f(\\varphi(x))]' = f'(\\varphi(x))\\cdot\\varphi'(x)$</p>
            <p><strong>反函数：</strong>$f'(x) = \\dfrac{1}{\\varphi'(y)}$ 或 $\\dfrac{\\mathrm{d}y}{\\mathrm{d}x} = \\dfrac{1}{\\mathrm{d}x/\\mathrm{d}y}$</p>
          </div>
          <div class="formula-item">
            <h4>隐函数与参数方程求导</h4>
            <p><strong>隐函数：</strong>方程 $F(x,y)=0$ 两端对 $x$ 求导，注意 $y=y(x)$ 含内层导数 $y'$，最后解出 $y'$。</p>
            <p><strong>参数方程：</strong>$\\begin{cases}x=\\varphi(t)\\\\y=\\psi(t)\\end{cases}\\Rightarrow$ <span class="cloze">$\\dfrac{\\mathrm{d}y}{\\mathrm{d}x} = \\dfrac{\\psi'(t)}{\\varphi'(t)}$</span></p>
          </div>
        </div>
      `
    },
    {
      sec: 1,
      title: "三、高阶导数与莱布尼茨公式",
      subtitle: "教材 P33–P34",
      html: `
        <div class="note-callout">
          <strong>莱布尼茨公式：</strong>$[uv]^{(n)} = \\sum\\limits_{k=0}^{n} C_n^k u^{(n-k)}v^{(k)} = u^{(n)}v + nu^{(n-1)}v' + \\dfrac{n(n-1)}{2!}u^{(n-2)}v'' + \\cdots + nu'v^{(n-1)} + uv^{(n)}$。<br>
          <strong>考场诀窍：</strong>通常把<strong>多项式</strong>选作 $v$，求导几下就变成 $0$，展开式只剩前 2–3 项！
        </div>
        <table class="formula-table">
          <thead><tr><th>常见函数</th><th>$n$ 阶导数通项公式</th></tr></thead>
          <tbody>
            <tr><td>$(e^{ax})^{(n)}$</td><td><span class="cloze">$a^n e^{ax}$</span></td></tr>
            <tr><td>$(a^x)^{(n)}$</td><td><span class="cloze">$a^x(\\ln a)^n$</span></td></tr>
            <tr><td>$(\\sin ax)^{(n)}$</td><td><span class="cloze">$a^n \\sin\\!\\left(ax + \\dfrac{n\\pi}{2}\\right)$</span></td></tr>
            <tr><td>$(\\cos ax)^{(n)}$</td><td><span class="cloze">$a^n \\cos\\!\\left(ax + \\dfrac{n\\pi}{2}\\right)$</span></td></tr>
            <tr><td>$\\left(\\dfrac{1}{ax+b}\\right)^{(n)}$</td><td><span class="cloze">$(-1)^n \\dfrac{n!\\,a^n}{(ax+b)^{n+1}}$</span></td></tr>
            <tr><td>$(\\ln(1+x))^{(n)}$</td><td><span class="cloze">$(-1)^{n-1} \\dfrac{(n-1)!}{(1+x)^n}$</span></td></tr>
          </tbody>
        </table>
      `
    },
    {
      sec: 1,
      title: "四、一元函数的微分 & 五、微分中值定理",
      subtitle: "教材 P35–P37",
      html: `
        <div class="formula-grid">
          <div class="formula-item">
            <h4>一元函数的微分</h4>
            <p>若 $\\Delta y = A\\Delta x + o(\\Delta x)$，则称可微，微分 $\\mathrm{d}y = A\\Delta x = f'(x)\\,\\mathrm{d}x$。</p>
            <p><strong>一阶微分形式不变性：</strong>无论 $u$ 是自变量还是中间变量，$\\mathrm{d}y = f'(u)\\,\\mathrm{d}u$。</p>
            <p><strong>一元函数里：</strong><span class="cloze">可微 $\\iff$ 可导 $\\Rightarrow$ 连续</span>。</p>
          </div>
          <div class="formula-item">
            <h4>三大微分中值定理</h4>
            <p><strong>1. 罗尔定理：</strong>$[a,b]$ 连续、$(a,b)$ 可导、$f(a)=f(b)$ $\\Rightarrow \\exists\\xi\\in(a,b),\\; f'(\\xi)=0$。</p>
            <p><strong>2. 拉格朗日中值定理：</strong>$[a,b]$ 连续、$(a,b)$ 可导 $\\Rightarrow \\exists\\xi\\in(a,b),\\; f(b)-f(a)=f'(\\xi)(b-a)$。</p>
            <p><strong>3. 柯西中值定理：</strong>$[a,b]$ 连续、$(a,b)$ 可导、$g'(x)\\neq 0$ $\\Rightarrow \\exists\\xi\\in(a,b),\\; \\dfrac{f(b)-f(a)}{g(b)-g(a)}=\\dfrac{f'(\\xi)}{g'(\\xi)}$。</p>
          </div>
        </div>
      `
    }
  ],
  knowledgeCards: [
    {
      id: "ch2_deriv_def",
      title: "导数定义与凑配公式（小题必考秒杀）",
      keywords: ["导数定义", "可导", "f'(", "左导数", "右导数", "Δx", "单侧导数"],
      summary: "记住「一动一静、同变同号」；凑出 f(x₀+□) − f(x₀) 再除以 □",
      html: `
        <p><strong>① 核心模板：</strong>$\\lim\\limits_{\\square\\to 0}\\dfrac{f(x_0+\\square)-f(x_0)}{\\square} = f'(x_0)$。不管 $\\square$ 是 $2h$、$-2h$ 还是 $\\sin^2 x$，只要<strong>上下完全一致且趋于 $0$</strong>，极限就是 $f'(x_0)$！</p>
        <p><strong>② 常见陷阱：</strong><br>• 必须出现一个<strong>固定的 $f(x_0)$</strong>（题目没给就自己“加一项再减一项”！）；<br>• 只能凑成 $x_0+h^2$（恒正）时，只能推出<strong>右导数</strong> $f'_+(x_0)$，不能推出双侧可导！</p>
        <div class="kc-example">例：$\\lim\\limits_{h\\to 0}\\dfrac{f(a-2h)-f(a)}{h} = -2\\lim\\limits_{h\\to 0}\\dfrac{f(a-2h)-f(a)}{-2h} = -2f'(a)$。</div>
      `
    },
    {
      id: "ch2_diff_cont",
      title: "可导与连续的关系（别搞反方向！）",
      keywords: ["连续", "不可导", "间断点", "分段点", "绝对值"],
      summary: "可导一定连续，连续不一定可导；遇到 |x−a|·g(x) 直接看 g(a) 是否为 0",
      html: `
        <p><strong>① 箭头方向：</strong><strong>可导 $\\iff$ 可微 $\\implies$ 连续</strong>。反过来<strong>不成立</strong>！最经典的反例是 $y=|x|$ 在 $x=0$ 处：连续，但有尖角（左导 $-1$、右导 $+1$），所以不可导。</p>
        <p><strong>② 考场神结论：</strong>若 $g(x)$ 在 $x=a$ 处连续，则 $|x-a|g(x)$ 在 $x=a$ 处可导 $\\iff$ <strong>$g(a)=0$</strong>！</p>
        <p><strong>③ 分段点检查三步：</strong>① 先算函数值 $f(x_0)$；② 算左右极限看是否连续（不连续直接判不可导！）；③ 再用定义算 $f'_-(x_0)$ 和 $f'_+(x_0)$ 是否存在且相等。</p>
      `
    },
    {
      id: "ch2_chain_rule",
      title: "复合函数链式求导（像剥洋葱一样）",
      keywords: ["复合", "arctan", "cos", "sin", "e^", "求导法则", "抽象复合"],
      summary: "从最外层开始求导，里面原样照抄，再乘以内层的导数，直到只剩 x",
      html: `
        <p><strong>① 剥洋葱法则：</strong>如果函数是 $y = f(g(h(x)))$，求导就一层层剥：<br>$y' = f'(g(h(x))) \\cdot g'(h(x)) \\cdot h'(x)$。</p>
        <p><strong>② 抽象函数最容易错的地方：</strong><br>问“$f(3x-2)$ 的导数”时，结果是 $f'(3x-2)\\cdot 3$；而问“$y=f(u)$ 在 $x=0$ 处的值”时，先把 $x=0$ 代出 $u_0$，再算 $f'(u_0)\\cdot u'(0)$！</p>
        <div class="kc-example">例：$(\\cos e^{-\\sqrt{x}})' = (-\\sin e^{-\\sqrt{x}})\\cdot e^{-\\sqrt{x}}\\cdot\\left(-\\dfrac{1}{2\\sqrt{x}}\\right)$。共 4 层，每一层一个因子，绝不漏乘！</div>
      `
    },
    {
      id: "ch2_implicit",
      title: "隐函数求导（看见 y 就想着它是 y(x)）",
      keywords: ["隐函数", "切线", "法线", "d^2y"],
      summary: "方程两边同时对 x 求导，凡是对 y 求导的项后面都要乘上 y′",
      html: `
        <p><strong>① 核心心法：</strong>把 $y$ 当成一个“装着 $x$ 的黑盒子”，所以 $(y^3)' = 3y^2\\cdot y'$，$(e^y)' = e^y\\cdot y'$，$(xy)' = y + xy'$（乘法法则！）。</p>
        <p><strong>② 求某点数值导数最快方法：</strong><strong>先求一次导后立刻把 $(x_0, y_0)$ 代进去解 $y'(x_0)$</strong>，千万别费劲先通分整理！求二阶导同理，再求一次导后把 $x_0, y_0, y'(x_0)$ 一起代入解 $y''(x_0)$。</p>
        <div class="kc-example">切线斜率 $k_{\\text{切}} = y'(x_0)$；法线斜率 $k_{\\text{法}} = -\\dfrac{1}{y'(x_0)}$（两斜率乘积为 $-1$）。</div>
      `
    },
    {
      id: "ch2_log_diff",
      title: "对数求导法（幂指函数 & 多层根号神器）",
      keywords: ["对数求导", "幂指", "x^{x", "\\sqrt{"],
      summary: "遇 x^x 或一堆乘除开根号，先两边取 ln 变加减，再求导乘回 y",
      html: `
        <p><strong>① 什么时候用？</strong><br>• 底数和指数<strong>同时含 $x$</strong> 的幂指函数（如 $x^{x^2}$、$x^{-x^x}$）；<br>• 很多项乘除、多重根号（如 $\\sqrt{e^{1/x}\\sqrt{x\\sqrt{\\sin x}}}$）。</p>
        <p><strong>② 标准三步：</strong><br>① 两边取自然对数：$\\ln y = \\cdots$（利用 $\\ln(ab)=\\ln a+\\ln b$、$\\ln a^b=b\\ln a$）；<br>② 两边对 $x$ 求导：$\\dfrac{y'}{y} = (\\text{右边})'$；<br>③ 乘回 $y$：$y' = y\\cdot(\\text{右边})'$。</p>
        <div class="kc-example">超级提醒：$x^{x^2}$ 既不是幂函数也不是指数函数，<strong>千万别套 $(x^n)'=nx^{n-1}$ 或 $(a^x)'=a^x\\ln a$！</strong></div>
      `
    },
    {
      id: "ch2_parametric",
      title: "参数方程一、二阶导数（二阶导必错警告！）",
      keywords: ["参数方程", "\\mathrm{d}t", "d^2y", "二阶导"],
      summary: "一阶导是 y′(t)/x′(t)；二阶导千万别写成 y″(t)/x″(t)，必须再除以 x′(t)！",
      html: `
        <p><strong>① 一阶导：</strong>$\\dfrac{\\mathrm{d}y}{\\mathrm{d}x} = \\dfrac{y'(t)}{x'(t)}$。</p>
        <p><strong>② 二阶导（高频头号陷阱！）：</strong><br>二阶导是对 <strong>$x$</strong> 再求导，不是对 $t$！所以要把算出来的一阶导 $\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}$ 当成新的 $t$ 的函数，对 $t$ 求导后<strong>再除以一次 $x'(t)$</strong>：</p>
        <div class="kc-example">$$\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2} = \\frac{\\frac{\\mathrm{d}}{\\mathrm{d}t}\\left(\\frac{\\mathrm{d}y}{\\mathrm{d}x}\\right)}{x'(t)} = \\frac{y''(t)x'(t) - y'(t)x''(t)}{[x'(t)]^3}$$</div>
      `
    },
    {
      id: "ch2_leibniz",
      title: "高阶导数与莱布尼茨公式",
      keywords: ["莱布尼茨", "n阶导", "f^{(n)}", "高阶导数", "2021", "2022"],
      summary: "乘积求 n 阶导用莱布尼茨（多项式放 v）；求 x=0 处高阶导也可用泰勒展开对比系数",
      html: `
        <p><strong>① 莱布尼茨公式（长得像二项式定理）：</strong><br>$(uv)^{(n)} = u^{(n)}v + nu^{(n-1)}v' + \\dfrac{n(n-1)}{2!}u^{(n-2)}v'' + \\cdots + uv^{(n)}$。</p>
        <p><strong>② 奇偶性秒杀：</strong>偶函数的<strong>奇数阶</strong>导数在 $x=0$ 处必为 $0$；奇函数的<strong>偶数阶</strong>导数在 $x=0$ 处必为 $0$！（如 $\\sin 3x$ 的 $2022$ 阶导在 $0$ 处必为 $0$！）</p>
        <div class="kc-example">记住常用：$(\\frac{1}{1+x})^{(n)} = \\frac{(-1)^n n!}{(1+x)^{n+1}}$，$(e^x)^{(n)}=e^x$，$(2^x)^{(n)}=2^x(\\ln 2)^n$。</div>
      `
    },
    {
      id: "ch2_mvt",
      title: "罗尔与拉格朗日中值定理（怎么构造辅助函数？）",
      keywords: ["罗尔", "拉格朗日", "柯西", "辅助函数", "证明", "中值定理"],
      summary: "结论含 f′(ξ)+g′(ξ)f(ξ)=0 就找积分因子；含 f(b)−f(a) 就想拉格朗日",
      html: `
        <p><strong>① 构造辅助函数的“微分方程还原法”：</strong><br>• 看见 $f'(\\xi) + \\dfrac{k}{\\xi}f(\\xi) = 0$ $\\Rightarrow$ 乘以 $x^k$，即 $(x^k f(x))' = 0$，造 $F(x)=x^k f(x)$；<br>• 看见 $f'(\\xi) - \\lambda f(\\xi) = 0$ $\\Rightarrow$ 乘以 $e^{-\\lambda x}$，造 $F(x)=e^{-\\lambda x}f(x)$；<br>• 看见 $f(\\xi)f''(\\xi)+[f'(\\xi)]^2=0$ $\\Rightarrow$ 它是 $(f(x)f'(x))'=0$，造 $F(x)=f(x)f'(x)$！</p>
        <p><strong>② 证明根的个数：</strong>若 $f$ 有 $m$ 个不同零点，则由罗尔定理 $f'$ 至少有 $m-1$ 个不同零点。</p>
        <p><strong>③ 拉格朗日不等式套路：</strong>把不等式改写成 $\\text{下界}\\lt\\dfrac{f(b)-f(a)}{b-a}\\lt\\text{上界}$，然后对 $f$ 在 $[a,b]$ 用拉格朗日，比较 $f'(\\xi)$ 的范围即可！</p>
      `
    }
  ],
  tutorSteps: {
    5: [
      { t: "第一步：先挖出隐藏条件 f(1) = 0", c: "题目只说 $\\lim\\limits_{x\\to 0}\\dfrac{f(e^{x^2})-3f(1+\\sin^2 x)}{x^2}=2$。看分母 $x^2\\to 0$，极限又存在，所以分子必须也趋于 $0$！<br>因为 $f$ 在 $x=1$ 处可导（必连续），所以 $x\\to 0$ 时 $e^{x^2}\\to 1,\\;1+\\sin^2 x\\to 1$，分子趋于 $f(1)-3f(1)=-2f(1)=0$，因此 <strong>$f(1)=0$</strong>！" },
      { t: "第二步：把 0 写成 f(1)，拆成两项", c: "既然 $f(1)=0$，我们可以免费补进 $-f(1)+3f(1)$：$$\\frac{[f(e^{x^2})-f(1)] - 3[f(1+\\sin^2 x)-f(1)]}{x^2}$$" },
      { t: "第三步：各自套导数定义模板", c: "• 第一项：$\\dfrac{f(e^{x^2})-f(1)}{e^{x^2}-1}\\cdot\\dfrac{e^{x^2}-1}{x^2}\\to f'(1)\\cdot 1 = f'(1)$（因为 $e^{x^2}-1\\sim x^2$）；<br>• 第二项：$-3\\cdot\\dfrac{f(1+\\sin^2 x)-f(1)}{\\sin^2 x}\\cdot\\dfrac{\\sin^2 x}{x^2}\\to -3f'(1)\\cdot 1 = -3f'(1)$。<br>合并：$-2f'(1) = 2 \\implies$ <strong>$f'(1)=-1$</strong>！" }
    ],
    14: [
      { t: "第一步：找所有让绝对值为 0 的“尖角嫌疑点”", c: "把绝对值里面因式分解：$x^3-x = x(x^2-1) = x(x-1)(x+1)$。<br>所以绝对值里的零点有 3 个：$x=-1,\\;0,\\;1$。" },
      { t: "第二步：把外面的多项式也因式分解", c: "$x^2-x-2 = (x-2)(x+1)$。它恰好在 <strong>$x=-1$</strong> 处也为 $0$！" },
      { t: "第三步：用“消尖角口诀”秒判", c: "对于 $|x-a|\\cdot g(x)$（$g$ 连续），在 $x=a$ 可导 $\\iff g(a)=0$：<br>• $x=-1$：外面有 $(x+1)$ 消掉尖角（$g(-1)=0$）→ <strong>可导</strong>！<br>• $x=0$：外面 $(0^2-0-2)=-2\\neq 0$ → <strong>不可导</strong>！<br>• $x=1$：外面 $(1^2-1-2)=-2\\neq 0$ → <strong>不可导</strong>！<br>所以不可导点共有 <strong>2 个</strong>，选 <strong>B</strong>！" }
    ],
    19: [
      { t: "第一步：先看懂这个奇特的分段函数", c: "• $x\\le 0$ 时就是直线 $f(x)=x$，所以 $f(0)=0$，左导数 $f'_-(0)=1$。<br>• $x\\gt 0$ 时把 $(0,1]$ 切成无数小段 $(\\frac{1}{n+1},\\frac{1}{n}]$，每一段上是个平台阶 $f(x)=\\frac{1}{n}$。" },
      { t: "第二步：判断右连续与右导数", c: "当 $x\\in\\left(\\frac{1}{n+1},\\frac{1}{n}\\right]$ 时，有 $\\frac{1}{n+1}\\lt x\\le\\frac{1}{n}$。两边同时取倒数再乘 $\\frac{1}{n}$：$$1 = \\frac{\\frac{1}{n}}{\\frac{1}{n}} \\le \\frac{f(x)-f(0)}{x-0} = \\frac{1/n}{x} \\lt \\frac{\\frac{1}{n}}{\\frac{1}{n+1}} = 1+\\frac{1}{n}$$" },
      { t: "第三步：夹逼准则收尾", c: "当 $x\\to 0^+$ 时，$n\\to\\infty$，$1+\\frac{1}{n}\\to 1$。由夹逼准则得 $f'_+(0)=1$！<br>因为 $f'_-(0)=f'_+(0)=1$，所以 <strong>$f(x)$ 在 $x=0$ 处可导</strong>（选 <strong>D</strong>）！" }
    ],
    34: [
      { t: "第一步：先通分，别急着分拆！", c: "$x\\neq 0$ 时，$f(x) = \\dfrac{1}{\\sin x}-\\dfrac{\\cos x}{x} = \\dfrac{x-\\sin x\\cos x}{x\\sin x} = \\dfrac{2x-\\sin 2x}{2x\\sin x}$。" },
      { t: "第二步：判断 x=0 处的连续性", c: "用等价无穷小 $\\sin 2x = 2x - \\frac{(2x)^3}{6}+o(x^3) = 2x - \\frac{4}{3}x^3+o(x^3)$，分子 $\\sim\\frac{4}{3}x^3$，分母 $\\sim 2x^2$：<br>$$\\lim_{x\\to 0}f(x) = \\lim_{x\\to 0}\\frac{\\frac{4}{3}x^3}{2x^2} = \\lim_{x\\to 0}\\frac{2}{3}x = 0 = f(0)$$所以在 $x=0$ 处<strong>连续</strong>！" },
      { t: "第三步：用定义求 f′(0)", c: "$$f'(0) = \\lim_{x\\to 0}\\frac{f(x)-f(0)}{x} = \\lim_{x\\to 0}\\frac{2x-\\sin 2x}{2x^2\\sin x} = \\lim_{x\\to 0}\\frac{\\frac{4}{3}x^3}{2x^3} = \\frac{2}{3}$$（也可以连用两次洛必达同样得到 $\\frac{2}{3}$！）" },
      { t: "第四步：拼出完整导函数 f′(x)", c: "$x\\neq 0$ 直接按公式求导：$f'(x) = -\\dfrac{\\cos x}{\\sin^2 x} + \\dfrac{x\\sin x + \\cos x}{x^2}$；<br>$x=0$ 单独写 $f'(0)=\\dfrac{2}{3}$！" }
    ],
    45: [
      { t: "第一步：认出这是三层幂指函数", c: "题目是 $y = x^{-x^x}$（注意最前面有个<strong>负号</strong>！）。底数指数都含 $x$，果断两边取自然对数！" },
      { t: "第二步：两边取 ln 降一层指数", c: "先算 $(x^x)'$：令 $u = x^x \\implies \\ln u = x\\ln x \\implies \\dfrac{u'}{u} = \\ln x + 1 \\implies u' = x^x(\\ln x + 1)$。<br>回到原题取对数：$$\\ln y = -x^x \\ln x$$" },
      { t: "第三步：两边对 x 求导再乘回 y", c: "$$\\frac{y'}{y} = -(x^x)'\\ln x - x^x\\cdot\\frac{1}{x} = -x^x\\left[(\\ln x+1)\\ln x + \\frac{1}{x}\\right]$$最后把 $y=x^{-x^x}$ 乘到右边：$$y' = -x^{-x^x}\\cdot x^x\\left[(\\ln x+1)\\ln x + \\frac{1}{x}\\right] = -x^{x-x^x}\\left[\\ln^2 x + \\ln x + \\frac{1}{x}\\right]$$" }
    ],
    54: [
      { t: "第一步：先化简隐方程，别硬对根号求导！", c: "原方程 $\\sqrt[x]{y}=\\sqrt[y]{x}\\,(x\\gt 0,y\\gt 0)$ 即 $y^{1/x}=x^{1/y}$。<br>两边取对数：$\\dfrac{\\ln y}{x} = \\dfrac{\\ln x}{y}$，交叉相乘得超漂亮对称式：<strong>$y\\ln y = x\\ln x$</strong>！" },
      { t: "第二步：求一阶导 y′", c: "两边对 $x$ 求导：$(y'\\ln y + y\\cdot\\frac{y'}{y}) = \\ln x + 1$，整理得：$$(1+\\ln y)y' = 1+\\ln x \\implies y' = \\frac{1+\\ln x}{1+\\ln y}$$（当 $y\\neq e^{-1}$ 时）" },
      { t: "第三步：再求二阶导 y″ 并把 y′ 代回去", c: "对 $y' = \\dfrac{1+\\ln x}{1+\\ln y}$ 用商的求导法则：$$y'' = \\frac{\\frac{1}{x}(1+\\ln y) - (1+\\ln x)\\frac{y'}{y}}{(1+\\ln y)^2}$$把 $y' = \\dfrac{1+\\ln x}{1+\\ln y}$ 代入并通分得：$$y'' = \\frac{1}{x(1+\\ln y)} - \\frac{(1+\\ln x)^2}{y(1+\\ln y)^3} = \\frac{y(1+\\ln y)^2 - x(1+\\ln x)^2}{xy(1+\\ln y)^3}$$" }
    ],
    57: [
      { t: "第一步：先算 x′(t) 和 y′(t)", c: "$x'(t) = \\dfrac{1}{1+t^2}$，$y'(t) = 3 + 3t^2 = 3(1+t^2)$。" },
      { t: "第二步：求一阶导 dy/dx（先别代数字！）", c: "$$\\frac{\\mathrm{d}y}{\\mathrm{d}x} = \\frac{y'(t)}{x'(t)} = \\frac{3(1+t^2)}{\\frac{1}{1+t^2}} = 3(1+t^2)^2$$太舒服了，分母直接消没了！" },
      { t: "第三步：二阶导记住一定要再除以 x′(t)！", c: "$$\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2} = \\frac{\\frac{\\mathrm{d}}{\\mathrm{d}t}\\left[3(1+t^2)^2\\right]}{x'(t)} = \\frac{6(1+t^2)\\cdot 2t}{\\frac{1}{1+t^2}} = 12t(1+t^2)^2$$代入 $t=1$：$12\\times 1\\times (1+1)^2 = 12\\times 4 =$ <strong>$48$</strong>！" }
    ],
    69: [
      { t: "第一步：去分母、移项变成“= 0”", c: "要证 $f'(\\xi) = -\\dfrac{2f(\\xi)}{\\xi}$，两边乘 $\\xi$ 再移项得：$$\\xi f'(\\xi) + 2f(\\xi) = 0$$" },
      { t: "第二步：凑出某个函数的导数", c: "看见 $f'$ 前面是 $x$、$f$ 前面是 $2$，两边再乘一次 $\\xi$：$$\\xi^2 f'(\\xi) + 2\\xi f(\\xi) = 0 \\iff \\left[x^2 f(x)\\right]'_{x=\\xi} = 0$$所以辅助函数就是 <strong>$F(x) = x^2 f(x)$</strong>！" },
      { t: "第三步：验证罗尔定理的 3 个条件", c: "① $F(x)$ 在 $[0,1]$ 上连续，在 $(0,1)$ 内可导；<br>② 算端点值：$F(0) = 0^2\\cdot f(0) = 0$，$F(1) = 1^2\\cdot f(1) = 1\\cdot 0 = 0$，所以 $F(0)=F(1)$！<br>③ 由罗尔定理，$\\exists\\xi\\in(0,1)$ 使 $F'(\\xi) = 2\\xi f(\\xi) + \\xi^2 f'(\\xi) = 0$。因 $\\xi\\gt 0$，同除 $\\xi^2$ 得 $f'(\\xi) = -\\dfrac{2f(\\xi)}{\\xi}$！" }
    ],
    82: [
      { t: "第一步：把 ln(a/b) 拆成 f(a) − f(b)", c: "因为 $\\ln\\dfrac{a}{b} = \\ln a - \\ln b$，且 $a\\gt b\\gt 0$，自然想到函数 <strong>$f(x) = \\ln x$</strong>，区间 <strong>$[b, a]$</strong>！" },
      { t: "第二步：对 f(x)=ln x 在 [b,a] 用拉格朗日", c: "$\\ln x$ 在 $[b,a]$ 上连续、$(b,a)$ 内可导，由拉格朗日中值定理存在 $\\xi\\in(b,a)$ 使：$$\\ln a - \\ln b = \\frac{1}{\\xi}(a - b)$$" },
      { t: "第三步：利用 b < ξ < a 放缩", c: "因为 $0\\lt b\\lt\\xi\\lt a$，取倒数（不等号掉头！）得 $\\dfrac{1}{a}\\lt\\dfrac{1}{\\xi}\\lt\\dfrac{1}{b}$。<br>两边同乘正数 $(a-b)$：$$\\frac{a-b}{a} \\lt \\ln\\frac{a}{b} \\lt \\frac{a-b}{b}$$秒证！" }
    ],
    85: [
      { t: "第一步：看右边 ξf′(ξ) + f(ξ) 是谁的导数？", c: "一眼认出它是乘法求导：<strong>$[x f(x)]' = f(x) + x f'(x)$</strong>！" },
      { t: "第二步：构造辅助函数 F(x) = x f(x)", c: "令 $F(x) = x f(x)$。它在 $[a,b]$ 上连续，在 $(a,b)$ 内可导。" },
      { t: "第三步：直接套拉格朗日中值定理", c: "存在 $\\xi\\in(a,b)$ 使：$$\\frac{F(b)-F(a)}{b-a} = F'(\\xi)$$代回 $F(x)=xf(x)$ 就是 $\\dfrac{bf(b)-af(a)}{b-a} = f(\\xi) + \\xi f'(\\xi)$！一步完成！" }
    ]
  },
  questions: [
    // ==================== 题型 1：根据导数定义，利用所给极限式子求导数 ====================
    {
      id: 1, sec: 1, typeId: 1, page: 25, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "设函数 $f(x)$ 在 $x=a$ 处可导，且 $\\lim\\limits_{h\\to 0}\\dfrac{h}{f(a-2h)-f(a)} = \\dfrac{1}{4}$，求 $f'(a)$。",
      answer: "$-2$",
      hint: "先把分式上下颠倒得到 $\\lim\\limits_{h\\to 0}\\dfrac{f(a-2h)-f(a)}{h} = 4$，再凑出分母 $-2h$。",
      solution: "由已知极限不为 $0$，取倒数得 $$\\lim_{h\\to 0}\\frac{f(a-2h)-f(a)}{h} = 4.$$ 根据导数定义，$$\\lim_{h\\to 0}\\frac{f(a-2h)-f(a)}{h} = -2\\lim_{h\\to 0}\\frac{f(a-2h)-f(a)}{-2h} = -2f'(a).$$ 因此 $-2f'(a) = 4$，解得 $f'(a) = -2$。",
      keyPoint: "极限存在且非零时可取倒数，凑配 $\\frac{f(a+kh)-f(a)}{kh}\\to f'(a)$。"
    },
    {
      id: 2, sec: 1, typeId: 1, page: 25, kind: "proof", diff: 1, tags: ["经典母题"],
      prompt: "若 $f(x)$ 在 $x=0$ 处连续，且 $\\lim\\limits_{x\\to 0}\\dfrac{f(x)}{x}$ 存在，证明 $f(x)$ 在 $x=0$ 处可导。",
      answer: "见证明过程（且 $f(0)=0,\\;f'(0)=\\lim\\limits_{x\\to 0}\\dfrac{f(x)}{x}$）",
      hint: "先利用极限存在与连续性证出 $f(0)=0$，再直接套导数定义。",
      solution: "<strong>证明：</strong>设 $\\lim\\limits_{x\\to 0}\\dfrac{f(x)}{x} = A$（$A$ 为常数）。<br>因为 $f(x)$ 在 $x=0$ 处连续，所以 $$f(0) = \\lim_{x\\to 0}f(x) = \\lim_{x\\to 0}\\left(\\frac{f(x)}{x}\\cdot x\\right) = A\\cdot 0 = 0.$$ 于是 $$\\lim_{x\\to 0}\\frac{f(x)-f(0)}{x-0} = \\lim_{x\\to 0}\\frac{f(x)}{x} = A$$ 存在，故 $f(x)$ 在 $x=0$ 处可导，且 $f'(0) = A$。",
      keyPoint: "必须先说明 $f(0)=0$（用到连续性），才能将 $\\frac{f(x)}{x}$ 改写为 $\\frac{f(x)-f(0)}{x-0}$。"
    },
    {
      id: 3, sec: 1, typeId: 1, page: 26, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "设函数 $f(x)$ 在 $x=5$ 处可导，且 $\\lim\\limits_{x\\to 5}\\dfrac{f(x)-f(5)}{(x-5)^3} = 3$，则 $f'(5) =$ ______。",
      answer: "$0$",
      hint: "把 $\\dfrac{f(x)-f(5)}{x-5}$ 拆成已知极限乘以 $(x-5)^2$。",
      solution: "由导数定义，$$f'(5) = \\lim_{x\\to 5}\\frac{f(x)-f(5)}{x-5} = \\lim_{x\\to 5}\\left[\\frac{f(x)-f(5)}{(x-5)^3}\\cdot (x-5)^2\\right] = 3\\cdot 0 = 0.$$",
      keyPoint: "高阶无穷小量级下极限非零，则一阶导数必为零。"
    },
    {
      id: 4, sec: 1, typeId: 1, page: 26, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "设函数 $y=f(x)$ 在 $x=1$ 处可导，且 $\\lim\\limits_{x\\to 1}\\dfrac{f(x)-f(1)}{x^2-1} = 3$，则 $f'(1) =$（　）。",
      options: [
        { key: "A", text: "$2$" },
        { key: "B", text: "$3$" },
        { key: "C", text: "$6$" },
        { key: "D", text: "$12$" }
      ],
      answer: "C",
      hint: "分母因式分解 $x^2-1 = (x-1)(x+1)$。",
      solution: "$$3 = \\lim_{x\\to 1}\\frac{f(x)-f(1)}{(x-1)(x+1)} = \\lim_{x\\to 1}\\frac{f(x)-f(1)}{x-1}\\cdot\\lim_{x\\to 1}\\frac{1}{x+1} = \\frac{1}{2}f'(1),$$ 故 $f'(1) = 6$，选 <strong>C</strong>。",
      keyPoint: "分母因式分解出 $(x-1)$ 后，多余因子直接代入 $x=1$。"
    },
    {
      id: 5, sec: 1, typeId: 1, page: 26, kind: "solve", diff: 2, tags: ["高频必考", "易错陷阱", "经典母题"],
      prompt: "设函数 $f(x)$ 在 $x=1$ 处可导，且 $\\lim\\limits_{x\\to 0}\\dfrac{f(e^{x^2})-3f(1+\\sin^2 x)}{x^2} = 2$，求 $f'(1)$。",
      answer: "$-1$",
      hint: "先由分母趋于 $0$ 及连续性求出 $f(1)=0$，再补进 $f(1)$ 拆成两个导数定义。",
      solution: "因为 $f(x)$ 在 $x=1$ 处可导，故在 $x=1$ 处连续。由已知极限存在且分母 $\\lim\\limits_{x\\to 0}x^2=0$，必有 $$\\lim_{x\\to 0}\\left[f(e^{x^2})-3f(1+\\sin^2 x)\\right] = f(1)-3f(1) = -2f(1) = 0,$$ 从而 $f(1)=0$。于是 $$\\begin{aligned} 2 &= \\lim_{x\\to 0}\\frac{[f(e^{x^2})-f(1)] - 3[f(1+\\sin^2 x)-f(1)]}{x^2} \\\\ &= \\lim_{x\\to 0}\\frac{f(e^{x^2})-f(1)}{e^{x^2}-1}\\cdot\\frac{e^{x^2}-1}{x^2} - 3\\lim_{x\\to 0}\\frac{f(1+\\sin^2 x)-f(1)}{\\sin^2 x}\\cdot\\frac{\\sin^2 x}{x^2} \\\\ &= f'(1)\\cdot 1 - 3f'(1)\\cdot 1 = -2f'(1). \\end{aligned}$$ 故 $f'(1) = -1$。",
      keyPoint: "不能用洛必达法则（只知一点可导，不知邻域导数连续）！必须先推 $f(1)=0$ 再用定义凑配。"
    },
    {
      id: 6, sec: 1, typeId: 1, page: 26, kind: "mcq", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "设函数 $f(x)$ 在 $x=0$ 处连续，且 $\\lim\\limits_{h\\to 0}\\dfrac{f(h^2)}{h^2} = 1$，则（　）。",
      options: [
        { key: "A", text: "$f(0)=0$ 且 $f'_-(0)$ 存在" },
        { key: "B", text: "$f(0)=1$ 且 $f'_-(0)$ 存在" },
        { key: "C", text: "$f(0)=0$ 且 $f'_+(0)$ 存在" },
        { key: "D", text: "$f(0)=1$ 且 $f'_+(0)$ 存在" }
      ],
      answer: "C",
      hint: "注意到无论 $h\\to 0^+$ 还是 $h\\to 0^-$，$h^2$ 始终只从<strong>右侧</strong>趋于 $0$！",
      solution: "由 $\\lim\\limits_{h\\to 0}\\dfrac{f(h^2)}{h^2}=1$ 及 $f(x)$ 在 $x=0$ 处连续，得 $f(0) = \\lim\\limits_{h\\to 0}f(h^2) = \\lim\\limits_{h\\to 0}\\dfrac{f(h^2)}{h^2}\\cdot h^2 = 0$。令 $t = h^2$，则 $h\\to 0$ 时 $t\\to 0^+$，故 $$f'_+(0) = \\lim_{t\\to 0^+}\\frac{f(t)-f(0)}{t} = \\lim_{h\\to 0}\\frac{f(h^2)}{h^2} = 1$$ 存在，但无法推知 $f'_-(0)$ 是否存在，选 <strong>C</strong>。",
      keyPoint: "内层增量是 $h^2$、$|h|$ 等恒正量时，极限只反映<strong>右导数</strong> $f'_+(x_0)$！"
    },
    {
      id: 7, sec: 1, typeId: 1, page: 26, kind: "mcq", diff: 2, tags: ["易错陷阱", "经典母题"],
      prompt: "设函数 $f(x)$ 在区间 $(-1,1)$ 上有定义，且 $\\lim\\limits_{x\\to 0}f(x)=0$，则（　）。",
      options: [
        { key: "A", text: "当 $\\lim\\limits_{x\\to 0}\\dfrac{f(x)}{x}=m$ 时，$f'(0)=m$" },
        { key: "B", text: "当 $f'(0)=m$ 时，$\\lim\\limits_{x\\to 0}\\dfrac{f(x)}{x}=m$" },
        { key: "C", text: "当 $\\lim\\limits_{x\\to 0}f'(x)=m$ 时，$f'(0)=m$" },
        { key: "D", text: "当 $f'(0)=m$ 时，$\\lim\\limits_{x\\to 0}f'(x)=m$" }
      ],
      answer: "B",
      hint: "题目没有说 $f(x)$ 在 $x=0$ 处<strong>连续</strong>（没说 $f(0)=0$）！",
      solution: "A、C 错：题目未给 $f(0)=0$，取反例 $f(x)=\\begin{cases}0,&x\\neq 0\\\\1,&x=0\\end{cases}$，则 A、C 条件成立但 $f$ 在 $0$ 不连续故不可导；<br>D 错：取反例 $f(x)=\\begin{cases}x^2\\sin\\frac{1}{x},&x\\neq 0\\\\0,&x=0\\end{cases}$，则 $f'(0)=0$，但 $\\lim\\limits_{x\\to 0}f'(x)$ 不存在；<br>B 对：若 $f'(0)=m$ 存在，则 $f$ 在 $x=0$ 必连续，从而 $f(0)=\\lim\\limits_{x\\to 0}f(x)=0$，于是 $\\lim\\limits_{x\\to 0}\\dfrac{f(x)}{x}=\\lim\\limits_{x\\to 0}\\dfrac{f(x)-f(0)}{x}=f'(0)=m$。选 <strong>B</strong>。",
      keyPoint: "可导必推出连续（从而确定 $f(0)=\\lim f(x)$），但仅知 $\\lim f(x)=0$ 推不出 $f(0)=0$。"
    },

    // ==================== 题型 2：利用导数的定义求函数的表达式或导函数 ====================
    {
      id: 8, sec: 1, typeId: 2, page: 26, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "若 $f(x)$ 满足条件 $f(1+x)=af(x)$，且 $f'(0)=b$（常数 $a,b\\neq 0$），求 $f'(1)$。",
      answer: "$ab$",
      hint: "先令 $x=0$ 得 $f(1)=af(0)$，再用导数定义写 $f'(1)$。",
      solution: "在 $f(1+x)=af(x)$ 中令 $x=0$，得 $f(1)=af(0)$。由导数定义，$$f'(1) = \\lim_{x\\to 0}\\frac{f(1+x)-f(1)}{x} = \\lim_{x\\to 0}\\frac{af(x)-af(0)}{x} = a\\lim_{x\\to 0}\\frac{f(x)-f(0)}{x} = af'(0) = ab.$$",
      keyPoint: "函数方程求某点导数：先代特殊值定 $f(x_0)$，再直接套定义。"
    },
    {
      id: 9, sec: 1, typeId: 2, page: 26, kind: "solve", diff: 2, tags: ["经典母题"],
      prompt: "设 $f(x)$ 在 $(-\\infty,+\\infty)$ 上有定义，对任意 $x,y\\in(-\\infty,+\\infty)$ 有 $f(x+y)=f(x)+f(y)+2xy$，且 $f'(0)$ 存在，求 $f(x)$。",
      answer: "$f(x) = x^2 + f'(0)x$",
      hint: "先令 $x=y=0$ 得 $f(0)=0$，再用导数定义求出 $f'(x)$ 后积分。",
      solution: "令 $x=y=0$ 得 $f(0)=f(0)+f(0)+0 \\implies f(0)=0$。对任意 $x\\in(-\\infty,+\\infty)$，$$f'(x) = \\lim_{\\Delta x\\to 0}\\frac{f(x+\\Delta x)-f(x)}{\\Delta x} = \\lim_{\\Delta x\\to 0}\\frac{f(\\Delta x)+2x\\Delta x}{\\Delta x} = \\lim_{\\Delta x\\to 0}\\frac{f(\\Delta x)-f(0)}{\\Delta x} + 2x = f'(0) + 2x.$$ 两边积分得 $f(x) = x^2 + f'(0)x + C$，代入 $f(0)=0$ 得 $C=0$，故 $f(x) = x^2 + f'(0)x$。",
      keyPoint: "柯西型函数方程标准三步：求 $f(0)$ → 定义求 $f'(x)$ → 积分定常数。"
    },
    {
      id: 10, sec: 1, typeId: 2, page: 26, kind: "proof", diff: 2, tags: ["经典母题"],
      prompt: "设 $f(x)$ 是 $(-\\infty,+\\infty)$ 上的非零函数，对任意 $x,y\\in(-\\infty,+\\infty)$ 有 $f(x+y)=f(x)f(y)$，且 $f'(0)=1$，证明：$f'(x)=f(x)$。",
      answer: "见证明过程",
      hint: "先找一点 $x_0$ 使 $f(x_0)\\neq 0$，证出 $f(0)=1$，再用定义算 $f'(x)$。",
      solution: "<strong>证明：</strong>因为 $f(x)$ 非零，故存在 $x_0$ 使 $f(x_0)\\neq 0$。在方程中令 $x=x_0,y=0$，得 $f(x_0)=f(x_0)f(0)$，两边同除以 $f(x_0)$ 得 $f(0)=1$。<br>于是对任意 $x\\in(-\\infty,+\\infty)$，$$f'(x) = \\lim_{\\Delta x\\to 0}\\frac{f(x+\\Delta x)-f(x)}{\\Delta x} = \\lim_{\\Delta x\\to 0}\\frac{f(x)f(\\Delta x)-f(x)}{\\Delta x} = f(x)\\lim_{\\Delta x\\to 0}\\frac{f(\\Delta x)-f(0)}{\\Delta x} = f(x)f'(0) = f(x).$$",
      keyPoint: "“非零函数”的条件专门用来约去 $f(x_0)$ 得到 $f(0)=1$。"
    },
    {
      id: 11, sec: 1, typeId: 2, page: 27, kind: "solve", diff: 2, tags: ["经典母题"],
      prompt: "设 $f(x)$ 对任意非零数 $x,y$ 有 $f(x\\cdot y)=f(x)+f(y)$，且 $f'(1)=1$，求 $f(x)$。",
      answer: "$f(x) = \\ln|x|\\;(x\\neq 0)$",
      hint: "先证 $f(1)=0,\\;f(-1)=0$，再凑 $f(x+\\Delta x)=f\\!\\left(x\\left(1+\\frac{\\Delta x}{x}\\right)\\right)$。",
      solution: "令 $x=y=1$ 得 $f(1)=2f(1)\\implies f(1)=0$；再令 $x=y=-1$ 得 $f(1)=2f(-1)\\implies f(-1)=0$。<br>对任意 $x\\neq 0$，$$f'(x) = \\lim_{\\Delta x\\to 0}\\frac{f(x+\\Delta x)-f(x)}{\\Delta x} = \\lim_{\\Delta x\\to 0}\\frac{f\\!\\left(1+\\frac{\\Delta x}{x}\\right)-f(1)}{\\frac{\\Delta x}{x}}\\cdot\\frac{1}{x} = \\frac{f'(1)}{x} = \\frac{1}{x}.$$<br>积分得：当 $x\\gt 0$ 时 $f(x)=\\ln x + C_1$，由 $f(1)=0$ 得 $C_1=0$；当 $x\\lt 0$ 时 $f(x)=\\ln(-x)+C_2$，由 $f(-1)=0$ 得 $C_2=0$。综上，$f(x)=\\ln|x|\\;(x\\neq 0)$。",
      keyPoint: "定义域含负数（非零实数），最后必须写 $\\ln|x|$ 而不能只写 $\\ln x$！"
    },

    // ==================== 题型 3：讨论分段函数分段点处的可导性 ====================
    {
      id: 12, sec: 1, typeId: 3, page: 27, kind: "mcq", diff: 1, tags: ["高频必考", "易错陷阱"],
      prompt: "设 $f(x)=\\begin{cases}\\dfrac{2}{3}x^3, & x\\le 1,\\\\ x^2, & x\\gt 1,\\end{cases}$ 则 $f(x)$ 在 $x=1$ 处的（　）。",
      options: [
        { key: "A", text: "左、右导数都存在" },
        { key: "B", text: "左导数存在，但右导数不存在" },
        { key: "C", text: "左导数不存在，但右导数存在" },
        { key: "D", text: "左、右导数都不存在" }
      ],
      answer: "B",
      hint: "千万别直接对两段求导代 $x=1$！先算 $f(1)$ 和左右极限！",
      solution: "先查连续性：$f(1)=\\frac{2}{3}$；$\\lim\\limits_{x\\to 1^-}f(x)=\\frac{2}{3}=f(1)$（左连续），而 $\\lim\\limits_{x\\to 1^+}f(x)=1\\neq f(1)$（不右连续），故右导数<strong>不存在</strong>！<br>再算左导数：$$f'_-(1)=\\lim_{x\\to 1^-}\\frac{\\frac{2}{3}x^3-\\frac{2}{3}}{x-1}=\\lim_{x\\to 1^-}\\frac{2}{3}(x^2+x+1)=2,$$ 存在。选 <strong>B</strong>。",
      keyPoint: "头号坑：直接套公式 $(x^2)'|_{x=1}=2$ 会误选 A！因为函数在 $x=1$ 根本不右连续，所以 $f'_+(1)=\\infty$ 不存在！"
    },
    {
      id: 13, sec: 1, typeId: 3, page: 27, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "设函数 $f(x)=\\begin{cases}\\dfrac{x}{1+e^{\\frac{1}{x}}}, & x\\lt 0,\\\\ 0, & x=0,\\\\ \\dfrac{2x}{1+e^x}, & x\\gt 0,\\end{cases}$ 则函数在点 $x=0$ 处的导数为 ______。",
      answer: "$1$",
      hint: "分别用定义求 $f'_-(0)$ 和 $f'_+(0)$，注意 $x\\to 0^-$ 时 $e^{1/x}\\to 0$。",
      solution: "$$f'_-(0) = \\lim_{x\\to 0^-}\\frac{f(x)-f(0)}{x} = \\lim_{x\\to 0^-}\\frac{1}{1+e^{1/x}} = \\frac{1}{1+0} = 1,$$ $$f'_+(0) = \\lim_{x\\to 0^+}\\frac{f(x)-f(0)}{x} = \\lim_{x\\to 0^+}\\frac{2}{1+e^x} = \\frac{2}{1+1} = 1.$$ 因为 $f'_-(0)=f'_+(0)=1$，所以 $f'(0)=1$。",
      keyPoint: "遇 $e^{1/x}$ 在 $x=0$ 处务必拆左右：$x\\to 0^-\\Rightarrow 1/x\\to -\\infty\\Rightarrow e^{1/x}\\to 0$。"
    },
    {
      id: 14, sec: 1, typeId: 3, page: 27, kind: "mcq", diff: 1, tags: ["高频必考", "技巧题"],
      prompt: "函数 $f(x)=(x^2-x-2)|x^3-x|$ 不可导点的个数是（　）。",
      options: [
        { key: "A", text: "$3$" },
        { key: "B", text: "$2$" },
        { key: "C", text: "$1$" },
        { key: "D", text: "$0$" }
      ],
      answer: "B",
      hint: "把 $|x^3-x|$ 与外面的 $x^2-x-2$ 都因式分解，看哪个零点被“消掉”了。",
      solution: "因为 $f(x)=(x-2)(x+1)|x(x-1)(x+1)|$，绝对值零点为 $x=-1,\\;0,\\;1$。<br>• 在 $x=-1$ 处，外部因子 $(x+1)$ 也为零，故 $f'_+(-1)=f'_-(-1)=0$，<strong>可导</strong>；<br>• 在 $x=0$ 处，$(x^2-x-2)|_{x=0}=-2\\neq 0$，左右导数分别为 $2$ 和 $-2$，<strong>不可导</strong>；<br>• 在 $x=1$ 处，$(x^2-x-2)|_{x=1}=-2\\neq 0$，左右导数互为相反数且非零，<strong>不可导</strong>。<br>故不可导点共有 $2$ 个，选 <strong>B</strong>。",
      keyPoint: "秒杀结论：$|x-a|\\cdot g(x)$ 在 $a$ 处可导 $\\iff g(a)=0$（要求 $g$ 在 $a$ 连续且其他绝对值因子在 $a$ 非零）。"
    },
    {
      id: 15, sec: 1, typeId: 3, page: 27, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "设函数 $f(x)=|x^3-1|\\varphi(x)$，其中 $\\varphi(x)$ 在 $x=1$ 处连续，则 $\\varphi(1)=0$ 是 $f(x)$ 在 $x=1$ 处可导的（　）。",
      options: [
        { key: "A", text: "充分必要条件" },
        { key: "B", text: "必要但非充分条件" },
        { key: "C", text: "充分但非必要条件" },
        { key: "D", text: "既非充分也非必要条件" }
      ],
      answer: "A",
      hint: "直接用导数定义算 $f'_+(1)$ 和 $f'_-(1)$ 令它们相等。",
      solution: "因 $f(1)=0$，故 $$f'_+(1)=\\lim_{x\\to 1^+}\\frac{(x^3-1)\\varphi(x)}{x-1}=\\lim_{x\\to 1^+}(x^2+x+1)\\varphi(x)=3\\varphi(1),$$ $$f'_-(1)=\\lim_{x\\to 1^-}\\frac{-(x^3-1)\\varphi(x)}{x-1}=-3\\varphi(1).$$ 于是 $f$ 在 $x=1$ 可导 $\\iff 3\\varphi(1)=-3\\varphi(1) \\iff \\varphi(1)=0$。选 <strong>A</strong>。",
      keyPoint: "左导数 $3\\varphi(1)$ 与右导数 $-3\\varphi(1)$ 相等的唯一可能是 $\\varphi(1)=0$。"
    },
    {
      id: 16, sec: 1, typeId: 3, page: 27, kind: "mcq", diff: 2, tags: ["高频必考"],
      prompt: "设 $f(x)$ 可导，$F(x)=f(x)(1+|\\sin x|)$，则 $f(0)=0$ 是 $F(x)$ 在 $x=0$ 处可导的（　）。",
      options: [
        { key: "A", text: "充分必要条件" },
        { key: "B", text: "充分但非必要条件" },
        { key: "C", text: "必要但非充分条件" },
        { key: "D", text: "既非充分条件又非必要条件" }
      ],
      answer: "A",
      hint: "把 $F(x)$ 拆成 $f(x) + f(x)|\\sin x|$，第一项已经可导，只需看第二项！",
      solution: "因为 $f(x)$ 可导，故 $F(x)$ 在 $x=0$ 处可导 $\\iff f(x)|\\sin x|$ 在 $x=0$ 处可导。$$\\lim_{x\\to 0^+}\\frac{f(x)\\sin x}{x}=f(0),\\qquad \\lim_{x\\to 0^-}\\frac{-f(x)\\sin x}{x}=-f(0).$$ 左右导数相等 $\\iff f(0)=-f(0)\\iff f(0)=0$。选 <strong>A</strong>。",
      keyPoint: "可导函数加不可导函数一定不可导；拆项后只需研究含绝对值的部分。"
    },
    {
      id: 17, sec: 1, typeId: 3, page: 27, kind: "mcq", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "下列函数中，在 $x=0$ 处不可导的是（　）。",
      options: [
        { key: "A", text: "$f(x)=|x|\\sin|x|$" },
        { key: "B", text: "$f(x)=|x|\\sin\\sqrt{|x|}$" },
        { key: "C", text: "$f(x)=\\cos|x|$" },
        { key: "D", text: "$f(x)=\\cos\\sqrt{|x|}$" }
      ],
      answer: "D",
      hint: "用等价无穷小 $1-\\cos u\\sim\\frac{1}{2}u^2$ 算四个选项的 $\\lim\\limits_{x\\to 0}\\frac{f(x)-f(0)}{x}$。",
      solution: "A：$\\left|\\dfrac{|x|\\sin|x|}{x}\\right|=|\\sin x|\\to 0$，可导；<br>B：$\\left|\\dfrac{|x|\\sin\\sqrt{|x|}}{x}\\right|=|\\sin\\sqrt{|x|}|\\to 0$，可导；<br>C：$\\cos|x|=\\cos x$，处处可导；<br>D：$\\dfrac{\\cos\\sqrt{|x|}-1}{x}\\sim\\dfrac{-\\frac{1}{2}|x|}{x}=\\begin{cases}-\\frac{1}{2},&x\\gt 0,\\\\\\frac{1}{2},&x\\lt 0,\\end{cases}$ 左、右导数不等，<strong>不可导</strong>！选 <strong>D</strong>。",
      keyPoint: "本题是历年真题经典：A/B/C 在 $0$ 处导数都为 $0$，D 的增量是一阶的 $|x|$。"
    },
    {
      id: 18, sec: 1, typeId: 3, page: 27, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "函数 $f(x)=\\begin{cases}\\dfrac{e^x-1}{x}, & x\\neq 0,\\\\ 1, & x=0\\end{cases}$ 在 $x=0$ 处（　）。",
      options: [
        { key: "A", text: "连续且取极大值" },
        { key: "B", text: "连续且取极小值" },
        { key: "C", text: "可导且导数为 $0$" },
        { key: "D", text: "可导且导数不为 $0$" }
      ],
      answer: "D",
      hint: "用导数定义求 $f'(0)=\\lim\\limits_{x\\to 0}\\dfrac{e^x-1-x}{x^2}$。",
      solution: "由 $\\lim\\limits_{x\\to 0}\\dfrac{e^x-1}{x}=1=f(0)$ 知函数在 $x=0$ 处连续。再用导数定义与洛必达法则：$$f'(0)=\\lim_{x\\to 0}\\frac{\\frac{e^x-1}{x}-1}{x}=\\lim_{x\\to 0}\\frac{e^x-1-x}{x^2}=\\lim_{x\\to 0}\\frac{e^x-1}{2x}=\\frac{1}{2}\\neq 0.$$ 故函数在 $x=0$ 处可导且导数不为 $0$，选 <strong>D</strong>。",
      keyPoint: "记住常用极限 $\\lim\\limits_{x\\to 0}\\dfrac{e^x-1-x}{x^2}=\\dfrac{1}{2}$。"
    },
    {
      id: 19, sec: 1, typeId: 3, page: 28, kind: "mcq", diff: 3, tags: ["经典母题", "技巧题"],
      prompt: "已知函数 $f(x)=\\begin{cases}x, & x\\le 0,\\\\ \\dfrac{1}{n}, & \\dfrac{1}{n+1}\\lt x\\le\\dfrac{1}{n},\\; n=1,2,\\cdots,\\end{cases}$ 则（　）。",
      options: [
        { key: "A", text: "$x=0$ 是 $f(x)$ 的第一类间断点" },
        { key: "B", text: "$x=0$ 是 $f(x)$ 的第二类间断点" },
        { key: "C", text: "$f(x)$ 在 $x=0$ 处连续但不可导" },
        { key: "D", text: "$f(x)$ 在 $x=0$ 处可导" }
      ],
      answer: "D",
      hint: "对于 $x\\in\\left(\\frac{1}{n+1},\\frac{1}{n}\\right]$，用不等式夹住 $\\dfrac{f(x)}{x}=\\dfrac{1/n}{x}$。",
      solution: "显然 $f(0)=0$，左导数 $f'_-(0)=\\lim\\limits_{x\\to 0^-}\\dfrac{x-0}{x}=1$。<br>当 $x\\in(0,1]$ 时，存在唯一正整数 $n$ 使 $\\dfrac{1}{n+1}\\lt x\\le\\dfrac{1}{n}$，此时 $f(x)=\\dfrac{1}{n}$，故 $$1 = \\frac{1/n}{1/n} \\le \\frac{f(x)-f(0)}{x} = \\frac{1/n}{x} \\lt \\frac{1/n}{1/(n+1)} = 1 + \\frac{1}{n}.$$ 当 $x\\to 0^+$ 时 $n\\to\\infty$，由夹逼准则得 $f'_+(0)=1$。因 $f'_-(0)=f'_+(0)=1$，故 $f(x)$ 在 $x=0$ 处可导，选 <strong>D</strong>。",
      keyPoint: "虽然右边每个 $\\frac{1}{n}$ 处都跳跃间断，但在 $x=0$ 这<strong>一点</strong>上却恰好可导且 $f'(0)=1$！"
    },

    // ==================== 题型 4：导数的几何意义 ====================
    {
      id: 20, sec: 1, typeId: 4, page: 28, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "设 $f(x)$ 为可导函数，且满足条件 $\\lim\\limits_{x\\to 0}\\dfrac{f(1)-f(1-x)}{2x}=-1$，则曲线 $y=f(x)$ 在点 $(1,f(1))$ 处的切线斜率为（　）。",
      options: [
        { key: "A", text: "$2$" },
        { key: "B", text: "$-1$" },
        { key: "C", text: "$\\dfrac{1}{2}$" },
        { key: "D", text: "$-2$" }
      ],
      answer: "D",
      hint: "把 $\\frac{f(1)-f(1-x)}{2x}$ 改写成 $\\frac{1}{2}\\cdot\\frac{f(1-x)-f(1)}{-x}$。",
      solution: "$$-1 = \\lim_{x\\to 0}\\frac{f(1)-f(1-x)}{2x} = \\frac{1}{2}\\lim_{x\\to 0}\\frac{f(1-x)-f(1)}{-x} = \\frac{1}{2}f'(1),$$ 故切线斜率 $k = f'(1) = -2$，选 <strong>D</strong>。",
      keyPoint: "注意分子是 $f(1)-f(1-x)$，翻过来变号后分母恰好是 $-x$！"
    },
    {
      id: 21, sec: 1, typeId: 4, page: 28, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "设曲线 $y=f(x)$ 与 $y=\\sin x$ 在点 $(0,0)$ 处的切线重合，写出切线方程，并计算 $\\lim\\limits_{n\\to\\infty}nf\\!\\left(\\dfrac{2}{n}\\right)$。",
      answer: "切线方程 $y=x$；极限值为 $2$",
      hint: "切线重合说明 $f(0)=0$ 且 $f'(0)=(\\sin x)'|_{x=0}=1$。",
      solution: "因为 $(\\sin x)'|_{x=0}=\\cos 0=1$，且曲线过 $(0,0)$，故切线方程为 $y=x$。<br>由于 $y=f(x)$ 与其切线重合，知 $f(0)=0$ 且 $f'(0)=1$。于是 $$\\lim_{n\\to\\infty}nf\\!\\left(\\frac{2}{n}\\right) = 2\\lim_{n\\to\\infty}\\frac{f\\!\\left(\\frac{2}{n}\\right)-f(0)}{\\frac{2}{n}} = 2f'(0) = 2.$$",
      keyPoint: "切线重合 $\\Rightarrow$ 切点函数值相等 + 切点导数值相等。"
    },

    // ==================== 题型 5：可导与连续之间的关系 ====================
    {
      id: 22, sec: 1, typeId: 5, page: 28, kind: "mcq", diff: 2, tags: ["高频必考"],
      prompt: "设 $f(x)=\\begin{cases}\\dfrac{1-\\cos x}{\\sqrt{x}}, & x\\gt 0,\\\\ x^2 g(x), & x\\le 0,\\end{cases}$ 其中 $g(x)$ 是有界函数，则 $f(x)$ 在 $x=0$ 处（　）。",
      options: [
        { key: "A", text: "极限不存在" },
        { key: "B", text: "极限存在，但不连续" },
        { key: "C", text: "连续，但不可导" },
        { key: "D", text: "可导" }
      ],
      answer: "D",
      hint: "直接算 $f(0)=0$ 以及左、右导数（有界×无穷小=无穷小）。",
      solution: "因为 $g(x)$ 有界，所以 $f(0)=0^2\\cdot g(0)=0$。直接计算左、右导数：$$f'_+(0)=\\lim_{x\\to 0^+}\\frac{1-\\cos x}{x\\sqrt{x}}=\\lim_{x\\to 0^+}\\frac{\\frac{1}{2}x^2}{x^{3/2}}=\\lim_{x\\to 0^+}\\frac{1}{2}\\sqrt{x}=0,$$ $$f'_-(0)=\\lim_{x\\to 0^-}\\frac{x^2 g(x)-0}{x}=\\lim_{x\\to 0^-}x g(x)=0$$（无穷小乘有界函数为无穷小）。故 $f'_-(0)=f'_+(0)=0$，$f(x)$ 在 $x=0$ 处可导（且必连续），选 <strong>D</strong>。",
      keyPoint: "直接算出左右导数存在且相等，即可一次性确定连续且可导。"
    },

    // ==================== 题型 6：利用导数定义讨论有关函数的连续性、间断点 ====================
    {
      id: 23, sec: 1, typeId: 6, page: 28, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "设函数 $f(x)$ 有连续的导函数，$f(0)=0$ 且 $f'(0)=b$，若函数 $F(x)=\\begin{cases}\\dfrac{f(x)+a\\sin x}{x}, & x\\neq 0,\\\\ A, & x=0\\end{cases}$ 在 $x=0$ 处连续，则常数 $A =$ ______。",
      answer: "$a+b$",
      hint: "拆成 $\\frac{f(x)-f(0)}{x} + a\\frac{\\sin x}{x}$ 求极限。",
      solution: "因为 $F(x)$ 在 $x=0$ 处连续，所以 $$A = F(0) = \\lim_{x\\to 0}\\frac{f(x)+a\\sin x}{x} = \\lim_{x\\to 0}\\frac{f(x)-f(0)}{x} + a\\lim_{x\\to 0}\\frac{\\sin x}{x} = f'(0) + a = b + a.$$",
      keyPoint: "看到 $\\frac{f(x)}{x}$ 且已知 $f(0)=0$，第一反应就是导数定义 $f'(0)$。"
    },
    {
      id: 24, sec: 1, typeId: 6, page: 29, kind: "mcq", diff: 1, tags: ["易错陷阱"],
      prompt: "设 $F(x)=\\begin{cases}\\dfrac{f(x)}{x}, & x\\neq 0,\\\\ f(0), & x=0,\\end{cases}$ 其中 $f(x)$ 在 $x=0$ 处可导，$f'(0)\\neq 0,\\; f(0)=0$，则 $x=0$ 是 $F(x)$ 的（　）。",
      options: [
        { key: "A", text: "连续点" },
        { key: "B", text: "第一类间断点" },
        { key: "C", text: "第二类间断点" },
        { key: "D", text: "连续点或间断点不能由此确定" }
      ],
      answer: "B",
      hint: "比较 $\\lim\\limits_{x\\to 0}F(x)$ 与 $F(0)$ 是否相等。",
      solution: "$$\\lim_{x\\to 0}F(x) = \\lim_{x\\to 0}\\frac{f(x)-f(0)}{x-0} = f'(0) \\neq 0 = f(0) = F(0).$$ 极限存在但不等于该点函数值，故 $x=0$ 是 $F(x)$ 的<strong>可去间断点（第一类间断点）</strong>，选 <strong>B</strong>。",
      keyPoint: "注意 $F(0)=f(0)=0$，而极限为 $f'(0)\\neq 0$，二者不相等！"
    },

    // ==================== 题型 7：利用求导公式及求导法则求具体函数的导数 ====================
    {
      id: 25, sec: 1, typeId: 7, page: 30, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "设 $y=\\left(x+e^{-\\frac{x}{2}}\\right)^{\\frac{2}{3}}$，则 $\\left.y'\\right|_{x=0} =$ ______。",
      answer: "$\\dfrac{1}{3}$",
      hint: "套复合幂函数求导法则，注意内层 $(e^{-x/2})' = -\\frac{1}{2}e^{-x/2}$。",
      solution: "$$y' = \\frac{2}{3}\\left(x+e^{-\\frac{x}{2}}\\right)^{-\\frac{1}{3}}\\cdot\\left(1-\\frac{1}{2}e^{-\\frac{x}{2}}\\right).$$ 代入 $x=0$：$$\\left.y'\\right|_{x=0} = \\frac{2}{3}(0+1)^{-\\frac{1}{3}}\\left(1-\\frac{1}{2}\\right) = \\frac{2}{3}\\cdot\\frac{1}{2} = \\frac{1}{3}.$$",
      keyPoint: "求某点导数值时，先求一阶导后直接代 $x=0$，不必化简根式。"
    },
    {
      id: 26, sec: 1, typeId: 7, page: 30, kind: "mcq", diff: 2, tags: ["高频必考", "技巧题"],
      prompt: "设函数 $f(x)=(e^x-1)(e^{2x}-2)\\cdots(e^{nx}-n)$，其中 $n$ 为正数（正整数），则 $f'(0)=$（　）。",
      options: [
        { key: "A", text: "$(-1)^{n-1}(n-1)!$" },
        { key: "B", text: "$(-1)^n(n-1)!$" },
        { key: "C", text: "$(-1)^{n-1}n!$" },
        { key: "D", text: "$(-1)^n n!$" }
      ],
      answer: "A",
      hint: "令 $g(x)=(e^{2x}-2)\\cdots(e^{nx}-n)$，则 $f(x)=(e^x-1)g(x)$，因 $e^0-1=0$ 用导数定义秒杀！",
      solution: "记 $g(x)=(e^{2x}-2)(e^{3x}-3)\\cdots(e^{nx}-n)$，则 $f(0)=(e^0-1)g(0)=0$。由导数定义，$$f'(0) = \\lim_{x\\to 0}\\frac{(e^x-1)g(x)}{x} = \\lim_{x\\to 0}\\frac{e^x-1}{x}\\cdot g(0) = 1\\cdot(1-2)(1-3)\\cdots(1-n) = (-1)^{n-1}(n-1)!.$$ 选 <strong>A</strong>。",
      keyPoint: "遇连乘函数求某零点处的导数，直接把零因子提出来用定义！注意共 $(n-1)$ 个负号。"
    },
    {
      id: 27, sec: 1, typeId: 7, page: 30, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "设 $y=\\arctan e^x - \\ln\\sqrt{\\dfrac{e^{2x}}{e^{2x}+1}}$，则 $\\left.\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}\\right|_{x=1} =$ ______。",
      answer: "$\\dfrac{e-1}{e^2+1}$",
      hint: "先把对数部分化简：$\\ln\\sqrt{\\frac{e^{2x}}{e^{2x}+1}} = x - \\frac{1}{2}\\ln(e^{2x}+1)$！",
      solution: "先化简：$y = \\arctan e^x - x + \\dfrac{1}{2}\\ln(e^{2x}+1)$。求导得 $$\\frac{\\mathrm{d}y}{\\mathrm{d}x} = \\frac{e^x}{1+e^{2x}} - 1 + \\frac{1}{2}\\cdot\\frac{2e^{2x}}{e^{2x}+1} = \\frac{e^x}{e^{2x}+1} - \\frac{1}{e^{2x}+1} = \\frac{e^x-1}{e^{2x}+1}.$$ 代入 $x=1$ 得 $\\dfrac{e-1}{e^2+1}$。",
      keyPoint: "先利用对数性质把根号和分式拆成加减，求导难度骤降 90%！"
    },
    {
      id: 28, sec: 1, typeId: 7, page: 30, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "设 $f(t)=\\lim\\limits_{x\\to\\infty}t\\left(1+\\dfrac{1}{x}\\right)^{2tx}$，则 $f'(t) =$ ______。",
      answer: "$(2t+1)e^{2t}$",
      hint: "先利用第二重要极限算出 $f(t)$，再对 $t$ 求导。",
      solution: "先求极限：$$f(t) = t\\lim_{x\\to\\infty}\\left[\\left(1+\\frac{1}{x}\\right)^x\\right]^{2t} = t e^{2t}.$$ 再对 $t$ 求导：$$f'(t) = e^{2t} + 2t e^{2t} = (2t+1)e^{2t}.$$",
      keyPoint: "极限变量是 $x$，因此 $t$ 在求极限时当作常数提到外面。"
    },
    {
      id: 29, sec: 1, typeId: 7, page: 30, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "设 $y=\\cos e^{-\\sqrt{x}}$，则 $\\left.\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}\\right|_{x=1} =$ ______。",
      answer: "$\\dfrac{1}{2e}\\sin\\!\\left(\\dfrac{1}{e}\\right)$",
      hint: "4 层复合求导：$\\cos \\to e^u \\to -v \\to \\sqrt{x}$，每层不要漏掉负号！",
      solution: "$$\\frac{\\mathrm{d}y}{\\mathrm{d}x} = \\left(-\\sin e^{-\\sqrt{x}}\\right)\\cdot e^{-\\sqrt{x}}\\cdot\\left(-\\frac{1}{2\\sqrt{x}}\\right) = \\frac{e^{-\\sqrt{x}}}{2\\sqrt{x}}\\sin e^{-\\sqrt{x}}.$$ 代入 $x=1$ 得 $\\dfrac{1}{2e}\\sin\\!\\left(\\dfrac{1}{e}\\right)$。",
      keyPoint: "注意指数上有一个负号：两个负号相乘变正！"
    },
    {
      id: 30, sec: 1, typeId: 7, page: 30, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设 $y=x^{x^2}+e^{\\sin x}+\\ln(1+a^{x^2})$（$a\\gt 0$），求 $y'$。",
      answer: "$x^{x^2+1}(2\\ln x+1) + e^{\\sin x}\\cos x + \\dfrac{2x\\,a^{x^2}\\ln a}{1+a^{x^2}}$",
      hint: "第一项化为 $e^{x^2\\ln x}$ 再求导；二、三项直接用链式法则。",
      solution: "逐项求导：<br>• $\\left(x^{x^2}\\right)' = \\left(e^{x^2\\ln x}\\right)' = e^{x^2\\ln x}\\left(2x\\ln x + x^2\\cdot\\frac{1}{x}\\right) = x^{x^2+1}(2\\ln x+1)$；<br>• $\\left(e^{\\sin x}\\right)' = e^{\\sin x}\\cos x$；<br>• $\\left[\\ln(1+a^{x^2})\\right]' = \\dfrac{1}{1+a^{x^2}}\\cdot a^{x^2}(\\ln a)\\cdot 2x = \\dfrac{2x\\,a^{x^2}\\ln a}{1+a^{x^2}}$。<br>相加得：$$y' = x^{x^2+1}(2\\ln x+1) + e^{\\sin x}\\cos x + \\frac{2x\\,a^{x^2}\\ln a}{1+a^{x^2}}.$$",
      keyPoint: "幂指函数万能转化公式：$u(x)^{v(x)} = e^{v(x)\\ln u(x)}$。"
    },

    // ==================== 题型 8：利用求导公式及求导法则求抽象复合函数的导数 ====================
    {
      id: 31, sec: 1, typeId: 8, page: 30, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设 $y=f\\!\\left(\\dfrac{3x-2}{5x+2}\\right)$，$f'(x)=\\arctan x^2$，求 $\\left.\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}\\right|_{x=0}$。",
      answer: "$\\pi$",
      hint: "先按链式法则求 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}=f'\\!\\left(\\frac{3x-2}{5x+2}\\right)\\cdot\\left(\\frac{3x-2}{5x+2}\\right)'$，再代 $x=0$。",
      solution: "由复合函数求导法则，$$\\frac{\\mathrm{d}y}{\\mathrm{d}x} = f'\\!\\left(\\frac{3x-2}{5x+2}\\right)\\cdot\\frac{3(5x+2)-5(3x-2)}{(5x+2)^2} = \\arctan\\!\\left(\\frac{3x-2}{5x+2}\\right)^2\\cdot\\frac{16}{(5x+2)^2}.$$ 代入 $x=0$ 得：$$\\left.\\frac{\\mathrm{d}y}{\\mathrm{d}x}\\right|_{x=0} = \\arctan(-1)^2\\cdot\\frac{16}{4} = \\frac{\\pi}{4}\\cdot 4 = \\pi.$$",
      keyPoint: "切忌把 $f'(x)=\\arctan x^2$ 当成代 $x=0$！应代内层值 $u(0)=-1$！"
    },
    {
      id: 32, sec: 1, typeId: 8, page: 31, kind: "solve", diff: 2, tags: ["经典母题"],
      prompt: "设可导函数 $f(x)$ 满足 $af(x)+bf\\!\\left(\\dfrac{1}{x}\\right)=\\dfrac{c}{x}$，其中 $a,b,c$ 为常数，且 $|a|\\neq|b|$，求 $f'(x)$。",
      answer: "$-\\dfrac{c(a+bx^2)}{(a^2-b^2)x^2}$",
      hint: "把 $x$ 换成 $\\frac{1}{x}$ 得到第二个方程，联立消去 $f\\!\\left(\\frac{1}{x}\\right)$ 求出 $f(x)$ 再求导。",
      solution: "在原方程中以 $\\dfrac{1}{x}$ 代 $x$，得 $af\\!\\left(\\dfrac{1}{x}\\right)+bf(x)=cx$。与原方程联立：$$\\begin{cases}af(x)+bf\\!\\left(\\frac{1}{x}\\right)=\\frac{c}{x},\\\\ bf(x)+af\\!\\left(\\frac{1}{x}\\right)=cx.\\end{cases}$$ 第一式乘 $a$ 减去第二式乘 $b$ 得 $(a^2-b^2)f(x)=\\dfrac{ac}{x}-bcx$。因 $|a|\\neq|b|$，故 $$f(x)=\\frac{c}{a^2-b^2}\\left(\\frac{a}{x}-bx\\right).$$ 两边求导得：$$f'(x)=\\frac{c}{a^2-b^2}\\left(-\\frac{a}{x^2}-b\\right)=-\\frac{c(a+bx^2)}{(a^2-b^2)x^2}.$$",
      keyPoint: "先代换消元求出 $f(x)$ 显式表达式，比直接求导联立更不易出错。"
    },
    {
      id: 33, sec: 1, typeId: 8, page: 31, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设函数 $f(x)$ 在 $(-\\infty,+\\infty)$ 上满足 $2f(1+x)+f(1-x)=e^x$，求 $f'(x)$。",
      answer: "$\\dfrac{2e^{x-1}+e^{1-x}}{3}$",
      hint: "先令 $t=1+x$ 化为 $2f(t)+f(2-t)=e^{t-1}$，再用 $2-t$ 代 $t$ 消去 $f(2-t)$。",
      solution: "令 $t=1+x$，则 $1-x=2-t,\\; x=t-1$，原式变为 $2f(t)+f(2-t)=e^{t-1}$。将 $t$ 换为 $2-t$，得 $2f(2-t)+f(t)=e^{1-t}$。联立消去 $f(2-t)$ 得：$$3f(t) = 2e^{t-1} - e^{1-t} \\implies f(x) = \\frac{2e^{x-1}-e^{1-x}}{3}.$$ 求导得：$$f'(x) = \\frac{2e^{x-1}+e^{1-x}}{3}.$$",
      keyPoint: "代换后一定要回代验证原方程，确保符号无误！"
    },

    // ==================== 题型 9：求分段函数导数 ====================
    {
      id: 34, sec: 1, typeId: 9, page: 31, kind: "solve", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "讨论函数 $f(x)=\\begin{cases}\\dfrac{1}{\\sin x}-\\dfrac{\\cos x}{x}, & x\\neq 0,\\\\ 0, & x=0\\end{cases}$：<br>(1) 在 $x=0$ 处的连续性和可导性；<br>(2) 求出导函数 $f'(x)$。",
      answer: "(1) 在 $x=0$ 处连续且可导，$f'(0)=\\dfrac{2}{3}$；(2) $f'(x)=\\begin{cases}-\\dfrac{\\cos x}{\\sin^2 x}+\\dfrac{\\sin x}{x}+\\dfrac{\\cos x}{x^2}, & x\\neq 0,\\\\ \\dfrac{2}{3}, & x=0\\end{cases}$",
      hint: "通分得 $\\frac{2x-\\sin 2x}{2x\\sin x}$，利用 $\\sin 2x = 2x - \\frac{4}{3}x^3 + o(x^3)$ 或洛必达。",
      solution: "(1) 当 $x\\neq 0$ 时通分得 $f(x) = \\dfrac{x-\\sin x\\cos x}{x\\sin x} = \\dfrac{2x-\\sin 2x}{2x\\sin x}$。因 $\\sin 2x = 2x - \\frac{4}{3}x^3 + o(x^3)$，故 $$\\lim_{x\\to 0}f(x) = \\lim_{x\\to 0}\\frac{\\frac{4}{3}x^3}{2x^2} = 0 = f(0),$$ 所以 $f(x)$ 在 $x=0$ 处<strong>连续</strong>。再用导数定义：$$f'(0) = \\lim_{x\\to 0}\\frac{f(x)-f(0)}{x} = \\lim_{x\\to 0}\\frac{2x-\\sin 2x}{2x^2\\sin x} = \\lim_{x\\to 0}\\frac{2x-\\sin 2x}{2x^3} = \\frac{2}{3},$$ 所以 $f(x)$ 在 $x=0$ 处<strong>可导</strong>，且 $f'(0)=\\dfrac{2}{3}$。<br>(2) 当 $x\\neq 0$ 时直接求导得 $f'(x)=-\\dfrac{\\cos x}{\\sin^2 x}+\\dfrac{x\\sin x+\\cos x}{x^2}$。综上，$$f'(x)=\\begin{cases}-\\dfrac{\\cos x}{\\sin^2 x}+\\dfrac{\\sin x}{x}+\\dfrac{\\cos x}{x^2}, & x\\neq 0,\\\\ \\dfrac{2}{3}, & x=0.\\end{cases}$$",
      keyPoint: "用泰勒展开 $u-\\sin u\\sim\\frac{1}{6}u^3$ 秒杀 $2x-\\sin 2x\\sim\\frac{4}{3}x^3$！"
    },
    {
      id: 35, sec: 1, typeId: 9, page: 31, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "试确定常数 $a,b$ 的值，使函数 $f(x)=\\begin{cases}1+\\ln(1-2x), & x\\le 0,\\\\ a+be^x, & x\\gt 0\\end{cases}$ 在 $x=0$ 处可导，并求出此时的 $f'(x)$。",
      answer: "$a=3,\\;b=-2$；$f'(x)=\\begin{cases}-\\dfrac{2}{1-2x}, & x\\le 0,\\\\ -2e^x, & x\\gt 0\\end{cases}$",
      hint: "先由连续性列一个方程，再由左、右导数相等列第二个方程。",
      solution: "<strong>连续性：</strong>$f(0)=1+\\ln 1=1$，$\\lim\\limits_{x\\to 0^+}f(x)=a+b$，故 $a+b=1$。<br><strong>可导性：</strong>$f'_-(0)=\\left.\\dfrac{-2}{1-2x}\\right|_{x=0}=-2$，$f'_+(0)=\\left.be^x\\right|_{x=0}=b$，故 $b=-2$，代入得 $a=3$。<br>此时导函数为：$$f'(x)=\\begin{cases}-\\dfrac{2}{1-2x}, & x\\le 0,\\\\ -2e^x, & x\\gt 0.\\end{cases}$$",
      keyPoint: "分段函数求参可导必写两步：① 连续条件 $f(x_0^-)=f(x_0^+)=f(x_0)$；② 左导 = 右导。"
    },
    {
      id: 36, sec: 1, typeId: 9, page: 32, kind: "fill", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "设 $f(x)=\\begin{cases}x^\\lambda\\cos\\dfrac{1}{x}, & x\\neq 0,\\\\ 0, & x=0,\\end{cases}$ 其导函数在 $x=0$ 处连续，则 $\\lambda$ 的取值范围是 ______。",
      answer: "$\\lambda\\gt 2$（或 $(2,+\\infty)$）",
      hint: "先求 $f'(0)$ 存在条件（$\\lambda\\gt 1$），再求 $x\\neq 0$ 的 $f'(x)$ 并让 $\\lim\\limits_{x\\to 0}f'(x)=0$。",
      solution: "首先 $f(x)$ 在 $x=0$ 可导需要 $f'(0)=\\lim\\limits_{x\\to 0}x^{\\lambda-1}\\cos\\frac{1}{x}$ 存在，故 $\\lambda\\gt 1$ 且 $f'(0)=0$。<br>当 $x\\neq 0$ 时，$f'(x)=\\lambda x^{\\lambda-1}\\cos\\dfrac{1}{x}+x^{\\lambda-2}\\sin\\dfrac{1}{x}$。<br>要使 $\\lim\\limits_{x\\to 0}f'(x)=f'(0)=0$，必须 $\\lambda-2\\gt 0$，即 $\\lambda\\gt 2$。",
      keyPoint: "口诀记忆：$x^\\lambda\\sin(1/x)$ 或 $x^\\lambda\\cos(1/x)$ 在 $0$ 处——连续 $\\lambda\\gt 0$，可导 $\\lambda\\gt 1$，导函数连续 $\\lambda\\gt 2$！"
    },
    {
      id: 37, sec: 1, typeId: 9, page: 32, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设 $f(x)=\\begin{cases}x\\arctan\\dfrac{1}{x^2}, & x\\neq 0,\\\\ 0, & x=0,\\end{cases}$ 讨论 $f'(x)$ 在 $x=0$ 处的连续性。",
      answer: "$f'(x)$ 在 $x=0$ 处连续（且 $f'(0)=\\dfrac{\\pi}{2}$）",
      hint: "分别算出 $f'(0)$ 和 $\\lim\\limits_{x\\to 0}f'(x)$ 进行比较。",
      solution: "先由定义求 $f'(0)$：$$f'(0) = \\lim_{x\\to 0}\\frac{x\\arctan\\frac{1}{x^2}-0}{x} = \\lim_{x\\to 0}\\arctan\\frac{1}{x^2} = \\frac{\\pi}{2}.$$ 当 $x\\neq 0$ 时，$$f'(x) = \\arctan\\frac{1}{x^2} + x\\cdot\\frac{1}{1+\\frac{1}{x^4}}\\cdot\\left(-\\frac{2}{x^3}\\right) = \\arctan\\frac{1}{x^2} - \\frac{2x^2}{x^4+1}.$$ 于是 $\\lim\\limits_{x\\to 0}f'(x) = \\dfrac{\\pi}{2} - 0 = \\dfrac{\\pi}{2} = f'(0)$，故 $f'(x)$ 在 $x=0$ 处<strong>连续</strong>。",
      keyPoint: "注意 $x\\to 0$ 时 $x^2\\to 0^+$，故 $\\frac{1}{x^2}\\to +\\infty$，从而 $\\arctan\\frac{1}{x^2}\\to\\frac{\\pi}{2}$（不需要分左右）。"
    },
    {
      id: 38, sec: 1, typeId: 9, page: 32, kind: "solve", diff: 3, tags: ["经典母题"],
      prompt: "设 $f(x)=\\begin{cases}\\dfrac{g(x)-e^{-x}}{x}, & x\\neq 0,\\\\ 0, & x=0,\\end{cases}$ 其中 $g(x)$ 有二阶连续导数，且 $g(0)=1,\\; g'(0)=-1$。<br>(1) 求 $f'(x)$；<br>(2) 讨论 $f'(x)$ 在 $(-\\infty,+\\infty)$ 上的连续性。",
      answer: "(1) $f'(x)=\\begin{cases}\\dfrac{x[g'(x)+e^{-x}]-[g(x)-e^{-x}]}{x^2}, & x\\neq 0,\\\\ \\dfrac{g''(0)-1}{2}, & x=0\\end{cases}$；(2) $f'(x)$ 在 $(-\\infty,+\\infty)$ 上连续",
      hint: "$f'(0)$ 用导数定义连用两次洛必达；$x\\to 0$ 时的极限也用一次洛必达并用到 $g''$ 连续！",
      solution: "(1) 当 $x\\neq 0$ 时，由商的求导法则得 $f'(x)=\\dfrac{x[g'(x)+e^{-x}]-[g(x)-e^{-x}]}{x^2}$。<br>当 $x=0$ 时，由定义与洛必达法则（因 $g$ 有二阶连续导数）：$$f'(0)=\\lim_{x\\to 0}\\frac{g(x)-e^{-x}}{x^2}=\\lim_{x\\to 0}\\frac{g'(x)+e^{-x}}{2x}=\\lim_{x\\to 0}\\frac{g''(x)-e^{-x}}{2}=\\frac{g''(0)-1}{2}.$$<br>(2) 当 $x\\neq 0$ 时 $f'(x)$ 显然连续。在 $x=0$ 处：$$\\lim_{x\\to 0}f'(x)=\\lim_{x\\to 0}\\frac{x[g'(x)+e^{-x}]-[g(x)-e^{-x}]}{x^2}\\stackrel{\\text{洛}}{=}\\lim_{x\\to 0}\\frac{[g'(x)+e^{-x}]+x[g''(x)-e^{-x}]-[g'(x)+e^{-x}]}{2x}=\\lim_{x\\to 0}\\frac{g''(x)-e^{-x}}{2}=\\frac{g''(0)-1}{2}=f'(0).$$ 故 $f'(x)$ 在 $(-\\infty,+\\infty)$ 上连续。",
      keyPoint: "对 $x[g'(x)+e^{-x}]$ 求导恰好产生 $+[g'(x)+e^{-x}]$ 与后面抵消，只剩 $x[g''(x)-e^{-x}]$！"
    },
    {
      id: 39, sec: 1, typeId: 9, page: 32, kind: "mcq", diff: 3, tags: ["高频必考", "经典母题"],
      prompt: "设函数 $y=f(x)$ 由 $\\begin{cases}x=2t+|t|,\\\\ y=|t|\\sin t\\end{cases}$ 确定，则（　）。",
      options: [
        { key: "A", text: "$f(x)$ 连续，$f'(0)$ 不存在" },
        { key: "B", text: "$f'(0)$ 存在，$f'(x)$ 在 $x=0$ 处不连续" },
        { key: "C", text: "$f'(x)$ 连续，$f''(0)$ 不存在" },
        { key: "D", text: "$f''(0)$ 存在，$f''(x)$ 在 $x=0$ 处不连续" }
      ],
      answer: "C",
      hint: "把 $|t|$ 按 $t\\ge 0$ 与 $t\\lt 0$ 拆开消参，直接写出分段函数 $y=f(x)$！",
      solution: "分类消参：<br>• 当 $t\\ge 0$ 时，$x=3t\\ge 0$，故 $t=\\frac{x}{3}$，$y=\\frac{x}{3}\\sin\\frac{x}{3}$；<br>• 当 $t\\lt 0$ 时，$x=t\\lt 0$，故 $y=-x\\sin x$。<br>即 $f(x)=\\begin{cases}\\frac{x}{3}\\sin\\frac{x}{3}, & x\\ge 0,\\\\ -x\\sin x, & x\\lt 0.\\end{cases}$<br>显然 $f$ 连续且 $f(0)=0$。求一阶导：<br>$f'_+(0)=\\lim\\limits_{x\\to 0^+}\\frac{1}{3}\\sin\\frac{x}{3}=0$，$f'_-(0)=\\lim\\limits_{x\\to 0^-}(-\\sin x)=0$，故 $f'(0)=0$。<br>且 $\\lim\\limits_{x\\to 0^+}f'(x)=0,\\;\\lim\\limits_{x\\to 0^-}f'(x)=0$，所以 $f'(x)$ 在 $x=0$ 处<strong>连续</strong>！<br>再求二阶导：$f''_+(0)=\\lim\\limits_{x\\to 0^+}\\frac{f'(x)}{x}=\\lim\\limits_{x\\to 0^+}\\left(\\frac{1}{3}\\frac{\\sin(x/3)}{x}+\\frac{1}{9}\\cos\\frac{x}{3}\\right)=\\frac{2}{9}$，而 $f''_-(0)=\\lim\\limits_{x\\to 0^-}\\left(-\\frac{\\sin x}{x}-\\cos x\\right)=-2$，不相等，故 $f''(0)$ 不存在！选 <strong>C</strong>。",
      keyPoint: "消参变显式分段函数后，一切一阶、二阶可导性一目了然！"
    },

    // ==================== 题型 10：求隐函数导数 ====================
    {
      id: 40, sec: 1, typeId: 10, page: 32, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "曲线 $\\tan\\!\\left(x+y+\\dfrac{\\pi}{4}\\right)=e^y$ 在点 $(0,0)$ 处的切线方程为 ______。",
      answer: "$y=-2x$（或 $2x+y=0$）",
      hint: "方程两边对 $x$ 求导后立即代入 $(0,0)$ 解出 $y'$。",
      solution: "两边对 $x$ 求导：$$\\sec^2\\!\\left(x+y+\\frac{\\pi}{4}\\right)\\cdot(1+y') = e^y\\cdot y'.$$ 代入 $x=0,y=0$（注意到 $\\sec^2\\frac{\\pi}{4}=2$）：$$2(1+y') = y' \\implies y' = -2.$$ 故切线方程为 $y-0=-2(x-0)$，即 $y=-2x$。",
      keyPoint: "记住 $\\cos\\frac{\\pi}{4}=\\frac{\\sqrt{2}}{2}\\implies\\sec^2\\frac{\\pi}{4}=2$。"
    },
    {
      id: 41, sec: 1, typeId: 10, page: 32, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "曲线 $x+y+e^{2xy}=0$ 在点 $(0,-1)$ 处的切线方程为 ______。",
      answer: "$y=x-1$（或 $x-y-1=0$）",
      hint: "注意 $(e^{2xy})' = e^{2xy}(2y+2xy')$，代入 $(0,-1)$。",
      solution: "两边对 $x$ 求导：$1 + y' + e^{2xy}(2y+2xy') = 0$。代入 $x=0,\\;y=-1$：$1 + y' + 1\\cdot(-2+0) = 0 \\implies y' = 1$。故切线方程为 $y-(-1)=1\\cdot(x-0)$，即 $y=x-1$。",
      keyPoint: "先求导、再代点、后解 $y'$，计算量最小且不容易错。"
    },
    {
      id: 42, sec: 1, typeId: 10, page: 32, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "设函数 $y=f(x)$ 由方程 $e^{2x+y}-\\cos(xy)=e-1$ 所确定，则曲线 $y=f(x)$ 在点 $(0,1)$ 处的法线方程为 ______。",
      answer: "$x-2y+2=0$（或 $y=\\dfrac{1}{2}x+1$）",
      hint: "本题问的是<strong>法线</strong>方程，斜率是 $-\\frac{1}{y'}$！",
      solution: "两边对 $x$ 求导：$e^{2x+y}(2+y') + \\sin(xy)(y+xy') = 0$。代入 $x=0,y=1$：$e(2+y') + 0 = 0 \\implies y'=-2$。故法线斜率为 $k_{\\text{法}}=-\\dfrac{1}{-2}=\\dfrac{1}{2}$，法线方程为 $y-1=\\dfrac{1}{2}(x-0)$，即 $x-2y+2=0$。",
      keyPoint: "审题圈出“<strong>法线</strong>”二字！别算出切线斜率 $-2$ 就直接写切线方程！"
    },
    {
      id: 43, sec: 1, typeId: 10, page: 32, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "曲线 $3x^3=y^5+2y^3$ 在 $x=1$ 对应点处的法线斜率为 ______。",
      answer: "$-\\dfrac{11}{9}$",
      hint: "先代 $x=1$ 解出对应的实数 $y$（单调函数唯一实根 $y=1$）。",
      solution: "当 $x=1$ 时，$y^5+2y^3=3$。因 $g(y)=y^5+2y^3$ 严格单调递增且 $g(1)=3$，故唯一实根 $y=1$。两边对 $x$ 求导：$9x^2=(5y^4+6y^2)y'$。代入 $(1,1)$ 得 $9=11y'\\implies y'=\\dfrac{9}{11}$。故法线斜率为 $-\\dfrac{11}{9}$。",
      keyPoint: "单调函数 $y^5+2y^3=3$ 试根得 $y=1$ 后，利用严格单调性保证实根唯一！"
    },

    // ==================== 题型 11：利用对数求导法求导 ====================
    {
      id: 44, sec: 1, typeId: 11, page: 33, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设 $y=\\sqrt{e^{\\frac{1}{x}}\\sqrt{x\\sqrt{\\sin x}}}$，求 $y'$。",
      answer: "$\\dfrac{1}{8}\\sqrt{e^{\\frac{1}{x}}\\sqrt{x\\sqrt{\\sin x}}}\\left(-\\dfrac{4}{x^2}+\\dfrac{2}{x}+\\cot x\\right)$",
      hint: "逐层拆开根号指数：$y = e^{\\frac{1}{2x}}\\cdot x^{\\frac{1}{4}}\\cdot(\\sin x)^{\\frac{1}{8}}$，取对数秒求！",
      solution: "改写为指数形式：$y = e^{\\frac{1}{2x}} x^{\\frac{1}{4}}(\\sin x)^{\\frac{1}{8}}$。两边取对数：$$\\ln y = \\frac{1}{2x} + \\frac{1}{4}\\ln x + \\frac{1}{8}\\ln\\sin x.$$ 两边对 $x$ 求导：$$\\frac{y'}{y} = -\\frac{1}{2x^2} + \\frac{1}{4x} + \\frac{\\cos x}{8\\sin x} = \\frac{1}{8}\\left(-\\frac{4}{x^2}+\\frac{2}{x}+\\cot x\\right).$$ 乘回 $y$ 得：$$y' = \\frac{1}{8}\\sqrt{e^{\\frac{1}{x}}\\sqrt{x\\sqrt{\\sin x}}}\\left(-\\frac{4}{x^2}+\\frac{2}{x}+\\cot x\\right).$$",
      keyPoint: "三层嵌套根号指数分别是 $\\frac{1}{2},\\;\\frac{1}{4},\\;\\frac{1}{8}$，取对数后全是小学生加减法！"
    },
    {
      id: 45, sec: 1, typeId: 11, page: 33, kind: "solve", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "设 $y=x^{-x^x}$（$x\\gt 0$），求 $y'$。",
      answer: "$-x^{x-x^x}\\left[(\\ln x+1)\\ln x + \\dfrac{1}{x}\\right]$",
      hint: "两边取对数得 $\\ln y = -x^x\\ln x$，先单独算 $(x^x)' = x^x(\\ln x+1)$！",
      solution: "先求辅助导数 $(x^x)'$：由 $\\ln(x^x)=x\\ln x$ 求导得 $(x^x)' = x^x(\\ln x + 1)$。<br>对原式两边取自然对数得 $\\ln y = -x^x\\ln x$。两边对 $x$ 求导：$$\\frac{y'}{y} = -(x^x)'\\ln x - x^x\\cdot\\frac{1}{x} = -x^x\\left[(\\ln x+1)\\ln x + \\frac{1}{x}\\right].$$ 乘回 $y=x^{-x^x}$ 得：$$y' = -x^{-x^x}\\cdot x^x\\left[(\\ln x+1)\\ln x + \\frac{1}{x}\\right] = -x^{x-x^x}\\left[(\\ln x+1)\\ln x + \\frac{1}{x}\\right].$$",
      keyPoint: "三层幂指 $x^{-x^x}$ 切记从外向内算，先记住 $(x^x)'=x^x(\\ln x+1)$。"
    },

    // ==================== 题型 12：求参数方程确定函数的导数 ====================
    {
      id: 46, sec: 1, typeId: 12, page: 33, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "设 $\\begin{cases}x=f(t)-\\pi,\\\\ y=f(e^{3t}-1),\\end{cases}$ 其中 $f$ 可导，且 $f'(0)\\neq 0$，则 $\\left.\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}\\right|_{t=0} =$ ______。",
      answer: "$3$",
      hint: "套参数方程求导公式 $\\frac{y'(t)}{x'(t)}$，代入 $t=0$ 后 $f'(0)$ 自动约掉！",
      solution: "$$\\frac{\\mathrm{d}y}{\\mathrm{d}x} = \\frac{y'(t)}{x'(t)} = \\frac{f'(e^{3t}-1)\\cdot 3e^{3t}}{f'(t)}.$$ 代入 $t=0$ 得 $\\dfrac{f'(0)\\cdot 3}{f'(0)} = 3$。",
      keyPoint: "条件 $f'(0)\\neq 0$ 正是为了安全约去分子分母的 $f'(0)$。"
    },
    {
      id: 47, sec: 1, typeId: 12, page: 33, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "设曲线 $\\begin{cases}x=3+t+t^2,\\\\ y=12+10t-2t^2\\end{cases}$ 在点 $P$ 处的切线方程为 $y=2x+10$，则切点 $P$ 的坐标为 ______。",
      answer: "$(5,20)$",
      hint: "令 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}=2$ 解出参数 $t$，再代回 $x(t),y(t)$。",
      solution: "$$\\frac{\\mathrm{d}y}{\\mathrm{d}x} = \\frac{10-4t}{1+2t} = 2 \\implies 10-4t = 2+4t \\implies t=1.$$ 代入参数方程得 $x=3+1+1=5,\\; y=12+10-2=20$（验证： $2\\times 5+10=20$ 在切线上），故切点 $P(5,20)$。",
      keyPoint: "求出参数 $t$ 后顺手代入切线方程验算，100% 防算错。"
    },
    {
      id: 48, sec: 1, typeId: 12, page: 33, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "设曲线 $\\begin{cases}x=t-\\sin t,\\\\ y=1-\\cos t\\end{cases}$ 在 $t=\\dfrac{3\\pi}{2}$ 对应点处的切线在 $y$ 轴上的截距为 ______。",
      answer: "$2+\\dfrac{3\\pi}{2}$",
      hint: "先求 $t=\\frac{3\\pi}{2}$ 处的坐标 $(x_0,y_0)$ 和斜率 $k$，再写出切线令 $x=0$。",
      solution: "当 $t=\\dfrac{3\\pi}{2}$ 时，$x_0 = \\dfrac{3\\pi}{2}-(-1)=\\dfrac{3\\pi}{2}+1$，$y_0 = 1-0=1$。<br>斜率 $k = \\left.\\dfrac{\\sin t}{1-\\cos t}\\right|_{t=\\frac{3\\pi}{2}} = \\dfrac{-1}{1-0} = -1$。<br>切线方程：$y - 1 = -\\left(x - 1 - \\dfrac{3\\pi}{2}\\right)$，即 $y = -x + 2 + \\dfrac{3\\pi}{2}$。故在 $y$ 轴上的截距为 $2+\\dfrac{3\\pi}{2}$。",
      keyPoint: "记住摆线三角值：$\\sin\\frac{3\\pi}{2}=-1,\\;\\cos\\frac{3\\pi}{2}=0$。"
    },

    // ==================== 题型 13：求初等函数的二阶、三阶导数 ====================
    {
      id: 49, sec: 1, typeId: 13, page: 34, kind: "fill", diff: 1, tags: ["高频必考", "技巧题"],
      prompt: "已知函数 $f(x)=\\dfrac{1}{1+x^2}$，则 $f^{(3)}(0) =$ ______。",
      answer: "$0$",
      hint: "先判断 $f(x)$ 的奇偶性！",
      solution: "注意到 $f(-x)=\\dfrac{1}{1+(-x)^2}=f(x)$，即 $f(x)$ 为<strong>偶函数</strong>。<br>偶函数的奇数阶导数必为奇函数，且在 $x=0$ 处有定义，故 $f^{(3)}(0)=0$。",
      keyPoint: "秒杀铁律：偶函数的奇阶导在 $0$ 处必为 $0$；奇函数的偶阶导在 $0$ 处必为 $0$！"
    },
    {
      id: 50, sec: 1, typeId: 13, page: 34, kind: "fill", diff: 1, tags: ["高频必考", "技巧题"],
      prompt: "已知函数 $f(x)=e^{\\sin x}+e^{-\\sin x}$，则 $f'''(2\\pi) =$ ______。",
      answer: "$0$",
      hint: "利用周期 $2\\pi$ 把 $f'''(2\\pi)$ 转化为 $f'''(0)$，再用偶函数奇阶导性质！",
      solution: "$f(x)$ 是以 $2\\pi$ 为周期的周期函数，故 $f'''(2\\pi)=f'''(0)$。又 $f(-x)=e^{-\\sin x}+e^{\\sin x}=f(x)$ 为<strong>偶函数</strong>，故其三阶导数为奇函数，从而 $f'''(2\\pi)=f'''(0)=0$。",
      keyPoint: "周期性 + 奇偶性组合，1 秒出答案，不用求一次导！"
    },
    {
      id: 51, sec: 1, typeId: 13, page: 34, kind: "fill", diff: 2, tags: ["高频必考", "技巧题"],
      prompt: "已知函数 $f(x)=\\arctan x - \\dfrac{x}{1+ax^2}$，且 $f'''(0)=1$，则 $a =$ ______。",
      answer: "$\\dfrac{1}{2}$",
      hint: "用几何级数 / 麦克劳林展开比较 $x^3$ 系数最最快！",
      solution: "利用展开式：<br>• $\\arctan x = x - \\dfrac{1}{3}x^3 + o(x^3)$；<br>• $\\dfrac{x}{1+ax^2} = x(1 - ax^2 + o(x^2)) = x - ax^3 + o(x^3)$。<br>相减得 $f(x) = \\left(a - \\dfrac{1}{3}\\right)x^3 + o(x^3)$。于是 $f'''(0) = 3!\\left(a-\\dfrac{1}{3}\\right) = 6a - 2$。<br>令 $6a-2=1$，解得 $a = \\dfrac{1}{2}$。",
      keyPoint: "求 $f^{(n)}(0)$ 用麦克劳林展开乘 $n!$，比硬求三阶导快 10 倍！"
    },

    // ==================== 题型 14：求隐函数的二阶导数 ====================
    {
      id: 52, sec: 1, typeId: 14, page: 34, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "设 $y=y(x)$ 是由方程 $xy+e^y=x+1$ 确定的隐函数，则 $\\left.\\dfrac{\\mathrm{d}^2y}{\\mathrm{d}x^2}\\right|_{x=0} =$ ______。",
      answer: "$-3$",
      hint: "依次算出 $y(0)=0\\to y'(0)=1\\to y''(0)=-3$。",
      solution: "把 $x=0$ 代入原方程得 $e^y=1\\implies y(0)=0$。<br>第一次对 $x$ 求导：$y + xy' + e^y y' = 1$。代入 $x=0,y=0$ 得 $y'(0)=1$。<br>第二次对 $x$ 求导：$2y' + xy'' + e^y(y')^2 + e^y y'' = 0$。代入 $x=0,y=0,y'(0)=1$ 得 $2 + 0 + 1 + y''(0) = 0 \\implies y''(0) = -3$。",
      keyPoint: "每求一次导就立刻代数值，千万别把 $y'$ 的分式代进去再求导！"
    },
    {
      id: 53, sec: 1, typeId: 14, page: 34, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "已知函数 $y=y(x)$ 由方程 $x^2+xy+y^3=3$ 确定，则 $y''(1) =$ ______。",
      answer: "$-\\dfrac{31}{32}$",
      hint: "先代 $x=1$ 求出 $y(1)=1$，再连求两次导逐次代入。",
      solution: "当 $x=1$ 时，$y^3+y-2=0\\implies (y-1)(y^2+y+2)=0$，唯一实根 $y(1)=1$。<br>第一次求导：$2x + y + xy' + 3y^2 y' = 0$。代入 $(1,1)$ 得 $3 + 4y'(1) = 0 \\implies y'(1) = -\\dfrac{3}{4}$。<br>第二次求导：$2 + 2y' + xy'' + 6y(y')^2 + 3y^2 y'' = 0$。代入 $x=1,y=1,y'(1)=-\\frac{3}{4}$：$$2 - \\frac{3}{2} + \\frac{27}{8} + 4y''(1) = 0 \\implies \\frac{31}{8} + 4y''(1) = 0 \\implies y''(1) = -\\frac{31}{32}.$$",
      keyPoint: "注意 $(xy)'' = 2y' + xy''$，$(y^3)'' = 6y(y')^2 + 3y^2 y''$，项项都要细心！"
    },
    {
      id: 54, sec: 1, typeId: 14, page: 34, kind: "solve", diff: 2, tags: ["经典母题"],
      prompt: "方程 $\\sqrt[x]{y}=\\sqrt[y]{x}\\;(x\\gt 0,y\\gt 0)$ 确定函数 $y=f(x)$，求 $\\dfrac{\\mathrm{d}^2y}{\\mathrm{d}x^2}$。",
      answer: "$\\dfrac{y(1+\\ln y)^2 - x(1+\\ln x)^2}{xy(1+\\ln y)^3}$（$y\\neq e^{-1}$）",
      hint: "两边取对数把方程化简为 $y\\ln y = x\\ln x$！",
      solution: "原方程即 $y^{1/x}=x^{1/y}$。两边取自然对数得 $\\dfrac{\\ln y}{x}=\\dfrac{\\ln x}{y}$，即 $y\\ln y = x\\ln x$。<br>两边对 $x$ 求导：$(1+\\ln y)y' = 1+\\ln x \\implies y' = \\dfrac{1+\\ln x}{1+\\ln y}$（$y\\neq e^{-1}$）。<br>再对 $x$ 求导：$$y'' = \\frac{\\frac{1}{x}(1+\\ln y) - (1+\\ln x)\\frac{y'}{y}}{(1+\\ln y)^2} = \\frac{1}{x(1+\\ln y)} - \\frac{(1+\\ln x)^2}{y(1+\\ln y)^3} = \\frac{y(1+\\ln y)^2 - x(1+\\ln x)^2}{xy(1+\\ln y)^3}.$$",
      keyPoint: "取对数把指数方程化成对称式 $y\\ln y = x\\ln x$ 是解题灵魂！"
    },

    // ==================== 题型 15：求参数方程确定的函数的二阶导数 ====================
    {
      id: 55, sec: 1, typeId: 15, page: 34, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "设函数 $y=y(x)$ 由参数方程 $\\begin{cases}x=2e^t+t+1,\\\\ y=4(t-1)e^t+t^2\\end{cases}$ 确定，则 $\\left.\\dfrac{\\mathrm{d}^2y}{\\mathrm{d}x^2}\\right|_{t=0} =$ ______。",
      answer: "$\\dfrac{2}{3}$",
      hint: "先化简 $\\frac{\\mathrm{d}y}{\\mathrm{d}x} = \\frac{4te^t+2t}{2e^t+1} = 2t$！",
      solution: "$x'(t) = 2e^t + 1$，$y'(t) = 4e^t + 4(t-1)e^t + 2t = 2t(2e^t + 1)$。<br>惊喜约分：$$\\frac{\\mathrm{d}y}{\\mathrm{d}x} = \\frac{y'(t)}{x'(t)} = 2t.$$ 再对 $x$ 求导：$$\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2} = \\frac{(2t)'}{x'(t)} = \\frac{2}{2e^t+1}.$$ 代入 $t=0$ 得 $\\dfrac{2}{3}$。",
      keyPoint: "参数方程二阶导出题人极爱设公因子约分！算完一阶导一定先因式分解看能否约掉。"
    },
    {
      id: 56, sec: 1, typeId: 15, page: 34, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "设函数 $y=y(x)$ 由参数方程 $\\begin{cases}x=t+e^t,\\\\ y=\\sin t\\end{cases}$ 确定，则 $\\left.\\dfrac{\\mathrm{d}^2y}{\\mathrm{d}x^2}\\right|_{t=0} =$ ______。",
      answer: "$-\\dfrac{1}{8}$",
      hint: "直接套公式 $\\dfrac{\\mathrm{d}^2y}{\\mathrm{d}x^2} = \\dfrac{y''x' - y'x''}{(x')^3}$ 并代入 $t=0$！",
      solution: "在 $t=0$ 处算出四个数值：<br>• $x'(t)=1+e^t \\implies x'(0)=2$；$x''(t)=e^t \\implies x''(0)=1$；<br>• $y'(t)=\\cos t \\implies y'(0)=1$；$y''(t)=-\\sin t \\implies y''(0)=0$。<br>代入公式：$$\\left.\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2}\\right|_{t=0} = \\frac{y''(0)x'(0)-y'(0)x''(0)}{[x'(0)]^3} = \\frac{0\\cdot 2 - 1\\cdot 1}{2^3} = -\\frac{1}{8}.$$",
      keyPoint: "记住公式 $\\dfrac{y''x'-y'x''}{(x')^3}$，求数值时只需算出 4 个数代入即可！"
    },
    {
      id: 57, sec: 1, typeId: 15, page: 34, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "设 $\\begin{cases}x=\\arctan t,\\\\ y=3t+t^3,\\end{cases}$ 则 $\\left.\\dfrac{\\mathrm{d}^2y}{\\mathrm{d}x^2}\\right|_{t=1} =$ ______。",
      answer: "$48$",
      hint: "先算 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}=3(1+t^2)^2$，再对 $t$ 求导后除以 $x'(t)$。",
      solution: "$x'(t)=\\dfrac{1}{1+t^2}$，$y'(t)=3(1+t^2)$。故 $$\\frac{\\mathrm{d}y}{\\mathrm{d}x} = 3(1+t^2)^2.$$ 再对 $x$ 求导：$$\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2} = \\frac{12t(1+t^2)}{\\frac{1}{1+t^2}} = 12t(1+t^2)^2.$$ 代入 $t=1$ 得 $12\\times 1\\times 4 = 48$。",
      keyPoint: "切忌忘记再除以一次 $x'(t) = \\frac{1}{1+t^2}$！"
    },
    {
      id: 58, sec: 1, typeId: 15, page: 34, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "设 $\\begin{cases}x=\\sqrt{t^2+1},\\\\ y=\\ln(t+\\sqrt{t^2+1}),\\end{cases}$ 则 $\\left.\\dfrac{\\mathrm{d}^2y}{\\mathrm{d}x^2}\\right|_{t=1} =$ ______。",
      answer: "$-\\sqrt{2}$",
      hint: "记住神级导数：$[\\ln(t+\\sqrt{t^2+1})]' = \\dfrac{1}{\\sqrt{t^2+1}}$！",
      solution: "$x'(t)=\\dfrac{t}{\\sqrt{t^2+1}}$，$y'(t)=\\dfrac{1}{\\sqrt{t^2+1}}$。因此 $$\\frac{\\mathrm{d}y}{\\mathrm{d}x} = \\frac{1}{t}.$$ 再对 $x$ 求导：$$\\frac{\\mathrm{d}^2y}{\\mathrm{d}x^2} = \\frac{-1/t^2}{t/\\sqrt{t^2+1}} = -\\frac{\\sqrt{t^2+1}}{t^3}.$$ 代入 $t=1$ 得 $-\\sqrt{2}$。",
      keyPoint: "背过 $[\\ln(t+\\sqrt{t^2+a^2})]'=\\frac{1}{\\sqrt{t^2+a^2}}$，微分积分都能秒杀！"
    },

    // ==================== 题型 16：求 n 阶导数的通项 ====================
    {
      id: 59, sec: 1, typeId: 16, page: 34, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "设函数 $f(x)=x^2(e^x+1)$，则 $f^{(5)}(1) =$ ______。",
      answer: "$31e$",
      hint: "展开为 $x^2e^x + x^2$，$(x^2)^{(5)}=0$，对 $x^2e^x$ 用莱布尼茨公式！",
      solution: "因为 $(x^2)^{(5)}=0$，只需对 $u=e^x,\\;v=x^2$ 应用莱布尼茨公式（只留前 3 项）：$$f^{(5)}(x) = e^x\\cdot x^2 + 5e^x\\cdot 2x + 10e^x\\cdot 2 = e^x(x^2+10x+20).$$ 代入 $x=1$ 得 $31e$。",
      keyPoint: "多项式放 $v$，高阶项自动全为 $0$，展开只需写 3 项！"
    },
    {
      id: 60, sec: 1, typeId: 16, page: 34, kind: "fill", diff: 1, tags: ["高频必考", "技巧题"],
      prompt: "设函数 $f(x)=\\sin 3x$，则 $f^{(2022)}(0) =$ ______。",
      answer: "$0$",
      hint: "套公式 $(\\sin ax)^{(n)} = a^n\\sin\\!\\left(ax+\\frac{n\\pi}{2}\\right)$ 或奇偶性秒杀。",
      solution: "$$f^{(2022)}(0) = 3^{2022}\\sin(1011\\pi) = 0$$（亦可直接由“奇函数的偶数阶导数在 $0$ 处必为 $0$”秒得）。",
      keyPoint: "任何奇函数的偶数阶导数在 $x=0$ 处都等于 $0$！"
    },
    {
      id: 61, sec: 1, typeId: 16, page: 34, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "设函数 $f(x)=\\dfrac{1-x}{1+x}$，则 $f^{(n)}(x) =$ ______。",
      answer: "$\\dfrac{2(-1)^n n!}{(1+x)^{n+1}}$",
      hint: "先拆项：$\\dfrac{1-x}{1+x} = \\dfrac{2}{1+x} - 1$，常数 $-1$ 的 $n$ 阶导为 $0$！",
      solution: "$$f(x) = \\frac{2-(1+x)}{1+x} = \\frac{2}{1+x} - 1.$$ 由 $\\left(\\dfrac{1}{1+x}\\right)^{(n)}=\\dfrac{(-1)^n n!}{(1+x)^{n+1}}$（$n\\ge 1$），得 $$f^{(n)}(x) = \\frac{2(-1)^n n!}{(1+x)^{n+1}}.$$",
      keyPoint: "假分式求 $n$ 阶导的第一步永远是“分子凑分母拆成常数 + 真分式”。"
    },
    {
      id: 62, sec: 1, typeId: 16, page: 35, kind: "fill", diff: 1, tags: ["高频必考", "技巧题"],
      prompt: "设函数 $f(x)=\\dfrac{x^{2021}-1}{x}$，则 $f^{(2021)}(1) =$ ______。",
      answer: "$2021!$",
      hint: "拆成 $x^{2020} - x^{-1}$，前一项是 $2020$ 次多项式，求 $2021$ 阶导直接归零！",
      solution: "$$f(x) = x^{2020} - \\frac{1}{x}.$$ 因为 $(x^{2020})^{(2021)} = 0$，且 $\\left(-\\dfrac{1}{x}\\right)^{(n)} = -(-1)^n n!\\,x^{-(n+1)} = (-1)^{n+1} n!\\,x^{-(n+1)}$，代入 $n=2021,\\;x=1$ 得：$$f^{(2021)}(1) = (-1)^{2022}\\cdot 2021! = 2021!.$$",
      keyPoint: "正负号千万检查清楚：$-(-1)^{2021} = +1$！"
    },
    {
      id: 63, sec: 1, typeId: 16, page: 35, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "函数 $f(x)=x^2 2^x$ 在 $x=0$ 处的 $n$ 阶导数 $f^{(n)}(0) =$ ______。",
      answer: "$\\begin{cases}0, & n=0,1,\\\\ n(n-1)(\\ln 2)^{n-2}, & n\\ge 2\\end{cases}$",
      hint: "用莱布尼茨公式或 $2^x = e^{x\\ln 2}$ 泰勒展开对比 $x^n$ 系数。",
      solution: "由莱布尼茨公式（取 $u=2^x,\\;v=x^2$）：$$f^{(n)}(x) = 2^x(\\ln 2)^n x^2 + n\\cdot 2^x(\\ln 2)^{n-1}\\cdot 2x + \\frac{n(n-1)}{2}\\cdot 2^x(\\ln 2)^{n-2}\\cdot 2.$$ 代入 $x=0$：<br>• 当 $n=0,1$ 时，$f^{(n)}(0)=0$；<br>• 当 $n\\ge 2$ 时，前两项为 $0$，只剩第三项：$f^{(n)}(0) = n(n-1)(\\ln 2)^{n-2}$。",
      keyPoint: "分段写出 $n=0,1$（或 $n=1$）与 $n\\ge 2$ 的情况才算满分！"
    },
    {
      id: 64, sec: 1, typeId: 16, page: 35, kind: "solve", diff: 2, tags: ["经典母题"],
      prompt: "已知 $f(x)$ 具有任意阶导数，且 $f'(x)=[f(x)]^2$，求 $f^{(n)}(x)$（其中 $n\\ge 1$ 的整数）。",
      answer: "$n![f(x)]^{n+1}$",
      hint: "逐阶求 $f'',\\;f''',\\;f^{(4)}$ 找规律，再用数学归纳法证明！",
      solution: "由已知递推：<br>• $f'(x) = 1!\\,[f(x)]^2$；<br>• $f''(x) = 2f(x)f'(x) = 2!\\,[f(x)]^3$；<br>• $f'''(x) = 2!\\cdot 3[f(x)]^2 f'(x) = 3!\\,[f(x)]^4$。<br>猜想 $f^{(n)}(x) = n!\\,[f(x)]^{n+1}$。<br><strong>数学归纳法证明：</strong>$n=1$ 显然成立。设 $n=k$ 时成立，即 $f^{(k)}(x)=k!\\,[f(x)]^{k+1}$，则两边再求导得 $$f^{(k+1)}(x) = k!\\cdot(k+1)[f(x)]^k f'(x) = (k+1)!\\,[f(x)]^{k+2}.$$ 命题对一切正整数 $n$ 成立，故 $f^{(n)}(x) = n!\\,[f(x)]^{n+1}$。",
      keyPoint: "“猜规律 + 数学归纳法”是抽象递推高阶导数题的标准满分套路。"
    },

    // ==================== 题型 17：有关高阶导数的综合题 ====================
    {
      id: 65, sec: 1, typeId: 17, page: 35, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "已知函数 $f(x)$ 在 $(-\\infty,+\\infty)$ 上连续，且 $f(x)=(x+1)^2+2\\int_0^x f(t)\\,\\mathrm{d}t$，则当 $n\\ge 2$ 时，$f^{(n)}(0) =$ ______。",
      answer: "$5\\cdot 2^{n-1}$",
      hint: "代 $x=0$ 得 $f(0)=1$，两边不断求导建立 $f^{(n)}(0)=2f^{(n-1)}(0)$！",
      solution: "令 $x=0$ 得 $f(0)=1$。<br>两边求一阶导：$f'(x)=2(x+1)+2f(x) \\implies f'(0)=2+2\\cdot 1=4$。<br>两边求二阶导：$f''(x)=2+2f'(x) \\implies f''(0)=2+2\\cdot 4=10$。<br>当 $n\\ge 3$ 时，再求导得 $f^{(n)}(x)=2f^{(n-1)}(x)$，故 $$f^{(n)}(0) = 2f^{(n-1)}(0) = \\cdots = 2^{n-2}f''(0) = 10\\cdot 2^{n-2} = 5\\cdot 2^{n-1}.$$ 验证 $n=2$：$5\\cdot 2^{1}=10$ 同样成立！",
      keyPoint: "注意 $f''(x)$ 还多一个常数项 $+2$，所以等比递推从 $n\\ge 3$ 开始，但结果恰好统一到 $n\\ge 2$！"
    },

    // ==================== 四、一元函数的微分 ====================
    {
      id: 66, sec: 1, typeId: 18, page: 36, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "设函数 $f(u)$ 可导，$y=f(x^2)$，当自变量 $x$ 在 $x=-1$ 处取得增量 $\\Delta x=-0.1$ 时相应的函数增量 $\\Delta y$ 的线性主部为 $0.1$，则 $f'(1)=$（　）。",
      options: [
        { key: "A", text: "$-1$" },
        { key: "B", text: "$0.1$" },
        { key: "C", text: "$1$" },
        { key: "D", text: "$0.5$" }
      ],
      answer: "D",
      hint: "函数增量的“线性主部”就是微分 $\\mathrm{d}y = y'(x)\\,\\Delta x$！",
      solution: "由微分定义，$\\Delta y$ 的线性主部即为微分：$$\\mathrm{d}y = \\left.f'(x^2)\\cdot 2x\\,\\Delta x\\right|_{x=-1,\\,\\Delta x=-0.1} = f'(1)\\cdot 2(-1)\\cdot(-0.1) = 0.2f'(1).$$ 由 $0.2f'(1)=0.1$ 解得 $f'(1)=0.5$，选 <strong>D</strong>。",
      keyPoint: "看到“$\\Delta y$ 的线性主部”五个字，立刻翻译成“微分 $\\mathrm{d}y$”。"
    },
    {
      id: 67, sec: 1, typeId: 18, page: 36, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "设 $y=f(\\ln x)e^{f(x)}$，其中 $f$ 可微，则 $\\mathrm{d}y =$ ______。",
      answer: "$\\left[\\dfrac{1}{x}f'(\\ln x)+f(\\ln x)f'(x)\\right]e^{f(x)}\\,\\mathrm{d}x$",
      hint: "先求 $y'$，再乘上 $\\mathrm{d}x$（别漏掉最后的 $\\mathrm{d}x$！）。",
      solution: "由乘积与复合求导法则：$$y' = \\frac{1}{x}f'(\\ln x)e^{f(x)} + f(\\ln x)e^{f(x)}f'(x) = \\left[\\frac{1}{x}f'(\\ln x)+f(\\ln x)f'(x)\\right]e^{f(x)}.$$ 故 $\\mathrm{d}y = y'\\,\\mathrm{d}x = \\left[\\dfrac{1}{x}f'(\\ln x)+f(\\ln x)f'(x)\\right]e^{f(x)}\\,\\mathrm{d}x$。",
      keyPoint: "求微分 $\\mathrm{d}y$ 绝对不能漏掉末尾的 $\\mathrm{d}x$！"
    },
    {
      id: 68, sec: 1, typeId: 18, page: 36, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "设方程 $x=y^y$ 确定 $y$ 是 $x$ 的函数，则 $\\mathrm{d}y =$ ______。",
      answer: "$\\dfrac{\\mathrm{d}x}{x(1+\\ln y)}$（或 $\\dfrac{\\mathrm{d}x}{y^y(1+\\ln y)}$）",
      hint: "利用一阶微分形式不变性，两边取对数 $\\ln x = y\\ln y$ 直接微分！",
      solution: "两边取自然对数得 $\\ln x = y\\ln y$。两边直接微分：$$\\frac{\\mathrm{d}x}{x} = (\\ln y + 1)\\,\\mathrm{d}y \\implies \\mathrm{d}y = \\frac{\\mathrm{d}x}{x(1+\\ln y)} = \\frac{\\mathrm{d}x}{y^y(1+\\ln y)}.$$",
      keyPoint: "两边取对数后再微分，一步搞定幂指隐函数的微分。"
    },

    // ==================== 题型 18：利用罗尔定理构造辅助函数证明等式 ====================
    {
      id: 69, sec: 1, typeId: 19, page: 37, kind: "proof", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "设 $f(x)$ 在 $[0,1]$ 上连续，在 $(0,1)$ 内可导，且 $f(1)=0$，证明：至少存在一点 $\\xi\\in(0,1)$，使得 $f'(\\xi)=-\\dfrac{2f(\\xi)}{\\xi}$。",
      answer: "见证明过程（构造 $F(x)=x^2 f(x)$）",
      hint: "移项乘 $\\xi^2$ 得 $\\xi^2 f'(\\xi)+2\\xi f(\\xi)=0$，正好是 $(x^2 f(x))'=0$！",
      solution: "<strong>证明：</strong>令辅助函数 $F(x)=x^2 f(x)$。由题设知 $F(x)$ 在 $[0,1]$ 上连续，在 $(0,1)$ 内可导。计算端点值：$$F(0)=0^2\\cdot f(0)=0,\\qquad F(1)=1^2\\cdot f(1)=0,$$ 故 $F(0)=F(1)$。由罗尔定理，至少存在一点 $\\xi\\in(0,1)$，使得 $F'(\\xi)=2\\xi f(\\xi)+\\xi^2 f'(\\xi)=0$。因 $\\xi\\in(0,1)$ 即 $\\xi\\neq 0$，两边同除以 $\\xi^2$ 得 $$f'(\\xi)=-\\frac{2f(\\xi)}{\\xi}.$$",
      keyPoint: "看见 $f'(\\xi)+\\frac{k}{\\xi}f(\\xi)=0$，立刻构造 $F(x)=x^k f(x)$。"
    },
    {
      id: 70, sec: 1, typeId: 19, page: 37, kind: "proof", diff: 1, tags: ["高频必考"],
      prompt: "若函数 $f(x)$ 在 $(a,b)$ 内具有二阶导数，且 $f(x_1)=f(x_2)=f(x_3)$，其中 $a\\lt x_1\\lt x_2\\lt x_3\\lt b$，证明：在 $(x_1,x_3)$ 内至少存在一点 $\\xi$，使得 $f''(\\xi)=0$。",
      answer: "见证明过程（对 $f$ 用两次罗尔，再对 $f'$ 用一次罗尔）",
      hint: "在 $[x_1,x_2]$ 和 $[x_2,x_3]$ 上各用一次罗尔得到 $f'(\\xi_1)=f'(\\xi_2)=0$。",
      solution: "<strong>证明：</strong>因 $f$ 在 $[x_1,x_2]$ 和 $[x_2,x_3]$ 上连续、对应开区间内可导，且 $f(x_1)=f(x_2)=f(x_3)$，由罗尔定理知分别存在 $\\xi_1\\in(x_1,x_2)$ 和 $\\xi_2\\in(x_2,x_3)$，使 $f'(\\xi_1)=0,\\;f'(\\xi_2)=0$。<br>又因 $f$ 在 $(a,b)$ 内二阶可导，故 $f'$ 在 $[\\xi_1,\\xi_2]$ 上连续、$(\\xi_1,\\xi_2)$ 内可导，且 $f'(\\xi_1)=f'(\\xi_2)=0$。再由罗尔定理，至少存在一点 $\\xi\\in(\\xi_1,\\xi_2)\\subset(x_1,x_3)$，使得 $f''(\\xi)=0$。",
      keyPoint: "连续用罗尔定理是高数证明题最基础的接力棒！"
    },
    {
      id: 71, sec: 1, typeId: 19, page: 38, kind: "proof", diff: 3, tags: ["经典母题"],
      prompt: "设函数 $f(x)$ 在 $[0,1]$ 上连续，在 $(0,1)$ 内可导，且 $f(0)=f(1)=0,\\; f\\!\\left(\\dfrac{1}{2}\\right)=1$，证明：<br>(1) 存在 $\\eta\\in\\left(\\dfrac{1}{2},1\\right)$，使得 $f(\\eta)=\\eta$；<br>(2) 对任意实数 $\\lambda$，必存在 $\\xi\\in(0,\\eta)$，使得 $f'(\\xi)-\\lambda[f(\\xi)-\\xi]=1$。",
      answer: "见证明过程（(1) 零点定理；(2) 对 $F(x)=e^{-\\lambda x}[f(x)-x]$ 用罗尔定理）",
      hint: "(1) 对 $g(x)=f(x)-x$ 在 $[\\frac{1}{2},1]$ 上用零点定理；(2) 把结论看成 $g'(\\xi)-\\lambda g(\\xi)=0$，乘积分因子 $e^{-\\lambda x}$！",
      solution: "<strong>证明：</strong><br>(1) 令 $g(x)=f(x)-x$，则 $g(x)$ 在 $[0,1]$ 上连续，且 $g\\!\\left(\\dfrac{1}{2}\\right)=1-\\dfrac{1}{2}=\\dfrac{1}{2}\\gt 0$，$g(1)=0-1=-1\\lt 0$。由零点定理知，存在 $\\eta\\in\\left(\\dfrac{1}{2},1\\right)$，使 $g(\\eta)=0$，即 $f(\\eta)=\\eta$。<br>(2) 令 $F(x)=e^{-\\lambda x}g(x)=e^{-\\lambda x}[f(x)-x]$，则 $F$ 在 $[0,\\eta]$ 上连续，在 $(0,\\eta)$ 内可导，且 $F(0)=e^0[f(0)-0]=0$，$F(\\eta)=e^{-\\lambda\\eta}[f(\\eta)-\\eta]=0$。由罗尔定理知，存在 $\\xi\\in(0,\\eta)$ 使 $$F'(\\xi)=e^{-\\lambda\\xi}\\left\\{f'(\\xi)-1-\\lambda[f(\\xi)-\\xi]\\right\\}=0.$$ 因 $e^{-\\lambda\\xi}\\gt 0$，故 $f'(\\xi)-\\lambda[f(\\xi)-\\xi]=1$。",
      keyPoint: "两问环环相扣：第一问得到的 $g(\\eta)=0$ 就是第二问罗尔定理的右端点！"
    },
    {
      id: 72, sec: 1, typeId: 19, page: 38, kind: "proof", diff: 2, tags: ["经典母题"],
      prompt: "设 $f(x)$ 在 $[0,2]$ 上具有连续导数，其中 $f(0)=f(2)=4,\\; f(1)=1$。证明：<br>(1) 至少存在一点 $\\xi\\in(1,2)$，使得 $f'(\\xi)=3$；<br>(2) 至少存在一点 $\\eta\\in(0,2)$，使得 $f'(\\eta)+\\eta=2$。",
      answer: "见证明过程（(1) 拉格朗日；(2) 对 $G(x)=f'(x)+x-2$ 用零点定理）",
      hint: "(1) 直接在 $[1,2]$ 上用拉格朗日；(2) 题设给了“具有<strong>连续导数</strong>”，分别在 $[0,1]$ 和 $[1,2]$ 用拉格朗日后对 $G(x)=f'(x)+x-2$ 用零点定理！",
      solution: "<strong>证明：</strong><br>(1) 在 $[1,2]$ 上对 $f(x)$ 应用拉格朗日中值定理，至少存在一点 $\\xi\\in(1,2)$ 使 $$f'(\\xi)=\\frac{f(2)-f(1)}{2-1}=\\frac{4-1}{1}=3.$$<br>(2) 在 $[0,1]$ 上对 $f(x)$ 应用拉格朗日中值定理，至少存在一点 $\\xi_1\\in(0,1)$ 使 $$f'(\\xi_1)=\\frac{f(1)-f(0)}{1-0}=\\frac{1-4}{1}=-3.$$ 令辅助函数 $G(x)=f'(x)+x-2$。因 $f(x)$ 在 $[0,2]$ 上具有连续导数，故 $G(x)$ 在 $[\\xi_1,\\xi]$ 上连续，且 $$G(\\xi_1) = -3 + \\xi_1 - 2 = \\xi_1 - 5 \\lt -4 \\lt 0,\\qquad G(\\xi) = 3 + \\xi - 2 = \\xi + 1 \\gt 2 \\gt 0.$$ 由连续函数的<strong>零点定理</strong>知，至少存在一点 $\\eta\\in(\\xi_1,\\xi)\\subset(0,2)$，使得 $G(\\eta)=0$，即 $f'(\\eta)+\\eta=2$。",
      keyPoint: "看到题干特意强调“具有<strong>连续导数</strong>”，立刻想到对 $f'(x)$ 用<strong>零点定理</strong>（而不是硬凑罗尔）！"
    },
    {
      id: 73, sec: 1, typeId: 19, page: 38, kind: "proof", diff: 3, tags: ["经典母题"],
      prompt: "设 $f(x)$ 在 $[0,2]$ 上二阶可导，且 $f(0)=0,\\; f(1)=1,\\; f(2)=-1$，证明：至少存在一点 $\\xi\\in(0,2)$，使得 $f'(\\xi)+2\\xi f'(\\xi)+\\xi f''(\\xi)=0$。",
      answer: "见证明过程（构造 $F(x)=e^{2x}xf'(x)$ 用罗尔定理）",
      hint: "把 $g(x)=xf'(x)$ 看作整体，结论化为 $g'(\\xi)+2g(\\xi)=0$，乘积分因子 $e^{2x}$ 得 $F(x)=e^{2x}xf'(x)$！",
      solution: "<strong>证明：</strong>观察结论 $f'(\\xi)+\\xi f''(\\xi)+2\\xi f'(\\xi)=0$，注意到 $$[xf'(x)]' = f'(x) + xf''(x).$$ 若改写原式：令 $g(x)=xf'(x)$，则 $f'+xf''+2xf'=g'(x)+2g(x)$！乘以积分因子 $e^{2x}$ 得 $$[e^{2x}xf'(x)]' = e^{2x}[f'(x)+xf''(x)+2xf'(x)].$$ 因此只需找一点 $c\\in(0,2)$ 使 $f'(c)=0$，从而使 $F(x)=e^{2x}xf'(x)$ 满足 $F(0)=F(c)=0$！<br>怎么找 $c\\in(0,2)$ 使 $f'(c)=0$？<br>因 $f$ 在 $[0,2]$ 上连续，$f(0)=0,\\;f(1)=1\\gt 0,\\;f(2)=-1\\lt 0$，由零点定理知存在 $a\\in(1,2)$ 使 $f(a)=0$。于是 $f(0)=f(a)=0$，在 $[0,a]$ 上对 $f$ 应用罗尔定理，存在 $c\\in(0,a)\\subset(0,2)$ 使 $f'(c)=0$！<br>现在令 $F(x)=e^{2x}xf'(x)$，则 $F$ 在 $[0,c]$ 上连续、$(0,c)$ 内可导，且 $F(0)=0,\\;F(c)=e^{2c}cf'(c)=0$。由罗尔定理知至少存在一点 $\\xi\\in(0,c)\\subset(0,2)$，使得 $F'(\\xi)=e^{2\\xi}[f'(\\xi)+\\xi f''(\\xi)+2\\xi f'(\\xi)]=0$，约去 $e^{2\\xi}\\gt 0$ 即证！",
      keyPoint: "神来之笔：把 $xf'(x)$ 视为整体 $g(x)$，结论秒变 $g'+2g=0$，再乘 $e^{2x}$ 完美收官！"
    },

    // ==================== 题型 19：利用罗尔定理证明根的存在性 ====================
    {
      id: 74, sec: 1, typeId: 20, page: 39, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "不用求出函数 $f(x)=(x-1)(x-2)(x-3)(x-4)$ 的导数，说明方程 $f'(x)=0$ 有几个实根，并指出它们所在的区间。",
      answer: "共有 $3$ 个实根，分别在 $(1,2),\\;(2,3),\\;(3,4)$ 内",
      hint: "$f(x)$ 是 $4$ 次多项式，$f'(x)$ 是 $3$ 次多项式，最多有 $3$ 个实根。",
      solution: "函数 $f(x)$ 是 $4$ 次多项式，在区间 $[1,2],\\;[2,3],\\;[3,4]$ 上均连续、对应开区间内可导，且 $f(1)=f(2)=f(3)=f(4)=0$。<br>分别在这三个区间上应用罗尔定理，知在 $(1,2),\\;(2,3),\\;(3,4)$ 内各至少存在一个实根，故 $f'(x)=0$ 至少有 $3$ 个不同实根。<br>又因为 $f'(x)$ 是 $3$ 次多项式，最多只有 $3$ 个实根。所以 $f'(x)=0$ 恰有 <strong>$3$ 个实根</strong>，分别位于 $(1,2),\\;(2,3),\\;(3,4)$ 内。",
      keyPoint: "一定要补上“$f'(x)$ 为 $3$ 次多项式，至多 $3$ 个实根”才能说明“恰好”有 $3$ 个！"
    },
    {
      id: 75, sec: 1, typeId: 20, page: 39, kind: "proof", diff: 1, tags: ["高频必考"],
      prompt: "若方程 $a_0 x^n + a_1 x^{n-1} + \\cdots + a_{n-1}x = 0$ 有一个正根 $x_0$，证明方程 $a_0 nx^{n-1} + a_1(n-1)x^{n-2} + \\cdots + a_{n-1} = 0$ 必有一个小于 $x_0$ 的正根。",
      answer: "见证明过程（对原方程左端在 $[0,x_0]$ 上用罗尔定理）",
      hint: "原方程还有另一个显而易见的根 $x=0$！",
      solution: "<strong>证明：</strong>令 $f(x)=a_0 x^n + a_1 x^{n-1} + \\cdots + a_{n-1}x$。显然 $f(x)$ 在 $[0,x_0]$ 上连续、$(0,x_0)$ 内可导，且 $f(0)=0,\\;f(x_0)=0$。<br>由罗尔定理知，至少存在一点 $\\xi\\in(0,x_0)$，使得 $f'(\\xi)=0$，即 $$a_0 n\\xi^{n-1} + a_1(n-1)\\xi^{n-2} + \\cdots + a_{n-1} = 0.$$ 所以该方程必有一个小于 $x_0$ 的正根 $\\xi$。",
      keyPoint: "第二个方程恰好是第一个方程左端的导数！"
    },
    {
      id: 76, sec: 1, typeId: 20, page: 39, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "设函数 $y=f(x)$ 具有二阶导数，且 $f'(x)\\gt 0,\\;f''(x)\\gt 0$，$\\Delta x$ 为自变量 $x$ 在点 $x_0$ 处的增量，$\\Delta y$ 与 $\\mathrm{d}y$ 分别为 $f(x)$ 在点 $x_0$ 处相应的增量与微分，若 $\\Delta x\\gt 0$，则（　）。",
      options: [
        { key: "A", text: "$0\\lt\\mathrm{d}y\\lt\\Delta y$" },
        { key: "B", text: "$0\\lt\\Delta y\\lt\\mathrm{d}y$" },
        { key: "C", text: "$\\Delta y\\lt\\mathrm{d}y\\lt 0$" },
        { key: "D", text: "$\\mathrm{d}y\\lt\\Delta y\\lt 0$" }
      ],
      answer: "A",
      hint: "对 $\\Delta y = f(x_0+\\Delta x)-f(x_0)$ 用拉格朗日中值定理，比较 $f'(\\xi)$ 与 $f'(x_0)$。",
      solution: "因为 $f'(x)\\gt 0$ 且 $\\Delta x\\gt 0$，所以 $\\mathrm{d}y=f'(x_0)\\Delta x\\gt 0$。<br>由拉格朗日中值定理，$\\Delta y = f'(\\xi)\\Delta x$，其中 $x_0\\lt\\xi\\lt x_0+\\Delta x$。因 $f''(x)\\gt 0$，故 $f'(x)$ 严格单调递增，从而 $f'(\\xi)\\gt f'(x_0)$。同乘 $\\Delta x\\gt 0$ 得 $\\Delta y\\gt\\mathrm{d}y\\gt 0$。选 <strong>A</strong>。",
      keyPoint: "几何意义更直观：$f''\\gt 0$ 曲线下凸，切线永远在曲线下方，所以微分 $\\mathrm{d}y$ 小于增量 $\\Delta y$！"
    },
    {
      id: 77, sec: 1, typeId: 20, page: 39, kind: "proof", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "设函数 $f(x)$ 在 $[0,3]$ 上连续，在 $(0,3)$ 内可导，且 $f(0)+f(1)+f(2)=3,\\; f(3)=1$，证明必存在 $\\xi\\in(0,3)$，使 $f'(\\xi)=0$。",
      answer: "见证明过程（用介值定理找 $c\\in[0,2]$ 使 $f(c)=1=f(3)$，再用罗尔定理）",
      hint: "$\\dfrac{f(0)+f(1)+f(2)}{3}=1=f(3)$，用最值定理 + 介值定理！",
      solution: "<strong>证明：</strong>因为 $f(x)$ 在闭区间 $[0,2]$ 上连续，故在该区间上取得最大值 $M$ 和最小值 $m$，有 $$m \\le \\frac{f(0)+f(1)+f(2)}{3} = 1 \\le M.$$ 由连续函数的介值定理，至少存在一点 $c\\in[0,2]$，使得 $f(c)=1$。<br>又已知 $f(3)=1$，故 $f(c)=f(3)$。在 $[c,3]$ 上应用罗尔定理（连续、$(c,3)$ 内可导），知必存在一点 $\\xi\\in(c,3)\\subset(0,3)$，使得 $f'(\\xi)=0$。",
      keyPoint: "看到几个函数值的和等于某倍数，立刻除以个数构造“平均值介值定理”！"
    },
    {
      id: 78, sec: 1, typeId: 20, page: 40, kind: "proof", diff: 3, tags: ["经典母题"],
      prompt: "假设函数 $f(x)$ 和 $g(x)$ 在 $[a,b]$ 上存在二阶导数，并且 $g''(x)\\neq 0,\\; f(a)=f(b)=g(a)=g(b)=0$。证明：<br>(1) 在开区间 $(a,b)$ 内 $g(x)\\neq 0$；<br>(2) 在开区间 $(a,b)$ 内至少存在一点 $\\xi$，使得 $\\dfrac{f(\\xi)}{g(\\xi)}=\\dfrac{f''(\\xi)}{g''(\\xi)}$。",
      answer: "见证明过程（(1) 反证法两次罗尔；(2) 构造 $F(x)=f(x)g'(x)-g(x)f'(x)$ 用罗尔）",
      hint: "(1) 反证法：若存在 $c\\in(a,b)$ 使 $g(c)=0$，则 $g$ 有 $3$ 个零点推 $g''(\\eta)=0$ 矛盾！(2) 把结论交叉相乘看 $f(\\xi)g''(\\xi)-g(\\xi)f''(\\xi)=0$，它是谁的导数？",
      solution: "<strong>证明：</strong><br>(1) 反证法：假设存在 $c\\in(a,b)$ 使 $g(c)=0$。因 $g(a)=g(c)=g(b)=0$，在 $[a,c]$ 与 $[c,b]$ 上各用一次罗尔定理，得 $\\xi_1\\in(a,c),\\;\\xi_2\\in(c,b)$ 使 $g'(\\xi_1)=g'(\\xi_2)=0$。再在 $[\\xi_1,\\xi_2]$ 上对 $g'$ 用罗尔定理，得 $\\eta\\in(\\xi_1,\\xi_2)\\subset(a,b)$ 使 $g''(\\eta)=0$，与 $g''(x)\\neq 0$ 矛盾！故在 $(a,b)$ 内 $g(x)\\neq 0$。<br>(2) 令辅助函数 $F(x)=f(x)g'(x)-g(x)f'(x)$。显然 $F$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，且 $$F(a)=f(a)g'(a)-g(a)f'(a)=0,\\qquad F(b)=f(b)g'(b)-g(b)f'(b)=0.$$ 由罗尔定理知存在 $\\xi\\in(a,b)$ 使 $$F'(\\xi)=[f'(\\xi)g'(\\xi)+f(\\xi)g''(\\xi)]-[g'(\\xi)f'(\\xi)+g(\\xi)f''(\\xi)]=f(\\xi)g''(\\xi)-g(\\xi)f''(\\xi)=0.$$ 由 (1) 知 $g(\\xi)\\neq 0$，且已知 $g''(\\xi)\\neq 0$，两边同除以 $g(\\xi)g''(\\xi)$ 即得 $\\dfrac{f(\\xi)}{g(\\xi)}=\\dfrac{f''(\\xi)}{g''(\\xi)}$。",
      keyPoint: "神级构造：$[fg'-gf']' = fg'' - gf''$（中间项 $f'g'$ 完美抵消！）"
    },
    {
      id: 79, sec: 1, typeId: 20, page: 40, kind: "proof", diff: 3, tags: ["经典母题"],
      prompt: "设函数 $f(x)$ 在 $[0,1]$ 上具有二阶导数，且 $f(1)\\gt 0,\\; \\lim\\limits_{x\\to 0^+}\\dfrac{f(x)}{x}\\lt 0$。证明：<br>(1) 方程 $f(x)=0$ 在 $(0,1)$ 内至少存在一个实根；<br>(2) 方程 $f(x)f''(x)+[f'(x)]^2=0$ 在 $(0,1)$ 内至少存在两个不同实根。",
      answer: "见证明过程（(1) 保号性 + 零点定理；(2) 对 $F(x)=f(x)f'(x)$ 用两次罗尔）",
      hint: "(1) 由极限保号性知充分小 $x_1\\gt 0$ 有 $f(x_1)\\lt 0$，且 $f(0)=0$；(2) 认出 $f(x)f''(x)+[f'(x)]^2=[f(x)f'(x)]'$！",
      solution: "<strong>证明：</strong><br>(1) 因为 $f(x)$ 在 $[0,1]$ 上连续且 $\\lim\\limits_{x\\to 0^+}\\dfrac{f(x)}{x}\\lt 0$，故必有 $f(0)=0$。由极限保号性，存在 $x_1\\in(0,1)$ 使 $\\dfrac{f(x_1)}{x_1}\\lt 0$，因 $x_1\\gt 0$，即 $f(x_1)\\lt 0$。又 $f(1)\\gt 0$，由零点定理知存在 $x_2\\in(x_1,1)\\subset(0,1)$ 使 $f(x_2)=0$。<br>(2) 因 $f(0)=f(x_2)=0$，由罗尔定理知存在 $x_3\\in(0,x_2)$ 使 $f'(x_3)=0$。<br>令 $F(x)=f(x)f'(x)$，则 $F(0)=f(0)f'(0)=0$，$F(x_3)=f(x_3)f'(x_3)=0$，$F(x_2)=f(x_2)f'(x_2)=0$，且 $0\\lt x_3\\lt x_2\\lt 1$。<br>分别在 $[0,x_3]$ 与 $[x_3,x_2]$ 上对 $F(x)$ 应用罗尔定理，知分别存在 $\\xi_1\\in(0,x_3)$ 与 $\\xi_2\\in(x_3,x_2)$ 使 $F'(\\xi)=f(\\xi)f''(\\xi)+[f'(\\xi)]^2=0$。即在 $(0,1)$ 内至少存在两个不同实根。",
      keyPoint: "凑出 $F(x)=f(x)f'(x)$ 的 $3$ 个不同零点 $0,\\;x_3,\\;x_2$，两次罗尔直接产出两个不同根！"
    },

    // ==================== 题型 20：利用拉格朗日中值定理求极限 ====================
    {
      id: 80, sec: 1, typeId: 21, page: 40, kind: "mcq", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "设函数 $y=f(x)$ 在 $(0,+\\infty)$ 内有界且可导，则（　）。",
      options: [
        { key: "A", text: "当 $\\lim\\limits_{x\\to+\\infty}f(x)=0$ 时，必有 $\\lim\\limits_{x\\to+\\infty}f'(x)=0$" },
        { key: "B", text: "当 $\\lim\\limits_{x\\to+\\infty}f'(x)$ 存在时，必有 $\\lim\\limits_{x\\to+\\infty}f'(x)=0$" },
        { key: "C", text: "当 $\\lim\\limits_{x\\to 0^+}f(x)=0$ 时，必有 $\\lim\\limits_{x\\to 0^+}f'(x)=0$" },
        { key: "D", text: "当 $\\lim\\limits_{x\\to 0^+}f'(x)$ 存在时，必有 $\\lim\\limits_{x\\to 0^+}f'(x)=0$" }
      ],
      answer: "B",
      hint: "在区间 $[n,n+1]$ 上用拉格朗日：$f(n+1)-f(n)=f'(\\xi_n)$，若极限为 $L\\neq 0$ 则 $f(n)$ 会跑到无穷大！",
      solution: "逐项分析：<br>• A 错：反例 $f(x)=\\dfrac{\\sin(x^2)}{x}$，在 $(0,+\\infty)$ 有界且 $\\lim\\limits_{x\\to+\\infty}f(x)=0$，但 $f'(x)=2\\cos(x^2)-\\dfrac{\\sin(x^2)}{x^2}$ 振荡无极限；<br>• B 对：设 $\\lim\\limits_{x\\to+\\infty}f'(x)=L$。对任一正整数 $n$ 在 $[n,n+1]$ 上用拉格朗日中值定理，得 $f(n+1)-f(n)=f'(\\xi_n)$（$\\xi_n\\in(n,n+1)$）。若 $L\\neq 0$，则由 $|f(n+1)-f(n)|\\to|L|\\gt 0$ 知 $f$ 无界（用反证或累加），矛盾！故必有 $L=0$；<br>• C 错：反例 $f(x)=x\\sin\\dfrac{1}{x}$；<br>• D 错：反例 $f(x)=\\sin x$（有界，但 $\\lim\\limits_{x\\to 0^+}f'(x)=1\\neq 0$）。选 <strong>B</strong>。",
      keyPoint: "考研/专升本经典辨析题：记住 $\\lim_{x\\to+\\infty}f'(x)$ 存在且 $f$ 有界 $\\implies \\lim_{x\\to+\\infty}f'(x)=0$！"
    },
    {
      id: 81, sec: 1, typeId: 21, page: 40, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "设 $\\lim\\limits_{x\\to a}\\dfrac{f(x)-a}{x-a}=b$，则 $\\lim\\limits_{x\\to a}\\dfrac{\\sin f(x)-\\sin a}{x-a}=$（　）。",
      options: [
        { key: "A", text: "$b\\sin a$" },
        { key: "B", text: "$b\\cos a$" },
        { key: "C", text: "$b\\sin f(a)$" },
        { key: "D", text: "$b\\cos f(a)$" }
      ],
      answer: "B",
      hint: "先由已知极限推出 $\\lim\\limits_{x\\to a}f(x)=a$，再对 $\\sin u$ 用拉格朗日中值定理。",
      solution: "由已知极限存在且分母趋于 $0$，得 $\\lim\\limits_{x\\to a}f(x)=a$。对函数 $\\sin u$ 在 $f(x)$ 与 $a$ 之间用拉格朗日中值定理，得 $\\sin f(x)-\\sin a = \\cos(\\xi_x)[f(x)-a]$（$\\xi_x$ 介于 $f(x)$ 与 $a$ 之间，故 $x\\to a$ 时 $\\xi_x\\to a$）。于是 $$\\lim_{x\\to a}\\frac{\\sin f(x)-\\sin a}{x-a} = \\lim_{x\\to a}\\cos\\xi_x\\cdot\\frac{f(x)-a}{x-a} = b\\cos a.$$ 选 <strong>B</strong>。",
      keyPoint: "别误选 D！题目未说 $f$ 在 $a$ 连续，但一定有 $\\lim\\limits_{x\\to a}f(x)=a$，故结果为 $b\\cos a$。"
    },

    // ==================== 题型 21：利用拉格朗日中值定理或单调性证明不等式 ====================
    {
      id: 82, sec: 1, typeId: 22, page: 41, kind: "proof", diff: 1, tags: ["高频必考", "经典母题"],
      prompt: "证明：不等式 $\\dfrac{a-b}{a}\\lt\\ln\\dfrac{a}{b}\\lt\\dfrac{a-b}{b}$，其中 $a\\gt b\\gt 0$。",
      answer: "见证明过程（对 $f(x)=\\ln x$ 在 $[b,a]$ 上用拉格朗日中值定理）",
      hint: "$\\ln\\dfrac{a}{b}=\\ln a-\\ln b$，对 $\\ln x$ 在 $[b,a]$ 上用拉格朗日！",
      solution: "<strong>证明：</strong>令 $f(x)=\\ln x$，在 $[b,a]$ 上满足拉格朗日中值定理条件，故存在 $\\xi\\in(b,a)$ 使 $$\\ln a - \\ln b = \\frac{1}{\\xi}(a-b).$$ 因 $0\\lt b\\lt\\xi\\lt a$，取倒数得 $\\dfrac{1}{a}\\lt\\dfrac{1}{\\xi}\\lt\\dfrac{1}{b}$。两边同乘正数 $a-b$ 即得 $$\\frac{a-b}{a}\\lt\\ln\\frac{a}{b}\\lt\\frac{a-b}{b}.$$",
      keyPoint: "双边不等式里中间是 $f(a)-f(b)$、两边各乘 $(a-b)$，100% 用拉格朗日！"
    },
    {
      id: 83, sec: 1, typeId: 22, page: 41, kind: "proof", diff: 2, tags: ["高频必考"],
      prompt: "设 $e\\lt a\\lt b\\lt e^3$，证明：$\\ln^2 b - \\ln^2 a \\gt \\dfrac{6}{e^3}(b-a)$。",
      answer: "见证明过程（对 $f(x)=\\ln^2 x$ 在 $[a,b]$ 用拉格朗日，并证 $\\frac{2\\ln x}{x}$ 在 $(e,e^3)$ 单减）",
      hint: "计算 $f'(x)=\\dfrac{2\\ln x}{x}$，求导判断它在 $[e,e^3]$ 上的单调性！",
      solution: "<strong>证明：</strong>令 $f(x)=\\ln^2 x$，则 $f'(x)=\\dfrac{2\\ln x}{x}$。在 $[a,b]$ 上对 $f$ 用拉格朗日中值定理，存在 $\\xi\\in(a,b)\\subset(e,e^3)$ 使 $$\\ln^2 b - \\ln^2 a = \\frac{2\\ln\\xi}{\\xi}(b-a).$$ 再考察 $g(x)=\\dfrac{2\\ln x}{x}$：其导数 $g'(x)=\\dfrac{2(1-\\ln x)}{x^2}$。当 $x\\gt e$ 时 $\\ln x\\gt 1$，故 $g'(x)\\lt 0$，$g(x)$ 在 $(e,+\\infty)$ 严格单调递减。因 $\\xi\\lt e^3$，故 $$\\frac{2\\ln\\xi}{\\xi} = g(\\xi) \\gt g(e^3) = \\frac{2\\ln(e^3)}{e^3} = \\frac{6}{e^3}.$$ 两边同乘正数 $(b-a)$ 即证！",
      keyPoint: "放缩 $f'(\\xi)$ 时别猜单调性，直接求一次导 $g'(x)$ 证单减最严谨！"
    },
    {
      id: 84, sec: 1, typeId: 22, page: 41, kind: "proof", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "(1) 证明：对任意的正整数 $n$，都有 $\\dfrac{1}{n+1}\\lt\\ln\\!\\left(1+\\dfrac{1}{n}\\right)\\lt\\dfrac{1}{n}$ 成立；<br>(2) 设 $a_n = 1 + \\dfrac{1}{2} + \\cdots + \\dfrac{1}{n} - \\ln n\\;(n=1,2,\\cdots)$，证明数列 $\\{a_n\\}$ 收敛。",
      answer: "见证明过程（(1) 拉格朗日；(2) 单调有界收敛准则，极限即欧拉常数 $\\gamma$）",
      hint: "(1) 在 $[n,n+1]$ 上对 $\\ln x$ 用拉格朗日；(2) 证 $a_{n+1}-a_n\\lt 0$（单调递减）且 $a_n\\gt 0$（有下界）！",
      solution: "<strong>证明：</strong><br>(1) 对 $f(x)=\\ln x$ 在 $[n,n+1]$ 上应用拉格朗日中值定理（或直接由 [82] 题取 $a=n+1,\\;b=n$），存在 $\\xi\\in(n,n+1)$ 使 $$\\ln(n+1)-\\ln n = \\ln\\!\\left(1+\\frac{1}{n}\\right) = \\frac{1}{\\xi}.$$ 因 $n\\lt\\xi\\lt n+1$，故 $\\dfrac{1}{n+1}\\lt\\ln\\!\\left(1+\\dfrac{1}{n}\\right)\\lt\\dfrac{1}{n}$。<br>(2) <strong>单调性：</strong>由 (1) 左边不等式得 $$a_{n+1}-a_n = \\frac{1}{n+1} - \\ln\\!\\left(1+\\frac{1}{n}\\right) \\lt 0,$$ 故 $\\{a_n\\}$ 单调递减。<br><strong>有下界：</strong>将 (1) 右边不等式对 $k=1,2,\\cdots,n-1$ 求和：$$1+\\frac{1}{2}+\\cdots+\\frac{1}{n-1} \\gt \\sum_{k=1}^{n-1}[\\ln(k+1)-\\ln k] = \\ln n,$$ 于是 $a_n = \\left(1+\\frac{1}{2}+\\cdots+\\frac{1}{n-1}-\\ln n\\right)+\\frac{1}{n} \\gt \\frac{1}{n} \\gt 0$。<br>由<strong>单调有界收敛准则</strong>知，数列 $\\{a_n\\}$ 收敛。",
      keyPoint: "双边不等式左边用来证<strong>单调递减</strong>，右边累加用来证<strong>有下界</strong>，典中典！"
    },

    // ==================== 题型 22：利用拉格朗日中值定理构造辅助函数证明 ====================
    {
      id: 85, sec: 1, typeId: 23, page: 41, kind: "proof", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "设 $f(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，证明：在 $(a,b)$ 内至少存在一点 $\\xi$，使得 $\\dfrac{bf(b)-af(a)}{b-a} = f(\\xi) + \\xi f'(\\xi)$。",
      answer: "见证明过程（对 $F(x)=x f(x)$ 在 $[a,b]$ 上用拉格朗日中值定理）",
      hint: "把右边 $f(\\xi)+\\xi f'(\\xi)$ 看成 $[xf(x)]'$！",
      solution: "<strong>证明：</strong>构造辅助函数 $F(x)=x f(x)$。因为 $f(x)$ 在 $[a,b]$ 上连续、在 $(a,b)$ 内可导，故 $F(x)$ 也满足拉格朗日中值定理的条件。<br>于是至少存在一点 $\\xi\\in(a,b)$，使得 $$\\frac{F(b)-F(a)}{b-a} = F'(\\xi),$$ 即 $$\\frac{bf(b)-af(a)}{b-a} = f(\\xi) + \\xi f'(\\xi).$$",
      keyPoint: "分子是 $bf(b)-af(a)$、分母是 $b-a$，直接照着分子构造 $F(x)=xf(x)$ 一步秒证！"
    }
  ]
};
