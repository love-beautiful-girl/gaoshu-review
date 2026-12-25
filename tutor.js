// 零基础伴学模块：知识点白话百科 + 每题智能匹配 + 关键题保姆级逐步拆解
// 专为数学基础薄弱、过两天要考试的同学设计：解释“叫什么、为什么、怎么算”

window.KNOWLEDGE_CARDS = [
  {
    id: "log",
    title: "对数 lg / ln / log（真数为什么必须 > 0）",
    keywords: ["\\lg", "\\ln", "\\log", "真数", "对数"],
    summary: "紧跟在 lg / ln / log 后面的数叫「真数」",
    html: `
      <p><strong>① 它叫什么？</strong> $\\lg x$ 是以 $10$ 为底的对数（如 $\\lg 100 = 2$，因为 $10^2=100$）；$\\ln x$ 是以 $e\\approx 2.718$ 为底的对数。<strong>它们后面紧跟的数就叫做「真数」。</strong></p>
      <p><strong>② 为什么真数必须 $\\gt 0$（不能等于 $0$ 也不能是负数）？</strong><br>因为正数（$10$ 或 $e$）不管多少次方（$10^2=100$、$10^0=1$、$10^{-3}=0.001$），算出来<strong>永远是正数</strong>，永远得不到 $0$ 或负数！所以 $\\lg 0$、$\\ln(-2)$ 根本不存在。</p>
      <p><strong>③ 如果对数出现在分母上呢？</strong>除了真数 $\\gt 0$，还要额外要求<strong>真数 $\\neq 1$</strong>（因为 $\\lg 1 = 0$、$\\ln 1 = 0$，会让分母变成 $0$！）。</p>
      <div class="kc-example">例：$\\lg(1+x) \\Rightarrow 1+x \\gt 0 \\Rightarrow x \\gt -1$；$\\dfrac{1}{\\ln x} \\Rightarrow x \\gt 0$ 且 $x \\neq 1$。</div>
    `
  },
  {
    id: "denom",
    title: "分母不能为 0（为什么常要剔除某些 x）",
    keywords: ["\\frac", "\\dfrac", "分母"],
    summary: "除法分给 0 份没有意义，看见分数先抓分母 ≠ 0",
    html: `
      <p><strong>① 为什么？</strong>分数 $\\dfrac{A}{B}$ 就是 $A\\div B$。把东西平均分给 $0$ 个人在数学上没有意义，所以<strong>分母绝对不能等于 $0$</strong>。</p>
      <p><strong>② 和对数有什么关系？</strong>在 $\\lg\\dfrac{1+x}{1-x}$ 里，$x=1$ <strong>同时犯了两个大忌</strong>：既让里面分数的分母 $1-x=0$（直接无意义），也让“真数”根本算不出来！所以必须把 $x=1$ 剔除掉。</p>
      <div class="kc-example">做题习惯：题目只要出现分数 $\\dfrac{A}{B}$，不管别的多复杂，草稿纸第一行先写上 <strong>$B \\neq 0$</strong>！</div>
    `
  },
  {
    id: "sqrt",
    title: "偶次根号 √（平方根里为什么必须 ≥ 0）",
    keywords: ["\\sqrt{"],
    summary: "根号里能等于 0（√0=0），但不能是负数；且 √(x²)=|x|",
    html: `
      <p><strong>① 为什么根号里 $\\ge 0$？</strong>因为实数的平方永远不会是负数（$(-2)^2=4$），所以负数开平方在实数里没意义；但 $0$ 可以开方（$\\sqrt{0}=0$），因此是 <strong>$\\ge 0$</strong>（能取等号！）。</p>
      <p><strong>② 超级大坑：$\\sqrt{x^2} = |x|$，不是 $x$！</strong><br>比如 $x=-3$ 时，$\\sqrt{(-3)^2} = \\sqrt{9} = 3 = -(-3) = -x$！所以遇到 $x\\lt 0$ 或 $x\\to -\\infty$，开根号出来的 $x$ <strong>前面一定要加负号</strong>！</p>
      <p><strong>③ 注意区分奇次根号 $\\sqrt[3]{x}$：</strong>立方根里正、负、零全都可以（$\\sqrt[3]{-8}=-2$），没有限制！</p>
    `
  },
  {
    id: "arcsin",
    title: "反正弦 arcsin / 反余弦 arccos",
    keywords: ["\\arcsin", "\\arccos"],
    summary: "sin/cos 输出永远在 [-1,1]，所以 arcsin/arccos 只能吃 [-1,1]",
    html: `
      <p><strong>① 它是什么？</strong>$\\sin x$ 是“输入角度，算出比值（永远在 $-1$ 到 $1$ 之间）”；$\\arcsin u$ 是反过来“输入比值 $u$，找回角度”。</p>
      <p><strong>② 定义域规则：</strong>因为 $\\sin$ 和 $\\cos$ 的值永远不超过 $1$、不低于 $-1$，所以 <strong>$\\arcsin(\\text{框})$ 和 $\\arccos(\\text{框})$ 里面的整个框必须满足：$-1 \\le \\text{框} \\le 1$</strong>（能取到 $-1$ 和 $1$！）。</p>
      <div class="kc-example">例：$\\arcsin(1-x) \\Rightarrow -1 \\le 1-x \\le 1$，三边同时减 $1$ 得 $-2 \\le -x \\le 0$，同时乘 $-1$（<strong>不等号要掉头！</strong>）得 $0 \\le x \\le 2$。</div>
    `
  },
  {
    id: "ineq",
    title: "不等式变形 & 分式不等式怎么解",
    keywords: ["交集", "定义域", "不等式"],
    summary: "乘除负数不等号要掉头；分式 A/B > 0 与 A·B > 0 同号",
    html: `
      <p><strong>① 乘/除负数要变号！</strong>比如 $-2 \\le -x \\le 0$，两边同乘 $-1$，不等号方向要翻转：$2 \\ge x \\ge 0$，反过来写就是 $0 \\le x \\le 2$。</p>
      <p><strong>② 分式不等式 $\\dfrac{A}{B} \\gt 0$ 怎么解？</strong><br>两数相除大于 $0$，说明<strong>同正或同负</strong>，这和两数相乘 $A\\cdot B \\gt 0$ <strong>完全等价</strong>（但别忘 $B\\neq 0$！）。</p>
      <p><strong>③ 最快解法（代点/两根法）：</strong>如 $\\dfrac{1+x}{1-x}\\gt 0$，先找让分子/分母等于 $0$ 的两个临界点：$x=-1$ 和 $x=1$，把数轴分成 3 段：</p>
      <div class="kc-example">• $x\\lt -1$（代 $-2$）：$\\frac{-1}{3} \\lt 0$ ✗<br>• $-1\\lt x\\lt 1$（代 $0$）：$\\frac{1}{1}=1 \\gt 0$ ✓<br>• $x\\gt 1$（代 $2$）：$\\frac{3}{-1}=-3 \\lt 0$ ✗<br>所以解集是 <strong>$-1 \\lt x \\lt 1$</strong>！（不敢心算就每段随便代一个数字试试正负，100% 不会错！）</div>
    `
  },
  {
    id: "interval",
    title: "区间括号 ( ) vs [ ] 与交集 ∩",
    keywords: ["区间", "定义域", "交集"],
    summary: "小括号不含端点，中括号含端点；交集就是两边同时满足",
    html: `
      <p><strong>① 括号规则：</strong><br>• <strong>小括号 $(a, b)$</strong>：不包含端点（对应 $\\lt$ 或 $\\gt$），如 $x=1$ 要剔除就写 $1)$ 或 $(1$；<br>• <strong>中括号 $[a, b]$</strong>：包含端点（对应 $\\le$ 或 $\\ge$）；<br>• <strong>无穷大 $\\pm\\infty$ 永远配小括号</strong>，如 $(-\\infty, 0]$。</p>
      <p><strong>② 什么是「交集 $\\cap$」？</strong>几个条件<strong>必须同时成立</strong>，在数轴上找“涂了两层颜色的重叠部分”！</p>
      <div class="kc-example">例：$[0, 2]$（$0\\le x\\le 2$）与 $(-1, 1)$（$-1\\lt x\\lt 1$）取重叠：<br>• 左边界取<strong>更大的</strong>：$\\max(0, -1)=0$（$[0$ 能取到，留中括号）；<br>• 右边界取<strong>更小的</strong>：$\\min(2, 1)=1$（$1)$ 取不到，留小括号）；<br>结果就是 <strong>$[0, 1)$</strong>！</div>
    `
  },
  {
    id: "abs",
    title: "绝对值 |x| 的拆法",
    keywords: ["|", "绝对值"],
    summary: "绝对值就是“到 0 的距离”，遇绝对值按里面正负分两段",
    html: `
      <p>$|u|$ 的定义：如果 $u\\ge 0$，直接脱掉括号 $=u$；如果 $u\\lt 0$，脱掉括号要<strong>加负号</strong> $=-u$。</p>
      <div class="kc-example">记住常用神技：$\\dfrac{|x|}{x} = \\begin{cases} 1, & x\\gt 0 \\\\ -1, & x\\lt 0 \\end{cases}$（在 $x=0$ 处左右极限分别是 $-1$ 和 $1$！）。</div>
    `
  },
  {
    id: "trig",
    title: "三角函数与反三角常用值（sin / cos / tan / cot / arctan）",
    keywords: ["\\sin", "\\cos", "\\tan", "\\cot", "\\arctan", "\\sec"],
    summary: "记住 sin/cos 在 [-1,1]，tan=sin/cos，cot=cos/sin，arctan(±∞)=±π/2",
    html: `
      <p>• <strong>基本关系：</strong>$\\tan x = \\dfrac{\\sin x}{\\cos x}$（需 $\\cos x\\neq 0$）；$\\cot x = \\dfrac{\\cos x}{\\sin x}$（需 $\\sin x\\neq 0$）；$\\sec x = \\dfrac{1}{\\cos x}$；$\\sec^2 x - 1 = \\tan^2 x$。</p>
      <p>• <strong>有界性：</strong>$|\\sin x|\\le 1,\\;|\\cos x|\\le 1$（永远跑不出 $[-1,1]$！）。</p>
      <p>• <strong>超级高频极限：</strong>$\\lim\\limits_{u\\to +\\infty}\\arctan u = +\\dfrac{\\pi}{2}$；$\\lim\\limits_{u\\to -\\infty}\\arctan u = -\\dfrac{\\pi}{2}$。</p>
      <div class="kc-example">特别注意：$\\sin 0 = 0,\\;\\cos 0 = 1,\\;\\sin\\frac{\\pi}{4}=\\cos\\frac{\\pi}{4}=\\frac{\\sqrt{2}}{2},\\;\\tan\\frac{\\pi}{4}=1,\\;\\sin 1 \\approx 0.84 \\neq 0$。</div>
    `
  },
  {
    id: "exp",
    title: "指数函数 e^x / a^x 与 e^(1/x) 左右极限",
    keywords: ["e^", "a^", "2^", "指数"],
    summary: "底数 > 1 时：指数→−∞ 得 0，指数→0 得 1，指数→+∞ 得 +∞",
    html: `
      <p><strong>① 三条保命口诀（$e\\approx 2.718 \\gt 1$，任何 $a\\gt 1$ 同理）：</strong><br>• $e^{-\\infty} = 0$（不是负数！是无限接近 $0$ 的正数）；<br>• $e^0 = 1$；<br>• $e^{+\\infty} = +\\infty$。</p>
      <p><strong>② 遇到 $e^{\\frac{1}{x}}$ 或 $a^{\\frac{1}{x}}$ 必拆左右！</strong><br>• $x\\to 0^-$（如 $-0.001$）$\\Rightarrow \\frac{1}{x}=-1000\\to -\\infty \\Rightarrow e^{1/x}\\to 0$；<br>• $x\\to 0^+$（如 $+0.001$）$\\Rightarrow \\frac{1}{x}=+1000\\to +\\infty \\Rightarrow e^{1/x}\\to +\\infty$。</p>
      <div class="kc-example">如果分母是 $x-1$，同理：$x\\to 1^-$ 时 $x-1$ 是负的极小数 $0^-$，所以 $\\frac{1}{x-1}\\to -\\infty \\Rightarrow e^{1/(x-1)}\\to 0$！</div>
    `
  },
  {
    id: "parity",
    title: "奇偶函数判断与复合口诀",
    keywords: ["奇函数", "偶函数", "奇偶"],
    summary: "把 x 全换成 −x：符号不变=偶，多一个负号=奇",
    html: `
      <p>• <strong>偶函数：</strong>$f(-x) = f(x)$（图像关于 $y$ 轴对称，如 $\\cos x,\\; x^2,\\; |x|$）；<br>• <strong>奇函数：</strong>$f(-x) = -f(x)$（图像关于原点对称，如 $\\sin x,\\; \\tan x,\\; x^3,\\; \\arctan x$）。</p>
      <p>• <strong>乘除口诀：</strong>当成正负号来乘！奇×奇=偶（负×负=正），偶×偶=偶（正×正=正），奇×偶=奇（负×正=负）。</p>
      <p>• <strong>复合口诀：</strong>$f[g(x)]$ 只记住“<strong>内偶则偶，内奇同外</strong>”——里面是偶函数结果一定是偶；只有外奇+内奇结果才是奇！</p>
    `
  },
  {
    id: "oneside",
    title: "什么时候必须分左极限 / 右极限？",
    keywords: ["左极限", "右极限", "0^-", "0^+", "1^-", "1^+"],
    summary: "极限存在 ⟺ 左极限与右极限都存在且相等",
    html: `
      <p>从左边靠近 $x_0$（比 $x_0$ 略小，记作 $x\\to x_0^-$，脑内可以代 $x_0-0.001$）和从右边靠近（比 $x_0$ 略大，记作 $x\\to x_0^+$，脑内代 $x_0+0.001$），<strong>两边得出的数字必须一模一样</strong>，双侧极限才算存在！</p>
      <p><strong>看到这 5 种符号立刻拆分左右：</strong><br>① 分段函数的分界点； ② 绝对值 $|x-x_0|$； ③ $e^{1/(x-x_0)}$ 或 $a^{1/(x-x_0)}$； ④ $\\arctan\\frac{1}{x}$； ⑤ $x\\to\\infty$ 含 $\\sqrt{x^2}$ 或 $e^x$。</p>
    `
  },
  {
    id: "rational",
    title: "平方差公式与分子有理化",
    keywords: ["有理化", "\\sqrt{"],
    summary: "(A−B)(A+B) = A²−B²，专门消除两个根号相减",
    html: `
      <p><strong>① 核心公式：</strong>$(A-B)(A+B) = A^2 - B^2$。</p>
      <p><strong>② 怎么用？</strong>看到 $\\sqrt{A} - \\sqrt{B}$ 算不出来（比如 $\\infty-\\infty$ 或 $\\frac{0}{0}$），就上下同乘它的“孪生加号版” $\\sqrt{A} + \\sqrt{B}$，分子里的根号瞬间就被平方消掉了！</p>
      <div class="kc-example">例：$\\sqrt{3-x}-\\sqrt{1+x}$ 乘以 $\\sqrt{3-x}+\\sqrt{1+x}$，上面直接变成 $(3-x)-(1+x) = 2-2x = -2(x-1)$！</div>
    `
  },
  {
    id: "imp1",
    title: "第一重要极限：sin(框)/框 → 1",
    keywords: ["\\sin"],
    summary: "当框 → 0 时，sin(框) 和框几乎一样大，比值 = 1",
    html: `
      <p>只要满足 <strong>$\\text{框}\\to 0$</strong>，那么 $\\lim\\dfrac{\\sin(\\text{框})}{\\text{框}} = 1$（上下写反 $\\dfrac{\\text{框}}{\\sin(\\text{框})}$ 也等于 $1$）。</p>
      <div class="kc-example">例：$\\lim\\limits_{x\\to 0}\\dfrac{\\sin 3x}{x} = \\lim\\limits_{x\\to 0} 3\\cdot\\dfrac{\\sin 3x}{3x} = 3\\times 1 = 3$（差几倍就补几倍！）。</div>
    `
  },
  {
    id: "imp2",
    title: "第二重要极限与“1^∞”万能秒杀公式",
    keywords: ["1^\\infty", "e^", "\\right)^"],
    summary: "底数→1 且 指数→∞ 时，直接算 e^[ (底数−1) × 指数 ]",
    html: `
      <p><strong>① 怎么识别“$1^\\infty$”型？</strong>把趋近值代进去：如果<strong>底数趋于 $1$</strong>，同时<strong>指数趋于 $\\infty$</strong>，它就不是简单的 $1$，而是要变成 $e$ 的某次方！</p>
      <p><strong>② 万能三步公式（考场直接背！）：</strong><br>① 算 $A = \\lim (\\text{底数} - 1) \\times \\text{指数}$；<br>② 最终答案就是 <strong>$e^A$</strong>！</p>
      <div class="kc-example">为什么成立？因为 $\\text{底数}^\\text{指数} = e^{\\text{指数}\\cdot\\ln(1+(\\text{底数}-1))}$，而 $\\ln(1+u)\\sim u$！所以直接把 $\\ln$ 脱掉换成 $(\\text{底数}-1)$ 就行！</div>
    `
  },
  {
    id: "equiv",
    title: "等价无穷小（背这张小表就够用一章！）",
    keywords: ["\\sim", "等价", "同阶", "高阶", "低阶", "o("],
    summary: "当 α→0 且是乘除关系时，可直接把复杂函数换成简单幂函数",
    html: `
      <p><strong>① 什么叫无穷小？</strong>就是<strong>极限等于 $0$ 的变量</strong>（不是“很小的常数”如 $0.0001$！）。</p>
      <p><strong>② 常用替换（必须满足 $\\alpha\\to 0$）：</strong><br>• <strong>一阶（$\\sim \\alpha$）：</strong>$\\sin\\alpha,\\;\\tan\\alpha,\\;\\arcsin\\alpha,\\;\\arctan\\alpha,\\;e^\\alpha-1,\\;\\ln(1+\\alpha)$；<br>• <strong>常用带系数：</strong>$a^\\alpha-1\\sim\\alpha\\ln a$；$(1+\\alpha)^k-1\\sim k\\alpha$（如 $\\sqrt{1+x}-1\\sim\\frac{1}{2}x$）；<br>• <strong>二阶（$\sim c\\alpha^2$）：</strong>$1-\\cos\\alpha\\sim\\frac{1}{2}\\alpha^2$；$x-\\ln(1+x)\\sim\\frac{1}{2}x^2$；<br>• <strong>三阶（$\sim cx^3$）：</strong>$x-\\sin x\\sim\\frac{1}{6}x^3$；$\\tan x-x\\sim\\frac{1}{3}x^3$；$\\tan x-\\sin x\\sim\\frac{1}{2}x^3$。</p>
      <p><strong>③ 使用禁区：</strong><strong>乘除可以直接换，加减一般不能随便换</strong>（相减抵消成 $0$ 就会算错！）。</p>
    `
  },
  {
    id: "lhopital",
    title: "洛必达法则 & 必备基础求导公式",
    keywords: ["L'H", "洛必达", "deriv"],
    summary: "遇到 0/0 或 ∞/∞ 型，分子单独求导 ÷ 分母单独求导（不是商的求导！）",
    html: `
      <p><strong>① 使用前提：</strong>只有 <strong>$\\dfrac{0}{0}$ 或 $\\dfrac{\\infty}{\\infty}$</strong> 型才能直接用！遇 $\\infty-\\infty$ 先通分，遇 $0\\cdot\\infty$ 先把一个翻到分母，遇 $1^\\infty$ 先取对数。</p>
      <p><strong>② 本章最常用求导公式（快速回顾）：</strong><br>• $(C)'=0$，$(x^n)'=nx^{n-1}$，$(\\ln x)'=\\dfrac{1}{x}$；<br>• $(e^x)'=e^x$，$(e^{ax})'=ae^{ax}$，$(a^x)'=a^x\\ln a$；<br>• $(\\sin x)'=\\cos x$，$(\\cos x)'=-\\sin x$，$(\\tan x)'=\\sec^2 x$；<br>• $(\\arctan x)'=\\dfrac{1}{1+x^2}$，$(\\arcsin x)'=\\dfrac{1}{\\sqrt{1-x^2}}$。</p>
      <div class="kc-example">注意：洛必达是<strong>上下各自求导</strong>，千万别背成高中“分式商的求导法则” $\\frac{u'v-uv'}{v^2}$！</div>
    `
  },
  {
    id: "taylor",
    title: "泰勒/麦克劳林展开（解决加减抵消神器）",
    keywords: ["泰勒", "o(x"],
    summary: "当等价无穷小在加减中抵消成 0 时，多往后写一两项！",
    html: `
      <p>记住这 4 条展开到 $x^3$ 就够第一章横着走（$x\\to 0$ 时）：</p>
      <div class="kc-example">
        • $e^x = 1 + x + \\dfrac{x^2}{2} + \\dfrac{x^3}{6} + o(x^3)$<br>
        • $\\ln(1+x) = x - \\dfrac{x^2}{2} + \\dfrac{x^3}{3} + o(x^3)$<br>
        • $\\sin x = x - \\dfrac{x^3}{6} + o(x^3)$，　$\\tan x = x + \\dfrac{x^3}{3} + o(x^3)$<br>
        • $\\cos x = 1 - \\dfrac{x^2}{2} + \\dfrac{x^4}{24} + o(x^4)$
      </div>
      <p>其中 $o(x^k)$ 念作“比 $x^k$ 更高阶的无穷小”，简单理解就是“可以放心忽略的更小尾巴”。</p>
    `
  },
  {
    id: "order",
    title: "无穷小的“阶”是什么？（比速度）",
    keywords: ["高阶", "低阶", "同阶", "等价"],
    summary: "都是趋近于 0，谁缩得更快，谁就叫更高阶！",
    html: `
      <p>拿 $x=0.01$ 感受一下：$x=0.01$，$x^2=0.0001$，$x^3=0.000001$！<br><strong>指数越大，缩得越快，就越“高阶”！</strong></p>
      <p>• <strong>$\\beta$ 比 $\\alpha$ 高阶：</strong>$\\lim\\frac{\\beta}{\\alpha}=0$（分子比分母缩得快，被压成 $0$）；<br>• <strong>同阶：</strong>$\\lim\\frac{\\beta}{\\alpha}=c\\neq 0$（速度同级，仅差常数倍 $c$）；<br>• <strong>等价（$\\beta\\sim\\alpha$）：</strong>$\\lim\\frac{\\beta}{\\alpha}=1$（几乎一模一样！）。</p>
    `
  },
  {
    id: "cont",
    title: "连续与四大间断点白话判断",
    keywords: ["连续", "间断", "可去", "跳跃", "无穷", "振荡"],
    summary: "连续 = 左极限 = 右极限 = 函数值（三者全等且有限）",
    html: `
      <p><strong>第一关：先找“可疑点”</strong>（分母为 $0$ 的点、分段函数的分界点、$\\ln$ 真数为 $0$ 的点、极限定义函数的分母为 $0$ 点）。</p>
      <p><strong>第二关：在每个可疑点算「左极限」和「右极限」：</strong><br>• <strong>第一类（左右极限都是有限数）：</strong><br>　① <strong>可去间断点</strong>：左 = 右（但无定义或 $\\neq f(x_0)$）→ 图像像“缺了一个小洞”；<br>　② <strong>跳跃间断点</strong>：左 $\\neq$ 右 → 图像像“断成一高一低两截台阶”。<br>• <strong>第二类（左右至少有一个不存在或为 $\\infty$）：</strong><br>　③ <strong>无穷间断点</strong>：有至少一侧飞向 $\\pm\\infty$；<br>　④ <strong>振荡间断点</strong>：在原点附近疯狂来回抖动（如 $\\sin\\frac{1}{x}$）。</p>
    `
  },
  {
    id: "ivt",
    title: "零点定理 / 介值定理（证明题套路）",
    keywords: ["证明", "零点定理", "介值定理", "恰有", "实根"],
    summary: "零点定理：一头正一头负，连续曲线必穿过 x 轴；介值定理：夹在最小最大之间必取到",
    html: `
      <p><strong>① 零点定理：</strong>连续函数在闭区间 $[a,b]$ 上，如果一头在 $x$ 轴下面（$F(a)\\lt 0$）、一头在上面（$F(b)\\gt 0$），中间不断笔就<strong>必然至少穿过 $x$ 轴一次</strong>（$F(\\xi)=0$）！<br>做题口诀：把要证的等式移到同一边（有分母先去分母！），令它等于 $F(x)$。</p>
      <p><strong>② 介值定理：</strong>闭区间连续函数能取到最大值 $M$ 和最小值 $m$ 之间的<strong>每一个数字</strong>。只要题目出现“$f(\\xi)=$ 几个函数值的平均值”，就用 $m\\le \\text{平均值}\\le M$！</p>
    `
  },
  {
    id: "derivdef",
    title: "导数定义（把极限直接看成斜率）",
    keywords: ["f'(", "可导", "参数方程"],
    summary: "f'(x₀) = lim [f(x₀+框) − f(x₀)] / 框（分子分母的“框”必须一模一样）",
    html: `
      <p>记住核心模板：$$f'(x_0) = \\lim_{\\text{框}\\to 0}\\frac{f(x_0+\\text{框})-f(x_0)}{\\text{框}}$$分子里 $f$ 括号里面比 $x_0$ 多出了什么（比如 $-2x$），分母就必须配成一模一样的 $-2x$，多乘的系数提出来就行！</p>
      <p><strong>易错前提：</strong>可导 $\\Rightarrow$ 必连续（即 $f(x_0)=\\lim_{x\\to x_0}f(x)$）；但反过来连续不一定可导！</p>
    `
  }
];

