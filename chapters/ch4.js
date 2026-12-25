// 高等数学习题精选精解（专科版）第二版 · 第四章 微分方程
// 完整 2 节核心内容 + 17 个题型 + 57 道习题精解（全部经 SymPy 核验）
// 教材页码：P125–P136（PDF p.129–p.140）

window.CHAPTER_PARTS = window.CHAPTER_PARTS || {};
window.CHAPTER_PARTS["ch4"] = {
  chapterId: 4,
  chapterTitle: "第四章 微分方程",
  chapterShort: "微分方程",
  pages: "P125–P136",
  sections: [
    { id: 1, name: "第一节 一阶微分方程", short: "一·一阶方程", pages: "P125–P131" },
    { id: 2, name: "第二节 二阶常系数线性微分方程", short: "二·二阶方程", pages: "P131–P136" }
  ],
  types: [
    { id: 1, sec: 1, name: "验证所给函数是否为微分方程的解" },
    { id: 2, sec: 1, name: "用分离变量法求解的综合题" },
    { id: 3, sec: 1, name: "求满足初始条件的特解" },
    { id: 4, sec: 1, name: "作代换化为可计算的微分方程" },
    { id: 5, sec: 1, name: "求一阶线性微分方程的通解" },
    { id: 6, sec: 1, name: "求一阶线性微分方程的特解" },
    { id: 7, sec: 1, name: "积分方程化为一阶微分方程" },
    { id: 8, sec: 1, name: "已知特解（或通解）反求一阶线性微分方程" },
    { id: 9, sec: 1, name: "有关一阶线性微分方程的应用题" },
    { id: 10, sec: 2, name: "求二阶常系数线性齐次微分方程的解" },
    { id: 11, sec: 2, name: "作代换化为二阶常系数线性齐次微分方程" },
    { id: 12, sec: 2, name: "积分方程化为二阶常系数线性齐次微分方程" },
    { id: 13, sec: 2, name: "有关二阶常系数线性微分方程的综合题" },
    { id: 14, sec: 2, name: "确定特解形式" },
    { id: 15, sec: 2, name: "求二阶常系数非齐次线性微分方程的通解" },
    { id: 16, sec: 2, name: "求二阶常系数非齐次线性微分方程的特解" },
    { id: 17, sec: 2, name: "已知通解反求微分方程" }
  ],
  notes: [
    {
      sec: 1,
      title: "第一节 一阶微分方程 · 基本概念",
      subtitle: "教材 P125",
      html: `
        <table class="formula-table">
          <thead>
            <tr><th>概念</th><th>核心定义 / 判定要点</th></tr>
          </thead>
          <tbody>
            <tr><td>微分方程</td><td>凡是含有自变量、未知函数及其导数或微分的方程。</td></tr>
            <tr><td>常微分方程</td><td>未知函数为一元函数的微分方程。</td></tr>
            <tr><td>阶</td><td>未知函数导数或微分的<strong>最高阶数</strong>称为微分方程的阶。</td></tr>
            <tr><td>线性微分方程</td><td>未知函数及其各阶导数<strong>均为一次幂</strong>（且无彼此相乘项）的方程。</td></tr>
            <tr><td>解</td><td>将函数 $y=y(x)$ 代入微分方程后能使方程成为<strong>恒等式</strong>的函数。</td></tr>
            <tr><td>通解</td><td>含有<strong>相互独立任意常数</strong>的个数等于微分方程的<strong>阶数</strong>的解。</td></tr>
            <tr><td>特解与初始条件</td><td>不含任意常数的解称为特解；确定任意常数的条件（如 $y|_{x=1}=2$）称为初始条件。</td></tr>
          </tbody>
        </table>
      `
    },
    {
      sec: 1,
      title: "第一节 一阶微分方程 · 可分离变量与一阶线性方程",
      subtitle: "教材 P126–P127",
      html: `
        <div class="formula-grid">
          <div class="formula-item">
            <h4>可分离变量的微分方程</h4>
            <p>形如 $f_1(x)g_1(y)\\mathrm{d}x + f_2(x)g_2(y)\\mathrm{d}y = 0$，分离变量（设 $g_1(y)f_2(x)\\neq 0$）得：</p>
            <p><span class="cloze">$\\displaystyle \\int \\frac{f_1(x)}{f_2(x)}\\,\\mathrm{d}x + \\int \\frac{g_2(y)}{g_1(y)}\\,\\mathrm{d}y = C$</span></p>
            <p><strong>易错提醒：</strong>除掉 $g_1(y)$ 时记得回头检验使 $g_1(y)=0$ 的常数解是否已包含在通解中！</p>
          </div>
          <div class="formula-item">
            <h4>一阶线性微分方程</h4>
            <p>标准形式：$\\dfrac{\\mathrm{d}y}{\\mathrm{d}x} + P(x)y = Q(x)$（<strong>先化首系数为 $1$！</strong>）</p>
            <p>齐次（$Q(x)=0$）通解：<span class="cloze">$y = C\\mathrm{e}^{-\\int P(x)\\,\\mathrm{d}x}$</span></p>
            <p>非齐次通解公式：<span class="cloze">$y = \\mathrm{e}^{-\\int P(x)\\,\\mathrm{d}x}\\left[\\int Q(x)\\mathrm{e}^{\\int P(x)\\,\\mathrm{d}x}\\,\\mathrm{d}x + C\\right]$</span></p>
          </div>
        </div>
        <div class="note-callout">
          <strong>考场高频转化技巧：</strong><br>
          ① <strong>换元法：</strong>遇 $y'=f(ax+by+c)$ 令 $u=ax+by+c$；齐次方程 $y'=f(y/x)$ 令 $u=y/x$（$y=ux,\\;y'=u+xu'$）。<br>
          ② <strong>调换自变量与因变量：</strong>遇关于 $y$ 非线性、关于 $x$ 线性（如 $y\\,\\mathrm{d}x+(x-3y^2)\\,\\mathrm{d}y=0$）时，改写为 $\\frac{\\mathrm{d}x}{\\mathrm{d}y}+P(y)x=Q(y)$！<br>
          ③ <strong>积分方程转微分方程：</strong>变上限积分先做换元把 $x$ 从被积函数里移出，再两边求导并代 $x=0$ 取初始条件。
        </div>
      `
    },
    {
      sec: 2,
      title: "第二节 二阶常系数线性齐次微分方程",
      subtitle: "教材 P131–P132",
      html: `
        <p>标准形式：$y'' + py' + qy = 0$（$p,q$ 为常数），特征方程为 <span class="cloze">$r^2 + pr + q = 0$</span>，判别式 $\\Delta = p^2 - 4q$。</p>
        <table class="formula-table">
          <thead>
            <tr><th>特征根 $r_1, r_2$ 情况</th><th>判别式 $\\Delta$</th><th>齐次方程通解</th></tr>
          </thead>
          <tbody>
            <tr><td>两个不相等实根 $r_1 \\neq r_2$</td><td>$\\Delta \\gt 0$</td><td><span class="cloze">$y = C_1\\mathrm{e}^{r_1 x} + C_2\\mathrm{e}^{r_2 x}$</span></td></tr>
            <tr><td>两个相等实根 $r_1 = r_2$</td><td>$\\Delta = 0$</td><td><span class="cloze">$y = (C_1 + C_2 x)\\mathrm{e}^{r_1 x}$</span></td></tr>
            <tr><td>一对共轭复根 $r_{1,2} = \\alpha \\pm i\\beta$（$\\beta \\gt 0$）</td><td>$\\Delta \\lt 0$</td><td><span class="cloze">$y = \\mathrm{e}^{\\alpha x}(C_1\\cos\\beta x + C_2\\sin\\beta x)$</span></td></tr>
          </tbody>
        </table>
        <div class="note-callout">
          <strong>解的结构性质（超常考）：</strong>若 $y_1, y_2, y_3$ 是二阶非齐次线性方程的 3 个解，且 $y_1-y_3$ 与 $y_2-y_3$ 线性无关，则通解为 $y = C_1(y_1-y_3) + C_2(y_2-y_3) + y_3$。
        </div>
      `
    },
    {
      sec: 2,
      title: "第二节 二阶常系数线性非齐次微分方程 · 待定系数法",
      subtitle: "教材 P134",
      html: `
        <p>通解结构：$y = Y + y^*$（其中 $Y$ 为对应齐次方程通解，$y^*$ 为非齐次方程的一个特解）。</p>
        <table class="formula-table">
          <thead>
            <tr><th>自由项 $f(x)$ 类型</th><th>特解 $y^*$ 设法</th><th>$k$ 的取值规则</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>$P_n(x)$</td>
              <td><span class="cloze">$x^k Q_n(x)$</span></td>
              <td>$0$ 是特征方程的 $k$ 重根（$k=0,1,2$）</td>
            </tr>
            <tr>
              <td>$\\mathrm{e}^{\\alpha x} P_n(x)$</td>
              <td><span class="cloze">$x^k Q_n(x)\\mathrm{e}^{\\alpha x}$</span></td>
              <td>$\\alpha$ 不是根取 $0$；单根取 $1$；二重根取 $2$</td>
            </tr>
            <tr>
              <td>$\\mathrm{e}^{\\alpha x}[P_l(x)\\cos\\beta x + P_n(x)\\sin\\beta x]$</td>
              <td><span class="cloze">$x^k\\mathrm{e}^{\\alpha x}[R_m^{(1)}(x)\\cos\\beta x + R_m^{(2)}(x)\\sin\\beta x]$</span></td>
              <td>$m=\\max\\{l,n\\}$；$\\alpha+i\\beta$ 不是根取 $0$，单复根取 $1$</td>
            </tr>
          </tbody>
        </table>
        <div class="note-callout">
          <strong>叠加原理：</strong>当自由项为多项之和 $f(x)=f_1(x)+f_2(x)$ 时，可分别对 $f_1(x)$ 与 $f_2(x)$ 设特解 $y_1^*, y_2^*$，相加即得 $y^* = y_1^* + y_2^*$！<strong>注意：</strong>有 $\\sin\\beta x$ 或 $\\cos\\beta x$ 时，特解里必须<strong>同时出现 $\\cos\\beta x$ 和 $\\sin\\beta x$</strong>！
        </div>
      `
    }
  ],
  knowledgeCards: [
    {
      id: "ch4_separable",
      title: "可分离变量方程：把 x、y 各自搬到一边",
      keywords: ["分离变量", "通解", "dy", "dx"],
      summary: "能写成 f(x)dx = g(y)dy 就直接两边同时积分",
      html: `
        <p><strong>① 一眼识别：</strong>等式里的 $x$ 和 $y$ 可以用<strong>乘除法</strong>完全拆开，不会出现拆不开的 $x+y$ 或 $\\sin(x+y)$。</p>
        <p><strong>② 三步口诀：</strong><br>
        1. 把 $y'$ 写成 $\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}$；<br>
        2. 交叉相乘，让所有含 $y$ 的（含 $\\mathrm{d}y$）放左边，所有含 $x$ 的（含 $\\mathrm{d}x$）放右边；<br>
        3. 两边同时打积分号 $\\int$，算完记得<strong>在任意一边加常数 $C$</strong>！</p>
        <div class="kc-example">例：$\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}=2xy \\Rightarrow \\dfrac{\\mathrm{d}y}{y}=2x\\,\\mathrm{d}x \\Rightarrow \\ln|y|=x^2+C_1 \\Rightarrow y=C\\mathrm{e}^{x^2}$（$C=\\pm\\mathrm{e}^{C_1}$ 或 $0$）。</div>
      `
    },
    {
      id: "ch4_homogeneous",
      title: "齐次微分方程与换元法（y = ux）",
      keywords: ["齐次", "代换", "x+y", "u="],
      summary: "看到 y/x 或 (x+y) 就整体换成 u，化为可分离变量",
      html: `
        <p><strong>① 齐次方程：</strong>如果把方程里的 $x, y$ 整理后只出现比值 $\\dfrac{y}{x}$（分子分母各项次数相同），就设 $u = \\dfrac{y}{x}$，即：</p>
        <p>$y = ux \\;\\Longrightarrow\\; y' = u + x\\dfrac{\\mathrm{d}u}{\\mathrm{d}x}$</p>
        <p><strong>② 整体代换：</strong>看到 $y' = f(ax+by+c)$（如 $y'=\\dfrac{1}{(x+y)^2}$），直接设 $u = ax+by+c$，于是 $u' = a + by'$，瞬间变成可分离变量！</p>
        <p><strong>③ 欧拉方程代换：</strong>看到 $x^2 y'' + pxy' + qy = 0$，令 $x = \\mathrm{e}^t$（即 $t = \\ln x$），记 $D = \\frac{\\mathrm{d}}{\\mathrm{d}t}$，则 $xy' = \\frac{\\mathrm{d}y}{\\mathrm{d}t}$，$x^2 y'' = \\frac{\\mathrm{d}^2 y}{\\mathrm{d}t^2} - \\frac{\\mathrm{d}y}{\\mathrm{d}t}$！</p>
      `
    },
    {
      id: "ch4_linear1",
      title: "一阶线性方程万能公式（先化 y' 系数为 1！）",
      keywords: ["一阶线性", "P(x)", "Q(x)", "常数变易", "积分因子"],
      summary: "y' + P(x)y = Q(x) 直接套公式，千万别漏乘前面的负号",
      html: `
        <p><strong>① 必做第 0 步：</strong>如果 $y'$ 前面有系数（比如 $xy'+y=\\mathrm{e}^x$），<strong>必须先两边同除 $x$</strong> 化成标准型：</p>
        <p>$$y' + P(x)y = Q(x)$$</p>
        <p><strong>② 背死万能公式（或用积分因子法更不容易错）：</strong></p>
        <p>$$y = \\mathrm{e}^{-\\int P(x)\\,\\mathrm{d}x}\\left[\\int Q(x)\\mathrm{e}^{\\int P(x)\\,\\mathrm{d}x}\\,\\mathrm{d}x + C\\right]$$</p>
        <p><strong>③ 防错小技巧：</strong>记住<strong>外负内正</strong>！而且如果发现 $\\mathrm{e}^{\\int P(x)\\,\\mathrm{d}x} = x^k$，直接两边同乘 $x^k$，左边立刻凑成 $(x^k y)'$ 的导数！</p>
        <div class="kc-example">例：$xy'+y=\\mathrm{e}^x$ 左边天生就是 $(xy)'$，直接积分得 $xy = \\mathrm{e}^x + C$，10 秒出答案！</div>
      `
    },
    {
      id: "ch4_char",
      title: "特征方程与判别式 Δ 的三种通解",
      keywords: ["特征方程", "特征根", "判别式", "共轭复根", "重根"],
      summary: "把 y''→r²、y'→r、y→1，解一元二次方程看 Δ 正/零/负",
      html: `
        <p>解 $y'' + py' + qy = 0$ 就是把导数阶数变成次方：<strong>$r^2 + pr + q = 0$</strong>，算 $\\Delta = p^2 - 4q$：</p>
        <p>• <strong>$\\Delta \\gt 0$（两不等实根 $r_1 \\neq r_2$）：</strong>$y = C_1\\mathrm{e}^{r_1 x} + C_2\\mathrm{e}^{r_2 x}$<br>
        • <strong>$\\Delta = 0$（二重实根 $r_1 = r_2 = r$）：</strong>$y = (C_1 + C_2 x)\\mathrm{e}^{r x}$（<strong>多乘一个 $x$ 防重复！</strong>）<br>
        • <strong>$\\Delta \\lt 0$（共轭复根 $\\alpha \\pm i\\beta$）：</strong>$y = \\mathrm{e}^{\\alpha x}(C_1\\cos\\beta x + C_2\\sin\\beta x)$（实部放指数，虚部 $\\beta \\gt 0$ 放三角函数里！）。</p>
        <div class="kc-example">例：$y''+2y'+3y=0 \\Rightarrow r^2+2r+3=0 \\Rightarrow (r+1)^2=-2 \\Rightarrow r=-1\\pm\\sqrt{2}i$，于是 $y=\\mathrm{e}^{-x}(C_1\\cos\\sqrt{2}x + C_2\\sin\\sqrt{2}x)$。</div>
      `
    },
    {
      id: "ch4_undet",
      title: "待定系数法：设特解 y* 的“撞根加 x”口诀",
      keywords: ["特解", "待定系数", "设特解", "重根", "自由项"],
      summary: "自由项撞上特征根几次，特解前面就补 x 的几次方",
      html: `
        <p><strong>① 第一步永远先求特征根！</strong>不求特征根绝对不能设特解！</p>
        <p><strong>② 情况 A：右端为 $\\mathrm{e}^{\\alpha x} P_n(x)$</strong>（纯多项式就是 $\\alpha = 0$）<br>
        设 $y^* = x^k Q_n(x)\\mathrm{e}^{\\alpha x}$，其中 $Q_n$ 与 $P_n$ <strong>同次数（缺项也要补齐！）</strong>。<br>
        看 $\\alpha$ 撞没撞特征根：没撞 $k=0$；撞 1 次 $k=1$；撞 2 次 $k=2$。</p>
        <p><strong>③ 情况 B：右端为 $\\mathrm{e}^{\\alpha x}[P_l(x)\\cos\\beta x + P_n(x)\\sin\\beta x]$</strong><br>
        看 $\\alpha + i\\beta$ 撞没撞特征根：没撞 $k=0$；撞了 $k=1$。<br>
        <strong>铁律：</strong>即使右端只有 $\\sin x$ 没有 $\\cos x$，特解里也<strong>必须把 $\\cos x$ 和 $\\sin x$ 两个都写上</strong>！</p>
        <div class="kc-example">例：$y''+y=\\sin x$，根为 $\\pm i$，撞了 $0+1\\cdot i$（单复根），所以 $k=1$，设 $y^* = x(A\\cos x + B\\sin x)$！</div>
      `
    }
  ],
  tutorSteps: {
    5: [
      { t: "先看清楚这是什么类型的方程", c: "原方程 $(x+1)y' + 1 = 2\\mathrm{e}^{-y}$ 里，导数只有 $y'$，而且把 $1$ 移到右边后变成 $(x+1)y' = 2\\mathrm{e}^{-y} - 1$，<strong>$x$ 和 $y$ 完全拆开了！</strong>所以是<strong>可分离变量方程</strong>。" },
      { t: "分离变量：把 $y$ 放左边，$x$ 放右边", c: "先写成 $(x+1)\\dfrac{\\mathrm{d}y}{\\mathrm{d}x} = \\dfrac{2 - \\mathrm{e}^y}{\\mathrm{e}^y}$。<br>当 $2-\\mathrm{e}^y \\neq 0$ 且 $x+1 \\neq 0$ 时，交叉相乘得到：<br>$$\\frac{\\mathrm{e}^y}{2 - \\mathrm{e}^y}\\,\\mathrm{d}y = \\frac{1}{x+1}\\,\\mathrm{d}x$$" },
      { t: "两边同时积分（左面凑微分！）", c: "注意到 $\\mathrm{d}(2-\\mathrm{e}^y) = -\\mathrm{e}^y\\,\\mathrm{d}y$，所以左边加一个负号：<br>$$-\\ln|2 - \\mathrm{e}^y| = \\ln|x+1| + C_1$$移项合并：$\\ln|(x+1)(2-\\mathrm{e}^y)| = -C_1$。" },
      { t: "去对数并检查被除掉的常数解", c: "去绝对值和对数得 $(x+1)(2-\\mathrm{e}^y) = C$（$C\\neq 0$）。<br>回头检验刚才除掉的 $2-\\mathrm{e}^y=0$（即 $y=\\ln 2$），代入原方程 $0+1=2\\cdot\\frac{1}{2}=1$ 成立！它刚好对应 $C=0$，合并后得通解 <strong>$(x+1)(2-\\mathrm{e}^y) = C$</strong>（或 $y = \\ln\\left(2 + \\dfrac{C}{x+1}\\right)$）。" }
    ],
    10: [
      { t: "把文字条件翻译成切线方程", c: "设切点为 $(x_0, y_0)$（其中 $y_0 = f(x_0)$），曲线在该点的切线方程是：<br>$$y - y_0 = f'(x_0)(x - x_0)$$" },
      { t: "找出三角形的底和高", c: "① 与直线 $x=x_0$ 的高：就是 $|y_0|$；<br>② 切线与 $x$ 轴的交点：令 $y=0$，解得 $x = x_0 - \\dfrac{y_0}{f'(x_0)}$，所以底边长为 $\\left|\\dfrac{y_0}{f'(x_0)}\\right|$。" },
      { t: "利用面积恒为 4 列出微分方程", c: "因为题设 $f'(x) \\gt 0$，三角形面积为：<br>$$S = \\frac{1}{2}\\cdot |y_0| \\cdot \\frac{|y_0|}{f'(x_0)} = \\frac{y_0^2}{2f'(x_0)} = 4$$把 $x_0$ 换回 $x$，即得 <strong>$y^2 = 8y'$</strong>（可分离变量方程！）。" },
      { t: "分离变量并代入初值 $f(0)=2$", c: "$\\dfrac{\\mathrm{d}y}{y^2} = \\dfrac{1}{8}\\,\\mathrm{d}x \\Rightarrow -\\dfrac{1}{y} = \\dfrac{x}{8} + C$。<br>代入 $x=0,\\;y=2$ 得 $-\\dfrac{1}{2} = C$，所以 $-\\dfrac{1}{y} = \\dfrac{x-4}{8}$，最终 <strong>$f(x) = \\dfrac{8}{4-x}$</strong>（定义域 $(-\\infty, 4)$）。" }
    ],
    15: [
      { t: "先用极坐标化简二重积分", c: "积分区域是圆盘 $x^2+y^2 \\le 4t^2$（半径为 $2t$），令 $x=r\\cos\\theta,\\;y=r\\sin\\theta$：<br>$$\\iint_{x^2+y^2\\le 4t^2} f\\!\\left(\\frac{1}{2}\\sqrt{x^2+y^2}\\right)\\mathrm{d}x\\mathrm{d}y = \\int_0^{2\\pi}\\mathrm{d}\\theta \\int_0^{2t} f\\!\\left(\\frac{r}{2}\\right) r\\,\\mathrm{d}r = 2\\pi \\int_0^{2t} r f\\!\\left(\\frac{r}{2}\\right)\\mathrm{d}r$$" },
      { t: "换元把 $r/2$ 变成纯变量 $u$", c: "令 $u = \\dfrac{r}{2}$，则 $r = 2u,\\;\\mathrm{d}r = 2\\,\\mathrm{d}u$，上限 $2t$ 变成 $t$：<br>$$2\\pi \\int_0^t (2u)f(u)(2\\,\\mathrm{d}u) = 8\\pi \\int_0^t u f(u)\\,\\mathrm{d}u$$于是原方程变成 <strong>$f(t) = \\mathrm{e}^{4\\pi t^2} + 8\\pi \\int_0^t u f(u)\\,\\mathrm{d}u$</strong>。" },
      { t: "两边求导 + 代 $t=0$ 取初始条件", c: "• 代 $t=0$：积分 $=0$，得 <strong>$f(0) = \\mathrm{e}^0 = 1$</strong>；<br>• 对 $t$ 求导：$f'(t) = 8\\pi t\\mathrm{e}^{4\\pi t^2} + 8\\pi t f(t)$，即 <strong>$f'(t) - 8\\pi t f(t) = 8\\pi t\\mathrm{e}^{4\\pi t^2}$</strong>。" },
      { t: "凑微分 / 套公式秒解一阶线性方程", c: "积分因子为 $\\mathrm{e}^{\\int -8\\pi t\\,\\mathrm{d}t} = \\mathrm{e}^{-4\\pi t^2}$，两边同乘它：<br>$$\\left[f(t)\\mathrm{e}^{-4\\pi t^2}\\right]' = 8\\pi t \\implies f(t)\\mathrm{e}^{-4\\pi t^2} = 4\\pi t^2 + C$$由 $f(0)=1$ 得 $C=1$，所以 <strong>$f(t) = (4\\pi t^2 + 1)\\mathrm{e}^{4\\pi t^2}$</strong>！" }
    ],
    23: [
      { t: "把 $x$ 从被积函数里解放出来！", c: "求导前必须把 $x$ 移出积分号：<br>• 左边换元 $u = x - t$：$\\int_0^x f(x-t)\\,\\mathrm{d}t = \\int_0^x f(u)\\,\\mathrm{d}u$；<br>• 右边拆开：$\\int_0^x (x-t)f(t)\\,\\mathrm{d}t = x\\int_0^x f(t)\\,\\mathrm{d}t - \\int_0^x t f(t)\\,\\mathrm{d}t$。" },
      { t: "第一次求导（神奇抵消！）", c: "两边对 $x$ 求导：<br>$$f(x) = \\left[\\int_0^x f(t)\\,\\mathrm{d}t + xf(x)\\right] - xf(x) - \\mathrm{e}^{-x} = \\int_0^x f(t)\\,\\mathrm{d}t - \\mathrm{e}^{-x}$$代 $x=0$ 得初始条件：<strong>$f(0) = 0 - 1 = -1$</strong>！" },
      { t: "第二次求导得到一阶线性方程", c: "再次对 $x$ 求导得 $f'(x) = f(x) + \\mathrm{e}^{-x}$，即 <strong>$f'(x) - f(x) = \\mathrm{e}^{-x}$</strong>。" },
      { t: "解方程并代初值 $f(0)=-1$", c: "两边同乘积分因子 $\\mathrm{e}^{-x}$：$(f(x)\\mathrm{e}^{-x})' = \\mathrm{e}^{-2x}$，积分得 $f(x)\\mathrm{e}^{-x} = -\\dfrac{1}{2}\\mathrm{e}^{-2x} + C$。<br>代 $x=0,\\;f(0)=-1$ 得 $-1 = -\\dfrac{1}{2} + C \\Rightarrow C = -\\dfrac{1}{2}$。<br>乘回 $\\mathrm{e}^x$ 得 <strong>$f(x) = -\\dfrac{1}{2}(\\mathrm{e}^x + \\mathrm{e}^{-x}) = -\\cosh x$</strong>。" }
    ],
    29: [
      { t: "把几何条件翻译成微分方程", c: "设切点 $P(x, y)$（$x \\gt 0$），则点 $P$ 到 $y$ 轴的距离为 $x$。<br>切线方程为 $Y - y = y'(X - x)$，令 $X = 0$ 得切线在 $y$ 轴上的截距为 $Y = y - xy'$。<br>因此得 <strong>$y - xy' = x$</strong>。" },
      { t: "化为标准型求 $y(x)$", c: "整理成 $y' - \\dfrac{1}{x}y = -1$，注意到左边除以 $x$ 就是 $\\left(\\dfrac{y}{x}\\right)'$：<br>$$\\left(\\frac{y}{x}\\right)' = -\\frac{1}{x} \\implies \\frac{y}{x} = C - \\ln x \\implies y = x(C - \\ln x)$$由过点 $(1, 2)$ 得 $C = 2$，故 <strong>$y(x) = x(2 - \\ln x)$</strong>。" },
      { t: "求 $f(x) = \\int_1^x y(t)\\,\\mathrm{d}t$ 的最大值", c: "不用急着先积出来！直接求导找极值点：<br>$$f'(x) = y(x) = x(2 - \\ln x) = 0 \\implies x = \\mathrm{e}^2$$• 当 $0 \\lt x \\lt \\mathrm{e}^2$ 时 $f'(x) \\gt 0$（递增）；<br>• 当 $x \\gt \\mathrm{e}^2$ 时 $f'(x) \\lt 0$（递减）。<br>所以 $f(x)$ 在 $x = \\mathrm{e}^2$ 处取得唯一极大值即最大值！" },
      { t: "分部积分算出最大值", c: "$$f(\\mathrm{e}^2) = \\int_1^{\\mathrm{e}^2} t(2-\\ln t)\\,\\mathrm{d}t = \\left[\\frac{t^2}{2}(2-\\ln t)\\right]_1^{\\mathrm{e}^2} + \\int_1^{\\mathrm{e}^2} \\frac{t}{2}\\,\\mathrm{d}t = -1 + \\left[\\frac{t^2}{4}\\right]_1^{\\mathrm{e}^2} = \\mathbf{\\frac{\\mathrm{e}^4 - 5}{4}}$$" }
    ],
    38: [
      { t: "记住欧拉方程变换公式（$x = \\mathrm{e}^t$）", c: "因为 $t = \\ln x$，由链式法则：<br>• $\\dfrac{\\mathrm{d}y}{\\mathrm{d}x} = \\dfrac{\\mathrm{d}y}{\\mathrm{d}t}\\cdot\\dfrac{1}{x} \\Rightarrow xy' = \\dfrac{\\mathrm{d}y}{\\mathrm{d}t}$；<br>• 再对 $x$ 求导：$y' + xy'' = \\dfrac{\\mathrm{d}^2 y}{\\mathrm{d}t^2}\\cdot\\dfrac{1}{x} \\Rightarrow x^2 y'' = \\dfrac{\\mathrm{d}^2 y}{\\mathrm{d}t^2} - \\dfrac{\\mathrm{d}y}{\\mathrm{d}t}$。" },
      { t: "代入原方程消掉变系数！", c: "把上面两式代进 $x^2 y'' + xy' - 9y = 0$，一阶导项神奇抵消：<br>$$\\frac{\\mathrm{d}^2 y}{\\mathrm{d}t^2} - 9y = 0$$特征方程 $r^2 - 9 = 0 \\Rightarrow r = \\pm 3$，通解 $y(t) = C_1\\mathrm{e}^{3t} + C_2\\mathrm{e}^{-3t}$。" },
      { t: "换算初值条件求出 $y(x)$", c: "$x=1 \\Rightarrow t=0$，于是 $y|_{t=0}=2$，$\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}\\Big|_{t=0} = xy'|_{x=1} = 1\\times 6 = 6$。<br>解方程组 $\\begin{cases} C_1+C_2=2 \\\\ 3C_1-3C_2=6 \\end{cases}$ 得 $C_1=2,\\;C_2=0$。<br>代回 $t=\\ln x$ 得 <strong>$y(x) = 2x^3$</strong>。" },
      { t: "凑微分计算定积分", c: "令 $u = 4 - x^2$（则 $x^2 = 4-u,\\;x\\,\\mathrm{d}x = -\\frac{1}{2}\\mathrm{d}u$）：<br>$$\\int_1^2 2x^3\\sqrt{4-x^2}\\,\\mathrm{d}x = \\int_0^3 (4-u)\\sqrt{u}\\,\\mathrm{d}u = \\left[\\frac{8}{3}u^{3/2} - \\frac{2}{5}u^{5/2}\\right]_0^3 = 8\\sqrt{3} - \\frac{18\\sqrt{3}}{5} = \\mathbf{\\frac{22\\sqrt{3}}{5}}$$" }
    ],
    44: [
      { t: "先解二阶齐次方程求 $f(x)$", c: "特征方程 $r^2 + 2r + 5 = 0 \\Rightarrow (r+1)^2 = -4 \\Rightarrow r = -1 \\pm 2i$。<br>通解：$f(x) = \\mathrm{e}^{-x}(C_1\\cos 2x + C_2\\sin 2x)$。<br>由 $f(0) = 1$ 得 $C_1 = 1$；求导代 $x=0$ 得 $f'(0) = -C_1 + 2C_2 = -1 \\Rightarrow C_2 = 0$。<br>所以 <strong>$f(x) = \\mathrm{e}^{-x}\\cos 2x$</strong>。" },
      { t: "利用积分公式求 $a_n$", c: "记住高频公式 $\\int \\mathrm{e}^{ax}\\cos bx\\,\\mathrm{d}x = \\dfrac{\\mathrm{e}^{ax}(a\\cos bx + b\\sin bx)}{a^2+b^2}$：<br>这里 $a=-1,\\;b=2$，于是：<br>$$a_n = \\left[\\frac{\\mathrm{e}^{-x}(-\\cos 2x + 2\\sin 2x)}{5}\\right]_{n\\pi}^{+\\infty} = 0 - \\frac{\\mathrm{e}^{-n\\pi}(-1)}{5} = \\mathbf{\\frac{\\mathrm{e}^{-n\\pi}}{5}}$$" },
      { t: "认出等比级数求和", c: "公比 $q = \\mathrm{e}^{-\\pi} \\in (0, 1)$，首项 $a_1 = \\dfrac{\\mathrm{e}^{-\\pi}}{5}$：<br>$$\\sum_{n=1}^{\\infty} a_n = \\frac{a_1}{1-q} = \\frac{\\frac{1}{5}\\mathrm{e}^{-\\pi}}{1 - \\mathrm{e}^{-\\pi}} = \\mathbf{\\frac{1}{5(\\mathrm{e}^{\\pi}-1)}}$$" }
    ],
    54: [
      { t: "由齐次通解反推特征方程和 $a, b$", c: "齐次通解 $Y = (C_1 + C_2 x)\\mathrm{e}^x$ 说明特征方程有<strong>二重实根 $r_1 = r_2 = 1$</strong>！<br>所以特征方程为 $(r-1)^2 = r^2 - 2r + 1 = 0$，即 <strong>$a = -2,\\;b = 1$</strong>。<br>原非齐次方程就是 <strong>$y'' - 2y' + y = x$</strong>。" },
      { t: "待定系数法求特解 $y^*$", c: "右端是 $x$（一次多项式），且 $0$ 不是特征根，设 $y^* = Ax + B$。<br>代入得 $0 - 2A + (Ax+B) = x$，比较系数得 $A = 1,\\;B = 2$，即 $y^* = x + 2$。" },
      { t: "叠加通解并代初值定 $C_1, C_2$", c: "通解：$y = (C_1 + C_2 x)\\mathrm{e}^x + x + 2$。<br>• $y(0) = C_1 + 2 = 2 \\Rightarrow C_1 = 0$；<br>• $y'(x) = (C_1+C_2+C_2 x)\\mathrm{e}^x + 1$，代 $y'(0) = C_2 + 1 = 0 \\Rightarrow C_2 = -1$。<br>故特解为 <strong>$y = -x\\mathrm{e}^x + x + 2$</strong>。" }
    ]
  },
  questions: [
    // ===== 第一节 一阶微分方程 [1]-[33] =====
    {
      id: 1, sec: 1, typeId: 1, page: 125, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "指出下列各题中的函数是否为所给微分方程的解：<br>(1) $y'' + y = 0,\\; y = 3\\sin x - 4\\cos x$；<br>(2) $y'' - 2y' + y = 0,\\; y = x^2\\mathrm{e}^x$。",
      answer: "(1) 是；(2) 不是",
      hint: "分别求出给定函数的一阶、二阶导数，直接代入方程左端，看是否恒等于 $0$。",
      solution: "(1) $y' = 3\\cos x + 4\\sin x$，$y'' = -3\\sin x + 4\\cos x$。<br>代入方程左端：$y'' + y = (-3\\sin x + 4\\cos x) + (3\\sin x - 4\\cos x) = 0$，故<strong>是</strong>方程的解。<br>(2) $y' = (2x + x^2)\\mathrm{e}^x$，$y'' = (2 + 4x + x^2)\\mathrm{e}^x$。<br>代入左端：$y'' - 2y' + y = [(2+4x+x^2) - 2(2x+x^2) + x^2]\\mathrm{e}^x = 2\\mathrm{e}^x \\not\\equiv 0$，故<strong>不是</strong>方程的解。",
      keyPoint: "检验解的唯一标准：求导代入后方程必须成为恒等式。"
    },
    {
      id: 2, sec: 1, typeId: 1, page: 126, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "判断 $y = x\\left(\\displaystyle\\int \\frac{\\mathrm{e}^x}{x}\\,\\mathrm{d}x + C\\right)$ 是否为方程 $xy' - y = x\\mathrm{e}^x$ 的通解。",
      answer: "是",
      hint: "同时验证两点：① 代入方程成为恒等式；② 含有 1 个任意常数（与方程阶数相同）。",
      solution: "对 $y$ 求导得：<br>$$y' = \\left(\\int \\frac{\\mathrm{e}^x}{x}\\,\\mathrm{d}x + C\\right) + x\\cdot\\frac{\\mathrm{e}^x}{x} = \\int \\frac{\\mathrm{e}^x}{x}\\,\\mathrm{d}x + C + \\mathrm{e}^x$$代入方程左端：<br>$$xy' - y = x\\left(\\int \\frac{\\mathrm{e}^x}{x}\\,\\mathrm{d}x + C + \\mathrm{e}^x\\right) - x\\left(\\int \\frac{\\mathrm{e}^x}{x}\\,\\mathrm{d}x + C\\right) = x\\mathrm{e}^x$$与右端恒等，所以它是方程的解。又方程为一阶微分方程，解中含有一个任意常数 $C$，因此它是方程的<strong>通解</strong>。",
      keyPoint: "判断“通解”缺一不可：是解 + 独立任意常数个数等于方程阶数。"
    },
    {
      id: 3, sec: 1, typeId: 2, page: 126, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "微分方程 $y' = \\dfrac{y(1-x)}{x}$ 的通解为 ________。",
      answer: "$y = Cx\\mathrm{e}^{-x}$",
      hint: "分离变量得 $\\frac{\\mathrm{d}y}{y} = \\left(\\frac{1}{x} - 1\\right)\\mathrm{d}x$，积分后别漏了 $y=0$ 这一情况。",
      solution: "当 $y\\neq 0$ 时分离变量得 $\\dfrac{\\mathrm{d}y}{y} = \\left(\\dfrac{1}{x} - 1\\right)\\mathrm{d}x$。<br>两边积分：$\\ln|y| = \\ln|x| - x + C_1$，即 $|y| = \\mathrm{e}^{C_1}|x|\\mathrm{e}^{-x}$，去绝对值记 $C = \\pm\\mathrm{e}^{C_1}$ 得 $y = Cx\\mathrm{e}^{-x}$。<br>又 $y=0$ 也是原方程的解，恰好包含在 $C=0$ 中，故通解为 <strong>$y = Cx\\mathrm{e}^{-x}$</strong>（$C$ 为任意常数）。",
      keyPoint: "分离变量除以 $y$ 后，一定要检验 $y=0$ 是否可并入任意常数 $C=0$。"
    },
    {
      id: 4, sec: 1, typeId: 2, page: 126, kind: "fill", diff: 1, tags: ["高频必考", "易错陷阱"],
      prompt: "微分方程 $y\\,\\mathrm{d}x + (x^2 - 4x)\\,\\mathrm{d}y = 0$ 的通解为 ________。",
      answer: "$y^4(x-4) = Cx$（或 $y = C\\sqrt[4]{\\left|\\dfrac{x}{x-4}\\right|}$）",
      hint: "分离变量后对 $\\dfrac{1}{x(x-4)}$ 使用裂项：$\\dfrac{1}{x(x-4)} = \\dfrac{1}{4}\\left(\\dfrac{1}{x-4} - \\dfrac{1}{x}\\right)$。",
      solution: "当 $y\\neq 0$ 且 $x\\neq 0,4$ 时分离变量得：<br>$$\\frac{\\mathrm{d}y}{y} = -\\frac{\\mathrm{d}x}{x(x-4)} = \\frac{1}{4}\\left(\\frac{1}{x} - \\frac{1}{x-4}\\right)\\mathrm{d}x$$两边积分：$\\ln|y| = \\dfrac{1}{4}\\ln\\left|\\dfrac{x}{x-4}\\right| + C_1$，即 $\\ln\\left|y^4\\cdot\\dfrac{x-4}{x}\\right| = 4C_1$。<br>整理得 $y^4(x-4) = Cx$（当 $C=0$ 时含特解 $y=0$ 与 $x=4$）。",
      keyPoint: "遇二次分母优先裂项再积分，注意负号别搞反！"
    },
    {
      id: 5, sec: 1, typeId: 2, page: 126, kind: "solve", diff: 2, tags: ["经典母题", "高频必考"],
      prompt: "求方程 $(x+1)y' + 1 = 2\\mathrm{e}^{-y}$ 的通解。",
      answer: "$(x+1)(2-\\mathrm{e}^y) = C$（或 $y = \\ln\\left(2 + \\dfrac{C}{x+1}\\right)$）",
      hint: "移项得 $(x+1)\\dfrac{\\mathrm{d}y}{\\mathrm{d}x} = \\dfrac{2-\\mathrm{e}^y}{\\mathrm{e}^y}$，分离变量并凑微分 $\\mathrm{d}(2-\\mathrm{e}^y) = -\\mathrm{e}^y\\mathrm{d}y$。",
      solution: "原方程改写为 $(x+1)\\dfrac{\\mathrm{d}y}{\\mathrm{d}x} = 2\\mathrm{e}^{-y} - 1 = \\dfrac{2-\\mathrm{e}^y}{\\mathrm{e}^y}$。<br>当 $2-\\mathrm{e}^y \\neq 0$ 时分离变量：$\\dfrac{\\mathrm{e}^y}{2-\\mathrm{e}^y}\\,\\mathrm{d}y = \\dfrac{\\mathrm{d}x}{x+1}$。<br>两边积分：$-\\ln|2-\\mathrm{e}^y| = \\ln|x+1| + C_1 \\Rightarrow \\ln|(x+1)(2-\\mathrm{e}^y)| = -C_1$，得 $(x+1)(2-\\mathrm{e}^y) = C$（$C\\neq 0$）。<br>检验 $2-\\mathrm{e}^y = 0$（即 $y=\\ln 2$）也是方程的解，对应 $C=0$。<br>故通解为 <strong>$(x+1)(2-\\mathrm{e}^y) = C$</strong>（$C$ 为任意常数），也可写成 $y = \\ln\\left(2 + \\dfrac{C}{x+1}\\right)$。",
      keyPoint: "也可以两边同乘 $\\mathrm{e}^y$ 并令 $u = \\mathrm{e}^y$，化为一阶线性方程求解。"
    },
    {
      id: 6, sec: 1, typeId: 2, page: 126, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "设连续函数 $f(x)$ 满足关系式 $f(x) = \\displaystyle\\int_0^{2x} f\\!\\left(\\frac{t}{2}\\right)\\mathrm{d}t + \\ln 2$，则 $f(x) =$（　）。",
      options: [
        { key: "A", text: "$\\mathrm{e}^x\\ln 2$" },
        { key: "B", text: "$\\mathrm{e}^{2x}\\ln 2$" },
        { key: "C", text: "$\\mathrm{e}^x + \\ln 2$" },
        { key: "D", text: "$\\mathrm{e}^{2x} + \\ln 2$" }
      ],
      answer: "B",
      hint: "作换元 $u = \\frac{t}{2}$ 把积分化成 $2\\int_0^x f(u)\\,\\mathrm{d}u$，再求导！",
      solution: "令 $u = \\dfrac{t}{2}$，则 $t=2u,\\;\\mathrm{d}t=2\\,\\mathrm{d}u$，原式化为 $f(x) = 2\\displaystyle\\int_0^x f(u)\\,\\mathrm{d}u + \\ln 2$。<br>令 $x=0$ 得 $f(0) = \\ln 2$；两边求导得 $f'(x) = 2f(x)$。<br>解此可分离变量方程得 $f(x) = C\\mathrm{e}^{2x}$，代入 $f(0)=\\ln 2$ 得 $C=\\ln 2$，故 $f(x) = \\mathrm{e}^{2x}\\ln 2$，选 <strong>B</strong>。",
      keyPoint: "变上限积分求导前先检查：上限 $2x$ 的导数是 $2$，别忘了链式法则乘 $2$！"
    },
    {
      id: 7, sec: 1, typeId: 2, page: 126, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "求 $\\sec^2 x\\tan y\\,\\mathrm{d}x + \\sec^2 y\\tan x\\,\\mathrm{d}y = 0$ 的通解。",
      answer: "$\\tan x\\tan y = C$",
      hint: "记住 $(\\tan x)' = \\sec^2 x$！两边同除 $\\tan x\\tan y$ 直接凑微分。",
      solution: "当 $\\tan x\\tan y \\neq 0$ 时，两边同除以 $\\tan x\\tan y$ 得：<br>$$\\frac{\\sec^2 x}{\\tan x}\\,\\mathrm{d}x + \\frac{\\sec^2 y}{\\tan y}\\,\\mathrm{d}y = 0$$即 $\\dfrac{\\mathrm{d}(\\tan x)}{\\tan x} + \\dfrac{\\mathrm{d}(\\tan y)}{\\tan y} = 0$。<br>两边积分：$\\ln|\\tan x| + \\ln|\\tan y| = C_1 \\Rightarrow \\tan x\\tan y = C$（$C\\neq 0$）。<br>检验 $\\tan x = 0$ 及 $\\tan y = 0$ 也满足原方程，恰好对应 $C=0$。故通解为 <strong>$\\tan x\\tan y = C$</strong>（$C$ 为任意常数）。",
      keyPoint: "看到 $\\sec^2 x\\,\\mathrm{d}x$ 条件反射就是 $\\mathrm{d}(\\tan x)$！"
    },
    {
      id: 8, sec: 1, typeId: 2, page: 126, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "已知函数 $y = y(x)$ 在任意点处的增量 $\\Delta y = \\dfrac{y\\Delta x}{1+x^2} + \\alpha$，且当 $\\Delta x \\to 0$ 时，$\\alpha$ 为 $\\Delta x$ 的高阶无穷小，若 $y(0) = \\pi$，则 $y(1) =$ ________。",
      answer: "$\\pi\\mathrm{e}^{\\frac{\\pi}{4}}$",
      hint: "由微分的定义知 $y' = \\dfrac{y}{1+x^2}$，分离变量求解即可。",
      solution: "由题意，$\\Delta y = \\dfrac{y}{1+x^2}\\Delta x + o(\\Delta x)$，根据微分定义得 $y' = \\dfrac{y}{1+x^2}$。<br>分离变量：$\\dfrac{\\mathrm{d}y}{y} = \\dfrac{\\mathrm{d}x}{1+x^2}$，积分得 $\\ln|y| = \\arctan x + C_1$，即 $y = C\\mathrm{e}^{\\arctan x}$。<br>由 $y(0) = \\pi$ 得 $C = \\pi$，故 $y(x) = \\pi\\mathrm{e}^{\\arctan x}$。<br>因此 $y(1) = \\pi\\mathrm{e}^{\\arctan 1} = \\pi\\mathrm{e}^{\\frac{\\pi}{4}}$。",
      keyPoint: "增量 $\\Delta y = A\\Delta x + o(\\Delta x)$ 就是微分定义的等价表述，直接得出 $y' = A$！"
    },
    {
      id: 9, sec: 1, typeId: 2, page: 127, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "设函数 $f(x)$ 满足 $f(x+\\Delta x) - f(x) = 2xf(x)\\Delta x + o(\\Delta x)\\;(\\Delta x \\to 0)$，且 $f(0) = 2$，则 $f(1) =$ ________。",
      answer: "$2\\mathrm{e}$",
      hint: "两边同除 $\\Delta x$ 并令 $\\Delta x \\to 0$，得到 $f'(x) = 2xf(x)$。",
      solution: "两边同除以 $\\Delta x$ 并令 $\\Delta x \\to 0$，得：<br>$$f'(x) = \\lim_{\\Delta x\\to 0}\\frac{f(x+\\Delta x)-f(x)}{\\Delta x} = 2xf(x)$$分离变量并积分得 $f(x) = C\\mathrm{e}^{x^2}$。<br>由 $f(0) = 2$ 得 $C = 2$，故 $f(x) = 2\\mathrm{e}^{x^2}$，从而 $f(1) = 2\\mathrm{e}$。",
      keyPoint: "遇到函数增量关系式，直接除以 $\\Delta x$ 取极限化为微分方程。"
    },
    {
      id: 10, sec: 1, typeId: 2, page: 127, kind: "solve", diff: 2, tags: ["经典母题", "高频必考"],
      prompt: "设函数 $f(x)$ 在定义域 $I$ 上的导数大于零。若对任意的 $x_0 \\in I$，曲线 $y = f(x)$ 在点 $(x_0, f(x_0))$ 处的切线与直线 $x = x_0$ 及 $x$ 轴所围成区域的面积恒为 $4$，且 $f(0) = 2$，求 $f(x)$ 的表达式。",
      answer: "$f(x) = \\dfrac{8}{4-x}$",
      hint: "切线与 $x$ 轴交点为 $x = x_0 - \\dfrac{f(x_0)}{f'(x_0)}$，直角三角形面积 $= \\dfrac{[f(x_0)]^2}{2f'(x_0)} = 4$。",
      solution: "曲线 $y=f(x)$ 在点 $(x_0, f(x_0))$ 处的切线方程为 $y - f(x_0) = f'(x_0)(x - x_0)$。<br>令 $y=0$，得切线与 $x$ 轴交点横坐标为 $x = x_0 - \\dfrac{f(x_0)}{f'(x_0)}$。<br>因为 $f'(x_0) \\gt 0$，所围直角三角形面积为：<br>$$S = \\frac{1}{2}|f(x_0)|\\cdot\\left|\\frac{f(x_0)}{f'(x_0)}\\right| = \\frac{[f(x_0)]^2}{2f'(x_0)} = 4$$由 $x_0$ 的任意性，得微分方程 $y^2 = 8y'$。<br>分离变量：$\\dfrac{\\mathrm{d}y}{y^2} = \\dfrac{1}{8}\\,\\mathrm{d}x$，积分得 $-\\dfrac{1}{y} = \\dfrac{x}{8} + C$。<br>代入 $y(0) = 2$ 得 $C = -\\dfrac{1}{2}$，故 $-\\dfrac{1}{y} = \\dfrac{x-4}{8}$，即 <strong>$f(x) = \\dfrac{8}{4-x}$</strong>（$x \\lt 4$）。",
      keyPoint: "几何应用题第一步是准确写出切线方程并求出截距，别漏掉绝对值或正负判断。"
    },
    {
      id: 11, sec: 1, typeId: 3, page: 127, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "微分方程 $2yy' - y^2 - 2 = 0$ 满足条件 $y(0) = 1$ 的特解 $y =$ ________。",
      answer: "$\\sqrt{3\\mathrm{e}^x - 2}$",
      hint: "注意到 $2yy' = (y^2)'$！把 $y^2$ 看作整体直接分离变量。",
      solution: "原方程改写为 $\\dfrac{\\mathrm{d}(y^2)}{\\mathrm{d}x} = y^2 + 2$。<br>分离变量：$\\dfrac{\\mathrm{d}(y^2)}{y^2 + 2} = \\mathrm{d}x$，两边积分得 $\\ln(y^2 + 2) = x + C_1$，即 $y^2 + 2 = C\\mathrm{e}^x$。<br>代入 $y(0) = 1$ 得 $1 + 2 = C \\Rightarrow C = 3$，故 $y^2 = 3\\mathrm{e}^x - 2$。<br>又因 $y(0) = 1 \\gt 0$，开方取正号，得 <strong>$y = \\sqrt{3\\mathrm{e}^x - 2}$</strong>。",
      keyPoint: "看到 $2yy'$ 立马凑成 $(y^2)'$；开方时必须根据初始条件的符号取正或取负！"
    },
    {
      id: 12, sec: 1, typeId: 4, page: 127, kind: "fill", diff: 2, tags: ["技巧题", "高频必考"],
      prompt: "微分方程 $y' = \\dfrac{1}{(x+y)^2}$ 满足条件 $y(1) = 0$ 的解为 ________。",
      answer: "$y - \\arctan(x+y) = -\\dfrac{\\pi}{4}$（或 $\\arctan(x+y) = y + \\dfrac{\\pi}{4}$）",
      hint: "令 $u = x + y$，则 $u' = 1 + y' = 1 + \\dfrac{1}{u^2}$。",
      solution: "令 $u = x + y$，则 $y' = u' - 1$，代入原方程得：<br>$$u' - 1 = \\frac{1}{u^2} \\implies \\frac{\\mathrm{d}u}{\\mathrm{d}x} = \\frac{u^2 + 1}{u^2}$$分离变量：$\\dfrac{u^2}{u^2+1}\\,\\mathrm{d}u = \\mathrm{d}x$，即 $\\left(1 - \\dfrac{1}{u^2+1}\\right)\\mathrm{d}u = \\mathrm{d}x$。<br>两边积分：$u - \\arctan u = x + C$。代回 $u = x+y$ 得 $y - \\arctan(x+y) = C$。<br>由 $y(1) = 0$ 得 $0 - \\arctan 1 = C \\Rightarrow C = -\\dfrac{\\pi}{4}$，故特解为 <strong>$y - \\arctan(x+y) = -\\dfrac{\\pi}{4}$</strong>。",
      keyPoint: "形如 $y' = f(ax+by+c)$ 的方程，统一令 $u = ax+by+c$ 化为可分离变量。"
    },
    {
      id: 13, sec: 1, typeId: 5, page: 127, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "微分方程 $y' + y\\tan x = \\cos x$ 的通解为 ________。",
      answer: "$y = (x + C)\\cos x$",
      hint: "$P(x) = \\tan x$，$\\int \\tan x\\,\\mathrm{d}x = -\\ln|\\cos x|$，所以 $\\mathrm{e}^{\\int P\\,\\mathrm{d}x} = \\sec x$。",
      solution: "这是一阶线性非齐次方程，$P(x) = \\tan x$，$Q(x) = \\cos x$。<br>因为 $\\int \\tan x\\,\\mathrm{d}x = -\\ln|\\cos x|$（取一个原函数 $-\\ln\\cos x$），套通解公式：<br>$$y = \\mathrm{e}^{\\ln\\cos x}\\left[\\int \\cos x\\cdot\\mathrm{e}^{-\\ln\\cos x}\\,\\mathrm{d}x + C\\right] = \\cos x\\left[\\int 1\\,\\mathrm{d}x + C\\right] = (x + C)\\cos x$$",
      keyPoint: "套一阶线性方程公式时，不定积分 $\\int P(x)\\,\\mathrm{d}x$ 只需取一个原函数，不必加绝对值或常数 $C$（结果一样）。"
    },
    {
      id: 14, sec: 1, typeId: 5, page: 128, kind: "solve", diff: 2, tags: ["经典母题", "高频必考"],
      prompt: "设 $f(x)$ 对任意的 $x, y$ 恒有 $f(x+y) = \\mathrm{e}^y f(x) + \\mathrm{e}^x f(y)$，且 $f'(0) = \\mathrm{e}$，求 $f(x)$。",
      answer: "$f(x) = x\\mathrm{e}^{x+1}$",
      hint: "先令 $x=y=0$ 得 $f(0)=0$，再用导数定义求 $f'(x)$ 转化为一阶线性方程。",
      solution: "令 $x = y = 0$，得 $f(0) = f(0) + f(0) \\implies f(0) = 0$。<br>由导数定义：<br>$$f'(x) = \\lim_{y\\to 0}\\frac{f(x+y)-f(x)}{y} = \\lim_{y\\to 0}\\frac{(\\mathrm{e}^y-1)f(x) + \\mathrm{e}^x f(y)}{y} = f(x) + \\mathrm{e}^x f'(0)$$因为 $f'(0) = \\mathrm{e}$，得一阶线性方程 $f'(x) - f(x) = \\mathrm{e}^{x+1}$。<br>两边同乘 $\\mathrm{e}^{-x}$ 得 $[f(x)\\mathrm{e}^{-x}]' = \\mathrm{e}$，积分得 $f(x)\\mathrm{e}^{-x} = \\mathrm{e}x + C$。<br>代入 $f(0) = 0$ 得 $C = 0$，故 <strong>$f(x) = x\\mathrm{e}^{x+1}$</strong>。",
      keyPoint: "抽象函数恒等式求表达式三步曲：赋值求 $f(0)$ → 用导数定义立 ODE → 求解代初值。"
    },
    {
      id: 15, sec: 1, typeId: 5, page: 128, kind: "solve", diff: 3, tags: ["经典母题", "技巧题"],
      prompt: "设 $f(t)$ 在 $[0, +\\infty)$ 上连续，且满足方程 $f(t) = \\mathrm{e}^{4\\pi t^2} + \\displaystyle\\iint_{x^2+y^2\\le 4t^2} f\\!\\left(\\frac{1}{2}\\sqrt{x^2+y^2}\\right)\\mathrm{d}x\\mathrm{d}y$，求 $f(t)$。",
      answer: "$f(t) = (4\\pi t^2 + 1)\\mathrm{e}^{4\\pi t^2}$",
      hint: "二重积分用极坐标并换元 $u = \\frac{r}{2}$，可化为 $8\\pi\\int_0^t u f(u)\\,\\mathrm{d}u$！",
      solution: "将二重积分化为极坐标并令 $u = \\dfrac{r}{2}$（$r=2u,\\;\\mathrm{d}r=2\\,\\mathrm{d}u$）：<br>$$\\iint_{x^2+y^2\\le 4t^2} f\\!\\left(\\frac{1}{2}\\sqrt{x^2+y^2}\\right)\\mathrm{d}x\\mathrm{d}y = \\int_0^{2\\pi}\\mathrm{d}\\theta\\int_0^{2t} r f\\!\\left(\\frac{r}{2}\\right)\\mathrm{d}r = 8\\pi\\int_0^t u f(u)\\,\\mathrm{d}u$$故原方程为 $f(t) = \\mathrm{e}^{4\\pi t^2} + 8\\pi\\displaystyle\\int_0^t u f(u)\\,\\mathrm{d}u$。<br>令 $t=0$ 得 $f(0) = 1$；两边对 $t$ 求导得 $f'(t) - 8\\pi t f(t) = 8\\pi t\\mathrm{e}^{4\\pi t^2}$。<br>两边同乘积分因子 $\\mathrm{e}^{-4\\pi t^2}$ 得 $[f(t)\\mathrm{e}^{-4\\pi t^2}]' = 8\\pi t$，积分得 $f(t)\\mathrm{e}^{-4\\pi t^2} = 4\\pi t^2 + C$。<br>由 $f(0) = 1$ 得 $C = 1$，故 <strong>$f(t) = (4\\pi t^2 + 1)\\mathrm{e}^{4\\pi t^2}$</strong>。",
      keyPoint: "二重积分在圆盘 $x^2+y^2\\le R^2$ 上的径向函数必用极坐标化成变上限一元积分！"
    },
    {
      id: 16, sec: 1, typeId: 6, page: 128, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "求微分方程 $xy' + y - \\mathrm{e}^x = 0$ 满足条件 $y|_{x=1} = \\mathrm{e}$ 的特解。",
      answer: "$y = \\dfrac{\\mathrm{e}^x}{x}$",
      hint: "左边 $xy' + y$ 正好是 $(xy)'$！直接积分即可。",
      solution: "原方程可写为 $(xy)' = \\mathrm{e}^x$。<br>两边积分得 $xy = \\mathrm{e}^x + C$。<br>代入 $x=1,\\;y=\\mathrm{e}$ 得 $1\\cdot\\mathrm{e} = \\mathrm{e}^1 + C \\implies C = 0$。<br>故特解为 <strong>$y = \\dfrac{\\mathrm{e}^x}{x}$</strong>。",
      keyPoint: "见到 $xy' + y$ 直接认作 $(xy)'$，比套公式快十倍！"
    },
    {
      id: 17, sec: 1, typeId: 6, page: 128, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "微分方程 $(y + x^3)\\,\\mathrm{d}x - 2x\\,\\mathrm{d}y = 0$ 满足条件 $y|_{x=1} = \\dfrac{6}{5}$ 的特解为 ________。",
      answer: "$y = \\dfrac{1}{5}x^3 + \\sqrt{x}$",
      hint: "化为标准型 $y' - \\dfrac{1}{2x}y = \\dfrac{1}{2}x^2$，积分因子为 $x^{-1/2}$。",
      solution: "原方程化为 $y' - \\dfrac{1}{2x}y = \\dfrac{1}{2}x^2$（$x \\gt 0$，因初始条件 $x=1$）。<br>套一阶线性公式：$\\int \\left(-\\frac{1}{2x}\\right)\\mathrm{d}x = -\\frac{1}{2}\\ln x = \\ln x^{-1/2}$，故：<br>$$y = \\sqrt{x}\\left[\\int \\frac{1}{2}x^2\\cdot x^{-1/2}\\,\\mathrm{d}x + C\\right] = \\sqrt{x}\\left[\\frac{1}{2}\\cdot\\frac{2}{5}x^{5/2} + C\\right] = \\frac{1}{5}x^3 + C\\sqrt{x}$$代入 $y(1) = \\dfrac{6}{5}$ 得 $\\dfrac{1}{5} + C = \\dfrac{6}{5} \\implies C = 1$，故特解为 <strong>$y = \\dfrac{1}{5}x^3 + \\sqrt{x}$</strong>。",
      keyPoint: "别忘了先将 $2x$ 除过去，使 $y'$ 的系数为 $1$ 再读取 $P(x)$ 与 $Q(x)$。"
    },
    {
      id: 18, sec: 1, typeId: 6, page: 128, kind: "fill", diff: 2, tags: ["技巧题", "易错陷阱"],
      prompt: "微分方程 $y\\,\\mathrm{d}x + (x - 3y^2)\\,\\mathrm{d}y = 0$ 满足条件 $y|_{x=1} = 1$ 的特解为 $y =$ ________。",
      answer: "$\\sqrt{x}$",
      hint: "把 $x$ 看作 $y$ 的函数！原方程就是 $y\\dfrac{\\mathrm{d}x}{\\mathrm{d}y} + x = 3y^2$，即 $(xy)'_y = 3y^2$！",
      solution: "将 $x$ 视为 $y$ 的函数，原方程改写为：<br>$$y\\frac{\\mathrm{d}x}{\\mathrm{d}y} + x = 3y^2 \\implies \\frac{\\mathrm{d}(xy)}{\\mathrm{d}y} = 3y^2$$两边对 $y$ 积分得 $xy = y^3 + C$。<br>代入 $x=1,\\;y=1$ 得 $1 = 1 + C \\implies C = 0$，于是 $xy = y^3$，即 $x = y^2$。<br>由 $y|_{x=1} = 1 \\gt 0$，解得 <strong>$y = \\sqrt{x}$</strong>。",
      keyPoint: "对 $y$ 不线性但对 $x$ 线性时，果断互换自变量与因变量（改写 $\\mathrm{d}x/\\mathrm{d}y$）！"
    },
    {
      id: 19, sec: 1, typeId: 7, page: 128, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "若 $f(x)$ 连续，且 $f(x) + 2\\displaystyle\\int_0^x f(t)\\,\\mathrm{d}t = x^2$，求 $f(x)$。",
      answer: "$f(x) = x - \\dfrac{1}{2} + \\dfrac{1}{2}\\mathrm{e}^{-2x}$",
      hint: "代 $x=0$ 得 $f(0)=0$；两边求导得 $f'(x) + 2f(x) = 2x$。",
      solution: "在方程中令 $x=0$ 得 $f(0) = 0$。<br>两边对 $x$ 求导得 $f'(x) + 2f(x) = 2x$。<br>套一阶线性通解公式：<br>$$f(x) = \\mathrm{e}^{-2x}\\left[\\int 2x\\mathrm{e}^{2x}\\,\\mathrm{d}x + C\\right] = \\mathrm{e}^{-2x}\\left[\\left(x - \\frac{1}{2}\\right)\\mathrm{e}^{2x} + C\\right] = x - \\frac{1}{2} + C\\mathrm{e}^{-2x}$$代入 $f(0) = 0$ 得 $-\\dfrac{1}{2} + C = 0 \\implies C = \\dfrac{1}{2}$，故 <strong>$f(x) = x - \\dfrac{1}{2} + \\dfrac{1}{2}\\mathrm{e}^{-2x}$</strong>。",
      keyPoint: "变上限积分方程的标准动作：先代下限取初值，再两边求导化 ODE！"
    },
    {
      id: 20, sec: 1, typeId: 7, page: 128, kind: "solve", diff: 2, tags: ["技巧题", "高频必考"],
      prompt: "已知 $\\displaystyle\\int_0^1 f(\\alpha x)\\,\\mathrm{d}\\alpha = \\frac{1}{2}f(x) + 1$，且 $f'(x)$ 存在，求 $f(x)$。",
      answer: "$f(x) = Cx + 2$（$C$ 为任意常数）",
      hint: "令 $t = \\alpha x$（$x\\neq 0$）化为 $\\displaystyle\\int_0^x f(t)\\,\\mathrm{d}t = \\frac{1}{2}xf(x) + x$，再两边求导！",
      solution: "先令 $x = 0$，得 $\\displaystyle\\int_0^1 f(0)\\,\\mathrm{d}\\alpha = f(0) = \\frac{1}{2}f(0) + 1 \\implies f(0) = 2$。<br>当 $x \\neq 0$ 时，令 $t = \\alpha x$（$\\mathrm{d}\\alpha = \\frac{1}{x}\\mathrm{d}t$），原式化为：<br>$$\\frac{1}{x}\\int_0^x f(t)\\,\\mathrm{d}t = \\frac{1}{2}f(x) + 1 \\implies \\int_0^x f(t)\\,\\mathrm{d}t = \\frac{1}{2}xf(x) + x$$两边对 $x$ 求导：$f(x) = \\dfrac{1}{2}f(x) + \\dfrac{1}{2}xf'(x) + 1$，整理得 $xf'(x) - f(x) = -2$。<br>即 $\\left(\\dfrac{f(x)}{x}\\right)' = -\\dfrac{2}{x^2}$，积分得 $\\dfrac{f(x)}{x} = \\dfrac{2}{x} + C \\implies f(x) = Cx + 2$。<br>检验知对所有 $x\\in\\mathbf{R}$（含 $x=0$）及任意常数 $C$ 均满足原方程（且 $f(0)=2$），故 <strong>$f(x) = Cx + 2$</strong>。",
      keyPoint: "定积分里含参数 $x$ 时，立刻作换元 $t = \\alpha x$ 转化为变上限积分；最后别忘代回验证任意常数 $C$！"
    },
    {
      id: 21, sec: 1, typeId: 7, page: 129, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "已知连续函数 $f(x)$ 满足条件 $f(x) = \\displaystyle\\int_0^{3x} f\\!\\left(\\frac{t}{3}\\right)\\mathrm{d}t + \\mathrm{e}^{2x}$，求 $f(x)$。",
      answer: "$f(x) = 3\\mathrm{e}^{3x} - 2\\mathrm{e}^{2x}$",
      hint: "换元 $u = \\frac{t}{3}$ 得 $f(x) = 3\\int_0^x f(u)\\,\\mathrm{d}u + \\mathrm{e}^{2x}$，代 $x=0$ 得 $f(0)=1$，再求导。",
      solution: "令 $u = \\dfrac{t}{3}$，原方程化为 $f(x) = 3\\displaystyle\\int_0^x f(u)\\,\\mathrm{d}u + \\mathrm{e}^{2x}$。<br>令 $x=0$ 得 $f(0) = 1$；两边对 $x$ 求导得 $f'(x) - 3f(x) = 2\\mathrm{e}^{2x}$。<br>套公式：$f(x) = \\mathrm{e}^{3x}\\left[\\displaystyle\\int 2\\mathrm{e}^{-x}\\,\\mathrm{d}x + C\\right] = \\mathrm{e}^{3x}(-2\\mathrm{e}^{-x} + C) = C\\mathrm{e}^{3x} - 2\\mathrm{e}^{2x}$。<br>由 $f(0) = 1$ 得 $C - 2 = 1 \\implies C = 3$，故 <strong>$f(x) = 3\\mathrm{e}^{3x} - 2\\mathrm{e}^{2x}$</strong>。",
      keyPoint: "被积函数是 $f(t/k)$ 时先换元 $u=t/k$，防止直接对上限求导时出现 $f(x)$ 前系数出错。"
    },
    {
      id: 22, sec: 1, typeId: 7, page: 129, kind: "solve", diff: 2, tags: ["经典母题", "高频必考"],
      prompt: "已知连续函数 $f(x)$ 满足条件 $\\displaystyle\\int_0^x f(t)\\,\\mathrm{d}t + \\int_0^x t f(x-t)\\,\\mathrm{d}t = ax^2$，求：<br>(1) $f(x)$；<br>(2) 若 $f(x)$ 在区间 $[0, 1]$ 上的平均值为 $1$，求 $a$ 的值。",
      answer: "(1) $f(x) = 2a(1 - \\mathrm{e}^{-x})$；(2) $a = \\dfrac{\\mathrm{e}}{2}$",
      hint: "对第二项作换元 $u = x - t$，化为 $x\\int_0^x f(u)\\,\\mathrm{d}u - \\int_0^x u f(u)\\,\\mathrm{d}u$，连续求导两次得 $f'(x) + f(x) = 2a$！",
      solution: "(1) 在 $\\displaystyle\\int_0^x t f(x-t)\\,\\mathrm{d}t$ 中令 $u = x - t$，得：<br>$$\\int_0^x (x-u)f(u)\\,\\mathrm{d}u = x\\int_0^x f(u)\\,\\mathrm{d}u - \\int_0^x u f(u)\\,\\mathrm{d}u$$代入原式并两边对 $x$ 求导（$xf(x)$ 相互抵消）：<br>$$f(x) + \\int_0^x f(u)\\,\\mathrm{d}u = 2ax$$令 $x=0$ 得初始条件 $f(0) = 0$。两边再次对 $x$ 求导得一阶线性方程：<br>$$f'(x) + f(x) = 2a$$解得通解 $f(x) = 2a + C\\mathrm{e}^{-x}$。代入 $f(0) = 0$ 得 $C = -2a$，故 <strong>$f(x) = 2a(1 - \\mathrm{e}^{-x})$</strong>。<br>(2) 由函数平均值公式：<br>$$\\frac{1}{1-0}\\int_0^1 2a(1 - \\mathrm{e}^{-x})\\,\\mathrm{d}x = 2a\\Big[x + \\mathrm{e}^{-x}\\Big]_0^1 = 2a(1 + \\mathrm{e}^{-1} - 1) = \\frac{2a}{\\mathrm{e}} = 1$$解得 <strong>$a = \\dfrac{\\mathrm{e}}{2}$</strong>。",
      keyPoint: "卷积积分 $\\int_0^x t f(x-t)\\,\\mathrm{d}t$ 换元 $u=x-t$ 后，求导得 $\\int_0^x f(u)\\,\\mathrm{d}u$，再求导即化为一阶微分方程！"
    },
    {
      id: 23, sec: 1, typeId: 7, page: 129, kind: "solve", diff: 2, tags: ["经典母题", "高频必考"],
      prompt: "设函数 $f(x)$ 连续，且满足 $\\displaystyle\\int_0^x f(x-t)\\,\\mathrm{d}t = \\int_0^x (x-t)f(t)\\,\\mathrm{d}t + \\mathrm{e}^{-x} - 1$，求 $f(x)$。",
      answer: "$f(x) = -\\dfrac{1}{2}(\\mathrm{e}^x + \\mathrm{e}^{-x})$",
      hint: "左边换元成 $\\int_0^x f(u)\\,\\mathrm{d}u$，右边拆成 $x\\int_0^x f(t)\\,\\mathrm{d}t - \\int_0^x t f(t)\\,\\mathrm{d}t + \\mathrm{e}^{-x} - 1$，求导两次！",
      solution: "左边作换元 $u = x - t$，得 $\\displaystyle\\int_0^x f(u)\\,\\mathrm{d}u$；右边拆开得 $x\\displaystyle\\int_0^x f(t)\\,\\mathrm{d}t - \\int_0^x tf(t)\\,\\mathrm{d}t + \\mathrm{e}^{-x} - 1$。<br>两边对 $x$ 求导（$xf(x)$ 抵消）：<br>$$f(x) = \\int_0^x f(t)\\,\\mathrm{d}t - \\mathrm{e}^{-x}$$令 $x = 0$ 得 $f(0) = -1$。两边再求导得 $f'(x) - f(x) = \\mathrm{e}^{-x}$。<br>同乘 $\\mathrm{e}^{-x}$ 得 $[f(x)\\mathrm{e}^{-x}]' = \\mathrm{e}^{-2x}$，积分得 $f(x)\\mathrm{e}^{-x} = -\\dfrac{1}{2}\\mathrm{e}^{-2x} + C$。<br>代入 $f(0) = -1$ 得 $C = -\\dfrac{1}{2}$，故 <strong>$f(x) = -\\dfrac{1}{2}(\\mathrm{e}^x + \\mathrm{e}^{-x})$</strong>。",
      keyPoint: "对 $\\int_0^x (x-t)f(t)\\,\\mathrm{d}t$ 求导的结果是 $\\int_0^x f(t)\\,\\mathrm{d}t$（常用秒记结论！）。"
    },
    {
      id: 24, sec: 1, typeId: 8, page: 129, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "以 $y = x^2 - \\mathrm{e}^x$ 和 $y = x^2$ 为特解的一阶非齐次线性微分方程为 ________。",
      answer: "$y' - y = 2x - x^2$",
      hint: "两特解之差 $y_2 - y_1 = \\mathrm{e}^x$ 是对应齐次方程的解，由此反求 $p(x)$！",
      solution: "设方程为 $y' + p(x)y = q(x)$。<br>两个特解之差 $Y = x^2 - (x^2 - \\mathrm{e}^x) = \\mathrm{e}^x$ 是对应齐次方程 $y' + p(x)y = 0$ 的解。<br>代入得 $\\mathrm{e}^x + p(x)\\mathrm{e}^x = 0 \\implies p(x) = -1$。<br>再把 $y = x^2$ 代入得 $q(x) = 2x - x^2$。<br>故所求方程为 <strong>$y' - y = 2x - x^2$</strong>。",
      keyPoint: "解的结构黄金法则：非齐次两特解之差 = 齐次解！"
    },
    {
      id: 25, sec: 1, typeId: 8, page: 129, kind: "mcq", diff: 2, tags: ["高频必考"],
      prompt: "若 $y = (1+x^2)^2 - \\sqrt{1+x^2}$，$y = (1+x^2)^2 + \\sqrt{1+x^2}$ 是微分方程 $y' + p(x)y = q(x)$ 的两个解，则 $q(x) =$（　）。",
      options: [
        { key: "A", text: "$3x(1+x^2)$" },
        { key: "B", text: "$-3x(1+x^2)$" },
        { key: "C", text: "$\\dfrac{x}{1+x^2}$" },
        { key: "D", text: "$-\\dfrac{x}{1+x^2}$" }
      ],
      answer: "A",
      hint: "两解相减得齐次解 $Y = 2\\sqrt{1+x^2}$ 求 $p(x)$；两解取平均得特解 $y^* = (1+x^2)^2$ 求 $q(x)$！",
      solution: "两解之差 $y_2 - y_1 = 2\\sqrt{1+x^2}$ 是齐次方程 $y'+p(x)y=0$ 的解，于是：<br>$$p(x) = -\\frac{Y'}{Y} = -\\frac{\\frac{x}{\\sqrt{1+x^2}}}{\\sqrt{1+x^2}} = -\\frac{x}{1+x^2}$$两解平均值 $y^* = \\dfrac{y_1+y_2}{2} = (1+x^2)^2$ 也是原方程的解，代入得：<br>$$q(x) = (y^*)' + p(x)y^* = 4x(1+x^2) - \\frac{x}{1+x^2}(1+x^2)^2 = 3x(1+x^2)$$故选 <strong>A</strong>。",
      keyPoint: "已知两特解 $y_1, y_2$：差 $\\Rightarrow$ 齐次解求 $p(x)$；平均 $\\frac{y_1+y_2}{2} \\Rightarrow$ 最简特解求 $q(x)$！"
    },
    {
      id: 26, sec: 1, typeId: 9, page: 129, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设定义在 $(-\\infty, +\\infty)$ 上的函数 $f(x)$ 满足方程 $xf'(x) - 4f(x) = 2x^3$，且 $f(2) = 0$，求：<br>(1) 函数 $f(x)$ 的解析式；<br>(2) 曲线 $y = f(x)$ 的凹凸区间与拐点。",
      answer: "(1) $f(x) = x^4 - 2x^3$；(2) 凹区间 $(-\\infty, 0]$、$[1, +\\infty)$，凸区间 $[0, 1]$；拐点 $(0,0)$、$(1,-1)$",
      hint: "同除 $x^5$ 得 $\\left(\\dfrac{f(x)}{x^4}\\right)' = \\dfrac{2}{x^2}$！",
      solution: "(1) 当 $x \\neq 0$ 时，方程化为 $f'(x) - \\dfrac{4}{x}f(x) = 2x^2$，即 $\\left(\\dfrac{f(x)}{x^4}\\right)' = \\dfrac{2}{x^2}$。<br>积分得 $f(x) = Cx^4 - 2x^3$。代入 $f(2) = 0$ 得 $16C - 16 = 0 \\implies C = 1$。<br>由连续性知在 $(-\\infty, +\\infty)$ 上 <strong>$f(x) = x^4 - 2x^3$</strong>（$x\\lt 0$ 处结合连续与可导通常延拓得相同表达式）。<br>(2) $f'(x) = 4x^3 - 6x^2$，$f''(x) = 12x^2 - 12x = 12x(x-1)$。<br>令 $f''(x) = 0$ 得 $x_1 = 0,\\;x_2 = 1$：<br>• $x \\lt 0$ 时 $f''(x) \\gt 0$；$0 \\lt x \\lt 1$ 时 $f''(x) \\lt 0$；$x \\gt 1$ 时 $f''(x) \\gt 0$。<br>故<strong>凹区间</strong>（$f''\\gt 0$）为 $(-\\infty, 0]$ 和 $[1, +\\infty)$，<strong>凸区间</strong>（$f''\\lt 0$）为 $[0, 1]$；<strong>拐点</strong>为 $(0, 0)$ 和 $(1, -1)$。",
      keyPoint: "同济教材约定：$f'' \\gt 0$ 为凹（向上凹），$f'' \\lt 0$ 为凸（向上凸）；拐点必须写成坐标 $(x, y)$！"
    },
    {
      id: 27, sec: 1, typeId: 9, page: 130, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设函数 $y(x)$ 是微分方程 $y' + xy = \\mathrm{e}^{-\\frac{x^2}{2}}$ 满足条件 $y(0) = 0$ 的特解，求：<br>(1) 函数 $y(x)$；<br>(2) 曲线 $y = y(x)$ 的凹凸区间与拐点。",
      answer: "(1) $y(x) = x\\mathrm{e}^{-\\frac{x^2}{2}}$；(2) 凸区间 $(-\\infty, -\\sqrt{3}]$、$[0, \\sqrt{3}]$，凹区间 $[-\\sqrt{3}, 0]$、$[\\sqrt{3}, +\\infty)$；拐点 $(-\\sqrt{3}, -\\sqrt{3}\\mathrm{e}^{-\\frac{3}{2}})$、$(0,0)$、$(\\sqrt{3}, \\sqrt{3}\\mathrm{e}^{-\\frac{3}{2}})$",
      hint: "积分因子为 $\\mathrm{e}^{\\frac{x^2}{2}}$，乘过去右边刚好变成 $1$！",
      solution: "(1) 方程两边同乘 $\\mathrm{e}^{\\frac{x^2}{2}}$ 得 $\\left(y\\mathrm{e}^{\\frac{x^2}{2}}\\right)' = 1$。<br>积分得 $y\\mathrm{e}^{\\frac{x^2}{2}} = x + C$，代入 $y(0) = 0$ 得 $C = 0$，故 <strong>$y(x) = x\\mathrm{e}^{-\\frac{x^2}{2}}$</strong>。<br>(2) $y' = (1 - x^2)\\mathrm{e}^{-\\frac{x^2}{2}}$，$y'' = x(x^2 - 3)\\mathrm{e}^{-\\frac{x^2}{2}}$。<br>令 $y'' = 0$ 得 $x_1 = -\\sqrt{3},\\;x_2 = 0,\\;x_3 = \\sqrt{3}$：<br>• $(-\\infty, -\\sqrt{3})$ 与 $(0, \\sqrt{3})$ 内 $y'' \\lt 0$（凸区间）；<br>• $(-\\sqrt{3}, 0)$ 与 $(\\sqrt{3}, +\\infty)$ 内 $y'' \\gt 0$（凹区间）。<br>故拐点为 <strong>$\\left(-\\sqrt{3}, -\\sqrt{3}\\mathrm{e}^{-\\frac{3}{2}}\\right)$，$(0, 0)$，$\\left(\\sqrt{3}, \\sqrt{3}\\mathrm{e}^{-\\frac{3}{2}}\\right)$</strong>。",
      keyPoint: "指数因子 $\\mathrm{e}^{-x^2/2} \\gt 0$ 恒正，判断 $y''$ 正负只需看多项式 $x(x^2-3)$！"
    },
    {
      id: 28, sec: 1, typeId: 9, page: 130, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设函数 $y(x)$ 是微分方程 $y' - xy = \\dfrac{1}{2\\sqrt{x}}\\mathrm{e}^{\\frac{x^2}{2}}$ 满足条件 $y(1) = \\sqrt{\\mathrm{e}}$ 的特解，求：<br>(1) 函数 $y(x)$；<br>(2) 设平面区域 $D = \\{(x, y) \\mid 1 \\le x \\le 2,\\; 0 \\le y \\le y(x)\\}$，求 $D$ 绕 $x$ 轴旋转所得旋转体的体积。",
      answer: "(1) $y(x) = \\sqrt{x}\\,\\mathrm{e}^{\\frac{x^2}{2}}$；(2) $V = \\dfrac{\\pi}{2}(\\mathrm{e}^4 - \\mathrm{e})$",
      hint: "同乘 $\\mathrm{e}^{-\\frac{x^2}{2}}$ 得 $\\left(y\\mathrm{e}^{-\\frac{x^2}{2}}\\right)' = \\dfrac{1}{2\\sqrt{x}} = (\\sqrt{x})'$！",
      solution: "(1) 两边同乘 $\\mathrm{e}^{-\\frac{x^2}{2}}$ 得 $\\left(y\\mathrm{e}^{-\\frac{x^2}{2}}\\right)' = \\dfrac{1}{2\\sqrt{x}}$。<br>积分得 $y\\mathrm{e}^{-\\frac{x^2}{2}} = \\sqrt{x} + C$。代入 $y(1) = \\sqrt{\\mathrm{e}}$ 得 $1 = 1 + C \\implies C = 0$。<br>故 <strong>$y(x) = \\sqrt{x}\\,\\mathrm{e}^{\\frac{x^2}{2}}$</strong>（$x \\gt 0$）。<br>(2) 绕 $x$ 轴旋转体积公式 $V = \\pi\\displaystyle\\int_1^2 [y(x)]^2\\,\\mathrm{d}x$：<br>$$V = \\pi\\int_1^2 x\\mathrm{e}^{x^2}\\,\\mathrm{d}x = \\frac{\\pi}{2}\\int_1^2 \\mathrm{e}^{x^2}\\,\\mathrm{d}(x^2) = \\frac{\\pi}{2}\\left[\\mathrm{e}^{x^2}\\right]_1^2 = \\mathbf{\\frac{\\pi}{2}(\\mathrm{e}^4 - \\mathrm{e})}$$",
      keyPoint: "绕 $x$ 轴旋转体积公式是 $V = \\pi\\int_a^b y^2\\,\\mathrm{d}x$，平方后恰好凑出 $x\\mathrm{e}^{x^2}$ 可直接凑微分！"
    },
    {
      id: 29, sec: 1, typeId: 9, page: 130, kind: "solve", diff: 2, tags: ["经典母题", "高频必考"],
      prompt: "设曲线 $y = y(x)\\;(x \\gt 0)$ 经过点 $(1, 2)$，该曲线上任一点 $P(x, y)$ 到 $y$ 轴的距离等于该点处的切线在 $y$ 轴上的截距，求：<br>(1) $y(x)$；<br>(2) 函数 $f(x) = \\displaystyle\\int_1^x y(t)\\,\\mathrm{d}t$ 在 $(0, +\\infty)$ 上的最大值。",
      answer: "(1) $y(x) = x(2 - \\ln x)$；(2) $\\dfrac{\\mathrm{e}^4 - 5}{4}$",
      hint: "切线在 $y$ 轴上的截距为 $y - xy'$，故微分方程为 $y - xy' = x$。",
      solution: "(1) 点 $P(x, y)$（$x\\gt 0$）处的切线方程为 $Y - y = y'(X - x)$，令 $X=0$ 得 $y$ 轴截距为 $y - xy'$。<br>由题意得 $y - xy' = x$，即 $\\left(\\dfrac{y}{x}\\right)' = -\\dfrac{1}{x}$，积分得 $y = x(C - \\ln x)$。<br>代入 $(1, 2)$ 得 $C = 2$，故 <strong>$y(x) = x(2 - \\ln x)$</strong>。<br>(2) $f'(x) = y(x) = x(2 - \\ln x)$。令 $f'(x) = 0$ 得唯一驻点 $x = \\mathrm{e}^2$。<br>当 $0 \\lt x \\lt \\mathrm{e}^2$ 时 $f'(x) \\gt 0$；当 $x \\gt \\mathrm{e}^2$ 时 $f'(x) \\lt 0$。故 $f(x)$ 在 $x = \\mathrm{e}^2$ 处取最大值：<br>$$f(\\mathrm{e}^2) = \\int_1^{\\mathrm{e}^2} t(2 - \\ln t)\\,\\mathrm{d}t = \\left[\\frac{t^2}{2}(2-\\ln t)\\right]_1^{\\mathrm{e}^2} + \\int_1^{\\mathrm{e}^2} \\frac{t}{2}\\,\\mathrm{d}t = -1 + \\frac{\\mathrm{e}^4 - 1}{4} = \\mathbf{\\frac{\\mathrm{e}^4 - 5}{4}}$$",
      keyPoint: "切线在 $y$ 轴上的截距公式 $y - xy'$、法线在 $y$ 轴上的截距公式 $y + x/y'$，考前务必背熟！"
    },
    {
      id: 30, sec: 1, typeId: 9, page: 130, kind: "solve", diff: 2, tags: ["经典母题", "高频必考"],
      prompt: "设曲线 $L: y = y(x)\\;(x \\gt \\mathrm{e})$ 经过点 $(\\mathrm{e}^2, 0)$，$L$ 上任一点 $P(x, y)$ 到 $y$ 轴的距离等于该点处的切线在 $y$ 轴上的截距，求：<br>(1) $y(x)$；<br>(2) 在 $L$ 上求一点，使该点处的切线与两坐标轴所围三角形的面积最小，并求此最小面积。",
      answer: "(1) $y(x) = x(2 - \\ln x)$；(2) 点 $\\left(\\mathrm{e}^{\\frac{3}{2}},\\; \\dfrac{1}{2}\\mathrm{e}^{\\frac{3}{2}}\\right)$，最小面积 $\\mathrm{e}^3$",
      hint: "与上题同方程 $y - xy' = x$；面积 $S(x) = \\dfrac{1}{2}\\cdot x\\cdot \\dfrac{x}{\\ln x - 1}$。",
      solution: "(1) 同理得微分方程 $y - xy' = x$，通解 $y = x(C - \\ln x)$。<br>代入 $(\\mathrm{e}^2, 0)$ 得 $0 = \\mathrm{e}^2(C - 2) \\implies C = 2$，故 <strong>$y(x) = x(2 - \\ln x)$</strong>（$x \\gt \\mathrm{e}$）。<br>(2) 在点 $(x, y)$ 处 $y' = 1 - \\ln x \\lt 0$（因 $x \\gt \\mathrm{e}$）。<br>切线在 $y$ 轴截距为 $x \\gt 0$，在 $x$ 轴截距为 $x - \\dfrac{y}{y'} = x - \\dfrac{x(2-\\ln x)}{1-\\ln x} = \\dfrac{x}{\\ln x - 1} \\gt 0$。<br>故面积函数 $S(x) = \\dfrac{x^2}{2(\\ln x - 1)}$（$x \\gt \\mathrm{e}$）。求导得：<br>$$S'(x) = \\frac{x(2\\ln x - 3)}{2(\\ln x - 1)^2}$$令 $S'(x) = 0$ 得唯一驻点 $x = \\mathrm{e}^{\\frac{3}{2}}$。当 $\\mathrm{e} \\lt x \\lt \\mathrm{e}^{\\frac{3}{2}}$ 时 $S'(x) \\lt 0$；当 $x \\gt \\mathrm{e}^{\\frac{3}{2}}$ 时 $S'(x) \\gt 0$。<br>故在点 <strong>$\\left(\\mathrm{e}^{\\frac{3}{2}},\\; \\dfrac{1}{2}\\mathrm{e}^{\\frac{3}{2}}\\right)$</strong> 处面积最小，最小面积 $S\\!\\left(\\mathrm{e}^{\\frac{3}{2}}\\right) = \\dfrac{\\mathrm{e}^3}{2(\\frac{3}{2}-1)} = \\mathbf{\\mathrm{e}^3}$。",
      keyPoint: "切线与坐标轴围成的三角形面积 $= \\frac{1}{2}|x\\text{-截距}|\\cdot|y\\text{-截距}|$，本题中 $x \\gt \\mathrm{e}$ 确保两截距均为正！"
    },
    {
      id: 31, sec: 1, typeId: 9, page: 131, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "$y = y(x)\\;(x \\gt 0)$ 是微分方程 $xy' - 6y = -6$ 满足 $y(\\sqrt{3}) = 10$ 的解，求：<br>(1) $y(x)$；<br>(2) $P$ 为曲线 $y = y(x)$ 上的一点，曲线 $y = y(x)$ 在点 $P$ 的法线在 $y$ 轴上的截距为 $I_P$，为使 $I_P$ 最小，求 $P$ 的坐标。",
      answer: "(1) $y(x) = \\dfrac{1}{3}x^6 + 1$；(2) $P\\left(1,\\; \\dfrac{4}{3}\\right)$",
      hint: "法线在 $y$ 轴截距 $I_P = y + \\dfrac{x}{y'}$！",
      solution: "(1) 方程化为 $y' - \\dfrac{6}{x}y = -\\dfrac{6}{x}$，即 $\\left(\\dfrac{y}{x^6}\\right)' = -\\dfrac{6}{x^7}$。<br>积分得 $\\dfrac{y}{x^6} = \\dfrac{1}{x^6} + C \\implies y = Cx^6 + 1$。<br>代入 $y(\\sqrt{3}) = 10$ 得 $27C + 1 = 10 \\implies C = \\dfrac{1}{3}$，故 <strong>$y(x) = \\dfrac{1}{3}x^6 + 1$</strong>。<br>(2) 设 $P(x, y)$（$x\\gt 0$），$y' = 2x^5$。法线方程为 $Y - y = -\\dfrac{1}{y'}(X - x)$。<br>令 $X=0$ 得法线在 $y$ 轴上的截距：<br>$$I_P(x) = y + \\frac{x}{y'} = \\frac{1}{3}x^6 + 1 + \\frac{1}{2x^4}$$求导得 $I_P'(x) = 2x^5 - \\dfrac{2}{x^5} = \\dfrac{2(x^{10}-1)}{x^5}$。<br>令 $I_P'(x) = 0$ 得 $x = 1$（$x\\gt 0$）。当 $0 \\lt x \\lt 1$ 时 $I_P' \\lt 0$；当 $x \\gt 1$ 时 $I_P' \\gt 0$。<br>故 $x = 1$ 时 $I_P$ 最小（最小值为 $\\frac{11}{6}$），此时 $y(1) = \\dfrac{4}{3}$，所求点为 <strong>$P\\left(1,\\; \\dfrac{4}{3}\\right)$</strong>。",
      keyPoint: "法线斜率是 $-1/y'$，在 $y$ 轴上的截距为 $y + x/y'$，本题也可以直接用均值不等式验算！"
    },
    {
      id: 32, sec: 1, typeId: 9, page: 131, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设函数 $y(x)$ 是微分方程 $y' + \\dfrac{1}{2\\sqrt{x}}y = 2 + \\sqrt{x}$ 满足条件 $y(1) = 3$ 的解，求曲线 $y = y(x)$ 的渐近线。",
      answer: "$y = 2x$（斜渐近线）",
      hint: "积分因子为 $\\mathrm{e}^{\\sqrt{x}}$，注意右端 $(2+\\sqrt{x})\\mathrm{e}^{\\sqrt{x}}$ 恰好是 $(2x\\mathrm{e}^{\\sqrt{x}})'$！",
      solution: "因为 $\\displaystyle\\int \\frac{1}{2\\sqrt{x}}\\,\\mathrm{d}x = \\sqrt{x}$，方程两边同乘 $\\mathrm{e}^{\\sqrt{x}}$ 得：<br>$$\\left(y\\mathrm{e}^{\\sqrt{x}}\\right)' = (2 + \\sqrt{x})\\mathrm{e}^{\\sqrt{x}} = \\left(2x\\mathrm{e}^{\\sqrt{x}}\\right)'$$积分得 $y\\mathrm{e}^{\\sqrt{x}} = 2x\\mathrm{e}^{\\sqrt{x}} + C$，即 $y = 2x + C\\mathrm{e}^{-\\sqrt{x}}$（$x \\ge 0$）。<br>代入 $y(1) = 3$ 得 $3 = 2 + C\\mathrm{e}^{-1} \\implies C = \\mathrm{e}$，故 $y(x) = 2x + \\mathrm{e}^{1-\\sqrt{x}}$。<br>由于定义域为 $[0, +\\infty)$ 且连续，无垂直渐近线。当 $x \\to +\\infty$ 时：<br>$$k = \\lim_{x\\to+\\infty}\\frac{y(x)}{x} = 2,\\quad b = \\lim_{x\\to+\\infty}(y(x) - 2x) = \\lim_{x\\to+\\infty}\\mathrm{e}^{1-\\sqrt{x}} = 0$$故曲线仅有唯一斜渐近线 <strong>$y = 2x$</strong>。",
      keyPoint: "凑不出 $(2x\\mathrm{e}^{\\sqrt{x}})'$ 就令 $u = \\sqrt{x}$（$\\mathrm{d}x=2u\\,\\mathrm{d}u$）用分部积分一样能稳稳算出 $2x\\mathrm{e}^{\\sqrt{x}}$！"
    },
    {
      id: 33, sec: 1, typeId: 9, page: 131, kind: "solve", diff: 3, tags: ["经典母题", "技巧题"],
      prompt: "已知微分方程 $y' + y = f(x)$，其中 $f(x)$ 是 $\\mathbf{R}$ 上的连续函数。<br>(1) 若 $f(x) = x$，求方程的通解；<br>(2) 若 $f(x)$ 是周期为 $T$ 的函数，证明：方程存在唯一的以 $T$ 为周期的解。",
      answer: "(1) $y = x - 1 + C\\mathrm{e}^{-x}$；(2) 见证明",
      hint: "(2) 先写出通解 $y(x) = \\mathrm{e}^{-x}\\left(C + \\int_0^x \\mathrm{e}^t f(t)\\,\\mathrm{d}t\\right)$，利用 $y(x+T)-y(x)$ 满足齐次方程证明周期性等价于 $y(T) = y(0)$！",
      solution: "(1) $f(x) = x$ 时，由一阶线性方程公式：<br>$$y = \\mathrm{e}^{-x}\\left[\\int x\\mathrm{e}^x\\,\\mathrm{d}x + C\\right] = \\mathrm{e}^{-x}\\left[(x-1)\\mathrm{e}^x + C\\right] = x - 1 + C\\mathrm{e}^{-x}$$(2) <strong>证明：</strong>设周期 $T \\gt 0$。原方程通解为 $y(x) = \\mathrm{e}^{-x}\\left(C + \\displaystyle\\int_0^x \\mathrm{e}^t f(t)\\,\\mathrm{d}t\\right)$。<br>令 $g(x) = y(x+T) - y(x)$，由于 $f(x+T) = f(x)$，有：<br>$$g'(x) + g(x) = f(x+T) - f(x) = 0$$故 $g(x) = g(0)\\mathrm{e}^{-x} = [y(T) - y(0)]\\mathrm{e}^{-x}$。<br>因此 $y(x)$ 以 $T$ 为周期 $\\iff g(x) \\equiv 0 \\iff y(T) = y(0)$。<br>将 $y(0) = C$ 及 $y(T) = \\mathrm{e}^{-T}\\left(C + \\displaystyle\\int_0^T \\mathrm{e}^t f(t)\\,\\mathrm{d}t\\right)$ 代入 $y(T) = y(0)$，得：<br>$$(1 - \\mathrm{e}^{-T})C = \\mathrm{e}^{-T}\\int_0^T \\mathrm{e}^t f(t)\\,\\mathrm{d}t \\implies C = \\frac{1}{\\mathrm{e}^T - 1}\\int_0^T \\mathrm{e}^t f(t)\\,\\mathrm{d}t$$因 $T \\gt 0$ 故 $\\mathrm{e}^T - 1 \\neq 0$，常数 $C$ 存在且<strong>唯一</strong>，从而原方程存在唯一的以 $T$ 为周期的解。",
      keyPoint: "证明常系数线性方程存在周期解的黄金套路：把 $y(x+T)=y(x)$ 转化为边界条件 $y(T)=y(0)$！"
    },

    // ===== 第二节 二阶常系数线性微分方程 [34]-[57] =====
    {
      id: 34, sec: 2, typeId: 10, page: 132, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "求微分方程 $y'' - 12y' + 35y = 0$ 的通解。",
      answer: "$y = C_1\\mathrm{e}^{5x} + C_2\\mathrm{e}^{7x}$",
      hint: "特征方程 $r^2 - 12r + 35 = (r-5)(r-7) = 0$。",
      solution: "特征方程为 $r^2 - 12r + 35 = 0$，即 $(r-5)(r-7)=0$，得两个不等实根 $r_1 = 5,\\;r_2 = 7$。<br>故通解为 <strong>$y = C_1\\mathrm{e}^{5x} + C_2\\mathrm{e}^{7x}$</strong>（$C_1, C_2$ 为任意常数）。",
      keyPoint: "十字相乘秒解特征根：$5+7=12$，$5\\times 7=35$。"
    },
    {
      id: 35, sec: 2, typeId: 10, page: 132, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "设函数 $y = f(x)$ 满足条件 $\\begin{cases} y'' + 4y' + 4y = 0, \\\\ y(0) = 2, \\\\ y'(0) = -4, \\end{cases}$ 求广义积分 $\\displaystyle\\int_0^{+\\infty} y(x)\\,\\mathrm{d}x$。",
      answer: "$1$",
      hint: "特征方程 $(r+2)^2 = 0$ 有二重实根 $r = -2$，通解为 $y = (C_1 + C_2 x)\\mathrm{e}^{-2x}$。",
      solution: "特征方程为 $r^2 + 4r + 4 = (r+2)^2 = 0$，得二重根 $r_1 = r_2 = -2$，通解为 $y = (C_1 + C_2 x)\\mathrm{e}^{-2x}$。<br>代入 $y(0) = 2$ 得 $C_1 = 2$；求导得 $y' = [C_2 - 2(C_1 + C_2 x)]\\mathrm{e}^{-2x}$，代入 $y'(0) = -4$ 得 $C_2 - 4 = -4 \\implies C_2 = 0$。<br>故 $y(x) = 2\\mathrm{e}^{-2x}$。于是：<br>$$\\int_0^{+\\infty} 2\\mathrm{e}^{-2x}\\,\\mathrm{d}x = \\left[-\\mathrm{e}^{-2x}\\right]_0^{+\\infty} = 0 - (-1) = \\mathbf{1}$$",
      keyPoint: "其实也可以直接把 $y''+4y'+4y=0$ 从 $0$ 到 $+\\infty$ 积分，免去求特解（参考 Q41–Q43）！"
    },
    {
      id: 36, sec: 2, typeId: 10, page: 132, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "微分方程 $y'' + 2y' + 3y = 0$ 的通解为 $y =$ ________。",
      answer: "$\\mathrm{e}^{-x}(C_1\\cos\\sqrt{2}x + C_2\\sin\\sqrt{2}x)$",
      hint: "配方特征方程：$(r+1)^2 + 2 = 0 \\implies r = -1 \\pm \\sqrt{2}i$。",
      solution: "特征方程 $r^2 + 2r + 3 = 0$ 的根为 $r = \\dfrac{-2 \\pm \\sqrt{4-12}}{2} = -1 \\pm \\sqrt{2}i$。<br>其中 $\\alpha = -1,\\;\\beta = \\sqrt{2}$，故通解为 <strong>$y = \\mathrm{e}^{-x}(C_1\\cos\\sqrt{2}x + C_2\\sin\\sqrt{2}x)$</strong>。",
      keyPoint: "复根实部放进 $\\mathrm{e}^{\\alpha x}$，虚部正值放进 $\\cos\\beta x$ 和 $\\sin\\beta x$ 里。"
    },
    {
      id: 37, sec: 2, typeId: 10, page: 132, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "设函数 $y = y(x)$ 是微分方程 $y'' + y' - 2y = 0$ 的解，且在 $x = 0$ 处 $y(x)$ 取得极值 $3$，则 $y(x) =$ ________。",
      answer: "$2\\mathrm{e}^x + \\mathrm{e}^{-2x}$",
      hint: "可导函数在 $x=0$ 处取得极值 $3$ 隐含两个初始条件：$y(0) = 3$ 且 $y'(0) = 0$！",
      solution: "特征方程 $r^2 + r - 2 = (r-1)(r+2) = 0$，得 $r_1 = 1,\\;r_2 = -2$，通解为 $y = C_1\\mathrm{e}^x + C_2\\mathrm{e}^{-2x}$。<br>因在 $x=0$ 处取得极值 $3$，故 $y(0) = 3$ 且 $y'(0) = 0$：<br>$$\\begin{cases} C_1 + C_2 = 3 \\\\ C_1 - 2C_2 = 0 \\end{cases} \\implies C_1 = 2,\\; C_2 = 1$$故 <strong>$y(x) = 2\\mathrm{e}^x + \\mathrm{e}^{-2x}$</strong>。",
      keyPoint: "极值条件翻译成初值：$y(x_0) = y_0$ 与 $y'(x_0) = 0$！"
    },
    {
      id: 38, sec: 2, typeId: 11, page: 133, kind: "solve", diff: 2, tags: ["经典母题", "高频必考"],
      prompt: "设 $y(x)$ 是微分方程 $x^2 y'' + xy' - 9y = 0$ 满足条件 $y|_{x=1} = 2,\\; y'|_{x=1} = 6$ 的解。<br>(1) 利用变换 $x = \\mathrm{e}^t$ 将上述方程化为常系数线性方程，并求 $y(x)$；<br>(2) 计算 $\\displaystyle\\int_1^2 y(x)\\sqrt{4 - x^2}\\,\\mathrm{d}x$。",
      answer: "(1) $\\dfrac{\\mathrm{d}^2 y}{\\mathrm{d}t^2} - 9y = 0$，$y(x) = 2x^3$；(2) $\\dfrac{22\\sqrt{3}}{5}$",
      hint: "$x=\\mathrm{e}^t$ 时有 $xy' = \\dfrac{\\mathrm{d}y}{\\mathrm{d}t}$ 和 $x^2 y'' = \\dfrac{\\mathrm{d}^2 y}{\\mathrm{d}t^2} - \\dfrac{\\mathrm{d}y}{\\mathrm{d}t}$。",
      solution: "(1) 由 $x = \\mathrm{e}^t$ 得 $t = \\ln x$，由链式法则：<br>$$y' = \\frac{1}{x}\\frac{\\mathrm{d}y}{\\mathrm{d}t},\\quad y'' = \\frac{1}{x^2}\\left(\\frac{\\mathrm{d}^2 y}{\\mathrm{d}t^2} - \\frac{\\mathrm{d}y}{\\mathrm{d}t}\\right)$$代入原方程得 <strong>$\\dfrac{\\mathrm{d}^2 y}{\\mathrm{d}t^2} - 9y = 0$</strong>。特征根 $r = \\pm 3$，通解为 $y(t) = C_1\\mathrm{e}^{3t} + C_2\\mathrm{e}^{-3t}$。<br>$x=1$ 对应 $t=0$，初值为 $y|_{t=0} = 2$，$\\dfrac{\\mathrm{d}y}{\\mathrm{d}t}\\Big|_{t=0} = 1\\cdot 6 = 6$。<br>解得 $C_1 = 2,\\;C_2 = 0$，故 $y(t) = 2\\mathrm{e}^{3t}$，代回 $t=\\ln x$ 得 <strong>$y(x) = 2x^3$</strong>。<br>(2) 令 $u = 4 - x^2$（$x^2=4-u,\\;x\\,\\mathrm{d}x=-\\frac{1}{2}\\mathrm{d}u$）：<br>$$\\int_1^2 2x^3\\sqrt{4-x^2}\\,\\mathrm{d}x = \\int_0^3 (4-u)\\sqrt{u}\\,\\mathrm{d}u = \\left[\\frac{8}{3}u^{\\frac{3}{2}} - \\frac{2}{5}u^{\\frac{5}{2}}\\right]_0^3 = 8\\sqrt{3} - \\frac{18\\sqrt{3}}{5} = \\mathbf{\\frac{22\\sqrt{3}}{5}}$$",
      keyPoint: "欧拉方程也可以直接试解 $y = x^r$ 验算特征方程：$r(r-1)+r-9 = r^2 - 9 = 0 \\implies r = \\pm 3$！"
    },
    {
      id: 39, sec: 2, typeId: 12, page: 133, kind: "solve", diff: 2, tags: ["经典母题", "高频必考"],
      prompt: "设函数 $f(x)$ 连续，<br>(1) 证明：$\\displaystyle\\int_0^x f(x-t)\\,\\mathrm{d}t = \\int_0^x f(t)\\,\\mathrm{d}t$；<br>(2) 若 $f(x)$ 满足 $f(x) = 3x + 1 + \\displaystyle\\int_0^x t f(t)\\,\\mathrm{d}t - x\\int_0^x f(x-t)\\,\\mathrm{d}t$，求 $f(x)$。",
      answer: "(1) 见证明；(2) $f(x) = \\cos x + 3\\sin x$",
      hint: "(2) 用 (1) 把最后一项写成 $-x\\int_0^x f(t)\\,\\mathrm{d}t$，连续求导两次得 $f''(x) + f(x) = 0$。",
      solution: "(1) <strong>证明：</strong>令 $u = x - t$，则 $\\mathrm{d}t = -\\mathrm{d}u$，当 $t=0$ 时 $u=x$，$t=x$ 时 $u=0$：<br>$$\\int_0^x f(x-t)\\,\\mathrm{d}t = -\\int_x^0 f(u)\\,\\mathrm{d}u = \\int_0^x f(u)\\,\\mathrm{d}u = \\int_0^x f(t)\\,\\mathrm{d}t$$(2) 由 (1) 原方程化为 $f(x) = 3x + 1 + \\displaystyle\\int_0^x tf(t)\\,\\mathrm{d}t - x\\int_0^x f(t)\\,\\mathrm{d}t$。<br>令 $x=0$ 得 $f(0) = 1$；两边对 $x$ 求导（$xf(x)$ 抵消）：<br>$$f'(x) = 3 - \\int_0^x f(t)\\,\\mathrm{d}t$$再令 $x=0$ 得 $f'(0) = 3$；再求导得 $f''(x) + f(x) = 0$。<br>特征根 $r = \\pm i$，通解 $f(x) = C_1\\cos x + C_2\\sin x$。由 $f(0)=1,\\;f'(0)=3$ 得 $C_1=1,\\;C_2=3$，故 <strong>$f(x) = \\cos x + 3\\sin x$</strong>。",
      keyPoint: "每次求导前都要立刻代 $x=0$ 提取一个初始条件（一次得 $f(0)$，二次得 $f'(0)$）！"
    },
    {
      id: 40, sec: 2, typeId: 13, page: 133, kind: "mcq", diff: 2, tags: ["易错陷阱", "高频必考"],
      prompt: "若微分方程 $y'' + ay' + by = 0$ 的解在 $(-\\infty, +\\infty)$ 上有界，则（　）。",
      options: [
        { key: "A", text: "$a \\lt 0,\\; b \\gt 0$" },
        { key: "B", text: "$a \\gt 0,\\; b \\gt 0$" },
        { key: "C", text: "$a = 0,\\; b \\gt 0$" },
        { key: "D", text: "$a = 0,\\; b \\lt 0$" }
      ],
      answer: "C",
      hint: "注意区间是<strong>双侧无穷 $(-\\infty, +\\infty)$</strong>！实部只要不为 $0$，往 $+\\infty$ 或 $-\\infty$ 必有一侧发散到无穷。",
      solution: "特征方程为 $r^2 + ar + b = 0$，根的实部为 $-\\frac{a}{2}$：<br>• 若 $a \\lt 0$，则存在实部为正的根，解在 $x\\to +\\infty$ 时无界（排除 A）；<br>• 若 $a \\gt 0$，则存在实部为负的根，解在 $x\\to -\\infty$ 时无界（排除 B）；<br>• 若 $a = 0,\\; b \\lt 0$，特征根为 $\\pm\\sqrt{-b}$（实根），解含 $\\mathrm{e}^{\\sqrt{-b}x}$ 无界（排除 D）；<br>• 若 $a = 0,\\; b \\gt 0$，特征根为 $\\pm i\\sqrt{b}$，通解 $C_1\\cos\\sqrt{b}x + C_2\\sin\\sqrt{b}x$ 在 $(-\\infty,+\\infty)$ 上有界！<br>故选 <strong>C</strong>。",
      keyPoint: "区分审题：在 $[0,+\\infty)$ 上有界需实部 $\\le 0$（无重零根）；在 $(-\\infty,+\\infty)$ 上有界必须纯虚根（$a=0, b\\gt 0$）！"
    },
    {
      id: 41, sec: 2, typeId: 13, page: 133, kind: "solve", diff: 2, tags: ["经典母题", "技巧题"],
      prompt: "设函数 $y(x)$ 满足方程 $y'' + 2y' + ky = 0$，其中 $0 \\lt k \\lt 1$。<br>(1) 证明反常积分 $\\displaystyle\\int_0^{+\\infty} y(x)\\,\\mathrm{d}x$ 收敛；<br>(2) 若 $y(0) = 1,\\; y'(0) = 1$，求 $\\displaystyle\\int_0^{+\\infty} y(x)\\,\\mathrm{d}x$ 的值。",
      answer: "(1) 见证明；(2) $\\dfrac{3}{k}$",
      hint: "(1) 证明两个特征根均严格小于 $0$；(2) 直接把方程从 $0$ 到 $+\\infty$ 两边积分！",
      solution: "(1) <strong>证明：</strong>特征方程 $r^2 + 2r + k = 0$ 的判别式 $\\Delta = 4 - 4k \\gt 0$（因 $0 \\lt k \\lt 1$），有两个不等实根：<br>$$r_1 = -1 + \\sqrt{1-k},\\quad r_2 = -1 - \\sqrt{1-k}$$因 $0 \\lt \\sqrt{1-k} \\lt 1$，故 $r_2 \\lt r_1 \\lt 0$。<br>通解为 $y(x) = C_1\\mathrm{e}^{r_1 x} + C_2\\mathrm{e}^{r_2 x}$。由于 $r_1, r_2 \\lt 0$，$\\int_0^{+\\infty}\\mathrm{e}^{r_i x}\\,\\mathrm{d}x = -\\dfrac{1}{r_i}$ 均收敛，故 $\\displaystyle\\int_0^{+\\infty} y(x)\\,\\mathrm{d}x$ 收敛。<br>(2) 由 (1) 知当 $x \\to +\\infty$ 时 $y(x) \\to 0,\\;y'(x) \\to 0$。<br>将方程 $y'' + 2y' + ky = 0$ 两边在 $[0, +\\infty)$ 上积分：<br>$$\\Big[y'(x) + 2y(x)\\Big]_0^{+\\infty} + k\\int_0^{+\\infty} y(x)\\,\\mathrm{d}x = 0$$即 $0 - (1 + 2\\cdot 1) + k\\displaystyle\\int_0^{+\\infty} y(x)\\,\\mathrm{d}x = 0$，解得 <strong>$\\displaystyle\\int_0^{+\\infty} y(x)\\,\\mathrm{d}x = \\frac{3}{k}$</strong>。",
      keyPoint: "先证收敛（保证 $\\lim_{x\\to+\\infty} y = y' = 0$），再对微分方程直接积分是降维打击神技！"
    },
    {
      id: 42, sec: 2, typeId: 13, page: 133, kind: "fill", diff: 2, tags: ["技巧题", "高频必考"],
      prompt: "设函数 $f(x)$ 满足 $f''(x) + af'(x) + f(x) = 0\\;(a \\gt 0)$，且 $f(0) = m,\\; f'(0) = n$，则 $\\displaystyle\\int_0^{+\\infty} f(x)\\,\\mathrm{d}x =$ ________。",
      answer: "$am + n$",
      hint: "直接对方程从 $0$ 到 $+\\infty$ 积分（特征根实部恒小于 $0$，故 $f(+\\infty)=f'(+\\infty)=0$）！",
      solution: "因为 $a \\gt 0$，特征方程 $r^2 + ar + 1 = 0$ 的两根实部均为负，故 $\\lim\\limits_{x\\to+\\infty} f(x) = \\lim\\limits_{x\\to+\\infty} f'(x) = 0$。<br>将方程两边从 $0$ 到 $+\\infty$ 积分：<br>$$\\Big[f'(x) + af(x)\\Big]_0^{+\\infty} + \\int_0^{+\\infty} f(x)\\,\\mathrm{d}x = 0 \\implies -(n + am) + \\int_0^{+\\infty} f(x)\\,\\mathrm{d}x = 0$$故 <strong>$\\displaystyle\\int_0^{+\\infty} f(x)\\,\\mathrm{d}x = am + n$</strong>。",
      keyPoint: "看到二阶常系数齐次方程 + $\\int_0^{+\\infty} f(x)\\,\\mathrm{d}x$，千万别傻算特解，直接积分 10 秒秒杀！"
    },
    {
      id: 43, sec: 2, typeId: 13, page: 134, kind: "fill", diff: 1, tags: ["高频必考", "技巧题"],
      prompt: "设函数 $y = y(x)$ 满足 $y'' + 2y' + y = 0$，且 $y(0) = 0,\\; y'(0) = 1$，则 $\\displaystyle\\int_0^{+\\infty} y(x)\\,\\mathrm{d}x =$ ________。",
      answer: "$1$",
      hint: "用上题同一招：直接积分得 $-[y'(0) + 2y(0)] + I = 0$！",
      solution: "特征根为二重根 $r = -1 \\lt 0$，故 $y(x) = x\\mathrm{e}^{-x}$ 且 $x\\to+\\infty$ 时 $y, y' \\to 0$。<br>将方程两边从 $0$ 到 $+\\infty$ 积分：<br>$$\\Big[y'(x) + 2y(x)\\Big]_0^{+\\infty} + \\int_0^{+\\infty} y(x)\\,\\mathrm{d}x = 0 \\implies \\int_0^{+\\infty} y(x)\\,\\mathrm{d}x = y'(0) + 2y(0) = 1 + 0 = \\mathbf{1}$$",
      keyPoint: "也可直接用 $\\Gamma(2)$ 验算：$\\int_0^{+\\infty} x\\mathrm{e}^{-x}\\,\\mathrm{d}x = 1! = 1$。"
    },
    {
      id: 44, sec: 2, typeId: 13, page: 134, kind: "solve", diff: 3, tags: ["经典母题", "高频必考"],
      prompt: "设函数 $y = f(x)$ 满足 $y'' + 2y' + 5y = 0$，且 $f(0) = 1,\\; f'(0) = -1$。<br>(1) 求 $f(x)$ 的表达式；<br>(2) 设 $a_n = \\displaystyle\\int_{n\\pi}^{+\\infty} f(x)\\,\\mathrm{d}x$，求 $\\displaystyle\\sum_{n=1}^{\\infty} a_n$。",
      answer: "(1) $f(x) = \\mathrm{e}^{-x}\\cos 2x$；(2) $\\dfrac{1}{5(\\mathrm{e}^{\\pi} - 1)}$",
      hint: "(1) 特征根 $r = -1 \\pm 2i$；(2) $a_n = \\dfrac{\\mathrm{e}^{-n\\pi}}{5}$ 是等比级数！（或者用积分法直接得 $a_n = \\frac{1}{5}[f'(n\\pi)+2f(n\\pi)]$！）",
      solution: "(1) 特征方程 $r^2 + 2r + 5 = 0$ 的根为 $r = -1 \\pm 2i$，通解 $f(x) = \\mathrm{e}^{-x}(C_1\\cos 2x + C_2\\sin 2x)$。<br>由 $f(0) = 1$ 得 $C_1 = 1$；求导得 $f'(x) = \\mathrm{e}^{-x}[(-C_1+2C_2)\\cos 2x + (-2C_1-C_2)\\sin 2x]$。<br>代入 $f'(0) = -1$ 得 $-1 + 2C_2 = -1 \\implies C_2 = 0$。故 <strong>$f(x) = \\mathrm{e}^{-x}\\cos 2x$</strong>。<br>(2) 利用方程积分法（更简单！）：<br>$$a_n = \\int_{n\\pi}^{+\\infty} f(x)\\,\\mathrm{d}x = \\frac{1}{5}\\Big[f'(n\\pi) + 2f(n\\pi)\\Big]$$计算得 $f(n\\pi) = \\mathrm{e}^{-n\\pi}\\cos(2n\\pi) = \\mathrm{e}^{-n\\pi}$，$f'(n\\pi) = -\\mathrm{e}^{-n\\pi}\\cos(2n\\pi) - 2\\mathrm{e}^{-n\\pi}\\sin(2n\\pi) = -\\mathrm{e}^{-n\\pi}$。<br>于是 $a_n = \\dfrac{1}{5}(-\\mathrm{e}^{-n\\pi} + 2\\mathrm{e}^{-n\\pi}) = \\dfrac{1}{5}\\mathrm{e}^{-n\\pi}$。<br>这是首项 $\\dfrac{\\mathrm{e}^{-\\pi}}{5}$、公比 $q = \\mathrm{e}^{-\\pi} \\in (0,1)$ 的等比级数，故：<br>$$\\sum_{n=1}^{\\infty} a_n = \\frac{\\frac{1}{5}\\mathrm{e}^{-\\pi}}{1 - \\mathrm{e}^{-\\pi}} = \\mathbf{\\frac{1}{5(\\mathrm{e}^{\\pi}-1)}}$$",
      keyPoint: "用微分方程直接把 $\\int_{n\\pi}^{+\\infty} f(x)\\,\\mathrm{d}x$ 化成边界值 $\\frac{1}{5}[f'(n\\pi)+2f(n\\pi)]$，避免繁琐的分部积分！"
    },
    {
      id: 45, sec: 2, typeId: 14, page: 135, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "微分方程 $y'' - y = \\mathrm{e}^x + 1$ 的一个特解应具有形式（式中 $a, b$ 为常数）（　）。",
      options: [
        { key: "A", text: "$a\\mathrm{e}^x + b$" },
        { key: "B", text: "$ax\\mathrm{e}^x + b$" },
        { key: "C", text: "$a\\mathrm{e}^x + bx$" },
        { key: "D", text: "$ax\\mathrm{e}^x + bx$" }
      ],
      answer: "B",
      hint: "先求特征根 $r = \\pm 1$！$\\mathrm{e}^x$ 的 $\\alpha=1$ 撞根（$k=1$），常数 $1$ 的 $\\alpha=0$ 没撞根（$k=0$）。",
      solution: "特征方程 $r^2 - 1 = 0$，根为 $r_1 = 1,\\;r_2 = -1$。<br>• 对自由项 $\\mathrm{e}^x$：$\\alpha = 1$ 是单特征根，故设 $y_1^* = ax\\mathrm{e}^x$；<br>• 对自由项 $1$：$\\alpha = 0$ 不是特征根，故设 $y_2^* = b$。<br>叠加得特解形式 $y^* = ax\\mathrm{e}^x + b$，选 <strong>B</strong>。",
      keyPoint: "多项自由项相加时，每一项单独判断撞根次数 $k$！"
    },
    {
      id: 46, sec: 2, typeId: 14, page: 135, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "微分方程 $y'' + y = x^2 + 1 + \\sin x$ 的特解形式可设为（　）。",
      options: [
        { key: "A", text: "$y^* = ax^2 + bx + c + x(A\\sin x + B\\cos x)$" },
        { key: "B", text: "$y^* = x(ax^2 + bx + c + A\\sin x + B\\cos x)$" },
        { key: "C", text: "$y^* = ax^2 + bx + c + A\\sin x$" },
        { key: "D", text: "$y^* = ax^2 + bx + c + A\\cos x$" }
      ],
      answer: "A",
      hint: "特征根为 $\\pm i$！$x^2+1$ 不撞根；$\\sin x$ 的 $0+i$ 撞单根且必须同时配 $\\sin x$ 与 $\\cos x$。",
      solution: "特征方程 $r^2 + 1 = 0$，特征根为 $r = \\pm i$。<br>• 对 $x^2 + 1$：$\\alpha = 0$ 不是特征根，设 $y_1^* = ax^2 + bx + c$（一次项不可漏！）；<br>• 对 $\\sin x$：$\\alpha + i\\beta = i$ 是单特征根，设 $y_2^* = x(A\\sin x + B\\cos x)$。<br>叠加即得 <strong>A</strong>。",
      keyPoint: "多项式缺项要补齐（$ax^2+bx+c$），三角函数单出现也要配齐（$A\\sin+B\\cos$）！"
    },
    {
      id: 47, sec: 2, typeId: 14, page: 135, kind: "mcq", diff: 2, tags: ["易错陷阱", "高频必考"],
      prompt: "微分方程 $y'' - \\lambda^2 y = \\mathrm{e}^{\\lambda x} + \\mathrm{e}^{-\\lambda x}\\;(\\lambda \\gt 0)$ 的特解形式（　）。",
      options: [
        { key: "A", text: "$a(\\mathrm{e}^{\\lambda x} + \\mathrm{e}^{-\\lambda x})$" },
        { key: "B", text: "$ax(\\mathrm{e}^{\\lambda x} + \\mathrm{e}^{-\\lambda x})$" },
        { key: "C", text: "$x(a\\mathrm{e}^{\\lambda x} + b\\mathrm{e}^{-\\lambda x})$" },
        { key: "D", text: "$x^2(a\\mathrm{e}^{\\lambda x} + b\\mathrm{e}^{-\\lambda x})$" }
      ],
      answer: "C",
      hint: "两个特征根 $\\lambda$ 和 $-\\lambda$ 各自是单根，系数 $a$ 和 $b$ 必须<strong>独立待定</strong>（其实最终 $a=-b$）！",
      solution: "特征方程 $r^2 - \\lambda^2 = 0$，有两个不等实根 $r_1 = \\lambda,\\;r_2 = -\\lambda$（因 $\\lambda \\gt 0$）。<br>• 对 $\\mathrm{e}^{\\lambda x}$：$\\lambda$ 是单根，设 $ax\\mathrm{e}^{\\lambda x}$；<br>• 对 $\\mathrm{e}^{-\\lambda x}$：$-\\lambda$ 是单根，设 $bx\\mathrm{e}^{-\\lambda x}$。<br>合并为 $x(a\\mathrm{e}^{\\lambda x} + b\\mathrm{e}^{-\\lambda x})$，选 <strong>C</strong>（易错选 B：实际算出 $a=\\frac{1}{2\\lambda}, b=-\\frac{1}{2\\lambda}$，符号相反！）。",
      keyPoint: "切忌为了省事把不同自由项的待定系数合并成同一个字母 $a$！"
    },
    {
      id: 48, sec: 2, typeId: 14, page: 135, kind: "mcq", diff: 2, tags: ["高频必考"],
      prompt: "微分方程 $y'' - 4y' + 8y = \\mathrm{e}^{2x}(1 + \\cos 2x)$ 的特解可设为 $y^* =$（　）。",
      options: [
        { key: "A", text: "$A\\mathrm{e}^{2x} + \\mathrm{e}^{2x}(B\\cos 2x + C\\sin 2x)$" },
        { key: "B", text: "$Ax\\mathrm{e}^{2x} + \\mathrm{e}^{2x}(B\\cos 2x + C\\sin 2x)$" },
        { key: "C", text: "$A\\mathrm{e}^{2x} + x\\mathrm{e}^{2x}(B\\cos 2x + C\\sin 2x)$" },
        { key: "D", text: "$Ax\\mathrm{e}^{2x} + x\\mathrm{e}^{2x}(B\\cos 2x + C\\sin 2x)$" }
      ],
      answer: "C",
      hint: "将右端拆为 $\\mathrm{e}^{2x} + \\mathrm{e}^{2x}\\cos 2x$，特征根为 $r = 2 \\pm 2i$：注意 $2$ 不是特征根，而 $2+2i$ 是单特征根！",
      solution: "特征方程 $r^2 - 4r + 8 = 0 \\implies (r-2)^2 = -4 \\implies r = 2 \\pm 2i$。<br>• 对第一项 $\\mathrm{e}^{2x}$：$\\alpha = 2$ <strong>不是</strong>特征根（$k=0$），设 $y_1^* = A\\mathrm{e}^{2x}$；<br>• 对第二项 $\\mathrm{e}^{2x}\\cos 2x$：$\\alpha + i\\beta = 2 + 2i$ <strong>是</strong>单复特征根（$k=1$），设 $y_2^* = x\\mathrm{e}^{2x}(B\\cos 2x + C\\sin 2x)$。<br>叠加得 <strong>$y^* = A\\mathrm{e}^{2x} + x\\mathrm{e}^{2x}(B\\cos 2x + C\\sin 2x)$</strong>，选 <strong>C</strong>。",
      keyPoint: "$\\alpha=2$ 与 $\\alpha+i\\beta=2+2i$ 是完全不同的复数！别看见实部相同就误给 $\\mathrm{e}^{2x}$ 乘 $x$！"
    },
    {
      id: 49, sec: 2, typeId: 15, page: 135, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "微分方程 $y'' - 4y = \\mathrm{e}^{2x}$ 的通解为 ________。",
      answer: "$y = C_1\\mathrm{e}^{2x} + C_2\\mathrm{e}^{-2x} + \\dfrac{1}{4}x\\mathrm{e}^{2x}$",
      hint: "特征根 $\\pm 2$，自由项 $\\mathrm{e}^{2x}$ 撞单根，设 $y^* = Ax\\mathrm{e}^{2x}$。",
      solution: "特征方程 $r^2 - 4 = 0 \\implies r = \\pm 2$，齐次通解 $Y = C_1\\mathrm{e}^{2x} + C_2\\mathrm{e}^{-2x}$。<br>设特解 $y^* = Ax\\mathrm{e}^{2x}$，则 $(y^*)' = A(1+2x)\\mathrm{e}^{2x}$，$(y^*)'' = A(4+4x)\\mathrm{e}^{2x}$。<br>代入原方程：$4A\\mathrm{e}^{2x} = \\mathrm{e}^{2x} \\implies A = \\dfrac{1}{4}$。<br>故通解为 <strong>$y = C_1\\mathrm{e}^{2x} + C_2\\mathrm{e}^{-2x} + \\dfrac{1}{4}x\\mathrm{e}^{2x}$</strong>。",
      keyPoint: "代入验证速招：$y^* = Ax\\mathrm{e}^{\\alpha x}$ 代入后，含 $x$ 的项必相互抵消（只剩 $A(2\\alpha + p)\\mathrm{e}^{\\alpha x}$），没抵消说明求导错了！"
    },
    {
      id: 50, sec: 2, typeId: 15, page: 135, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "微分方程 $y'' - 2y' + 2y = \\mathrm{e}^x$ 的通解为 ________。",
      answer: "$y = \\mathrm{e}^x(C_1\\cos x + C_2\\sin x + 1)$",
      hint: "特征根 $1 \\pm i$，$\\alpha = 1$ 不是特征根，直接设常数倍特解 $y^* = A\\mathrm{e}^x$。",
      solution: "特征方程 $r^2 - 2r + 2 = 0 \\implies (r-1)^2 = -1 \\implies r = 1 \\pm i$，齐次通解为 $Y = \\mathrm{e}^x(C_1\\cos x + C_2\\sin x)$。<br>由于 $\\alpha = 1$ 不是特征根，设特解 $y^* = A\\mathrm{e}^x$，代入得 $(1 - 2 + 2)A\\mathrm{e}^x = \\mathrm{e}^x \\implies A = 1$。<br>故通解为 <strong>$y = \\mathrm{e}^x(C_1\\cos x + C_2\\sin x + 1)$</strong>。",
      keyPoint: "把 $\\mathrm{e}^x$ 提到最外面，写起来更简洁不易出错。"
    },
    {
      id: 51, sec: 2, typeId: 15, page: 135, kind: "fill", diff: 2, tags: ["经典母题", "高频必考"],
      prompt: "已知 $y_1 = \\mathrm{e}^{3x} - x\\mathrm{e}^{2x}$，$y_2 = \\mathrm{e}^x - x\\mathrm{e}^{2x}$，$y_3 = -x\\mathrm{e}^{2x}$ 是某二阶常系数线性非齐次微分方程的 $3$ 个解，则该方程的通解为 $y =$ ________。",
      answer: "$C_1\\mathrm{e}^{3x} + C_2\\mathrm{e}^x - x\\mathrm{e}^{2x}$",
      hint: "两两作差：$y_1 - y_3 = \\mathrm{e}^{3x}$，$y_2 - y_3 = \\mathrm{e}^x$ 是两个线性无关的齐次解！",
      solution: "由二阶线性非齐次微分方程解的结构：<br>$Y_1 = y_1 - y_3 = \\mathrm{e}^{3x}$，$Y_2 = y_2 - y_3 = \\mathrm{e}^x$ 均为对应齐次方程的解，且 $\\dfrac{Y_1}{Y_2} = \\mathrm{e}^{2x}$ 不是常数，故它们线性无关。<br>再任取一个特解 $y_3 = -x\\mathrm{e}^{2x}$，即得通解为 <strong>$y = C_1\\mathrm{e}^{3x} + C_2\\mathrm{e}^x - x\\mathrm{e}^{2x}$</strong>（$C_1, C_2$ 为任意常数）。",
      keyPoint: "已知 3 个特解求通解万能模板：$y = C_1(y_1 - y_3) + C_2(y_2 - y_3) + y_3$！"
    },
    {
      id: 52, sec: 2, typeId: 16, page: 135, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "求微分方程 $y'' - 2y' - \\mathrm{e}^{2x} = 0$ 满足条件 $y(0) = 1,\\; y'(0) = 1$ 的解。",
      answer: "$y = \\dfrac{3}{4} + \\dfrac{1}{4}(2x + 1)\\mathrm{e}^{2x}$",
      hint: "先移项为 $y'' - 2y' = \\mathrm{e}^{2x}$！特征根为 $0$ 和 $2$，自由项撞单根 $2$。",
      solution: "原方程化为 $y'' - 2y' = \\mathrm{e}^{2x}$。<br>特征方程 $r^2 - 2r = 0 \\implies r_1 = 0,\\;r_2 = 2$，齐次通解 $Y = C_1 + C_2\\mathrm{e}^{2x}$。<br>因 $\\alpha = 2$ 是单特征根，设特解 $y^* = Ax\\mathrm{e}^{2x}$。代入得 $2A\\mathrm{e}^{2x} = \\mathrm{e}^{2x} \\implies A = \\dfrac{1}{2}$。<br>通解为 $y = C_1 + C_2\\mathrm{e}^{2x} + \\dfrac{1}{2}x\\mathrm{e}^{2x}$。<br>由 $y(0) = 1$ 得 $C_1 + C_2 = 1$；求导得 $y' = (2C_2 + \\frac{1}{2} + x)\\mathrm{e}^{2x}$，由 $y'(0) = 1$ 得 $2C_2 + \\frac{1}{2} = 1 \\implies C_2 = \\dfrac{1}{4}$，从而 $C_1 = \\dfrac{3}{4}$。<br>故特解为 <strong>$y = \\dfrac{3}{4} + \\dfrac{1}{4}(2x + 1)\\mathrm{e}^{2x}$</strong>。",
      keyPoint: "切忌把非齐次自由项 $-\\mathrm{e}^{2x}$ 留在左边当成齐次方程！必须先移到右端！"
    },
    {
      id: 53, sec: 2, typeId: 16, page: 135, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "假设对于一切实数 $x$，函数 $f(x)$ 满足等式 $f'(x) = x^2 + \\displaystyle\\int_0^x f(t)\\,\\mathrm{d}t$，且 $f(0) = 2$，则 $f(x) =$ ________。",
      answer: "$2\\mathrm{e}^x - 2x$",
      hint: "先代 $x=0$ 得 $f'(0)=0$；再求导得 $f''(x) - f(x) = 2x$！",
      solution: "在已知等式中令 $x=0$ 得 $f'(0) = 0$。两边求导得 $f''(x) - f(x) = 2x$。<br>特征根 $r = \\pm 1$，齐次通解 $Y = C_1\\mathrm{e}^x + C_2\\mathrm{e}^{-x}$。<br>设特解 $f^*(x) = Ax + B$，代入得 $-(Ax+B) = 2x \\implies A = -2,\\; B = 0$，即 $f^*(x) = -2x$。<br>通解 $f(x) = C_1\\mathrm{e}^x + C_2\\mathrm{e}^{-x} - 2x$。<br>由 $f(0)=2$ 和 $f'(0)=0$ 得 $\\begin{cases} C_1+C_2=2 \\\\ C_1-C_2-2=0 \\end{cases} \\implies C_1=2,\\; C_2=0$。<br>故 <strong>$f(x) = 2\\mathrm{e}^x - 2x$</strong>。",
      keyPoint: "题目只给了 $f(0)=2$，第二个初始条件 $f'(0)=0$ 藏在原积分等式令 $x=0$ 里！"
    },
    {
      id: 54, sec: 2, typeId: 16, page: 136, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "若二阶常系数线性齐次微分方程 $y'' + ay' + by = 0$ 的通解为 $y = (C_1 + C_2 x)\\mathrm{e}^x$，则非齐次方程 $y'' + ay' + by = x$ 满足条件 $y(0) = 2,\\; y'(0) = 0$ 的解为 $y =$ ________。",
      answer: "$-x\\mathrm{e}^x + x + 2$",
      hint: "二重特征根 $r=1 \\implies (r-1)^2 = r^2 - 2r + 1 = 0$，故方程为 $y'' - 2y' + y = x$。",
      solution: "由齐次通解 $Y = (C_1 + C_2 x)\\mathrm{e}^x$ 知特征方程有二重根 $r_1 = r_2 = 1$，故特征方程为 $(r-1)^2 = r^2 - 2r + 1 = 0$，方程为 $y'' - 2y' + y = x$。<br>设特解 $y^* = Ax + B$，代入得 $-2A + Ax + B = x \\implies A = 1,\\; B = 2$，即 $y^* = x + 2$。<br>通解 $y = (C_1 + C_2 x)\\mathrm{e}^x + x + 2$。<br>代入 $y(0) = 2$ 得 $C_1 = 0$；代入 $y'(0) = C_1 + C_2 + 1 = 0$ 得 $C_2 = -1$。<br>故特解为 <strong>$y = -x\\mathrm{e}^x + x + 2$</strong>。",
      keyPoint: "由齐次通解反推 $(r-r_1)(r-r_2)=0$，展开系数立刻确定 $a, b$！"
    },
    {
      id: 55, sec: 2, typeId: 16, page: 136, kind: "solve", diff: 2, tags: ["经典母题", "高频必考"],
      prompt: "设 $\\varphi(x) = \\mathrm{e}^x - \\displaystyle\\int_0^x (x - u)\\varphi(u)\\,\\mathrm{d}u$，其中 $\\varphi(x)$ 为连续函数，求 $\\varphi(x)$。",
      answer: "$\\varphi(x) = \\dfrac{1}{2}(\\mathrm{e}^x + \\cos x + \\sin x)$",
      hint: "两次求导并分别代 $x=0$：得 $\\varphi'' + \\varphi = \\mathrm{e}^x$，$\\varphi(0) = 1$，$\\varphi'(0) = 1$！",
      solution: "将积分拆开得 $\\varphi(x) = \\mathrm{e}^x - x\\displaystyle\\int_0^x \\varphi(u)\\,\\mathrm{d}u + \\int_0^x u\\varphi(u)\\,\\mathrm{d}u$。<br>令 $x=0$ 得 $\\varphi(0) = 1$；求导一次得 $\\varphi'(x) = \\mathrm{e}^x - \\displaystyle\\int_0^x \\varphi(u)\\,\\mathrm{d}u$。<br>再令 $x=0$ 得 $\\varphi'(0) = 1$；再求导一次得 $\\varphi''(x) + \\varphi(x) = \\mathrm{e}^x$。<br>齐次通解为 $C_1\\cos x + C_2\\sin x$；设特解 $y^* = A\\mathrm{e}^x$，代入得 $2A\\mathrm{e}^x = \\mathrm{e}^x \\implies A = \\dfrac{1}{2}$。<br>故通解为 $\\varphi(x) = C_1\\cos x + C_2\\sin x + \\dfrac{1}{2}\\mathrm{e}^x$。<br>由 $\\varphi(0) = 1$ 得 $C_1 = \\dfrac{1}{2}$；由 $\\varphi'(0) = 1$ 得 $C_2 + \\dfrac{1}{2} = 1 \\implies C_2 = \\dfrac{1}{2}$。<br>故 <strong>$\\varphi(x) = \\dfrac{1}{2}(\\mathrm{e}^x + \\cos x + \\sin x)$</strong>。",
      keyPoint: "对 $\\int_0^x (x-u)\\varphi(u)\\,\\mathrm{d}u$ 求两次导数直接出来 $\\varphi(x)$，这是考研/专升本经典高频母题！"
    },
    {
      id: 56, sec: 2, typeId: 17, page: 136, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "函数 $y = C_1\\mathrm{e}^x + C_2\\mathrm{e}^{-2x} + x\\mathrm{e}^x$ 满足的一个微分方程是（　）。",
      options: [
        { key: "A", text: "$y'' - y' - 2y = 3x\\mathrm{e}^x$" },
        { key: "B", text: "$y'' - y' - 2y = 3\\mathrm{e}^x$" },
        { key: "C", text: "$y'' + y' - 2y = 3x\\mathrm{e}^x$" },
        { key: "D", text: "$y'' + y' - 2y = 3\\mathrm{e}^x$" }
      ],
      answer: "D",
      hint: "两根为 $1$ 和 $-2$，所以左端是 $(r-1)(r+2) = r^2 + r - 2$；再把特解 $x\\mathrm{e}^x$ 代入左边算右端！",
      solution: "由齐次通解 $C_1\\mathrm{e}^x + C_2\\mathrm{e}^{-2x}$ 知特征根为 $r_1 = 1,\\;r_2 = -2$。<br>特征方程为 $(r-1)(r+2) = r^2 + r - 2 = 0$，故左端为 $y'' + y' - 2y$（排除 A、B）。<br>将特解 $y^* = x\\mathrm{e}^x$（$(y^*)'=(x+1)\\mathrm{e}^x,\\;(y^*)''=(x+2)\\mathrm{e}^x$）代入左端：<br>$$(x+2)\\mathrm{e}^x + (x+1)\\mathrm{e}^x - 2x\\mathrm{e}^x = 3\\mathrm{e}^x$$故选 <strong>D</strong>。",
      keyPoint: "反求方程两步秒杀：根定左端，特解代入左端算右端！"
    },
    {
      id: 57, sec: 2, typeId: 17, page: 136, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "已知微分方程 $y'' + ay' + by = c\\mathrm{e}^x$ 的通解为 $y = (C_1 + C_2 x)\\mathrm{e}^{-x} + \\mathrm{e}^x$，则 $a, b, c$ 依次为（　）。",
      options: [
        { key: "A", text: "$1, 0, 1$" },
        { key: "B", text: "$1, 0, 2$" },
        { key: "C", text: "$2, 1, 3$" },
        { key: "D", text: "$2, 1, 4$" }
      ],
      answer: "D",
      hint: "二重根 $r=-1 \\implies (r+1)^2 = r^2 + 2r + 1 = 0$；再把 $y^* = \\mathrm{e}^x$ 代入左端！",
      solution: "由齐次通解 $(C_1 + C_2 x)\\mathrm{e}^{-x}$ 知特征方程有二重根 $r_1 = r_2 = -1$。<br>故特征方程为 $(r+1)^2 = r^2 + 2r + 1 = 0$，得 $a = 2,\\;b = 1$。<br>将特解 $y^* = \\mathrm{e}^x$ 代入 $y'' + 2y' + y = c\\mathrm{e}^x$ 得 $(1 + 2 + 1)\\mathrm{e}^x = c\\mathrm{e}^x \\implies c = 4$。<br>故选 <strong>D</strong>。",
      keyPoint: "看清指数负号！$\\mathrm{e}^{-x}$ 对应特征根 $-1$，因式是 $(r+1)^2$ 而不是 $(r-1)^2$。"
    }
  ]
};
