// 高等数学习题精选精解（专科版）第二版 · 第三章 积分学 · 第三节 二重积分
// 完整 3 大核心内容 + 8 个题型（题型46–53）+ 40 道习题精解（[204]–[243]，全部经 SymPy / 数值积分核验）

window.CHAPTER_PARTS = window.CHAPTER_PARTS || {};
window.CHAPTER_PARTS["ch3c"] = {
  chapterId: 3,
  chapterTitle: "第三章 积分学",
  chapterShort: "积分学",
  pages: "P77–P124",
  sections: [
    { id: 3, name: "第三节 二重积分", short: "三·二重积分", pages: "P115–P124" }
  ],
  types: [
    { id: 201, sec: 3, name: "有关二重积分概念的问题" },
    { id: 202, sec: 3, name: "利用重积分性质讨论" },
    { id: 203, sec: 3, name: "在直角坐标系下计算二重积分" },
    { id: 204, sec: 3, name: "利用对称性计算二重积分" },
    { id: 205, sec: 3, name: "在直角坐标系下改变积分次序" },
    { id: 206, sec: 3, name: "改变积分次序计算二重积分的值" },
    { id: 207, sec: 3, name: "在极坐标系下计算二重积分" },
    { id: 208, sec: 3, name: "在极坐标系下改变积分次序" }
  ],
  notes: [
    {
      sec: 3,
      title: "第三节 二重积分 · 一、二重积分的概念与性质",
      subtitle: "教材 P115",
      html: `
        <div class="note-callout">
          <strong>概念定义：</strong>函数 $f(x,y)$ 在二维有界闭区域 $D$ 上的二重积分是和式的极限：
          $$\\iint\\limits_D f(x,y)\\,\\mathrm{d}x\\,\\mathrm{d}y = \\lim_{\\lambda\\to 0}\\sum_{i=1}^{n} f(\\xi_i,\\eta_i)\\,\\Delta\\sigma_i,$$
          其中 $\\Delta\\sigma_i$ 为子区域 $\\sigma_i$ 的面积，$(\\xi_i,\\eta_i)\\in\\sigma_i$，$\\lambda$ 为各子区域直径的最大值。若 $f(x,y)$ 在 $D$ 上连续，则二重积分必存在。<strong>几何意义：</strong>当 $f(x,y)\\ge 0$ 时，表示以 $D$ 为底、$z=f(x,y)$ 为曲顶的曲顶柱体体积；特别地，$\\iint\\limits_D 1\\,\\mathrm{d}\\sigma = S_D$（区域 $D$ 的面积）。
        </div>
        <table class="formula-table">
          <thead><tr><th>性质</th><th>核心公式</th><th>说明与考场用法</th></tr></thead>
          <tbody>
            <tr><td>性质 1（数乘）</td><td>$\\iint\\limits_D kf(x,y)\\,\\mathrm{d}\\sigma = k\\iint\\limits_D f(x,y)\\,\\mathrm{d}\\sigma$</td><td>$k$ 为常数可提出积分号；<strong>定积分/二重积分结果是常数！</strong></td></tr>
            <tr><td>性质 2（线性）</td><td>$\\iint\\limits_D [f_1\\pm f_2]\\,\\mathrm{d}\\sigma = \\iint\\limits_D f_1\\,\\mathrm{d}\\sigma \\pm \\iint\\limits_D f_2\\,\\mathrm{d}\\sigma$</td><td>可拆项分别用对称性或换序计算</td></tr>
            <tr><td>性质 3（区域可加性）</td><td>$\\iint\\limits_D f\\,\\mathrm{d}\\sigma = \\iint\\limits_{D_1} f\\,\\mathrm{d}\\sigma + \\iint\\limits_{D_2} f\\,\\mathrm{d}\\sigma$</td><td>$D=D_1\\cup D_2$（内部不重叠），用于分段区域/去绝对值</td></tr>
            <tr><td>性质 4（保号性）</td><td>若 $D$ 上 $f(x,y)\\le \\varphi(x,y)$，则 <span class="cloze">$\\iint\\limits_D f\\,\\mathrm{d}\\sigma \\le \\iint\\limits_D \\varphi\\,\\mathrm{d}\\sigma$</span></td><td><strong>比较二重积分大小</strong>的第一武器</td></tr>
            <tr><td>性质 5（估值定理）</td><td><span class="cloze">$m\\sigma \\le \\iint\\limits_D f(x,y)\\,\\mathrm{d}\\sigma \\le M\\sigma$</span></td><td>$m,M$ 为 $f$ 在 $D$ 上最值，$\\sigma$ 为面积</td></tr>
            <tr><td>性质 6（中值定理）</td><td><span class="cloze">$\\iint\\limits_D f(x,y)\\,\\mathrm{d}\\sigma = f(\\xi,\\eta)\\sigma$</span></td><td>$f$ 连续时至少存在一点 $(\\xi,\\eta)\\in D$</td></tr>
          </tbody>
        </table>
      `
    },
    {
      sec: 3,
      title: "第三节 二重积分 · 二、利用直角坐标计算与对称性",
      subtitle: "教材 P116–P117",
      html: `
        <div class="formula-grid">
          <div class="formula-item">
            <h4>X 型区域（先 $y$ 后 $x$）</h4>
            <p>$D:\\begin{cases} a\\le x\\le b, \\\\ \\varphi_1(x)\\le y\\le \\varphi_2(x) \\end{cases}$</p>
            <p><span class="cloze">$\\iint\\limits_D f(x,y)\\,\\mathrm{d}x\\,\\mathrm{d}y = \\int_a^b \\mathrm{d}x \\int_{\\varphi_1(x)}^{\\varphi_2(x)} f(x,y)\\,\\mathrm{d}y$</span></p>
            <p>穿线方向：<strong>平行 $y$ 轴从下往上穿</strong>（下穿入 $\\varphi_1$，上穿出 $\\varphi_2$）。</p>
          </div>
          <div class="formula-item">
            <h4>Y 型区域（先 $x$ 后 $y$）</h4>
            <p>$D:\\begin{cases} c\\le y\\le d, \\\\ \\psi_1(y)\\le x\\le \\psi_2(y) \\end{cases}$</p>
            <p><span class="cloze">$\\iint\\limits_D f(x,y)\\,\\mathrm{d}x\\,\\mathrm{d}y = \\int_c^d \\mathrm{d}y \\int_{\\psi_1(y)}^{\\psi_2(y)} f(x,y)\\,\\mathrm{d}x$</span></p>
            <p>穿线方向：<strong>平行 $x$ 轴从左往右穿</strong>（左穿入 $\\psi_1$，右穿出 $\\psi_2$）。</p>
          </div>
        </div>
        <div class="note-callout">
          <strong>三大对称性秒杀法则：</strong><br>
          ① <strong>普通对称性：</strong>若 $D$ 关于 $y$ 轴对称（$x\\to -x$ 不变），则 $f$ 关于 $x$ 为<strong>奇函数</strong>时积分为 <span class="cloze">$0$</span>，为<strong>偶函数</strong>时等于右半区域 $D_1$ 的 <span class="cloze">$2$ 倍</span>；关于 $x$ 轴对称同理（看 $y$ 的奇偶性）。<br>
          ② <strong>轮换对称性：</strong>若把 $x$ 与 $y$ 互换后区域 $D$ 不变，则 <span class="cloze">$\\iint\\limits_D f(x,y)\\,\\mathrm{d}\\sigma = \\iint\\limits_D f(y,x)\\,\\mathrm{d}\\sigma$</span>，故 $\\iint\\limits_D (x-y)\\,\\mathrm{d}\\sigma = 0$，$\\iint\\limits_D x^2\\,\\mathrm{d}\\sigma = \\iint\\limits_D y^2\\,\\mathrm{d}\\sigma = \\frac{1}{2}\\iint\\limits_D (x^2+y^2)\\,\\mathrm{d}\\sigma$。<br>
          ③ <strong>无初等原函数必换序：</strong>遇到 $\\int e^{x^2}\\mathrm{d}x,\\int e^{y^2}\\mathrm{d}y,\\int \\sin(y^2)\\mathrm{d}y,\\int \\cos(y^2)\\mathrm{d}y,\\int \\frac{\\sin x}{x}\\mathrm{d}x,\\int \\frac{\\tan x}{x}\\mathrm{d}x,\\int e^{y/x}\\mathrm{d}x$，立即<strong>画图交换积分次序</strong>！
        </div>
      `
    },
    {
      sec: 3,
      title: "第三节 二重积分 · 三、利用极坐标计算二重积分",
      subtitle: "教材 P120–P121",
      html: `
        <div class="note-callout">
          <strong>坐标变换公式：</strong>$x = r\\cos\\theta,\\; y = r\\sin\\theta,\\; x^2+y^2 = r^2$，面积元素 <span class="cloze">$\\mathrm{d}\\sigma = \\mathrm{d}x\\,\\mathrm{d}y = r\\,\\mathrm{d}r\\,\\mathrm{d}\\theta$</span>（<strong>千万别漏乘那个 $r$！</strong>）。
        </div>
        <table class="formula-table">
          <thead><tr><th>区域类型</th><th>极坐标范围</th><th>累次积分公式</th></tr></thead>
          <tbody>
            <tr><td>极点 $O$ 在 $D$ 外</td><td>$\\alpha\\le\\theta\\le\\beta,\\; r_1(\\theta)\\le r\\le r_2(\\theta)$</td><td>$\\int_\\alpha^\\beta \\mathrm{d}\\theta \\int_{r_1(\\theta)}^{r_2(\\theta)} f(r\\cos\\theta,r\\sin\\theta)\\,r\\,\\mathrm{d}r$</td></tr>
            <tr><td>极点 $O$ 在边界（曲边扇形）</td><td>$\\alpha\\le\\theta\\le\\beta,\\; 0\\le r\\le r(\\theta)$</td><td>$\\int_\\alpha^\\beta \\mathrm{d}\\theta \\int_0^{r(\\theta)} f(r\\cos\\theta,r\\sin\\theta)\\,r\\,\\mathrm{d}r$</td></tr>
            <tr><td>极点 $O$ 在 $D$ 内部</td><td>$0\\le\\theta\\le 2\\pi,\\; 0\\le r\\le r(\\theta)$</td><td>$\\int_0^{2\\pi} \\mathrm{d}\\theta \\int_0^{r(\\theta)} f(r\\cos\\theta,r\\sin\\theta)\\,r\\,\\mathrm{d}r$</td></tr>
          </tbody>
        </table>
        <div class="formula-grid">
          <div class="formula-item">
            <h4>常见边界的极坐标方程</h4>
            <p>• 圆心在原点 $x^2+y^2=a^2 \\iff$ <span class="cloze">$r=a$</span></p>
            <p>• 右偏心圆 $x^2+y^2=2ax \\iff$ <span class="cloze">$r=2a\\cos\\theta$</span>（$\\theta\\in[-\\frac{\\pi}{2},\\frac{\\pi}{2}]$）</p>
            <p>• 上偏心圆 $x^2+y^2=2by \\iff$ <span class="cloze">$r=2b\\sin\\theta$</span>（$\\theta\\in[0,\\pi]$）</p>
          </div>
          <div class="formula-item">
            <h4>直线边界的极坐标方程</h4>
            <p>• 过原点直线 $y=kx \\iff$ <span class="cloze">$\\theta=\\arctan k$</span></p>
            <p>• 竖直线 $x=a \\iff$ <span class="cloze">$r=\\dfrac{a}{\\cos\\theta}$</span></p>
            <p>• 水平线 $y=b \\iff$ <span class="cloze">$r=\\dfrac{b}{\\sin\\theta}$</span>；斜线 $x+y=1 \\iff r=\\dfrac{1}{\\cos\\theta+\\sin\\theta}$</p>
          </div>
        </div>
      `
    }
  ],
  knowledgeCards: [
    {
      id: "ch3c_xy_region",
      title: "X 型区域 vs Y 型区域（穿线法三步定限）",
      keywords: ["X型", "Y型", "直角坐标", "累次积分", "区域", "围成"],
      summary: "外层永远写常数，内层写曲线；下/左写下限，上/右写上限",
      html: `
        <p><strong>① 什么是 X 型 / Y 型？</strong><br>
        • <strong>X 型（先 $y$ 后 $x$）：</strong>在区域内画一条<strong>竖直线</strong>穿过 $D$，如果只从一条下边界进、一条上边界出，就是 X 型。先固定 $x\\in[a,b]$，再写 $y\\in[\\varphi_1(x),\\varphi_2(x)]$。<br>
        • <strong>Y 型（先 $x$ 后 $y$）：</strong>在区域内画一条<strong>水平线</strong>穿过 $D$，只从一条左边界进、一条右边界出，就是 Y 型。先固定 $y\\in[c,d]$，再写 $x\\in[\\psi_1(y),\\psi_2(y)]$。</p>
        <p><strong>② 铁律口诀：</strong><strong>外层限一定是数字（常数），内层限才可以含外层变量！</strong>如果穿线时上下（或左右）边界“换了一条线”，就必须在转折点处把区域拆成两块相加。</p>
        <div class="kc-example">例：三角形顶点 $(0,0),(1,1),(0,1)$。若选 X 型：$0\\le x\\le 1,\\; x\\le y\\le 1$；若选 Y 型：$0\\le y\\le 1,\\; 0\\le x\\le y$。选哪种看被积函数谁更好积！</div>
      `
    },
    {
      id: "ch3c_swap_order",
      title: "交换积分次序（四步万能流程）",
      keywords: ["交换积分次序", "改变积分次序", "次序", "\\mathrm{d}y\\int", "\\mathrm{d}x\\int"],
      summary: "读不等式 → 画草图 → 找交点确定外层新范围 → 换方向重新穿线",
      html: `
        <p><strong>为什么要换？</strong>很多函数对某个变量<strong>根本积不出来</strong>（比如 $\\int e^{x^2}\\,\\mathrm{d}x$、$\\int \\cos(y^2)\\,\\mathrm{d}y$、$\\int \\frac{\\tan x}{x}\\,\\mathrm{d}x$、$\\int \\sqrt{x^3+1}\\,\\mathrm{d}x$），换个顺序先积另一个变量，往往立刻冒出 $x$ 或 $y$ 来帮你凑微分！</p>
        <p><strong>四步模板：</strong><br>
        ① <strong>抄不等式：</strong>把原来的上下限翻译成 $a\\le x\\le b,\\;\\varphi_1(x)\\le y\\le\\varphi_2(x)$；<br>
        ② <strong>画图标交点：</strong>画出所有边界曲线，求出交点坐标，涂阴影；<br>
        ③ <strong>定新外层：</strong>找阴影在另一根轴上的最小和最大坐标；<br>
        ④ <strong>重新穿线：</strong>X 型改水平线从左往右穿，反解出 $x=\\psi(y)$（<strong>特别注意 $\\arcsin y$ 的取值范围！</strong>在 $[\\frac{\\pi}{2},\\pi]$ 上，$x=\\pi-\\arcsin y$ 而不是 $\\arcsin y$！）。</p>
        <div class="kc-example">检验秘籍：新旧两个积分区域必须<strong>一模一样</strong>，可以随便取一个点（如交点中点）代入两边不等式核对！</div>
      `
    },
    {
      id: "ch3c_polar",
      title: "极坐标计算二重积分（面积元素必乘 r！）",
      keywords: ["极坐标", "r\\cos", "r\\sin", "\\mathrm{d}r", "\\mathrm{d}\\theta", "\\rho"],
      summary: "看到 x²+y²、圆、扇形、环形立刻转极坐标，核心铁律 dxdy = r dr dθ",
      html: `
        <p><strong>① 什么时候转极坐标？</strong><br>
        只要<strong>积分区域边界含圆弧/扇形/过原点射线</strong>，或者<strong>被积函数含 $x^2+y^2,\\;\\sqrt{x^2+y^2},\\;\\frac{y}{x}$</strong>，优先转极坐标！</p>
        <p><strong>② 替换四件套：</strong><br>
        $x = r\\cos\\theta$，$y = r\\sin\\theta$，$x^2+y^2 = r^2$，<strong>$\\mathrm{d}x\\,\\mathrm{d}y = r\\,\\mathrm{d}r\\,\\mathrm{d}\\theta$</strong>（忘乘这个 $r$ 是考场头号丢分点！）。</p>
        <p><strong>③ 定限方法：</strong><br>
        • $\\theta$：从原点出发像雷达扫针一样，<strong>逆时针</strong>从起始角扫到终止角；<br>
        • $r$：沿每个固定角度 $\\theta$ 从原点向外射一条射线，<strong>先撞到的曲线作下限，后撞到的作上限</strong>（极点在区域内或边界上则下限为 $0$）。</p>
        <div class="kc-example">直线换极坐标速查：$x=a \\Rightarrow r=\\frac{a}{\\cos\\theta}$；$y=b \\Rightarrow r=\\frac{b}{\\sin\\theta}$；$x+y=1 \\Rightarrow r=\\frac{1}{\\cos\\theta+\\sin\\theta}$。</div>
      `
    },
    {
      id: "ch3c_polar_circle",
      title: "偏心圆的极坐标方程（r = 2a cos θ / 2b sin θ）",
      keywords: ["x^2+y^2=2", "(x-1)^2", "(y-1)^2", "2\\cos", "2\\sin"],
      summary: "圆心在 x 轴正半轴过原点用 cos θ，在 y 轴正半轴过原点用 sin θ",
      html: `
        <p>把 $x=r\\cos\\theta,\\;y=r\\sin\\theta$ 代入圆方程并约去一个 $r$ 就能瞬间得到：</p>
        <p>• $x^2+y^2 = 2ax \\iff (x-a)^2+y^2=a^2 \\implies$ <strong>$r = 2a\\cos\\theta$</strong>（圆心 $(a,0)$，半径 $a$，$\\theta\\in[-\\frac{\\pi}{2},\\frac{\\pi}{2}]$）；</p>
        <p>• $x^2+y^2 = 2by \\iff x^2+(y-b)^2=b^2 \\implies$ <strong>$r = 2b\\sin\\theta$</strong>（圆心 $(0,b)$，半径 $b$，$\\theta\\in[0,\\pi]$）。</p>
        <div class="kc-example">高频交点：圆 $x^2+y^2=2x$ 与 $x^2+y^2=2y$ 交于 $(0,0)$ 和 $(1,1)$，角平分线是 $\\theta=\\frac{\\pi}{4}$。记住 $0\\le\\theta\\lt \\frac{\\pi}{4}$ 时 $\\sin\\theta\\lt \\cos\\theta$（所以 $2\\sin\\theta$ 在里面！）；$\\frac{\\pi}{4}\\lt \\theta\\le\\frac{\\pi}{2}$ 时 $\\cos\\theta\\lt \\sin\\theta$（所以 $2\\cos\\theta$ 在里面！）。</div>
      `
    },
    {
      id: "ch3c_symmetry",
      title: "二重积分的奇偶对称性与轮换对称性",
      keywords: ["对称", "奇函数", "偶函数", "轮换", "关于", "x=0"],
      summary: "区域对称先砍奇项为 0、偶项乘 2；x 与 y 可互换时直接做平均",
      html: `
        <p><strong>① 普通对称性（“偶倍奇零”）：</strong><br>
        • 若 $D$ 关于 <strong>$y$ 轴对称</strong>（即 $(x,y)\\in D \\iff (-x,y)\\in D$）：看 $f$ 关于 <strong>$x$</strong> 的奇偶性——奇函数得 $0$，偶函数等于右半边 $2$ 倍；<br>
        • 若 $D$ 关于 <strong>$x$ 轴对称</strong>：看 $f$ 关于 <strong>$y$</strong> 的奇偶性——奇函数得 $0$，偶函数等于上半边 $2$ 倍；<br>
        • <strong>⚠️ 易错陷阱：</strong>如果 $D$ 关于 $y$ 轴对称，$f(-x,y)=-f(x,y)$（关于 $x$ 为奇）才得 $0$；关于 $x$ 和 $y$ 都对称时，$xy$ 单独拿出来也是 $0$，<strong>但 $\\iint_D f(x,y)=4\\iint_{D_1}f$ 必须同时关于 $x$ 和 $y$ 都为偶函数才成立！</strong></p>
        <p><strong>② 轮换对称性：</strong><br>
        若把 $x,y$ 互换后区域 $D$ 不变（如 $x^2+y^2\\le 1$、$[0,1]^2$、$|x|+|y|\\le a$、由 $xy=c$ 与 $y=kx,y=x/k$ 围成的区域），则 $\\iint_D f(x,y)\\,\\mathrm{d}\\sigma = \\iint_D f(y,x)\\,\\mathrm{d}\\sigma$。特别地，$\\iint_D (x-y)\\,\\mathrm{d}\\sigma = 0$，且 $\\iint_D \\sqrt[3]{x-y}\\,\\mathrm{d}\\sigma = 0$。</p>
      `
    },
    {
      id: "ch3c_compare",
      title: "比较二重积分大小（保号性与基本不等式）",
      keywords: ["保号性", "大小", "比较", "估值", "中值定理"],
      summary: "同区域比被积函数（可用不等式或单调性）；同函数比区域（画图拆重叠）",
      html: `
        <p><strong>两类常考题型：</strong><br>
        • <strong>同区域 $D$，不同被积函数：</strong>在 $D$ 上直接比较被积函数大小！常用不等式：当 $0\\lt u\\lt \\frac{\\pi}{2}$ 时，<strong>$1-\\cos u \\lt \\sin u \\lt u \\lt \\tan u$</strong>；当 $0\\lt r\\lt 1$ 时，<strong>$r^4\\lt r^2\\lt r\\lt 1$</strong>，配合 $\\cos$ 递减性直接秒判。<br>
        • <strong>同被积函数，不同区域 $D_i$：</strong>画出各区域，先看对称区域相消为 $0$，再看多出来的那块区域上被积函数是正还是负！</p>
      `
    }
  ],
  tutorSteps: {
    204: [
      { t: "第 1 步：把抽象积分设成常数", c: "题目里的 $\\iint_D f(x,y)\\,\\mathrm{d}x\\,\\mathrm{d}y$ 看起来吓人，其实它算完就是一个<strong>固定数字</strong>！设它为 $A$，原等式立刻变成：$f(x,y) = y\\sqrt{1-x^2} + Ax$。" },
      { t: "第 2 步：利用对称性把 $A$ 算出来", c: "把 $f(x,y)$ 代回 $A=\\iint_D f(x,y)\\,\\mathrm{d}x\\,\\mathrm{d}y$。区域 $D:x^2+y^2\\le 1,\\,y\\ge 0$ 关于 $y$ 轴对称，所以 $\\iint_D Ax\\,\\mathrm{d}x\\,\\mathrm{d}y = 0$（奇函数秒杀！）。剩下的部分直接算出：$A = \\int_{-1}^{1}\\sqrt{1-x^2}\\,\\mathrm{d}x\\int_0^{\\sqrt{1-x^2}}y\\,\\mathrm{d}y = \\frac{1}{2}\\int_{-1}^{1}(1-x^2)^{3/2}\\,\\mathrm{d}x = \\frac{3\\pi}{16}$。" },
      { t: "第 3 步：代入目标积分再次用对称性", c: "要求 $\\iint_D x f(x,y)\\,\\mathrm{d}x\\,\\mathrm{d}y = \\iint_D xy\\sqrt{1-x^2}\\,\\mathrm{d}x\\,\\mathrm{d}y + A\\iint_D x^2\\,\\mathrm{d}x\\,\\mathrm{d}y$。第一项对 $x$ 是奇函数直接为 $0$！第二项转极坐标得 $\\iint_D x^2\\,\\mathrm{d}x\\,\\mathrm{d}y = \\frac{\\pi}{8}$。" },
      { t: "第 4 步：相乘收官", c: "最终结果 $= A\\cdot\\frac{\\pi}{8} = \\frac{3\\pi}{16}\\cdot\\frac{\\pi}{8} = \\frac{3\\pi^2}{128}$。记住：<strong>遇到方程里嵌着定积分/二重积分，第一秒先把它设为常数 $A$！</strong>" }
    ],
    207: [
      { t: "第 1 步：先看正方形 $D_1$", c: "$D_1=[0,1]\\times[0,1]$ 关于直线 $y=x$ 对称，而被积函数 $f(x,y)=\\sqrt[3]{x-y}$ 满足 $f(y,x)=-f(x,y)$（反对称！），所以 $J_1=0$。" },
      { t: "第 2 步：给 $D_2,D_3$ 做“消消乐”", c: "注意到在 $[0,1]$ 上 $x^2\\le x\\le\\sqrt{x}$。$D_2$ 里有一块对称区 $\\{x^2\\le y\\le\\sqrt{x}\\}$，上面积分也是 $0$！多出来的部分是 $\\{0\\le y\\lt x^2\\}$，那里的点全在 $y=x$ 下方（$x\\gt y$），被积函数恒为正，所以 $J_2\\gt 0$！" },
      { t: "第 3 步：同样判断 $D_3$", c: "$D_3=\\{x^2\\le y\\le 1\\}$ 扣掉中间对称区后，多出来的是 $\\{\\sqrt{x}\\lt y\\le 1\\}$，全在 $y=x$ 上方（$x\\lt y$），被积函数恒为负，所以 $J_3\\lt 0$！" },
      { t: "第 4 步：排大小选答案", c: "所以 $J_3 \\lt J_1(=0) \\lt J_2$，果断选 <strong>B</strong>。" }
    ],
    215: [
      { t: "第 1 步：先积 $y$ 把参数曲线留给外层", c: "摆线一拱在 $x\\in[0,2\\pi]$ 上始终有 $y\\ge 0$。写成先 $y$ 后 $x$ 的累次积分：$\\int_0^{2\\pi}\\mathrm{d}x\\int_0^{y(x)}(x+2y)\\,\\mathrm{d}y = \\int_0^{2\\pi}\\left(xy+y^2\\right)\\mathrm{d}x$。" },
      { t: "第 2 步：换元 $x=t-\\sin t,\\;y=1-\\cos t$", c: "因为 $\\mathrm{d}x = (1-\\cos t)\\,\\mathrm{d}t$，且 $t=0\\to 2\\pi$ 恰好对应 $x=0\\to 2\\pi$，代入得 $\\int_0^{2\\pi}\\left[(t-\\sin t)(1-\\cos t)^2 + (1-\\cos t)^3\\right]\\,\\mathrm{d}t$。" },
      { t: "第 3 步：用对称性把讨厌的项全砍掉", c: "把 $(t-\\sin t)$ 拆成 $t$ 和 $-\\sin t$：$-\\sin t(1-\\cos t)^2$ 关于 $t=\\pi$ 奇对称，积分为 $0$！而 $t$ 用区间再现（$t\\to 2\\pi-t$）直接变成 $\\pi\\int_0^{2\\pi}(1-\\cos t)^2\\,\\mathrm{d}t$。" },
      { t: "第 4 步：套点火/二倍角公式算出数值", c: "$\\int_0^{2\\pi}(1-\\cos t)^2\\,\\mathrm{d}t = 3\\pi$，$\\int_0^{2\\pi}(1-\\cos t)^3\\,\\mathrm{d}t = 5\\pi$。相加得 $3\\pi^2 + 5\\pi = \\pi(3\\pi+5)$。" }
    ],
    220: [
      { t: "第 1 步：拆出两块区域的边界曲线", c: "左块：$-1\\le x\\le 0,\\;-x\\le y\\le -x^2+2x+4$；右块：$0\\le x\\le 1,\\;5x\\le y\\le -x^2+2x+4$。" },
      { t: "第 2 步：求关键交点画草图", c: "抛物线 $y=-x^2+2x+4=-(x-1)^2+5$ 的顶点正好在 $(1,5)$，而且经过 $(-1,1)$ 和 $(0,4)$；直线 $y=-x$ 过 $(-1,1),(0,0)$；直线 $y=5x$ 过 $(0,0),(1,5)$。三段曲线拼成一个完整区域！" },
      { t: "第 3 步：改成水平穿线（注意分段）", c: "$y$ 的总范围是 $[0,5]$。水平线从下往上扫时，左边界在 $y=1$ 处从直线 $x=-y$ 换成了抛物线左半支！所以必须在 $y=1$ 处切一刀。" },
      { t: "第 4 步：反解抛物线左半支（易错正负号！）", c: "由 $(x-1)^2=5-y$ 得 $x=1\\pm\\sqrt{5-y}$。因为区域在 $x\\le 1$ 左侧，所以必须取<strong>负号</strong>：$x=1-\\sqrt{5-y}$！右边界始终是 $x=\\frac{y}{5}$。" }
    ],
    224: [
      { t: "第 1 步：看到被积函数里含参数 $t$ 的上限，先换序", c: "直接对 $t$ 求导比较麻烦？其实只要把 $y$ 放到外层：区域为 $1\\le x\\le t^2,\\;\\sqrt{x}\\le y\\le t$（$t\\gt 1$ 时），这正好等价于 $1\\le y\\le t,\\;1\\le x\\le y^2$！" },
      { t: "第 2 步：变上限积分求导公式瞬间生效", c: "$f(t) = \\int_1^t \\mathrm{d}y \\int_1^{y^2}\\sin\\frac{x}{y}\\,\\mathrm{d}x$。外层上限是 $t$，被积函数关于 $t$ 无关，求导直接把 $y$ 换成 $t$：$f'(t) = \\int_1^{t^2}\\sin\\frac{x}{t}\\,\\mathrm{d}x$！" },
      { t: "第 3 步：算出这个一元积分", c: "把 $t$ 当常数对 $x$ 积分：$f'(t) = \\left[-t\\cos\\frac{x}{t}\\right]_{x=1}^{x=t^2} = t\\left(\\cos\\frac{1}{t}-\\cos t\\right)$。" },
      { t: "第 4 步：代入 $t=\\frac{\\pi}{2}$", c: "$\\cos\\frac{\\pi}{2}=0$，所以 $f'\\!\\left(\\frac{\\pi}{2}\\right) = \\frac{\\pi}{2}\\cos\\frac{2}{\\pi}$。超优雅！" }
    ],
    228: [
      { t: "第 1 步：认出死穴 $e^{y/x}\\,\\mathrm{d}x$", c: "$\\int e^{y/x}\\,\\mathrm{d}x$ 积不出来，但 $\\int e^{y/x}\\,\\mathrm{d}y = x e^{y/x}$ 一眼就会！所以必须把积分次序换成<strong>先 $y$ 后 $x$</strong>。" },
      { t: "第 2 步：拼图合并两块区域", c: "第一块：$\\frac{1}{4}\\le y\\le\\frac{1}{2},\\;\\frac{1}{2}\\le x\\le\\sqrt{y}$；第二块：$\\frac{1}{2}\\le y\\le 1,\\;y\\le x\\le\\sqrt{y}$。画出来会惊喜地发现两块在 $y=\\frac{1}{2}$ 处严丝合缝地拼成了一个完整月牙形：抛物线 $y=x^2$ 与直线 $y=x$ 之间，$x\\in[\\frac{1}{2},1]$！" },
      { t: "第 3 步：写出换序后的单个积分", c: "$I = \\int_{1/2}^1 \\mathrm{d}x \\int_{x^2}^x e^{y/x}\\,\\mathrm{d}y$。" },
      { t: "第 4 步：轻松计算收尾", c: "内层得 $x(e - e^x)$，外层用一次分部积分 $\\int x e^x\\,\\mathrm{d}x = (x-1)e^x$，代入 $\\frac{1}{2}$ 到 $1$ 得 $\\frac{3}{8}e - \\frac{1}{2}\\sqrt{e}$。" }
    ],
    230: [
      { t: "第 1 步：看懂题目给的两个圆", c: "$x^2+y^2=1$ 是单位圆（$r=1$）；$x^2+y^2=2x$ 是圆心在 $(1,0)$、半径为 $1$ 的偏心圆（$r=2\\cos\\theta$）。" },
      { t: "第 2 步：求第一象限交点定 $\\theta$ 范围", c: "联立得 $2x=1\\implies x=\\frac{1}{2},\\;y=\\frac{\\sqrt{3}}{2}$，即 $2\\cos\\theta=1\\implies \\theta=\\frac{\\pi}{3}$。所以月牙区 $D$ 满足 $0\\le\\theta\\le\\frac{\\pi}{3},\\;1\\le r\\le 2\\cos\\theta$（且自动满足 $x\\ge\\frac{1}{2}$）。" },
      { t: "第 3 步：被积函数奇迹约分", c: "$\\frac{\\mathrm{d}x\\,\\mathrm{d}y}{\\sqrt{x^2+y^2}} = \\frac{r\\,\\mathrm{d}r\\,\\mathrm{d}\\theta}{r} = \\mathrm{d}r\\,\\mathrm{d}\\theta$！" },
      { t: "第 4 步：两行算完", c: "$\\int_0^{\\pi/3}(2\\cos\\theta-1)\\,\\mathrm{d}\\theta = [2\\sin\\theta-\\theta]_0^{\\pi/3} = \\sqrt{3}-\\frac{\\pi}{3}$。" }
    ],
    237: [
      { t: "第 1 步：发现绝对值里的 $\\sqrt{x^2+y^2}-1$ 就是 $r-1$", c: "区域 $D:(x-1)^2+y^2\\le 1$ 展开就是 $r\\le 2\\cos\\theta$（$-\\frac{\\pi}{2}\\le\\theta\\le\\frac{\\pi}{2}$）。且区域和被积函数 $|r-1|$ 都关于 $x$ 轴对称，只需算上半边再乘 $2$！" },
      { t: "第 2 步：用单位圆 $r=1$ 把上半区切两半", c: "交点在 $2\\cos\\theta=1\\implies\\theta=\\frac{\\pi}{3}$。当 $0\\le\\theta\\le\\frac{\\pi}{3}$ 时，$r=1$ 在里面（分成 $[0,1]$ 和 $[1,2\\cos\\theta]$）；当 $\\frac{\\pi}{3}\\le\\theta\\le\\frac{\\pi}{2}$ 时，全在单位圆内（$[0,2\\cos\\theta]$），$|r-1|=1-r$。" },
      { t: "第 3 步：分别积出 $r$ 再积 $\\theta$", c: "前半段 $\\int_0^{\\pi/3}\\left[\\int_0^1(1-r)r\\,\\mathrm{d}r + \\int_1^{2\\cos\\theta}(r-1)r\\,\\mathrm{d}r\\right]\\mathrm{d}\\theta$；后半段 $\\int_{\\pi/3}^{\\pi/2}\\int_0^{2\\cos\\theta}(1-r)r\\,\\mathrm{d}r\\,\\mathrm{d}\\theta$。" },
      { t: "第 4 步：利用三角积分收官", c: "化简合并后乘 $2$ 得 $3\\sqrt{3}-\\frac{\\pi}{9}-\\frac{32}{9}$。考场记住：<strong>$|r-1|$ 分段一定先找 $r=1$ 和外边界的交角！</strong>" }
    ]
  },
  questions: [
    // ===== 题型 46：有关二重积分概念的问题 =====
    {
      id: 204, sec: 3, typeId: 201, page: 116, kind: "solve", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "设 $D=\\{(x,y)\\mid x^2+y^2\\le 1,\\,y\\ge 0\\}$，连续函数 $f(x,y)$ 满足 $f(x,y) = y\\sqrt{1-x^2} + x\\iint\\limits_D f(x,y)\\,\\mathrm{d}x\\,\\mathrm{d}y$，求 $\\iint\\limits_D xf(x,y)\\,\\mathrm{d}x\\,\\mathrm{d}y$。",
      answer: "$\\dfrac{3\\pi^2}{128}$",
      hint: "二重积分的值是一个常数！先设 $A = \\iint_D f(x,y)\\,\\mathrm{d}x\\,\\mathrm{d}y$，再用 $D$ 关于 $y$ 轴的对称性计算 $A$ 和目标积分。",
      solution: "设常数 $A = \\iint\\limits_D f(x,y)\\,\\mathrm{d}x\\,\\mathrm{d}y$，则 $f(x,y) = y\\sqrt{1-x^2} + Ax$。<br>两边在 $D$ 上取二重积分：因为 $D$ 关于 $y$ 轴对称，$x$ 关于 $x$ 为奇函数，故 $\\iint\\limits_D x\\,\\mathrm{d}x\\,\\mathrm{d}y = 0$。于是$$A = \\iint\\limits_D y\\sqrt{1-x^2}\\,\\mathrm{d}x\\,\\mathrm{d}y = \\int_{-1}^{1}\\sqrt{1-x^2}\\,\\mathrm{d}x\\int_0^{\\sqrt{1-x^2}} y\\,\\mathrm{d}y = \\frac{1}{2}\\int_{-1}^{1}(1-x^2)^{\\frac{3}{2}}\\,\\mathrm{d}x.$$令 $x=\\sin t$（$t\\in[-\\frac{\\pi}{2},\\frac{\\pi}{2}]$），利用偶函数性质与华里士公式得$$A = \\int_0^{\\pi/2}\\cos^4 t\\,\\mathrm{d}t = \\frac{3}{4}\\cdot\\frac{1}{2}\\cdot\\frac{\\pi}{2} = \\frac{3\\pi}{16}.$$<br>再求目标积分：$$\\iint\\limits_D xf(x,y)\\,\\mathrm{d}x\\,\\mathrm{d}y = \\iint\\limits_D xy\\sqrt{1-x^2}\\,\\mathrm{d}x\\,\\mathrm{d}y + A\\iint\\limits_D x^2\\,\\mathrm{d}x\\,\\mathrm{d}y.$$第一项对 $x$ 为奇函数，积分为 $0$。第二项用极坐标计算：$$\\iint\\limits_D x^2\\,\\mathrm{d}x\\,\\mathrm{d}y = \\int_0^{\\pi}\\cos^2\\theta\\,\\mathrm{d}\\theta\\int_0^1 r^3\\,\\mathrm{d}r = \\frac{\\pi}{2}\\cdot\\frac{1}{4} = \\frac{\\pi}{8}.$$因此所求二重积分为 $A\\cdot\\dfrac{\\pi}{8} = \\dfrac{3\\pi}{16}\\cdot\\dfrac{\\pi}{8} = \\dfrac{3\\pi^2}{128}$。",
      keyPoint: "二重积分是一个确定常数，遇到方程中含二重积分时先设为常数 $A$，再配合对称性求解。"
    },

    // ===== 题型 47：利用重积分性质讨论 =====
    {
      id: 205, sec: 3, typeId: 202, page: 116, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "设 $I_1 = \\iint\\limits_D \\cos\\sqrt{x^2+y^2}\\,\\mathrm{d}\\sigma$，$I_2 = \\iint\\limits_D \\cos(x^2+y^2)\\,\\mathrm{d}\\sigma$，$I_3 = \\iint\\limits_D \\cos(x^2+y^2)^2\\,\\mathrm{d}\\sigma$，其中 $D=\\{(x,y)\\mid x^2+y^2\\le 1\\}$，则（ ）。",
      options: [
        { key: "A", text: "$I_3 \\gt I_2 \\gt I_1$" },
        { key: "B", text: "$I_1 \\gt I_2 \\gt I_3$" },
        { key: "C", text: "$I_2 \\gt I_1 \\gt I_3$" },
        { key: "D", text: "$I_3 \\gt I_1 \\gt I_2$" }
      ],
      answer: "A",
      hint: "在单位圆 $D$ 内，记 $r=\\sqrt{x^2+y^2}\\in[0,1]$，比较 $r,r^2,r^4$ 大小再利用 $\\cos t$ 在 $[0,1]$ 上单调递减。",
      solution: "记 $r=\\sqrt{x^2+y^2}$，在 $D$ 内有 $0\\le r\\le 1$，且在内部 $0\\lt r\\lt 1$ 时有 $$0\\lt r^4\\lt r^2\\lt r\\lt 1\\lt \\frac{\\pi}{2}.$$因为函数 $y=\\cos t$ 在 $[0,\\frac{\\pi}{2}]$ 上严格单调递减，所以在 $D$ 的内部有 $$\\cos(r^4)\\gt \\cos(r^2)\\gt \\cos r.$$由二重积分保号性得 $I_3\\gt I_2\\gt I_1$，故选 <strong>A</strong>。",
      keyPoint: "同区域比较二重积分大小，直接比较被积函数；注意在 $(0,1)$ 内次方越高越小。"
    },
    {
      id: 206, sec: 3, typeId: 202, page: 116, kind: "mcq", diff: 2, tags: ["高频必考", "技巧题"],
      prompt: "已知平面区域 $D=\\{(x,y)\\mid |x|+|y|\\le\\dfrac{\\pi}{2}\\}$，记 $I_1=\\iint\\limits_D \\sqrt{x^2+y^2}\\,\\mathrm{d}x\\,\\mathrm{d}y$，$I_2=\\iint\\limits_D \\sin\\sqrt{x^2+y^2}\\,\\mathrm{d}x\\,\\mathrm{d}y$，$I_3=\\iint\\limits_D (1-\\cos\\sqrt{x^2+y^2})\\,\\mathrm{d}x\\,\\mathrm{d}y$，则（ ）。",
      options: [
        { key: "A", text: "$I_3 \\lt I_2 \\lt I_1$" },
        { key: "B", text: "$I_2 \\lt I_1 \\lt I_3$" },
        { key: "C", text: "$I_1 \\lt I_2 \\lt I_3$" },
        { key: "D", text: "$I_2 \\lt I_3 \\lt I_1$" }
      ],
      answer: "A",
      hint: "在 $D$ 内 $r=\\sqrt{x^2+y^2}\\le |x|+|y|\\le\\frac{\\pi}{2}$，利用三角不等式比较 $1-\\cos r$、$\\sin r$ 与 $r$。",
      solution: "记 $r=\\sqrt{x^2+y^2}$。对任意 $(x,y)\\in D$，由 $r=\\sqrt{x^2+y^2}\\le |x|+|y|\\le\\frac{\\pi}{2}$ 知 $r\\in[0,\\frac{\\pi}{2}]$。<br>在 $(0,\\frac{\\pi}{2})$ 上：<br>① $\\sin r \\lt r$（经典不等式）；<br>② $\\sin r - (1-\\cos r) = \\sin r + \\cos r - 1 = \\sqrt{2}\\sin\\!\\left(r+\\frac{\\pi}{4}\\right) - 1 \\gt 0$，即 $1-\\cos r \\lt \\sin r$（也可由 $1-\\cos r = 2\\sin^2\\frac{r}{2} \\lt 2\\sin\\frac{r}{2}\\cos\\frac{r}{2} = \\sin r$ 看出，因为 $0\\lt \\frac{r}{2}\\lt \\frac{\\pi}{4}\\Rightarrow \\sin\\frac{r}{2}\\lt \\cos\\frac{r}{2}$）。<br>综上在 $D$ 内部 $1-\\cos r\\lt \\sin r\\lt r$，由保号性得 $I_3\\lt I_2\\lt I_1$，故选 <strong>A</strong>。",
      keyPoint: "牢记黄金不等式：当 $r\\in(0,\\frac{\\pi}{2})$ 时，$1-\\cos r \\lt \\sin r \\lt r \\lt \\tan r$。"
    },
    {
      id: 207, sec: 3, typeId: 202, page: 116, kind: "mcq", diff: 2, tags: ["技巧题", "易错陷阱"],
      prompt: "设 $J_i = \\iint\\limits_{D_i} \\sqrt[3]{x-y}\\,\\mathrm{d}x\\,\\mathrm{d}y\\;(i=1,2,3)$，其中 $D_1=\\{(x,y)\\mid 0\\le x\\le 1,\\,0\\le y\\le 1\\}$，$D_2=\\{(x,y)\\mid 0\\le x\\le 1,\\,0\\le y\\le\\sqrt{x}\\}$，$D_3=\\{(x,y)\\mid 0\\le x\\le 1,\\,x^2\\le y\\le 1\\}$，则（ ）。",
      options: [
        { key: "A", text: "$J_1 \\lt J_2 \\lt J_3$" },
        { key: "B", text: "$J_3 \\lt J_1 \\lt J_2$" },
        { key: "C", text: "$J_2 \\lt J_3 \\lt J_1$" },
        { key: "D", text: "$J_2 \\lt J_1 \\lt J_3$" }
      ],
      answer: "B",
      hint: "被积函数 $f(x,y)=\\sqrt[3]{x-y}$ 在 $y=x$ 两侧异号（反对称）。先利用轮换对称性找等于 $0$ 的部分，再看剩余区域的正负。",
      solution: "记 $f(x,y)=\\sqrt[3]{x-y}$，则 $f(y,x)=-f(x,y)$，且在 $y=x$ 下方（$x\\gt y$）为正，上方（$x\\lt y$）为负。<br>① $D_1=[0,1]^2$ 关于 $y=x$ 对称，故 $J_1=0$。<br>② 记对称区域 $D_0=\\{(x,y)\\mid 0\\le x\\le 1,\\,x^2\\le y\\le\\sqrt{x}\\}$，因 $D_0$ 关于 $y=x$ 对称，故 $\\iint\\limits_{D_0}f\\,\\mathrm{d}\\sigma=0$。<br>③ 将 $D_2$ 拆为 $D_0\\cup\\{0\\le x\\le 1,\\,0\\le y\\le x^2\\}$，后者满足 $y\\le x^2\\le x$，故 $f\\ge 0$（内部严格为正），得 $J_2\\gt 0$。<br>④ 将 $D_3$ 拆为 $D_0\\cup\\{0\\le x\\le 1,\\,\\sqrt{x}\\le y\\le 1\\}$，后者满足 $y\\ge\\sqrt{x}\\ge x$，故 $f\\le 0$（内部严格为负），得 $J_3\\lt 0$。<br>综上 $J_3\\lt J_1\\lt J_2$，故选 <strong>B</strong>。",
      keyPoint: "同被积函数比较不同区域时，先拆出关于对称轴对称的“零积分公共块”，剩余块只需看被积函数正负。"
    },

    // ===== 题型 48：在直角坐标系下计算二重积分 =====
    {
      id: 208, sec: 3, typeId: 203, page: 117, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "计算 $\\iint\\limits_D e^{\\frac{y}{x}}\\,\\mathrm{d}x\\,\\mathrm{d}y$，其中 $D$ 是由 $y=x,\\,x=3,\\,y=0$ 所围成的区域。",
      answer: "$\\dfrac{9}{2}(e-1)$",
      hint: "被积函数含 $e^{y/x}$，先对 $y$ 积分最简单！区域 $D$ 写成 $0\\le x\\le 3,\\;0\\le y\\le x$。",
      solution: "将区域 $D$ 表示为 X 型区域：$D=\\{(x,y)\\mid 0\\le x\\le 3,\\,0\\le y\\le x\\}$。先对 $y$ 积分：$$\\iint\\limits_D e^{\\frac{y}{x}}\\,\\mathrm{d}x\\,\\mathrm{d}y = \\int_0^3 \\mathrm{d}x \\int_0^x e^{\\frac{y}{x}}\\,\\mathrm{d}y = \\int_0^3 \\left[x e^{\\frac{y}{x}}\\right]_0^x \\mathrm{d}x = \\int_0^3 x(e-1)\\,\\mathrm{d}x = (e-1)\\cdot\\frac{9}{2} = \\frac{9}{2}(e-1).$$",
      keyPoint: "看到 $e^{y/x}$ 务必先积 $y$（把 $x$ 当常数），积分结果为 $xe^{y/x}$。"
    },
    {
      id: 209, sec: 3, typeId: 203, page: 117, kind: "solve", diff: 1, tags: ["高频必考", "易错陷阱"],
      prompt: "计算 $\\iint\\limits_D e^{x^2}\\,\\mathrm{d}x\\,\\mathrm{d}y$，其中 $D$ 是 $y=|x|$ 与 $y=x^3$ 所围区域。",
      answer: "$\\dfrac{e}{2}-1$",
      hint: "先求交点确定区域（注意 $x\\lt 0$ 时 $y=x^3\\lt 0$ 不会与 $y=-x\\ge 0$ 再交），再先积 $y$ 后积 $x$。",
      solution: "求交点：当 $x\\le 0$ 时，$x^3\\le 0\\le -x=|x|$，仅交于 $(0,0)$；当 $x\\gt 0$ 时，由 $x^3=x$ 得 $x=1$，交于 $(1,1)$。故 $D=\\{(x,y)\\mid 0\\le x\\le 1,\\,x^3\\le y\\le x\\}$。<br>先对 $y$ 积分（避开无法初等积分的 $\\int e^{x^2}\\mathrm{d}x$）：$$\\iint\\limits_D e^{x^2}\\,\\mathrm{d}x\\,\\mathrm{d}y = \\int_0^1 e^{x^2}(x-x^3)\\,\\mathrm{d}x = \\frac{1}{2}\\int_0^1 (1-u)e^u\\,\\mathrm{d}u\\quad(u=x^2).$$分部积分得 $\\frac{1}{2}\\left[(1-u)e^u + e^u\\right]_0^1 = \\frac{1}{2}\\left[(2-u)e^u\\right]_0^1 = \\frac{1}{2}(e-2) = \\frac{e}{2}-1$。",
      keyPoint: "被积函数含 $e^{x^2}$ 时必先对 $y$ 积分，靠上下限产生的 $x$ 因子完成凑微分 $u=x^2$。"
    },
    {
      id: 210, sec: 3, typeId: 203, page: 117, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "计算 $\\iint\\limits_D 6x^2 e^{1-y^2}\\,\\mathrm{d}x\\,\\mathrm{d}y$，其中 $D$ 是以 $(0,0),(1,1),(0,1)$ 为顶点的三角形。",
      answer: "$e-2$",
      hint: "被积函数含 $e^{1-y^2}$，必须先积 $x$ 后积 $y$！三角形写成 Y 型：$0\\le y\\le 1,\\;0\\le x\\le y$。",
      solution: "将三角形区域 $D$ 写成 Y 型：$D=\\{(x,y)\\mid 0\\le y\\le 1,\\,0\\le x\\le y\\}$。先对 $x$ 积分：$$\\iint\\limits_D 6x^2 e^{1-y^2}\\,\\mathrm{d}x\\,\\mathrm{d}y = \\int_0^1 e^{1-y^2}\\,\\mathrm{d}y\\int_0^y 6x^2\\,\\mathrm{d}x = \\int_0^1 2y^3 e^{1-y^2}\\,\\mathrm{d}y.$$令 $u=y^2$（$\\mathrm{d}u=2y\\,\\mathrm{d}y$），得$$\\int_0^1 u e^{1-u}\\,\\mathrm{d}u = \\left[-u e^{1-u}-e^{1-u}\\right]_0^1 = (-1-1) - (0-e) = e-2.$$",
      keyPoint: "选择先 $x$ 还是先 $y$，主要看哪一个能让 $e^{1-y^2}$ 这类难积函数滞后到外层。"
    },
    {
      id: 211, sec: 3, typeId: 203, page: 118, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "计算 $\\iint\\limits_D \\cos y^2\\,\\mathrm{d}x\\,\\mathrm{d}y$，其中 $D$ 是由 $x=1,\\,y=2,\\,y=x-1$ 所围成的区域。",
      answer: "$\\dfrac{1}{2}\\sin 4$",
      hint: "$\\cos y^2$ 对 $y$ 无法直接积，把区域写成 Y 型先对 $x$ 积分：$0\\le y\\le 2,\\;1\\le x\\le y+1$。",
      solution: "三条直线的交点为 $(1,0),(1,2),(3,2)$。将 $D$ 写成 Y 型区域：$0\\le y\\le 2,\\;1\\le x\\le y+1$。先对 $x$ 积分：$$\\iint\\limits_D \\cos y^2\\,\\mathrm{d}x\\,\\mathrm{d}y = \\int_0^2 \\cos y^2\\,\\mathrm{d}y\\int_1^{y+1}\\mathrm{d}x = \\int_0^2 y\\cos y^2\\,\\mathrm{d}y = \\frac{1}{2}\\left[\\sin y^2\\right]_0^2 = \\frac{1}{2}\\sin 4.$$",
      keyPoint: "看到 $\\cos y^2,\\sin y^2$ 一律先对 $x$ 积分，自然得到凑微分所需的 $y$。"
    },
    {
      id: 212, sec: 3, typeId: 203, page: 118, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "计算 $\\iint\\limits_D (x^2 y^3 + e^{x^2})\\,\\mathrm{d}x\\,\\mathrm{d}y$，其中 $D$ 是由 $y=x,\\,y=-x,\\,x=1$ 所围成的区域。",
      answer: "$e-1$",
      hint: "区域 $D$ 关于 $x$ 轴对称！第一项 $x^2 y^3$ 对 $y$ 是奇函数直接得 $0$，剩下 $e^{x^2}$ 先积 $y$ 后积 $x$。",
      solution: "区域 $D=\\{(x,y)\\mid 0\\le x\\le 1,\\,-x\\le y\\le x\\}$ 关于 $x$ 轴对称。因 $x^2 y^3$ 关于 $y$ 是奇函数，故 $\\iint\\limits_D x^2 y^3\\,\\mathrm{d}x\\,\\mathrm{d}y = 0$。于是$$I = \\int_0^1 e^{x^2}\\,\\mathrm{d}x\\int_{-x}^x \\mathrm{d}y = \\int_0^1 2x e^{x^2}\\,\\mathrm{d}x = \\left[e^{x^2}\\right]_0^1 = e-1.$$",
      keyPoint: "计算前先扫一眼对称性：先砍掉奇函数项能省一半计算量！"
    },
    {
      id: 213, sec: 3, typeId: 203, page: 118, kind: "solve", diff: 2, tags: ["经典母题"],
      prompt: "设平面区域 $D$ 由曲线 $y=\\sqrt{3(1-x^2)}$ 与直线 $y=\\sqrt{3}x$ 及 $y$ 轴围成，计算二重积分 $\\iint\\limits_D x^2\\,\\mathrm{d}x\\,\\mathrm{d}y$。",
      answer: "$\\dfrac{\\sqrt{3}(\\pi-2)}{32}$",
      hint: "联立 $y=\\sqrt{3(1-x^2)}$ 和 $y=\\sqrt{3}x$ 得交点 $x=\\frac{\\sqrt{2}}{2}$，也可作广义极坐标 $x=r\\cos\\theta,\\,y=\\sqrt{3}r\\sin\\theta$ 秒杀！",
      solution: "<strong>方法一（直角坐标）：</strong>在第一象限联立 $\\sqrt{3}x=\\sqrt{3(1-x^2)}$ 得 $2x^2=1\\Rightarrow x=\\frac{\\sqrt{2}}{2}$。$$I = \\int_0^{\\sqrt{2}/2} x^2\\left[\\sqrt{3(1-x^2)}-\\sqrt{3}x\\right]\\mathrm{d}x = \\sqrt{3}\\int_0^{\\sqrt{2}/2} x^2\\sqrt{1-x^2}\\,\\mathrm{d}x - \\sqrt{3}\\left[\\frac{x^4}{4}\\right]_0^{\\sqrt{2}/2}.$$第一项令 $x=\\sin t$（$t\\in[0,\\frac{\\pi}{4}]$）：$$\\int_0^{\\pi/4}\\sin^2 t\\cos^2 t\\,\\mathrm{d}t = \\frac{1}{4}\\int_0^{\\pi/4}\\sin^2 2t\\,\\mathrm{d}t = \\frac{1}{8}\\int_0^{\\pi/4}(1-\\cos 4t)\\,\\mathrm{d}t = \\frac{\\pi}{32}.$$第二项为 $\\sqrt{3}\\cdot\\frac{1}{16}$。故 $I = \\sqrt{3}\\left(\\frac{\\pi}{32}-\\frac{1}{16}\\right) = \\dfrac{\\sqrt{3}(\\pi-2)}{32}$。<br><strong>方法二（广义极坐标）：</strong>令 $x=r\\cos\\theta,\\,y=\\sqrt{3}r\\sin\\theta$，雅可比行列式为 $\\sqrt{3}r$，区域化为 $0\\le r\\le 1,\\;\\frac{\\pi}{4}\\le\\theta\\le\\frac{\\pi}{2}$，$$I = \\sqrt{3}\\int_{\\pi/4}^{\\pi/2}\\cos^2\\theta\\,\\mathrm{d}\\theta\\int_0^1 r^3\\,\\mathrm{d}r = \\frac{\\sqrt{3}}{4}\\cdot\\frac{\\pi-2}{8} = \\frac{\\sqrt{3}(\\pi-2)}{32}.$$",
      keyPoint: "椭圆域 $x^2+\\frac{y^2}{b^2}=1$ 用广义极坐标 $x=r\\cos\\theta,\\,y=br\\sin\\theta$（$\\mathrm{d}\\sigma=br\\,\\mathrm{d}r\\,\\mathrm{d}\\theta$）计算极快！"
    },
    {
      id: 214, sec: 3, typeId: 203, page: 118, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "设 $D=\\{(x,y)\\mid |x|\\le y\\le 1,\\,-1\\le x\\le 1\\}$，则 $\\iint\\limits_D x^2 e^{-y^2}\\,\\mathrm{d}x\\,\\mathrm{d}y=$ ______。",
      answer: "$\\dfrac{e-2}{3e}$",
      hint: "被积函数含 $e^{-y^2}$，把 $D$ 改写成 Y 型区域 $0\\le y\\le 1,\\;-y\\le x\\le y$，先对 $x$ 积分！",
      solution: "将 $D$ 改写为 Y 型：$D=\\{(x,y)\\mid 0\\le y\\le 1,\\,-y\\le x\\le y\\}$。先对 $x$ 积分：$$I = \\int_0^1 e^{-y^2}\\,\\mathrm{d}y\\int_{-y}^y x^2\\,\\mathrm{d}x = \\frac{2}{3}\\int_0^1 y^3 e^{-y^2}\\,\\mathrm{d}y.$$令 $u=y^2$，则 $$I = \\frac{1}{3}\\int_0^1 u e^{-u}\\,\\mathrm{d}u = \\frac{1}{3}\\left[-(u+1)e^{-u}\\right]_0^1 = \\frac{1}{3}\\left(1-\\frac{2}{e}\\right) = \\frac{e-2}{3e}.$$",
      keyPoint: "$|x|\\le y\\le 1$ 改写成 Y 型就是 $0\\le y\\le 1,\\;-y\\le x\\le y$。"
    },
    {
      id: 215, sec: 3, typeId: 203, page: 118, kind: "solve", diff: 3, tags: ["经典母题", "技巧题"],
      prompt: "设平面区域 $D$ 由曲线 $\\begin{cases}x=t-\\sin t,\\\\y=1-\\cos t,\\end{cases}\\;(0\\le t\\le 2\\pi)$ 与 $x$ 轴围成，计算二重积分 $\\iint\\limits_D (x+2y)\\,\\mathrm{d}x\\,\\mathrm{d}y$。",
      answer: "$\\pi(3\\pi+5)$",
      hint: "先对 $y$ 积分得到一元定积分 $\\int_0^{2\\pi}(xy+y^2)\\,\\mathrm{d}x$，再用参数 $t$ 换元，配合区间再现性质化简。",
      solution: "因 $y=1-\\cos t\\ge 0$，$x(t)=t-\\sin t$ 单调递增（$t\\in[0,2\\pi]\\implies x\\in[0,2\\pi]$），故$$I = \\int_0^{2\\pi}\\mathrm{d}x\\int_0^{y(x)}(x+2y)\\,\\mathrm{d}y = \\int_0^{2\\pi}(xy+y^2)\\,\\mathrm{d}x.$$代入参数方程 $\\mathrm{d}x=(1-\\cos t)\\,\\mathrm{d}t$：$$I = \\int_0^{2\\pi}\\left[(t-\\sin t)(1-\\cos t)^2 + (1-\\cos t)^3\\right]\\mathrm{d}t.$$拆项利用对称性：<br>① $\\int_0^{2\\pi}\\sin t(1-\\cos t)^2\\,\\mathrm{d}t = \\left[\\frac{(1-\\cos t)^3}{3}\\right]_0^{2\\pi} = 0$；<br>② 由区间再现（令 $t=2\\pi-s$），$\\int_0^{2\\pi} t(1-\\cos t)^2\\,\\mathrm{d}t = \\pi\\int_0^{2\\pi}(1-\\cos t)^2\\,\\mathrm{d}t = \\pi\\int_0^{2\\pi}\\left(1-2\\cos t+\\frac{1+\\cos 2t}{2}\\right)\\mathrm{d}t = \\pi\\cdot 3\\pi = 3\\pi^2$；<br>③ $\\int_0^{2\\pi}(1-\\cos t)^3\\,\\mathrm{d}t = \\int_0^{2\\pi}(1-3\\cos t+3\\cos^2 t-\\cos^3 t)\\,\\mathrm{d}t = 2\\pi + 3\\pi = 5\\pi$。<br>综上，$I = 3\\pi^2 + 5\\pi = \\pi(3\\pi+5)$。",
      keyPoint: "摆线/参数曲线围成的二重积分：先积 $y$ 化成一元定积分 $\\int_a^b F(x,y)\\,\\mathrm{d}x$，再整体代入参数 $t$ 换元。"
    },
    {
      id: 216, sec: 3, typeId: 203, page: 118, kind: "fill", diff: 2, tags: ["技巧题", "高频必考"],
      prompt: "已知函数 $f(x)=\\begin{cases}e^x, & 0\\le x\\le 1,\\\\0, & \\text{其他},\\end{cases}$ 则 $\\int_{-\\infty}^{+\\infty}\\mathrm{d}x\\int_{-\\infty}^{+\\infty} f(x)f(y-x)\\,\\mathrm{d}y=$ ______。",
      answer: "$(e-1)^2$",
      hint: "把内层不含 $x$ 的积分做平移换元 $u=y-x$（$\\mathrm{d}u=\\mathrm{d}y$），两个积分瞬间解耦！",
      solution: "将 $f(x)$ 提到内层积分外，并对内层积分作变量替换 $u=y-x$（$x$ 固定时 $\\mathrm{d}y=\\mathrm{d}u$，积分限仍为 $(-\\infty,+\\infty)$）：$$I = \\int_{-\\infty}^{+\\infty} f(x)\\,\\mathrm{d}x \\int_{-\\infty}^{+\\infty} f(u)\\,\\mathrm{d}u = \\left(\\int_0^1 e^x\\,\\mathrm{d}x\\right)^2 = (e-1)^2.$$",
      keyPoint: "卷积式二重积分直接令 $u=y-x$ 分离变量，不要傻傻画分段三角形！"
    },

    // ===== 题型 49：利用对称性计算二重积分 =====
    {
      id: 217, sec: 3, typeId: 204, page: 119, kind: "mcq", diff: 1, tags: ["高频必考", "易错陷阱"],
      prompt: "设平面区域 $D=\\{(x,y)\\mid x^2+y^2\\le 1\\}$，$D_1=\\{(x,y)\\mid x^2+y^2\\le 1,\\,x\\ge 0,\\,y\\ge 0\\}$，则下列等式一定成立的是（ ）。",
      options: [
        { key: "A", text: "$\\iint\\limits_D \\sqrt{x^2+y^2}\\,\\mathrm{d}x\\,\\mathrm{d}y = 4\\iint\\limits_{D_1} \\sqrt{x^2+y^2}\\,\\mathrm{d}x\\,\\mathrm{d}y$" },
        { key: "B", text: "$\\iint\\limits_D xy\\,\\mathrm{d}x\\,\\mathrm{d}y = 4\\iint\\limits_{D_1} xy\\,\\mathrm{d}x\\,\\mathrm{d}y$" },
        { key: "C", text: "$\\iint\\limits_D f(x,y)\\,\\mathrm{d}x\\,\\mathrm{d}y = 4\\iint\\limits_{D_1} f(x,y)\\,\\mathrm{d}x\\,\\mathrm{d}y$" },
        { key: "D", text: "$\\iint\\limits_D x\\,\\mathrm{d}x\\,\\mathrm{d}y = 4\\iint\\limits_{D_1} x\\,\\mathrm{d}x\\,\\mathrm{d}y$" }
      ],
      answer: "A",
      hint: "等式 $\\iint_D g = 4\\iint_{D_1} g$ 要求 $g$ 关于 $x$ 和 $y$ <strong>同时为偶函数</strong>。",
      solution: "圆域 $D$ 同时关于 $x$ 轴和 $y$ 轴对称。只有被积函数关于 $x$ 和 $y$ 均为偶函数时，才有 $\\iint_D g = 4\\iint_{D_1} g$。<br>• <strong>A 项：</strong>$\\sqrt{x^2+y^2}$ 关于 $x,y$ 均为偶函数，一定成立；<br>• <strong>B 项：</strong>$xy$ 关于 $x,y$ 均为奇函数，左端为 $0$，右端大于 $0$，错；<br>• <strong>C 项：</strong>未说明 $f(x,y)$ 的奇偶性，不一定成立；<br>• <strong>D 项：</strong>$x$ 关于 $x$ 为奇函数，左端为 $0$，右端大于 $0$，错。<br>故选 <strong>A</strong>。",
      keyPoint: "用四分之一区域乘 $4$ 前，务必检查被积函数对 $x$ 偶、对 $y$ 也偶！"
    },
    {
      id: 218, sec: 3, typeId: 204, page: 119, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "$\\int_{-1}^{0}\\mathrm{d}x\\int_{-x}^{2-x^2}(1-xy)\\,\\mathrm{d}y + \\int_0^1\\mathrm{d}x\\int_x^{2-x^2}(1-xy)\\,\\mathrm{d}y =$（ ）。",
      options: [
        { key: "A", text: "$\\dfrac{5}{3}$" },
        { key: "B", text: "$\\dfrac{5}{6}$" },
        { key: "C", text: "$\\dfrac{7}{3}$" },
        { key: "D", text: "$\\dfrac{7}{6}$" }
      ],
      answer: "C",
      hint: "合并成单个区域 $D=\\{(x,y)\\mid -1\\le x\\le 1,\\,|x|\\le y\\le 2-x^2\\}$，它关于 $y$ 轴对称，$-xy$ 直接归零！",
      solution: "两个积分区域合起来正是 $D=\\{(x,y)\\mid -1\\le x\\le 1,\\,|x|\\le y\\le 2-x^2\\}$，关于 $y$ 轴对称。被积函数中 $-xy$ 关于 $x$ 是奇函数，积分为 $0$。于是$$I = \\iint\\limits_D 1\\,\\mathrm{d}x\\,\\mathrm{d}y = 2\\int_0^1 (2-x^2-x)\\,\\mathrm{d}x = 2\\left[2x-\\frac{x^3}{3}-\\frac{x^2}{2}\\right]_0^1 = 2\\left(2-\\frac{1}{3}-\\frac{1}{2}\\right) = \\frac{7}{3}.$$故选 <strong>C</strong>。",
      keyPoint: "两个累次积分相加，先画图看能否合成对称区域，再砍掉奇函数项。"
    },
    {
      id: 219, sec: 3, typeId: 204, page: 119, kind: "solve", diff: 2, tags: ["经典母题", "技巧题"],
      prompt: "设平面有界区域 $D$ 位于第一象限，由曲线 $xy=\\dfrac{1}{2},\\,xy=3$ 与直线 $y=\\dfrac{1}{3}x,\\,y=3x$ 围成，计算 $\\iint\\limits_D (1+x-y)\\,\\mathrm{d}x\\,\\mathrm{d}y$。",
      answer: "$\\dfrac{5}{2}\\ln 3$",
      hint: "先看出 $D$ 关于 $y=x$ 对称，所以 $\\iint_D (x-y)=0$，问题化为求面积 $S_D$！再求 4 个交点分段积或换元 $u=xy,\\,v=y/x$。",
      solution: "交换 $x$ 与 $y$ 后，曲线 $xy=\\frac{1}{2},\\,xy=3$ 不变，直线 $y=\\frac{1}{3}x$ 与 $y=3x$ 互换，故区域 $D$ 关于直线 $y=x$ 对称。由轮换对称性得 $\\iint\\limits_D (x-y)\\,\\mathrm{d}x\\,\\mathrm{d}y = 0$，于是 $I = \\iint\\limits_D 1\\,\\mathrm{d}x\\,\\mathrm{d}y = S_D$。<br><strong>方法一（换元法，秒杀）：</strong>令 $u=xy,\\;v=\\frac{y}{x}$，则 $u\\in[\\frac{1}{2},3],\\;v\\in[\\frac{1}{3},3]$，雅可比行列式 $\\left|\\frac{\\partial(x,y)}{\\partial(u,v)}\\right| = \\frac{1}{2v}$。故$$S_D = \\int_{1/2}^3 \\mathrm{d}u \\int_{1/3}^3 \\frac{1}{2v}\\,\\mathrm{d}v = \\left(3-\\frac{1}{2}\\right)\\cdot\\frac{1}{2}(\\ln 3 - \\ln\\frac{1}{3}) = \\frac{5}{2}\\ln 3.$$<br><strong>方法二（极坐标验证）：</strong>$r^2\\sin\\theta\\cos\\theta = xy \\implies \\frac{1}{\\sin 2\\theta}\\le r^2\\le\\frac{6}{\\sin 2\\theta}$，$\\tan\\theta\\in[\\frac{1}{3},3]$，$$S_D = \\frac{1}{2}\\int_{\\arctan(1/3)}^{\\arctan 3}\\frac{5}{\\sin 2\\theta}\\,\\mathrm{d}\\theta = \\frac{5}{2}\\left[\\frac{1}{2}\\ln|\\tan\\theta|\\right]_{\\arctan(1/3)}^{\\arctan 3} = \\frac{5}{4}(\\ln 3 - \\ln\\frac{1}{3}) = \\frac{5}{2}\\ln 3.$$",
      keyPoint: "双曲线与过原点射线围成的区域，极坐标下 $r^2\\propto\\frac{1}{\\sin 2\\theta}$，配合 $\\int\\frac{\\mathrm{d}\\theta}{\\sin 2\\theta}=\\frac{1}{2}\\ln|\\tan\\theta|+C$ 超快！"
    },

    // ===== 题型 50：在直角坐标系下改变积分次序 =====
    {
      id: 220, sec: 3, typeId: 205, page: 119, kind: "fill", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "设 $f(x,y)$ 在 $\\mathbf{R}^2$ 上连续，$I = \\int_{-1}^0 \\mathrm{d}x \\int_{-x}^{-x^2+2x+4} f(x,y)\\,\\mathrm{d}y + \\int_0^1 \\mathrm{d}x \\int_{5x}^{-x^2+2x+4} f(x,y)\\,\\mathrm{d}y$，则交换积分次序后 $I=$ ______。",
      answer: "$\\int_0^1 \\mathrm{d}y \\int_{-y}^{\\frac{y}{5}} f(x,y)\\,\\mathrm{d}x + \\int_1^5 \\mathrm{d}y \\int_{1-\\sqrt{5-y}}^{\\frac{y}{5}} f(x,y)\\,\\mathrm{d}x$",
      hint: "画出抛物线 $y=-x^2+2x+4=-(x-1)^2+5$ 与两条折线 $y=-x$、$y=5x$，交点为 $(-1,1),(0,0),(1,5)$；注意反解抛物线左支取负号！",
      solution: "原积分区域由以下三条曲线围成：<br>• 下左：$y=-x\\;(x\\in[-1,0])$，端点 $(-1,1)$ 和 $(0,0)$；<br>• 下右：$y=5x\\;(x\\in[0,1])$，端点 $(0,0)$ 和 $(1,5)$；<br>• 上界：$y=-x^2+2x+4=5-(x-1)^2\\;(x\\in[-1,1])$，过 $(-1,1)$ 且顶点在 $(1,5)$。<br>改为先 $x$ 后 $y$（水平线从左向右穿）：$y$ 范围 $[0,5]$，左边界在 $y=1$ 处分段：<br>• 当 $0\\le y\\le 1$ 时：左界 $x=-y$，右界 $x=\\frac{y}{5}$；<br>• 当 $1\\le y\\le 5$ 时：由 $(x-1)^2=5-y$ 及 $x\\le 1$ 得左界 $x=1-\\sqrt{5-y}$，右界 $x=\\frac{y}{5}$。<br>因此 $I = \\int_0^1 \\mathrm{d}y \\int_{-y}^{\\frac{y}{5}} f(x,y)\\,\\mathrm{d}x + \\int_1^5 \\mathrm{d}y \\int_{1-\\sqrt{5-y}}^{\\frac{y}{5}} f(x,y)\\,\\mathrm{d}x$。",
      keyPoint: "二次曲线反解 $x$ 时，必须根据区域在对称轴左侧还是右侧确定 $\\pm\\sqrt{\\cdots}$ 的符号！"
    },
    {
      id: 221, sec: 3, typeId: 205, page: 119, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "设 $f(x,y)$ 在 $\\mathbf{R}^2$ 上连续，$I = \\int_0^1 \\mathrm{d}x \\int_0^{1-\\sqrt{1-x^2}} f(x,y)\\,\\mathrm{d}y + \\int_1^{\\sqrt{2}} \\mathrm{d}x \\int_0^{\\sqrt{2-x^2}} f(x,y)\\,\\mathrm{d}y$，则交换积分次序后 $I=$ ______。",
      answer: "$\\int_0^1 \\mathrm{d}y \\int_{\\sqrt{2y-y^2}}^{\\sqrt{2-y^2}} f(x,y)\\,\\mathrm{d}x$",
      hint: "两段合并后，左界是圆 $x^2+(y-1)^2=1$ 的下半圆弧，右界是圆 $x^2+y^2=2$ 的第一象限圆弧，恰在 $(1,1)$ 相交！",
      solution: "第一块上界 $y=1-\\sqrt{1-x^2}\\iff x^2+(y-1)^2=1$（下弧，过 $(0,0)$ 与 $(1,1)$）；第二块上界 $y=\\sqrt{2-x^2}\\iff x^2+y^2=2$（过 $(1,1)$ 与 $(\\sqrt{2},0)$）。<br>合并后改为水平穿线，$y$ 从 $0$ 到 $1$，左界为 $x=\\sqrt{1-(y-1)^2}=\\sqrt{2y-y^2}$，右界为 $x=\\sqrt{2-y^2}$，一次写完：$$I = \\int_0^1 \\mathrm{d}y \\int_{\\sqrt{2y-y^2}}^{\\sqrt{2-y^2}} f(x,y)\\,\\mathrm{d}x.$$",
      keyPoint: "两段变一段是换序的常见好题，关键是把根式方程平方还原成标准圆方程。"
    },
    {
      id: 222, sec: 3, typeId: 205, page: 119, kind: "mcq", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "设 $f(x,y)$ 是连续函数，则 $\\int_{\\frac{\\pi}{2}}^{\\pi}\\mathrm{d}x\\int_{\\sin x}^{1} f(x,y)\\,\\mathrm{d}y =$（ ）。",
      options: [
        { key: "A", text: "$\\int_0^1 \\mathrm{d}y \\int_{\\pi+\\arcsin y}^{\\pi} f(x,y)\\,\\mathrm{d}x$" },
        { key: "B", text: "$\\int_0^1 \\mathrm{d}y \\int_{\\pi-\\arcsin y}^{\\pi} f(x,y)\\,\\mathrm{d}x$" },
        { key: "C", text: "$\\int_0^1 \\mathrm{d}y \\int_{\\frac{\\pi}{2}}^{\\pi+\\arcsin y} f(x,y)\\,\\mathrm{d}x$" },
        { key: "D", text: "$\\int_0^1 \\mathrm{d}y \\int_{\\frac{\\pi}{2}}^{\\pi-\\arcsin y} f(x,y)\\,\\mathrm{d}x$" }
      ],
      answer: "B",
      hint: "在 $x\\in[\\frac{\\pi}{2},\\pi]$ 上，$y=\\sin x$ 反解出来的不是 $\\arcsin y$，而是 $\\pi-\\arcsin y$！",
      solution: "原区域为 $\\frac{\\pi}{2}\\le x\\le\\pi,\\;\\sin x\\le y\\le 1$。因 $\\sin x$ 在 $[\\frac{\\pi}{2},\\pi]$ 上从 $1$ 递减到 $0$，区域位于曲线 $y=\\sin x$ 的右上方、直线 $x=\\pi$ 左侧、$y=1$ 下方。<br>水平穿线：$y\\in[0,1]$，右边界为 $x=\\pi$；左边界满足 $\\sin x=y$ 且 $x\\in[\\frac{\\pi}{2},\\pi]$，因为 $\\arcsin y\\in[0,\\frac{\\pi}{2}]$，所以 $x=\\pi-\\arcsin y$。<br>故 $I = \\int_0^1 \\mathrm{d}y \\int_{\\pi-\\arcsin y}^{\\pi} f(x,y)\\,\\mathrm{d}x$，选 <strong>B</strong>。",
      keyPoint: "三角反解超级陷阱：$x\\in[\\frac{\\pi}{2},\\pi]$ 且 $\\sin x=y$ 时，必写 $x=\\pi-\\arcsin y$！用 $y=0\\Rightarrow x=\\pi$、$y=1\\Rightarrow x=\\frac{\\pi}{2}$ 一秒验证！"
    },
    {
      id: 223, sec: 3, typeId: 205, page: 119, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "设 $f(x,y)$ 是连续函数，则 $\\int_{\\frac{\\pi}{6}}^{\\frac{\\pi}{2}}\\mathrm{d}x\\int_{\\sin x}^{1} f(x,y)\\,\\mathrm{d}y =$（ ）。",
      options: [
        { key: "A", text: "$\\int_{\\frac{1}{2}}^1 \\mathrm{d}y \\int_{\\frac{\\pi}{6}}^{\\arcsin y} f(x,y)\\,\\mathrm{d}x$" },
        { key: "B", text: "$\\int_{\\frac{1}{2}}^1 \\mathrm{d}y \\int_{\\arcsin y}^{\\frac{\\pi}{2}} f(x,y)\\,\\mathrm{d}x$" },
        { key: "C", text: "$\\int_0^{\\frac{1}{2}} \\mathrm{d}y \\int_{\\frac{\\pi}{6}}^{\\arcsin y} f(x,y)\\,\\mathrm{d}x$" },
        { key: "D", text: "$\\int_0^{\\frac{1}{2}} \\mathrm{d}y \\int_{\\arcsin y}^{\\frac{\\pi}{2}} f(x,y)\\,\\mathrm{d}x$" }
      ],
      answer: "A",
      hint: "在 $[\\frac{\\pi}{6},\\frac{\\pi}{2}]$ 上 $\\sin x$ 递增，值域 $[\\frac{1}{2},1]$；曲线在右侧，直线 $x=\\frac{\\pi}{6}$ 在左侧。",
      solution: "当 $x$ 从 $\\frac{\\pi}{6}$ 增至 $\\frac{\\pi}{2}$ 时，$\\sin x$ 从 $\\frac{1}{2}$ 增至 $1$。因此 $y\\in[\\frac{1}{2},1]$。水平穿线：左边界为 $x=\\frac{\\pi}{6}$，右边界由 $y=\\sin x\\;(x\\in[\\frac{\\pi}{6},\\frac{\\pi}{2}])$ 反解得 $x=\\arcsin y$。故 $I=\\int_{\\frac{1}{2}}^1 \\mathrm{d}y \\int_{\\frac{\\pi}{6}}^{\\arcsin y} f(x,y)\\,\\mathrm{d}x$，选 <strong>A</strong>。",
      keyPoint: "先算出外层最小值 $\\sin\\frac{\\pi}{6}=\\frac{1}{2}$，直接排除 C、D，再判断 $x=\\frac{\\pi}{6}$ 在曲线左侧得 A。"
    },

    // ===== 题型 51：改变积分次序计算二重积分的值 =====
    {
      id: 224, sec: 3, typeId: 206, page: 120, kind: "fill", diff: 3, tags: ["经典母题", "技巧题"],
      prompt: "已知函数 $f(t) = \\int_1^{t^2}\\mathrm{d}x\\int_{\\sqrt{x}}^{t}\\sin\\dfrac{x}{y}\\,\\mathrm{d}y$，则 $f'\\!\\left(\\dfrac{\\pi}{2}\\right)=$ ______。",
      answer: "$\\dfrac{\\pi}{2}\\cos\\dfrac{2}{\\pi}$",
      hint: "交换积分次序得 $f(t)=\\int_1^t\\mathrm{d}y\\int_1^{y^2}\\sin\\frac{x}{y}\\,\\mathrm{d}x$，再用变上限积分求导公式！",
      solution: "由于 $\\frac{\\pi}{2}\\gt 1$，考虑 $t\\gt 1$ 附近。原区域为 $1\\le x\\le t^2,\\;\\sqrt{x}\\le y\\le t$，等价于 Y 型区域 $1\\le y\\le t,\\;1\\le x\\le y^2$。交换积分次序：$$f(t) = \\int_1^t \\mathrm{d}y \\int_1^{y^2}\\sin\\frac{x}{y}\\,\\mathrm{d}x.$$对 $t$ 求导（变上限积分求导公式）：$$f'(t) = \\int_1^{t^2}\\sin\\frac{x}{t}\\,\\mathrm{d}x = \\left[-t\\cos\\frac{x}{t}\\right]_{x=1}^{x=t^2} = t\\left(\\cos\\frac{1}{t}-\\cos t\\right).$$代入 $t=\\frac{\\pi}{2}$：$$f'\\!\\left(\\frac{\\pi}{2}\\right) = \\frac{\\pi}{2}\\left(\\cos\\frac{2}{\\pi}-\\cos\\frac{\\pi}{2}\\right) = \\frac{\\pi}{2}\\cos\\frac{2}{\\pi}.$$",
      keyPoint: "对含参数的二重积分求导时，优先交换积分次序让参数只留在最外层上限！"
    },
    {
      id: 225, sec: 3, typeId: 206, page: 120, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "$\\int_0^1 \\mathrm{d}y \\int_{\\sqrt{y}}^1 \\sqrt{x^3+1}\\,\\mathrm{d}x =$ ______。",
      answer: "$\\dfrac{2}{9}(2\\sqrt{2}-1)$",
      hint: "换序为 $0\\le x\\le 1,\\;0\\le y\\le x^2$，先对 $y$ 积分凑出 $x^2\\,\\mathrm{d}x = \\frac{1}{3}\\,\\mathrm{d}(x^3+1)$。",
      solution: "区域 $0\\le y\\le 1,\\;\\sqrt{y}\\le x\\le 1$ 等价于 $0\\le x\\le 1,\\;0\\le y\\le x^2$。换序计算：$$I = \\int_0^1 \\sqrt{x^3+1}\\,\\mathrm{d}x \\int_0^{x^2}\\mathrm{d}y = \\int_0^1 x^2\\sqrt{x^3+1}\\,\\mathrm{d}x = \\frac{1}{3}\\cdot\\frac{2}{3}\\left[(x^3+1)^{3/2}\\right]_0^1 = \\frac{2}{9}(2\\sqrt{2}-1).$$",
      keyPoint: "根号里是 $x^3+1$，换序后自然冒出 $x^2$，一眼凑微分。"
    },
    {
      id: 226, sec: 3, typeId: 206, page: 120, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "$\\int_0^1 \\mathrm{d}y \\int_y^1 \\dfrac{\\tan x}{x}\\,\\mathrm{d}x =$ ______。",
      answer: "$-\\ln(\\cos 1)$",
      hint: "换序为 $0\\le x\\le 1,\\;0\\le y\\le x$，分母上的 $x$ 直接被约掉！",
      solution: "区域 $0\\le y\\le 1,\\;y\\le x\\le 1$ 等价于 $0\\le x\\le 1,\\;0\\le y\\le x$。换序计算：$$I = \\int_0^1 \\frac{\\tan x}{x}\\,\\mathrm{d}x\\int_0^x \\mathrm{d}y = \\int_0^1 \\tan x\\,\\mathrm{d}x = \\left[-\\ln|\\cos x|\\right]_0^1 = -\\ln(\\cos 1).$$（亦可写成 $\\ln(\\sec 1)$，因 $1\\lt \\frac{\\pi}{2}$ 故 $\\cos 1\\gt 0$。）",
      keyPoint: "遇到 $\\frac{\\sin x}{x},\\frac{\\tan x}{x},\\frac{e^x}{x}$，换序后内层产生 $x$ 刚好把分母约掉！"
    },
    {
      id: 227, sec: 3, typeId: 206, page: 120, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "$\\int_0^2 \\mathrm{d}y \\int_y^2 \\dfrac{y}{\\sqrt{1+x^3}}\\,\\mathrm{d}x =$（ ）。",
      options: [
        { key: "A", text: "$\\dfrac{\\sqrt{2}}{6}$" },
        { key: "B", text: "$\\dfrac{1}{3}$" },
        { key: "C", text: "$\\dfrac{\\sqrt{2}}{3}$" },
        { key: "D", text: "$\\dfrac{2}{3}$" }
      ],
      answer: "D",
      hint: "换序为 $0\\le x\\le 2,\\;0\\le y\\le x$，内层 $\\int_0^x y\\,\\mathrm{d}y = \\frac{1}{2}x^2$。",
      solution: "交换积分次序得：$$I = \\int_0^2 \\frac{\\mathrm{d}x}{\\sqrt{1+x^3}}\\int_0^x y\\,\\mathrm{d}y = \\frac{1}{2}\\int_0^2 \\frac{x^2}{\\sqrt{1+x^3}}\\,\\mathrm{d}x = \\frac{1}{6}\\cdot 2\\left[\\sqrt{1+x^3}\\right]_0^2 = \\frac{1}{3}(3-1) = \\frac{2}{3}.$$故选 <strong>D</strong>。",
      keyPoint: "分母含 $\\sqrt{1+x^3}$ 提示我们需要分子上出现 $x^2$，换序后恰好得到 $\\frac{1}{2}x^2$。"
    },
    {
      id: 228, sec: 3, typeId: 206, page: 120, kind: "solve", diff: 2, tags: ["经典母题", "高频必考"],
      prompt: "求积分 $I = \\int_{\\frac{1}{4}}^{\\frac{1}{2}}\\mathrm{d}y\\int_{\\frac{1}{2}}^{\\sqrt{y}} e^{\\frac{y}{x}}\\,\\mathrm{d}x + \\int_{\\frac{1}{2}}^1 \\mathrm{d}y \\int_y^{\\sqrt{y}} e^{\\frac{y}{x}}\\,\\mathrm{d}x$。",
      answer: "$\\dfrac{3}{8}e - \\dfrac{1}{2}\\sqrt{e}$",
      hint: "画图把两块区域拼接在一起，正好是由 $y=x^2$ 和 $y=x$ 围成、$x\\in[\\frac{1}{2},1]$ 的单个 X 型区域！",
      solution: "画图可知：<br>• 第一块：$\\frac{1}{4}\\le y\\le\\frac{1}{2},\\;\\frac{1}{2}\\le x\\le\\sqrt{y}$（即 $x^2\\le y\\le\\frac{1}{2}$）；<br>• 第二块：$\\frac{1}{2}\\le y\\le 1,\\;y\\le x\\le\\sqrt{y}$（即 $x^2\\le y\\le x$ 与 $\\frac{1}{2}\\le y\\le x$）。<br>两者合并为单个 X 型区域：$D=\\{(x,y)\\mid \\frac{1}{2}\\le x\\le 1,\\,x^2\\le y\\le x\\}$。交换积分次序：$$I = \\int_{1/2}^1 \\mathrm{d}x \\int_{x^2}^x e^{\\frac{y}{x}}\\,\\mathrm{d}y = \\int_{1/2}^1 x\\left(e - e^x\\right)\\mathrm{d}x.$$分别积分：$\\int_{1/2}^1 ex\\,\\mathrm{d}x = \\frac{e}{2}\\left(1-\\frac{1}{4}\\right)=\\frac{3}{8}e$；$\\int_{1/2}^1 xe^x\\,\\mathrm{d}x = \\left[(x-1)e^x\\right]_{1/2}^1 = 0 - (-\\frac{1}{2}e^{1/2}) = \\frac{1}{2}\\sqrt{e}$。<br>因此 $I = \\dfrac{3}{8}e - \\dfrac{1}{2}\\sqrt{e}$。",
      keyPoint: "看到两项同被积函数 $e^{y/x}$ 对 $x$ 积分时，画图拼接往往能合成一个超简单的单积分！"
    },

    // ===== 题型 52：在极坐标系下计算二重积分 =====
    {
      id: 229, sec: 3, typeId: 207, page: 121, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "计算二重积分 $\\iint\\limits_D \\cos(x^2+y^2)\\,\\mathrm{d}x\\,\\mathrm{d}y$，其中 $D$ 是由 $y=\\dfrac{\\sqrt{3}}{3}x,\\;y=\\sqrt{3}x$ 与圆 $x^2+y^2=\\dfrac{\\pi}{2}$ 所围成的在第一象限的闭区域。",
      answer: "$\\dfrac{\\pi}{12}$",
      hint: "极坐标下 $\\theta\\in[\\frac{\\pi}{6},\\frac{\\pi}{3}],\\;0\\le r\\le\\sqrt{\\frac{\\pi}{2}}$，别忘乘面积元素的 $r$！",
      solution: "在极坐标下，直线 $y=\\frac{\\sqrt{3}}{3}x$ 对应 $\\theta=\\frac{\\pi}{6}$，$y=\\sqrt{3}x$ 对应 $\\theta=\\frac{\\pi}{3}$，圆对应 $r=\\sqrt{\\frac{\\pi}{2}}$。于是$$I = \\int_{\\pi/6}^{\\pi/3}\\mathrm{d}\\theta\\int_0^{\\sqrt{\\pi/2}}\\cos(r^2)\\,r\\,\\mathrm{d}r = \\frac{\\pi}{6}\\cdot\\frac{1}{2}\\left[\\sin(r^2)\\right]_0^{\\sqrt{\\pi/2}} = \\frac{\\pi}{12}\\sin\\frac{\\pi}{2} = \\frac{\\pi}{12}.$$",
      keyPoint: "最标准的极坐标入门题：记住 $\\mathrm{d}x\\,\\mathrm{d}y=r\\,\\mathrm{d}r\\,\\mathrm{d}\\theta$，那个 $r$ 刚好用来凑 $\\mathrm{d}(r^2)$。"
    },
    {
      id: 230, sec: 3, typeId: 207, page: 121, kind: "solve", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "计算 $\\iint\\limits_D \\dfrac{\\mathrm{d}x\\,\\mathrm{d}y}{\\sqrt{x^2+y^2}}$，其中 $D$ 是由 $x^2+y^2=1,\\,x^2+y^2=2x,\\,y=0$ 所围区域在第一象限的部分，且 $x\\ge\\dfrac{1}{2}$。",
      answer: "$\\sqrt{3}-\\dfrac{\\pi}{3}$",
      hint: "两圆极坐标方程分别是 $r=1$ 和 $r=2\\cos\\theta$，交点角度满足 $2\\cos\\theta=1\\Rightarrow\\theta=\\frac{\\pi}{3}$。",
      solution: "两圆 $r=1$ 与 $r=2\\cos\\theta$ 在第一象限的交点满足 $\\cos\\theta=\\frac{1}{2}$，即 $\\theta=\\frac{\\pi}{3}$，$x=r\\cos\\theta=\\frac{1}{2}$。故月牙形区域 $D$ 为 $0\\le\\theta\\le\\frac{\\pi}{3},\\;1\\le r\\le 2\\cos\\theta$（此时自动有 $x=r\\cos\\theta\\ge\\frac{1}{2}$）。<br>转极坐标（$r$ 刚好约掉！）：$$I = \\int_0^{\\pi/3}\\mathrm{d}\\theta\\int_1^{2\\cos\\theta}\\frac{1}{r}\\cdot r\\,\\mathrm{d}r = \\int_0^{\\pi/3}(2\\cos\\theta-1)\\,\\mathrm{d}\\theta = \\left[2\\sin\\theta-\\theta\\right]_0^{\\pi/3} = \\sqrt{3}-\\frac{\\pi}{3}.$$",
      keyPoint: "偏心圆与单位圆相交求月牙形区域，交角通常是 $\\frac{\\pi}{3}$ 或 $\\frac{\\pi}{4}$。"
    },
    {
      id: 231, sec: 3, typeId: 207, page: 121, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "已知平面区域 $D=\\{(r,\\theta)\\mid 2\\le r\\le 2(1+\\cos\\theta),\\,-\\dfrac{\\pi}{2}\\le\\theta\\le\\dfrac{\\pi}{2}\\}$，计算二重积分 $\\iint\\limits_D x\\,\\mathrm{d}x\\,\\mathrm{d}y$。",
      answer: "$5\\pi+\\dfrac{32}{3}$",
      hint: "区域和被积函数 $x=r\\cos\\theta$ 都关于 $x$ 轴对称（$\\theta\\to -\\theta$ 不变），可取 $2$ 倍 $\\theta\\in[0,\\frac{\\pi}{2}]$ 计算。",
      solution: "利用对称性：$$I = 2\\int_0^{\\pi/2}\\cos\\theta\\,\\mathrm{d}\\theta\\int_2^{2(1+\\cos\\theta)} r^2\\,\\mathrm{d}r = \\frac{16}{3}\\int_0^{\\pi/2}\\cos\\theta\\left[(1+\\cos\\theta)^3-1\\right]\\mathrm{d}\\theta.$$展开 $(1+\\cos\\theta)^3-1 = 3\\cos\\theta + 3\\cos^2\\theta + \\cos^3\\theta$，逐项套用华里士公式：<br>$$I = \\frac{16}{3}\\int_0^{\\pi/2}(3\\cos^2\\theta+3\\cos^3\\theta+\\cos^4\\theta)\\,\\mathrm{d}\\theta = \\frac{16}{3}\\left(3\\cdot\\frac{\\pi}{4} + 3\\cdot\\frac{2}{3} + \\frac{3\\pi}{16}\\right) = \\frac{16}{3}\\left(\\frac{15\\pi}{16}+2\\right) = 5\\pi + \\frac{32}{3}.$$",
      keyPoint: "极坐标里出现 $\\int_0^{\\pi/2}\\cos^n\\theta\\,\\mathrm{d}\\theta$ 直接用华里士（点火）公式，既快又不易算错！"
    },
    {
      id: 232, sec: 3, typeId: 207, page: 122, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "已知平面区域 $D=\\{(x,y)\\mid \\sqrt{1-y^2}\\le x\\le 1,\\,-1\\le y\\le 1\\}$，计算 $\\iint\\limits_D \\dfrac{x}{\\sqrt{x^2+y^2}}\\,\\mathrm{d}x\\,\\mathrm{d}y$。",
      answer: "$\\ln(1+\\sqrt{2})-\\dfrac{\\sqrt{2}}{2}$",
      hint: "由对称性取上半边 $0\\le y\\le 1,\\;\\sqrt{1-y^2}\\le x\\le 1$ 乘 $2$，极坐标下 $\\theta\\in[0,\\frac{\\pi}{4}]$，$r\\in[1,\\frac{1}{\\cos\\theta}]$！",
      solution: "区域 $D$ 位于单位圆右侧、竖直线 $x=1$ 左侧，交点 $(1,\\pm 1)$ 对应 $\\theta=\\pm\\frac{\\pi}{4}$。利用关于 $x$ 轴对称性：$$I = 2\\int_0^{\\pi/4}\\mathrm{d}\\theta\\int_1^{\\sec\\theta}\\frac{r\\cos\\theta}{r}\\cdot r\\,\\mathrm{d}r = \\int_0^{\\pi/4}\\cos\\theta(\\sec^2\\theta-1)\\,\\mathrm{d}\\theta = \\int_0^{\\pi/4}(\\sec\\theta-\\cos\\theta)\\,\\mathrm{d}\\theta.$$积分得 $$\\left[\\ln|\\sec\\theta+\\tan\\theta|-\\sin\\theta\\right]_0^{\\pi/4} = \\ln(\\sqrt{2}+1)-\\frac{\\sqrt{2}}{2}.$$",
      keyPoint: "竖直线 $x=1$ 的极坐标方程是 $r=\\sec\\theta$，熟记 $\\int\\sec\\theta\\,\\mathrm{d}\\theta=\\ln|\\sec\\theta+\\tan\\theta|+C$！"
    },
    {
      id: 233, sec: 3, typeId: 207, page: 122, kind: "solve", diff: 2, tags: ["易错陷阱", "经典母题"],
      prompt: "已知平面区域 $D=\\{(x,y)\\mid y-2\\le x\\le\\sqrt{4-y^2},\\,0\\le y\\le 2\\}$，计算 $I=\\iint\\limits_D \\dfrac{(x-y)^2}{x^2+y^2}\\,\\mathrm{d}x\\,\\mathrm{d}y$。",
      answer: "$2\\pi-2$",
      hint: "区域 $D$ 由第一象限的四分之一圆 $D_1$ 和第二象限的三角形 $D_2$ 组成！分两块用极坐标，斜线 $y-x=2$ 为 $r=\\frac{2}{\\sin\\theta-\\cos\\theta}$。",
      solution: "将 $D$ 分成第一象限的四分之一圆 $D_1$（$0\\le\\theta\\le\\frac{\\pi}{2},\\;0\\le r\\le 2$）与第二象限三角形 $D_2$（$\\frac{\\pi}{2}\\le\\theta\\le\\pi,\\;0\\le r\\le\\frac{2}{\\sin\\theta-\\cos\\theta}$）。被积函数化为 $\\frac{(x-y)^2}{x^2+y^2}=(\\cos\\theta-\\sin\\theta)^2=1-\\sin 2\\theta$。<br>① 在 $D_1$ 上：$$I_1 = \\int_0^{\\pi/2}(1-\\sin 2\\theta)\\,\\mathrm{d}\\theta\\int_0^2 r\\,\\mathrm{d}r = 2\\left[\\theta+\\frac{1}{2}\\cos 2\\theta\\right]_0^{\\pi/2} = 2\\left(\\frac{\\pi}{2}-1\\right) = \\pi-2.$$<br>② 在 $D_2$ 上：$$I_2 = \\int_{\\pi/2}^{\\pi}(\\sin\\theta-\\cos\\theta)^2\\,\\mathrm{d}\\theta\\int_0^{\\frac{2}{\\sin\\theta-\\cos\\theta}} r\\,\\mathrm{d}r = \\int_{\\pi/2}^{\\pi} 2\\,\\mathrm{d}\\theta = \\pi.$$（巧妙处：$(\\sin\\theta-\\cos\\theta)^2$ 与分母完全约掉了！）<br>综上，$I = I_1 + I_2 = 2\\pi-2$。",
      keyPoint: "被积函数是关于 $x,y$ 的零次齐次式时，转极坐标后只剩 $\\theta$ 的函数，遇到斜线边界往往神奇约分！"
    },
    {
      id: 234, sec: 3, typeId: 207, page: 122, kind: "solve", diff: 3, tags: ["技巧题", "经典母题"],
      prompt: "设有界区域 $D$ 是 $x^2+y^2=1$ 和直线 $y=x$ 以及 $x$ 轴在第一象限围成的部分，计算二重积分 $\\iint\\limits_D e^{(x+y)^2}(x^2-y^2)\\,\\mathrm{d}x\\,\\mathrm{d}y$。",
      answer: "$\\dfrac{(e-1)^2}{8}$",
      hint: "极坐标下 $(x+y)^2 = r^2(1+\\sin 2\\theta)$，而它的对 $\\theta$ 导数正好是 $2r^2\\cos 2\\theta$！先对 $\\theta$ 积分！",
      solution: "极坐标下 $D:0\\le r\\le 1,\\;0\\le\\theta\\le\\frac{\\pi}{4}$。注意到 $(x+y)^2 = r^2(1+\\sin 2\\theta)$，且 $x^2-y^2 = r^2\\cos 2\\theta$。<strong>先对 $\\theta$ 积分</strong>：$$I = \\int_0^1 r^3\\,\\mathrm{d}r \\int_0^{\\pi/4} e^{r^2(1+\\sin 2\\theta)}\\cos 2\\theta\\,\\mathrm{d}\\theta = \\int_0^1 \\frac{r}{2}\\left[e^{r^2(1+\\sin 2\\theta)}\\right]_{\\theta=0}^{\\theta=\\pi/4}\\mathrm{d}r = \\frac{1}{2}\\int_0^1 r(e^{2r^2}-e^{r^2})\\,\\mathrm{d}r.$$令 $u=r^2$：$$I = \\frac{1}{4}\\int_0^1 (e^{2u}-e^u)\\,\\mathrm{d}u = \\frac{1}{4}\\left[\\frac{e^{2u}}{2}-e^u\\right]_0^1 = \\frac{1}{4}\\left(\\frac{e^2}{2}-e+\\frac{1}{2}\\right) = \\frac{(e-1)^2}{8}.$$",
      keyPoint: "极坐标不一定是先 $r$ 后 $\\theta$！当出现 $e^{r^2(1+\\sin 2\\theta)}\\cos 2\\theta$ 时，先对 $\\theta$ 积分直接凑微分！"
    },
    {
      id: 235, sec: 3, typeId: 207, page: 122, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设平面区域 $D$ 由直线 $x=1,\\,x=2,\\,y=x$ 与 $x$ 轴围成，计算 $\\iint\\limits_D \\dfrac{\\sqrt{x^2+y^2}}{x}\\,\\mathrm{d}x\\,\\mathrm{d}y$。",
      answer: "$\\dfrac{3}{4}\\left[\\sqrt{2}+\\ln(1+\\sqrt{2})\\right]$",
      hint: "转极坐标：$0\\le\\theta\\le\\frac{\\pi}{4},\\;\\sec\\theta\\le r\\le 2\\sec\\theta$，再用 $\\int\\sec^3\\theta\\,\\mathrm{d}\\theta = \\frac{1}{2}(\\sec\\theta\\tan\\theta + \\ln|\\sec\\theta+\\tan\\theta|)+C$。",
      solution: "区域 $D$ 在极坐标下为 $0\\le\\theta\\le\\frac{\\pi}{4},\\;\\frac{1}{\\cos\\theta}\\le r\\le\\frac{2}{\\cos\\theta}$。于是$$I = \\int_0^{\\pi/4}\\mathrm{d}\\theta\\int_{\\sec\\theta}^{2\\sec\\theta}\\frac{r}{r\\cos\\theta}\\cdot r\\,\\mathrm{d}r = \\int_0^{\\pi/4}\\sec\\theta\\cdot\\frac{3}{2}\\sec^2\\theta\\,\\mathrm{d}\\theta = \\frac{3}{2}\\int_0^{\\pi/4}\\sec^3\\theta\\,\\mathrm{d}\\theta.$$利用常用积分公式 $\\int\\sec^3\\theta\\,\\mathrm{d}\\theta = \\frac{1}{2}(\\sec\\theta\\tan\\theta+\\ln|\\sec\\theta+\\tan\\theta|)+C$：$$I = \\frac{3}{4}\\left[\\sec\\theta\\tan\\theta+\\ln|\\sec\\theta+\\tan\\theta|\\right]_0^{\\pi/4} = \\frac{3}{4}\\left[\\sqrt{2}+\\ln(1+\\sqrt{2})\\right].$$",
      keyPoint: "直角坐标下直接对 $y$ 用 $\\int\\sqrt{x^2+y^2}\\,\\mathrm{d}y$ 也可做，但转极坐标配合 $\\int\\sec^3\\theta\\,\\mathrm{d}\\theta$ 更加干脆！"
    },
    {
      id: 236, sec: 3, typeId: 207, page: 122, kind: "solve", diff: 1, tags: ["高频必考", "技巧题"],
      prompt: "已知平面区域 $D=\\{(x,y)\\mid x^2+y^2\\le 2y\\}$，计算二重积分 $\\iint\\limits_D (x+1)^2\\,\\mathrm{d}x\\,\\mathrm{d}y$。",
      answer: "$\\dfrac{5\\pi}{4}$",
      hint: "把圆心平移到原点：$x^2+(y-1)^2\\le 1$！展开 $(x+1)^2=x^2+2x+1$，用对称性瞬间出答案。",
      solution: "区域 $D:x^2+(y-1)^2\\le 1$ 是以 $(0,1)$ 为圆心、半径为 $1$ 的圆，关于 $y$ 轴对称。展开被积函数：$$I = \\iint\\limits_D (x^2+2x+1)\\,\\mathrm{d}x\\,\\mathrm{d}y.$$其中 $2x$ 对 $x$ 为奇函数，积分为 $0$；$\\iint_D 1\\,\\mathrm{d}\\sigma = \\pi\\cdot 1^2 = \\pi$；对 $\\iint_D x^2\\,\\mathrm{d}\\sigma$ 作平移 $u=x,\\,v=y-1$（$u^2+v^2\\le 1$），由轮换对称性得$$\\iint\\limits_{u^2+v^2\\le 1} u^2\\,\\mathrm{d}u\\,\\mathrm{d}v = \\frac{1}{2}\\iint\\limits_{u^2+v^2\\le 1}(u^2+v^2)\\,\\mathrm{d}u\\,\\mathrm{d}v = \\frac{1}{2}\\int_0^{2\\pi}\\mathrm{d}\\theta\\int_0^1 r^3\\,\\mathrm{d}r = \\frac{\\pi}{4}.$$因此 $I = \\dfrac{\\pi}{4}+\\pi = \\dfrac{5\\pi}{4}$。",
      keyPoint: "圆域 $x^2+y^2\\le 2y$ 不一定要硬算 $r=2\\sin\\theta$，平移圆心到原点后再用轮换对称性能省 80% 计算！"
    },
    {
      id: 237, sec: 3, typeId: 207, page: 123, kind: "solve", diff: 3, tags: ["经典母题", "易错陷阱"],
      prompt: "已知平面区域 $D=\\{(x,y)\\mid (x-1)^2+y^2\\le 1\\}$，计算二重积分 $\\iint\\limits_D |\\sqrt{x^2+y^2}-1|\\,\\mathrm{d}x\\,\\mathrm{d}y$。",
      answer: "$3\\sqrt{3}-\\dfrac{\\pi}{9}-\\dfrac{32}{9}$",
      hint: "极坐标下 $D:r\\le 2\\cos\\theta$，利用关于 $x$ 轴对称取上半边乘 $2$，再以单位圆 $r=1$（交角 $\\theta=\\frac{\\pi}{3}$）为界去绝对值！",
      solution: "将 $D$ 转为极坐标：$r\\le 2\\cos\\theta\\;(-\\frac{\\pi}{2}\\le\\theta\\le\\frac{\\pi}{2})$，被积函数为 $|r-1|$。因区域与被积函数均关于 $x$ 轴对称，故取上半区乘 $2$。圆 $r=1$ 与 $r=2\\cos\\theta$ 在第一象限交于 $\\theta=\\frac{\\pi}{3}$，分两段去绝对值：$$I = 2\\int_0^{\\pi/3}\\mathrm{d}\\theta\\left[\\int_0^1(1-r)r\\,\\mathrm{d}r + \\int_1^{2\\cos\\theta}(r-1)r\\,\\mathrm{d}r\\right] + 2\\int_{\\pi/3}^{\\pi/2}\\mathrm{d}\\theta\\int_0^{2\\cos\\theta}(1-r)r\\,\\mathrm{d}r.$$计算内层积分：<br>• $\\int_0^1(r-r^2)\\,\\mathrm{d}r = \\frac{1}{6}$；<br>• $\\int_1^{2\\cos\\theta}(r^2-r)\\,\\mathrm{d}r = \\frac{8}{3}\\cos^3\\theta - 2\\cos^2\\theta + \\frac{1}{6}$；<br>• $\\int_0^{2\\cos\\theta}(r-r^2)\\,\\mathrm{d}r = 2\\cos^2\\theta - \\frac{8}{3}\\cos^3\\theta$。<br>注意到 $\\int_0^{\\pi/3}\\frac{1}{3}\\,\\mathrm{d}\\theta = \\frac{\\pi}{9}$；结合 $\\int(\\frac{8}{3}\\cos^3\\theta-2\\cos^2\\theta)\\,\\mathrm{d}\\theta = \\frac{8}{3}(\\sin\\theta-\\frac{1}{3}\\sin^3\\theta)-(\\theta+\\frac{1}{2}\\sin 2\\theta)$：<br>• 从 $0$ 到 $\\frac{\\pi}{3}$：$\\frac{8}{3}(\\frac{\\sqrt{3}}{2}-\\frac{\\sqrt{3}}{8})-(\\frac{\\pi}{3}+\\frac{\\sqrt{3}}{4}) = \\frac{3\\sqrt{3}}{4}-\\frac{\\pi}{3}$；<br>• 从 $\\frac{\\pi}{3}$ 到 $\\frac{\\pi}{2}$ 取相反数：$-\\left[\\frac{16}{9}-\\frac{\\pi}{2}-(\\frac{3\\sqrt{3}}{4}-\\frac{\\pi}{3})\\right] = \\frac{3\\sqrt{3}}{4}+\\frac{\\pi}{6}-\\frac{16}{9}$。<br>相加乘 $2$：$$I = 2\\left(\\frac{\\pi}{9} + \\frac{3\\sqrt{3}}{2} - \\frac{\\pi}{6} - \\frac{16}{9}\\right) = 3\\sqrt{3} - \\frac{\\pi}{9} - \\frac{32}{9}.$$",
      keyPoint: "含 $|r-1|$ 的二重积分务必先找 $r=1$ 与边界圆的交角 $\\theta=\\frac{\\pi}{3}$，在内外两侧分别脱绝对值！"
    },
    {
      id: 238, sec: 3, typeId: 207, page: 123, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设 $D$ 是由直线 $y=1,\\,y=x,\\,y=-x$ 围成的有界区域，计算二重积分 $\\iint\\limits_D \\dfrac{x^2-xy-y^2}{x^2+y^2}\\,\\mathrm{d}x\\,\\mathrm{d}y$。",
      answer: "$1-\\dfrac{\\pi}{2}$",
      hint: "区域 $D$ 关于 $y$ 轴对称，$-xy$ 项直接归零！剩下 $\\frac{x^2-y^2}{x^2+y^2}=\\cos 2\\theta$ 在极坐标 $\\theta\\in[\\frac{\\pi}{4},\\frac{3\\pi}{4}],\\;0\\le r\\le\\frac{1}{\\sin\\theta}$ 下轻松秒算。",
      solution: "区域 $D$ 关于 $y$ 轴对称，被积函数中 $\\frac{-xy}{x^2+y^2}$ 对 $x$ 为奇函数，积分为 $0$。其余部分为偶函数，转极坐标并取右半边（$\\theta\\in[\\frac{\\pi}{4},\\frac{\\pi}{2}],\\;0\\le r\\le\\csc\\theta$）乘 $2$：$$I = 2\\int_{\\pi/4}^{\\pi/2}\\cos 2\\theta\\,\\mathrm{d}\\theta\\int_0^{\\csc\\theta} r\\,\\mathrm{d}r = \\int_{\\pi/4}^{\\pi/2}\\frac{1-2\\sin^2\\theta}{\\sin^2\\theta}\\,\\mathrm{d}\\theta = \\int_{\\pi/4}^{\\pi/2}(\\csc^2\\theta-2)\\,\\mathrm{d}\\theta.$$计算得 $$\\left[-\\cot\\theta-2\\theta\\right]_{\\pi/4}^{\\pi/2} = (0-\\pi) - (-1-\\frac{\\pi}{2}) = 1-\\frac{\\pi}{2}.$$",
      keyPoint: "看到 $\\frac{x^2-y^2}{x^2+y^2}$ 立刻联想到 $\\cos 2\\theta=1-2\\sin^2\\theta$，与 $\\csc^2\\theta$ 一碰就散！"
    },

    // ===== 题型 53：在极坐标系下改变积分次序 =====
    {
      id: 239, sec: 3, typeId: 208, page: 123, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "二重积分 $I = \\int_0^1 \\mathrm{d}x \\int_{1-x}^{\\sqrt{1-x^2}} f(x^2+y^2)\\,\\mathrm{d}y$ 在极坐标系下可表示为（ ）。",
      options: [
        { key: "A", text: "$\\int_0^{\\frac{\\pi}{2}}\\mathrm{d}\\theta\\int_1^{\\frac{1}{\\cos\\theta+\\sin\\theta}} f(\\rho^2)\\rho\\,\\mathrm{d}\\rho$" },
        { key: "B", text: "$\\int_0^{\\frac{\\pi}{2}}\\mathrm{d}\\theta\\int_{\\frac{1}{\\cos\\theta+\\sin\\theta}}^1 f(\\rho^2)\\rho\\,\\mathrm{d}\\rho$" },
        { key: "C", text: "$\\int_0^{\\frac{\\pi}{2}}\\mathrm{d}\\theta\\int_{\\sin\\theta}^{1-\\cos\\theta} f(\\rho^2)\\rho\\,\\mathrm{d}\\rho$" },
        { key: "D", text: "$\\int_0^{\\frac{\\pi}{2}}\\mathrm{d}\\theta\\int_{1-\\cos\\theta}^{\\sin\\theta} f(\\rho^2)\\rho\\,\\mathrm{d}\\rho$" }
      ],
      answer: "B",
      hint: "弓形区域夹在直线 $x+y=1$（下限）与单位圆 $x^2+y^2=1$（上限）之间，在第一象限。",
      solution: "原区域为第一象限内直线 $x+y=1$ 上方、圆 $x^2+y^2=1$ 下方的弓形，角度范围为 $0\\le\\theta\\le\\frac{\\pi}{2}$。<br>• 内边界：$x+y=1 \\implies \\rho(\\cos\\theta+\\sin\\theta)=1 \\implies \\rho = \\frac{1}{\\cos\\theta+\\sin\\theta}$；<br>• 外边界：$x^2+y^2=1 \\implies \\rho = 1$。<br>因此 $I = \\int_0^{\\frac{\\pi}{2}}\\mathrm{d}\\theta\\int_{\\frac{1}{\\cos\\theta+\\sin\\theta}}^1 f(\\rho^2)\\rho\\,\\mathrm{d}\\rho$，选 <strong>B</strong>。",
      keyPoint: "斜线 $x+y=1$ 靠近原点作下限，圆弧 $\\rho=1$ 在外侧作上限。"
    },
    {
      id: 240, sec: 3, typeId: 208, page: 123, kind: "mcq", diff: 1, tags: ["高频必考", "易错陷阱"],
      prompt: "函数 $f(x,y)$ 在 $\\mathbf{R}^2$ 上连续，$I = \\int_0^2 \\mathrm{d}x \\int_0^{\\sqrt{3}x} f(x,y)\\,\\mathrm{d}y + \\int_2^4 \\mathrm{d}x \\int_0^{\\sqrt{16-x^2}} f(x,y)\\,\\mathrm{d}y$ 的极坐标形式为（ ）。",
      options: [
        { key: "A", text: "$\\int_0^{\\frac{\\pi}{3}}\\mathrm{d}\\theta\\int_0^4 f(r\\cos\\theta,r\\sin\\theta)\\,\\mathrm{d}r$" },
        { key: "B", text: "$\\int_0^{\\frac{\\pi}{3}}\\mathrm{d}\\theta\\int_0^4 f(r\\cos\\theta,r\\sin\\theta)r\\,\\mathrm{d}r$" },
        { key: "C", text: "$\\int_0^{\\frac{\\pi}{6}}\\mathrm{d}\\theta\\int_0^4 f(r\\cos\\theta,r\\sin\\theta)\\,\\mathrm{d}r$" },
        { key: "D", text: "$\\int_0^{\\frac{\\pi}{6}}\\mathrm{d}\\theta\\int_0^4 f(r\\cos\\theta,r\\sin\\theta)r\\,\\mathrm{d}r$" }
      ],
      answer: "B",
      hint: "两块合起来正是半径 $4$、圆心角 $\\arctan\\sqrt{3}=\\frac{\\pi}{3}$ 的扇形！别忘了面积元素里的 $r$！",
      solution: "直线 $y=\\sqrt{3}x$（斜率 $\\sqrt{3}=\\tan\\frac{\\pi}{3}$）与圆 $x^2+y^2=16$（半径 $4$）正好交于 $(2,2\\sqrt{3})$。故两块合并为一个扇形：$0\\le\\theta\\le\\frac{\\pi}{3},\\;0\\le r\\le 4$。再带上面积元素 $r\\,\\mathrm{d}r\\,\\mathrm{d}\\theta$，故选 <strong>B</strong>。",
      keyPoint: "A/B 专门考有没有漏乘 $r$！转极坐标写完第一件事就是核对末尾有没有 $r\\,\\mathrm{d}r$。"
    },
    {
      id: 241, sec: 3, typeId: 208, page: 123, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "二重积分 $\\int_0^1 \\mathrm{d}x \\int_x^1 (x^2+y^2)\\,\\mathrm{d}y$ 在极坐标系下可表示为（ ）。",
      options: [
        { key: "A", text: "$\\int_0^{\\frac{\\pi}{4}}\\mathrm{d}\\theta\\int_0^{\\frac{1}{\\cos\\theta}} \\rho^2\\,\\mathrm{d}\\rho$" },
        { key: "B", text: "$\\int_0^{\\frac{\\pi}{4}}\\mathrm{d}\\theta\\int_0^{\\frac{1}{\\cos\\theta}} \\rho^3\\,\\mathrm{d}\\rho$" },
        { key: "C", text: "$\\int_{\\frac{\\pi}{4}}^{\\frac{\\pi}{2}}\\mathrm{d}\\theta\\int_0^{\\frac{1}{\\sin\\theta}} \\rho^2\\,\\mathrm{d}\\rho$" },
        { key: "D", text: "$\\int_{\\frac{\\pi}{4}}^{\\frac{\\pi}{2}}\\mathrm{d}\\theta\\int_0^{\\frac{1}{\\sin\\theta}} \\rho^3\\,\\mathrm{d}\\rho$" }
      ],
      answer: "D",
      hint: "区域在 $y=x$ <strong>上方</strong>（$\\theta\\in[\\frac{\\pi}{4},\\frac{\\pi}{2}]$），上边界是水平线 $y=1\\iff\\rho=\\frac{1}{\\sin\\theta}$，被积函数 $\\rho^2\\cdot\\rho=\\rho^3$！",
      solution: "原区域为 $0\\le x\\le 1,\\;x\\le y\\le 1$，是直线 $y=x$ 与 $y$ 轴、$y=1$ 围成的上三角形，故 $\\frac{\\pi}{4}\\le\\theta\\le\\frac{\\pi}{2}$。上边界 $y=1\\implies\\rho\\sin\\theta=1\\implies\\rho=\\frac{1}{\\sin\\theta}$。被积函数为 $(x^2+y^2)\\rho\\,\\mathrm{d}\\rho\\,\\mathrm{d}\\theta = \\rho^3\\,\\mathrm{d}\\rho\\,\\mathrm{d}\\theta$，故选 <strong>D</strong>。",
      keyPoint: "双陷阱：一要看清在 $y=x$ 上方（$\\frac{\\pi}{4}\\to\\frac{\\pi}{2}$ 配 $\\frac{1}{\\sin\\theta}$），二别忘把 $\\rho^2$ 乘面积元素的 $\\rho$ 变成 $\\rho^3$！"
    },
    {
      id: 242, sec: 3, typeId: 208, page: 124, kind: "mcq", diff: 2, tags: ["高频必考"],
      prompt: "已知函数 $f(x,y)$ 在 $\\mathbf{R}^2$ 上连续，则 $\\int_0^{\\frac{\\pi}{2}}\\mathrm{d}\\theta\\int_{2\\cos\\theta}^{4\\cos\\theta} f(r\\cos\\theta,r\\sin\\theta)r\\,\\mathrm{d}r =$（ ）。",
      options: [
        { key: "A", text: "$\\int_0^1 \\mathrm{d}x \\int_0^{\\sqrt{1-x^2}} f(x,y)\\,\\mathrm{d}y + \\int_1^2 \\mathrm{d}x \\int_0^{\\sqrt{4-x^2}} f(x,y)\\,\\mathrm{d}y$" },
        { key: "B", text: "$\\int_0^1 \\mathrm{d}x \\int_{\\sqrt{1-x^2}}^{\\sqrt{4-x^2}} f(x,y)\\,\\mathrm{d}y + \\int_1^2 \\mathrm{d}x \\int_0^{\\sqrt{4-x^2}} f(x,y)\\,\\mathrm{d}y$" },
        { key: "C", text: "$\\int_0^2 \\mathrm{d}x \\int_{\\sqrt{2x-x^2}}^{\\sqrt{4x-x^2}} f(x,y)\\,\\mathrm{d}y + \\int_2^4 \\mathrm{d}x \\int_0^{\\sqrt{4x-x^2}} f(x,y)\\,\\mathrm{d}y$" },
        { key: "D", text: "$\\int_0^2 \\mathrm{d}x \\int_0^{\\sqrt{2x-x^2}} f(x,y)\\,\\mathrm{d}y + \\int_2^4 \\mathrm{d}x \\int_0^{\\sqrt{4x-x^2}} f(x,y)\\,\\mathrm{d}y$" }
      ],
      answer: "C",
      hint: "把极坐标还原成直角坐标圆：$r=2\\cos\\theta\\iff x^2+y^2=2x$，$r=4\\cos\\theta\\iff x^2+y^2=4x$！",
      solution: "内边界 $r=2\\cos\\theta$ 两边同乘 $r$ 得 $x^2+y^2=2x\\implies y=\\sqrt{2x-x^2}\\;(0\\le x\\le 2)$；外边界 $r=4\\cos\\theta$ 得 $x^2+y^2=4x\\implies y=\\sqrt{4x-x^2}\\;(0\\le x\\le 4)$。因 $\\theta\\in[0,\\frac{\\pi}{2}]$，区域位于第一象限两上半圆之间，在 $x=2$ 处拆成两块 X 型区域：<br>• $0\\le x\\le 2$：$\\sqrt{2x-x^2}\\le y\\le\\sqrt{4x-x^2}$；<br>• $2\\le x\\le 4$：$0\\le y\\le\\sqrt{4x-x^2}$。<br>故选 <strong>C</strong>。",
      keyPoint: "极坐标转回直角坐标时，给 $r=2a\\cos\\theta$ 两边同乘 $r$ 即可迅速还原 $x^2+y^2=2ax$。"
    },
    {
      id: 243, sec: 3, typeId: 208, page: 124, kind: "mcq", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "设 $D=\\{(x,y)\\mid x^2+y^2\\le 2x,\\,x^2+y^2\\le 2y\\}$，函数 $f(x,y)$ 在 $D$ 上连续，则 $\\iint\\limits_D f(x,y)\\,\\mathrm{d}x\\,\\mathrm{d}y =$（ ）。",
      options: [
        { key: "A", text: "$\\int_0^{\\frac{\\pi}{4}}\\mathrm{d}\\theta\\int_0^{2\\cos\\theta} f(r\\cos\\theta,r\\sin\\theta)r\\,\\mathrm{d}r + \\int_{\\frac{\\pi}{4}}^{\\frac{\\pi}{2}}\\mathrm{d}\\theta\\int_0^{2\\sin\\theta} f(r\\cos\\theta,r\\sin\\theta)r\\,\\mathrm{d}r$" },
        { key: "B", text: "$\\int_0^{\\frac{\\pi}{4}}\\mathrm{d}\\theta\\int_0^{2\\sin\\theta} f(r\\cos\\theta,r\\sin\\theta)r\\,\\mathrm{d}r + \\int_{\\frac{\\pi}{4}}^{\\frac{\\pi}{2}}\\mathrm{d}\\theta\\int_0^{2\\cos\\theta} f(r\\cos\\theta,r\\sin\\theta)r\\,\\mathrm{d}r$" },
        { key: "C", text: "$2\\int_0^1 \\mathrm{d}x \\int_{1-\\sqrt{1-x^2}}^{x} f(x,y)\\,\\mathrm{d}y$" },
        { key: "D", text: "$2\\int_0^1 \\mathrm{d}x \\int_{x}^{\\sqrt{2x-x^2}} f(x,y)\\,\\mathrm{d}y$" }
      ],
      answer: "B",
      hint: "“同时小于等于两个圆”即取 $r\\le\\min(2\\cos\\theta,2\\sin\\theta)$！在 $[0,\\frac{\\pi}{4}]$ 上谁更小？且题目没说 $f$ 对称，直接排除 C、D！",
      solution: "因为题目只说 $f(x,y)$ 连续，未假设 $f(x,y)=f(y,x)$，不能把区域切一半乘 $2$，故排除 C、D。<br>转极坐标得 $r\\le 2\\cos\\theta$ 且 $r\\le 2\\sin\\theta$（第一象限），交角为 $\\theta=\\frac{\\pi}{4}$：<br>• 当 $0\\le\\theta\\le\\frac{\\pi}{4}$ 时，$\\sin\\theta\\le\\cos\\theta$，取较小的上界 $r=2\\sin\\theta$；<br>• 当 $\\frac{\\pi}{4}\\le\\theta\\le\\frac{\\pi}{2}$ 时，$\\cos\\theta\\le\\sin\\theta$，取较小的上界 $r=2\\cos\\theta$。<br>故选 <strong>B</strong>。",
      keyPoint: "公共交集区域取 $\\min$，并集区域取 $\\max$！用 $\\theta=0$ 代入检验：$2\\sin 0=0$ 正确，$2\\cos 0=2$ 错！"
    }
  ]
};