// 根据题目类型与公式内容，自动匹配最相关的零基础知识点卡片 ID
window.getQuestionKnowledge = function (q) {
  const ids = new Set();
  const hay = `${q.prompt || ""} ${q.solution || ""} ${q.hint || ""} ${(q.options || []).map((o) => o.text).join(" ")}`;

  // Formula-driven exact matches
  if (/\\lg|\\ln|\\log/.test(hay)) ids.add("log");
  if (/\\frac|\\dfrac/.test(hay) && q.sec === 1) ids.add("denom");
  if (/\\sqrt/.test(hay)) ids.add("sqrt");
  if (/\\arcsin|\\arccos/.test(hay)) ids.add("arcsin");
  if (/\|[^|]+\|/.test(hay) || q.id === 3 || q.id === 23 || q.id === 27 || q.id === 28 || q.id === 91 || q.id === 92 || q.id === 94) ids.add("abs");
  if (/\\sin|\\cos|\\tan|\\cot|\\arctan|\\sec/.test(hay)) ids.add("trig");
  if (/e\^|a\^\{?\\frac\{1\}|2\^/.test(hay)) ids.add("exp");

  // Type-driven matches
  if (q.typeId === 1) { ids.add("ineq"); ids.add("interval"); ids.add("denom"); }
  if (q.typeId === 3) { ids.add("oneside"); }
  if (q.typeId === 4) { ids.add("parity"); }
  if (q.typeId === 6 || q.typeId === 21) { ids.add("oneside"); }
  if (q.typeId === 8) { ids.add("rational"); ids.add("sqrt"); }
  if (q.typeId === 10) { ids.add("imp1"); }
  if (q.typeId === 11 || q.typeId === 15) { ids.add("imp2"); ids.add("equiv"); }
  if (q.typeId === 12 || q.typeId === 13 || q.typeId === 18) { ids.add("equiv"); }
  if (q.typeId === 14 || q.typeId === 16 || q.typeId === 22) { ids.add("lhopital"); }
  if (q.typeId === 19) { ids.add("order"); ids.add("equiv"); }
  if (q.typeId === 20 || q.typeId === 23 || q.typeId === 24) { ids.add("cont"); ids.add("oneside"); }
  if (q.typeId === 25 || q.typeId === 26 || q.typeId === 27) { ids.add("ivt"); }
  if (q.typeId === 28) { ids.add("derivdef"); }
  if (/泰勒|o\(x/.test(hay)) ids.add("taylor");

  // Prioritize up to 4 most helpful cards
  const ordered = Array.from(ids).slice(0, 4);
  const pool = window.CH1_KNOWLEDGE_CARDS || window.KNOWLEDGE_CARDS || [];
  return ordered.map((id) => pool.find((c) => c.id === id)).filter(Boolean);
};

// 备份第一章原始伴学数据，供多章节切换时无损还原
window.CH1_KNOWLEDGE_CARDS = window.KNOWLEDGE_CARDS.slice();
window.CH1_GET_QUESTION_KNOWLEDGE = window.getQuestionKnowledge;

// 绑定到「图像实验室」预设下标的题目
window.LAB_LINK_BY_QID = {
  23: 2,
  90: 0,
  97: 3,
  36: 1,
  39: 6,
  65: 5,
  25: 4
};
window.CH1_LAB_LINK_BY_QID = { ...window.LAB_LINK_BY_QID };

// 重点基础题 / 经典高频题的“保姆级逐步拆解”（直接回答“为什么这么写、每一步怎么变过来的”）
window.TUTOR_STEPS = {
  1: [
    { t: "看清题目要你干什么", c: "求「定义域」，白话就是：<strong>找出所有能代进这个式子、不会报错（算得出实数）的 $x$</strong>。式子由两部分相加，两边<strong>都必须合法</strong>！" },
    { t: "第一部分 $\\arcsin(1-x)$ 怎么限制？", c: "记住：$\\sin$ 永远算不出大于 $1$ 或小于 $-1$ 的数，所以反过来的 $\\arcsin(\\text{框})$ 括号里只能放 $[-1,1]$ 的数！<br>列出：$-1 \\le 1-x \\le 1$<br>→ 三边同时减 $1$：$-2 \\le -x \\le 0$<br>→ 三边同时乘 $-1$（<strong>不等号掉头！</strong>）：$2 \\ge x \\ge 0$，也就是 <strong>$0 \\le x \\le 2$</strong>（写成 $[0, 2]$）。" },
    { t: "第二部分 $\\lg\\dfrac{1+x}{1-x}$ 为什么要求 $\\gt 0$？又为什么剔除 $x=1$？", c: "• <strong>先认名字：</strong>$\\lg$ 后面的 $\\dfrac{1+x}{1-x}$ 叫做<strong>「真数」</strong>（$\\lg$ 就是以 $10$ 为底的对数）。<br>• <strong>为什么必须 $\\gt 0$？</strong>因为 $10$ 的任何次方（如 $10^2=100,\\;10^0=1,\\;10^{-3}=0.001$）永远是正数，永远得不到 $0$ 或负数，所以真数必须严格大于 $0$：$\\dfrac{1+x}{1-x} \\gt 0$。<br>• <strong>为什么 $x=1$ 必须剔除？</strong>把 $x=1$ 代进去，分母 $1-x = 1-1 = 0$！除数为 $0$ 直接报错，真数根本算不出来！（顺便一提，$x=-1$ 会让真数 $=0$，同样不行！）" },
    { t: "手把手解出 $\\dfrac{1+x}{1-x} \\gt 0$", c: "不会变式没关系，用<strong>「临界点 + 代数字」法</strong>最稳：<br>① 让分子 $=0$ 得 $x=-1$，让分母 $=0$ 得 $x=1$；<br>② 数轴被分成 3 段，各随便挑一个好算的数字代入检验正负：<br>　• $x \\lt -1$（代 $x=-2$）：$\\dfrac{1+(-2)}{1-(-2)} = \\dfrac{-1}{3} \\lt 0$（负数，✗）<br>　• $-1 \\lt x \\lt 1$（代 $x=0$）：$\\dfrac{1+0}{1-0} = 1 \\gt 0$（正数，✓）<br>　• $x \\gt 1$（代 $x=2$）：$\\dfrac{1+2}{1-2} = \\dfrac{3}{-1} = -3 \\lt 0$（负数，✗）<br>③ 所以第二部分的范围是 <strong>$-1 \\lt x \\lt 1$</strong>（写成 $(-1, 1)$）。" },
    { t: "最后一步：两边取「重叠部分（交集）」", c: "我们要找<strong>同时满足</strong> $0 \\le x \\le 2$ 和 $-1 \\lt x \\lt 1$ 的 $x$：<br>• 左边取更严格的（更大的）：$0$ 和 $-1$ 比，$0$ 更大；且第一部分允许 $x=0$、第二部分也允许 $x=0$，所以左端点写中括号 <strong>$[0$</strong>；<br>• 右边取更严格的（更小的）：$2$ 和 $1$ 比，$1$ 更小；但第二部分<strong>不让 $x=1$</strong>（分母为 $0$），所以右端点写小括号 <strong>$1)$</strong>。<br>合并答案就是 <strong>$[0, 1)$</strong>，选 <strong>B</strong>！" }
  ],
  2: [
    { t: "拆出全部 3 条“防报错红线”", c: "① 根号 $\\sqrt{4-x^2}$：根号里必须 $\\ge 0$；<br>② 对数 $\\ln(\\cos x)$：真数 $\\cos x$ 必须 $\\gt 0$；<br>③ $\\ln(\\cos x)$ 还在<strong>分母</strong>上：所以 $\\ln(\\cos x)\\neq 0 \\Rightarrow \\cos x \\neq 1$！" },
    { t: "逐条解出范围", c: "• $4-x^2 \\ge 0 \\Rightarrow x^2 \\le 4 \\Rightarrow -2 \\le x \\le 2$；<br>• $\\cos x \\gt 0$：记住 $\\frac{\\pi}{2}\\approx 1.57 \\lt 2$，所以在 $[-2,2]$ 里只有 $(-\\frac{\\pi}{2},\\frac{\\pi}{2})$ 这一段余弦是正的！<br>• $\\cos x \\neq 1$：在 $(-\\frac{\\pi}{2},\\frac{\\pi}{2})$ 里，只有 $x=0$ 会让 $\\cos 0 = 1$（从而 $\\ln 1 = 0$ 让分母为 $0$！），所以把 $x=0$ 挖掉。" },
    { t: "拼成最终区间", c: "把 $x=0$ 挖掉后就分成两半：<strong>$(-\\frac{\\pi}{2},0)\\cup(0,\\frac{\\pi}{2})$</strong>。" }
  ],
  3: [
    { t: "抓出两条限制", c: "① 分子有根号 $\\sqrt{x+1}$：必须 $x+1 \\ge 0 \\Rightarrow x \\ge -1$；<br>② 分母 $|x|+x-1$ 不能为 $0$：$|x|+x-1 \\neq 0$。" },
    { t: "绝对值分正负两半拆开看", c: "• 当 $-1 \\le x \\lt 0$ 时，$|x|=-x$，分母 $= -x + x - 1 = -1 \\neq 0$，<strong>永远不会报错，全部保留！</strong><br>• 当 $x \\ge 0$ 时，$|x|=x$，分母 $= 2x - 1 \\neq 0 \\Rightarrow x \\neq \\frac{1}{2}$。" },
    { t: "把 $x=\\frac{1}{2}$ 挖掉", c: "从 $[-1,+\\infty)$ 里挖掉 $\\frac{1}{2}$，得到 <strong>$[-1,\\frac{1}{2})\\cup(\\frac{1}{2},+\\infty)$</strong>，选 <strong>D</strong>。" }
  ],
  8: [
    { t: "把题目里的每一个 x 换成 1/x", c: "$$f\\!\\left(\\frac{1}{x}\\right) = \\frac{1+\\sqrt{1+\\frac{1}{x^2}}}{\\frac{1}{x}} = x\\left(1+\\sqrt{\\frac{x^2+1}{x^2}}\\right)$$" },
    { t: "最容易踩的坑：开根号一定要加绝对值！", c: "$\\sqrt{x^2} = |x|$（不能直接写成 $x$！），所以：<br>$$f\\!\\left(\\frac{1}{x}\\right) = x\\left(1+\\frac{\\sqrt{x^2+1}}{|x|}\\right) = x + \\frac{x}{|x|}\\sqrt{x^2+1}$$" },
    { t: "分 x>0 和 x<0 写出清晰结果", c: "• $x\\gt 0$ 时 $\\frac{x}{|x|}=1$，得 $x+\\sqrt{x^2+1}$；<br>• $x\\lt 0$ 时 $\\frac{x}{|x|}=-1$，得 $x-\\sqrt{x^2+1}$。" }
  ],
  23: [
    { t: "为什么不能直接把 x=0 代进去？", c: "因为 $x=0$ 在分母上！而且 $|x|$ 和 $a^{1/x}$ 在 $0$ 的<strong>左边（负极小数）和右边（正极小数）表现完全相反</strong>，必须分别算。" },
    { t: "先看 f(x) = |x|/x", c: "• 左侧代 $x=-0.001$：$\\frac{0.001}{-0.001} = -1$；<br>• 右侧代 $x=+0.001$：$\\frac{0.001}{+0.001} = +1$。<br>左右不相等 $\\Rightarrow$ 极限不存在。" },
    { t: "再看 g(x) = (1−a^(1/x)) / (1+a^(1/x))（a>1）", c: "• <strong>左侧 $x\\to 0^-$：</strong>$1/x\\to -\\infty$，因为 $a\\gt 1$，所以 $a^{-\\infty}=0$！代入得 $\\frac{1-0}{1+0} = 1$。<br>• <strong>右侧 $x\\to 0^+$：</strong>$1/x\\to +\\infty$，所以 $a^{1/x}\\to +\\infty$！这时候不能写 $\\frac{1-\\infty}{1+\\infty}$，先上下同除以 $a^{1/x}$：$$\\frac{\\frac{1}{a^{1/x}}-1}{\\frac{1}{a^{1/x}}+1} = \\frac{0-1}{0+1} = -1$$左右不相等 $\\Rightarrow$ 极限不存在！（点下方按钮可去「图像实验室」亲眼看！）" }
  ],
  31: [
    { t: "先认清楚极限类型", c: "代 $x=-1000$ 感受一下：括号里 $\\sqrt{1000^2+100}+(-1000) \\approx 1000-1000$，是“$\\infty-\\infty$”型，不能直接猜 $0$！" },
    { t: "用平方差公式有理化", c: "乘以 $\\sqrt{x^2+100}-x$ 再除以它，括号变成：$$\\frac{(x^2+100)-x^2}{\\sqrt{x^2+100}-x} = \\frac{100}{\\sqrt{x^2+100}-x}$$乘上外面的 $x$ 得 $\\dfrac{100x}{\\sqrt{x^2+100}-x}$。" },
    { t: "致命细节：x→−∞ 时 √(x²) = −x！", c: "因为 $x$ 是负数，所以 $\\sqrt{x^2+100} = -x\\sqrt{1+\\frac{100}{x^2}}$！<br>分母变成 $-x\\sqrt{1+\\frac{100}{x^2}}-x = -x\\left(\\sqrt{1+\\frac{100}{x^2}}+1\\right)$。<br>上下约掉 $x$，得 $\\dfrac{100}{-(\\sqrt{1+0}+1)} = \\dfrac{100}{-2} = -50$！" }
  ],
  37: [
    { t: "先判断是什么类型", c: "代 $x\\to 0$：底数 $\\frac{1+e^0}{2}=\\frac{1+1}{2}=1$；指数 $\\cot 0 = \\frac{\\cos 0}{\\sin 0}=\\frac{1}{0}=\\infty$。<br>确认是 <strong>$1^\\infty$ 型</strong>！" },
    { t: "套 $1^\\infty$ 万能公式：e^[ (底数−1) × 指数 ]", c: "先只算指数 $A$：$$A = \\lim_{x\\to 0}\\left(\\frac{1+e^x}{2}-1\\right)\\cdot\\cot x = \\lim_{x\\to 0}\\frac{e^x-1}{2}\\cdot\\frac{\\cos x}{\\sin x}$$" },
    { t: "等价无穷小秒算", c: "当 $x\\to 0$ 时，$e^x-1\\sim x$、$\\sin x\\sim x$、$\\cos x\\to 1$，所以 $$A = \\lim_{x\\to 0}\\frac{x}{2}\\cdot\\frac{1}{x} = \\frac{1}{2}$$最后套回 $e^A$ 得到 <strong>$e^{1/2}=\\sqrt{e}$</strong>！" }
  ],
  47: [
    { t: "先定型", c: "代 $x=1$：第一项 $\\frac{1}{0}=\\infty$，第二项 $\\frac{1}{\\ln 1}=\\frac{1}{0}=\\infty$，属于“$\\infty-\\infty$”型。" },
    { t: "通分变成 0/0 型", c: "通分：$\\dfrac{x\\ln x - (x-1)}{(x-1)\\ln x} = \\dfrac{x\\ln x - x + 1}{(x-1)\\ln x}$。再代 $x=1$ 得 $\\frac{0}{0}$，符合洛必达法则！" },
    { t: "第一次洛必达（上下各自求导）", c: "• 分子导数：$(x\\ln x)' - 1 = (1\\cdot\\ln x + x\\cdot\\frac{1}{x}) - 1 = \\ln x$；<br>• 分母导数：$(x-1)'\\ln x + (x-1)\\frac{1}{x} = \\ln x + \\frac{x-1}{x}$。<br>上下同乘 $x$ 整理得 $\\dfrac{x\\ln x}{x\\ln x + x - 1}$（代 $x=1$ 还是 $\\frac{0}{0}$！）。" },
    { t: "第二次洛必达出答案", c: "• 分子导数：$\\ln x + 1$；<br>• 分母导数：$\\ln x + 1 + 1 = \\ln x + 2$。<br>把 $x=1$（$\\ln 1 = 0$）代进去：$\\dfrac{0+1}{0+2} = \\mathbf{\\dfrac{1}{2}}$！" }
  ],
  56: [
    { t: "看懂题目在说什么", c: "代 $x=0$：底数 $e^0+0+0=1$，指数 $1/0=\\infty$，又是 <strong>$1^\\infty$ 型</strong>！<br>而极限等于 $1 = e^0$，说明指数部分算出来必须等于 <strong>$0$</strong>！" },
    { t: "套 $1^\\infty$ 万能公式", c: "要求 $\\lim\\limits_{x\\to 0}\\dfrac{e^x + ax^2 + bx - 1}{x^2} = 0$。" },
    { t: "把 e^x 展开成多项式抵消", c: "背过 $e^x = 1 + x + \\frac{1}{2}x^2 + o(x^2)$，代进分子：$$(1 + x + \\tfrac{1}{2}x^2) + ax^2 + bx - 1 = (1+b)x + (a+\\tfrac{1}{2})x^2 + o(x^2)$$" },
    { t: "让 x 的一次项和二次项都归零", c: "除以 $x^2$ 后要是 $0$，分子里的 $x$ 项和 $x^2$ 项系数都必须为 $0$：<br>• $1+b=0 \\Rightarrow b=-1$；<br>• $a+\\frac{1}{2}=0 \\Rightarrow a=-\\frac{1}{2}$！选 <strong>B</strong>。" }
  ],
  86: [
    { t: "对齐分段区间，先把 h(x)=f(x)+g(x) 写清楚", c: "$f(x)$ 在 $0$ 分段，$g(x)$ 在 $-1$ 和 $0$ 分段，所以把数轴切成 3 段相加：<br>• <strong>$x \\le -1$：</strong>$f=-1,\\;g=2-ax \\Rightarrow h = 1-ax$；<br>• <strong>$-1 \\lt x \\lt 0$：</strong>$f=-1,\\;g=x \\Rightarrow h = x-1$；<br>• <strong>$x \\ge 0$：</strong>$f=1,\\;g=x-b \\Rightarrow h = x-b+1$。" },
    { t: "在分界点 x = −1 接上（左 = 右）", c: "左边把 $x=-1$ 代进 $1-ax$ 得 $1+a$；<br>右边把 $x=-1$ 代进 $x-1$ 得 $-2$。<br>令它们相等：$1+a = -2 \\Rightarrow$ <strong>$a = -3$</strong>！" },
    { t: "在分界点 x = 0 接上（左 = 右）", c: "左边把 $x=0$ 代进 $x-1$ 得 $-1$；<br>右边把 $x=0$ 代进 $x-b+1$ 得 $1-b$。<br>令它们相等：$-1 = 1-b \\Rightarrow$ <strong>$b = 2$</strong>！选 <strong>D</strong>。" }
  ],
  90: [
    { t: "找出所有会让分式“报错”的可疑点", c: "① 指数分母 $x-1=0 \\Rightarrow x=1$；<br>② 总分母 $e^{\\frac{x}{x-1}}-1=0 \\Rightarrow \\frac{x}{x-1}=0 \\Rightarrow x=0$。<br>只有 $x=0$ 和 $x=1$ 两个可疑点！" },
    { t: "先判断 x = 0", c: "当 $x\\to 0$ 时，$\\frac{x}{x-1}\\to 0 \\Rightarrow e^{\\frac{x}{x-1}}-1\\to 0$，于是 $f(x)=\\frac{1}{0}\\to\\infty$！<br>飞向无穷大 $\\Rightarrow$ <strong>第二类无穷间断点</strong>。" },
    { t: "再拆左右判断 x = 1", c: "• <strong>$x\\to 1^-$（代 $0.999$）：</strong>$\\frac{0.999}{-0.001}\\approx -999\\to -\\infty \\Rightarrow e^{-\\infty}=0 \\Rightarrow f(1^-)=\\frac{1}{0-1}=-1$；<br>• <strong>$x\\to 1^+$（代 $1.001$）：</strong>$\\frac{1.001}{+0.001}\\approx +1001\\to +\\infty \\Rightarrow e^{+\\infty}=+\\infty \\Rightarrow f(1^+)=\\frac{1}{+\\infty}=0$。<br>左右极限都是<strong>有限数</strong>但不相等 $\\Rightarrow$ <strong>第一类跳跃间断点</strong>！选 <strong>D</strong>。（强烈建议点下方去「图像实验室」亲眼看！）" }
  ],
  97: [
    { t: "看清变量是谁：求极限时 x 固定、n → ∞！", c: "所以分类讨论的关键是看 <strong>$|x|$ 比 $1$ 小、等于 $1$、还是比 $1$ 大</strong>！" },
    { t: "三种情况分别算出 f(x)", c: "• <strong>$|x|\\lt 1$：</strong>比如 $0.5^{2n}\\to 0$，代入得 $\\frac{1-0}{1+0}\\cdot x = x$；<br>• <strong>$|x|=1$：</strong>$1^{2n}\\equiv 1$，代入得 $\\frac{1-1}{1+1}\\cdot x = 0$；<br>• <strong>$|x|\\gt 1$：</strong>比如 $2^{2n}\\to +\\infty$，上下同除 $x^{2n}$ 得 $\\frac{0-1}{0+1}\\cdot x = -x$。" },
    { t: "检查分界点 x = ±1 的左右极限", c: "• $x=1$：左段 $y=x$ 趋于 $1$，右段 $y=-x$ 趋于 $-1$（函数值 $0$）→ <strong>跳跃间断点</strong>；<br>• $x=-1$：左段 $y=-x$ 趋于 $-(-1)=1$，右段 $y=x$ 趋于 $-1$（函数值 $0$）→ <strong>跳跃间断点</strong>！" }
  ],
  101: [
    { t: "把要证的等式移到同一边变成“= 0”", c: "要证 $f(\\xi)=\\xi$，移项就是 $f(\\xi)-\\xi=0$。" },
    { t: "把 ξ 换成 x，造辅助函数 F(x)", c: "令 $F(x) = f(x) - x$。因为 $f(x)$ 和 $x$ 都连续，所以 $F(x)$ 在 $[a,b]$ 上连续。" },
    { t: "验证一头负、一头正", c: "• $F(a)=f(a)-a \\lt 0$（题目给了 $f(a)\\lt a$）；<br>• $F(b)=f(b)-b \\gt 0$（题目给了 $f(b)\\gt b$）。<br>连续曲线从下面跑到上面，中间必然至少穿过 $x$ 轴一次，所以存在 $\\xi\\in(a,b)$ 使 $F(\\xi)=0$，即 $f(\\xi)=\\xi$！" }
  ],
  102: [
    { t: "重要习惯：先把分母乘过去！", c: "要证 $f(\\xi)=\\frac{\\lambda}{\\xi^2}$，先两边乘 $\\xi^2$ 移项成 $\\xi^2 f(\\xi)-\\lambda=0$！（不去分母的话，$x=0$ 处没法代入！）" },
    { t: "构造辅助函数并算两端符号", c: "令 $F(x) = x^2 f(x) - \\lambda$（在 $[0,1]$ 上连续）：<br>• $F(0) = 0^2\\cdot f(0) - \\lambda = -\\lambda \\lt 0$（因为 $\\lambda\\in(0,1)$）；<br>• $F(1) = 1^2\\cdot f(1) - \\lambda = 1 - \\lambda \\gt 0$（因为 $f(1)=1,\\;\\lambda\\lt 1$）。" },
    { t: "用零点定理收尾", c: "由零点定理知存在 $\\xi\\in(0,1)$ 使 $\\xi^2 f(\\xi)=\\lambda$，因为 $\\xi\\gt 0$，除回去就得到 $f(\\xi)=\\frac{\\lambda}{\\xi^2}$！" }
  ]
};
window.CH1_TUTOR_STEPS = { ...window.TUTOR_STEPS };
