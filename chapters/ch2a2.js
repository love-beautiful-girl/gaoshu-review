// 高等数学习题精选精解（专科版）第二版 · 第二章 微分学 · 第一节 一元函数微分学（后半 P42–P60）
// 涵盖题型 22（续）–题型 35 及综合应用，习题 [86]–[173]（共 88 题，全部经 SymPy/数值核验）

window.CHAPTER_PARTS = window.CHAPTER_PARTS || {};
window.CHAPTER_PARTS["ch2a2"] = {
  chapterId: 2,
  chapterTitle: "第二章 微分学",
  chapterShort: "微分学",
  pages: "P24–P76",
  sections: [
    { id: 1, name: "第一节 一元函数微分学", short: "一·一元微分", pages: "P24–P60" }
  ],
  types: [
    { id: 101, sec: 1, name: "利用微分中值定理证明等式/不等式（续）" },
    { id: 102, sec: 1, name: "利用微分中值定理证明含有中值的综合性题目" },
    { id: 103, sec: 1, name: "利用泰勒公式求极限" },
    { id: 104, sec: 1, name: "求麦克劳林公式中的系数" },
    { id: 105, sec: 1, name: "利用泰勒公式判断函数值的符号" },
    { id: 106, sec: 1, name: "利用单调性判断选项" },
    { id: 107, sec: 1, name: "利用单调性的证明题" },
    { id: 108, sec: 1, name: "利用单调性讨论函数的零点或方程的根" },
    { id: 109, sec: 1, name: "一元函数极值的判定" },
    { id: 110, sec: 1, name: "求函数的最大(小)值" },
    { id: 111, sec: 1, name: "求曲线的凹凸区间" },
    { id: 112, sec: 1, name: "求曲线的拐点" },
    { id: 113, sec: 1, name: "利用曲线的凹凸性证明" },
    { id: 114, sec: 1, name: "求曲线的渐近线方程" },
    { id: 115, sec: 1, name: "有关导数应用的综合性考查" }
  ],
  notes: [
    {
      sec: 1,
      title: "六、泰勒定理 · 麦克劳林公式与常用六个展开式",
      subtitle: "教材 P45",
      html: `
        <div class="formula-grid">
          <div class="formula-item">
            <h4>泰勒公式（在 $x_0$ 处展开）</h4>
            <p><span class="cloze">$f(x)=\\sum\\limits_{k=0}^{n}\\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+\\frac{f^{(n+1)}(\\xi)}{(n+1)!}(x-x_0)^{n+1}$</span></p>
            <p>其中 $\\xi$ 介于 $x_0$ 与 $x$ 之间，$f^{(0)}(x_0)=f(x_0)$。</p>
          </div>
          <div class="formula-item">
            <h4>麦克劳林公式（$x_0=0$）</h4>
            <p><span class="cloze">$f(x)=\\sum\\limits_{k=0}^{n}\\frac{f^{(k)}(0)}{k!}x^k+\\frac{f^{(n+1)}(\\xi)}{(n+1)!}x^{n+1}$</span></p>
            <p>$x^n$ 项系数为 <span class="cloze">$a_n=\\frac{f^{(n)}(0)}{n!}$</span>，故 $f^{(n)}(0)=n!\\,a_n$。</p>
          </div>
        </div>
        <table class="formula-table">
          <thead><tr><th>基本函数（$x\\to 0$）</th><th>常用麦克劳林展开式（带皮亚诺余项）</th></tr></thead>
          <tbody>
            <tr><td>$e^x$</td><td><span class="cloze">$1+x+\\frac{x^2}{2!}+\\cdots+\\frac{x^n}{n!}+o(x^n)$</span></td></tr>
            <tr><td>$\\sin x$</td><td><span class="cloze">$x-\\frac{x^3}{3!}+\\frac{x^5}{5!}-\\cdots+(-1)^n\\frac{x^{2n+1}}{(2n+1)!}+o(x^{2n+1})$</span></td></tr>
            <tr><td>$\\cos x$</td><td><span class="cloze">$1-\\frac{x^2}{2!}+\\frac{x^4}{4!}-\\frac{x^6}{6!}+\\cdots+(-1)^n\\frac{x^{2n}}{(2n)!}+o(x^{2n})$</span></td></tr>
            <tr><td>$\\ln(1+x)$</td><td><span class="cloze">$x-\\frac{x^2}{2}+\\frac{x^3}{3}-\\cdots+(-1)^{n-1}\\frac{x^n}{n}+o(x^n)$</span></td></tr>
            <tr><td>$\\frac{1}{1-x}$</td><td><span class="cloze">$1+x+x^2+\\cdots+x^n+o(x^n)$</span></td></tr>
            <tr><td>$(1+x)^m$</td><td><span class="cloze">$1+mx+\\frac{m(m-1)}{2!}x^2+\\cdots+\\frac{m(m-1)\\cdots(m-n+1)}{n!}x^n+o(x^n)$</span></td></tr>
          </tbody>
        </table>
      `
    },
    {
      sec: 1,
      title: "七、函数的单调性、极值与最值",
      subtitle: "教材 P46–P48",
      html: `
        <div class="formula-grid">
          <div class="formula-item">
            <h4>单调性判别法</h4>
            <p>设 $f$ 在 $[a,b]$ 连续、$(a,b)$ 可导：</p>
            <p>• $(a,b)$ 内 $f'(x)\\gt 0 \\Rightarrow$ <span class="cloze">在 $[a,b]$ 上单调增加</span>；</p>
            <p>• $(a,b)$ 内 $f'(x)\\lt 0 \\Rightarrow$ <span class="cloze">在 $[a,b]$ 上单调减少</span>。</p>
            <p>分段点为<strong>驻点</strong>（$f'(x)=0$）、<strong>不可导点</strong>及无定义端点。</p>
          </div>
          <div class="formula-item">
            <h4>极值的必要与充分条件</h4>
            <p><strong>必要条件：</strong>$f$ 在 $x_0$ 可导且取极值 $\\Rightarrow$ <span class="cloze">$f'(x_0)=0$</span>。</p>
            <p><strong>第一判别法（变号）：</strong>左正右负 $\\Rightarrow$ 极大值；左负右正 $\\Rightarrow$ 极小值；同号 $\\Rightarrow$ 非极值。</p>
            <p><strong>第二判别法（二阶导）：</strong>驻点 $f'(x_0)=0$ 时，<span class="cloze">$f''(x_0)\\lt 0$ 极大，$f''(x_0)\\gt 0$ 极小</span>。</p>
          </div>
        </div>
        <div class="note-callout">
          <strong>最值求法：</strong>求出区间内全部<strong>极值疑点</strong>（驻点 + 不可导点）及<strong>边界点</strong>的函数值，最大者为最大值，最小者为最小值。若连续函数在区间内<strong>仅有唯一极值点</strong>，则该极值即为最值！
        </div>
      `
    },
    {
      sec: 1,
      title: "八、曲线的凹凸性与拐点",
      subtitle: "教材 P54–P55",
      html: `
        <div class="formula-grid">
          <div class="formula-item">
            <h4>凹凸性判别法（注意教材定义）</h4>
            <p>本教材采用国内高数标准定义：</p>
            <p>• 曲线在切线上方（如 $y=x^2$）：<span class="cloze">$f''(x)\\gt 0 \\Rightarrow$ 凹（下凸）</span>；</p>
            <p>• 曲线在切线下方（如 $y=-x^2$）：<span class="cloze">$f''(x)\\lt 0 \\Rightarrow$ 凸（上凸）</span>。</p>
          </div>
          <div class="formula-item">
            <h4>拐点定义与必要条件</h4>
            <p>连续曲线凹与凸的分界点称为<strong>拐点</strong>，书写必须带坐标 <span class="cloze">$(x_0, f(x_0))$</span>！</p>
            <p><strong>疑点来源：</strong>$f''(x)=0$ 的点，或 $f''(x)$ 不存在但函数连续有定义的点。</p>
            <p><strong>判定铁律：</strong>疑点<strong>左右两侧 $f''(x)$ 必须异号</strong>！</p>
          </div>
        </div>
      `
    },
    {
      sec: 1,
      title: "九、曲线的渐近线（水平 / 铅直 / 斜渐近线）",
      subtitle: "教材 P58",
      html: `
        <table class="formula-table">
          <thead><tr><th>类型</th><th>判定条件</th><th>方程形式</th></tr></thead>
          <tbody>
            <tr><td>水平渐近线</td><td>$\\lim\\limits_{x\\to +\\infty}f(x)=A$（或 $x\\to -\\infty$）</td><td><span class="cloze">$y=A$</span></td></tr>
            <tr><td>铅直渐近线</td><td>$\\lim\\limits_{x\\to x_0^+}f(x)=\\infty$（或 $x\\to x_0^-$）</td><td><span class="cloze">$x=x_0$</span></td></tr>
            <tr><td>斜渐近线</td><td>$a=\\lim\\limits_{x\\to\\pm\\infty}\\frac{f(x)}{x}\\,(a\\neq 0)$，$b=\\lim\\limits_{x\\to\\pm\\infty}[f(x)-ax]$</td><td><span class="cloze">$y=ax+b$</span></td></tr>
          </tbody>
        </table>
        <div class="note-callout">
          <strong>考场避坑：</strong>求水平渐近线和斜渐近线时，<strong>务必分开检查 $x\\to +\\infty$ 和 $x\\to -\\infty$</strong>（含 $e^x$、$\\arctan x$、$\\sqrt{x^2}$、$|x|$ 的函数两边往往不同！）；同一方向上水平与斜渐近线<strong>不能同时存在</strong>。
        </div>
      `
    }
  ],
  knowledgeCards: [
    {
      id: "ch2a2_mvt",
      title: "三大微分中值定理（罗尔 / 拉格朗日 / 柯西）",
      keywords: ["罗尔", "拉格朗日", "柯西", "中值定理", "f'(\\xi)", "\\xi"],
      summary: "先找端点相等用罗尔，端点不等用拉格朗日，双函数比值用柯西",
      html: `
        <p>• <strong>罗尔定理：</strong>$[a,b]$ 连续、$(a,b)$ 可导且 $f(a)=f(b)$ $\\Rightarrow \\exists\\xi\\in(a,b)$ 使 $f'(\\xi)=0$。</p>
        <p>• <strong>拉格朗日中值定理：</strong>$[a,b]$ 连续、$(a,b)$ 可导 $\\Rightarrow \\exists\\xi\\in(a,b)$ 使 $f(b)-f(a)=f'(\\xi)(b-a)$。</p>
        <p>• <strong>柯西中值定理：</strong>两个函数 $f,g$ 在 $[a,b]$ 连续、$(a,b)$ 可导且 $g'(x)\\neq 0$ $\\Rightarrow \\exists\\xi\\in(a,b)$ 使 $\\dfrac{f(b)-f(a)}{g(b)-g(a)}=\\dfrac{f'(\\xi)}{g'(\\xi)}$。</p>
        <div class="kc-example">证明双中值 $\\xi,\\eta$ 技巧：找一个中间点 $c$（如 $\\frac{1}{2}$）把区间拆成 $[a,c]$ 与 $[c,b]$，分别套拉格朗日再相加/相等！</div>
      `
    },
    {
      id: "ch2a2_taylor",
      title: "泰勒展开求极限与高阶导数系数",
      keywords: ["泰勒", "麦克劳林", "展开", "o(x", "f^{(n)}(0)"],
      summary: "上下同阶展开到首个非零项；求 f^(n)(0) 就先展成幂级数再乘 n!",
      html: `
        <p><strong>① 极限展开原则「上下同阶」：</strong>分母是 $x^4$，就把分子里每一项都展开到 $x^4$ 项（带 $+o(x^4)$），直到低次项完全抵消为止。</p>
        <p><strong>② 求 $f^{(n)}(0)$ 秒杀公式：</strong>把 $f(x)$ 用常见展开式拼成 $\\sum a_n x^n$，直接读出 $x^n$ 的系数 $a_n$，则 <strong>$f^{(n)}(0) = n!\\cdot a_n$</strong>！</p>
        <div class="kc-example">例：$\\cos x = 1 - \\frac{x^2}{2} + \\frac{x^4}{24} + o(x^4)$，$e^{-x^2/2} = 1 - \\frac{x^2}{2} + \\frac{x^4}{8} + o(x^4)$，相减立即得 $-\\frac{1}{12}x^4 + o(x^4)$！</div>
      `
    },
    {
      id: "ch2a2_mono_ext",
      title: "单调性、极值与最值判断（含构造辅助函数）",
      keywords: ["单调", "极值", "极大值", "极小值", "驻点", "最大值", "最小值", "零点", "实根"],
      summary: "遇 f'(x)−f(x) 构 e^(−x)f(x)；遇 f'g−fg' 构 f/g；驻点用二阶导判极值",
      html: `
        <p><strong>① 常见微分不等式构造表（背下来直接秒选！）：</strong></p>
        <p>• $f'g + fg' \\Rightarrow$ 构 <strong>$f(x)g(x)$</strong>；<br>• $f'g - fg' \\Rightarrow$ 构 <strong>$\\dfrac{f(x)}{g(x)}$</strong>；<br>• $f'(x) - k f(x) \\Rightarrow$ 构 <strong>$e^{-kx}f(x)$</strong>；<br>• $f(x)f'(x) \\Rightarrow$ 构 <strong>$[f(x)]^2$</strong>。</p>
        <p><strong>② 极值疑点两类：</strong>① 驻点 $f'(x)=0$；② 不可导点（分段点、尖点）。<strong>注意：不可导点也可能是极值点！</strong></p>
        <p><strong>③ 二阶导判别法失效（$f''(x_0)=0$ 或不存在）时：</strong>老老实实回到第一判别法看左右 $f'$ 的正负号！</p>
      `
    },
    {
      id: "ch2a2_concave",
      title: "凹凸性与拐点（含参数方程 / 隐函数二阶导）",
      keywords: ["凹凸", "凹的", "凸的", "拐点", "f''("],
      summary: "f''>0 为凹（切线上方），f''<0 为凸（切线下方）；拐点必写成坐标 (x₀,y₀)",
      html: `
        <p><strong>① 记忆画面：</strong>$y=x^2$ 开口向上（像个碗，叫<strong>凹</strong>）且 $y''=2\\gt 0$；$y=-x^2$ 开口向下（叫<strong>凸</strong>）且 $y''=-2\\lt 0$。</p>
        <p><strong>② 拐点必须满足「变号」：</strong>仅仅 $f''(x_0)=0$ 不一定是拐点（如 $y=x^4$ 在 $x=0$ 两侧 $f''=12x^2\\gt 0$ 不变号）；反过来，即使 $f''(x_0)$ 不存在，只要函数连续且两侧 $f''$ 异号，$(x_0, f(x_0))$ 仍是拐点！</p>
        <p><strong>③ 弦线不等式：</strong>若 $f''\\ge 0$（凹），则曲线弧位于任意两点连线（割线）的<strong>下方</strong>。</p>
      `
    },
    {
      id: "ch2a2_asym",
      title: "渐近线三步排查法",
      keywords: ["渐近线", "水平渐近线", "铅直渐近线", "斜渐近线"],
      summary: "先找无定义点验铅直，再分 ±∞ 验水平，无水平再算斜率 a 和截距 b",
      html: `
        <p><strong>第一步（铅直 $x=x_0$）：</strong>列出所有无定义点（分母为零点、对数真数为零端点），看单侧极限是否为 $\\infty$。若极限是有限数，则<strong>不是</strong>铅直渐近线！</p>
        <p><strong>第二步（水平 $y=A$）：</strong>分别算 $x\\to +\\infty$ 和 $x\\to -\\infty$ 的极限，得有限数 $A$ 即为水平渐近线。</p>
        <p><strong>第三步（斜渐近线 $y=ax+b$）：</strong>对<strong>没有</strong>水平渐近线的那一侧，先算 $a=\\lim\\frac{f(x)}{x}$（要求有限且 $a\\neq 0$），再算 $b=\\lim[f(x)-ax]$（要求有限）。</p>
      `
    }
  ],
  tutorSteps: {
    86: [
      { t: "观察结论里的 ξ、η：像不像 F'(ξ) + F'(η) = 0？", c: "把结论移项：$[f'(\\xi)-\\xi^2] + [f'(\\eta)-\\eta^2] = 0$！看到 $x^2$ 的原函数就是 $\\frac{1}{3}x^3$，再看题干刚好给了 $f(1)=\\frac{1}{3}$——<strong>这绝对是标准信号！</strong>" },
      { t: "构造辅助函数并查端点", c: "令 $F(x) = f(x) - \\frac{1}{3}x^3$。<br>算出两个端点：$F(0)=f(0)-0=0$，$F(1)=f(1)-\\frac{1}{3}=0$！" },
      { t: "把 [0,1] 劈成两半，各自用拉格朗日", c: "区间要求 $\\xi\\in(0,\\frac{1}{2}),\\;\\eta\\in(\\frac{1}{2},1)$，直接在这两段上用拉格朗日：<br>• $F'(\\xi) = \\dfrac{F(1/2)-F(0)}{1/2-0} = 2F\\!\\left(\\frac{1}{2}\\right)$；<br>• $F'(\\eta) = \\dfrac{F(1)-F(1/2)}{1-1/2} = -2F\\!\\left(\\frac{1}{2}\\right)$。" },
      { t: "两式相加瞬间收工！", c: "$F'(\\xi)+F'(\\eta) = 2F(\\frac{1}{2}) - 2F(\\frac{1}{2}) = 0$，即 $f'(\\xi)-\\xi^2 + f'(\\eta)-\\eta^2 = 0$，移项得 $f'(\\xi)+f'(\\eta)=\\xi^2+\\eta^2$！" }
    ],
    99: [
      { t: "认清类型：用泰勒展开消掉分母 x²", c: "分母是 $x^2$，所以只要把 $\\ln(1+x)$ 展开到 $x^2$ 项（带 $+o(x^2)$）就足够了！" },
      { t: "写下 ln(1+x) 的二阶麦克劳林公式", c: "$\\ln(1+x) = x - \\dfrac{1}{2}x^2 + o(x^2)$。" },
      { t: "代入分子合并同类项", c: "分子 $= (1-a)x + \\left(-\\dfrac{1}{2}-b\\right)x^2 + o(x^2)$。<br>要使除以 $x^2$ 后极限存在且等于 $2$：<br>• 一次项系数必须归零：$1-a=0 \\Rightarrow$ <strong>$a=1$</strong>；<br>• 二次项系数必须等于 $2$：$-\\dfrac{1}{2}-b=2 \\Rightarrow$ <strong>$b=-\\dfrac{5}{2}$</strong>！" }
    ],
    100: [
      { t: "先确定展开阶数：分母是 x⁴", c: "分母是 $x^4$，把分子的 $\\cos x$ 和 $e^{-x^2/2}$ <strong>各自展开到 $x^4$ 项</strong>！" },
      { t: "分别默写展开式", c: "• $\\cos x = 1 - \\dfrac{x^2}{2!} + \\dfrac{x^4}{4!} + o(x^4) = 1 - \\dfrac{x^2}{2} + \\dfrac{x^4}{24} + o(x^4)$；<br>• 把 $u=-\\dfrac{x^2}{2}$ 代入 $e^u = 1+u+\\dfrac{u^2}{2!}+o(u^2)$：<br>$e^{-x^2/2} = 1 - \\dfrac{x^2}{2} + \\dfrac{1}{2}\\left(-\\dfrac{x^2}{2}\\right)^2 + o(x^4) = 1 - \\dfrac{x^2}{2} + \\dfrac{x^4}{8} + o(x^4)$。" },
      { t: "相减约分出答案", c: "常数项 $1-1=0$，$x^2$ 项抵消！只剩：$$\\left(\\frac{1}{24}-\\frac{1}{8}\\right)x^4 + o(x^4) = -\\frac{2}{24}x^4 + o(x^4) = -\\frac{1}{12}x^4 + o(x^4)$$除以 $x^4$ 取极限得 <strong>$-\\dfrac{1}{12}$</strong>！" }
    ],
    118: [
      { t: "看清两因子结构：(x−1) × g(x) ≥ 0", c: "只要证明 $g(x) = x - \\ln^2 x + 2k\\ln x - 1$ 在 $x=1$ 处等于 $0$，而且整体<strong>单调递增</strong>，那么 $x\\gt 1$ 时同正、$0\\lt x\\lt 1$ 时同负，乘积永远 $\\ge 0$！" },
      { t: "验证 g(1) 并求一阶导", c: "$g(1)=1-0+0-1=0$。<br>求导通分：$g'(x) = 1 - \\dfrac{2\\ln x}{x} + \\dfrac{2k}{x} = \\dfrac{x - 2\\ln x + 2k}{x}$。" },
      { t: "把分子单独拿出来求最小值！", c: "设 $h(x) = x - 2\\ln x + 2k$（$x\\gt 0$），求导：$h'(x) = 1 - \\dfrac{2}{x}$。<br>在 $x=2$ 处取全局最小值：$h(2) = 2 - 2\\ln 2 + 2k = 2[k - (\\ln 2 - 1)] \\ge 0$（刚好用上题目条件 $k\\ge \\ln 2 - 1$！）。" },
      { t: "层层回推证毕", c: "$h(x)\\ge 0 \\Rightarrow g'(x)\\ge 0 \\Rightarrow g$ 单调增。又 $g(1)=0$，故 $(x-1)$ 与 $g(x)$ 恒同号，乘积 $\\ge 0$！" }
    ],
    135: [
      { t: "先查分段点 x = 0 的连续性与左右导数", c: "• $f(0) = 0\\cdot e^0 + 1 = 1$；$\\lim\\limits_{x\\to 0^+} x^{2x} = e^{\\lim 2x\\ln x} = e^0 = 1$，所以 $f$ 在 $x=0$ <strong>连续</strong>！<br>• 左导数：$x\\lt 0$ 时 $(xe^x+1)'=(x+1)e^x$，故 $f'_-(0) = 1$；<br>• 右导数：$f'_+(0) = \\lim\\limits_{x\\to 0^+}\\frac{x^{2x}-1}{x} = \\lim\\limits_{x\\to 0^+}\\frac{2x\\ln x}{x} = \\lim\\limits_{x\\to 0^+}2\\ln x = -\\infty$！<br>所以 <strong>$x=0$ 不可导</strong>，但左增右减，<strong>$f(0)=1$ 是极大值！</strong>" },
      { t: "分别求两段上的驻点", c: "• 当 $x\\lt 0$：$f'(x)=(x+1)e^x=0 \\Rightarrow x=-1$。左负右正，得极小值 $f(-1)=1-e^{-1}$；<br>• 当 $x\\gt 0$：$f'(x)=2x^{2x}(\\ln x + 1)=0 \\Rightarrow x=\\frac{1}{e}$。左负右正，得极小值 $f\\!\\left(\\frac{1}{e}\\right)=e^{-2/e}$。" }
    ],
    148: [
      { t: "牢记参数方程求一、二阶导公式", c: "• $\\dfrac{dy}{dx} = \\dfrac{y'(t)}{x'(t)} = \\dfrac{t^2-1}{t^2+1}$；<br>• $\\dfrac{d^2y}{dx^2} = \\dfrac{\\frac{d}{dt}(y'_x)}{x'(t)} = \\dfrac{\\frac{2t(t^2+1)-(t^2-1)2t}{(t^2+1)^2}}{t^2+1} = \\dfrac{4t}{(t^2+1)^3}$。" },
      { t: "先求极值（看 y'_x = 0 的点）", c: "令 $t^2-1=0$ 得 $t=-1$ 和 $t=1$：<br>• $t=-1$（对应 $x=-1,y=1$）：$y''=-\\frac{1}{2}\\lt 0 \\Rightarrow$ <strong>极大值 $y=1$</strong>；<br>• $t=1$（对应 $x=\\frac{5}{3},y=-\\frac{1}{3}$）：$y''=\\frac{1}{2}\\gt 0 \\Rightarrow$ <strong>极小值 $y=-\\frac{1}{3}$</strong>。" },
      { t: "再求凹凸区间与拐点（注意 x 随 t 严格递增！）", c: "因为 $x'(t)=t^2+1\\gt 0$，所以 $x$ 和 $t$ 同步递增！<br>• $t\\lt 0$（即 $x\\lt \\frac{1}{3}$）：$y''\\lt 0$，<strong>凸区间 $(-\\infty, \\frac{1}{3}]$</strong>；<br>• $t\\gt 0$（即 $x\\gt \\frac{1}{3}$）：$y''\\gt 0$，<strong>凹区间 $[\\frac{1}{3}, +\\infty)$</strong>；<br>• $t=0$ 对应拐点 <strong>$\\left(\\frac{1}{3}, \\frac{1}{3}\\right)$</strong>！" }
    ],
    169: [
      { t: "先把幂指函数改写成 x × (1 − 1/(1+x))^x", c: "$$y = \\frac{x^{1+x}}{(1+x)^x} = x\\left(\\frac{x}{1+x}\\right)^x = x\\left(1-\\frac{1}{1+x}\\right)^x$$" },
      { t: "第一步：求斜率 a", c: "$$a = \\lim_{x\\to +\\infty}\\frac{y}{x} = \\lim_{x\\to +\\infty}\\left(1-\\frac{1}{1+x}\\right)^x = e^{-1} = \\frac{1}{e}$$" },
      { t: "第二步：用换元 t = 1/x 或对数展开求截距 b", c: "令 $t=\\frac{1}{x}\\to 0^+$：$$\\left(\\frac{1}{1+t}\\right)^{1/t} = e^{-\\frac{\\ln(1+t)}{t}} = e^{-\\frac{t - t^2/2 + o(t^2)}{t}} = e^{-1 + t/2 + o(t)} = \\frac{1}{e}\\left(1+\\frac{t}{2}+o(t)\\right)$$因此 $b = \\lim\\limits_{x\\to +\\infty}\\left(y-\\frac{x}{e}\\right) = \\lim\\limits_{t\\to 0^+}\\frac{1}{t}\\cdot\\frac{t}{2e} = \\mathbf{\\dfrac{1}{2e}}$！<br>故斜渐近线为 $y = \\dfrac{x}{e} + \\dfrac{1}{2e}$。" }
    ],
    172: [
      { t: "第一步：确定定义域并求一、二阶导", c: "定义域为 $(-\\infty, 1)\\cup(1, +\\infty)$。<br>• $y' = \\dfrac{3x^2(x-1)^2 - 2x^3(x-1)}{(x-1)^4} = \\dfrac{x^2(x-3)}{(x-1)^3}$；<br>• $y'' = \\dfrac{6x}{(x-1)^4}$。" },
      { t: "第二步：列表判单调、极值、凹凸、拐点", c: "关键点：$x=0, 1, 3$：<br>• $y'\\gt 0$：$(-\\infty, 0), (0, 1), (3, +\\infty)$；<br>• $y'\\lt 0$：$(1, 3)$。<br>• $x=0$ 两侧 $y'$ 不变号，<strong>不是极值点</strong>；$x=3$ 左负右正，得<strong>极小值 $y(3)=\\frac{27}{4}$</strong>。<br>• $y''$ 在 $x\\lt 0$ 为负（凸）、$x\\gt 0$ 且 $x\\neq 1$ 为正（凹），故拐点为 <strong>$(0, 0)$</strong>！" },
      { t: "第三步：渐近线别漏！", c: "• $x\\to 1$ 时 $y\\to\\infty$：铅直渐近线 <strong>$x=1$</strong>；<br>• $a=\\lim\\frac{x^2}{(x-1)^2}=1$，$b=\\lim\\frac{x^3-x(x-1)^2}{(x-1)^2}=\\lim\\frac{2x^2-x}{(x-1)^2}=2$：斜渐近线 <strong>$y=x+2$</strong>。" }
    ]
  },
  questions: [
    // ===== P42 [86]–[90] =====
    {
      id: 86, sec: 1, typeId: 101, page: 42, kind: "proof", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "设函数 $f(x)$ 在 $[0,1]$ 上连续，在 $(0,1)$ 内可导，且 $f(0)=0,\\;f(1)=\\dfrac{1}{3}$，证明：存在 $\\xi\\in\\left(0,\\dfrac{1}{2}\\right),\\;\\eta\\in\\left(\\dfrac{1}{2},1\\right)$，使得 $f'(\\xi)+f'(\\eta)=\\xi^2+\\eta^2$。",
      answer: "构造 $F(x)=f(x)-\\frac{1}{3}x^3$，在 $[0,\\frac{1}{2}]$ 与 $[\\frac{1}{2},1]$ 上分别应用拉格朗日中值定理后相加",
      hint: "把结论移项成 $[f'(\\xi)-\\xi^2]+[f'(\\eta)-\\eta^2]=0$，原函数显然含 $-\\frac{1}{3}x^3$！",
      solution: "<strong>证明：</strong>构造辅助函数 $F(x)=f(x)-\\dfrac{1}{3}x^3$。<br>显然 $F(x)$ 在 $[0,1]$ 上连续，在 $(0,1)$ 内可导，且 $F(0)=f(0)-0=0$，$F(1)=f(1)-\\dfrac{1}{3}=0$。<br>分别在区间 $\\left[0,\\dfrac{1}{2}\\right]$ 与 $\\left[\\dfrac{1}{2},1\\right]$ 上对 $F(x)$ 应用拉格朗日中值定理，存在 $\\xi\\in\\left(0,\\dfrac{1}{2}\\right)$，$\\eta\\in\\left(\\dfrac{1}{2},1\\right)$，使得：<br>$$F'(\\xi)=\\frac{F(\\frac{1}{2})-F(0)}{\\frac{1}{2}-0}=2F\\!\\left(\\frac{1}{2}\\right),\\qquad F'(\\eta)=\\frac{F(1)-F(\\frac{1}{2})}{1-\\frac{1}{2}}=-2F\\!\\left(\\frac{1}{2}\\right).$$两式相加得 $F'(\\xi)+F'(\\eta)=0$，即 $(f'(\\xi)-\\xi^2)+(f'(\\eta)-\\eta^2)=0$，故 $f'(\\xi)+f'(\\eta)=\\xi^2+\\eta^2$。证毕。",
      keyPoint: "双中值问题常把 $[a,b]$ 平分成两半，分别套拉格朗日中值定理使右端互为相反数！"
    },
    {
      id: 87, sec: 1, typeId: 101, page: 42, kind: "proof", diff: 1, tags: ["经典母题"],
      prompt: "设函数 $f(x)$ 在 $[a,b]$ 上满足罗尔定理的条件，且 $f(x)$ 不恒等于常数，证明：在 $(a,b)$ 内至少存在一点 $\\xi$，使得 $f'(\\xi)\\gt 0$。",
      answer: "找一点 $c\\in(a,b)$ 使 $f(c)\\neq f(a)$，按大小在 $[a,c]$ 或 $[c,b]$ 上用拉格朗日中值定理",
      hint: "既然 $f$ 不恒等于常数，就存在 $c\\in(a,b)$ 使 $f(c)\\neq f(a)=f(b)$。",
      solution: "<strong>证明：</strong>由题设知 $f(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，且 $f(a)=f(b)$。<br>因为 $f(x)$ 不恒等于常数，所以存在 $c\\in(a,b)$，使得 $f(c)\\neq f(a)=f(b)$。<br>• 若 $f(c)\\gt f(a)$，在 $[a,c]$ 上应用拉格朗日中值定理，存在 $\\xi\\in(a,c)\\subset(a,b)$，使 $$f'(\\xi)=\\frac{f(c)-f(a)}{c-a}\\gt 0.$$• 若 $f(c)\\lt f(b)$，在 $[c,b]$ 上应用拉格朗日中值定理，存在 $\\xi\\in(c,b)\\subset(a,b)$，使 $$f'(\\xi)=\\frac{f(b)-f(c)}{b-c}\\gt 0.$$综上，在 $(a,b)$ 内至少存在一点 $\\xi$，使得 $f'(\\xi)\\gt 0$。证毕。",
      keyPoint: "“非常数 + 端点相等”必能切出一条斜率为正的割线和一条斜率为负的割线。"
    },
    {
      id: 88, sec: 1, typeId: 101, page: 42, kind: "proof", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "假设函数 $f(x)$ 在 $[0,1]$ 上连续，在 $(0,1)$ 内二阶可导，过点 $A(0,f(0))$ 与 $B(1,f(1))$ 的直线与曲线 $y=f(x)$ 相交于点 $C(c,f(c))$，其中 $0\\lt c\\lt 1$。证明：在 $(0,1)$ 内至少存在一点 $\\xi$，使得 $f''(\\xi)=0$。",
      answer: "对 $f(x)$ 与割线之差（或直接对 $f(x)$ 在 $[0,c]$ 与 $[c,1]$ 上用拉格朗日）应用两次罗尔定理",
      hint: "三点 $A,C,B$ 共线，说明割线 $AC$ 与割线 $CB$ 的斜率相等！",
      solution: "<strong>证明：</strong>因为点 $A(0,f(0))$、$C(c,f(c))$、$B(1,f(1))$ 共线，所以直线 $AC$ 与直线 $CB$ 的斜率相等，即：$$\\frac{f(c)-f(0)}{c-0}=\\frac{f(1)-f(c)}{1-c}.$$在 $[0,c]$ 与 $[c,1]$ 上分别对 $f(x)$ 应用拉格朗日中值定理，存在 $\\xi_1\\in(0,c)$，$\\xi_2\\in(c,1)$，使得：$$f'(\\xi_1)=\\frac{f(c)-f(0)}{c-0},\\qquad f'(\\xi_2)=\\frac{f(1)-f(c)}{1-c}.$$于是 $f'(\\xi_1)=f'(\\xi_2)$。再在 $[\\xi_1,\\xi_2]\\subset(0,1)$ 上对 $f'(x)$ 应用罗尔定理（因 $f$ 在 $(0,1)$ 内二阶可导，$f'$ 在 $[\\xi_1,\\xi_2]$ 连续且在 $(\\xi_1,\\xi_2)$ 可导），则至少存在一点 $\\xi\\in(\\xi_1,\\xi_2)\\subset(0,1)$，使得 $f''(\\xi)=0$。证毕。",
      keyPoint: "“二阶导数为零”的经典套路：先找两个不同点 $f'(\\xi_1)=f'(\\xi_2)$，再对 $f'$ 用一次罗尔定理。"
    },
    {
      id: 89, sec: 1, typeId: 101, page: 42, kind: "proof", diff: 2, tags: ["高频必考"],
      prompt: "若 $f(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内二阶可导，$f(a)=f(b)=0$，且有 $c\\;(a\\lt c\\lt b)$，使 $f(c)\\gt 0$，证明：至少存在一点 $\\xi\\in(a,b)$，使得 $f''(\\xi)\\lt 0$。",
      answer: "在 $[a,c]$ 与 $[c,b]$ 上用拉格朗日得 $f'(\\xi_1)\\gt 0,\\;f'(\\xi_2)\\lt 0$，再对 $f'$ 用拉格朗日",
      hint: "两段斜率一正一负，它们的差除以 $\\xi_2-\\xi_1$ 一定是负数！",
      solution: "<strong>证明：</strong>分别在 $[a,c]$ 与 $[c,b]$ 上对 $f(x)$ 应用拉格朗日中值定理，存在 $\\xi_1\\in(a,c)$，$\\xi_2\\in(c,b)$，使得：$$f'(\\xi_1)=\\frac{f(c)-f(a)}{c-a}=\\frac{f(c)}{c-a}\\gt 0,\\qquad f'(\\xi_2)=\\frac{f(b)-f(c)}{b-c}=\\frac{-f(c)}{b-c}\\lt 0.$$再在 $[\\xi_1,\\xi_2]\\subset(a,b)$ 上对 $f'(x)$ 应用拉格朗日中值定理，存在 $\\xi\\in(\\xi_1,\\xi_2)\\subset(a,b)$，使得：$$f''(\\xi)=\\frac{f'(\\xi_2)-f'(\\xi_1)}{\\xi_2-\\xi_1}\\lt 0.$$证毕。",
      keyPoint: "要证 $f''(\\xi)\\lt 0$，只需构造出 $\\xi_1\\lt \\xi_2$ 且 $f'(\\xi_1)\\gt f'(\\xi_2)$！"
    },
    {
      id: 90, sec: 1, typeId: 101, page: 42, kind: "proof", diff: 1, tags: ["高频必考", "技巧题"],
      prompt: "已知函数 $f(x)$ 在 $[1,4]$ 上二阶可导，且 $3f(2)=2f(1)+f(4)$，证明：存在一点 $\\xi\\in(1,4)$，使得 $f''(\\xi)=0$。",
      answer: "将条件改写为 $\\frac{f(2)-f(1)}{2-1}=\\frac{f(4)-f(2)}{4-2}$，用两次拉格朗日加一次罗尔",
      hint: "把 $3f(2)$ 拆成 $2f(2)+f(2)$ 移项！",
      solution: "<strong>证明：</strong>由 $3f(2)=2f(1)+f(4)$ 移项得 $2[f(2)-f(1)]=f(4)-f(2)$，即：$$\\frac{f(2)-f(1)}{2-1}=\\frac{f(4)-f(2)}{4-2}.$$分别在 $[1,2]$ 与 $[2,4]$ 上对 $f(x)$ 应用拉格朗日中值定理，存在 $\\xi_1\\in(1,2)$，$\\xi_2\\in(2,4)$，使得 $f'(\\xi_1)=\\frac{f(2)-f(1)}{1}$，$f'(\\xi_2)=\\frac{f(4)-f(2)}{2}$。<br>由上述等式知 $f'(\\xi_1)=f'(\\xi_2)$。再在 $[\\xi_1,\\xi_2]\\subset(1,4)$ 上对 $f'(x)$ 应用罗尔定理，存在 $\\xi\\in(\\xi_1,\\xi_2)\\subset(1,4)$，使得 $f''(\\xi)=0$。证毕。",
      keyPoint: "看到线性组合 $3f(2)=2f(1)+f(4)$，立刻配出两个差商的相等关系！"
    },

    // ===== P43 [91]–[94] =====
    {
      id: 91, sec: 1, typeId: 101, page: 43, kind: "proof", diff: 2, tags: ["高频必考", "技巧题"],
      prompt: "设 $f(x)$ 在 $[0,1]$ 上连续，在 $(0,1)$ 内可导，且 $f(0)=0,\\;f(1)=\\dfrac{1}{\\alpha+1}$，证明：在开区间 $(0,1)$ 内至少存在不同的两点 $\\xi_1,\\xi_2$，使得 $f'(\\xi_1)+f'(\\xi_2)=\\xi_1^\\alpha+\\xi_2^\\alpha$ 成立（其中 $\\alpha$ 为大于 $-1$ 的实数）。",
      answer: "构造 $F(x)=f(x)-\\frac{x^{\\alpha+1}}{\\alpha+1}$，在 $[0,\\frac{1}{2}]$ 与 $[\\frac{1}{2},1]$ 上用拉格朗日后相加",
      hint: "与第 [86] 题完全同源！$\\xi^\\alpha$ 的原函数是 $\\frac{x^{\\alpha+1}}{\\alpha+1}$。",
      solution: "<strong>证明：</strong>因为 $\\alpha\\gt -1$，所以 $\\alpha+1\\gt 0$，函数 $x^{\\alpha+1}$ 在 $[0,1]$ 上连续、在 $(0,1)$ 内可导。<br>构造辅助函数 $F(x)=f(x)-\\dfrac{x^{\\alpha+1}}{\\alpha+1}$。<br>则 $F(x)$ 在 $[0,1]$ 上连续、在 $(0,1)$ 内可导，且 $F(0)=0$，$F(1)=\\dfrac{1}{\\alpha+1}-\\dfrac{1}{\\alpha+1}=0$。<br>分别在 $\\left[0,\\dfrac{1}{2}\\right]$ 与 $\\left[\\dfrac{1}{2},1\\right]$ 上应用拉格朗日中值定理，存在 $\\xi_1\\in\\left(0,\\dfrac{1}{2}\\right)$，$\\xi_2\\in\\left(\\dfrac{1}{2},1\\right)$（显然 $\\xi_1\\neq\\xi_2$），使得：$$F'(\\xi_1)=2F\\!\\left(\\frac{1}{2}\\right),\\qquad F'(\\xi_2)=-2F\\!\\left(\\frac{1}{2}\\right).$$两式相加得 $F'(\\xi_1)+F'(\\xi_2)=0$，即 $f'(\\xi_1)-\\xi_1^\\alpha+f'(\\xi_2)-\\xi_2^\\alpha=0$，整理得 $f'(\\xi_1)+f'(\\xi_2)=\\xi_1^\\alpha+\\xi_2^\\alpha$。证毕。",
      keyPoint: "只要是 $f'(\\xi_1)+f'(\\xi_2)=g(\\xi_1)+g(\\xi_2)$ 且 $f(1)=\\int_0^1 g(x)\\,dx$，直接构 $F(x)=f(x)-\\int_0^x g(t)\\,dt$。"
    },
    {
      id: 92, sec: 1, typeId: 101, page: 43, kind: "proof", diff: 2, tags: ["技巧题"],
      prompt: "已知函数 $f(x)$ 在 $[a,+\\infty)$ 上具有二阶导数，$f(a)=0,\\;f'(x)\\gt 0,\\;f''(x)\\gt 0$。设 $b\\gt a$，曲线 $y=f(x)$ 在点 $(b,f(b))$ 处的切线与 $x$ 轴的交点是 $(x_0,0)$，证明 $a\\lt x_0\\lt b$。",
      answer: "求出 $x_0=b-\\frac{f(b)}{f'(b)}$，结合 $f(b)=f'(\\xi)(b-a)$ 与 $f'$ 严格递增缩放",
      hint: "先写出切线方程令 $y=0$ 解出 $x_0$，再用拉格朗日中值定理替换 $f(b)=f(b)-f(a)$！",
      solution: "<strong>证明：</strong>曲线 $y=f(x)$ 在点 $(b,f(b))$ 处的切线方程为 $y-f(b)=f'(b)(x-b)$。<br>令 $y=0$（因 $f'(b)\\gt 0$），解得交点横坐标：$$x_0=b-\\frac{f(b)}{f'(b)}.$$<strong>(1) 证 $x_0\\lt b$：</strong>因为 $f(a)=0$ 且 $f'(x)\\gt 0$，所以 $f$ 严格递增，故 $f(b)\\gt f(a)=0$。又 $f'(b)\\gt 0$，所以 $\\dfrac{f(b)}{f'(b)}\\gt 0$，从而 $x_0=b-\\dfrac{f(b)}{f'(b)}\\lt b$。<br><strong>(2) 证 $x_0\\gt a$：</strong>在 $[a,b]$ 上对 $f(x)$ 应用拉格朗日中值定理，存在 $\\xi\\in(a,b)$，使 $f(b)=f(b)-f(a)=f'(\\xi)(b-a)$。又因 $f''(x)\\gt 0$，所以 $f'(x)$ 严格递增，故 $0\\lt f'(\\xi)\\lt f'(b)$，从而：$$x_0=b-\\frac{f'(\\xi)}{f'(b)}(b-a)\\gt b-(b-a)=a.$$综上，$a\\lt x_0\\lt b$。证毕。",
      keyPoint: "这就是牛顿切线法在凹增函数上必落在根 $(a)$ 与当前点 $(b)$ 之间的几何本质！"
    },
    {
      id: 93, sec: 1, typeId: 102, page: 43, kind: "proof", diff: 3, tags: ["高频必考", "经典母题"],
      prompt: "已知 $g(x)$ 是 $[-1,1]$ 上的连续奇函数，且在 $(-1,1)$ 内可导，设函数 $f(x)=\\displaystyle\\int_{-1}^{x} g(t)\\,dt$。证明：<br>(1) $f'(0)=0$；<br>(2) 至少存在一点 $\\xi\\in(-1,1)$，使得 $f(\\xi)+\\xi f'(\\xi)=0$；<br>(3) 至少存在一点 $\\eta\\in(0,1)$，使得 $f''(\\eta)=g(1)$。",
      answer: "(1) $f'(0)=g(0)=0$；(2) 对 $xf(x)$ 在 $[-1,1]$ 或 $[0,1]$ 用罗尔；(3) 对 $f'(x)=g(x)$ 在 $[0,1]$ 用拉格朗日",
      hint: "奇函数必有 $g(0)=0$ 且 $\\int_{-1}^{1}g(t)\\,dt=0$！观察 $f(\\xi)+\\xi f'(\\xi)=[xf(x)]'_{x=\\xi}$！",
      solution: "<strong>证明：</strong><br><strong>(1)</strong> 由变上限积分求导公式得 $f'(x)=g(x)$。因为 $g(x)$ 是 $[-1,1]$ 上的奇函数，所以 $g(0)=-g(0)\\Rightarrow g(0)=0$，故 $f'(0)=g(0)=0$。<br><strong>(2)</strong> 构造辅助函数 $F(x)=x f(x)$，显然 $F(x)$ 在 $[-1,1]$ 上连续、在 $(-1,1)$ 内可导。<br>又 $F(-1)=-f(-1)=0$，且因 $g(t)$ 是奇函数，在对称区间上 $f(1)=\\int_{-1}^{1}g(t)\\,dt=0$，故 $F(1)=f(1)=0$。<br>由罗尔定理，在 $(-1,1)$ 内至少存在一点 $\\xi$，使得 $F'(\\xi)=0$，即 $f(\\xi)+\\xi f'(\\xi)=0$。<br><strong>(3)</strong> 因为 $f'(x)=g(x)$ 在 $[0,1]$ 上连续、在 $(0,1)$ 内可导，且 $f'(0)=g(0)=0$，$f'(1)=g(1)$，在 $[0,1]$ 上对 $f'(x)$ 应用拉格朗日中值定理，至少存在一点 $\\eta\\in(0,1)$，使得：$$f''(\\eta)=\\frac{f'(1)-f'(0)}{1-0}=g(1)-0=g(1).$$证毕。",
      keyPoint: "一题串联奇函数积分性质 + 变上限积分求导 + 罗尔定理 + 拉格朗日中值定理！"
    },
    {
      id: 94, sec: 1, typeId: 102, page: 43, kind: "proof", diff: 3, tags: ["高频必考", "技巧题"],
      prompt: "设 $f(x)$ 在 $[0,1]$ 上连续，$\\displaystyle\\int_0^1 f(x)\\,dx=1$。证明：<br>(1) 对任意正整数 $n\\ge 2$，存在 $x_0\\in(0,1)$，使得 $\\displaystyle\\int_0^{x_0} f(x)\\,dx=\\dfrac{1}{n}$；<br>(2) 在 $(0,1)$ 内存在不同的两点 $\\xi,\\eta$，使得 $f(\\eta)+3f(\\xi)=4f(\\eta)f(\\xi)$ 成立。",
      answer: "(1) 对 $F(x)=\\int_0^x f(t)\\,dt$ 用介值定理；(2) 取 $n=4$ 得 $x_0$，在 $[0,x_0]$ 与 $[x_0,1]$ 上用拉格朗日",
      hint: "第 (2) 问把等式改写为 $x_0 f(\\xi)=\\frac{1}{4}$ 与 $(1-x_0)f(\\eta)=\\frac{3}{4}$ 的组合！",
      solution: "<strong>证明：</strong><br><strong>(1)</strong> 设 $F(x)=\\int_0^x f(t)\\,dt$，则 $F(x)$ 在 $[0,1]$ 上连续，且 $F(0)=0$，$F(1)=1$。<br>对任意正整数 $n\\ge 2$，有 $0\\lt \\dfrac{1}{n}\\lt 1$。由闭区间连续函数的介值定理，存在 $x_0\\in(0,1)$，使得 $F(x_0)=\\dfrac{1}{n}$，即 $\\int_0^{x_0} f(x)\\,dx=\\dfrac{1}{n}$。<br><strong>(2)</strong> 在 (1) 中取 $n=4$，则存在 $x_0\\in(0,1)$，使得 $F(x_0)=\\dfrac{1}{4}$。<br>因 $F'(x)=f(x)$，分别在 $[0,x_0]$ 与 $[x_0,1]$ 上对 $F(x)$ 应用拉格朗日中值定理，存在 $\\xi\\in(0,x_0)$，$\\eta\\in(x_0,1)$（故 $\\xi\\neq\\eta$），使得：$$f(\\xi)=\\frac{F(x_0)-F(0)}{x_0-0}=\\frac{1}{4x_0},\\qquad f(\\eta)=\\frac{F(1)-F(x_0)}{1-x_0}=\\frac{3}{4(1-x_0)}.$$从而 $x_0=\\dfrac{1}{4f(\\xi)}$（显然 $f(\\xi)\\neq 0$），$1-x_0=\\dfrac{3}{4f(\\eta)}$（显然 $f(\\eta)\\neq 0$）。两式相加得：$$\\frac{1}{4f(\\xi)}+\\frac{3}{4f(\\eta)}=x_0+(1-x_0)=1.$$两边同乘 $4f(\\xi)f(\\eta)$ 即得 $f(\\eta)+3f(\\xi)=4f(\\eta)f(\\xi)$。证毕。",
      keyPoint: "看到“$a f(\\eta)+b f(\\xi)=(a+b)f(\\eta)f(\\xi)$”，立刻按比例 $\\frac{a}{a+b}$ 分割积分！"
    },

    // ===== P44 [95]–[98] =====
    {
      id: 95, sec: 1, typeId: 102, page: 44, kind: "proof", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "已知 $f(x)$ 在 $[0,1]$ 上连续，$(0,1)$ 内可导，且 $f(0)=0,\\;f(1)=1$。证明：<br>(1) 存在 $\\xi_1\\in(0,1)$，使得 $f'(\\xi_1)=2\\xi_1$；<br>(2) 存在 $\\xi_2\\in\\left(0,\\dfrac{1}{2}\\right),\\;\\xi_3\\in\\left(\\dfrac{1}{2},1\\right)$，使得 $f'(\\xi_2)+f'(\\xi_3)=2(\\xi_2+\\xi_3)$。",
      answer: "均构造 $F(x)=f(x)-x^2$，(1) 用罗尔定理，(2) 分两段用拉格朗日中值定理相加",
      hint: "$2x$ 的原函数是 $x^2$，刚好 $F(0)=0,\\;F(1)=0$！",
      solution: "<strong>证明：</strong>构造辅助函数 $F(x)=f(x)-x^2$，其在 $[0,1]$ 上连续、$(0,1)$ 内可导，且 $F(0)=0$，$F(1)=1-1=0$。<br><strong>(1)</strong> 在 $[0,1]$ 上对 $F(x)$ 应用罗尔定理，存在 $\\xi_1\\in(0,1)$，使得 $F'(\\xi_1)=0$，即 $f'(\\xi_1)-2\\xi_1=0$，故 $f'(\\xi_1)=2\\xi_1$。<br><strong>(2)</strong> 分别在 $\\left[0,\\dfrac{1}{2}\\right]$ 与 $\\left[\\dfrac{1}{2},1\\right]$ 上对 $F(x)$ 应用拉格朗日中值定理，存在 $\\xi_2\\in\\left(0,\\dfrac{1}{2}\\right)$，$\\xi_3\\in\\left(\\dfrac{1}{2},1\\right)$，使得：$$F'(\\xi_2)=2\\left[F\\!\\left(\\frac{1}{2}\\right)-F(0)\\right]=2F\\!\\left(\\frac{1}{2}\\right),\\qquad F'(\\xi_3)=2\\left[F(1)-F\\!\\left(\\frac{1}{2}\\right)\\right]=-2F\\!\\left(\\frac{1}{2}\\right).$$两式相加得 $F'(\\xi_2)+F'(\\xi_3)=0$，即 $f'(\\xi_2)+f'(\\xi_3)=2(\\xi_2+\\xi_3)$。证毕。",
      keyPoint: "同一个辅助函数 $F(x)=f(x)-x^2$，一题同时练透罗尔和拉格朗日拆分法。"
    },
    {
      id: 96, sec: 1, typeId: 102, page: 44, kind: "proof", diff: 3, tags: ["高频必考", "技巧题"],
      prompt: "已知函数 $f(x)$ 在 $[0,1]$ 上具有二阶导数，且 $f(0)=0,\\;f(1)=1,\\;\\displaystyle\\int_0^1 f(x)\\,dx=1$。证明：<br>(1) 存在 $\\xi\\in(0,1)$，使得 $f'(\\xi)=0$；<br>(2) 存在 $\\eta\\in(0,1)$，使得 $f''(\\eta)\\lt -2$。",
      answer: "(1) 积分中值定理得 $f(c)=1=f(1)$，再用罗尔；(2) 反证法或构 $g(x)=f(x)+x^2-2x$ 结合积分",
      hint: "第 (2) 问试试构造 $g(x)=f(x)+x^2-2x$，算一下 $g(0),g(1)$ 和 $\\int_0^1 g(x)\\,dx$！",
      solution: "<strong>证明：</strong><br><strong>(1)</strong> 由积分中值定理，存在 $c\\in(0,1)$，使得 $f(c)=\\int_0^1 f(x)\\,dx=1=f(1)$。<br>在 $[c,1]$ 上对 $f(x)$ 应用罗尔定理，存在 $\\xi\\in(c,1)\\subset(0,1)$，使得 $f'(\\xi)=0$。<br><strong>(2)</strong> 构造辅助函数 $g(x)=f(x)+x^2-2x$，则 $g''(x)=f''(x)+2$。<br>易知 $g(0)=0$，$g(1)=1+1-2=0$，而 $$\\int_0^1 g(x)\\,dx = \\int_0^1 f(x)\\,dx + \\left[\\frac{x^3}{3}-x^2\\right]_0^1 = 1-\\frac{2}{3}=\\frac{1}{3}\\gt 0.$$因为 $g(x)$ 连续且积分为正，所以存在 $x_0\\in(0,1)$，使得 $g(x_0)\\gt 0$。<br>结合 $g(0)=g(1)=0$，在 $[0,x_0]$ 与 $[x_0,1]$ 上分别用拉格朗日中值定理，得 $\\xi_1\\in(0,x_0)$，$\\xi_2\\in(x_0,1)$ 使 $g'(\\xi_1)=\\frac{g(x_0)}{x_0}\\gt 0$，$g'(\\xi_2)=\\frac{-g(x_0)}{1-x_0}\\lt 0$。<br>再在 $[\\xi_1,\\xi_2]$ 上对 $g'(x)$ 应用拉格朗日中值定理，存在 $\\eta\\in(\\xi_1,\\xi_2)\\subset(0,1)$，使得 $g''(\\eta)=\\frac{g'(\\xi_2)-g'(\\xi_1)}{\\xi_2-\\xi_1}\\lt 0$，即 $f''(\\eta)\\lt -2$。证毕。",
      keyPoint: "凑 $g(x)=f(x)+x^2-2x$ 把 $f''(\\eta)\\lt -2$ 转化为 $g''(\\eta)\\lt 0$ 且 $g(0)=g(1)=0$，套路直接复用第 [89] 题！"
    },
    {
      id: 97, sec: 1, typeId: 102, page: 44, kind: "proof", diff: 3, tags: ["技巧题"],
      prompt: "设函数 $f(x)$ 在区间 $[0,2]$ 上具有连续导数，$f(0)=f(2)=0,\\;M=\\max\\limits_{x\\in[0,2]}\\{|f(x)|\\}$。证明：<br>(1) 存在 $\\xi\\in(0,2)$，使得 $|f'(\\xi)|\\ge M$；<br>(2) 若对任意的 $x\\in(0,2)$，$|f'(x)|\\le M$，则 $M=0$。",
      answer: "(1) 取 $|f(c)|=M$，在 $[0,c]$ 与 $[c,2]$ 中长度 $\\le 1$ 的区间上用拉格朗日；(2) 分 $c\\neq 1$ 与 $c=1$ 推出矛盾",
      hint: "点 $c\\in(0,2)$ 到 $0$ 和到 $2$ 的距离之和为 $2$，其中至少有一个 $\\le 1$！",
      solution: "<strong>证明：</strong><br><strong>(1)</strong> 若 $M=0$，则 $f(x)\\equiv 0$，结论显然成立。<br>若 $M\\gt 0$，因 $f$ 在 $[0,2]$ 连续且 $f(0)=f(2)=0$，必存在 $c\\in(0,2)$ 使得 $|f(c)|=M$。<br>因为 $c+(2-c)=2$，所以 $c$ 与 $2-c$ 中至少有一个 $\\le 1$。<br>• 若 $c\\le 1$，在 $[0,c]$ 上用拉格朗日中值定理，存在 $\\xi\\in(0,c)\\subset(0,2)$ 使 $|f'(\\xi)|=\\frac{|f(c)-f(0)|}{c}=\\frac{M}{c}\\ge M$；<br>• 若 $2-c\\le 1$，在 $[c,2]$ 上用拉格朗日中值定理，存在 $\\xi\\in(c,2)\\subset(0,2)$ 使 $|f'(\\xi)|=\\frac{|f(2)-f(c)|}{2-c}=\\frac{M}{2-c}\\ge M$。<br><strong>(2)</strong> 用反证法，假设 $M\\gt 0$，仍取 $c\\in(0,2)$ 使 $|f(c)|=M$（不妨设 $f(c)=M$，若为 $-M$ 可考虑 $-f$）。<br>• 若 $c\\neq 1$，则 $c$ 与 $2-c$ 中必有一个严格小于 $1$，由 (1) 的证明知存在 $\\xi\\in(0,2)$ 使 $|f'(\\xi)|\\gt M$，与条件矛盾！<br>• 若 $c=1$，即 $f(1)=M$。在 $[0,1]$ 上，因为 $f'(x)\\le M$，故 $g(x)=Mx-f(x)$ 满足 $g'(x)\\ge 0$（单调递增），又 $g(0)=g(1)=0$，故 $g(x)\\equiv 0$，即 $f(x)=Mx$（$x\\in[0,1]$），从而 $f'_-(1)=M$；同理在 $[1,2]$ 上可得 $f(x)=M(2-x)$，从而 $f'_+(1)=-M$。因 $M\\gt 0$，$f'_-(1)\\neq f'_+(1)$，与 $f$ 在 $x=1$ 可导矛盾！<br>故必有 $M=0$。证毕。",
      keyPoint: "切开区间后利用“$c$ 与 $2-c$ 必有一边 $\\le 1$”是极经典的估计技巧！"
    },
    {
      id: 98, sec: 1, typeId: 102, page: 44, kind: "proof", diff: 2, tags: ["高频必考"],
      prompt: "设函数 $f(x)=\\displaystyle\\int_1^x e^{t^2}\\,dt$。证明：<br>(1) 存在 $\\xi\\in(1,2)$，使得 $f(\\xi)=(2-\\xi)e^{\\xi^2}$；<br>(2) 存在 $\\eta\\in(1,2)$，使得 $f(2)=\\ln 2\\cdot \\eta e^{\\eta^2}$。",
      answer: "(1) 对 $(x-2)f(x)$ 用罗尔定理；(2) 对 $f(x)$ 与 $g(x)=\\ln x$ 在 $[1,2]$ 上用柯西中值定理",
      hint: "第 (1) 问移项得 $f(\\xi)+(\\xi-2)f'(\\xi)=0$；第 (2) 问看到 $\\ln 2$，想到 $g(x)=\\ln x$！",
      solution: "<strong>证明：</strong>显然 $f(x)$ 在 $[1,2]$ 上连续、在 $(1,2)$ 内可导，且 $f(1)=0$，$f'(x)=e^{x^2}$。<br><strong>(1)</strong> 构造 $F(x)=(x-2)f(x)$。则 $F(1)=-f(1)=0$，$F(2)=0$。<br>由罗尔定理，存在 $\\xi\\in(1,2)$ 使 $F'(\\xi)=0$，即 $f(\\xi)+(\\xi-2)e^{\\xi^2}=0$，故 $f(\\xi)=(2-\\xi)e^{\\xi^2}$。<br><strong>(2)</strong> 令 $g(x)=\\ln x$，则 $g(x)$ 在 $[1,2]$ 连续、$(1,2)$ 可导，且 $g'(x)=\\frac{1}{x}\\neq 0$。<br>在 $[1,2]$ 上对 $f(x),g(x)$ 应用柯西中值定理，存在 $\\eta\\in(1,2)$，使得：$$\\frac{f(2)-f(1)}{g(2)-g(1)}=\\frac{f'(\\eta)}{g'(\\eta)} \\implies \\frac{f(2)}{\\ln 2}=\\frac{e^{\\eta^2}}{1/\\eta}=\\eta e^{\\eta^2}.$$故 $f(2)=\\ln 2\\cdot \\eta e^{\\eta^2}$。证毕。",
      keyPoint: "看到 $f(2)=\\ln 2\\cdot \\eta f'(\\eta)$ 立刻认出柯西中值定理的另一只函数是 $\\ln x$！"
    },

    // ===== P45 [99]–[100] =====
    {
      id: 99, sec: 1, typeId: 103, page: 45, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "设 $\\lim\\limits_{x\\to 0}\\dfrac{\\ln(1+x)-(ax+bx^2)}{x^2}=2$，则（　）。",
      options: [
        { key: "A", text: "$a=1,\\;b=-\\dfrac{5}{2}$" },
        { key: "B", text: "$a=0,\\;b=-2$" },
        { key: "C", text: "$a=0,\\;b=-\\dfrac{5}{2}$" },
        { key: "D", text: "$a=1,\\;b=-2$" }
      ],
      answer: "A",
      hint: "把 $\\ln(1+x)$ 展开到 $x^2$ 项：$x-\\frac{1}{2}x^2+o(x^2)$，令一次项为 $0$、二次项为 $2$！",
      solution: "将 $\\ln(1+x)$ 展开到 $x^2$ 项：$\\ln(1+x)=x-\\dfrac{1}{2}x^2+o(x^2)$。<br>代入原式得：$$\\lim_{x\\to 0}\\frac{(1-a)x+\\left(-\\frac{1}{2}-b\\right)x^2+o(x^2)}{x^2}=2.$$故须满足 $\\begin{cases}1-a=0,\\\\-\\frac{1}{2}-b=2,\\end{cases}$ 解得 $a=1,\\;b=-\\dfrac{5}{2}$。选 **A**。",
      keyPoint: "泰勒展开求参数：让分子中所有低于分母阶数的项系数归零，同阶项系数等于极限值。"
    },
    {
      id: 100, sec: 1, typeId: 103, page: 45, kind: "solve", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "求极限 $\\lim\\limits_{x\\to 0}\\dfrac{\\cos x - e^{-\\frac{x^2}{2}}}{x^4}$。",
      answer: "$-\\dfrac{1}{12}$",
      hint: "分母是 $x^4$，将 $\\cos x$ 和 $e^{-x^2/2}$ 都展开到 $x^4$ 项！",
      solution: "按麦克劳林公式展开到 $x^4$ 项：<br>• $\\cos x = 1-\\dfrac{x^2}{2}+\\dfrac{x^4}{24}+o(x^4)$；<br>• $e^{-\\frac{x^2}{2}} = 1+\\left(-\\dfrac{x^2}{2}\\right)+\\dfrac{1}{2!}\\left(-\\dfrac{x^2}{2}\\right)^2+o(x^4) = 1-\\dfrac{x^2}{2}+\\dfrac{x^4}{8}+o(x^4)$。<br>两式相减：$$\\lim_{x\\to 0}\\frac{\\left(\\frac{1}{24}-\\frac{1}{8}\\right)x^4+o(x^4)}{x^4} = \\frac{1}{24}-\\frac{3}{24} = -\\frac{1}{12}.$$",
      keyPoint: "遇到差式极限用泰勒比连用 4 次洛必达快得多且不易算错符号！"
    },

    // ===== P46 [101]–[106] =====
    {
      id: 101, sec: 1, typeId: 103, page: 46, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "求极限 $\\lim\\limits_{x\\to 0}\\dfrac{x\\ln(1+x)}{e^x-x-1}$。",
      answer: "$2$",
      hint: "分子 $\\sim x^2$，分母 $e^x-x-1\\sim \\frac{1}{2}x^2$！",
      solution: "利用麦克劳林展开（到 $x^2$ 项）：<br>• 分子：$x\\ln(1+x)=x[x+o(x)]=x^2+o(x^2)$；<br>• 分母：$e^x-x-1=\\left(1+x+\\dfrac{x^2}{2}+o(x^2)\\right)-x-1=\\dfrac{x^2}{2}+o(x^2)$。<br>因此：$$\\lim_{x\\to 0}\\frac{x^2+o(x^2)}{\\frac{1}{2}x^2+o(x^2)}=2.$$",
      keyPoint: "记住常用二阶等价：$e^x-1-x\\sim \\frac{1}{2}x^2$，$x-\\ln(1+x)\\sim \\frac{1}{2}x^2$。"
    },
    {
      id: 102, sec: 1, typeId: 104, page: 46, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "$y=2^x$ 的麦克劳林公式中 $x^n$ 项的系数是 ______。",
      answer: "$\\dfrac{(\\ln 2)^n}{n!}$",
      hint: "把 $2^x$ 写成 $e^{x\\ln 2}$，直接套 $e^u$ 的展开式！",
      solution: "$$2^x = e^{x\\ln 2} = \\sum_{k=0}^{n}\\frac{(\\ln 2)^k}{k!}x^k + o(x^n).$$故 $x^n$ 项的系数为 $\\dfrac{(\\ln 2)^n}{n!}$。（也可由 $y^{(n)}(0)=(\\ln 2)^n$ 除 $n!$ 得到。）",
      keyPoint: "求 $a^x$ 的麦克劳林公式时，恒等变形 $a^x=e^{x\\ln a}$ 是最快通道。"
    },
    {
      id: 103, sec: 1, typeId: 104, page: 46, kind: "mcq", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "设 $f(x)=\\dfrac{\\sin x}{1+x^2}$ 在 $x=0$ 处的 $3$ 次泰勒多项式为 $ax+bx^2+cx^3$，则（　）。",
      options: [
        { key: "A", text: "$a=1,\\;b=0,\\;c=-\\dfrac{7}{6}$" },
        { key: "B", text: "$a=1,\\;b=0,\\;c=\\dfrac{7}{6}$" },
        { key: "C", text: "$a=-1,\\;b=-1,\\;c=-\\dfrac{7}{6}$" },
        { key: "D", text: "$a=-1,\\;b=-1,\\;c=\\dfrac{7}{6}$" }
      ],
      answer: "A",
      hint: "写成 $\\sin x\\cdot\\frac{1}{1+x^2}=(x-\\frac{x^3}{6}+o(x^3))(1-x^2+o(x^2))$，展开只留到 $x^3$！",
      solution: "将两个因子分别展开并相乘：$$f(x)=\\left(x-\\frac{x^3}{6}+o(x^3)\\right)\\left(1-x^2+o(x^2)\\right)=x-x^3-\\frac{x^3}{6}+o(x^3)=x-\\frac{7}{6}x^3+o(x^3).$$对比系数得 $a=1,\\;b=0,\\;c=-\\dfrac{7}{6}$。选 **A**。",
      keyPoint: "奇函数的麦克劳林展开中偶次幂系数全为 $0$，先排掉 C、D！"
    },
    {
      id: 104, sec: 1, typeId: 104, page: 46, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "设函数 $f(x)=\\sec x$ 在 $x=0$ 处的 $2$ 次泰勒多项式为 $1+ax+bx^2$，则（　）。",
      options: [
        { key: "A", text: "$a=1,\\;b=-\\dfrac{1}{2}$" },
        { key: "B", text: "$a=1,\\;b=\\dfrac{1}{2}$" },
        { key: "C", text: "$a=0,\\;b=-\\dfrac{1}{2}$" },
        { key: "D", text: "$a=0,\\;b=\\dfrac{1}{2}$" }
      ],
      answer: "D",
      hint: "$\\sec x=\\frac{1}{\\cos x}=\\frac{1}{1-\\frac{x^2}{2}+o(x^2)}$，利用 $\\frac{1}{1-u}=1+u+o(u)$！",
      solution: "因为 $\\sec x$ 是偶函数，所以 $a=0$。再计算：$$\\sec x = \\frac{1}{\\cos x} = \\frac{1}{1-\\frac{x^2}{2}+o(x^2)} = 1 + \\frac{x^2}{2} + o(x^2).$$（也可求导：$f'(0)=0$，$f''(0)=\\sec 0(\\sec^2 0+\\tan^2 0)=1\\Rightarrow b=\\frac{1}{2}$。）选 **D**。",
      keyPoint: "记住常见展开 $\\sec x=1+\\frac{1}{2}x^2+\\frac{5}{24}x^4+o(x^4)$。"
    },
    {
      id: 105, sec: 1, typeId: 104, page: 46, kind: "mcq", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "已知函数 $f(x)=x^2\\ln(1-x)$，当 $n\\ge 3$ 时，$f^{(n)}(0)=$（　）。",
      options: [
        { key: "A", text: "$-\\dfrac{n!}{n-2}$" },
        { key: "B", text: "$\\dfrac{n!}{n-2}$" },
        { key: "C", text: "$-\\dfrac{(n-2)!}{n}$" },
        { key: "D", text: "$\\dfrac{(n-2)!}{n}$" }
      ],
      answer: "A",
      hint: "把 $\\ln(1-x)=-\\sum_{k=1}^\\infty\\frac{x^k}{k}$ 乘上 $x^2$，读出 $x^n$ 的系数再乘 $n!$！",
      solution: "因为 $\\ln(1-x)=-x-\\dfrac{x^2}{2}-\\cdots-\\dfrac{x^{n-2}}{n-2}-\\cdots$，乘以 $x^2$ 后，$x^n$ 项为 $-\\dfrac{1}{n-2}x^n$（$n\\ge 3$）。<br>由麦克劳林公式系数关系 $a_n=\\dfrac{f^{(n)}(0)}{n!}$ 得：$$f^{(n)}(0) = n!\\cdot\\left(-\\frac{1}{n-2}\\right) = -\\frac{n!}{n-2}.$$选 **A**。（代入 $n=3$ 检验：$f'''(0)=3!(-1)=-6$，只有 A 符合！）",
      keyPoint: "选择题遇 $f^{(n)}(0)$，既可以用展开式秒求，也可以取 $n=3$ 验算双重保险。"
    },
    {
      id: 106, sec: 1, typeId: 105, page: 46, kind: "mcq", diff: 2, tags: ["技巧题"],
      prompt: "设函数 $f(x)$ 在 $[0,1]$ 上二阶可导，且 $\\displaystyle\\int_0^1 f(x)\\,dx=0$，则（　）。",
      options: [
        { key: "A", text: "当 $f'(x)\\lt 0$ 时，$f\\!\\left(\\dfrac{1}{2}\\right)\\lt 0$" },
        { key: "B", text: "当 $f''(x)\\lt 0$ 时，$f\\!\\left(\\dfrac{1}{2}\\right)\\lt 0$" },
        { key: "C", text: "当 $f'(x)\\gt 0$ 时，$f\\!\\left(\\dfrac{1}{2}\\right)\\lt 0$" },
        { key: "D", text: "当 $f''(x)\\gt 0$ 时，$f\\!\\left(\\dfrac{1}{2}\\right)\\lt 0$" }
      ],
      answer: "D",
      hint: "把 $f(x)$ 在区间中点 $x_0=\\frac{1}{2}$ 处做二阶泰勒展开，再在 $[0,1]$ 上积分！",
      solution: "将 $f(x)$ 在 $x_0=\\dfrac{1}{2}$ 处展开到二阶：$$f(x)=f\\!\\left(\\frac{1}{2}\\right)+f'\\!\\left(\\frac{1}{2}\\right)\\left(x-\\frac{1}{2}\\right)+\\frac{f''(\\xi)}{2}\\left(x-\\frac{1}{2}\\right)^2.$$两边在 $[0,1]$ 上积分，注意到 $\\int_0^1\\left(x-\\frac{1}{2}\\right)dx=0$，得：$$0=\\int_0^1 f(x)\\,dx = f\\!\\left(\\frac{1}{2}\\right) + \\int_0^1 \\frac{f''(\\xi)}{2}\\left(x-\\frac{1}{2}\\right)^2 dx.$$当 $f''(x)\\gt 0$ 时，右侧积分严格大于 $0$，故必有 $f\\!\\left(\\dfrac{1}{2}\\right)\\lt 0$。选 **D**。",
      keyPoint: "几何理解：$f''\\gt 0$ 时曲线在 $x=\\frac{1}{2}$ 处切线下方积分为正，切线过中点积分为 $f(\\frac{1}{2})$，总积分为 $0$ 则必有 $f(\\frac{1}{2})\\lt 0$！"
    },

    // ===== P48 [107]–[113] =====
    {
      id: 107, sec: 1, typeId: 106, page: 48, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "设 $f(x),\\;g(x)$ 是恒大于零的可导函数，且 $f'(x)g(x)-f(x)g'(x)\\lt 0$，则当 $a\\lt x\\lt b$ 时，有（　）。",
      options: [
        { key: "A", text: "$f(x)g(b)\\gt f(b)g(x)$" },
        { key: "B", text: "$f(x)g(a)\\gt f(a)g(x)$" },
        { key: "C", text: "$f(x)g(x)\\gt f(b)g(b)$" },
        { key: "D", text: "$f(x)g(x)\\gt f(a)g(a)$" }
      ],
      answer: "A",
      hint: "构造商函数 $F(x)=\\frac{f(x)}{g(x)}$，它的导数分子正好是 $f'g-fg'$！",
      solution: "构造 $F(x)=\\dfrac{f(x)}{g(x)}$，则 $F'(x)=\\dfrac{f'(x)g(x)-f(x)g'(x)}{g^2(x)}\\lt 0$，故 $F(x)$ 单调递减。<br>当 $a\\lt x\\lt b$ 时，有 $F(x)\\gt F(b)$，即 $\\dfrac{f(x)}{g(x)}\\gt\\dfrac{f(b)}{g(b)}$。因 $g(x),g(b)\\gt 0$，交叉相乘得 $f(x)g(b)\\gt f(b)g(x)$。选 **A**。",
      keyPoint: "看到 $f'g-fg'$，条件反射构造商函数 $\\frac{f}{g}$！"
    },
    {
      id: 108, sec: 1, typeId: 106, page: 48, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "设在 $[0,1]$ 上，$f''(x)\\gt 0$，则 $f'(0),\\;f'(1),\\;f(1)-f(0)$ 或 $f(0)-f(1)$ 的大小顺序是（　）。",
      options: [
        { key: "A", text: "$f'(1)\\gt f'(0)\\gt f(1)-f(0)$" },
        { key: "B", text: "$f'(1)\\gt f(1)-f(0)\\gt f'(0)$" },
        { key: "C", text: "$f(1)-f(0)\\gt f'(1)\\gt f'(0)$" },
        { key: "D", text: "$f'(1)\\gt f(0)-f(1)\\gt f'(0)$" }
      ],
      answer: "B",
      hint: "用拉格朗日中值定理把 $f(1)-f(0)$ 写成 $f'(\\xi)\\;(\\xi\\in(0,1))$！",
      solution: "由拉格朗日中值定理，存在 $\\xi\\in(0,1)$ 使 $f(1)-f(0)=f'(\\xi)$。<br>因 $f''(x)\\gt 0$，所以 $f'(x)$ 在 $[0,1]$ 上严格单调递增，由 $0\\lt \\xi\\lt 1$ 得：$$f'(0)\\lt f'(\\xi)\\lt f'(1) \\implies f'(1)\\gt f(1)-f(0)\\gt f'(0).$$选 **B**。",
      keyPoint: "也可画凹曲线 $y=x^2$ 在 $[0,1]$ 上的秒杀验证：$f'(0)=0,\\;f(1)-f(0)=1,\\;f'(1)=2$！"
    },
    {
      id: 109, sec: 1, typeId: 106, page: 48, kind: "mcq", diff: 2, tags: ["易错陷阱", "高频必考"],
      prompt: "已知函数 $f(x)$ 在区间 $(1-\\delta,1+\\delta)$ 内具有二阶导数，$f'(x)$ 严格单调减少，且 $f(1)=f'(1)=1$，则（　）。",
      options: [
        { key: "A", text: "在 $(1-\\delta,1)$ 和 $(1,1+\\delta)$ 内均有 $f(x)\\lt x$" },
        { key: "B", text: "在 $(1-\\delta,1)$ 和 $(1,1+\\delta)$ 内均有 $f(x)\\gt x$" },
        { key: "C", text: "在 $(1-\\delta,1)$ 内，$f(x)\\lt x$，在 $(1,1+\\delta)$ 内，$f(x)\\gt x$" },
        { key: "D", text: "在 $(1-\\delta,1)$ 内，$f(x)\\gt x$，在 $(1,1+\\delta)$ 内，$f(x)\\lt x$" }
      ],
      answer: "A",
      hint: "$y=x$ 是曲线在 $x=1$ 处的切线，而 $f'$ 递减意味着曲线是凸的（在切线下方）！",
      solution: "令 $g(x)=f(x)-x$，则 $g(1)=f(1)-1=0$，$g'(x)=f'(x)-1=f'(x)-f'(1)$。<br>因 $f'(x)$ 严格单调减少：<br>• 当 $x\\in(1-\\delta,1)$ 时，$g'(x)\\gt 0$，$g$ 递增，故 $g(x)\\lt g(1)=0$；<br>• 当 $x\\in(1,1+\\delta)$ 时，$g'(x)\\lt 0$，$g$ 递减，故 $g(x)\\lt g(1)=0$。<br>因此在两侧均有 $f(x)\\lt x$。选 **A**。",
      keyPoint: "几何秒杀：$f'$ 递减 $\\Leftrightarrow$ 曲线恒在任意一点切线的下方。"
    },
    {
      id: 110, sec: 1, typeId: 106, page: 48, kind: "fill", diff: 1, tags: ["经典母题"],
      prompt: "当 $\\dfrac{\\pi}{6}\\lt x\\le\\dfrac{\\pi}{2}$ 时，$f(x)=\\dfrac{\\sin x}{x}$ 是 ______ 函数（填“单调递增”或“单调递减”）。",
      answer: "单调递减",
      hint: "求导 $f'(x)=\\frac{x\\cos x-\\sin x}{x^2}=\\frac{\\cos x(x-\\tan x)}{x^2}$，比较 $x$ 与 $\\tan x$！",
      solution: "求导：$f'(x)=\\dfrac{x\\cos x-\\sin x}{x^2}$。令 $g(x)=x\\cos x-\\sin x$，则 $g'(x)=\\cos x-x\\sin x-\\cos x=-x\\sin x\\lt 0$（$x\\in(0,\\frac{\\pi}{2}]$）。<br>故 $g(x)\\lt g(0)=0$，从而 $f'(x)\\lt 0$，即 $f(x)=\\dfrac{\\sin x}{x}$ 在 $\\left(\\dfrac{\\pi}{6},\\dfrac{\\pi}{2}\\right]$ 上<strong>单调递减</strong>。",
      keyPoint: "牢记常用结论：在 $(0,\\frac{\\pi}{2})$ 内 $\\sin x\\lt x\\lt \\tan x$，且 $\\frac{\\sin x}{x}$ 严格递减！"
    },
    {
      id: 111, sec: 1, typeId: 106, page: 48, kind: "mcq", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "设函数 $f(x)$ 在 $[-2,2]$ 上可导，且 $f'(x)\\gt f(x)\\gt 0$，则（　）。",
      options: [
        { key: "A", text: "$\\dfrac{f(-2)}{f(-1)}\\gt 1$" },
        { key: "B", text: "$\\dfrac{f(0)}{f(-1)}\\gt e$" },
        { key: "C", text: "$\\dfrac{f(1)}{f(-1)}\\lt e^2$" },
        { key: "D", text: "$\\dfrac{f(2)}{f(-1)}\\lt e^3$" }
      ],
      answer: "B",
      hint: "构造 $F(x)=e^{-x}f(x)$，因为 $F'(x)=e^{-x}[f'(x)-f(x)]\\gt 0$！",
      solution: "构造辅助函数 $F(x)=e^{-x}f(x)$，则 $F'(x)=e^{-x}[f'(x)-f(x)]\\gt 0$，故 $F(x)$ 在 $[-2,2]$ 上严格递增。<br>逐项核对（因 $f\\gt 0$）：<br>• A：$F(-2)\\lt F(-1)\\implies e^2 f(-2)\\lt e f(-1)\\implies \\frac{f(-2)}{f(-1)}\\lt \\frac{1}{e}\\lt 1$，错；<br>• B：$F(0)\\gt F(-1)\\implies f(0)\\gt e f(-1)\\implies \\frac{f(0)}{f(-1)}\\gt e$，<strong>正确</strong>；<br>• C：$F(1)\\gt F(-1)\\implies \\frac{f(1)}{f(-1)}\\gt e^2$，错；<br>• D：$F(2)\\gt F(-1)\\implies \\frac{f(2)}{f(-1)}\\gt e^3$，错。<br>选 **B**。",
      keyPoint: "只要见 $f'(x)\\gt k f(x)$，闭眼构 $e^{-kx}f(x)$（也可用测试函数 $f(x)=e^{2x}$ 秒选！）。"
    },
    {
      id: 112, sec: 1, typeId: 106, page: 48, kind: "mcq", diff: 1, tags: ["易错陷阱", "高频必考"],
      prompt: "设函数 $f(x)$ 可导，且 $f(x)f'(x)\\gt 0$，则（　）。",
      options: [
        { key: "A", text: "$f(1)\\gt f(-1)$" },
        { key: "B", text: "$f(1)\\lt f(-1)$" },
        { key: "C", text: "$|f(1)|\\gt |f(-1)|$" },
        { key: "D", text: "$|f(1)|\\lt |f(-1)|$" }
      ],
      answer: "C",
      hint: "$f(x)f'(x)=\\frac{1}{2}([f(x)]^2)'\\gt 0$！注意 $f$ 本身可以是负函数！",
      solution: "令 $g(x)=[f(x)]^2$，则 $g'(x)=2f(x)f'(x)\\gt 0$，故 $[f(x)]^2$ 严格单调递增。<br>于是 $[f(1)]^2\\gt [f(-1)]^2$，两边开方得 $|f(1)|\\gt |f(-1)|$。选 **C**。<br>（反例排除 A：$f(x)=-e^x$ 满足 $ff'=e^{2x}\\gt 0$，却有 $f(1)\\lt f(-1)$！）",
      keyPoint: "别忘了 $f(x)\\lt 0$ 且 $f'(x)\\lt 0$ 时乘积同样为正，只能比较绝对值！"
    },
    {
      id: 113, sec: 1, typeId: 107, page: 48, kind: "proof", diff: 1, tags: ["高频必考"],
      prompt: "证明：当 $x\\gt 0$ 时，$\\dfrac{x}{\\sqrt{1+x}}\\gt \\ln(1+x)$。",
      answer: "构造 $f(x)=\\frac{x}{\\sqrt{1+x}}-\\ln(1+x)$，证 $f(0)=0$ 且 $x\\gt 0$ 时 $f'(x)\\gt 0$",
      hint: "求导后通分到 $(1+x)^{3/2}$，观察分子是否为正！",
      solution: "<strong>证明：</strong>令 $f(x)=\\dfrac{x}{\\sqrt{1+x}}-\\ln(1+x)\\;(x\\ge 0)$，则 $f(0)=0$。<br>求导：$$f'(x)=\\frac{\\sqrt{1+x}-\\frac{x}{2\\sqrt{1+x}}}{1+x}-\\frac{1}{1+x}=\\frac{2(1+x)-x-2\\sqrt{1+x}}{2(1+x)^{3/2}}=\\frac{x+2-2\\sqrt{1+x}}{2(1+x)^{3/2}}.$$配方分子：$x+2-2\\sqrt{1+x}=(1+x)-2\\sqrt{1+x}+1=\\left(\\sqrt{1+x}-1\\right)^2\\gt 0\\;(x\\gt 0)$。<br>故当 $x\\gt 0$ 时 $f'(x)\\gt 0$，$f(x)$ 在 $[0,+\\infty)$ 上严格递增，从而 $f(x)\\gt f(0)=0$，即 $\\dfrac{x}{\\sqrt{1+x}}\\gt \\ln(1+x)$。证毕。",
      keyPoint: "分子配方 $(\\sqrt{1+x}-1)^2\\gt 0$ 堪称教科书级巧算！"
    },

    // ===== P49 [114]–[118] =====
    {
      id: 114, sec: 1, typeId: 107, page: 49, kind: "proof", diff: 2, tags: ["高频必考"],
      prompt: "证明：当 $0\\lt x\\lt \\dfrac{\\pi}{2}$ 时，$\\sin 2x+4\\tan x\\gt 6x$。",
      answer: "令 $f(x)=\\sin 2x+4\\tan x-6x$，求导并用 $\\cos x$ 变形配平方证 $f'(x)\\gt 0$",
      hint: "求导得 $f'(x)=2\\cos 2x + 4\\sec^2 x - 6$，全部化成 $\\cos^2 x$！",
      solution: "<strong>证明：</strong>令 $f(x)=\\sin 2x+4\\tan x-6x\\;\\left(x\\in\\left[0,\\dfrac{\\pi}{2}\\right)\\right)$，显然 $f(0)=0$。<br>求导并统一化为 $\\cos^2 x$（用 $\\cos 2x=2\\cos^2 x-1$）：$$f'(x)=2(2\\cos^2 x-1)+\\frac{4}{\\cos^2 x}-6=4\\cos^2 x+\\frac{4}{\\cos^2 x}-8=4\\left(\\cos x-\\frac{1}{\\cos x}\\right)^2.$$当 $0\\lt x\\lt \\dfrac{\\pi}{2}$ 时，$0\\lt \\cos x\\lt 1$，故 $\\cos x\\neq \\dfrac{1}{\\cos x}$，从而 $f'(x)\\gt 0$。<br>因此 $f(x)$ 在 $\\left[0,\\dfrac{\\pi}{2}\\right)$ 上严格递增，故 $f(x)\\gt f(0)=0$，即 $\\sin 2x+4\\tan x\\gt 6x$。证毕。",
      keyPoint: "看到 $a+\\frac{a}{t^2}-2a$ 立刻化成完全平方 $a(t-\\frac{1}{t})^2\\gt 0$！"
    },
    {
      id: 115, sec: 1, typeId: 107, page: 49, kind: "proof", diff: 1, tags: ["高频必考"],
      prompt: "证明：当 $x\\gt 0$ 时，$x+\\dfrac{x^2}{2}\\gt (1+x)\\ln(1+x)$。",
      answer: "令 $f(x)=x+\\frac{x^2}{2}-(1+x)\\ln(1+x)$，求一阶导后用 $x\\gt\\ln(1+x)$（或再求二阶导）",
      hint: "求两次导更轻松：$f''(x)=1-\\frac{1}{1+x}=\\frac{x}{1+x}\\gt 0$！",
      solution: "<strong>证明：</strong>令 $f(x)=x+\\dfrac{x^2}{2}-(1+x)\\ln(1+x)\\;(x\\ge 0)$。<br>求导：<br>• $f'(x)=1+x-[\\ln(1+x)+1]=x-\\ln(1+x)$；<br>• $f''(x)=1-\\dfrac{1}{1+x}=\\dfrac{x}{1+x}$。<br>当 $x\\gt 0$ 时 $f''(x)\\gt 0$，故 $f'(x)$ 在 $[0,+\\infty)$ 严格递增，从而 $f'(x)\\gt f'(0)=0$。<br>进而 $f(x)$ 在 $[0,+\\infty)$ 严格递增，故当 $x\\gt 0$ 时 $f(x)\\gt f(0)=0$，即 $x+\\dfrac{x^2}{2}\\gt (1+x)\\ln(1+x)$。证毕。",
      keyPoint: "一阶导符号看不清时，果断再求一次导！"
    },
    {
      id: 116, sec: 1, typeId: 107, page: 49, kind: "proof", diff: 1, tags: ["高频必考", "经典母题"],
      prompt: "证明：当 $x\\gt 0$ 时，$2-\\dfrac{e}{x}\\le \\ln x\\le \\dfrac{x}{e}$。",
      answer: "分别证明左半与右半（均为 $x=e$ 处取等号，单调性秒证）",
      hint: "注意到当 $x=e$ 时三边都等于 $1$！",
      solution: "<strong>证明：</strong><br><strong>(1) 证右不等式 $\\ln x\\le \\dfrac{x}{e}$：</strong>令 $f(x)=\\dfrac{x}{e}-\\ln x\\;(x\\gt 0)$，则 $f'(x)=\\dfrac{1}{e}-\\dfrac{1}{x}=\\dfrac{x-e}{ex}$。<br>• $0\\lt x\\lt e$ 时 $f'(x)\\lt 0$，递减；$x\\gt e$ 时 $f'(x)\\gt 0$，递增。<br>故 $f(x)\\ge f(e)=1-1=0$，即 $\\ln x\\le \\dfrac{x}{e}$。<br><strong>(2) 证左不等式 $2-\\dfrac{e}{x}\\le \\ln x$：</strong>令 $g(x)=\\ln x-2+\\dfrac{e}{x}\\;(x\\gt 0)$，则 $g'(x)=\\dfrac{1}{x}-\\dfrac{e}{x^2}=\\dfrac{x-e}{x^2}$。<br>• $0\\lt x\\lt e$ 时 $g'(x)\\lt 0$，递减；$x\\gt e$ 时 $g'(x)\\gt 0$，递增。<br>故 $g(x)\\ge g(e)=1-2+1=0$，即 $2-\\dfrac{e}{x}\\le \\ln x$。<br>综上，当 $x\\gt 0$ 时，$2-\\dfrac{e}{x}\\le \\ln x\\le \\dfrac{x}{e}$。证毕。",
      keyPoint: "（其实只要在右不等式里把 $x$ 换成 $\\frac{e^2}{x}$，直接就得到左不等式！）"
    },
    {
      id: 117, sec: 1, typeId: 107, page: 49, kind: "proof", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "设 $f(x)$ 在 $[a,+\\infty)$ 上连续，$f''(x)$ 在 $(a,+\\infty)$ 上存在且大于零，记 $F(x)=\\dfrac{f(x)-f(a)}{x-a}\\;(x\\gt a)$，证明：$F(x)$ 在 $(a,+\\infty)$ 内单调增加。",
      answer: "对 $F(x)$ 求导后用拉格朗日中值定理替换 $f(x)-f(a)=f'(\\xi)(x-a)$，结合 $f'$ 递增证 $F'(x)\\gt 0$",
      hint: "$F'(x)$ 的分子是 $f'(x)(x-a)-[f(x)-f(a)]$，看到 $f(x)-f(a)$ 立刻上拉格朗日！",
      solution: "<strong>证明：</strong>当 $x\\gt a$ 时，对 $F(x)$ 求导：$$F'(x)=\\frac{f'(x)(x-a)-[f(x)-f(a)]}{(x-a)^2}.$$在 $[a,x]$ 上对 $f$ 应用拉格朗日中值定理，存在 $\\xi\\in(a,x)$，使得 $f(x)-f(a)=f'(\\xi)(x-a)$。代入得：$$F'(x)=\\frac{f'(x)-f'(\\xi)}{x-a}.$$因为 $f''(x)\\gt 0$，所以 $f'(x)$ 在 $(a,+\\infty)$ 内严格递增。又 $\\xi\\lt x$，故 $f'(x)-f'(\\xi)\\gt 0$，从而 $F'(x)\\gt 0$。因此 $F(x)$ 在 $(a,+\\infty)$ 内单调增加。证毕。",
      keyPoint: "几何意义：凹函数上固定左端点的割线斜率随着右端点右移而不断变大！"
    },
    {
      id: 118, sec: 1, typeId: 107, page: 49, kind: "proof", diff: 3, tags: ["技巧题", "高频必考"],
      prompt: "已知常数 $k\\ge \\ln 2-1$，证明：$(x-1)(x-\\ln^2 x+2k\\ln x-1)\\ge 0$（$x\\gt 0$）。",
      answer: "记 $g(x)=x-\\ln^2 x+2k\\ln x-1$，证 $g(1)=0$ 且 $g'(x)=\\frac{x-2\\ln x+2k}{x}\\ge 0$",
      hint: "先看出 $g(1)=0$，只要证 $g(x)$ 单调递增，那么 $g(x)$ 与 $(x-1)$ 就恒同号！",
      solution: "<strong>证明：</strong>令 $g(x)=x-\\ln^2 x+2k\\ln x-1\\;(x\\gt 0)$，易见 $g(1)=0$。<br>求导：$$g'(x)=1-\\frac{2\\ln x}{x}+\\frac{2k}{x}=\\frac{x-2\\ln x+2k}{x}.$$再设分子 $h(x)=x-2\\ln x+2k\\;(x\\gt 0)$，则 $h'(x)=1-\\dfrac{2}{x}=\\dfrac{x-2}{x}$。<br>• 当 $0\\lt x\\lt 2$ 时 $h'(x)\\lt 0$，递减；当 $x\\gt 2$ 时 $h'(x)\\gt 0$，递增。<br>故 $h(x)$ 在 $x=2$ 处取得最小值：$$h(x)\\ge h(2)=2-2\\ln 2+2k=2[k-(\\ln 2-1)]\\ge 0.$$因此 $g'(x)=\\dfrac{h(x)}{x}\\ge 0$，$g(x)$ 在 $(0,+\\infty)$ 上单调增加。结合 $g(1)=0$：<br>• 当 $x\\ge 1$ 时，$x-1\\ge 0$ 且 $g(x)\\ge 0$；<br>• 当 $0\\lt x\\lt 1$ 时，$x-1\\lt 0$ 且 $g(x)\\le 0$。<br>故 $(x-1)(x-\\ln^2 x+2k\\ln x-1)\\ge 0$ 恒成立。证毕。",
      keyPoint: "两因子乘积恒非负的绝招：抓共同零点 $x=1$，把另一因子求导证单调！"
    },

    // ===== P50 [119]–[125] =====
    {
      id: 119, sec: 1, typeId: 107, page: 50, kind: "proof", diff: 1, tags: ["高频必考", "经典母题"],
      prompt: "设 $b\\gt a\\gt e$，证明：$a^b\\gt b^a$。",
      answer: "取对数转化为 $\\frac{\\ln a}{a}\\gt\\frac{\\ln b}{b}$，证明 $f(x)=\\frac{\\ln x}{x}$ 在 $(e,+\\infty)$ 单调递减",
      hint: "两边同时取自然对数再同除 $ab$，把变量完全分离！",
      solution: "<strong>证明：</strong>因为 $b\\gt a\\gt e\\gt 0$，两边取自然对数并同除以 $ab$，原不等式等价于：$$\\frac{\\ln a}{a}\\gt \\frac{\\ln b}{b}.$$构造函数 $f(x)=\\dfrac{\\ln x}{x}\\;(x\\gt 0)$，求导得 $f'(x)=\\dfrac{1-\\ln x}{x^2}$。<br>当 $x\\gt e$ 时，$\\ln x\\gt 1$，故 $f'(x)\\lt 0$，即 $f(x)$ 在 $(e,+\\infty)$ 上严格单调递减。<br>因为 $b\\gt a\\gt e$，所以 $f(a)\\gt f(b)$，即 $\\dfrac{\\ln a}{a}\\gt \\dfrac{\\ln b}{b}$，从而 $b\\ln a\\gt a\\ln b$，即 $a^b\\gt b^a$。证毕。",
      keyPoint: "比大小神器：记住 $f(x)=\\frac{\\ln x}{x}$ 在 $x=e$ 处取最大值（例如 $e^\\pi\\gt \\pi^e$ 就是这么来的！）。"
    },
    {
      id: 120, sec: 1, typeId: 107, page: 50, kind: "proof", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "设 $f''(x)\\lt 0,\\;f(0)=0$，证明对任何 $x_1\\gt 0,\\;x_2\\gt 0$，有 $f(x_1+x_2)\\lt f(x_1)+f(x_2)$。",
      answer: "固定 $x_2$，构 $g(x)=f(x+x_2)-f(x)-f(x_2)$，证 $g(0)=0$ 且 $g'(x)\\lt 0$",
      hint: "双变量不等式先“冻结”一个变量 $x_2$，把 $x_1$ 变成自变量 $x$！",
      solution: "<strong>证明：</strong>固定 $x_2\\gt 0$，构造辅助函数 $g(x)=f(x+x_2)-f(x)-f(x_2)\\;(x\\ge 0)$。<br>因 $f(0)=0$，有 $g(0)=f(x_2)-f(0)-f(x_2)=0$。<br>对 $x$ 求导：$g'(x)=f'(x+x_2)-f'(x)$。<br>因为 $f''(x)\\lt 0$，所以 $f'(x)$ 严格单调递减。又 $x_2\\gt 0$，故 $x+x_2\\gt x$，从而 $f'(x+x_2)\\lt f'(x)$，即 $g'(x)\\lt 0$。<br>因此 $g(x)$ 在 $[0,+\\infty)$ 上严格递减。当 $x=x_1\\gt 0$ 时，有 $g(x_1)\\lt g(0)=0$，即 $f(x_1+x_2)\\lt f(x_1)+f(x_2)$。证毕。",
      keyPoint: "双变量 $x_1,x_2$ 证明题的通用起手式：固定其一，对另一个构辅助函数！"
    },
    {
      id: 121, sec: 1, typeId: 108, page: 50, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "当 $a$ 取下列哪个值时，函数 $f(x)=2x^3-9x^2+12x-a$ 恰有两个不同的零点（　）。",
      options: [
        { key: "A", text: "$2$" },
        { key: "B", text: "$4$" },
        { key: "C", text: "$6$" },
        { key: "D", text: "$8$" }
      ],
      answer: "B",
      hint: "三次函数恰有 2 个不同零点 $\\iff$ 极大值 $=0$ 或 极小值 $=0$！",
      solution: "求导：$f'(x)=6x^2-18x+12=6(x-1)(x-2)$。<br>驻点为 $x=1$（极大值点）与 $x=2$（极小值点）：<br>• 极大值 $f(1)=5-a$；<br>• 极小值 $f(2)=4-a$。<br>恰有两个不同零点 $\\iff$ 其中一个极值为 $0$，即 $a=5$ 或 $a=4$。选项中只有 $4$，选 **B**。",
      keyPoint: "三次多项式 $y=g(x)-a$ 的零点个数：等于极大/极小值时 2 个，夹在之间时 3 个，之外时 1 个。"
    },
    {
      id: 122, sec: 1, typeId: 108, page: 50, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "设常数 $k\\gt 0$，函数 $f(x)=\\ln x-\\dfrac{x}{e}+k$ 在 $(0,+\\infty)$ 内零点个数为（　）。",
      options: [
        { key: "A", text: "$3$" },
        { key: "B", text: "$2$" },
        { key: "C", text: "$1$" },
        { key: "D", text: "$0$" }
      ],
      answer: "B",
      hint: "先求最大值点 $x=e$（最大值 $=k\\gt 0$），再看两端极限 $x\\to 0^+$ 与 $x\\to +\\infty$！",
      solution: "求导：$f'(x)=\\dfrac{1}{x}-\\dfrac{1}{e}=\\dfrac{e-x}{ex}$。<br>• 在 $(0,e)$ 上 $f'(x)\\gt 0$，严格递增；<br>• 在 $(e,+\\infty)$ 上 $f'(x)\\lt 0$，严格递减。<br>最大值为 $f(e)=1-1+k=k\\gt 0$。又 $\\lim\\limits_{x\\to 0^+}f(x)=-\\infty$，$\\lim\\limits_{x\\to +\\infty}f(x)=-\\infty$。<br>由零点定理与单调性，在 $(0,e)$ 与 $(e,+\\infty)$ 内各恰有 $1$ 个零点，共 $2$ 个。选 **B**。",
      keyPoint: "别忘了检验端点极限 $x\\to 0^+$ 和 $x\\to +\\infty$ 的符号！"
    },
    {
      id: 123, sec: 1, typeId: 108, page: 50, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "设函数 $f(x)=ax-b\\ln x\\;(a\\gt 0)$ 有两个零点，则 $\\dfrac{b}{a}$ 的取值范围是（　）。",
      options: [
        { key: "A", text: "$(e,+\\infty)$" },
        { key: "B", text: "$(0,e)$" },
        { key: "C", text: "$\\left(0,\\dfrac{1}{e}\\right)$" },
        { key: "D", text: "$\\left(\\dfrac{1}{e},+\\infty\\right)$" }
      ],
      answer: "A",
      hint: "显然 $b\\gt 0$（否则 $f'(x)\\gt 0$ 最多 1 个零点），再求最小值点 $x=\\frac{b}{a}$ 令最小值 $\\lt 0$！",
      solution: "定义域 $(0,+\\infty)$。求导：$f'(x)=a-\\dfrac{b}{x}$。<br>• 若 $b\\le 0$，因 $a\\gt 0$，恒有 $f'(x)\\gt 0$，$f$ 严格递增，至多有 $1$ 个零点，不合题意。<br>• 若 $b\\gt 0$，驻点 $x=\\dfrac{b}{a}$ 是唯一极小值点（也是最小值点）。要使 $f$ 有两个零点，须 $f\\!\\left(\\dfrac{b}{a}\\right)\\lt 0$：<br>$$a\\cdot\\frac{b}{a}-b\\ln\\frac{b}{a}\\lt 0 \\implies b\\left(1-\\ln\\frac{b}{a}\\right)\\lt 0 \\implies \\ln\\frac{b}{a}\\gt 1 \\implies \\frac{b}{a}\\gt e.$$（此时两端极限均为 $+\\infty$，确有 2 个零点。）选 **A**。",
      keyPoint: "等价做法：分离参数 $\\frac{\\ln x}{x}=\\frac{a}{b}$，由 $\\frac{\\ln x}{x}$ 最大值 $\\frac{1}{e}$ 得 $0\\lt \\frac{a}{b}\\lt \\frac{1}{e}\\iff \\frac{b}{a}\\gt e$！"
    },
    {
      id: 124, sec: 1, typeId: 108, page: 50, kind: "solve", diff: 2, tags: ["易错陷阱", "高频必考"],
      prompt: "已知函数 $f(x)=\\displaystyle\\int_x^1 \\sqrt{1+t^2}\\,dt+\\int_1^{x^2}\\sqrt{1+t}\\,dt$，求 $f(x)$ 零点的个数。",
      answer: "$2$ 个",
      hint: "定义域是 $(-\\infty,+\\infty)$！求导 $f'(x)=(2x-1)\\sqrt{1+x^2}$，在 $x=\\frac{1}{2}$ 处取最小值！",
      solution: "因 $1+t^2\\ge 1$ 且 $x^2\\ge 0$ 时 $1+x^2\\ge 1$，故 $f(x)$ 定义域为 $(-\\infty,+\\infty)$。<br>求导：$$f'(x)=-\\sqrt{1+x^2}+2x\\sqrt{1+x^2}=(2x-1)\\sqrt{1+x^2}.$$• 当 $x\\lt \\dfrac{1}{2}$ 时 $f'(x)\\lt 0$，严格递减；<br>• 当 $x\\gt \\dfrac{1}{2}$ 时 $f'(x)\\gt 0$，严格递增。<br>下面检验函数值符号：<br>• $f(1)=0+0=0$（即 $x=1$ 是一个零点）；<br>• 因在 $\\left(\\frac{1}{2},1\\right)$ 递增，故最小值 $f\\!\\left(\\frac{1}{2}\\right)\\lt f(1)=0$；<br>• 在 $x=-1$ 处：$f(-1)=\\int_{-1}^{1}\\sqrt{1+t^2}\\,dt+0\\gt 0$！<br>由零点定理与严格单调性，在 $(-1,\\frac{1}{2})$ 内恰有 $1$ 个零点，在 $(\\frac{1}{2},+\\infty)$ 内恰有 $1$ 个零点（即 $x=1$）。故 $f(x)$ 共有 <strong>$2$ 个</strong>零点。",
      keyPoint: "不用硬算 $f(1/2)$！用 $f(1)=0$ 和递增性直接推得 $f(1/2)\\lt 0$，太省力了！"
    },
    {
      id: 125, sec: 1, typeId: 108, page: 50, kind: "solve", diff: 3, tags: ["高频必考", "技巧题"],
      prompt: "已知方程 $\\dfrac{1}{\\ln(1+x)}-\\dfrac{1}{x}=k$ 在区间 $(0,1)$ 内有实根，确定常数 $k$ 的取值范围。",
      answer: "$\\left(\\dfrac{1}{\\ln 2}-1,\\;\\dfrac{1}{2}\\right)$",
      hint: "设 $f(x)=\\frac{1}{\\ln(1+x)}-\\frac{1}{x}$，求值域！先证 $f'(x)\\lt 0$，再算 $f(0^+)$ 与 $f(1^-)$！",
      solution: "令 $f(x)=\\dfrac{1}{\\ln(1+x)}-\\dfrac{1}{x}\\;(0\\lt x\\lt 1)$，原题即求 $f(x)$ 在 $(0,1)$ 上的值域。<br><strong>(1) 判单调性：</strong>$$f'(x)=\\frac{-1}{(1+x)\\ln^2(1+x)}+\\frac{1}{x^2}=\\frac{(1+x)\\ln^2(1+x)-x^2}{x^2(1+x)\\ln^2(1+x)}.$$只需判断分子中 $\\sqrt{1+x}\\ln(1+x)-x$ 的符号：令 $h(x)=\\ln(1+x)-\\dfrac{x}{\\sqrt{1+x}}$，由第 [113] 题已证当 $x\\gt 0$ 时 $\\ln(1+x)\\lt \\dfrac{x}{\\sqrt{1+x}}$，即 $\\sqrt{1+x}\\ln(1+x)\\lt x$！<br>故 $(1+x)\\ln^2(1+x)\\lt x^2$，从而 $f'(x)\\lt 0$，$f(x)$ 在 $(0,1)$ 内严格单调递减！<br><strong>(2) 求端点极限：</strong><br>• $\\lim\\limits_{x\\to 0^+}f(x)=\\lim\\limits_{x\\to 0^+}\\dfrac{x-\\ln(1+x)}{x\\ln(1+x)}=\\lim\\limits_{x\\to 0^+}\\dfrac{\\frac{1}{2}x^2}{x^2}=\\dfrac{1}{2}$；<br>• $\\lim\\limits_{x\\to 1^-}f(x)=\\dfrac{1}{\\ln 2}-1$。<br>因此 $f(x)$ 在 $(0,1)$ 上的值域为 $\\left(\\dfrac{1}{\\ln 2}-1,\\;\\dfrac{1}{2}\\right)$，即为 $k$ 的取值范围。",
      keyPoint: "竟然直接用上了第 [113] 题的结论 $\\ln(1+x)\\lt \\frac{x}{\\sqrt{1+x}}$，一秒看穿 $f'(x)\\lt 0$！"
    },

    // ===== P51 [126]–[132] =====
    {
      id: 126, sec: 1, typeId: 109, page: 51, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "设 $f(x)=x\\sin x+\\cos x$，下列命题中正确的是（　）。",
      options: [
        { key: "A", text: "$f(0)$ 是极大值，$f\\!\\left(\\dfrac{\\pi}{2}\\right)$ 是极小值" },
        { key: "B", text: "$f(0)$ 是极小值，$f\\!\\left(\\dfrac{\\pi}{2}\\right)$ 是极大值" },
        { key: "C", text: "$f(0)$ 是极大值，$f\\!\\left(\\dfrac{\\pi}{2}\\right)$ 也是极大值" },
        { key: "D", text: "$f(0)$ 是极小值，$f\\!\\left(\\dfrac{\\pi}{2}\\right)$ 也是极小值" }
      ],
      answer: "B",
      hint: "求导化简得 $f'(x)=x\\cos x$，再用二阶导数 $f''(x)=\\cos x - x\\sin x$ 代入判号！",
      solution: "求导：$f'(x)=\\sin x+x\\cos x-\\sin x=x\\cos x$。<br>显然 $f'(0)=0$，$f'\\!\\left(\\frac{\\pi}{2}\\right)=0$，二者均为驻点。<br>再求二阶导：$f''(x)=\\cos x-x\\sin x$：<br>• $f''(0)=1\\gt 0\\implies f(0)$ 是<strong>极小值</strong>；<br>• $f''\\!\\left(\\frac{\\pi}{2}\\right)=-\\frac{\\pi}{2}\\lt 0\\implies f\\!\\left(\\frac{\\pi}{2}\\right)$ 是<strong>极大值</strong>。<br>选 **B**。",
      keyPoint: "二阶导判别法记住口诀：“正小负大”（凹谷极小，凸峰极大）。"
    },
    {
      id: 127, sec: 1, typeId: 109, page: 51, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "设 $y=f(x)$ 是满足 $y''+y'-e^{\\sin x}=0$ 的解，且 $f'(x_0)=0$，则 $f(x)$ 在（　）。",
      options: [
        { key: "A", text: "$x_0$ 的某邻域内单调增加" },
        { key: "B", text: "$x_0$ 的某邻域内单调减少" },
        { key: "C", text: "$x_0$ 处取得极小值" },
        { key: "D", text: "$x_0$ 处取得极大值" }
      ],
      answer: "C",
      hint: "把 $x=x_0$ 和 $f'(x_0)=0$ 直接代进方程，立刻得到 $f''(x_0)$！",
      solution: "将 $x=x_0$ 代入方程得 $f''(x_0)+f'(x_0)-e^{\\sin x_0}=0$。<br>因 $f'(x_0)=0$，故 $f''(x_0)=e^{\\sin x_0}\\gt 0$。<br>由极值第二充分条件知，$f(x)$ 在 $x_0$ 处取得<strong>极小值</strong>。选 **C**。",
      keyPoint: "指数函数 $e^{\\text{任意实数}}$ 永远严格大于 $0$！"
    },
    {
      id: 128, sec: 1, typeId: 109, page: 51, kind: "mcq", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "已知函数 $y=f(x)$ 对一切 $x$ 满足 $xf''(x)+3x[f'(x)]^2=1-e^{-x}$，若 $f'(x_0)=0\\;(x_0\\neq 0)$，则（　）。",
      options: [
        { key: "A", text: "$f(x_0)$ 是 $f(x)$ 的极大值" },
        { key: "B", text: "$f(x_0)$ 是 $f(x)$ 的极小值" },
        { key: "C", text: "$(x_0,f(x_0))$ 是曲线 $y=f(x)$ 的拐点" },
        { key: "D", text: "$f(x_0)$ 不是 $f(x)$ 的极值，$(x_0,f(x_0))$ 也不是曲线 $y=f(x)$ 的拐点" }
      ],
      answer: "B",
      hint: "代入得 $f''(x_0)=\\frac{1-e^{-x_0}}{x_0}$，分别讨论 $x_0\\gt 0$ 和 $x_0\\lt 0$！",
      solution: "代入 $x=x_0\\neq 0$ 及 $f'(x_0)=0$ 得：$$x_0 f''(x_0)=1-e^{-x_0} \\implies f''(x_0)=\\frac{1-e^{-x_0}}{x_0}.$$• 当 $x_0\\gt 0$ 时，$e^{-x_0}\\lt 1\\implies 1-e^{-x_0}\\gt 0$，分子分母同正，故 $f''(x_0)\\gt 0$；<br>• 当 $x_0\\lt 0$ 时，$e^{-x_0}\\gt 1\\implies 1-e^{-x_0}\\lt 0$，分子分母同负，故 $f''(x_0)\\gt 0$。<br>无论 $x_0$ 正负，恒有 $f''(x_0)\\gt 0$，故 $f(x_0)$ 是<strong>极小值</strong>。选 **B**。",
      keyPoint: "小技巧：分式 $\\frac{1-e^{-x_0}}{x_0}$ 取 $x_0\\to 0$ 的极限是 $1\\gt 0$，且分子分母同号！"
    },
    {
      id: 129, sec: 1, typeId: 109, page: 51, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "设 $f(x)$ 的导数在 $x=a$ 处连续，又 $\\lim\\limits_{x\\to a}\\dfrac{f'(x)}{x-a}=-1$，则（　）。",
      options: [
        { key: "A", text: "$x=a$ 是 $f(x)$ 的极小值点" },
        { key: "B", text: "$x=a$ 是 $f(x)$ 的极大值点" },
        { key: "C", text: "$(a,f(a))$ 是曲线 $y=f(x)$ 的拐点" },
        { key: "D", text: "$x=a$ 不是 $f(x)$ 的极值点，$(a,f(a))$ 也不是曲线 $y=f(x)$ 的拐点" }
      ],
      answer: "B",
      hint: "由极限存在且分母趋 $0$ 知 $f'(a)=0$，而原极限就是 $f''(a)$ 的定义！",
      solution: "因分母 $x-a\\to 0$ 且极限存在，故 $\\lim\\limits_{x\\to a}f'(x)=0$。又 $f'(x)$ 在 $x=a$ 连续，所以 $f'(a)=0$。<br>进而由导数定义得 $f''(a)=\\lim\\limits_{x\\to a}\\dfrac{f'(x)-f'(a)}{x-a}=-1\\lt 0$。<br>由极值第二充分条件知，$x=a$ 是 $f(x)$ 的<strong>极大值点</strong>。选 **B**。",
      keyPoint: "由极限脱出 $f'(a)=0$ 和 $f''(a)=-1$ 两个条件，堪称考研/专升本经典题！"
    },
    {
      id: 130, sec: 1, typeId: 109, page: 51, kind: "mcq", diff: 1, tags: ["高频必考", "易错陷阱"],
      prompt: "设 $\\lim\\limits_{x\\to a}\\dfrac{f(x)-f(a)}{(x-a)^2}=-1$，则在点 $x=a$ 处（　）。",
      options: [
        { key: "A", text: "$f(x)$ 的导数存在，且 $f'(a)\\neq 0$" },
        { key: "B", text: "$f(x)$ 取得极大值" },
        { key: "C", text: "$f(x)$ 取得极小值" },
        { key: "D", text: "$f(x)$ 的导数不存在" }
      ],
      answer: "B",
      hint: "直接用极限的局部保号性：在 $a$ 的某去心邻域内 $(x-a)^2\\gt 0$，所以分子必为负！",
      solution: "由极限的保号性，存在 $\\delta\\gt 0$，当 $0\\lt |x-a|\\lt \\delta$ 时，有 $\\dfrac{f(x)-f(a)}{(x-a)^2}\\lt 0$。<br>因为 $(x-a)^2\\gt 0$，故 $f(x)-f(a)\\lt 0$，即 $f(x)\\lt f(a)$。<br>由极值定义知，$f(x)$ 在 $x=a$ 处取得<strong>极大值</strong>。（且 $f'(a)=0$。）选 **B**。",
      keyPoint: "偶次幂 $(x-a)^2$ 恒正，极限为负直接锁死极大值！注意题目未假定 $f''(a)$ 存在，所以别滥用洛必达。"
    },
    {
      id: 131, sec: 1, typeId: 109, page: 51, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "设 $f(x)$ 在 $x=a$ 的某个邻域内有定义，若 $\\lim\\limits_{x\\to a}\\dfrac{f(x)-f(a)}{(x-a)^3}=6$，则在 $x=a$ 处（　）。",
      options: [
        { key: "A", text: "$f(x)$ 导数存在且 $f'(a)\\neq 0$" },
        { key: "B", text: "$f(x)$ 导数不存在" },
        { key: "C", text: "$f(x)$ 取得极小值" },
        { key: "D", text: "$f(x)$ 不取极值" }
      ],
      answer: "D",
      hint: "分母是奇次幂 $(x-a)^3$，在 $x=a$ 的左右两侧异号！",
      solution: "由极限的保号性，在 $a$ 的某去心邻域内 $\\dfrac{f(x)-f(a)}{(x-a)^3}\\gt 0$。<br>• 当 $x\\lt a$ 时 $(x-a)^3\\lt 0\\implies f(x)\\lt f(a)$；<br>• 当 $x\\gt a$ 时 $(x-a)^3\\gt 0\\implies f(x)\\gt f(a)$。<br>因此 $f(x)$ 在 $x=a$ 处<strong>不取极值</strong>。选 **D**。（且 $f'(a)=\\lim (x-a)^2\\cdot 6=0$。）",
      keyPoint: "奇次幂 $(x-a)^{2k+1}$ 极限非零 $\\Rightarrow$ 两侧异号 $\\Rightarrow$ 必不取极值！"
    },
    {
      id: 132, sec: 1, typeId: 109, page: 51, kind: "mcq", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "设函数 $f(x)=\\begin{cases}x|x|, & x\\le 0,\\\\ x\\ln x, & x\\gt 0,\\end{cases}$ 则 $x=0$ 是 $f(x)$ 的（　）。",
      options: [
        { key: "A", text: "可导点，极值点" },
        { key: "B", text: "不可导点，极值点" },
        { key: "C", text: "可导点，非极值点" },
        { key: "D", text: "不可导点，非极值点" }
      ],
      answer: "B",
      hint: "先看右导数 $\\lim_{x\\to 0^+}\\frac{x\\ln x}{x}=-\\infty$；再看 $0$ 左右两侧函数值的正负！",
      solution: "<strong>(1) 判可导性：</strong>$f(0)=0$。<br>• 左导数：$f'_-(0)=\\lim\\limits_{x\\to 0^-}\\dfrac{-x^2}{x}=0$；<br>• 右导数：$f'_+(0)=\\lim\\limits_{x\\to 0^+}\\dfrac{x\\ln x}{x}=\\lim\\limits_{x\\to 0^+}\\ln x=-\\infty$（不存在）。<br>故 $x=0$ 是<strong>不可导点</strong>。<br><strong>(2) 判极值点：</strong><br>• 当 $x\\lt 0$ 时，$f(x)=-x^2\\lt 0=f(0)$；<br>• 当 $0\\lt x\\lt 1$ 时，$\\ln x\\lt 0\\implies f(x)=x\\ln x\\lt 0=f(0)$。<br>所以在 $(-1,1)$ 内异于 $0$ 的点均有 $f(x)\\lt f(0)$，即 $x=0$ 是<strong>极大值点（极值点）</strong>。选 **B**。",
      keyPoint: "不可导点完全可以是极值点（本题还是“尖峰型”极大值点）！"
    },

    // ===== P52 [133]–[136] =====
    {
      id: 133, sec: 1, typeId: 109, page: 52, kind: "solve", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "已知实数 $a\\neq 0$，求函数 $f(x)=a^2x^3-6ax^2+9x$ 的极值，并判断是极大值还是极小值。",
      answer: "$a\\gt 0$ 时极大值 $f(\\frac{1}{a})=\\frac{4}{a}$、极小值 $f(\\frac{3}{a})=0$；$a\\lt 0$ 时极大值 $f(\\frac{3}{a})=0$、极小值 $f(\\frac{1}{a})=\\frac{4}{a}$",
      hint: "注意对参数 $a$ 的正负分类讨论！二阶导 $f''(\\frac{1}{a})=-6a$，$f''(\\frac{3}{a})=6a$。",
      solution: "求导：$f'(x)=3a^2x^2-12ax+9=3(ax-1)(ax-3)$。<br>令 $f'(x)=0$ 得驻点 $x_1=\\dfrac{1}{a}$，$x_2=\\dfrac{3}{a}$。<br>再求二阶导：$f''(x)=6a^2x-12a=6a(ax-2)$。<br>分别代入两个驻点：<br>• $f''\\!\\left(\\dfrac{1}{a}\\right)=-6a$，函数值 $f\\!\\left(\\dfrac{1}{a}\\right)=\\dfrac{1}{a}-\\dfrac{6}{a}+\\dfrac{9}{a}=\\dfrac{4}{a}$；<br>• $f''\\!\\left(\\dfrac{3}{a}\\right)=6a$，函数值 $f\\!\\left(\\dfrac{3}{a}\\right)=\\dfrac{27}{a}-\\dfrac{54}{a}+\\dfrac{27}{a}=0$。<br>分类讨论：<br>• 当 $a\\gt 0$ 时，$f''\\!\\left(\\frac{1}{a}\\right)\\lt 0$，$f''\\!\\left(\\frac{3}{a}\\right)\\gt 0$，故 $f\\!\\left(\\frac{1}{a}\\right)=\\dfrac{4}{a}$ 为<strong>极大值</strong>，$f\\!\\left(\\frac{3}{a}\\right)=0$ 为<strong>极小值</strong>；<br>• 当 $a\\lt 0$ 时，$f''\\!\\left(\\frac{1}{a}\\right)\\gt 0$，$f''\\!\\left(\\frac{3}{a}\\right)\\lt 0$，故 $f\\!\\left(\\frac{3}{a}\\right)=0$ 为<strong>极大值</strong>，$f\\!\\left(\\frac{1}{a}\\right)=\\dfrac{4}{a}$ 为<strong>极小值</strong>。",
      keyPoint: "含参数 $a\\neq 0$ 的驻点大小顺序会随 $a$ 变号反转，必须分 $a\\gt 0$ 和 $a\\lt 0$！"
    },
    {
      id: 134, sec: 1, typeId: 109, page: 52, kind: "solve", diff: 3, tags: ["高频必考", "易错陷阱"],
      prompt: "设 $k\\gt 0$，求函数 $f(x)=\\ln(1+x)+kx^2-x$ 的极值，并判断是极大值还是极小值。",
      answer: "$k=\\frac{1}{2}$ 无极值；$0\\lt k\\lt \\frac{1}{2}$ 极大值 $f(0)=0$、极小值 $f(\\frac{1}{2k}-1)$；$k\\gt \\frac{1}{2}$ 极小值 $f(0)=0$、极大值 $f(\\frac{1}{2k}-1)$",
      hint: "定义域 $x\\gt -1$！求导通分得 $f'(x)=\\frac{x(2kx+2k-1)}{1+x}$，按 $k$ 与 $\\frac{1}{2}$ 比较分类！",
      solution: "定义域 $(-1,+\\infty)$。求导通分：$$f'(x)=\\frac{1}{1+x}+2kx-1=\\frac{2kx^2+(2k-1)x}{1+x}=\\frac{x[2kx+(2k-1)]}{1+x}.$$驻点候选为 $x_1=0$ 与 $x_2=\\dfrac{1}{2k}-1$（因 $k\\gt 0$，故 $\\dfrac{1}{2k}\\gt 0\\implies x_2\\gt -1$，在定义域内）。<br>计算 $f(0)=0$，$f(x_2)=\\ln\\dfrac{1}{2k}+k\\left(\\dfrac{1}{2k}-1\\right)^2-\\left(\\dfrac{1}{2k}-1\\right)=k-\\dfrac{1}{4k}-\\ln(2k)$。再看 $f''(0)=2k-1$，$f''(x_2)=2k(1-2k)$。按 $k$ 分三种情形：<br>• <strong>当 $k=\\dfrac{1}{2}$ 时：</strong>$x_1=x_2=0$，$f'(x)=\\dfrac{x^2}{1+x}\\ge 0$（仅在 $x=0$ 为 $0$），函数严格递增，<strong>无极值</strong>；<br>• <strong>当 $0\\lt k\\lt \\dfrac{1}{2}$ 时：</strong>$x_2\\gt 0$。$f$ 在 $(-1,0)$ 增、$(0,x_2)$ 减、$(x_2,+\\infty)$ 增，故 <strong>$f(0)=0$ 为极大值</strong>，<strong>$f\\!\\left(\\frac{1}{2k}-1\\right)=k-\\frac{1}{4k}-\\ln(2k)$ 为极小值</strong>；<br>• <strong>当 $k\\gt \\dfrac{1}{2}$ 时：</strong>$-1\\lt x_2\\lt 0$。$f$ 在 $(-1,x_2)$ 增、$(x_2,0)$ 减、$(0,+\\infty)$ 增，故 <strong>$f\\!\\left(\\frac{1}{2k}-1\\right)=k-\\frac{1}{4k}-\\ln(2k)$ 为极大值</strong>，<strong>$f(0)=0$ 为极小值</strong>。",
      keyPoint: "务必检验驻点 $x_2=\\frac{1}{2k}-1$ 是否落在定义域 $(-1,+\\infty)$ 内，以及两驻点重合的 $k=\\frac{1}{2}$ 情形！"
    },
    {
      id: 135, sec: 1, typeId: 109, page: 52, kind: "solve", diff: 3, tags: ["高频必考", "经典母题"],
      prompt: "已知函数 $f(x)=\\begin{cases}x^{2x}, & x\\gt 0,\\\\ xe^x+1, & x\\le 0,\\end{cases}$ 求 $f'(x)$，并求 $f(x)$ 的极值。",
      answer: "极大值 $f(0)=1$；极小值 $f(-1)=1-e^{-1}$ 与 $f(\\frac{1}{e})=e^{-2/e}$",
      hint: "分段点 $x=0$ 处单独用左右导数定义判定（右导数为 $-\\infty$ 不可导，但左增右减！）",
      solution: "<strong>(1) 求导函数 $f'(x)$：</strong><br>• 当 $x\\gt 0$ 时，$x^{2x}=e^{2x\\ln x}$，故 $f'(x)=2x^{2x}(\\ln x+1)$；<br>• 当 $x\\lt 0$ 时，$f'(x)=(x+1)e^x$；<br>• 在分段点 $x=0$ 处：$f(0)=1$，$\\lim\\limits_{x\\to 0^+}x^{2x}=e^{\\lim 2x\\ln x}=1$，连续。但<br>　$f'_-(0)=\\lim\\limits_{x\\to 0^-}\\dfrac{xe^x}{x}=1$，<br>　$f'_+(0)=\\lim\\limits_{x\\to 0^+}\\dfrac{e^{2x\\ln x}-1}{x}=\\lim\\limits_{x\\to 0^+}2\\ln x=-\\infty$（不存在）。<br>故 $f'(0)$ 不存在，于是：$$f'(x)=\\begin{cases}2x^{2x}(\\ln x+1), & x\\gt 0,\\\\ (x+1)e^x, & x\\lt 0.\\end{cases}$$<strong>(2) 求极值：</strong>疑点为驻点 $x=-1,\\;x=\\dfrac{1}{e}$ 及不可导点 $x=0$：<br>• $(-\\infty,-1)$：$f'\\lt 0$，递减；<br>• $(-1,0)$：$f'\\gt 0$，递增；<br>• $(0,\\frac{1}{e})$：$f'\\lt 0$，递减；<br>• $(\\frac{1}{e},+\\infty)$：$f'\\gt 0$，递增。<br>因此：<br>• <strong>极小值：</strong>$f(-1)=1-\\dfrac{1}{e}$ 与 $f\\!\\left(\\dfrac{1}{e}\\right)=e^{-\\frac{2}{e}}$；<br>• <strong>极大值：</strong>$f(0)=1$。",
      keyPoint: "分段函数求导+极值压轴模板：先分两段求导，再在分段点用定义检连续和左右导数，最后把驻点和不可导点一起排表！"
    },
    {
      id: 136, sec: 1, typeId: 109, page: 52, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设函数 $y=y(x)$ 由方程 $2y^3-2y^2+2xy-x^2=1$ 确定。试求 $y=y(x)$ 的驻点，并判定它是否为极值点。",
      answer: "驻点为 $x=1$（此时 $y=1$），且为极小值点",
      hint: "方程两边对 $x$ 求导令 $y'=0$，解得 $y=x$，再代回原方程解三次方程！",
      solution: "方程两边对 $x$ 求导：$$6y^2 y'-4yy'+2y+2xy'-2x=0.$$令 $y'=0$ 得 $2y-2x=0$，即 $y=x$。代回原方程：$$2x^3-2x^2+2x^2-x^2-1=0 \\implies 2x^3-x^2-1=0 \\implies (x-1)(2x^2+x+1)=0.$$因 $2x^2+x+1$ 的判别式 $\\Delta=1-8=-7\\lt 0$ 无实根，故唯一实根为 $x=1$，对应 $y=1$。<br>对已求导的方程再关于 $x$ 求导：$$(6y^2-4y+2x)y''+(12yy'-4y'+2)y'+2y'-2=0.$$代入 $x=1,\\;y=1,\\;y'=0$ 得：$(6-4+2)y''(1)-2=0 \\implies 4y''(1)=2 \\implies y''(1)=\\dfrac{1}{2}\\gt 0$。<br>故 $x=1$ 为驻点，且是 $y=y(x)$ 的<strong>极小值点</strong>（极小值 $y(1)=1$）。",
      keyPoint: "隐函数求极值三步曲：一阶导置 $y'=0$ 得关系式 $\\to$ 代回原方程求驻点 $\\to$ 二阶导代入 $y'=0$ 判正负（零项全消超快！）。"
    },

    // ===== P53 [137]–[141] =====
    {
      id: 137, sec: 1, typeId: 109, page: 53, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设函数 $y=f(x)$ 由方程 $y^3+xy^2+x^2y+6=0$ 确定，求 $f(x)$ 的极值。",
      answer: "极小值 $f(1)=-2$（无极大值）",
      hint: "一阶导令 $y'=0$ 得 $y(y+2x)=0$，舍去 $y=0$（不满足原方程），得 $y=-2x$！",
      solution: "方程两边对 $x$ 求导：$$(3y^2+2xy+x^2)y'+(y^2+2xy)=0.$$令 $y'=0$ 得 $y^2+2xy=y(y+2x)=0$：<br>• 若 $y=0$，代入原方程得 $6=0$，矛盾；<br>• 若 $y=-2x$，代入原方程得 $-8x^3+4x^3-2x^3+6=0\\implies x^3=1\\implies x=1$，此时 $y=-2$。<br>（检验 $F_y(1,-2)=12-4+1=9\\neq 0$，确实确定可导隐函数。）<br>再对导数式求导并代入 $x=1,\\;y=-2,\\;y'=0$：$$9y''(1)+(0+2y)=0 \\implies 9y''(1)-4=0 \\implies y''(1)=\\frac{4}{9}\\gt 0.$$故 $f(x)$ 在 $x=1$ 处取得<strong>极小值 $f(1)=-2$</strong>，无极大值。",
      keyPoint: "用快捷公式 $y''=-\\dfrac{F_{xx}}{F_y}$（在 $y'=0$ 处成立！）验证最省心：$F_{xx}=2y=-4,\\;F_y=9\\implies y''=\\frac{4}{9}$。"
    },
    {
      id: 138, sec: 1, typeId: 109, page: 53, kind: "solve", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "设函数 $y(x)$ 由方程 $x^3+y^3-3x+3y-2=0$ 确定，求 $y(x)$ 的极值。",
      answer: "极大值 $y(1)=1$，极小值 $y(-1)=0$",
      hint: "一阶导令 $y'=0$ 得 $3x^2-3=0\\implies x=\\pm 1$，再分别解 $y$ 的三次方程！",
      solution: "两边对 $x$ 求导：$(3y^2+3)y'+(3x^2-3)=0$。<br>（注意 $3y^2+3\\ge 3\\gt 0$，故隐函数处处可导。）<br>令 $y'=0$ 得 $x^2=1\\implies x=1$ 或 $x=-1$：<br>• 当 $x=1$ 时，原方程为 $y^3+3y-4=(y-1)(y^2+y+4)=0$，唯一实根 $y=1$；<br>• 当 $x=-1$ 时，原方程为 $y^3+3y=y(y^2+3)=0$，唯一实根 $y=0$。<br>利用驻点处快捷公式 $y''=-\\dfrac{F_{xx}}{F_y}=-\\dfrac{6x}{3y^2+3}=-\\dfrac{2x}{y^2+1}$：<br>• 在 $(1,1)$ 处：$y''(1)=-1\\lt 0$，故 <strong>$y(1)=1$ 为极大值</strong>；<br>• 在 $(-1,0)$ 处：$y''(-1)=2\\gt 0$，故 <strong>$y(-1)=0$ 为极小值</strong>。",
      keyPoint: "只要 $F_y\\neq 0$ 且 $y'=0$，直接套公式 $y''=-\\frac{F_{xx}}{F_y}$ 可以省掉一半草稿纸！"
    },
    {
      id: 139, sec: 1, typeId: 109, page: 53, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "已知可导函数 $y=y(x)$ 满足 $ae^x+y^2+y-\\ln(1+x)\\cos y+b=0$，且 $y(0)=0,\\;y'(0)=0$。<br>(1) 求 $a,b$ 的值；<br>(2) 判断 $x=0$ 是否为 $y(x)$ 的极值点。",
      answer: "(1) $a=1,\\;b=-1$；(2) $y''(0)=-2\\lt 0$，是极大值点",
      hint: "把 $x=0,y=0,y'=0$ 分别代入原方程与一阶导数方程解出 $a,b$，再用 $y''(0)=-\\frac{F_{xx}(0,0)}{F_y(0,0)}$！",
      solution: "记 $F(x,y)=ae^x+y^2+y-\\ln(1+x)\\cos y+b$。<br><strong>(1) 求 $a,b$：</strong><br>• 将 $x=0,\\;y=0$ 代入 $F=0$ 得 $a+b=0$；<br>• 对 $x$ 求导：$ae^x+(2y+1)y'-\\dfrac{\\cos y}{1+x}+\\ln(1+x)\\sin y\\cdot y'=0$。<br>　代入 $x=0,\\;y=0,\\;y'=0$ 得 $a-1=0\\implies a=1$，从而 $b=-1$。<br><strong>(2) 判极值：</strong><br>由 $y'(0)=0$ 知 $y''(0)=-\\dfrac{F_{xx}(0,0)}{F_y(0,0)}$。计算得：<br>• $F_{xx}(x,y)=e^x+\\dfrac{\\cos y}{(1+x)^2}\\implies F_{xx}(0,0)=1+1=2$；<br>• $F_y(x,y)=2y+1+\\ln(1+x)\\sin y\\implies F_y(0,0)=1$。<br>故 $y''(0)=-\\dfrac{2}{1}=-2\\lt 0$，因此 $x=0$ 是 $y(x)$ 的<strong>极大值点</strong>。",
      keyPoint: "对 $F(x,y)=0$ 确定且 $y'(x_0)=0$ 的题，用 $F_{xx}$ 与 $F_y$ 求 $y''(x_0)$ 几乎零出错率！"
    },
    {
      id: 140, sec: 1, typeId: 109, page: 53, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "求 $a$ 的范围，使函数 $f(x)=x^3+3ax^2-ax-1$ 既无极大值同时又无极小值。",
      answer: "$-\\dfrac{1}{3}\\le a\\le 0$（即 $\\left[-\\frac{1}{3},0\\right]$）",
      hint: "三次函数无极值 $\\iff f'(x)\\ge 0$ 恒成立 $\\iff$ 二次方程 $f'(x)=0$ 的判别式 $\\Delta\\le 0$！",
      solution: "求导得二次函数 $f'(x)=3x^2+6ax-a$。<br>该函数开口向上，原函数 $f(x)$ 无极值 $\\iff f'(x)$ 在 $\\mathbf{R}$ 上不变号（即恒有 $f'(x)\\ge 0$）$\\iff \\Delta\\le 0$：<br>$$\\Delta=(6a)^2-4\\cdot 3\\cdot(-a)=36a^2+12a=12a(3a+1)\\le 0.$$解得 $-\\dfrac{1}{3}\\le a\\le 0$。",
      keyPoint: "特别注意边界 $\\Delta=0$：此时 $f'$ 有二重根但两侧不变号，同样无极值，所以要取闭区间！"
    },
    {
      id: 141, sec: 1, typeId: 109, page: 53, kind: "proof", diff: 2, tags: ["高频必考", "技巧题"],
      prompt: "证明：方程 $4\\arctan x - x + \\dfrac{4\\pi}{3} - \\sqrt{3} = 0$ 恰有 $2$ 个实根。",
      answer: "求导得两个驻点 $\\pm\\sqrt{3}$，其中极小值 $f(-\\sqrt{3})=0$、极大值 $f(\\sqrt{3})\\gt 0$，且两端趋于 $\\pm\\infty$",
      hint: "看到 $\\frac{4\\pi}{3}-\\sqrt{3}$，马上算出 $f(-\\sqrt{3})=4(-\\frac{\\pi}{3})+\\sqrt{3}+\\frac{4\\pi}{3}-\\sqrt{3}=0$！",
      solution: "<strong>证明：</strong>令 $f(x)=4\\arctan x-x+\\dfrac{4\\pi}{3}-\\sqrt{3}$，其在 $(-\\infty,+\\infty)$ 上连续可导。<br>求导：$$f'(x)=\\frac{4}{1+x^2}-1=\\frac{3-x^2}{1+x^2}.$$驻点为 $x=-\\sqrt{3}$ 和 $x=\\sqrt{3}$：<br>• $(-\\infty,-\\sqrt{3})$：$f'\\lt 0$，严格递减；<br>• $(-\\sqrt{3},\\sqrt{3})$：$f'\\gt 0$，严格递增；<br>• $(\\sqrt{3},+\\infty)$：$f'\\lt 0$，严格递减。<br>计算极值与极限：<br>• 极小值 $f(-\\sqrt{3})=4\\left(-\\dfrac{\\pi}{3}\\right)+\\sqrt{3}+\\dfrac{4\\pi}{3}-\\sqrt{3}=0$；<br>• 极大值 $f(\\sqrt{3})\\gt f(-\\sqrt{3})=0$；<br>• $\\lim\\limits_{x\\to -\\infty}f(x)=+\\infty$，$\\lim\\limits_{x\\to +\\infty}f(x)=-\\infty$。<br>逐段判断零点：<br>• 在 $(-\\infty,-\\sqrt{3}]$ 上严格递减到最小值 $0$，恰有 $1$ 个实根 $x=-\\sqrt{3}$；<br>• 在 $(-\\sqrt{3},\\sqrt{3}]$ 上恒大于 $0$，无实根；<br>• 在 $(\\sqrt{3},+\\infty)$ 上由正数严格递减至 $-\\infty$，由零点定理恰有 $1$ 个实根。<br>综上，原方程恰有 $2$ 个实根。证毕。",
      keyPoint: "凑出 $f(-\\sqrt{3})=0$ 后，该点是与 $x$ 轴相切的“重根”（在实根计数中只算 1 个）。"
    },

    // ===== P54 [142]–[144] =====
    {
      id: 142, sec: 1, typeId: 109, page: 54, kind: "solve", diff: 3, tags: ["高频必考", "技巧题"],
      prompt: "求方程 $k\\arctan x - x = 0$ 不同实根的个数，其中 $k$ 为参数。",
      answer: "当 $k\\le 1$ 时有 $1$ 个实根；当 $k\\gt 1$ 时有 $3$ 个实根",
      hint: "注意到 $x=0$ 永远是根，且函数是奇函数！只需讨论 $x\\gt 0$ 上 $k=\\frac{x}{\\arctan x}$ 的值域！",
      solution: "显然 $x=0$ 是方程的根，且 $f(x)=k\\arctan x-x$ 是奇函数，非零实根必成对出现。<br>当 $x\\gt 0$ 时，方程等价于 $k=\\dfrac{x}{\\arctan x}$。令 $g(x)=\\dfrac{x}{\\arctan x}\\;(x\\gt 0)$，求导：$$g'(x)=\\frac{\\arctan x - \\frac{x}{1+x^2}}{\\arctan^2 x}.$$设分子 $h(x)=\\arctan x-\\dfrac{x}{1+x^2}$，则 $h(0)=0$，$h'(x)=\\dfrac{1}{1+x^2}-\\dfrac{1-x^2}{(1+x^2)^2}=\\dfrac{2x^2}{(1+x^2)^2}\\gt 0$。<br>故当 $x\\gt 0$ 时 $h(x)\\gt 0\\implies g'(x)\\gt 0$，$g(x)$ 在 $(0,+\\infty)$ 上严格单调递增。<br>又 $\\lim\\limits_{x\\to 0^+}g(x)=1$，$\\lim\\limits_{x\\to +\\infty}g(x)=+\\infty$，故 $g(x)$ 在 $(0,+\\infty)$ 上的值域为 $(1,+\\infty)$。<br>结论：<br>• 当 $k\\le 1$ 时，方程在 $(0,+\\infty)$ 内无实根，从而在 $\\mathbf{R}$ 上仅 <strong>$1$ 个实根</strong>（$x=0$）；<br>• 当 $k\\gt 1$ 时，方程在 $(0,+\\infty)$ 内恰有 $1$ 个实根，由对称性在 $(-\\infty,0)$ 内也恰有 $1$ 个实根，加上 $x=0$，共有 <strong>$3$ 个实根</strong>。",
      keyPoint: "利用奇偶性只研究 $x\\gt 0$ 并分离参数 $k=\\frac{x}{\\arctan x}$，比直接硬讨论 $f'(x)=\\frac{k}{1+x^2}-1$ 还要清爽！"
    },
    {
      id: 143, sec: 1, typeId: 110, page: 54, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "设函数 $f(x)=\\begin{cases}\\displaystyle\\int_0^x (t^2-2t-3)\\,dt, & x\\ge 0,\\\\ x^2, & x\\lt 0,\\end{cases}$ 则 $f(x)$ 在 $x=$ ______ 处取得最小值。",
      answer: "$3$",
      hint: "$x\\lt 0$ 时 $f(x)=x^2\\gt 0$；$x\\ge 0$ 时 $f'(x)=x^2-2x-3=(x-3)(x+1)$！",
      solution: "• 当 $x\\lt 0$ 时，$f(x)=x^2\\gt 0=f(0)$；<br>• 当 $x\\ge 0$ 时，$f'(x)=x^2-2x-3=(x-3)(x+1)$。故 $f(x)$ 在 $[0,3]$ 上递减、在 $[3,+\\infty)$ 上递增。<br>因此 $f(x)$ 的全局最小值在 $x=3$ 处取得（$f(3)=\\left[\\frac{t^3}{3}-t^2-3t\\right]_0^3=-9\\lt 0$）。",
      keyPoint: "分段函数求最值先对比两段的取值范围，$x=3$ 处函数值为 $-9$ 明显低于 $x\\lt 0$ 时的正值。"
    },
    {
      id: 144, sec: 1, typeId: 110, page: 54, kind: "mcq", diff: 3, tags: ["技巧题", "易错陷阱"],
      prompt: "已知 $a_n=\\sqrt[n]{n}-\\dfrac{(-1)^n}{n}\\;(n=1,2,\\cdots)$，则 $\\{a_n\\}$（　）。",
      options: [
        { key: "A", text: "有最大值，有最小值" },
        { key: "B", text: "有最大值，没有最小值" },
        { key: "C", text: "没有最大值，有最小值" },
        { key: "D", text: "没有最大值，没有最小值" }
      ],
      answer: "A",
      hint: "算前几项：$a_1=2,\\;a_2=\\sqrt{2}-\\frac{1}{2}\\approx 0.914\\lt 1$，而 $\\lim a_n=1$！再证对 $n\\ge 3$ 有 $a_n\\gt 1$ 且 $a_n\\lt 2$！",
      solution: "易知 $\\lim\\limits_{n\\to\\infty}a_n=1-0=1$。算出前两项：<br>• $a_1=1-(-1)=2\\gt 1$；<br>• $a_2=\\sqrt{2}-\\dfrac{1}{2}\\approx 0.914\\lt 1$。<br>对任意 $n\\ge 3$：<br>• <strong>上界：</strong>$n^{1/n}\\le 3^{1/3}\\approx 1.442$（因 $x^{1/x}$ 在 $x\\gt e$ 递减），且 $\\frac{1}{n}\\le \\frac{1}{3}$，故 $a_n\\le 1.442+0.334\\lt 2=a_1$；<br>• <strong>下界：</strong>因 $\\left(1+\\frac{1}{n}\\right)^n\\lt e\\lt 3\\le n$，开 $n$ 次方得 $n^{1/n}\\gt 1+\\frac{1}{n}$，故 $a_n\\ge n^{1/n}-\\frac{1}{n}\\gt 1\\gt a_2$！<br>所以 $\\{a_n\\}$ 既有最大值 $a_1=2$，又有最小值 $a_2=\\sqrt{2}-\\dfrac{1}{2}$。选 **A**。",
      keyPoint: "判定收敛数列有无最值的黄金法则：先算极限 $L$，若存在某项严格大于 $L$ 必有最大值，若存在某项严格小于 $L$ 必有最小值！"
    },

    // ===== P55 [145]–[148] =====
    {
      id: 145, sec: 1, typeId: 111, page: 55, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "曲线 $y=-6x^2+4x^4$ 的凸区间是 ______。",
      answer: "$\\left[-\\dfrac{1}{2},\\dfrac{1}{2}\\right]$",
      hint: "“凸”对应二阶导数 $y''\\le 0$！",
      solution: "求导：$y'=-12x+16x^3$，$y''=-12+48x^2=12(4x^2-1)$。<br>令 $y''\\le 0$ 得 $4x^2\\le 1\\implies -\\dfrac{1}{2}\\le x\\le \\dfrac{1}{2}$。<br>故凸区间为 $\\left[-\\dfrac{1}{2},\\dfrac{1}{2}\\right]$（写开区间 $\\left(-\\dfrac{1}{2},\\dfrac{1}{2}\\right)$ 亦可）。",
      keyPoint: "看清本教材定义：$y''\\gt 0$ 凹，$y''\\lt 0$ 凸！"
    },
    {
      id: 146, sec: 1, typeId: 111, page: 55, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "求曲线 $y=\\ln(x^2+1)$ 的凹凸区间和拐点。",
      answer: "凹区间 $[-1,1]$；凸区间 $(-\\infty,-1]$ 与 $[1,+\\infty)$；拐点 $(-1,\\ln 2)$ 和 $(1,\\ln 2)$",
      hint: "求导得 $y''=\\frac{2(1-x^2)}{(x^2+1)^2}$，零点 $x=\\pm 1$。",
      solution: "定义域 $(-\\infty,+\\infty)$。求导：<br>$$y'=\\frac{2x}{x^2+1},\\qquad y''=\\frac{2(x^2+1)-4x^2}{(x^2+1)^2}=\\frac{2(1-x^2)}{(x^2+1)^2}.$$令 $y''=0$ 得 $x=-1$ 和 $x=1$：<br>• $(-\\infty,-1)$：$y''\\lt 0$，凸；<br>• $(-1,1)$：$y''\\gt 0$，凹；<br>• $(1,+\\infty)$：$y''\\lt 0$，凸。<br>故凹区间为 $[-1,1]$，凸区间为 $(-\\infty,-1]$ 和 $[1,+\\infty)$；拐点为 <strong>$(-1,\\ln 2)$</strong> 和 <strong>$(1,\\ln 2)$</strong>。",
      keyPoint: "拐点一定要写成坐标 $(x,y)$ 的形式，只写 $x=\\pm 1$ 会被扣分！"
    },
    {
      id: 147, sec: 1, typeId: 111, page: 55, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设函数 $y=y(x)$ 由方程 $y\\ln y-x+y=0$ 确定，判断曲线 $y=y(x)$ 在点 $(1,1)$ 附近的凹凸性。",
      answer: "凸的（因 $y''(1)=-\\dfrac{1}{8}\\lt 0$）",
      hint: "两边求一阶导得 $y'=\\frac{1}{\\ln y+2}$，再对 $x$ 求导代入 $(1,1)$！",
      solution: "方程两边对 $x$ 求导：$$(\\ln y+1)y'-1+y'=0 \\implies y'=\\frac{1}{\\ln y+2}.$$（显然在 $(1,1)$ 附近 $y'$ 连续。）再对 $x$ 求导：$$y''=-\\frac{\\frac{y'}{y}}{(\\ln y+2)^2}=-\\frac{1}{y(\\ln y+2)^3}.$$代入 $x=1,\\;y=1$（$\\ln 1=0$）得：$$y''(1)=-\\frac{1}{1\\cdot 2^3}=-\\frac{1}{8}\\lt 0.$$因 $y''(x)$ 连续，故在 $(1,1)$ 附近有 $y''(x)\\lt 0$，曲线在点 $(1,1)$ 附近是<strong>凸的</strong>。",
      keyPoint: "记住由隐函数二阶导直接链式求导：把 $y'$ 的表达式代回 $y''$ 里特别整洁。"
    },
    {
      id: 148, sec: 1, typeId: 111, page: 55, kind: "solve", diff: 3, tags: ["高频必考", "经典母题"],
      prompt: "设函数 $y=y(x)$ 由参数方程 $\\begin{cases}x=\\dfrac{1}{3}t^3+t+\\dfrac{1}{3},\\\\ y=\\dfrac{1}{3}t^3-t+\\dfrac{1}{3}\\end{cases}$ 确定，求 $y=y(x)$ 的极值和曲线 $y=y(x)$ 的凹凸区间及拐点。",
      answer: "极大值 $y(-1)=1$，极小值 $y(\\frac{5}{3})=-\\frac{1}{3}$；凸区间 $(-\\infty,\\frac{1}{3}]$，凹区间 $[\\frac{1}{3},+\\infty)$；拐点 $(\\frac{1}{3},\\frac{1}{3})$",
      hint: "切记参数方程二阶导公式：$\\frac{d^2y}{dx^2}=\\frac{d(y'_x)/dt}{x'(t)}$，别忘了再除以一次 $x'(t)$！",
      solution: "<strong>(1) 求一、二阶导：</strong>$x'(t)=t^2+1\\gt 0$（故 $x$ 随 $t$ 严格递增，值域 $\\mathbf{R}$），$y'(t)=t^2-1$。<br>$$\\frac{dy}{dx}=\\frac{t^2-1}{t^2+1},\\qquad \\frac{d^2y}{dx^2}=\\frac{\\frac{2t(t^2+1)-2t(t^2-1)}{(t^2+1)^2}}{t^2+1}=\\frac{4t}{(t^2+1)^3}.$$<strong>(2) 求极值：</strong>令 $\\frac{dy}{dx}=0$ 得 $t=-1$ 和 $t=1$：<br>• $t=-1$ 时：$x=-1,\\;y=1,\\;\\frac{d^2y}{dx^2}=-\\frac{1}{2}\\lt 0$，故 <strong>极大值为 $y(-1)=1$</strong>；<br>• $t=1$ 时：$x=\\frac{5}{3},\\;y=-\\frac{1}{3},\\;\\frac{d^2y}{dx^2}=\\frac{1}{2}\\gt 0$，故 <strong>极小值为 $y(\\frac{5}{3})=-\\frac{1}{3}$</strong>。<br><strong>(3) 求凹凸区间与拐点：</strong>令 $\\frac{d^2y}{dx^2}=0$ 得 $t=0$（此时 $x=\\frac{1}{3},\\;y=\\frac{1}{3}$）：<br>• $t\\lt 0$（即 $x\\lt \\frac{1}{3}$）：$\\frac{d^2y}{dx^2}\\lt 0$，<strong>凸区间 $(-\\infty,\\frac{1}{3}]$</strong>；<br>• $t\\gt 0$（即 $x\\gt \\frac{1}{3}$）：$\\frac{d^2y}{dx^2}\\gt 0$，<strong>凹区间 $[\\frac{1}{3},+\\infty)$</strong>。<br>拐点为 <strong>$\\left(\\dfrac{1}{3},\\dfrac{1}{3}\\right)$</strong>。",
      keyPoint: "写凹凸区间时必须转换回自变量 $x$ 的区间，不要直接写成 $t$ 的区间！"
    },

    // ===== P56 [149]–[156] =====
    {
      id: 149, sec: 1, typeId: 111, page: 56, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "设 $f(x)$ 具有二阶导数，$g(x)=f(0)(1-x)+f(1)x$，则在区间 $[0,1]$ 上（　）。",
      options: [
        { key: "A", text: "当 $f'(x)\\ge 0$ 时，$f(x)\\ge g(x)$" },
        { key: "B", text: "当 $f'(x)\\ge 0$ 时，$f(x)\\le g(x)$" },
        { key: "C", text: "当 $f''(x)\\ge 0$ 时，$f(x)\\ge g(x)$" },
        { key: "D", text: "当 $f''(x)\\ge 0$ 时，$f(x)\\le g(x)$" }
      ],
      answer: "D",
      hint: "$g(x)$ 是连接 $(0,f(0))$ 与 $(1,f(1))$ 的割线，用 $f(x)=x^2$ 代入秒选！",
      solution: "$g(x)$ 是过 $(0,f(0))$ 与 $(1,f(1))$ 的割线方程。<br>令 $h(x)=f(x)-g(x)$，则 $h(0)=h(1)=0$ 且 $h''(x)=f''(x)$。<br>当 $f''(x)\\ge 0$ 时，曲线为凹（下凸），曲线弧位于其任意割线的下方，即 $h(x)\\le 0\\implies f(x)\\le g(x)$。<br>（特例秒杀：$f(x)=x^2\\implies g(x)=x$，在 $[0,1]$ 上 $x^2\\le x$！）选 **D**。",
      keyPoint: "弦线不等式：凹曲线在割线下方（$f\\le g$）、在切线上方。"
    },
    {
      id: 150, sec: 1, typeId: 112, page: 56, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "函数 $y=x^5-4x+2$ 的拐点是 ______。",
      answer: "$(0,2)$",
      hint: "$y''=20x^3$ 在 $x=0$ 两侧变号！",
      solution: "$y'=5x^4-4$，$y''=20x^3$。<br>令 $y''=0$ 得 $x=0$。当 $x\\lt 0$ 时 $y''\\lt 0$，当 $x\\gt 0$ 时 $y''\\gt 0$，两侧异号。<br>又 $y(0)=2$，故拐点为 $(0,2)$。",
      keyPoint: "切记拐点要写完整坐标 $(0,2)$！"
    },
    {
      id: 151, sec: 1, typeId: 112, page: 56, kind: "mcq", diff: 1, tags: ["高频必考", "易错陷阱"],
      prompt: "设 $f'(x_0)=f''(x_0)=0,\\;f'''(x_0)\\gt 0$，则下列选项正确的是（　）。",
      options: [
        { key: "A", text: "$f'(x_0)$ 是 $f'(x)$ 的极大值" },
        { key: "B", text: "$f(x_0)$ 是 $f(x)$ 的极大值" },
        { key: "C", text: "$f(x_0)$ 是 $f(x)$ 的极小值" },
        { key: "D", text: "$(x_0,f(x_0))$ 是曲线 $y=f(x)$ 的拐点" }
      ],
      answer: "D",
      hint: "把 $f''(x)$ 当成主函数：它在 $x_0$ 处值为 $0$ 且导数 $f'''(x_0)\\gt 0$，说明 $f''$ 从负穿过 $0$ 变正！",
      solution: "因为 $f'''(x_0)=\\lim\\limits_{x\\to x_0}\\dfrac{f''(x)-f''(x_0)}{x-x_0}=\\lim\\limits_{x\\to x_0}\\dfrac{f''(x)}{x-x_0}\\gt 0$，<br>由保号性知：当 $x\\lt x_0$ 时 $f''(x)\\lt 0$；当 $x\\gt x_0$ 时 $f''(x)\\gt 0$。<br>$f''(x)$ 在 $x_0$ 两侧异号，故 $(x_0,f(x_0))$ 是曲线 $y=f(x)$ 的<strong>拐点</strong>。选 **D**。<br>（可用特例 $f(x)=(x-x_0)^3$ 秒验！）",
      keyPoint: "高阶导数判别法：首个非零导数是<strong>奇数阶</strong> $\\Rightarrow$ 拐点/非极值；是<strong>偶数阶</strong> $\\Rightarrow$ 极值/非拐点！"
    },
    {
      id: 152, sec: 1, typeId: 112, page: 56, kind: "mcq", diff: 2, tags: ["高频必考"],
      prompt: "设函数 $f(x)$ 满足关系式 $f''(x)+[f'(x)]^2=x$，且 $f'(0)=0$，则（　）。",
      options: [
        { key: "A", text: "$f(0)$ 是 $f(x)$ 的极大值" },
        { key: "B", text: "$f(0)$ 是 $f(x)$ 的极小值" },
        { key: "C", text: "点 $(0,f(0))$ 是曲线 $y=f(x)$ 的拐点" },
        { key: "D", text: "$f(0)$ 不是 $f(x)$ 的极值，点 $(0,f(0))$ 也不是曲线 $y=f(x)$ 的拐点" }
      ],
      answer: "C",
      hint: "先代 $x=0$ 得 $f''(0)=0$，再对等式两边求导得 $f'''(0)=1\\gt 0$！",
      solution: "将 $x=0,\\;f'(0)=0$ 代入原式得 $f''(0)=0$。<br>等式两边再关于 $x$ 求导：$f'''(x)+2f'(x)f''(x)=1$。<br>代入 $x=0,\\;f'(0)=0$ 得 $f'''(0)=1\\gt 0$。<br>由第 [151] 题结论，$f''(x)$ 在 $x=0$ 两侧变号，故点 $(0,f(0))$ 是曲线 $y=f(x)$ 的<strong>拐点</strong>。选 **C**。",
      keyPoint: "看到 $f''(0)=0$ 立刻两边再求一次导算出 $f'''(0)$！"
    },
    {
      id: 153, sec: 1, typeId: 112, page: 56, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "曲线 $y=x\\sin x+2\\cos x\\;\\left(-\\dfrac{\\pi}{2}\\lt x\\lt 2\\pi\\right)$ 的拐点是（　）。",
      options: [
        { key: "A", text: "$(0,2)$" },
        { key: "B", text: "$(\\pi,-2)$" },
        { key: "C", text: "$\\left(\\dfrac{\\pi}{2},\\dfrac{\\pi}{2}\\right)$" },
        { key: "D", text: "$\\left(\\dfrac{3}{2}\\pi,-\\dfrac{3}{2}\\pi\\right)$" }
      ],
      answer: "B",
      hint: "求导两阶得 $y''=-x\\sin x$，检验 $x=0$ 和 $x=\\pi$ 两侧是否变号！",
      solution: "求导：$y'=\\sin x+x\\cos x-2\\sin x=x\\cos x-\\sin x$；<br>$$y''=\\cos x-x\\sin x-\\cos x=-x\\sin x.$$在 $\\left(-\\frac{\\pi}{2},2\\pi\\right)$ 内，$y''=0$ 的解为 $x=0$ 与 $x=\\pi$：<br>• 在 $x=0$ 附近：$-x\\sin x\\sim -x^2\\lt 0$，两侧同负，<strong>不是拐点</strong>！<br>• 在 $x=\\pi$ 附近：左侧 $\\sin x\\gt 0\\implies y''\\lt 0$，右侧 $\\sin x\\lt 0\\implies y''\\gt 0$，变号，是拐点！<br>又 $y(\\pi)=-2$，故拐点为 $(\\pi,-2)$。选 **B**。",
      keyPoint: "经典陷阱！$x=0$ 处虽然 $y''(0)=0$，但 $x$ 与 $\\sin x$ 同号导致 $y''$ 不变号，排掉 A！"
    },
    {
      id: 154, sec: 1, typeId: 112, page: 56, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "曲线 $y=x^2+2\\ln x$ 在其拐点处的切线方程是 ______。",
      answer: "$y=4x-3$",
      hint: "定义域 $x\\gt 0$！求 $y''=2-\\frac{2}{x^2}=0$ 得拐点 $(1,1)$，再算切线斜率 $y'(1)=4$。",
      solution: "定义域 $(0,+\\infty)$。求导：$y'=2x+\\dfrac{2}{x}$，$y''=2-\\dfrac{2}{x^2}=\\dfrac{2(x^2-1)}{x^2}$。<br>令 $y''=0$ 得 $x=1$（两侧异号），对应 $y(1)=1$，故拐点为 $(1,1)$。<br>切线斜率 $k=y'(1)=2+2=4$，故切线方程为 $y-1=4(x-1)$，即 $y=4x-3$。",
      keyPoint: "拐点处的切线会“穿过”曲线本身。"
    },
    {
      id: 155, sec: 1, typeId: 112, page: 56, kind: "solve", diff: 2, tags: ["高频必考", "技巧题"],
      prompt: "设函数 $f(x)=2x\\ln x-x-\\dfrac{1}{x}+2$。<br>(1) 求曲线 $y=f(x)$ 的拐点；<br>(2) 讨论曲线 $y=f(x)$ 上是否存在经过坐标原点的切线。",
      answer: "(1) 拐点为 $(1,0)$；(2) 不存在经过坐标原点的切线",
      hint: "第 (2) 问设切点 $(x_0,f(x_0))$，切线过原点 $\\iff f(x_0)-x_0 f'(x_0)=0$！",
      solution: "定义域为 $(0,+\\infty)$。<br><strong>(1) 求拐点：</strong><br>$$f'(x)=2\\ln x+1+\\frac{1}{x^2},\\qquad f''(x)=\\frac{2}{x}-\\frac{2}{x^3}=\\frac{2(x^2-1)}{x^3}.$$令 $f''(x)=0$ 得 $x=1$。当 $0\\lt x\\lt 1$ 时 $f''(x)\\lt 0$，当 $x\\gt 1$ 时 $f''(x)\\gt 0$，两侧异号。<br>又 $f(1)=0-1-1+2=0$，故拐点为 <strong>$(1,0)$</strong>。<br><strong>(2) 讨论过原点的切线：</strong><br>假设存在切点 $(x,f(x))$（$x\\gt 0$）使切线过 $(0,0)$，则切线方程 $Y-f(x)=f'(x)(X-x)$ 过 $(0,0)$，即：$$f(x)-xf'(x)=0.$$代入化简：$$\\left(2x\\ln x-x-\\frac{1}{x}+2\\right)-x\\left(2\\ln x+1+\\frac{1}{x^2}\\right)=-2x-\\frac{2}{x}+2=\\frac{-2(x^2-x+1)}{x}.$$因为 $x^2-x+1=\\left(x-\\frac{1}{2}\\right)^2+\\frac{3}{4}\\gt 0$ 且 $x\\gt 0$，故 $f(x)-xf'(x)\\lt 0$ 恒成立，方程无实根。<br>因此曲线 $y=f(x)$ 上<strong>不存在</strong>经过坐标原点的切线。",
      keyPoint: "“过原点的切线”等价于方程 $\\frac{f(x)}{x}=f'(x)$（即 $f(x)-xf'(x)=0$）有实根！"
    },
    {
      id: 156, sec: 1, typeId: 112, page: 56, kind: "mcq", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "设函数 $f(x)=(x^2+a)e^x$，若 $f(x)$ 没有极值点，但曲线 $y=f(x)$ 有拐点，则 $a$ 的取值范围是（　）。",
      options: [
        { key: "A", text: "$[0,1)$" },
        { key: "B", text: "$[1,+\\infty)$" },
        { key: "C", text: "$[1,2)$" },
        { key: "D", text: "$[2,+\\infty)$" }
      ],
      answer: "C",
      hint: "无极值点 $\\iff f'$ 的二次因子 $\\Delta_1\\le 0$；有拐点 $\\iff f''$ 的二次因子 $\\Delta_2\\gt 0$！",
      solution: "求导（因 $e^x\\gt 0$ 恒正，符号完全由多项式决定）：<br>• $f'(x)=(x^2+2x+a)e^x$。无极值点 $\\iff \\Delta_1=4-4a\\le 0\\iff a\\ge 1$；<br>• $f''(x)=(x^2+4x+a+2)e^x$。有拐点（$f''$ 必须变号！）$\\iff \\Delta_2=16-4(a+2)=8-4a\\gt 0\\iff a\\lt 2$。<br>取交集得 $1\\le a\\lt 2$，即 $[1,2)$。选 **C**。",
      keyPoint: "务必盯紧开闭端点：$\\Delta_1=0$（相切不变号）无极值，所以 $1$ 取<strong>闭</strong>；$\\Delta_2=0$（相切不变号）无拐点，所以 $2$ 取<strong>开</strong>！"
    },

    // ===== P57 [157]–[160] =====
    {
      id: 157, sec: 1, typeId: 112, page: 57, kind: "mcq", diff: 1, tags: ["高频必考", "易错陷阱"],
      prompt: "设函数 $f(x)$ 在 $(-\\infty,+\\infty)$ 内连续，其二阶导函数 $f''(x)$ 的图形如图 2-1 所示，则曲线 $y=f(x)$ 的拐点个数为（　）。<div style=\"margin:10px 0;text-align:center;\"><svg width=\"220\" height=\"145\" viewBox=\"0 0 220 145\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"arr157\" viewBox=\"0 0 8 8\" refX=\"6\" refY=\"4\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L7,4 L0,7\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.2\"/></marker></defs><line x1=\"18\" y1=\"82\" x2=\"202\" y2=\"82\" stroke=\"#334155\" stroke-width=\"1.3\" marker-end=\"url(#arr157)\"/><line x1=\"105\" y1=\"132\" x2=\"105\" y2=\"14\" stroke=\"#334155\" stroke-width=\"1.3\" marker-end=\"url(#arr157)\"/><text x=\"196\" y=\"96\" font-size=\"12\" font-style=\"italic\" fill=\"#334155\">x</text><text x=\"92\" y=\"20\" font-size=\"12\" font-style=\"italic\" fill=\"#334155\">y</text><text x=\"93\" y=\"96\" font-size=\"11\" font-style=\"italic\" fill=\"#334155\">O</text><path d=\"M28,28 Q52,82 68,82 Q88,82 102,22\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><path d=\"M108,125 Q116,74 178,34\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"110\" y=\"141\" text-anchor=\"middle\" font-size=\"11\" fill=\"#64748b\">图 2-1</text></svg></div>",
      options: [
        { key: "A", text: "$0$" },
        { key: "B", text: "$1$" },
        { key: "C", text: "$2$" },
        { key: "D", text: "$3$" }
      ],
      answer: "C",
      hint: "数 $f''(x)$ 正负号变化的次数！注意与 $x$ 轴相切不变号的不算，而 $f''$ 在 $x=0$ 处变号且 $f$ 连续要算！",
      solution: "因为 $f(x)$ 在 $(-\\infty,+\\infty)$ 内连续，所以只要某点两侧 $f''(x)$ <strong>变号</strong>（无论该点 $f''$ 是否存在），就是拐点！从左到右逐个排查：<br>• 负半轴切点：左侧 $+$、右侧 $+$，<strong>不变号，不是拐点</strong>；<br>• 原点 $x=0$：左侧 $\\gt 0$、右侧 $\\lt 0$，<strong>变号且 $f$ 连续，是拐点（#1）</strong>；<br>• 正半轴交点：左侧 $-$、右侧 $+$，<strong>变号，是拐点（#2）</strong>。<br>共 $2$ 个拐点。选 **C**。",
      keyPoint: "看二阶导图像数拐点的铁律：数“<strong>穿过变号</strong>”的点数，包含 $f''$ 不存在的间断变号点，排除相切点！"
    },
    {
      id: 158, sec: 1, typeId: 112, page: 57, kind: "mcq", diff: 1, tags: ["高频必考", "易错陷阱"],
      prompt: "设函数 $y=f(x)$ 在 $(-\\infty,+\\infty)$ 内连续，其二阶导函数 $f''(x)$ 的图形如图 2-2 所示，则曲线 $y=f(x)$ 的拐点的个数为（　）。<div style=\"margin:10px 0;text-align:center;\"><svg width=\"220\" height=\"148\" viewBox=\"0 0 220 148\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"arr158\" viewBox=\"0 0 8 8\" refX=\"6\" refY=\"4\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M0,1 L7,4 L0,7\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.2\"/></marker></defs><line x1=\"18\" y1=\"76\" x2=\"202\" y2=\"76\" stroke=\"#334155\" stroke-width=\"1.3\" marker-end=\"url(#arr158)\"/><line x1=\"105\" y1=\"132\" x2=\"105\" y2=\"14\" stroke=\"#334155\" stroke-width=\"1.3\" marker-end=\"url(#arr158)\"/><text x=\"196\" y=\"90\" font-size=\"12\" font-style=\"italic\" fill=\"#334155\">x</text><text x=\"112\" y=\"24\" font-size=\"12\" font-style=\"italic\" fill=\"#334155\">y</text><text x=\"92\" y=\"90\" font-size=\"11\" font-style=\"italic\" fill=\"#334155\">O</text><path d=\"M24,42 Q44,104 60,104 Q76,104 98,28\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><path d=\"M112,126 Q130,36 190,32\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"46\" y=\"48\" font-size=\"10.5\" font-style=\"italic\" fill=\"#1d4ed8\">f''(x)</text><text x=\"132\" y=\"30\" font-size=\"10.5\" font-style=\"italic\" fill=\"#1d4ed8\">f''(x)</text><text x=\"110\" y=\"143\" text-anchor=\"middle\" font-size=\"11\" fill=\"#64748b\">图 2-2</text></svg></div>",
      options: [
        { key: "A", text: "$1$ 个" },
        { key: "B", text: "$2$ 个" },
        { key: "C", text: "$3$ 个" },
        { key: "D", text: "$4$ 个" }
      ],
      answer: "D",
      hint: "把负半轴两个交点、原点 $x=0$ 的正负跳变、正半轴交点全数上！",
      solution: "因为 $f(x)$ 在 $(-\\infty,+\\infty)$ 内连续，逐一数出 $f''(x)$ 符号发生改变的位置：<br>• 负半轴第 1 个交点：由 $+$ 变 $-$（#1）；<br>• 负半轴第 2 个交点：由 $-$ 变 $+$（#2）；<br>• 原点 $x=0$（铅直渐近线处）：左侧 $\\gt 0$、右侧 $\\lt 0$，由 $+$ 变 $-$（#3）；<br>• 正半轴交点：由 $-$ 变 $+$（#4）。<br>共 <strong>$4$ 个</strong>拐点。选 **D**。",
      keyPoint: "切忌漏掉 $x=0$ 处 $f''(x)$ 不存在但左右异号的那个拐点！"
    },
    {
      id: 159, sec: 1, typeId: 113, page: 57, kind: "proof", diff: 1, tags: ["高频必考"],
      prompt: "证明：当 $0\\lt x\\lt \\pi$ 时，$\\sin\\dfrac{x}{2}\\gt \\dfrac{x}{\\pi}$。",
      answer: "利用 $f(x)=\\sin\\frac{x}{2}$ 在 $[0,\\pi]$ 上严格凸（$f''\\lt 0$），曲线位于连接 $(0,0)$ 与 $(\\pi,1)$ 的割线上方",
      hint: "$y=\\frac{x}{\\pi}$ 正好是连接 $(0,0)$ 和 $(\\pi,1)$ 的直线！",
      solution: "<strong>证明：</strong>令 $f(x)=\\sin\\dfrac{x}{2}\\;(x\\in[0,\\pi])$，则 $f(0)=0$，$f(\\pi)=1$。<br>求二阶导：$$f'(x)=\\frac{1}{2}\\cos\\frac{x}{2},\\qquad f''(x)=-\\frac{1}{4}\\sin\\frac{x}{2}.$$当 $0\\lt x\\lt \\pi$ 时，$f''(x)\\lt 0$，故曲线 $y=\\sin\\dfrac{x}{2}$ 在 $[0,\\pi]$ 上是严格凸的，其弧段位于连接端点 $(0,0)$ 与 $(\\pi,1)$ 的割线 $y=\\dfrac{x}{\\pi}$ 的上方。<br>因此当 $0\\lt x\\lt \\pi$ 时，$\\sin\\dfrac{x}{2}\\gt \\dfrac{x}{\\pi}$。证毕。（也可用 $g(x)=\\sin\\frac{x}{2}-\\frac{x}{\\pi}$ 的凹凸性严格说明。）",
      keyPoint: "这就是大名鼎鼎的 Jordan 不等式变形 $\\sin t\\gt \\frac{2}{\\pi}t\\;(0\\lt t\\lt \\frac{\\pi}{2})$！"
    },
    {
      id: 160, sec: 1, typeId: 113, page: 57, kind: "proof", diff: 1, tags: ["高频必考", "经典母题"],
      prompt: "证明：当 $x\\neq y$ 时，$\\dfrac{e^x+e^y}{2}\\gt e^{\\frac{x+y}{2}}$。",
      answer: "利用 $f(t)=e^t$ 的严格凹性（$f''(t)=e^t\\gt 0$）得 $\\frac{f(x)+f(y)}{2}\\gt f\\left(\\frac{x+y}{2}\\right)$",
      hint: "函数 $f(t)=e^t$ 满足 $f''(t)=e^t\\gt 0$，直接套凹函数琴生（Jensen）不等式！",
      solution: "<strong>证明：</strong>考虑函数 $f(t)=e^t$，其二阶导数 $f''(t)=e^t\\gt 0$ 恒成立，故曲线 $y=e^t$ 在 $(-\\infty,+\\infty)$ 上严格凹（下凸）。<br>由凹函数的性质，对任意 $x\\neq y$，割线中点的纵坐标严格大于曲线中点处的函数值（不妨设 $x\\lt y$，也可用 $h(t)=\\frac{e^x+e^t}{2}-e^{\\frac{x+t}{2}}$ 验证）：$$\\frac{f(x)+f(y)}{2}\\gt f\\!\\left(\\frac{x+y}{2}\\right) \\implies \\frac{e^x+e^y}{2}\\gt e^{\\frac{x+y}{2}}.$$（也可用均值不等式 $\\frac{a+b}{2}\\gt \\sqrt{ab}$ 令 $a=e^x,\\;b=e^y$ 一行秒证！）证毕。",
      keyPoint: "凡是 $\\frac{f(x)+f(y)}{2}\\gt f\\left(\\frac{x+y}{2}\\right)$ 形式，一律对应 $f''\\gt 0$（凹函数）！"
    },

    // ===== P58 [161]–[164] =====
    {
      id: 161, sec: 1, typeId: 113, page: 58, kind: "proof", diff: 3, tags: ["技巧题", "高频必考"],
      prompt: "设函数 $f(x)$ 具有二阶导数，且 $f'(0)=f'(1),\\;|f''(x)|\\le 1$，证明：<br>(1) 当 $x\\in(0,1)$ 时，$|f(x)-f(0)(1-x)-f(1)x|\\le\\dfrac{x(1-x)}{2}$；<br>(2) $\\left|\\displaystyle\\int_0^1 f(x)\\,dx-\\dfrac{f(0)+f(1)}{2}\\right|\\le\\dfrac{1}{12}$。",
      answer: "(1) 构 $g(x)=f(x)-f(0)(1-x)-f(1)x$，再构 $H(t)=g(t)-\\frac{g(x_0)}{x_0(1-x_0)}t(1-t)$ 用两次罗尔；(2) 对 (1) 在 $[0,1]$ 上积分",
      hint: "把 (1) 里的式子记为 $g(x)$，它恰好是 $f$ 减去弦线（满足 $g(0)=g(1)=0$）！",
      solution: "<strong>证明：</strong><br><strong>(1)</strong> 记 $g(x)=f(x)-f(0)(1-x)-f(1)x$，则 $g(0)=g(1)=0$ 且 $g''(x)=f''(x)$，故 $|g''(x)|\\le 1$。<br>任取固定点 $x_0\\in(0,1)$，构造辅助函数：$$H(t)=g(t)-\\frac{g(x_0)}{x_0(1-x_0)}t(1-t).$$显然 $H(t)$ 有三个零点：$H(0)=H(x_0)=H(1)=0$。<br>分别在 $[0,x_0]$ 与 $[x_0,1]$ 上对 $H$ 用罗尔定理，得 $\\xi_1\\in(0,x_0)$，$\\xi_2\\in(x_0,1)$ 使 $H'(\\xi_1)=H'(\\xi_2)=0$；再在 $[\\xi_1,\\xi_2]$ 上对 $H'$ 用罗尔定理，得 $\\xi\\in(0,1)$ 使 $H''(\\xi)=0$，即：$$g''(\\xi)+\\frac{2g(x_0)}{x_0(1-x_0)}=0 \\implies |g(x_0)|=\\frac{|g''(\\xi)|}{2}x_0(1-x_0)\\le\\frac{x_0(1-x_0)}{2}.$$因 $x_0\\in(0,1)$ 任意，(1) 得证。<br><strong>(2)</strong> 注意到 $\\int_0^1 [f(0)(1-x)+f(1)x]\\,dx=\\dfrac{f(0)+f(1)}{2}$，对 (1) 两边在 $[0,1]$ 上积分得：$$\\left|\\int_0^1 f(x)\\,dx-\\frac{f(0)+f(1)}{2}\\right|\\le\\int_0^1 |g(x)|\\,dx\\le\\int_0^1\\frac{x(1-x)}{2}\\,dx=\\frac{1}{2}\\left(\\frac{1}{2}-\\frac{1}{3}\\right)=\\frac{1}{12}.$$证毕。",
      keyPoint: "这就是数值分析中著名的<strong>梯形求积误差估计</strong>！构 $H(t)=g(t)-A t(1-t)$ 三零点两次罗尔是万能模板。"
    },
    {
      id: 162, sec: 1, typeId: 114, page: 58, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "曲线 $y=\\dfrac{x+4\\sin x}{5x-2\\cos x}$ 的水平渐近线方程为 ______。",
      answer: "$y=\\dfrac{1}{5}$",
      hint: "分子分母同除 $x$，利用“有界函数 × 无穷小 = 无穷小”！",
      solution: "$$\\lim_{x\\to\\infty}\\frac{x+4\\sin x}{5x-2\\cos x}=\\lim_{x\\to\\infty}\\frac{1+4\\frac{\\sin x}{x}}{5-2\\frac{\\cos x}{x}}=\\frac{1+0}{5-0}=\\frac{1}{5}.$$故水平渐近线方程为 $y=\\dfrac{1}{5}$。",
      keyPoint: "方程必须写成 $y=\\frac{1}{5}$，不要只填 $\\frac{1}{5}$！"
    },
    {
      id: 163, sec: 1, typeId: 114, page: 58, kind: "mcq", diff: 1, tags: ["高频必考", "易错陷阱"],
      prompt: "当 $x\\gt 0$ 时，曲线 $y=x\\sin\\dfrac{1}{x}$（　）。",
      options: [
        { key: "A", text: "有且仅有水平渐近线" },
        { key: "B", text: "有且仅有铅直渐近线" },
        { key: "C", text: "既有水平渐近线，也有铅直渐近线" },
        { key: "D", text: "既无水平渐近线，也无铅直渐近线" }
      ],
      answer: "A",
      hint: "$x\\to 0^+$ 时有界乘无穷小 $=0$（无铅直）；$x\\to +\\infty$ 时套第一重要极限 $=1$（有水平）！",
      solution: "• <strong>检验铅直渐近线（$x\\to 0^+$）：</strong>$\\lim\\limits_{x\\to 0^+}x\\sin\\dfrac{1}{x}=0$（有限值，因 $x\\to 0$ 而 $|\\sin\\frac{1}{x}|\\le 1$），故<strong>无铅直渐近线</strong>；<br>• <strong>检验水平渐近线（$x\\to +\\infty$）：</strong>令 $t=\\frac{1}{x}\\to 0^+$，得 $\\lim\\limits_{t\\to 0^+}\\dfrac{\\sin t}{t}=1$，故<strong>有水平渐近线 $y=1$</strong>。<br>选 **A**。",
      keyPoint: "分母有 $x$ 不一定有铅直渐近线，必须极限为 $\\infty$ 才算！"
    },
    {
      id: 164, sec: 1, typeId: 114, page: 58, kind: "mcq", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "曲线 $y=\\dfrac{1}{x}+\\ln(1+e^x)$ 渐近线的条数为（　）。",
      options: [
        { key: "A", text: "$0$" },
        { key: "B", text: "$1$" },
        { key: "C", text: "$2$" },
        { key: "D", text: "$3$" }
      ],
      answer: "D",
      hint: "铅直看 $x=0$，水平看 $x\\to -\\infty$，斜渐近线看 $x\\to +\\infty$，三条全齐！",
      solution: "逐类排查：<br>• <strong>铅直渐近线：</strong>$\\lim\\limits_{x\\to 0}\\left[\\frac{1}{x}+\\ln(1+e^x)\\right]=\\infty\\implies$ <strong>$x=0$</strong>（第 1 条）；<br>• <strong>$x\\to -\\infty$：</strong>$\\lim\\limits_{x\\to -\\infty}\\left[\\frac{1}{x}+\\ln(1+e^x)\\right]=0+\\ln 1=0\\implies$ 水平渐近线 <strong>$y=0$</strong>（第 2 条）；<br>• <strong>$x\\to +\\infty$：</strong>$y\\to +\\infty$ 无水平渐近线，转算斜渐近线：<br>　$a=\\lim\\limits_{x\\to +\\infty}\\left[\\frac{1}{x^2}+\\frac{\\ln(1+e^x)}{x}\\right]=0+\\lim\\limits_{x\\to +\\infty}\\frac{x+\\ln(1+e^{-x})}{x}=1$，<br>　$b=\\lim\\limits_{x\\to +\\infty}\\left[\\frac{1}{x}+\\ln(1+e^x)-x\\right]=\\lim\\limits_{x\\to +\\infty}\\left[\\frac{1}{x}+\\ln(1+e^{-x})\\right]=0$。<br>　故斜渐近线 <strong>$y=x$</strong>（第 3 条）。<br>共 $3$ 条渐近线，选 **D**。",
      keyPoint: "含 $e^x$ 的渐近线题必分 $x\\to -\\infty$ 和 $x\\to +\\infty$：一边水平一边斜太常见了！"
    },

    // ===== P59 [165]–[171] =====
    {
      id: 165, sec: 1, typeId: 114, page: 59, kind: "solve", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "已知 $f(x)=x\\sin\\dfrac{1}{x}+\\dfrac{1}{e^x-1}-\\dfrac{1}{\\ln(1+x)}$，求 $f(x)$ 的渐近线（不考虑斜渐近线）。",
      answer: "仅有一条水平渐近线 $y=1$（无铅直渐近线）",
      hint: "定义域是 $(-1,0)\\cup(0,+\\infty)$！千万别误判 $x=0$ 是铅直渐近线——通分算一下 $\\lim_{x\\to 0}\\left[\\frac{1}{e^x-1}-\\frac{1}{\\ln(1+x)}\\right]$！",
      solution: "定义域为 $(-1,0)\\cup(0,+\\infty)$。<br><strong>(1) 排查铅直渐近线（候选点 $x=-1$ 和 $x=0$）：</strong><br>• $x\\to -1^+$ 时：$\\ln(1+x)\\to -\\infty\\implies \\dfrac{1}{\\ln(1+x)}\\to 0$，其余两项均趋于有限值，故极限有限，<strong>$x=-1$ 不是铅直渐近线</strong>；<br>• $x\\to 0$ 时：$\\lim\\limits_{x\\to 0}x\\sin\\frac{1}{x}=0$，而<br>$$\\lim_{x\\to 0}\\left[\\frac{1}{e^x-1}-\\frac{1}{\\ln(1+x)}\\right]=\\lim_{x\\to 0}\\frac{\\ln(1+x)-(e^x-1)}{(e^x-1)\\ln(1+x)}=\\lim_{x\\to 0}\\frac{\\left(x-\\frac{x^2}{2}\\right)-\\left(x+\\frac{x^2}{2}\\right)}{x^2}=-1.$$极限有限（$-1$），故 <strong>$x=0$ 也不是铅直渐近线</strong>！<br><strong>(2) 排查水平渐近线（只需看 $x\\to +\\infty$）：</strong><br>$$\\lim_{x\\to +\\infty}f(x)=1+0-0=1.$$故曲线仅有一条<strong>水平渐近线 $y=1$</strong>。",
      keyPoint: "教科书级反直觉陷阱题：$x=0$ 是两个无穷大的差，抵消成了有限数 $-1$！"
    },
    {
      id: 166, sec: 1, typeId: 114, page: 59, kind: "mcq", diff: 2, tags: ["高频必考"],
      prompt: "曲线 $y=x\\ln\\left(e+\\dfrac{1}{x-1}\\right)$ 的斜渐近线方程为（　）。",
      options: [
        { key: "A", text: "$y=x+e$" },
        { key: "B", text: "$y=x+\\dfrac{1}{e}$" },
        { key: "C", text: "$y=x$" },
        { key: "D", text: "$y=x-\\dfrac{1}{e}$" }
      ],
      answer: "B",
      hint: "把 $\\ln(e+\\frac{1}{x-1})$ 拆成 $1+\\ln(1+\\frac{1}{e(x-1)})$，再用 $\\ln(1+u)\\sim u$！",
      solution: "恒等变形：$$y=x\\left[1+\\ln\\left(1+\\frac{1}{e(x-1)}\\right)\\right]=x+x\\ln\\left(1+\\frac{1}{e(x-1)}\\right).$$• $a=\\lim\\limits_{x\\to\\infty}\\dfrac{y}{x}=\\lim\\limits_{x\\to\\infty}\\ln\\left(e+\\dfrac{1}{x-1}\\right)=\\ln e=1$；<br>• $b=\\lim\\limits_{x\\to\\infty}(y-x)=\\lim\\limits_{x\\to\\infty}x\\cdot\\dfrac{1}{e(x-1)}=\\dfrac{1}{e}$。<br>故斜渐近线方程为 $y=x+\\dfrac{1}{e}$。选 **B**。",
      keyPoint: "提出底数 $e$ 后 $\\ln e=1$ 瞬间把 $x$ 和余项分开，秒杀 $a$ 和 $b$！"
    },
    {
      id: 167, sec: 1, typeId: 114, page: 59, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "曲线 $y=x\\left(1+\\arcsin\\dfrac{2}{x}\\right)$ 的斜渐近线方程为 ______。",
      answer: "$y=x+2$",
      hint: "当 $x\\to\\infty$ 时 $\\arcsin\\frac{2}{x}\\sim \\frac{2}{x}$！",
      solution: "• $a=\\lim\\limits_{x\\to\\infty}\\dfrac{y}{x}=\\lim\\limits_{x\\to\\infty}\\left(1+\\arcsin\\dfrac{2}{x}\\right)=1$；<br>• $b=\\lim\\limits_{x\\to\\infty}(y-x)=\\lim\\limits_{x\\to\\infty}x\\arcsin\\dfrac{2}{x}=\\lim\\limits_{x\\to\\infty}x\\cdot\\dfrac{2}{x}=2$。<br>故斜渐近线方程为 $y=x+2$。",
      keyPoint: "只要 $x\\to\\infty$，放心把 $\\frac{2}{x}$ 当成整体无穷小用等价代换。"
    },
    {
      id: 168, sec: 1, typeId: 114, page: 59, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "曲线 $y=\\dfrac{x^3}{1+x^2}+\\arctan(1+x^2)$ 的斜渐近线方程为 ______。",
      answer: "$y=x+\\dfrac{\\pi}{2}$",
      hint: "不管 $x\\to +\\infty$ 还是 $x\\to -\\infty$，$1+x^2\\to +\\infty$，故 $\\arctan(1+x^2)\\to +\\frac{\\pi}{2}$！",
      solution: "因为 $\\dfrac{x^3}{1+x^2}=x-\\dfrac{x}{1+x^2}$：<br>• $a=\\lim\\limits_{x\\to\\pm\\infty}\\dfrac{y}{x}=1$；<br>• $b=\\lim\\limits_{x\\to\\pm\\infty}\\left[-\\dfrac{x}{1+x^2}+\\arctan(1+x^2)\\right]=0+\\dfrac{\\pi}{2}=\\dfrac{\\pi}{2}$。<br>（注意 $1+x^2\\to +\\infty$ 永远是正无穷！）故斜渐近线方程为 $y=x+\\dfrac{\\pi}{2}$。",
      keyPoint: "假分式 $\\frac{x^3}{1+x^2}$ 先做长除法拆成 $x-\\frac{x}{1+x^2}$，斜渐近线一目了然！"
    },
    {
      id: 169, sec: 1, typeId: 114, page: 59, kind: "solve", diff: 3, tags: ["高频必考", "技巧题"],
      prompt: "求曲线 $y=\\dfrac{x^{1+x}}{(1+x)^x}\\;(x\\gt 0)$ 的斜渐近线方程。",
      answer: "$y=\\dfrac{x}{e}+\\dfrac{1}{2e}$",
      hint: "改写成 $x\\left(\\frac{1}{1+1/x}\\right)^x$，求 $b$ 时换元 $t=\\frac{1}{x}\\to 0^+$ 并用 $\\ln(1+t)=t-\\frac{t^2}{2}+o(t^2)$！",
      solution: "变形为 $y=x\\left(\\dfrac{x}{1+x}\\right)^x=x\\left(1+\\dfrac{1}{x}\\right)^{-x}$。<br><strong>(1) 求斜率 $a$：</strong>$$a=\\lim_{x\\to +\\infty}\\frac{y}{x}=\\lim_{x\\to +\\infty}\\left(1+\\frac{1}{x}\\right)^{-x}=e^{-1}=\\frac{1}{e}.$$<strong>(2) 求截距 $b$：</strong>令 $t=\\dfrac{1}{x}\\to 0^+$，利用二阶泰勒展开 $\\ln(1+t)=t-\\dfrac{t^2}{2}+o(t^2)$：<br>$$\\left(1+\\frac{1}{x}\\right)^{-x}=e^{-\\frac{\\ln(1+t)}{t}}=e^{-1+\\frac{t}{2}+o(t)}=\\frac{1}{e}\\cdot e^{\\frac{t}{2}+o(t)}.$$因此：$$b=\\lim_{x\\to +\\infty}\\left(y-\\frac{x}{e}\\right)=\\lim_{t\\to 0^+}\\frac{1}{e}\\cdot\\frac{e^{\\frac{t}{2}+o(t)}-1}{t}=\\frac{1}{e}\\cdot\\frac{1}{2}=\\frac{1}{2e}.$$故斜渐近线方程为 <strong>$y=\\dfrac{x}{e}+\\dfrac{1}{2e}$</strong>。",
      keyPoint: "幂指函数的斜渐近线截距 $b$ 几乎必考“倒代换 $t=\\frac{1}{x}$ + 二阶泰勒展开”！"
    },
    {
      id: 170, sec: 1, typeId: 115, page: 59, kind: "mcq", diff: 2, tags: ["易错陷阱", "高频必考"],
      prompt: "设函数 $f(x)$ 在 $x=x_0$ 处有二阶导数，则（　）。",
      options: [
        { key: "A", text: "当 $f(x)$ 在 $x_0$ 的某邻域内单调增加时，$f'(x_0)\\gt 0$" },
        { key: "B", text: "当 $f'(x_0)\\gt 0$ 时，$f(x)$ 在 $x_0$ 的某邻域内单调增加" },
        { key: "C", text: "当 $f(x)$ 在 $x_0$ 的某邻域内是凹函数时，$f''(x_0)\\gt 0$" },
        { key: "D", text: "当 $f''(x_0)\\gt 0$ 时，$f(x)$ 在 $x_0$ 的某邻域内是凹函数" }
      ],
      answer: "D",
      hint: "用经典反例逐个枪毙 A、B、C：$x^3$、$x+2x^2\\sin\\frac{1}{x}$、$x^4$！",
      solution: "逐项用反例排除：<br>• A 错：反例 $f(x)=x^3$ 在 $x_0=0$ 邻域严格递增，但 $f'(0)=0$；<br>• B 错：反例 $f(x)=x+2x^2\\sin\\frac{1}{x}\\;(x\\neq 0),\\;f(0)=0$ 有 $f'(0)=1\\gt 0$，但在 $0$ 的任意邻域内导数变号不单调；<br>• C 错：反例 $f(x)=x^4$ 在 $x_0=0$ 邻域是凹函数，但 $f''(0)=0$。<br>按教材与考试标准结论选 **D**。<br>（严谨补充：严格地说，单点 $f''(x_0)\\gt 0$ 保证曲线在 $x_0$ 某去心邻域内位于点 $(x_0,f(x_0))$ 切线的上方；若按“邻域内 $f''\\gt 0$”定义凹函数，还需补充 $f''$ 在 $x_0$ 处连续。）",
      keyPoint: "A/B/C 的三个反例（$x^3$、$x+2x^2\\sin\\frac{1}{x}$、$x^4$）是概念辨析题的三把万能宝剑！"
    },
    {
      id: 171, sec: 1, typeId: 115, page: 59, kind: "solve", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "设函数 $f(x)=\\dfrac{a}{1+e^{bx}}$，其中 $a,b$ 为常数，且 $ab\\neq 0$。<br>(1) 判别 $f(x)$ 在区间 $(-\\infty,+\\infty)$ 内的单调性；<br>(2) 求曲线 $y=f(x)$ 的拐点；<br>(3) 求曲线 $y=f(x)$ 的水平渐近线方程。",
      answer: "(1) $ab\\lt 0$ 严格递增，$ab\\gt 0$ 严格递减；(2) 拐点 $(0,\\frac{a}{2})$；(3) $y=0$ 和 $y=a$",
      hint: "这就是大名鼎鼎的 Logistic（Sigmoid）曲线！一阶导符号只取决于 $-ab$！",
      solution: "定义域为 $(-\\infty,+\\infty)$。<br><strong>(1) 单调性：</strong>$$f'(x)=-\\frac{abe^{bx}}{(1+e^{bx})^2}.$$因 $e^{bx}\\gt 0$ 且 $(1+e^{bx})^2\\gt 0$：<br>• 当 $ab\\lt 0$ 时，$f'(x)\\gt 0$，$f(x)$ 在 $(-\\infty,+\\infty)$ 内<strong>严格单调增加</strong>；<br>• 当 $ab\\gt 0$ 时，$f'(x)\\lt 0$，$f(x)$ 在 $(-\\infty,+\\infty)$ 内<strong>严格单调减少</strong>。<br><strong>(2) 拐点：</strong>$$f''(x)=\\frac{ab^2e^{bx}(e^{bx}-1)}{(1+e^{bx})^3}.$$令 $f''(x)=0$ 得唯一解 $x=0$。无论 $a,b$ 符号如何（因 $ab^2\\neq 0$），$e^{bx}-1$ 在 $x=0$ 两侧必然异号，故唯一拐点为 <strong>$\\left(0,\\dfrac{a}{2}\\right)$</strong>。<br><strong>(3) 水平渐近线：</strong><br>• 若 $b\\gt 0$：$\\lim\\limits_{x\\to -\\infty}f(x)=a$，$\\lim\\limits_{x\\to +\\infty}f(x)=0$；<br>• 若 $b\\lt 0$：$\\lim\\limits_{x\\to -\\infty}f(x)=0$，$\\lim\\limits_{x\\to +\\infty}f(x)=a$。<br>综上，水平渐近线方程均为 <strong>$y=0$ 与 $y=a$</strong>。",
      keyPoint: "Sigmoid/Logistic 函数是机器学习与高数综合题共同的超级明星！"
    },

    // ===== P60 [172]–[173] =====
    {
      id: 172, sec: 1, typeId: 115, page: 60, kind: "solve", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "已知函数 $y=\\dfrac{x^3}{(x-1)^2}$，求：<br>(1) 函数的增减区间及极值；<br>(2) 函数图形的凹凸区间及拐点；<br>(3) 函数图形的渐近线。",
      answer: "(1) 增 $(-\\infty,1),(3,+\\infty)$，减 $(1,3)$，极小值 $y(3)=\\frac{27}{4}$；(2) 凸 $(-\\infty,0]$，凹 $[0,1),(1,+\\infty)$，拐点 $(0,0)$；(3) $x=1$ 与 $y=x+2$",
      hint: "定义域 $x\\neq 1$！切记别把 $x=0$ 误当极值点，也别把 $x=1$ 漏掉不分区间！",
      solution: "定义域为 $(-\\infty,1)\\cup(1,+\\infty)$。<br>求导化简：$$y'=\\frac{x^2(x-3)}{(x-1)^3},\\qquad y''=\\frac{6x}{(x-1)^4}.$$<strong>(1) 增减区间与极值：</strong>分界点为 $x=0,\\;1,\\;3$：<br>• $(-\\infty,0)$ 与 $(0,1)$：$y'\\gt 0$（合并连续区间 $(-\\infty,1)$ 递增）；<br>• $(1,3)$：$y'\\lt 0$（递减）；<br>• $(3,+\\infty)$：$y'\\gt 0$（递增）。<br>在 $x=0$ 两侧 $y'$ 不变号，不是极值点；在 $x=3$ 处左减右增，取得<strong>极小值 $y(3)=\\dfrac{27}{4}$</strong>。<br><strong>(2) 凹凸区间与拐点：</strong>分界点为 $x=0,\\;1$：<br>• $(-\\infty,0)$：$y''\\lt 0$，凸区间 $(-\\infty,0]$；<br>• $(0,1)$ 与 $(1,+\\infty)$：$y''\\gt 0$，凹区间 $[0,1)$ 和 $(1,+\\infty)$。<br>在 $x=0$ 两侧变号且连续，故拐点为 <strong>$(0,0)$</strong>。<br><strong>(3) 渐近线：</strong><br>• $\\lim\\limits_{x\\to 1}y=\\infty\\implies$ 铅直渐近线 <strong>$x=1$</strong>；<br>• $a=\\lim\\limits_{x\\to\\infty}\\dfrac{x^2}{(x-1)^2}=1$，$b=\\lim\\limits_{x\\to\\infty}\\dfrac{x^3-x(x-1)^2}{(x-1)^2}=\\lim\\limits_{x\\to\\infty}\\dfrac{2x^2-x}{(x-1)^2}=2\\implies$ 斜渐近线 <strong>$y=x+2$</strong>。",
      keyPoint: "无定义点 $x=1$ 必须把两侧区间断开书写，不能合并成 $[0,+\\infty)$！"
    },
    {
      id: 173, sec: 1, typeId: 115, page: 60, kind: "solve", diff: 3, tags: ["高频必考", "易错陷阱"],
      prompt: "已知 $f(x)=\\dfrac{x|x|}{1+x}$，判断 $f(x)$ 的凹凸性，求 $f(x)$ 的渐近线。",
      answer: "凹区间 $(-\\infty,-1)$ 和 $[0,+\\infty)$，凸区间 $(-1,0]$（拐点 $(0,0)$）；铅直 $x=-1$，斜渐近线 $y=x-1\\;(x\\to +\\infty)$ 与 $y=-x+1\\;(x\\to -\\infty)$",
      hint: "先去绝对值拆成两段：$x\\ge 0$ 时 $\\frac{x^2}{1+x}$，$x\\lt 0$ 时 $-\\frac{x^2}{1+x}$，左右斜渐近线完全不同！",
      solution: "定义域为 $(-\\infty,-1)\\cup(-1,+\\infty)$。去掉绝对值：$$f(x)=\\begin{cases}\\dfrac{x^2}{1+x}, & x\\ge 0,\\\\ -\\dfrac{x^2}{1+x}, & x\\lt 0\\;(x\\neq -1).\\end{cases}$$<strong>(1) 判断凹凸性（顺带找拐点）：</strong><br>• 当 $x\\gt 0$ 时，$f(x)=x-1+\\dfrac{1}{1+x}\\implies f''(x)=\\dfrac{2}{(1+x)^3}\\gt 0$（凹区间 $[0,+\\infty)$）；<br>• 当 $x\\lt 0\\;(x\\neq -1)$ 时，$f(x)=-x+1-\\dfrac{1}{1+x}\\implies f''(x)=-\\dfrac{2}{(1+x)^3}$：<br>　- 当 $x\\lt -1$ 时，$(1+x)^3\\lt 0\\implies f''(x)\\gt 0$（凹区间 $(-\\infty,-1)$）；<br>　- 当 $-1\\lt x\\lt 0$ 时，$(1+x)^3\\gt 0\\implies f''(x)\\lt 0$（凸区间 $(-1,0]$）。<br>因 $x=0$ 处 $f$ 连续且两侧 $f''$ 异号，故 $(0,0)$ 为拐点。<br><strong>(2) 求渐近线：</strong><br>• 铅直渐近线：$\\lim\\limits_{x\\to -1}f(x)=\\infty\\implies$ <strong>$x=-1$</strong>；<br>• 斜渐近线（由长除法直接得余项趋于 $0$）：<br>　- 当 $x\\to +\\infty$ 时，$f(x)=x-1+\\dfrac{1}{1+x}\\implies$ <strong>$y=x-1$</strong>；<br>　- 当 $x\\to -\\infty$ 时，$f(x)=-x+1-\\dfrac{1}{1+x}\\implies$ <strong>$y=-x+1$</strong>。",
      keyPoint: "长除法神技：$\\frac{x^2}{1+x}=x-1+\\frac{1}{1+x}$ 一秒同时看出二阶导 $\\frac{2}{(1+x)^3}$ 和斜渐近线 $y=x-1$！"
    }
  ]
};
