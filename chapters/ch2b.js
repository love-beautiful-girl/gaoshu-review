// 高等数学习题精选精解（专科版）第二版 · 第二章 第二节 多元函数微分学 (P60–P76, [174]–[254])
// 完整核心内容 + 14 个题型 (201–214) + 81 道习题精解 + 7 张零基础知识点卡 + 8 道保姆级逐步拆解

window.CHAPTER_PARTS = window.CHAPTER_PARTS || {};
window.CHAPTER_PARTS["ch2b"] = {
  chapterId: 2,
  chapterTitle: "第二章 微分学",
  chapterShort: "微分学",
  pages: "P24–P76",
  sections: [
    { id: 2, name: "第二节 多元函数微分学", short: "二·多元微分", pages: "P60–P76" }
  ],
  types: [
    { id: 201, sec: 2, name: "求多元函数的极限" },
    { id: 202, sec: 2, name: "利用偏导数定义讨论具体点的偏导数" },
    { id: 203, sec: 2, name: "利用偏导数定义讨论分段函数的偏导数" },
    { id: 204, sec: 2, name: "讨论多元函数可微、连续及偏导数存在之间的关系" },
    { id: 205, sec: 2, name: "利用一元函数的求导公式及求导法则求偏导数与全微分" },
    { id: 206, sec: 2, name: "求多元函数的高阶偏导数" },
    { id: 207, sec: 2, name: "利用多元复合函数求导法则求二阶偏导数" },
    { id: 208, sec: 2, name: "利用多元复合函数求导法则求全导数" },
    { id: 209, sec: 2, name: "求多元隐函数的偏导数" },
    { id: 210, sec: 2, name: "求多元隐函数的全微分" },
    { id: 211, sec: 2, name: "极值点的判定" },
    { id: 212, sec: 2, name: "求多元函数的无条件极值" },
    { id: 213, sec: 2, name: "求二元隐函数的无条件极值" },
    { id: 214, sec: 2, name: "利用条件极值求二元函数的最大(小)值" }
  ],
  notes: [
    {
      sec: 2,
      title: "一、二元函数的概念、二重极限与连续性",
      subtitle: "教材 P60–P61",
      html: `
        <div class="formula-grid">
          <div class="formula-item">
            <h4>二元函数与定义域</h4>
            <p>$z = f(x,y)$，空间图形通常是一张曲面，定义域 $D$ 是该曲面在 $xOy$ 平面上的投影。</p>
            <p><strong>求定义域原则：</strong>同“一元函数五条铁律”，把所有限制写成 $(x,y)$ 的不等式组并画/描述对应平面区域。</p>
          </div>
          <div class="formula-item">
            <h4>二重极限存在 vs 不存在</h4>
            <p>存在是指 $P(x,y)$ 以<strong>任意方式</strong>趋于 $P_0(x_0,y_0)$ 时函数都趋于同一常数 $A$。</p>
            <p><strong>证不存在绝招：</strong>沿 <span class="cloze">$y=kx$ 或 $y=kx^2$</span> 趋近，若结果依赖 $k$ 或不同路径结果不同，则极限<strong>不存在</strong>！</p>
          </div>
        </div>
        <div class="note-callout">
          <strong>连续性与闭区域性质：</strong>若 $\\lim\\limits_{\\substack{x\\to x_0\\\\y\\to y_0}} f(x,y) = f(x_0,y_0)$，则 $f$ 在 $P_0$ 处连续。有界闭区域上的二元连续函数必取得<strong>最大值与最小值</strong>，并满足<strong>介值定理</strong>。
        </div>
      `
    },
    {
      sec: 2,
      title: "二、偏导数、高阶偏导数与全微分",
      subtitle: "教材 P62–P64",
      html: `
        <div class="formula-grid">
          <div class="formula-item">
            <h4>偏导数定义（求谁就把另一个当常数！）</h4>
            <p>$\\dfrac{\\partial z}{\\partial x} = \\lim\\limits_{\\Delta x\\to 0}\\dfrac{f(x+\\Delta x,y)-f(x,y)}{\\Delta x}$</p>
            <p>$\\dfrac{\\partial z}{\\partial y} = \\lim\\limits_{\\Delta y\\to 0}\\dfrac{f(x,y+\\Delta y)-f(x,y)}{\\Delta y}$</p>
            <p><strong>技巧：</strong>求具体点 $f'_x(x_0,y_0)$ 时，可<span class="cloze">先代入 $y=y_0$</span> 变成一元函数再对 $x$ 求导！</p>
          </div>
          <div class="formula-item">
            <h4>全微分与形式不变性</h4>
            <p>若 $\\Delta z = A\\Delta x + B\\Delta y + o(\\rho)$（其中 $\\rho=\\sqrt{(\\Delta x)^2+(\\Delta y)^2}$），则 $f$ 在 $P_0$ 可微，且：</p>
            <p><span class="cloze">$\\mathrm{d}z = f'_x(x_0,y_0)\\,\\mathrm{d}x + f'_y(x_0,y_0)\\,\\mathrm{d}y$</span></p>
            <p><strong>形式不变性：</strong>无论 $u,v$ 是自变量还是中间变量，均有 $\\mathrm{d}z = \\dfrac{\\partial z}{\\partial u}\\mathrm{d}u + \\dfrac{\\partial z}{\\partial v}\\mathrm{d}v$。</p>
          </div>
        </div>
        <table class="formula-table">
          <thead><tr><th>二元函数五大概念关系（必考选择！）</th><th>是否成立</th></tr></thead>
          <tbody>
            <tr><td>一阶偏导数连续 $\\Rightarrow$ 可微</td><td><span class="cloze">成立（充分条件）</span></td></tr>
            <tr><td>可微 $\\Rightarrow$ 连续 且 偏导数存在</td><td><span class="cloze">成立（必要条件）</span></td></tr>
            <tr><td>偏导数存在 $\\Rightarrow$ 连续 / 可微</td><td><span class="cloze">均不成立！</span>（反例：$f=\\frac{xy}{x^2+y^2}$）</td></tr>
            <tr><td>连续 $\\Rightarrow$ 偏导数存在 / 可微</td><td><span class="cloze">均不成立！</span>（反例：$f=\\sqrt{x^2+y^2}$）</td></tr>
            <tr><td>二阶混合偏导数连续 $\\Rightarrow \\dfrac{\\partial^2 z}{\\partial x\\partial y} = \\dfrac{\\partial^2 z}{\\partial y\\partial x}$</td><td><span class="cloze">成立（与求导顺序无关）</span></td></tr>
          </tbody>
        </table>
      `
    },
    {
      sec: 2,
      title: "三、复合函数链式法则、全导数与隐函数求导",
      subtitle: "教材 P65–P66",
      html: `
        <div class="formula-grid">
          <div class="formula-item">
            <h4>复合函数求导 &amp; 全导数</h4>
            <p>若 $z=f(u,v),\\, u=\\varphi(x,y),\\, v=\\psi(x,y)$：</p>
            <p><span class="cloze">$\\dfrac{\\partial z}{\\partial x} = f'_1\\dfrac{\\partial u}{\\partial x} + f'_2\\dfrac{\\partial v}{\\partial x},\\quad \\dfrac{\\partial z}{\\partial y} = f'_1\\dfrac{\\partial u}{\\partial y} + f'_2\\dfrac{\\partial v}{\\partial y}$</span></p>
            <p>若 $u=\\varphi(x),\\,v=\\psi(x)$ 仅是一元函数，则全导数 $\\dfrac{\\mathrm{d}z}{\\mathrm{d}x} = f'_1 u'(x) + f'_2 v'(x)$。</p>
          </div>
          <div class="formula-item">
            <h4>隐函数求导公式（注意前面的负号！）</h4>
            <p>一元 $F(x,y)=0$：<span class="cloze">$\\dfrac{\\mathrm{d}y}{\\mathrm{d}x} = -\\dfrac{F'_x}{F'_y}$</span></p>
            <p>二元 $F(x,y,z)=0$：<span class="cloze">$\\dfrac{\\partial z}{\\partial x} = -\\dfrac{F'_x}{F'_z},\\quad \\dfrac{\\partial z}{\\partial y} = -\\dfrac{F'_y}{F'_z}$</span></p>
            <p><strong>求 $\\mathrm{d}z|_{(x_0,y_0)}$ 最快法：</strong>两边直接取全微分 $\\mathrm{d}$，再把点坐标 $(x_0,y_0,z_0)$ 代入解出 $\\mathrm{d}z$！</p>
          </div>
        </div>
        <div class="note-callout">
          <strong>高阶复合求导避坑：</strong>抽象函数 $f(u,v)$ 的偏导数 $f'_1, f'_2$ <strong>本身仍是 $(u,v)$ 的二元复合函数</strong>，二次求导时必须继续使用链式法则！
        </div>
      `
    },
    {
      sec: 2,
      title: "四、多元函数的极值、条件极值与最值",
      subtitle: "教材 P72–P73",
      html: `
        <div class="formula-grid">
          <div class="formula-item">
            <h4>无条件极值判别法（$AC-B^2$ 法）</h4>
            <p><strong>必要条件：</strong>驻点满足 $f'_x(x_0,y_0)=0,\\;f'_y(x_0,y_0)=0$。</p>
            <p>记 $A=f''_{xx},\\; B=f''_{xy},\\; C=f''_{yy}$：</p>
            <p>① <span class="cloze">$AC - B^2 \\gt 0$</span>：有极值（$A\\gt 0$ 为<strong>极小值</strong>，$A\\lt 0$ 为<strong>极大值</strong>）；</p>
            <p>② <span class="cloze">$AC - B^2 \\lt 0$</span>：<strong>无极值</strong>（鞍点）；</p>
            <p>③ $AC - B^2 = 0$：失效，须回到定义判断。</p>
          </div>
          <div class="formula-item">
            <h4>条件极值（拉格朗日乘数法）</h4>
            <p>求 $f(x,y)$ 在 $\\varphi(x,y)=0$ 下的极值，作辅助函数：</p>
            <p><span class="cloze">$L(x,y,\\lambda) = f(x,y) + \\lambda\\varphi(x,y)$</span></p>
            <p>解方程组 $L'_x=0,\\; L'_y=0,\\; \\varphi(x,y)=0$，找出所有可能极值点并比较函数值。</p>
            <p><strong>闭区域最值：</strong>内部驻点值 + 边界条件极值/端点值，最大者为最大值，最小者为最小值。</p>
          </div>
        </div>
      `
    }
  ],
  knowledgeCards: [
    {
      id: "ch2b_domain",
      title: "二元函数定义域与平面区域",
      keywords: ["定义域", "椭圆域", "有界闭区域"],
      summary: "把一元函数的限制条件推广到 (x, y) 平面区域",
      html: `
        <p><strong>① 一句话理解：</strong>二元函数 $z=f(x,y)$ 的定义域就是所有能让式子合法、算出实数的<strong>平面点 $(x,y)$ 的集合</strong>。</p>
        <p><strong>② 常见限制：</strong>分母 $\\neq 0$、偶次根号内 $\\ge 0$、对数真数 $\\gt 0$、$\\arcsin/\\arccos$ 内 $\\in[-1,1]$。</p>
        <div class="kc-example">例：$z=\\sqrt{1-x^2-y^2}$ 要求 $x^2+y^2\\le 1$，就是原点为圆心、半径为 $1$ 的闭圆盘（含边界）。</div>
      `
    },
    {
      id: "ch2b_limit",
      title: "二重极限怎么判断“存在”还是“不存在”？",
      keywords: ["二重极限", "xy}{x^2+y^2", "x^4+y^2", "y=kx"],
      summary: "沿两条不同路径极限不同就能立刻判定不存在；求存在常用等价/有理化/放缩",
      html: `
        <p><strong>① 为什么比一元极限难？</strong>一元只有左边、右边两条路；二元在平面上靠近原点有<strong>无数条路</strong>（直线、抛物线、螺旋线……），必须所有路都通向同一个数才叫存在！</p>
        <p><strong>② 证“不存在”：</strong>依次试 <strong>$y=kx$</strong>（若结果含 $k$ 就完事）；如果沿所有直线都相同，再试 <strong>$y=kx^2$</strong> 等曲线（专门克制 $x^4+y^2$ 这种次数不匹配的题！）。</p>
        <p><strong>③ 求“存在”：</strong>直接代入、分子有理化、等价无穷小（如 $\\sin(xy)\\sim xy$），或者用不等式夹逼 $|f(x,y)-A|\\le g(\\rho)\\to 0$。</p>
      `
    },
    {
      id: "ch2b_partial",
      title: "偏导数白话理解与“先代后求”秒杀法",
      keywords: ["偏导数", "\\partial", "f'_x", "f'_y", "分段"],
      summary: "对 x 求偏导就把 y 当成常数（如 5）；求具体点值可先把 y=y₀ 代进去！",
      html: `
        <p><strong>① 怎么算？</strong>算 $\\dfrac{\\partial f}{\\partial x}$ 时，把 $y$ 当成一个普通的数字常数（比如心里把它想成 $3$），然后用一元求导公式对 $x$ 求导就行！算 $\\dfrac{\\partial f}{\\partial y}$ 时反过来把 $x$ 当常数。</p>
        <p><strong>② 考场省时神技（先代后求）：</strong>求具体点 $f'_x(x_0, y_0)$ 时，直接把 $y=y_0$ <strong>先代进原函数</strong>，得到关于 $x$ 的一元函数 $f(x, y_0)$，再对 $x$ 求导代 $x=x_0$！</p>
        <div class="kc-example">分段函数在分界点 $(0,0)$ 处<strong>不能直接用求导公式</strong>，必须回到定义：$f'_x(0,0)=\\lim\\limits_{x\\to 0}\\dfrac{f(x,0)-f(0,0)}{x}$！</div>
      `
    },
    {
      id: "ch2b_totaldiff",
      title: "全微分 dz 与“可微 / 连续 / 偏导存在”关系图",
      keywords: ["可微", "全微分", "\\mathrm{d}z", "o(\\rho)"],
      summary: "dz = f'_x dx + f'_y dy；记住黄金三角形：偏导连续 ⇒ 可微 ⇒ 连续 & 偏导存在",
      html: `
        <p><strong>① 全微分公式：</strong>算出两个偏导数后拼起来就是 $\\mathrm{d}z = f'_x\\,\\mathrm{d}x + f'_y\\,\\mathrm{d}y$。</p>
        <p><strong>② 怎么验证某点是否可微？</strong>（定义法三步）：<br>① 用定义算出 $A=f'_x(0,0),\\;B=f'_y(0,0)$；<br>② 检查极限 $\\lim\\limits_{\\substack{x\\to 0\\\\y\\to 0}} \\dfrac{f(x,y)-f(0,0)-Ax-By}{\\sqrt{x^2+y^2}}$ 是否等于 <strong>$0$</strong>！<br>等于 $0$ 就可微，不等于 $0$ 或不存在就不可微！</p>
        <p><strong>③ 选择题必背口诀：</strong>偏导连续 $\\Rightarrow$ <strong>可微</strong> $\\Rightarrow$ （连续 且 偏导存在）。反方向箭头的命题全都是假的！</p>
      `
    },
    {
      id: "ch2b_chain",
      title: "抽象复合函数链式法则（f'_1, f'_2 写法）",
      keywords: ["复合函数", "f'_1", "f'_2", "f''_{11}", "全导数"],
      summary: "把 f(u,v) 的两个坑位叫“第1位”和“第2位”，求一次导就每个坑位走一条线相加",
      html: `
        <p><strong>① 为什么要用 $f'_1, f'_2$？</strong>因为题目写 $z=f(xy, x/y)$ 时，$f'_x$ 容易混淆“对第一个变量求偏导”还是“对总自变量 $x$ 求偏导”。写成 $f'_1$（对第 1 个空求偏导）和 $f'_2$（对第 2 个空求偏导）最清晰、绝不写错！</p>
        <p><strong>② 链式法则口诀：</strong>“<strong>一路求到底，多路全相加</strong>”：$$\\dfrac{\\partial z}{\\partial x} = f'_1\\cdot\\dfrac{\\partial u}{\\partial x} + f'_2\\cdot\\dfrac{\\partial v}{\\partial x}$$</p>
        <p><strong>③ 求二阶偏导数的坑：</strong>$f'_1(u,v)$ 本身也是复合函数，对 $y$ 再求导时也要用链式法则：$f''_{11}\\cdot u_y + f''_{12}\\cdot v_y$！</p>
      `
    },
    {
      id: "ch2b_implicit",
      title: "隐函数求偏导与全微分（−F'_x / F'_z 与直接微分法）",
      keywords: ["隐函数", "F'_x", "F'_z", "确定"],
      summary: "所有项移到左边组成 F(x,y,z)=0，公式带负号；求具体点全微分直接两边 d 最快！",
      html: `
        <p><strong>① 套公式法：</strong>先把方程移项写成 $F(x,y,z)=0$，把 $x,y,z$ <strong>暂看成三个独立变量</strong>分别求偏导 $F'_x, F'_y, F'_z$，然后：</p>
        <div class="kc-example">$\\dfrac{\\partial z}{\\partial x} = -\\dfrac{F'_x}{F'_z},\\qquad \\dfrac{\\partial z}{\\partial y} = -\\dfrac{F'_y}{F'_z}$　（<strong>千万别丢最前面的负号！</strong>）</div>
        <p><strong>② 求具体点 $\\mathrm{d}z|_{(x_0,y_0)}$ 最快绝招：</strong><br>先代 $(x_0,y_0)$ 进原方程算出 $z_0$，再对原方程两边直接取微分 $\\mathrm{d}$（记住 $z$ 也是变量所以有 $\\mathrm{d}z$），然后直接代入 $(x_0,y_0,z_0)$ 合并同类项解出 $\\mathrm{d}z$！</p>
      `
    },
    {
      id: "ch2b_extrema",
      title: "多元极值 AC−B² 判别法 & 拉格朗日乘数法",
      keywords: ["极值", "极大", "极小", "驻点", "拉格朗日", "条件极值"],
      summary: "先找驻点 f'_x=f'_y=0，再算 AC−B²；有等式约束就加 λ·约束条件",
      html: `
        <p><strong>① 无条件极值三步：</strong><br>第一步：解 $f'_x=0,\\;f'_y=0$ 找驻点；<br>第二步：算 $A=f''_{xx},\\;B=f''_{xy},\\;C=f''_{yy}$ 并代入驻点；<br>第三步：看 <strong>$AC-B^2$</strong>：<strong>正的有极值</strong>（$A\\gt 0$ 极小，$A\\lt 0$ 极大），<strong>负的无极值</strong>，等于 $0$ 再另外分析！</p>
        <p><strong>② 条件极值（拉格朗日乘数法）：</strong>遇到“在……条件下求最大/最小值”，构造 $L = \\text{目标函数} + \\lambda\\cdot(\\text{约束}=0)$，对每个变量和 $\\lambda$ 求偏导并令它们全等于 $0$ 联立求解！</p>
        <div class="kc-example">几何技巧：求“距离最值”时，往往改成求<strong>距离的平方</strong>（去掉根号），极值点完全一样且计算简单十倍！</div>
      `
    }
  ],
  tutorSteps: {
    174: [
      { t: "先试最简单的直线路径 y = kx", c: "把 $y=kx$ 代入 $\\dfrac{2x^2 y}{x^4+y^2}$：$$\\lim_{x\\to 0}\\frac{2kx^3}{x^4+k^2x^2} = \\lim_{x\\to 0}\\frac{2kx}{x^2+k^2} = 0$$不管 $k$ 取多少（包括 $x=0$ 这条路），算出来都是 $0$。<strong>注意：千万不能因此就选 B！</strong>因为二重极限要求“所有路径”都等于 $0$！" },
      { t: "观察分母次数，构造“同次”曲线路径 y = kx²", c: "看分母 $x^4+y^2$，如果让 $y=kx^2$，那么 $y^2 = k^2 x^4$ 就和 $x^4$ <strong>同次数</strong>了！分子 $2x^2 y = 2kx^4$ 竟然也是 $x^4$！" },
      { t: "代入计算并下结论", c: "$$\\lim_{x\\to 0}\\frac{2x^2(kx^2)}{x^4+(kx^2)^2} = \\lim_{x\\to 0}\\frac{2kx^4}{(1+k^2)x^4} = \\frac{2k}{1+k^2}$$结果跟着 $k$ 变（如 $k=1$ 得 $1$，$k=0$ 得 $0$），不同路径极限不相等，所以极限<strong>不存在</strong>，选 <strong>A</strong>！" }
    ],
    182: [
      { t: "先分两块：原点 (0,0) 与非原点 (x,y) ≠ (0,0)", c: "分段函数求偏导的铁律：<strong>分界点（原点）用定义，非分界点用公式！</strong>" },
      { t: "当 (x,y) ≠ (0,0) 时直接用求导公式", c: "对 $x$ 求偏导（把 $y$ 当常数）：$$f'_x = y\\cdot\\frac{\\sqrt{x^2+y^2} - x\\cdot\\frac{x}{\\sqrt{x^2+y^2}}}{x^2+y^2} = \\frac{y^3}{(x^2+y^2)^{3/2}}$$由对称性立刻写出 $f'_y = \\dfrac{x^3}{(x^2+y^2)^{3/2}}$。" },
      { t: "在原点 (0,0) 处必须用定义", c: "因为 $f(x,0) = \\frac{0}{|x|} = 0$，$f(0,0)=0$，所以 $$f'_x(0,0) = \\lim_{x\\to 0}\\frac{f(x,0)-f(0,0)}{x} = \\lim_{x\\to 0}\\frac{0}{x} = 0$$同理 $f'_y(0,0) = 0$。最后合并写成分段函数！" }
    ],
    187: [
      { t: "第一步：先算偏导数和连续性（可微的必要条件）", c: "由题 [182] 已知 $f'_x(0,0)=f'_y(0,0)=0$（偏导数存在）。又 $|f(x,y)| = \\frac{|xy|}{\\sqrt{x^2+y^2}} \\le \\frac{x^2+y^2}{2\\sqrt{x^2+y^2}} = \\frac{1}{2}\\sqrt{x^2+y^2}\\to 0 = f(0,0)$，所以 $f$ 在 $(0,0)$ 也连续。<strong>单靠这两条还不能判定可微！</strong>" },
      { t: "第二步：套用可微的定义式", c: "要看 $\\lim\\limits_{\\substack{x\\to 0\\\\y\\to 0}}\\dfrac{\\Delta z - A\\Delta x - B\\Delta y}{\\rho}$ 是否等于 $0$。这里 $A=0,\\,B=0,\\,\\Delta z=f(x,y)-0$，所以比值就是：$$\\frac{\\frac{xy}{\\sqrt{x^2+y^2}}}{\\sqrt{x^2+y^2}} = \\frac{xy}{x^2+y^2}$$" },
      { t: "第三步：判断这个极限是不是 0", c: "沿直线 $y=kx$ 趋近 $(0,0)$：$\\dfrac{kx^2}{(1+k^2)x^2} = \\dfrac{k}{1+k^2}$，结果随 $k$ 改变，极限<strong>不存在</strong>（更不是 $0$）！因此函数在 $(0,0)$ 处<strong>不可微</strong>。" }
    ],
    203: [
      { t: "先对 y 求偏导，别忘了把 x 当常数", c: "对 $f(x,y) = x^2\\arctan\\frac{y}{x} - y^2\\arctan\\frac{x}{y}$ 关于 $y$ 求导：<br>• 第一项：$x^2\\cdot\\dfrac{1}{1+(y/x)^2}\\cdot\\dfrac{1}{x} = \\dfrac{x^3}{x^2+y^2}$；<br>• 第二项（乘积法则）：$-\\left[2y\\arctan\\frac{x}{y} + y^2\\cdot\\dfrac{1}{1+(x/y)^2}\\cdot\\left(-\\dfrac{x}{y^2}\\right)\\right] = -2y\\arctan\\frac{x}{y} + \\dfrac{xy^2}{x^2+y^2}$。" },
      { t: "合并奇迹：分式直接约掉！", c: "$$\\frac{x^3 + xy^2}{x^2+y^2} = \\frac{x(x^2+y^2)}{x^2+y^2} = x$$于是 $f'_y = x - 2y\\arctan\\dfrac{x}{y}$！瞬间变超级简单！" },
      { t: "再对 x 求偏导得出答案", c: "$$\\frac{\\partial^2 f}{\\partial x\\partial y} = \\frac{\\partial}{\\partial x}\\left(x - 2y\\arctan\\frac{x}{y}\\right) = 1 - 2y\\cdot\\frac{1}{1+(x/y)^2}\\cdot\\frac{1}{y} = 1 - \\frac{2y^2}{x^2+y^2} = \\frac{x^2-y^2}{x^2+y^2}$$（注意混合偏导连续，先对 $x$ 再对 $y$ 结果也一样。）" }
    ],
    217: [
      { t: "第一问：用链式法则把 g 的二阶偏导全换成 f 的偏导", c: "记 $u=2x+y,\\;v=3x-y$：<br>• $g_x = 2f'_1 + 3f'_2$，$g_y = f'_1 - f'_2$；<br>• $g_{xx} = 4f''_{11} + 12f''_{12} + 9f''_{22}$；<br>• $g_{xy} = 2f''_{11} + f''_{12} - 3f''_{22}$；<br>• $g_{yy} = f''_{11} - 2f''_{12} + f''_{22}$。" },
      { t: "代入原方程奇迹抵消", c: "$g_{xx} + g_{xy} - 6g_{yy} = (4+2-6)f''_{11} + (12+1+12)f''_{12} + (9-3-6)f''_{22} = 25f''_{12} = 1$。<br>立刻得到 <strong>$\\dfrac{\\partial^2 f}{\\partial u\\partial v} = \\dfrac{1}{25}$</strong>！" },
      { t: "第二问：两次积分 + 两次代入定常数函数", c: "① 对 $v$ 积分：$\\dfrac{\\partial f}{\\partial u} = \\dfrac{v}{25} + \\varphi(u)$。代 $v=0$ 得 $\\varphi(u)=ue^{-u}$；<br>② 对 $u$ 积分（分部积分 $\\int ue^{-u}\\,\\mathrm{d}u = -(u+1)e^{-u}$）：$f(u,v) = \\dfrac{uv}{25} - (u+1)e^{-u} + \\psi(v)$；<br>③ 代 $u=0$：$-1 + \\psi(v) = \\dfrac{v^2}{50} - 1 \\Rightarrow \\psi(v) = \\dfrac{v^2}{50}$。<br>最终 $f(u,v) = \\dfrac{uv}{25} - (u+1)e^{-u} + \\dfrac{v^2}{50}$！" }
    ],
    224: [
      { t: "第一步：先算出点 (1,1) 对应的 z 值", c: "把 $x=1, y=1$ 代进 $e^z + xz = 2x - y$ 得 $e^z + z = 1$，显然 $z = 0$（又 $g(z)=e^z+z$ 严格递增，所以 $z=0$ 唯一！）。" },
      { t: "第二步：方程两边对 x 求一次偏导，算出 z_x(1,1)", c: "把 $y$ 当常数、$z$ 当 $x$ 的函数：$e^z z_x + z + x z_x = 2$。<br>代 $x=1, z=0$：$1\\cdot z_x + 0 + 1\\cdot z_x = 2 \\Rightarrow z_x(1,1) = 1$。" },
      { t: "第三步：再对 x 求一次偏导，直接代数值（别硬解公式！）", c: "对 $e^z z_x + z + x z_x = 2$ 再对 $x$ 求导：$$e^z (z_x)^2 + e^z z_{xx} + z_x + z_x + x z_{xx} = 0$$把 $x=1,\\,z=0,\\,z_x=1$ 全部代进去：$1 + z_{xx} + 2 + z_{xx} = 0 \\Rightarrow 2z_{xx} = -3 \\Rightarrow z_{xx}(1,1) = -\\dfrac{3}{2}$！" }
    ],
    239: [
      { t: "第一步：求驻点", c: "$z_x = 3ay - 3x^2 = 0 \\Rightarrow y = \\dfrac{x^2}{a}$；<br>$z_y = 3ax - 3y^2 = 0 \\Rightarrow x = \\dfrac{y^2}{a}$。<br>消去 $y$ 得 $x = \\dfrac{x^4}{a^3} \\Rightarrow x(x^3 - a^3) = 0$，实数解为 $(0,0)$ 和 $(a,a)$。" },
      { t: "第二步：算二阶偏导数 A, B, C", c: "$A = z_{xx} = -6x$，$B = z_{xy} = 3a$，$C = z_{yy} = -6y$。" },
      { t: "第三步：逐点套 AC−B² 判别法", c: "• 在 $(0,0)$：$A=0, B=3a, C=0 \\Rightarrow AC-B^2 = -9a^2 \\lt 0$，<strong>不是极值点</strong>；<br>• 在 $(a,a)$：$A=-6a, B=3a, C=-6a \\Rightarrow AC-B^2 = 36a^2 - 9a^2 = 27a^2 \\gt 0$，且 $A=-6a \\lt 0$（因 $a\\gt 0$），故取得<strong>极大值 $z(a,a) = a^3$</strong>！" }
    ],
    248: [
      { t: "第一步：找椭圆域内部的所有驻点", c: "令 $f_x = 2x = 0,\\;f_y = -2y = 0$，得唯一驻点 $(0,0)$（在椭圆内部），此时函数值 <strong>$f(0,0) = 2$</strong>。" },
      { t: "第二步：求椭圆边界 x² + y²/4 = 1 上的最值（拉格朗日法）", c: "作 $L = x^2 - y^2 + 2 + \\lambda\\left(x^2 + \\dfrac{y^2}{4} - 1\\right)$，列方程组：<br>$L_x = 2x(1+\\lambda) = 0$，$L_y = 2y\\left(\\dfrac{\\lambda}{4}-1\\right) = 0$，$x^2+\\dfrac{y^2}{4}=1$。<br>• 若 $x=0$：得 $y=\\pm 2$，函数值 $f(0,\\pm 2) = -2$；<br>• 若 $\\lambda=-1$：代入 $L_y=0$ 得 $y=0$，故 $x=\\pm 1$，函数值 $f(\\pm 1, 0) = 3$。" },
      { t: "第三步：比较所有候选值", c: "内部 $(0,0)$ 得 $2$；边界 $(0,\\pm 2)$ 得 $-2$；边界 $(\\pm 1,0)$ 得 $3$。<br>所以最大值是 <strong>$3$</strong>（在 $(\\pm 1,0)$ 处），最小值是 <strong>$-2$</strong>（在 $(0,\\pm 2)$ 处）！" }
    ]
  },
  questions: [
    // ===== 题型 36 (typeId: 201)：求多元函数的极限 [174]–[177] =====
    {
      id: 174, sec: 2, typeId: 201, page: 61, kind: "mcq", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "极限 $\\lim\\limits_{\\substack{x\\to 0\\\\y\\to 0}}\\dfrac{2x^2 y}{x^4+y^2}$（　）。",
      options: [
        { key: "A", text: "不存在" },
        { key: "B", text: "等于 $0$" },
        { key: "C", text: "等于 $1$" },
        { key: "D", text: "存在且等于 $0$ 或 $1$" }
      ],
      answer: "A",
      hint: "直线 $y=kx$ 会误导你得到 $0$！请试试抛物线路径 $y=kx^2$。",
      solution: "沿直线 $y=kx$ 趋于 $(0,0)$ 时极限为 $0$；但沿抛物线 $y=kx^2$ 趋于 $(0,0)$ 时：$$\\lim_{x\\to 0}\\frac{2x^2\\cdot kx^2}{x^4+(kx^2)^2} = \\lim_{x\\to 0}\\frac{2k}{1+k^2} = \\frac{2k}{1+k^2},$$其值随 $k$ 的不同而改变（例如 $k=0$ 时为 $0$，$k=1$ 时为 $1$），故二重极限**不存在**，选 **A**。",
      keyPoint: "分母是 $x^4+y^2$ 时，必须想到沿曲线 $y=kx^2$ 让两项同阶！"
    },
    {
      id: 175, sec: 2, typeId: 201, page: 61, kind: "solve", diff: 1, tags: ["经典母题"],
      prompt: "极限 $\\lim\\limits_{\\substack{x\\to 0\\\\y\\to 0}}\\dfrac{xy}{x^2+y^2}$ 是否存在？",
      answer: "不存在",
      hint: "让点 $(x,y)$ 沿着直线 $y=kx$ 趋于 $(0,0)$。",
      solution: "取直线路径 $y=kx$（$k$ 为任意常数），当 $x\\to 0$ 时 $(x,y)\\to(0,0)$，且$$\\lim_{x\\to 0}\\frac{x\\cdot kx}{x^2+k^2x^2} = \\frac{k}{1+k^2}.$$当 $k$ 取不同值时极限值不同（如 $k=0$ 得 $0$，$k=1$ 得 $\\frac{1}{2}$），因此该二重极限**不存在**。",
      keyPoint: "这是多元微积分最经典的“不存在”母题，后续证明连续/可微反例也会反复用到。"
    },
    {
      id: 176, sec: 2, typeId: 201, page: 62, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "求极限 $\\lim\\limits_{\\substack{x\\to 0\\\\y\\to 0}}\\dfrac{\\sin xy}{x}$。",
      answer: "$0$",
      hint: "把分母凑成 $xy$，利用第一重要极限 $\\frac{\\sin u}{u}\\to 1$。",
      solution: "$$\\lim_{\\substack{x\\to 0\\\\y\\to 0}}\\frac{\\sin xy}{x} = \\lim_{\\substack{x\\to 0\\\\y\\to 0}} y\\cdot\\frac{\\sin xy}{xy} = 0\\cdot 1 = 0.$$（注：当 $x\\to 0, y\\to 0$ 时，定义域上 $x\\neq 0$；若 $y=0$ 则恒为 $0$，故对任意逼近方式 $|\\frac{\\sin xy}{x}|\\le |y|\\to 0$，极限确定为 $0$。）",
      keyPoint: "用不等式 $|\\sin u|\\le |u|$ 可同时处理 $y=0$ 的特殊情形，论证最严谨。"
    },
    {
      id: 177, sec: 2, typeId: 201, page: 62, kind: "solve", diff: 1, tags: [],
      prompt: "求极限 $\\lim\\limits_{\\substack{x\\to 0\\\\y\\to 0}}\\dfrac{xy}{\\sqrt{xy+4}-2}$。",
      answer: "$4$",
      hint: "分母有理化，上下同乘 $\\sqrt{xy+4}+2$。",
      solution: "$$\\lim_{\\substack{x\\to 0\\\\y\\to 0}}\\frac{xy(\\sqrt{xy+4}+2)}{(\\sqrt{xy+4}-2)(\\sqrt{xy+4}+2)} = \\lim_{\\substack{x\\to 0\\\\y\\to 0}}\\frac{xy(\\sqrt{xy+4}+2)}{xy} = \\lim_{\\substack{x\\to 0\\\\y\\to 0}}(\\sqrt{xy+4}+2) = 4.$$",
      keyPoint: "把 $xy$ 看作整体 $u\\to 0$，就完全退化成一元函数的分母有理化极限。"
    },

    // ===== 题型 37 (typeId: 202)：利用偏导数定义讨论具体点的偏导数 [178]–[181] =====
    {
      id: 178, sec: 2, typeId: 202, page: 63, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "设 $z=f(x,y)$ 在点 $(x_0,y_0)$ 处存在对 $x,y$ 的偏导数，则 $f'_x(x_0,y_0)=$（　）。",
      options: [
        { key: "A", text: "$\\lim\\limits_{\\Delta x\\to 0}\\dfrac{f(x_0-2\\Delta x,y_0)-f(x_0,y_0)}{\\Delta x}$" },
        { key: "B", text: "$\\lim\\limits_{\\Delta x\\to 0}\\dfrac{f(x_0,y_0)-f(x_0-\\Delta x,y_0)}{\\Delta x}$" },
        { key: "C", text: "$\\lim\\limits_{\\Delta x\\to 0}\\dfrac{f(x_0+\\Delta x,y_0+\\Delta y)-f(x_0,y_0)}{\\Delta x}$" },
        { key: "D", text: "$\\lim\\limits_{x\\to x_0}\\dfrac{f(x,y)-f(x_0,y_0)}{x-x_0}$" }
      ],
      answer: "B",
      hint: "求对 $x$ 的偏导数时 $y$ 必须固定在 $y_0$，且分子 $x$ 的增量与分母一致。",
      solution: "逐项检查：<br>• A：$-2\\Delta x$ 与分母 $\\Delta x$ 不配对，等于 $-2f'_x(x_0,y_0)$；<br>• B：$\\dfrac{f(x_0,y_0)-f(x_0-\\Delta x,y_0)}{\\Delta x} = \\dfrac{f(x_0-\\Delta x,y_0)-f(x_0,y_0)}{-\\Delta x} \\to f'_x(x_0,y_0)$，正确！<br>• C、D 中的 $y$ 未固定为 $y_0$，错误。故选 **B**。",
      keyPoint: "偏导数定义里，非求导变量必须全程死死锁定在 $y_0$！"
    },
    {
      id: 179, sec: 2, typeId: 202, page: 63, kind: "mcq", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "设 $f(x,y)=e^{\\sqrt{x^2+y^4}}$，则函数在原点偏导数存在的情况是（　）。",
      options: [
        { key: "A", text: "$f'_x(0,0)$ 存在，$f'_y(0,0)$ 存在" },
        { key: "B", text: "$f'_x(0,0)$ 存在，$f'_y(0,0)$ 不存在" },
        { key: "C", text: "$f'_x(0,0)$ 不存在，$f'_y(0,0)$ 存在" },
        { key: "D", text: "$f'_x(0,0)$ 不存在，$f'_y(0,0)$ 不存在" }
      ],
      answer: "C",
      hint: "先代后求！分别写出 $f(x,0)$ 和 $f(0,y)$，再判断它们在 $0$ 处是否可导。",
      solution: "• 对 $x$：先令 $y=0$，得 $f(x,0)=e^{\\sqrt{x^2}}=e^{|x|}$。其左导数为 $-1$，右导数为 $+1$，左右不相等，故 $f'_x(0,0)$ **不存在**；<br>• 对 $y$：先令 $x=0$，得 $f(0,y)=e^{\\sqrt{y^4}}=e^{y^2}$，在 $y=0$ 处导数为 $\\left.2ye^{y^2}\\right|_{y=0}=0$，故 $f'_y(0,0)$ **存在**。<br>故选 **C**。",
      keyPoint: "$\\sqrt{x^2}=|x|$ 在 $0$ 处尖点不可导，而 $\\sqrt{y^4}=y^2$ 在 $0$ 处光滑可导！"
    },
    {
      id: 180, sec: 2, typeId: 202, page: 63, kind: "solve", diff: 1, tags: ["技巧题"],
      prompt: "设 $f(x,y)=e^{\\arctan\\frac{y}{x}}\\cdot\\ln(x^2+y^2)$，求 $f'_x(1,0)$。",
      answer: "$2$",
      hint: "用“先代后求”神技：先令 $y=0$，表达式瞬间化简成 $2\\ln|x|$！",
      solution: "因为求的是在点 $(1,0)$ 处对 $x$ 的偏导数，先将 $y=0$ 代入得：$$f(x,0) = e^{\\arctan 0}\\cdot\\ln(x^2) = \\ln(x^2).$$再对 $x$ 求导：$$f'_x(x,0) = \\frac{2x}{x^2} = \\frac{2}{x}.$$代入 $x=1$ 得 $f'_x(1,0) = 2$。",
      keyPoint: "遇到求具体点偏导数且公式复杂时，先代入另一个变量的坐标能省掉 90% 计算量！"
    },
    {
      id: 181, sec: 2, typeId: 202, page: 64, kind: "mcq", diff: 2, tags: ["高频必考"],
      prompt: "已知函数 $f(x,y)=\\ln(y+|x\\sin y|)$，则（　）。",
      options: [
        { key: "A", text: "$\\left.\\dfrac{\\partial f}{\\partial x}\\right|_{(0,1)}$ 不存在，$\\left.\\dfrac{\\partial f}{\\partial y}\\right|_{(0,1)}$ 存在" },
        { key: "B", text: "$\\left.\\dfrac{\\partial f}{\\partial x}\\right|_{(0,1)}$ 存在，$\\left.\\dfrac{\\partial f}{\\partial y}\\right|_{(0,1)}$ 不存在" },
        { key: "C", text: "$\\left.\\dfrac{\\partial f}{\\partial x}\\right|_{(0,1)}$，$\\left.\\dfrac{\\partial f}{\\partial y}\\right|_{(0,1)}$ 均存在" },
        { key: "D", text: "$\\left.\\dfrac{\\partial f}{\\partial x}\\right|_{(0,1)}$，$\\left.\\dfrac{\\partial f}{\\partial y}\\right|_{(0,1)}$ 均不存在" }
      ],
      answer: "A",
      hint: "同样用“先代后求”，分别考察 $f(x,1)$ 在 $x=0$ 与 $f(0,y)$ 在 $y=1$ 的可导性。",
      solution: "• 先代 $y=1$：$f(x,1) = \\ln(1+|x|\\sin 1)$。因 $\\sin 1\\gt 0$，其在 $x=0$ 处的左导数为 $-\\sin 1$，右导数为 $+\\sin 1$，不相等，故 $\\left.\\dfrac{\\partial f}{\\partial x}\\right|_{(0,1)}$ **不存在**；<br>• 先代 $x=0$：$f(0,y) = \\ln y$，在 $y=1$ 处导数为 $\\left.\\dfrac{1}{y}\\right|_{y=1}=1$，故 $\\left.\\dfrac{\\partial f}{\\partial y}\\right|_{(0,1)}$ **存在**。<br>故选 **A**。",
      keyPoint: "记住 $\\sin 1 \\approx 0.84 \\gt 0$，绝对值前面的系数非零时在 $x=0$ 处必然不可导。"
    },

    // ===== 题型 38 (typeId: 203)：利用偏导数定义讨论分段函数的偏导数 [182]–[183] =====
    {
      id: 182, sec: 2, typeId: 203, page: 64, kind: "solve", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "设 $f(x,y)=\\begin{cases} \\dfrac{xy}{\\sqrt{x^2+y^2}}, & (x,y)\\neq(0,0), \\\\ 0, & (x,y)=(0,0), \\end{cases}$ 求偏导数 $f'_x(x,y),\\;f'_y(x,y)$。",
      answer: "$f'_x(x,y)=\\begin{cases} \\dfrac{y^3}{(x^2+y^2)^{3/2}}, & (x,y)\\neq(0,0) \\\\ 0, & (x,y)=(0,0) \\end{cases}$，$f'_y(x,y)=\\begin{cases} \\dfrac{x^3}{(x^2+y^2)^{3/2}}, & (x,y)\\neq(0,0) \\\\ 0, & (x,y)=(0,0) \\end{cases}$",
      hint: "非原点用商的求导法则；原点 $(0,0)$ 必须使用偏导数定义。",
      solution: "① 当 $(x,y)\\neq(0,0)$ 时，直接求偏导：$$f'_x(x,y) = y\\cdot\\frac{\\sqrt{x^2+y^2}-x\\cdot\\frac{x}{\\sqrt{x^2+y^2}}}{x^2+y^2} = \\frac{y^3}{(x^2+y^2)^{3/2}}.$$由 $x,y$ 的对称性，得 $f'_y(x,y) = \\dfrac{x^3}{(x^2+y^2)^{3/2}}$。<br>② 当 $(x,y)=(0,0)$ 时，由定义：$$f'_x(0,0) = \\lim_{\\Delta x\\to 0}\\frac{f(\\Delta x,0)-f(0,0)}{\\Delta x} = \\lim_{\\Delta x\\to 0}\\frac{0-0}{\\Delta x} = 0.$$同理 $f'_y(0,0) = 0$。<br>综上写成分段形式即可。",
      keyPoint: "分段函数求偏导数结果必须仍写成分段形式，不能漏掉原点 $(0,0)$！"
    },
    {
      id: 183, sec: 2, typeId: 203, page: 64, kind: "mcq", diff: 3, tags: ["易错陷阱"],
      prompt: "关于函数 $f(x,y)=\\begin{cases} xy, & xy\\neq 0, \\\\ x, & y=0, \\\\ y, & x=0, \\end{cases}$ 给出以下结论：<br>① $\\left.\\dfrac{\\partial f}{\\partial x}\\right|_{(0,0)}=1$　② $\\left.\\dfrac{\\partial^2 f}{\\partial x\\partial y}\\right|_{(0,0)}=1$　③ $\\lim\\limits_{\\substack{x\\to 0\\\\y\\to 0}}f(x,y)=0$　④ $\\lim\\limits_{y\\to 0}\\lim\\limits_{x\\to 0}f(x,y)=0$<br>正确的个数是（　）。",
      options: [
        { key: "A", text: "$4$" },
        { key: "B", text: "$3$" },
        { key: "C", text: "$2$" },
        { key: "D", text: "$1$" }
      ],
      answer: "B",
      hint: "重点检查②：要算混合偏导数，先看 $f'_x(0,y)$ 或 $f'_y(x,0)$ 在非零处存不存在！",
      solution: "• ① 正确：因 $f(x,0)=x$，故 $f'_x(0,0)=\\lim\\limits_{x\\to 0}\\frac{x-0}{x}=1$；<br>• ② 错误：当 $y\\neq 0$ 时，$\\lim\\limits_{x\\to 0}\\frac{f(x,y)-f(0,y)}{x}=\\lim\\limits_{x\\to 0}\\frac{xy-y}{x}=\\infty$，即 $f'_x(0,y)$ 不存在（对称地 $f'_y(x,0)$ 也不存在），故二阶混合偏导数在 $(0,0)$ 处**不存在**；<br>• ③ 正确：在任意 $(x,y)$ 处均有 $|f(x,y)|\\le |xy|+|x|+|y|\\to 0$；<br>• ④ 正确：对固定 $y\\neq 0$，内层 $\\lim\\limits_{x\\to 0}f(x,y)=\\lim\\limits_{x\\to 0}(xy)=0$（$y=0$ 时也为 $0$），故累次极限为 $0$。<br>正确的有①③④共 $3$ 个，选 **B**。",
      keyPoint: "千万不要在未确认 $f'_x(0,y)$ 存在之前，就盲目套用 $f(x,y)=xy$ 去求混合偏导！"
    },

    // ===== 题型 39 (typeId: 204)：讨论多元函数可微、连续及偏导数存在之间的关系 [184]–[188] =====
    {
      id: 184, sec: 2, typeId: 204, page: 64, kind: "mcq", diff: 1, tags: ["高频必考", "经典母题"],
      prompt: "二元函数 $f(x,y)=\\begin{cases} \\dfrac{xy}{x^2+y^2}, & (x,y)\\neq(0,0), \\\\ 0, & (x,y)=(0,0), \\end{cases}$ 在点 $(0,0)$ 处（　）。",
      options: [
        { key: "A", text: "连续，偏导数存在" },
        { key: "B", text: "连续，偏导数不存在" },
        { key: "C", text: "不连续，偏导数存在" },
        { key: "D", text: "不连续，偏导数不存在" }
      ],
      answer: "C",
      hint: "由题 [175] 知二重极限不存在；在坐标轴上函数值恒为 $0$。",
      solution: "• 连续性：由题 [175] 知沿 $y=kx$ 极限为 $\\frac{k}{1+k^2}$，二重极限不存在，故在 $(0,0)$ 处**不连续**；<br>• 偏导数：因 $f(x,0)\\equiv 0,\\;f(0,y)\\equiv 0$，故由定义得 $f'_x(0,0)=0,\\;f'_y(0,0)=0$，偏导数**存在**。<br>故选 **C**。",
      keyPoint: "这是证明“二元函数偏导数存在未必连续”的头号标准反例！"
    },
    {
      id: 185, sec: 2, typeId: 204, page: 64, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "二元函数 $f(x,y)$ 在点 $(x_0,y_0)$ 处两个偏导数 $f'_x(x_0,y_0),\\;f'_y(x_0,y_0)$ 存在是 $f(x,y)$ 在该点处连续的（　）。",
      options: [
        { key: "A", text: "充分而非必要条件" },
        { key: "B", text: "必要而非充分条件" },
        { key: "C", text: "充分必要条件" },
        { key: "D", text: "既非充分条件又非必要条件" }
      ],
      answer: "D",
      hint: "用两个经典反例分别击破双向箭头：$f=\\frac{xy}{x^2+y^2}$ 与 $f=\\sqrt{x^2+y^2}$。",
      solution: "• 偏导存在 $\\not\\Rightarrow$ 连续：反例为题 [184] 的 $f(x,y)=\\frac{xy}{x^2+y^2}$；<br>• 连续 $\\not\\Rightarrow$ 偏导存在：反例为 $f(x,y)=\\sqrt{x^2+y^2}$ 在 $(0,0)$ 处连续但偏导不存在。<br>故两者互推均不成立，为**既非充分条件又非必要条件**，选 **D**。",
      keyPoint: "一元函数“可导必连续”在二元中对“偏导存在”不再成立，只有“可微”才能推出连续！"
    },
    {
      id: 186, sec: 2, typeId: 204, page: 64, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "函数 $f(x,y)$ 在点 $(x_0,y_0)$ 处偏导数存在是 $f(x,y)$ 在该点处（　）。",
      options: [
        { key: "A", text: "连续的充分条件" },
        { key: "B", text: "连续的必要条件" },
        { key: "C", text: "可微的必要条件" },
        { key: "D", text: "可微的充分条件" }
      ],
      answer: "C",
      hint: "记住黄金关系链：偏导连续 $\\Rightarrow$ 可微 $\\Rightarrow$ 连续 且 偏导存在。",
      solution: "由多元函数微积分基本定理：若函数在某点可微，则该点处的两个一阶偏导数必存在。因此偏导数存在是可微的**必要条件**（但不是充分条件），选 **C**。",
      keyPoint: "区分“必要条件（能被推出来）”与“充分条件（能推出别人）”。"
    },
    {
      id: 187, sec: 2, typeId: 204, page: 65, kind: "solve", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "设 $f(x,y)=\\begin{cases} \\dfrac{xy}{\\sqrt{x^2+y^2}}, & x^2+y^2\\neq 0, \\\\ 0, & x^2+y^2=0, \\end{cases}$ 讨论 $f(x,y)$ 在 $(0,0)$ 处是否可微。",
      answer: "不可微",
      hint: "先用定义算出 $f'_x(0,0)=f'_y(0,0)=0$，再检验 $\\lim\\dfrac{\\Delta z - 0}{\\sqrt{x^2+y^2}}$ 是否为 $0$。",
      solution: "由题 [182] 知 $f'_x(0,0)=0,\\;f'_y(0,0)=0$。根据可微定义考察：$$\\lim_{\\substack{x\\to 0\\\\y\\to 0}}\\frac{f(x,y)-f(0,0)-f'_x(0,0)x-f'_y(0,0)y}{\\sqrt{x^2+y^2}} = \\lim_{\\substack{x\\to 0\\\\y\\to 0}}\\frac{xy}{x^2+y^2}.$$由题 [175] 知该极限不存在（更不等于 $0$），故 $f(x,y)$ 在 $(0,0)$ 处**不可微**。",
      keyPoint: "此函数在 $(0,0)$ 处“既连续、又偏导数存在，但仍不可微”！非常经典。"
    },
    {
      id: 188, sec: 2, typeId: 204, page: 65, kind: "mcq", diff: 3, tags: ["高频必考", "易错陷阱"],
      prompt: "设 $f(x,y)=\\begin{cases} (x^2+y^2)\\sin\\dfrac{1}{xy}, & xy\\neq 0, \\\\ 0, & xy=0, \\end{cases}$ 则函数 $f(x,y)$ 在 $(0,0)$ 处（　）。",
      options: [
        { key: "A", text: "$\\dfrac{\\partial f(x,y)}{\\partial x}$ 连续，$f(x,y)$ 可微" },
        { key: "B", text: "$\\dfrac{\\partial f(x,y)}{\\partial x}$ 连续，$f(x,y)$ 不可微" },
        { key: "C", text: "$\\dfrac{\\partial f(x,y)}{\\partial x}$ 不连续，$f(x,y)$ 可微" },
        { key: "D", text: "$\\dfrac{\\partial f(x,y)}{\\partial x}$ 不连续，$f(x,y)$ 不可微" }
      ],
      answer: "C",
      hint: "先用定义证可微（$|\\sin|\\le 1$ 夹逼得 $0$），再算 $xy\\neq 0$ 时的 $f'_x$ 看原点极限是否存在！",
      solution: "① 因 $f(x,0)=0,\\,f(0,y)=0$，故 $f'_x(0,0)=0,\\,f'_y(0,0)=0$。<br>② 检验可微：$$0\\le\\left|\\frac{f(x,y)-0}{\\sqrt{x^2+y^2}}\\right| = \\sqrt{x^2+y^2}\\left|\\sin\\frac{1}{xy}\\right|\\le \\sqrt{x^2+y^2}\\to 0,$$故 $f(x,y)$ 在 $(0,0)$ 处**可微**！<br>③ 检验 $f'_x$ 连续性：当 $xy\\neq 0$ 时，$$\\frac{\\partial f}{\\partial x} = 2x\\sin\\frac{1}{xy} - \\frac{x^2+y^2}{x^2 y}\\cos\\frac{1}{xy}.$$沿 $y=x\\to 0$ 时后一项为 $-\\frac{2}{x}\\cos\\frac{1}{x^2}$，振荡趋于无穷，极限不存在，故 $f'_x$ 在 $(0,0)$ 处**不连续**。<br>选 **C**。",
      keyPoint: "一阶偏导连续是可微的“充分非必要条件”，本题正是“可微但偏导不连续”的标准反例！"
    },

    // ===== 题型 40 (typeId: 205)：利用一元函数的求导公式及求导法则求偏导数与全微分 [189]–[202] =====
    {
      id: 189, sec: 2, typeId: 205, page: 66, kind: "solve", diff: 1, tags: [],
      prompt: "求函数 $f(x,y)=x+y-\\sqrt{x^2+y^2}$ 在点 $(3,4)$ 处的偏导数。",
      answer: "$f'_x(3,4)=\\dfrac{2}{5}$，$f'_y(3,4)=\\dfrac{1}{5}$",
      hint: "把另一个变量当常数求导，再代入 $x=3, y=4$（注意 $\\sqrt{3^2+4^2}=5$）。",
      solution: "$$f'_x(x,y) = 1 - \\frac{x}{\\sqrt{x^2+y^2}},\\qquad f'_y(x,y) = 1 - \\frac{y}{\\sqrt{x^2+y^2}}.$$代入 $(3,4)$ 得：$$f'_x(3,4) = 1 - \\frac{3}{5} = \\frac{2}{5},\\qquad f'_y(3,4) = 1 - \\frac{4}{5} = \\frac{1}{5}.$$",
      keyPoint: "常用快算：$\\dfrac{\\partial}{\\partial x}\\sqrt{x^2+y^2} = \\dfrac{x}{\\sqrt{x^2+y^2}}$。"
    },
    {
      id: 190, sec: 2, typeId: 205, page: 66, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "求下列函数的偏导数：<br>(1) $z=\\ln\\sin(x-2y)$；　(2) $z=\\dfrac{xe^y}{y^2}$；　(3) $u=\\left(\\dfrac{x}{y}\\right)^z$（$x,y\\gt 0$）。",
      answer: "(1) $z_x=\\cot(x-2y),\\;z_y=-2\\cot(x-2y)$；(2) $z_x=\\frac{e^y}{y^2},\\;z_y=\\frac{x(y-2)e^y}{y^3}$；(3) $u_x=\\frac{z}{y}(\\frac{x}{y})^{z-1},\\;u_y=-\\frac{xz}{y^2}(\\frac{x}{y})^{z-1},\\;u_z=(\\frac{x}{y})^z\\ln\\frac{x}{y}$",
      hint: "(3) 对 $x,y$ 求偏导时是幂函数；对 $z$ 求偏导时是指数函数！",
      solution: "(1) $\\dfrac{\\partial z}{\\partial x} = \\dfrac{\\cos(x-2y)}{\\sin(x-2y)} = \\cot(x-2y)$；$\\dfrac{\\partial z}{\\partial y} = \\cot(x-2y)\\cdot(-2) = -2\\cot(x-2y)$。<br>(2) $\\dfrac{\\partial z}{\\partial x} = \\dfrac{e^y}{y^2}$；$\\dfrac{\\partial z}{\\partial y} = x\\cdot\\dfrac{e^y y^2 - 2ye^y}{y^4} = \\dfrac{x(y-2)e^y}{y^3}$。<br>(3) $\\dfrac{\\partial u}{\\partial x} = z\\left(\\dfrac{x}{y}\\right)^{z-1}\\cdot\\dfrac{1}{y} = \\dfrac{z}{y}\\left(\\dfrac{x}{y}\\right)^{z-1}$；$\\dfrac{\\partial u}{\\partial y} = z\\left(\\dfrac{x}{y}\\right)^{z-1}\\cdot\\left(-\\dfrac{x}{y^2}\\right) = -\\dfrac{xz}{y^2}\\left(\\dfrac{x}{y}\\right)^{z-1}$；$\\dfrac{\\partial u}{\\partial z} = \\left(\\dfrac{x}{y}\\right)^z\\ln\\dfrac{x}{y}$。",
      keyPoint: "多元幂指函数求偏导最省心：锁住哪两个变量，就按幂函数或指数函数直接套公式！"
    },
    {
      id: 191, sec: 2, typeId: 205, page: 66, kind: "mcq", diff: 1, tags: [],
      prompt: "已知函数 $f(x,y)=\\dfrac{e^x}{x-y}$，则（　）。",
      options: [
        { key: "A", text: "$f'_x - f'_y = 0$" },
        { key: "B", text: "$f'_x + f'_y = 0$" },
        { key: "C", text: "$f'_x - f'_y = f$" },
        { key: "D", text: "$f'_x + f'_y = f$" }
      ],
      answer: "D",
      hint: "分别求出 $f'_x$ 和 $f'_y$，注意分母 $x-y$ 对 $x$ 和 $y$ 的导数正好反号！",
      solution: "$$f'_x = \\frac{e^x(x-y)-e^x}{(x-y)^2} = f - \\frac{e^x}{(x-y)^2},\\qquad f'_y = \\frac{e^x}{(x-y)^2}.$$两式相加得 $f'_x + f'_y = f$，故选 **D**。",
      keyPoint: "分母是 $x-y$ 的形式，把 $f'_x$ 拆成两部分后立刻就能消去平方分母。"
    },
    {
      id: 192, sec: 2, typeId: 205, page: 66, kind: "fill", diff: 1, tags: ["高频必考", "易错陷阱"],
      prompt: "设函数 $z=xyf\\!\\left(\\dfrac{y}{x}\\right)$，$f(u)$ 可导，则 $xz'_x + yz'_y =$ ______。（注：原书此处印为 $xz'_x+xz'_y$，系印刷笔误，按齐次函数命题原意为 $xz'_x+yz'_y$。）",
      answer: "$2z$（或 $2xyf\\!\\left(\\frac{y}{x}\\right)$）",
      hint: "分别求 $z'_x, z'_y$ 后乘上 $x, y$ 相加，含 $f'$ 的项会完美抵消！",
      solution: "$$z'_x = yf\\!\\left(\\frac{y}{x}\\right) - \\frac{y^2}{x}f'\\!\\left(\\frac{y}{x}\\right),\\qquad z'_y = xf\\!\\left(\\frac{y}{x}\\right) + yf'\\!\\left(\\frac{y}{x}\\right).$$故 $$xz'_x + yz'_y = \\left[xyf\\!\\left(\\frac{y}{x}\\right) - y^2 f'\\!\\left(\\frac{y}{x}\\right)\\right] + \\left[xyf\\!\\left(\\frac{y}{x}\\right) + y^2 f'\\!\\left(\\frac{y}{x}\\right)\\right] = 2xyf\\!\\left(\\frac{y}{x}\\right) = 2z.$$（若严格按原书误印 $xz'_x+xz'_y$ 计算，则得 $(x^2+xy)f(y/x)+(xy-y^2)f'(y/x)$，无法化简。）",
      keyPoint: "欧拉齐次函数定理：$k$ 次齐次函数 $z=x^k\\varphi(y/x)$ 恒满足 $xz'_x+yz'_y=kz$（本题 $k=2$）！"
    },
    {
      id: 193, sec: 2, typeId: 205, page: 66, kind: "mcq", diff: 2, tags: ["高频必考"],
      prompt: "设函数 $z=xyf\\!\\left(\\dfrac{y}{x}\\right)$，$f(u)$ 可导，若 $x\\dfrac{\\partial z}{\\partial x}+y\\dfrac{\\partial z}{\\partial y}=y^2(\\ln y-\\ln x)$，则（　）。",
      options: [
        { key: "A", text: "$f(1)=\\frac{1}{2},\\;f'(1)=0$" },
        { key: "B", text: "$f(1)=0,\\;f'(1)=\\frac{1}{2}$" },
        { key: "C", text: "$f(1)=1,\\;f'(1)=0$" },
        { key: "D", text: "$f(1)=0,\\;f'(1)=1$" }
      ],
      answer: "B",
      hint: "直接利用上一题结论 $xz'_x+yz'_y=2xyf(y/x)$，与右端比较即可解出 $f(u)$！",
      solution: "由题 [192] 得 $x\\dfrac{\\partial z}{\\partial x}+y\\dfrac{\\partial z}{\\partial y}=2xyf\\!\\left(\\dfrac{y}{x}\\right)$。于是：$$2xyf\\!\\left(\\frac{y}{x}\\right) = y^2\\ln\\frac{y}{x} \\implies f\\!\\left(\\frac{y}{x}\\right) = \\frac{1}{2}\\cdot\\frac{y}{x}\\ln\\frac{y}{x}.$$即 $f(u)=\\frac{1}{2}u\\ln u$。求导得 $f'(u)=\\frac{1}{2}(\\ln u + 1)$。<br>代入 $u=1$：$f(1)=0,\\;f'(1)=\\frac{1}{2}$，选 **B**。",
      keyPoint: "看到 $x\\frac{\\partial z}{\\partial x}+y\\frac{\\partial z}{\\partial y}$ 就联想到齐次函数 $kz$ 秒解！"
    },
    {
      id: 194, sec: 2, typeId: 205, page: 67, kind: "fill", diff: 1, tags: ["技巧题"],
      prompt: "设函数 $f(u)$ 可导，$z=f(\\sin y-\\sin x)+xy$，则 $\\dfrac{1}{\\cos x}\\cdot\\dfrac{\\partial z}{\\partial x}+\\dfrac{1}{\\cos y}\\cdot\\dfrac{\\partial z}{\\partial y}=$ ______。",
      answer: "$\\dfrac{y}{\\cos x}+\\dfrac{x}{\\cos y}$",
      hint: "分别求出两个偏导数，含 $f'$ 的项一负一正直接抵消！",
      solution: "$$\\frac{\\partial z}{\\partial x} = -\\cos x\\cdot f'(\\sin y-\\sin x)+y,\\qquad \\frac{\\partial z}{\\partial y} = \\cos y\\cdot f'(\\sin y-\\sin x)+x.$$于是 $$\\frac{1}{\\cos x}\\frac{\\partial z}{\\partial x}+\\frac{1}{\\cos y}\\frac{\\partial z}{\\partial y} = \\left(-f'+\\frac{y}{\\cos x}\\right)+\\left(f'+\\frac{x}{\\cos y}\\right) = \\frac{y}{\\cos x}+\\frac{x}{\\cos y}.$$",
      keyPoint: "未知可导函数 $f'$ 在这类填空题里几乎必然要完全消掉，消不掉说明符号写错了！"
    },
    {
      id: 195, sec: 2, typeId: 205, page: 67, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "设函数 $f(u)$ 可导，$z=yf\\!\\left(\\dfrac{y^2}{x}\\right)$，则 $2x\\dfrac{\\partial z}{\\partial x}+y\\dfrac{\\partial z}{\\partial y}=$ ______。",
      answer: "$z$（或 $yf\\!\\left(\\frac{y^2}{x}\\right)$）",
      hint: "链式法则求偏导，代入后含 $f'$ 的项互相抵消。",
      solution: "$$\\frac{\\partial z}{\\partial x} = -\\frac{y^3}{x^2}f'\\!\\left(\\frac{y^2}{x}\\right),\\qquad \\frac{\\partial z}{\\partial y} = f\\!\\left(\\frac{y^2}{x}\\right)+\\frac{2y^2}{x}f'\\!\\left(\\frac{y^2}{x}\\right).$$故 $$2x\\frac{\\partial z}{\\partial x}+y\\frac{\\partial z}{\\partial y} = -\\frac{2y^3}{x}f' + yf + \\frac{2y^3}{x}f' = yf\\!\\left(\\frac{y^2}{x}\\right) = z.$$",
      keyPoint: "注意对 $\\frac{y^2}{x}$ 关于 $x$ 求偏导时是 $-\\frac{y^2}{x^2}$。"
    },
    {
      id: 196, sec: 2, typeId: 205, page: 67, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "设二元函数 $z=xe^{x+y}+(x+1)\\ln(1+y)$，则 $\\left.\\mathrm{d}z\\right|_{(1,0)}=$ ______。",
      answer: "$2e\\,\\mathrm{d}x+(e+2)\\,\\mathrm{d}y$",
      hint: "分别求出 $z'_x(1,0)$ 和 $z'_y(1,0)$，再套 $\\mathrm{d}z=z'_x\\,\\mathrm{d}x+z'_y\\,\\mathrm{d}y$。",
      solution: "$$z'_x = (1+x)e^{x+y}+\\ln(1+y) \\implies z'_x(1,0) = 2e+0 = 2e;$$$$z'_y = xe^{x+y}+\\frac{x+1}{1+y} \\implies z'_y(1,0) = e+2.$$故 $\\left.\\mathrm{d}z\\right|_{(1,0)} = 2e\\,\\mathrm{d}x+(e+2)\\,\\mathrm{d}y$。",
      keyPoint: "求具体点全微分，记得也可用“先代后求”分别快速算出两个偏导数值。"
    },
    {
      id: 197, sec: 2, typeId: 205, page: 67, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "已知 $z=u^v$，$u=\\ln\\sqrt{x^2+y^2}$，$v=\\arctan\\dfrac{y}{x}$，求 $\\mathrm{d}z$。",
      answer: "$\\left(\\ln\\sqrt{x^2+y^2}\\right)^{\\arctan\\frac{y}{x}}\\cdot\\dfrac{1}{x^2+y^2}\\left[\\left(\\dfrac{x\\arctan\\frac{y}{x}}{\\ln\\sqrt{x^2+y^2}}-y\\ln\\ln\\sqrt{x^2+y^2}\\right)\\mathrm{d}x+\\left(\\dfrac{y\\arctan\\frac{y}{x}}{\\ln\\sqrt{x^2+y^2}}+x\\ln\\ln\\sqrt{x^2+y^2}\\right)\\mathrm{d}y\\right]$",
      hint: "利用全微分形式不变性：先写 $\\mathrm{d}z = vu^{v-1}\\mathrm{d}u + u^v\\ln u\\,\\mathrm{d}v$，再把 $\\mathrm{d}u,\\mathrm{d}v$ 代入。",
      solution: "由全微分形式不变性：$$\\mathrm{d}z = vu^{v-1}\\,\\mathrm{d}u + u^v\\ln u\\,\\mathrm{d}v = u^v\\left(\\frac{v}{u}\\,\\mathrm{d}u + \\ln u\\,\\mathrm{d}v\\right).$$又因为：$$\\mathrm{d}u = \\frac{1}{2}\\,\\mathrm{d}\\ln(x^2+y^2) = \\frac{x\\,\\mathrm{d}x+y\\,\\mathrm{d}y}{x^2+y^2},\\qquad \\mathrm{d}v = \\frac{x\\,\\mathrm{d}y-y\\,\\mathrm{d}x}{x^2+y^2}.$$代入并按 $\\mathrm{d}x,\\mathrm{d}y$ 整理得：$$\\mathrm{d}z = \\frac{\\left(\\ln\\sqrt{x^2+y^2}\\right)^{\\arctan\\frac{y}{x}}}{x^2+y^2}\\left[\\left(\\frac{x\\arctan\\frac{y}{x}}{\\ln\\sqrt{x^2+y^2}}-y\\ln\\ln\\sqrt{x^2+y^2}\\right)\\mathrm{d}x+\\left(\\frac{y\\arctan\\frac{y}{x}}{\\ln\\sqrt{x^2+y^2}}+x\\ln\\ln\\sqrt{x^2+y^2}\\right)\\mathrm{d}y\\right].$$",
      keyPoint: "记住 $\\mathrm{d}\\left(\\arctan\\dfrac{y}{x}\\right) = \\dfrac{x\\,\\mathrm{d}y-y\\,\\mathrm{d}x}{x^2+y^2}$，考试高频神器！"
    },
    {
      id: 198, sec: 2, typeId: 205, page: 67, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "设函数 $f(u)$ 可微，且 $f'(0)=\\dfrac{1}{2}$，则 $z=f(4x^2-y^2)$ 在点 $(1,2)$ 处的全微分 $\\left.\\mathrm{d}z\\right|_{(1,2)}=$ ______。",
      answer: "$4\\,\\mathrm{d}x-2\\,\\mathrm{d}y$",
      hint: "在 $(1,2)$ 处，$4x^2-y^2 = 4-4 = 0$，直接利用形式不变性 $\\mathrm{d}z = f'(0)\\,\\mathrm{d}(4x^2-y^2)$！",
      solution: "在 $(1,2)$ 处，$u=4x^2-y^2=0$。由全微分形式不变性：$$\\mathrm{d}z = f'(4x^2-y^2)\\,(8x\\,\\mathrm{d}x - 2y\\,\\mathrm{d}y).$$代入 $x=1, y=2, f'(0)=\\frac{1}{2}$ 得：$$\\left.\\mathrm{d}z\\right|_{(1,2)} = \\frac{1}{2}(8\\,\\mathrm{d}x - 4\\,\\mathrm{d}y) = 4\\,\\mathrm{d}x - 2\\,\\mathrm{d}y.$$",
      keyPoint: "使用全微分形式不变性求 $\\mathrm{d}z$ 往往比分别求 $z_x, z_y$ 快一倍。"
    },
    {
      id: 199, sec: 2, typeId: 205, page: 67, kind: "fill", diff: 1, tags: [],
      prompt: "设函数 $z=\\arctan[xy+\\sin(x+y)]$，则 $\\left.\\mathrm{d}z\\right|_{(0,\\pi)}=$ ______。",
      answer: "$(\\pi-1)\\,\\mathrm{d}x-\\mathrm{d}y$",
      hint: "记住在 $(0,\\pi)$ 处 $xy+\\sin(x+y)=0$，且 $\\cos\\pi = -1$！",
      solution: "令 $u=xy+\\sin(x+y)$，在 $(0,\\pi)$ 处 $u=0$，故 $\\dfrac{1}{1+u^2}=1$。$$\\mathrm{d}z = \\frac{1}{1+u^2}\\left[(y+\\cos(x+y))\\,\\mathrm{d}x + (x+\\cos(x+y))\\,\\mathrm{d}y\\right].$$代入 $(0,\\pi)$ 得：$$\\left.\\mathrm{d}z\\right|_{(0,\\pi)} = (\\pi-1)\\,\\mathrm{d}x - \\mathrm{d}y.$$",
      keyPoint: "别把 $\\cos\\pi = -1$ 算成 $+1$。"
    },
    {
      id: 200, sec: 2, typeId: 205, page: 67, kind: "fill", diff: 2, tags: ["技巧题"],
      prompt: "已知函数 $f(x,y)$ 满足 $\\mathrm{d}f(x,y)=\\dfrac{x\\,\\mathrm{d}y-y\\,\\mathrm{d}x}{x^2+y^2}$，$f(1,1)=\\dfrac{\\pi}{4}$，则 $f(\\sqrt{3},3)=$ ______。",
      answer: "$\\dfrac{\\pi}{3}$",
      hint: "认出经典全微分：$\\dfrac{x\\,\\mathrm{d}y-y\\,\\mathrm{d}x}{x^2+y^2} = \\mathrm{d}\\left(\\arctan\\dfrac{y}{x}\\right)$！",
      solution: "在第一象限内：$$\\mathrm{d}f(x,y) = \\frac{x\\,\\mathrm{d}y-y\\,\\mathrm{d}x}{x^2+y^2} = \\frac{\\mathrm{d}(y/x)}{1+(y/x)^2} = \\mathrm{d}\\!\\left(\\arctan\\frac{y}{x}\\right),$$故 $f(x,y)=\\arctan\\dfrac{y}{x}+C$。由 $f(1,1)=\\arctan 1+C=\\dfrac{\\pi}{4}$ 得 $C=0$。<br>因此 $f(\\sqrt{3},3)=\\arctan\\dfrac{3}{\\sqrt{3}}=\\arctan\\sqrt{3}=\\dfrac{\\pi}{3}$。",
      keyPoint: "看到 $\\dfrac{x\\,\\mathrm{d}y-y\\,\\mathrm{d}x}{x^2+y^2}$ 立刻条件反射它是 $\\mathrm{d}\\!\\left(\\arctan\\dfrac{y}{x}\\right)$！"
    },
    {
      id: 201, sec: 2, typeId: 205, page: 67, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "设函数 $f(x,y)$ 具有一阶连续偏导数，且 $\\mathrm{d}f(x,y)=ye^y\\,\\mathrm{d}x+x(1+y)e^y\\,\\mathrm{d}y$，$f(0,0)=0$，则 $f(x,y)=$ ______。",
      answer: "$xye^y$",
      hint: "由 $f'_x = ye^y$ 对 $x$ 积分得 $xye^y + \\varphi(y)$，再对 $y$ 求导对比确定 $\\varphi(y)$。",
      solution: "由题意 $f'_x = ye^y$，对 $x$ 积分得 $f(x,y)=xye^y+\\varphi(y)$。再对 $y$ 求偏导：$$f'_y = x(1+y)e^y + \\varphi'(y) = x(1+y)e^y \\implies \\varphi'(y)=0 \\implies \\varphi(y)=C.$$由 $f(0,0)=0$ 得 $C=0$，故 $f(x,y)=xye^y$。",
      keyPoint: "已知全微分反求原函数（偏积分法）是考研与专升本高频题，凑微分也可一眼看出 $\\mathrm{d}(xye^y)$。"
    },
    {
      id: 202, sec: 2, typeId: 205, page: 67, kind: "fill", diff: 2, tags: ["高频必考", "技巧题"],
      prompt: "设连续函数 $z=f(x,y)$ 满足 $\\lim\\limits_{\\substack{x\\to 0\\\\y\\to 1}}\\dfrac{f(x,y)-2x+y-2}{\\sqrt{x^2+(y-1)^2}}=0$，则 $\\left.\\mathrm{d}z\\right|_{(0,1)}=$ ______。",
      answer: "$2\\,\\mathrm{d}x-\\mathrm{d}y$",
      hint: "先由极限存在且分母趋于 $0$ 算出 $f(0,1)$，再把分子写成 $f(x,y)-f(0,1)-A\\Delta x-B\\Delta y$！",
      solution: "因极限为 $0$ 且分母趋于 $0$，分子必趋于 $0$，结合 $f$ 在 $(0,1)$ 连续得：$$f(0,1)-2\\cdot 0+1-2=0 \\implies f(0,1)=1.$$于是分子可改写为：$$f(x,y)-1 - [2(x-0) - (y-1)] = o(\\rho),$$即 $f(x,y)$ 在 $(0,1)$ 处可微，且 $f'_x(0,1)=2,\\;f'_y(0,1)=-1$。故 $\\left.\\mathrm{d}z\\right|_{(0,1)}=2\\,\\mathrm{d}x-\\mathrm{d}y$。",
      keyPoint: "记住 $\\Delta x = x-x_0,\\;\\Delta y = y-y_0$，这里 $\\Delta y = y-1$，所以 $-y+1 = -(y-1)$！"
    },

    // ===== 题型 41 (typeId: 206)：求多元函数的高阶偏导数 [203]–[210] =====
    {
      id: 203, sec: 2, typeId: 206, page: 67, kind: "solve", diff: 2, tags: ["技巧题"],
      prompt: "设 $f(x,y)=x^2\\arctan\\dfrac{y}{x}-y^2\\arctan\\dfrac{x}{y}$，求 $\\dfrac{\\partial^2 f}{\\partial x\\partial y}$。",
      answer: "$\\dfrac{x^2-y^2}{x^2+y^2}$",
      hint: "先对 $y$ 求导，两个分式相加恰好约去 $x^2+y^2$ 简化成 $x$！",
      solution: "先对 $y$ 求偏导：$$\\frac{\\partial f}{\\partial y} = \\frac{x^3}{x^2+y^2} - 2y\\arctan\\frac{x}{y} + \\frac{xy^2}{x^2+y^2} = x - 2y\\arctan\\frac{x}{y}.$$再对 $x$ 求偏导：$$\\frac{\\partial^2 f}{\\partial x\\partial y} = 1 - 2y\\cdot\\frac{1}{1+(x/y)^2}\\cdot\\frac{1}{y} = 1 - \\frac{2y^2}{x^2+y^2} = \\frac{x^2-y^2}{x^2+y^2}.$$",
      keyPoint: "化简完一阶偏导再求二阶，能少算一大堆分式！"
    },
    {
      id: 204, sec: 2, typeId: 206, page: 68, kind: "solve", diff: 1, tags: [],
      prompt: "设 $f(x,y,z)=xy^2+yz^2+zx^2$，求 $f''_{xx}(0,0,1),\\;f''_{xz}(1,0,2),\\;f''_{yz}(0,-1,0)$ 及 $f'''_{xxz}(2,0,1)$。",
      answer: "$2,\\;2,\\;0,\\;2$",
      hint: "多项式直接逐次求偏导再代点即可。",
      solution: "一阶偏导：$f'_x = y^2+2zx$，$f'_y = 2xy+z^2$。<br>高阶偏导：$f''_{xx} = 2z$，$f''_{xz} = 2x$，$f''_{yz} = 2z$，$f'''_{xxz} = 2$。<br>代入各点得：$f''_{xx}(0,0,1)=2$，$f''_{xz}(1,0,2)=2$，$f''_{yz}(0,-1,0)=0$，$f'''_{xxz}(2,0,1)=2$。",
      keyPoint: "高阶混合偏导数下标从左到右依次表示求导顺序。"
    },
    {
      id: 205, sec: 2, typeId: 206, page: 68, kind: "solve", diff: 1, tags: ["经典母题"],
      prompt: "证明 $r=\\sqrt{x^2+y^2+z^2}$ 满足 $\\dfrac{\\partial^2 r}{\\partial x^2}+\\dfrac{\\partial^2 r}{\\partial y^2}+\\dfrac{\\partial^2 r}{\\partial z^2}=\\dfrac{2}{r}$。",
      answer: "证明见解析",
      hint: "先求出 $\\frac{\\partial r}{\\partial x}=\\frac{x}{r}$ 和 $\\frac{\\partial^2 r}{\\partial x^2}=\\frac{r^2-x^2}{r^3}$，再用轮换对称性直接相加！",
      solution: "由 $r=\\sqrt{x^2+y^2+z^2}$ 得 $\\dfrac{\\partial r}{\\partial x}=\\dfrac{x}{r}$。继续对 $x$ 求导：$$\\frac{\\partial^2 r}{\\partial x^2} = \\frac{r - x\\cdot\\frac{x}{r}}{r^2} = \\frac{r^2 - x^2}{r^3}.$$由 $x,y,z$ 的轮换对称性，同理有：$$\\frac{\\partial^2 r}{\\partial y^2} = \\frac{r^2 - y^2}{r^3},\\qquad \\frac{\\partial^2 r}{\\partial z^2} = \\frac{r^2 - z^2}{r^3}.$$三式相加得：$$\\frac{3r^2 - (x^2+y^2+z^2)}{r^3} = \\frac{2r^2}{r^3} = \\frac{2}{r}.$$得证。",
      keyPoint: "充分利用轮换对称性，只算 $x$ 方向一项就能写出全部三项！"
    },
    {
      id: 206, sec: 2, typeId: 206, page: 68, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设 $f(x,y)=\\displaystyle\\int_0^{xy} e^{-t^2}\\,\\mathrm{d}t$，求 $\\dfrac{x}{y}\\cdot\\dfrac{\\partial^2 f}{\\partial x^2}-2\\dfrac{\\partial^2 f}{\\partial x\\partial y}+\\dfrac{y}{x}\\cdot\\dfrac{\\partial^2 f}{\\partial y^2}$。",
      answer: "$-2e^{-x^2y^2}$",
      hint: "变上限积分求偏导：先代上限 $xy$ 进被积函数，再乘上限对 $x$ 或 $y$ 的偏导。",
      solution: "一阶偏导：$$f'_x = ye^{-x^2y^2},\\qquad f'_y = xe^{-x^2y^2}.$$二阶偏导：$$f''_{xx} = -2xy^3 e^{-x^2y^2},\\qquad f''_{yy} = -2x^3 y e^{-x^2y^2},$$$$f''_{xy} = e^{-x^2y^2} - 2x^2 y^2 e^{-x^2y^2} = (1-2x^2y^2)e^{-x^2y^2}.$$代入原式：$$\\left[-2x^2y^2 - 2(1-2x^2y^2) - 2x^2y^2\\right]e^{-x^2y^2} = -2e^{-x^2y^2}.$$",
      keyPoint: "积分限含 $(x,y)$ 时，直接用变上限求导公式与链式法则组合即可。"
    },
    {
      id: 207, sec: 2, typeId: 206, page: 68, kind: "fill", diff: 2, tags: ["易错陷阱"],
      prompt: "设函数 $f(x,y)=\\displaystyle\\int_0^{xy} e^{x^2}\\,\\mathrm{d}t$，则 $\\left.\\dfrac{\\partial^2 f}{\\partial x\\partial y}\\right|_{(1,1)}=$ ______。",
      answer: "$3e$",
      hint: "被积函数 $e^{x^2}$ 与积分变量 $t$ 无关！直接提出来就变成 $f(x,y)=xye^{x^2}$！",
      solution: "因为 $e^{x^2}$ 不含积分变量 $t$，可直接提到积分号外：$$f(x,y) = e^{x^2}\\int_0^{xy}\\mathrm{d}t = xye^{x^2}.$$先对 $y$ 求偏导得 $\\dfrac{\\partial f}{\\partial y} = xe^{x^2}$，再对 $x$ 求偏导得：$$\\frac{\\partial^2 f}{\\partial x\\partial y} = (1+2x^2)e^{x^2}.$$代入 $(1,1)$ 得 $3e$。",
      keyPoint: "审题超级大坑：看清被积函数里是 $x$ 还是 $t$！不含 $t$ 就直接提出积分号！"
    },
    {
      id: 208, sec: 2, typeId: 206, page: 68, kind: "solve", diff: 2, tags: ["技巧题"],
      prompt: "设函数 $z=\\displaystyle\\int_0^{\\sqrt{x^2+y^2}} tf(x^2+y^2-t^2)\\,\\mathrm{d}t$，其中函数 $f$ 有连续的导数，求 $\\dfrac{\\partial^2 z}{\\partial x\\partial y}$。",
      answer: "$2xyf'(x^2+y^2)$",
      hint: "先对积分变量换元：令 $s = x^2+y^2-t^2$，瞬间消掉根号和里面的 $x,y$！",
      solution: "作换元 $s = x^2+y^2-t^2$（$t\\,\\mathrm{d}t = -\\frac{1}{2}\\mathrm{d}s$），当 $t=0$ 时 $s=x^2+y^2$，当 $t=\\sqrt{x^2+y^2}$ 时 $s=0$，于是：$$z = \\frac{1}{2}\\int_0^{x^2+y^2} f(s)\\,\\mathrm{d}s.$$先对 $y$ 求偏导：$\\dfrac{\\partial z}{\\partial y} = yf(x^2+y^2)$。<br>再对 $x$ 求偏导：$\\dfrac{\\partial^2 z}{\\partial x\\partial y} = 2xyf'(x^2+y^2)$。",
      keyPoint: "见到被积函数里既含 $x,y$ 又含 $t$，先尝试换元把 $x,y$ 全部“赶”到积分限上去！"
    },
    {
      id: 209, sec: 2, typeId: 206, page: 68, kind: "mcq", diff: 2, tags: ["高频必考"],
      prompt: "设函数 $f(t)$ 连续，令 $F(x,y)=\\displaystyle\\int_0^{x-y}(x-y-t)f(t)\\,\\mathrm{d}t$，则（　）。",
      options: [
        { key: "A", text: "$\\dfrac{\\partial F}{\\partial x}=\\dfrac{\\partial F}{\\partial y},\\;\\dfrac{\\partial^2 F}{\\partial x^2}=\\dfrac{\\partial^2 F}{\\partial y^2}$" },
        { key: "B", text: "$\\dfrac{\\partial F}{\\partial x}=\\dfrac{\\partial F}{\\partial y},\\;\\dfrac{\\partial^2 F}{\\partial x^2}=-\\dfrac{\\partial^2 F}{\\partial y^2}$" },
        { key: "C", text: "$\\dfrac{\\partial F}{\\partial x}=-\\dfrac{\\partial F}{\\partial y},\\;\\dfrac{\\partial^2 F}{\\partial x^2}=\\dfrac{\\partial^2 F}{\\partial y^2}$" },
        { key: "D", text: "$\\dfrac{\\partial F}{\\partial x}=-\\dfrac{\\partial F}{\\partial y},\\;\\dfrac{\\partial^2 F}{\\partial x^2}=-\\dfrac{\\partial^2 F}{\\partial y^2}$" }
      ],
      answer: "C",
      hint: "把 $x-y$ 整体看成一个新变量 $u$！$F(x,y) = g(x-y)$，一阶差负号、二阶全相同！",
      solution: "记 $u = x-y$，则 $F(x,y) = \\displaystyle\\int_0^u (u-t)f(t)\\,\\mathrm{d}t = g(u)$。由链式法则：$$\\frac{\\partial F}{\\partial x} = g'(u),\\qquad \\frac{\\partial F}{\\partial y} = -g'(u) \\implies \\frac{\\partial F}{\\partial x} = -\\frac{\\partial F}{\\partial y}.$$再求一次偏导：$$\\frac{\\partial^2 F}{\\partial x^2} = g''(u),\\qquad \\frac{\\partial^2 F}{\\partial y^2} = (-1)^2 g''(u) = g''(u) \\implies \\frac{\\partial^2 F}{\\partial x^2} = \\frac{\\partial^2 F}{\\partial y^2}.$$故选 **C**。",
      keyPoint: "只要函数仅通过 $x-y$ 依赖 $(x,y)$，不用展开积分就能秒判一阶相反、二阶相等！"
    },
    {
      id: 210, sec: 2, typeId: 206, page: 69, kind: "solve", diff: 2, tags: ["技巧题"],
      prompt: "已知函数 $u(x,y)$ 满足 $2\\dfrac{\\partial^2 u}{\\partial x^2}-2\\dfrac{\\partial^2 u}{\\partial y^2}+3\\dfrac{\\partial u}{\\partial x}+3\\dfrac{\\partial u}{\\partial y}=0$，求 $a,b$ 的值，使得在变换 $u(x,y)=v(x,y)e^{ax+by}$ 之下，上述等式可化为函数 $v(x,y)$ 不含一阶偏导数的等式。",
      answer: "$a=-\\dfrac{3}{4},\\;b=\\dfrac{3}{4}$",
      hint: "计算 $u_x, u_y, u_{xx}, u_{yy}$ 代入原方程，令 $v_x$ 与 $v_y$ 的系数同时为 $0$！",
      solution: "记 $E = e^{ax+by}$，求导得：$$u_x = (v_x+av)E,\\quad u_{xx} = (v_{xx}+2av_x+a^2v)E,$$$$u_y = (v_y+bv)E,\\quad u_{yy} = (v_{yy}+2bv_y+b^2v)E.$$代入原方程并约去 $E\\gt 0$，整理得：$$2v_{xx}-2v_{yy}+(4a+3)v_x+(-4b+3)v_y+(2a^2-2b^2+3a+3b)v=0.$$令一阶偏导数系数为 $0$：$$\\begin{cases} 4a+3=0, \\\\ -4b+3=0 \\end{cases} \\implies a=-\\frac{3}{4},\\;b=\\frac{3}{4}.$$（此时 $v$ 的系数也恰好化为 $0$，方程变为 $v_{xx}-v_{yy}=0$。）",
      keyPoint: "这种待定指数系数变换只需抓紧 $v_x$ 和 $v_y$ 的系数归零即可。"
    },

    // ===== 题型 42 (typeId: 207)：利用多元复合函数求导法则求二阶偏导数 [211]–[217] =====
    {
      id: 211, sec: 2, typeId: 207, page: 69, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设 $z=f(x^2-y^2,e^{xy})$，其中 $f$ 具有二阶连续偏导数，求 $\\dfrac{\\partial z}{\\partial x},\\;\\dfrac{\\partial z}{\\partial y},\\;\\dfrac{\\partial^2 z}{\\partial x\\partial y}$。",
      answer: "$z_x=2xf'_1+ye^{xy}f'_2$；$z_y=-2yf'_1+xe^{xy}f'_2$；$z_{xy}=-4xyf''_{11}+2(x^2-y^2)e^{xy}f''_{12}+xye^{2xy}f''_{22}+(1+xy)e^{xy}f'_2$",
      hint: "记 $u=x^2-y^2,\\,v=e^{xy}$，注意求 $z_{xy}$ 时 $ye^{xy}$ 对 $y$ 要用乘积法则！",
      solution: "一阶偏导：$$\\frac{\\partial z}{\\partial x} = 2xf'_1 + ye^{xy}f'_2,\\qquad \\frac{\\partial z}{\\partial y} = -2yf'_1 + xe^{xy}f'_2.$$对 $\\dfrac{\\partial z}{\\partial x}$ 再关于 $y$ 求偏导（并利用 $f''_{12}=f''_{21}$）：$$\\begin{aligned}\\frac{\\partial^2 z}{\\partial x\\partial y} &= 2x\\left(-2yf''_{11}+xe^{xy}f''_{12}\\right) + (1+xy)e^{xy}f'_2 + ye^{xy}\\left(-2yf''_{21}+xe^{xy}f''_{22}\\right) \\\\ &= -4xyf''_{11} + 2(x^2-y^2)e^{xy}f''_{12} + xye^{2xy}f''_{22} + (1+xy)e^{xy}f'_2.\\end{aligned}$$",
      keyPoint: "切记合并同类项 $f''_{12}=f''_{21}$ 的系数：$2x^2 e^{xy} - 2y^2 e^{xy} = 2(x^2-y^2)e^{xy}$。"
    },
    {
      id: 212, sec: 2, typeId: 207, page: 69, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设 $z=f\\!\\left(xy,\\dfrac{x}{y}\\right)+g\\!\\left(\\dfrac{y}{x}\\right)$，其中 $f$ 具有二阶连续偏导数，$g$ 具有二阶连续导数，求 $\\dfrac{\\partial^2 z}{\\partial x\\partial y}$。",
      answer: "$f'_1-\\dfrac{1}{y^2}f'_2+xyf''_{11}-\\dfrac{x}{y^3}f''_{22}-\\dfrac{1}{x^2}g'\\!\\left(\\dfrac{y}{x}\\right)-\\dfrac{y}{x^3}g''\\!\\left(\\dfrac{y}{x}\\right)$",
      hint: "求完 $z_x$ 后再对 $y$ 求导，你会发现两项 $f''_{12}$ 刚好正负抵消！",
      solution: "先对 $x$ 求偏导：$$\\frac{\\partial z}{\\partial x} = yf'_1 + \\frac{1}{y}f'_2 - \\frac{y}{x^2}g'\\!\\left(\\frac{y}{x}\\right).$$再对 $y$ 求偏导：$$\\begin{aligned}\\frac{\\partial^2 z}{\\partial x\\partial y} &= f'_1 + y\\left(xf''_{11}-\\frac{x}{y^2}f''_{12}\\right) - \\frac{1}{y^2}f'_2 + \\frac{1}{y}\\left(xf''_{21}-\\frac{x}{y^2}f''_{22}\\right) - \\frac{1}{x^2}g'\\!\\left(\\frac{y}{x}\\right) - \\frac{y}{x^3}g''\\!\\left(\\frac{y}{x}\\right) \\\\ &= f'_1 - \\frac{1}{y^2}f'_2 + xyf''_{11} - \\frac{x}{y^3}f''_{22} - \\frac{1}{x^2}g'\\!\\left(\\frac{y}{x}\\right) - \\frac{y}{x^3}g''\\!\\left(\\frac{y}{x}\\right).\\end{aligned}$$",
      keyPoint: "对 $f'_1$ 项产生 $-\\frac{x}{y}f''_{12}$，对 $f'_2$ 项产生 $+\\frac{x}{y}f''_{21}$，相加正好抵消！"
    },
    {
      id: 213, sec: 2, typeId: 207, page: 69, kind: "solve", diff: 2, tags: ["高频必考", "技巧题"],
      prompt: "设函数 $z=f(xy,yg(x))$，其中函数 $f$ 具有二阶连续偏导数，函数 $g(x)$ 可导且在 $x=1$ 处取得极值 $g(1)=1$。求 $\\left.\\dfrac{\\partial^2 z}{\\partial x\\partial y}\\right|_{\\substack{x=1\\\\y=1}}$。",
      answer: "$f'_1(1,1)+f''_{11}(1,1)+f''_{12}(1,1)$",
      hint: "由可导函数在 $x=1$ 处取极值立刻得出隐藏条件：<strong>$g'(1)=0$</strong>！",
      solution: "因为 $g(x)$ 可导且在 $x=1$ 处取得极值，所以 $g'(1)=0$，又 $g(1)=1$。<br>先对 $x$ 求偏导：$$\\frac{\\partial z}{\\partial x} = yf'_1 + yg'(x)f'_2.$$再对 $y$ 求偏导：$$\\frac{\\partial^2 z}{\\partial x\\partial y} = f'_1 + y\\left[xf''_{11}+g(x)f''_{12}\\right] + g'(x)f'_2 + yg'(x)\\left[xf''_{21}+g(x)f''_{22}\\right].$$代入 $x=1,\\;y=1,\\;g(1)=1,\\;g'(1)=0$ 得：$$\\left.\\frac{\\partial^2 z}{\\partial x\\partial y}\\right|_{(1,1)} = f'_1(1,1) + f''_{11}(1,1) + f''_{12}(1,1).$$",
      keyPoint: "题目只要说“$g(x)$ 可导且在 $x=x_0$ 取得极值”，就是在暗送条件 $g'(x_0)=0$！"
    },
    {
      id: 214, sec: 2, typeId: 207, page: 69, kind: "solve", diff: 2, tags: [],
      prompt: "设函数 $z=y^3 f\\!\\left(\\dfrac{x}{y},e^x\\right)$，其中函数 $f$ 具有二阶连续偏导数，求 $\\dfrac{\\partial^2 z}{\\partial x\\partial y}$。",
      answer: "$2yf'_1+3y^2e^xf'_2-xf''_{11}-xye^xf''_{12}$",
      hint: "先对 $x$ 求偏导（此时 $y^3$ 当常数！），再对 $y$ 求偏导。",
      solution: "先对 $x$ 求偏导（$y^3$ 为常数）：$$\\frac{\\partial z}{\\partial x} = y^3\\left(\\frac{1}{y}f'_1 + e^x f'_2\\right) = y^2 f'_1 + y^3 e^x f'_2.$$再对 $y$ 求偏导（$e^x$ 不含 $y$，求导简洁很多！）：$$\\frac{\\partial^2 z}{\\partial x\\partial y} = 2yf'_1 + y^2\\left(-\\frac{x}{y^2}f''_{11}\\right) + 3y^2 e^x f'_2 + y^3 e^x\\left(-\\frac{x}{y^2}f''_{21}\\right) = 2yf'_1 + 3y^2 e^x f'_2 - xf''_{11} - xye^x f''_{12}.$$",
      keyPoint: "先对 $x$ 求偏导能避开 $y^3$ 的乘积求导，使二阶计算格外简洁！"
    },
    {
      id: 215, sec: 2, typeId: 207, page: 70, kind: "solve", diff: 1, tags: [],
      prompt: "设函数 $z=f(2x-y)+g(x,xy)$，其中函数 $f(w)$ 具有二阶导数，$g(u,v)$ 具有二阶连续偏导数，求 $\\dfrac{\\partial z}{\\partial x}$ 与 $\\dfrac{\\partial^2 z}{\\partial x\\partial y}$。",
      answer: "$z_x=2f'(2x-y)+g'_1+yg'_2$；$z_{xy}=-2f''(2x-y)+g'_2+xg''_{12}+xyg''_{22}$",
      hint: "记住 $g(x,xy)$ 里 $x$ 在两个位置都出现了，求 $z_x$ 必须有 $g'_1 + yg'_2$！",
      solution: "先对 $x$ 求偏导：$$\\frac{\\partial z}{\\partial x} = 2f'(2x-y) + g'_1(x,xy) + yg'_2(x,xy).$$再对 $y$ 求偏导（注意 $u=x$ 不含 $y$，$v=xy$ 对 $y$ 导数为 $x$）：$$\\frac{\\partial^2 z}{\\partial x\\partial y} = -2f''(2x-y) + xg''_{12}(x,xy) + g'_2(x,xy) + xyg''_{22}(x,xy).$$",
      keyPoint: "最易漏掉的就是 $g(x,xy)$ 对 $x$ 求偏导时第一个参数 $x$ 贡献的 $g'_1$！"
    },
    {
      id: 216, sec: 2, typeId: 207, page: 70, kind: "solve", diff: 2, tags: [],
      prompt: "已知函数 $f(u,v)$ 具有二阶连续偏导数，函数 $g(x,y)=xy-f(x+y,x-y)$，求 $\\dfrac{\\partial^2 g}{\\partial x^2}+\\dfrac{\\partial^2 g}{\\partial x\\partial y}+\\dfrac{\\partial^2 g}{\\partial y^2}$。",
      answer: "$1-3f''_{11}-f''_{22}$",
      hint: "分别计算三个二阶偏导数，注意 $xy$ 只对 $g_{xy}$ 贡献常数 $1$。",
      solution: "一阶偏导：$g_x = y - f'_1 - f'_2$，$g_y = x - f'_1 + f'_2$。<br>二阶偏导：$$g_{xx} = -f''_{11}-2f''_{12}-f''_{22},\\quad g_{xy} = 1-f''_{11}+f''_{22},\\quad g_{yy} = -f''_{11}+2f''_{12}-f''_{22}.$$三式相加（$-2f''_{12}$ 与 $+2f''_{12}$ 抵消）：$$g_{xx}+g_{xy}+g_{yy} = 1 - 3f''_{11} - f''_{22}.$$",
      keyPoint: "线性换元 $u=x+y, v=x-y$ 下混合偏导项常常成对抵消。"
    },
    {
      id: 217, sec: 2, typeId: 207, page: 70, kind: "solve", diff: 3, tags: ["高频必考", "经典母题"],
      prompt: "已知函数 $f(u,v)$ 具有二阶连续偏导数，且 $g(x,y)=f(2x+y,3x-y)$ 满足 $\\dfrac{\\partial^2 g}{\\partial x^2}+\\dfrac{\\partial^2 g}{\\partial x\\partial y}-6\\dfrac{\\partial^2 g}{\\partial y^2}=1$。<br>(1) 求 $\\dfrac{\\partial^2 f}{\\partial u\\partial v}$；　(2) 若 $\\dfrac{\\partial f(u,0)}{\\partial u}=ue^{-u}$，$f(0,v)=\\dfrac{1}{50}v^2-1$，求 $f(u,v)$ 的表达式。",
      answer: "(1) $\\dfrac{1}{25}$；(2) $f(u,v)=\\dfrac{uv}{25}-(u+1)e^{-u}+\\dfrac{v^2}{50}$",
      hint: "(1) 链式法则展开后 $f''_{11}$ 和 $f''_{22}$ 的系数全为 $0$！(2) 依次对 $v$ 和 $u$ 积分并代入边界条件。",
      solution: "(1) 令 $u=2x+y,\\;v=3x-y$，则：$$g_x = 2f'_1+3f'_2,\\quad g_y = f'_1-f'_2,$$$$g_{xx} = 4f''_{11}+12f''_{12}+9f''_{22},\\quad g_{xy} = 2f''_{11}+f''_{12}-3f''_{22},\\quad g_{yy} = f''_{11}-2f''_{12}+f''_{22}.$$代入方程得 $25f''_{12}=1$，故 $\\dfrac{\\partial^2 f}{\\partial u\\partial v}=\\dfrac{1}{25}$。<br>(2) 两边对 $v$ 积分得 $\\dfrac{\\partial f}{\\partial u}=\\dfrac{v}{25}+\\varphi(u)$。代 $v=0$ 得 $\\varphi(u)=ue^{-u}$。<br>再对 $u$ 积分（分部积分 $\\int ue^{-u}\\mathrm{d}u=-(u+1)e^{-u}$）：$$f(u,v) = \\frac{uv}{25}-(u+1)e^{-u}+\\psi(v).$$代 $u=0$：$-1+\\psi(v)=\\dfrac{v^2}{50}-1 \\implies \\psi(v)=\\dfrac{v^2}{50}$。<br>故 $f(u,v)=\\dfrac{uv}{25}-(u+1)e^{-u}+\\dfrac{v^2}{50}$。",
      keyPoint: "二元偏微分方程积分时，“常数”分别是关于另一变量的任意函数 $\\varphi(u)$ 和 $\\psi(v)$！"
    },

    // ===== 题型 43 (typeId: 208)：利用多元复合函数求导法则求全导数 [218]–[220] =====
    {
      id: 218, sec: 2, typeId: 208, page: 70, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设函数 $f(u,v)$ 具有二阶连续偏导数，$y=f(e^x,\\cos x)$，求 $\\left.\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}\\right|_{x=0},\\;\\left.\\dfrac{\\mathrm{d}^2 y}{\\mathrm{d}x^2}\\right|_{x=0}$。",
      answer: "$\\left.\\frac{\\mathrm{d}y}{\\mathrm{d}x}\\right|_{x=0}=f'_1(1,1)$；$\\left.\\frac{\\mathrm{d}^2 y}{\\mathrm{d}x^2}\\right|_{x=0}=f''_{11}(1,1)+f'_1(1,1)-f'_2(1,1)$",
      hint: "先写出 $\\frac{\\mathrm{d}y}{\\mathrm{d}x}$ 和 $\\frac{\\mathrm{d}^2 y}{\\mathrm{d}x^2}$ 的通式，代入 $x=0$ 时 $\\sin 0=0$ 会砍掉所有含 $f''_{12}, f''_{22}$ 的项！",
      solution: "令 $u=e^x,\\;v=\\cos x$，在 $x=0$ 处 $(u,v)=(1,1)$。<br>$$\\frac{\\mathrm{d}y}{\\mathrm{d}x} = e^x f'_1 - \\sin x\\cdot f'_2 \\implies \\left.\\frac{\\mathrm{d}y}{\\mathrm{d}x}\\right|_{x=0} = f'_1(1,1).$$继续求导：$$\\frac{\\mathrm{d}^2 y}{\\mathrm{d}x^2} = e^x f'_1 + e^x(e^x f''_{11}-\\sin x\\,f''_{12}) - \\cos x\\,f'_2 - \\sin x(e^x f''_{21}-\\sin x\\,f''_{22}).$$代入 $x=0$（$e^0=1,\\,\\cos 0=1,\\,\\sin 0=0$）得：$$\\left.\\frac{\\mathrm{d}^2 y}{\\mathrm{d}x^2}\\right|_{x=0} = f'_1(1,1)+f''_{11}(1,1)-f'_2(1,1).$$",
      keyPoint: "注意 $f'_1$ 后面再求导依然会产生 $f''_{11}u'+f''_{12}v'$，别只对 $e^x$ 求导忘了对 $f'_1$ 求导！"
    },
    {
      id: 219, sec: 2, typeId: 208, page: 70, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "设函数 $f(u,v)$ 具有二阶连续偏导数，$\\left.\\mathrm{d}f\\right|_{(1,1)}=3\\,\\mathrm{d}u+4\\,\\mathrm{d}v$，$y=f(\\cos x,1+x^2)$，则 $\\left.\\dfrac{\\mathrm{d}^2 y}{\\mathrm{d}x^2}\\right|_{x=0}=$ ______。",
      answer: "$5$",
      hint: "由全微分直接读出 $f'_1(1,1)=3,\\;f'_2(1,1)=4$；在 $x=0$ 处 $u'(0)=v'(0)=0$，所以二阶偏导项全为 $0$！",
      solution: "由 $\\left.\\mathrm{d}f\\right|_{(1,1)}=3\\,\\mathrm{d}u+4\\,\\mathrm{d}v$ 知 $f'_1(1,1)=3,\\;f'_2(1,1)=4$。<br>令 $u=\\cos x,\\;v=1+x^2$，则 $x=0$ 时 $u=1,\\,v=1$，$u'(0)=0,\\,v'(0)=0$，$u''(0)=-1,\\,v''(0)=2$。<br>对 $y'=u'f'_1+v'f'_2$ 再求导并在 $x=0$ 处代入（含 $u', v'$ 的二阶偏导项全归零！）：$$\\left.\\frac{\\mathrm{d}^2 y}{\\mathrm{d}x^2}\\right|_{x=0} = u''(0)f'_1(1,1)+v''(0)f'_2(1,1) = (-1)\\cdot 3 + 2\\cdot 4 = 5.$$",
      keyPoint: "当 $u'(x_0)=v'(x_0)=0$ 时，所有 $f''$ 项直接蒸发，结果就等于 $u''(x_0)f'_1+v''(x_0)f'_2$！"
    },
    {
      id: 220, sec: 2, typeId: 208, page: 70, kind: "mcq", diff: 2, tags: ["高频必考", "技巧题"],
      prompt: "设函数 $f(x,y)$ 可微，$f(x+1,e^x)=x(x+1)^2$，$f(x,x^2)=2x^2\\ln x$，则 $\\mathrm{d}f(1,1)=$（　）。",
      options: [
        { key: "A", text: "$\\mathrm{d}x+\\mathrm{d}y$" },
        { key: "B", text: "$\\mathrm{d}x-\\mathrm{d}y$" },
        { key: "C", text: "$\\mathrm{d}y$" },
        { key: "D", text: "$-\\mathrm{d}y$" }
      ],
      answer: "C",
      hint: "把两个等式分别对 $x$ 求导，再分别代入 $x=0$ 和 $x=1$ 得到关于 $f'_1(1,1), f'_2(1,1)$ 的二元一次方程组！",
      solution: "① 对 $f(x+1,e^x)=x(x+1)^2$ 两边对 $x$ 求导：$$f'_1(x+1,e^x) + e^x f'_2(x+1,e^x) = (x+1)^2 + 2x(x+1).$$令 $x=0$（此时括号内为 $(1,1)$）：$f'_1(1,1) + f'_2(1,1) = 1$。<br>② 对 $f(x,x^2)=2x^2\\ln x$ 两边对 $x$ 求导：$$f'_1(x,x^2) + 2x f'_2(x,x^2) = 4x\\ln x + 2x.$$令 $x=1$（括号内也为 $(1,1)$）：$f'_1(1,1) + 2f'_2(1,1) = 2$。<br>联立解得 $f'_1(1,1)=0,\\;f'_2(1,1)=1$，故 $\\mathrm{d}f(1,1)=\\mathrm{d}y$，选 **C**。",
      keyPoint: "凑出相同的目标点 $(1,1)$，就能列方程组把未知偏导数一网打尽！"
    },

    // ===== 题型 44 (typeId: 209)：求多元隐函数的偏导数 [221]–[227] =====
    {
      id: 221, sec: 2, typeId: 209, page: 71, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "设函数 $z=z(x,y)$ 由方程 $z=e^{2x-3z}+2y$ 确定，则 $3\\dfrac{\\partial z}{\\partial x}+\\dfrac{\\partial z}{\\partial y}=$ ______。",
      answer: "$2$",
      hint: "用隐函数求导公式 $z_x=-F'_x/F'_z,\\;z_y=-F'_y/F'_z$，分母正好相同！",
      solution: "令 $F(x,y,z)=e^{2x-3z}+2y-z=0$，则：$$F'_x = 2e^{2x-3z},\\quad F'_y = 2,\\quad F'_z = -3e^{2x-3z}-1.$$故：$$3\\frac{\\partial z}{\\partial x}+\\frac{\\partial z}{\\partial y} = -\\frac{3F'_x+F'_y}{F'_z} = -\\frac{6e^{2x-3z}+2}{-3e^{2x-3z}-1} = 2.$$",
      keyPoint: "遇到 $a z_x + b z_y$ 先合并分子 $-(aF'_x+bF'_y)/F'_z$，往往瞬间和分母约掉！"
    },
    {
      id: 222, sec: 2, typeId: 209, page: 71, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "设函数 $z=z(x,y)$ 由方程 $\\ln z+e^{z-1}=xy$ 确定，则 $\\left.\\dfrac{\\partial z}{\\partial x}\\right|_{(2,\\frac{1}{2})}=$ ______。",
      answer: "$\\dfrac{1}{4}$",
      hint: "先代 $x=2, y=\\frac{1}{2}$ 看出 $z=1$，再用公式 $-F'_x/F'_z$。",
      solution: "将 $x=2, y=\\frac{1}{2}$ 代入方程得 $\\ln z+e^{z-1}=1$，易知 $z=1$。<br>令 $F=\\ln z+e^{z-1}-xy=0$，则 $F'_x=-y$，$F'_z=\\dfrac{1}{z}+e^{z-1}$。<br>代入 $(2,\\frac{1}{2},1)$：$$\\left.\\frac{\\partial z}{\\partial x}\\right|_{(2,\\frac{1}{2})} = -\\frac{-\\frac{1}{2}}{1+1} = \\frac{1}{4}.$$",
      keyPoint: "第一步永远别忘了先求点坐标对应的 $z_0$！"
    },
    {
      id: 223, sec: 2, typeId: 209, page: 71, kind: "fill", diff: 2, tags: [],
      prompt: "设函数 $z=z(x,y)$ 由方程 $(x+1)z+y\\ln z-\\arctan(2xy)=1$ 确定，则 $\\left.\\dfrac{\\partial z}{\\partial x}\\right|_{(0,2)}=$ ______。",
      answer: "$1$",
      hint: "代 $x=0, y=2$ 得 $z+2\\ln z=1 \\Rightarrow z=1$。",
      solution: "将 $x=0, y=2$ 代入原方程得 $z+2\\ln z=1$，解得 $z=1$（因左端严格递增，解唯一）。<br>令 $F=(x+1)z+y\\ln z-\\arctan(2xy)-1=0$，则：$$F'_x = z - \\frac{2y}{1+4x^2y^2},\\qquad F'_z = (x+1)+\\frac{y}{z}.$$代入 $(0,2,1)$ 得 $F'_x = 1-4 = -3$，$F'_z = 1+2 = 3$，故 $\\left.\\dfrac{\\partial z}{\\partial x}\\right|_{(0,2)} = -\\dfrac{-3}{3} = 1$。",
      keyPoint: "隐函数求具体点偏导：先算 $z_0$，再算 $F'_x, F'_z$ 的数值，最后相除加负号！"
    },
    {
      id: 224, sec: 2, typeId: 209, page: 71, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "设函数 $z=z(x,y)$ 由方程 $e^z+xz=2x-y$ 确定，则 $\\left.\\dfrac{\\partial^2 z}{\\partial x^2}\\right|_{(1,1)}=$ ______。",
      answer: "$-\\dfrac{3}{2}$",
      hint: "对 $x$ 连续求两次偏导，边求导边代数值 $x=1, y=1, z=0, z_x=1$！",
      solution: "代入 $x=1, y=1$ 得 $e^z+z=1 \\implies z=0$。<br>方程两边对 $x$ 求偏导：$e^z z_x + z + x z_x = 2$。代入 $x=1, z=0$ 得 $2z_x=2 \\implies z_x(1,1)=1$。<br>再对 $x$ 求偏导：$e^z(z_x)^2 + e^z z_{xx} + 2z_x + xz_{xx} = 0$。<br>代入 $x=1, z=0, z_x=1$ 得 $1 + z_{xx} + 2 + z_{xx} = 0 \\implies z_{xx}(1,1) = -\\dfrac{3}{2}$。",
      keyPoint: "二阶隐函数偏导数值计算：求完一次就立刻把数代进去，别拖着大公式再求导！"
    },
    {
      id: 225, sec: 2, typeId: 209, page: 71, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "设 $z=z(x,y)$ 是由 $F(x+mz,y+nz)=0$ 确定的函数，求 $\\dfrac{\\partial z}{\\partial y}$。",
      answer: "$-\\dfrac{F'_2}{mF'_1+nF'_2}$",
      hint: "直接对方程两边关于 $y$ 用链式法则求导，再解出 $\\dfrac{\\partial z}{\\partial y}$。",
      solution: "方程两边对 $y$ 求偏导：$$F'_1\\cdot m\\frac{\\partial z}{\\partial y} + F'_2\\cdot\\left(1+n\\frac{\\partial z}{\\partial y}\\right) = 0.$$整理得 $(mF'_1+nF'_2)\\dfrac{\\partial z}{\\partial y}=-F'_2$，故（当 $mF'_1+nF'_2\\neq 0$ 时）：$$\\frac{\\partial z}{\\partial y} = -\\frac{F'_2}{mF'_1+nF'_2}.$$",
      keyPoint: "也可以设 $G(x,y,z)=F(x+mz,y+nz)$ 后套 $-G'_y/G'_z$，结果完全一样。"
    },
    {
      id: 226, sec: 2, typeId: 209, page: 71, kind: "solve", diff: 2, tags: ["经典母题"],
      prompt: "设函数 $z=z(x,y)$ 由方程 $x^2+y^2+z^2=yf\\!\\left(\\dfrac{z}{y}\\right)$ 确定，其中 $f(u)$ 可导，证明：$(x^2-y^2-z^2)\\dfrac{\\partial z}{\\partial x}+2xy\\dfrac{\\partial z}{\\partial y}=2xz$。",
      answer: "证明见解析",
      hint: "用隐函数求导公式算 $z_x, z_y$，再用原方程消去单独的 $f(z/y)$！",
      solution: "令 $F(x,y,z)=x^2+y^2+z^2-yf\\!\\left(\\dfrac{z}{y}\\right)=0$，则：$$F'_x = 2x,\\qquad F'_y = 2y - f\\!\\left(\\frac{z}{y}\\right) + \\frac{z}{y}f'\\!\\left(\\frac{z}{y}\\right),\\qquad F'_z = 2z - f'\\!\\left(\\frac{z}{y}\\right).$$由原方程得 $f\\!\\left(\\dfrac{z}{y}\\right) = \\dfrac{x^2+y^2+z^2}{y}$，代入 $F'_y$ 得 $F'_y = \\dfrac{y^2-x^2-z^2}{y} + \\dfrac{z}{y}f'$。<br>于是：$$\\begin{aligned}\\text{LHS} &= -\\frac{(x^2-y^2-z^2)F'_x + 2xyF'_y}{F'_z} \\\\ &= -\\frac{2x(x^2-y^2-z^2)+2x(y^2-x^2-z^2)+2xzf'}{2z-f'} \\\\ &= -\\frac{-4xz^2+2xzf'}{2z-f'} = \\frac{2xz(2z-f')}{2z-f'} = 2xz = \\text{RHS}.\\end{aligned}$$得证。",
      keyPoint: "抽象隐函数恒等式证明题，灵魂就是“把原方程反解出的 $f$ 再代回偏导数里消元”！"
    },
    {
      id: 227, sec: 2, typeId: 209, page: 71, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设 $z=z(x,y)$ 是由 $z+e^x-y\\ln(1+z^2)=0$ 确定，求 $\\left.\\left(\\dfrac{\\partial^2 z}{\\partial x^2}+\\dfrac{\\partial^2 z}{\\partial y^2}\\right)\\right|_{(0,0)}$。",
      answer: "$-1-2\\ln 2$",
      hint: "先代 $(0,0)$ 得 $z(0,0)=-1$；再分别对 $x$ 和 $y$ 求一次、二次偏导并代入。",
      solution: "代 $(0,0)$ 得 $z+1=0 \\implies z(0,0)=-1$。<br>① 对 $x$ 求导：$z_x+e^x-\\dfrac{2yz}{1+z^2}z_x=0$。代 $(0,0,-1)$ 得 $z_x(0,0)=-1$。<br>再对 $x$ 求导：$z_{xx}+e^x-2y\\cdot\\dfrac{\\partial}{\\partial x}\\!\\left(\\dfrac{zz_x}{1+z^2}\\right)=0$。代 $(0,0,-1)$（因 $y=0$，后面整项归零！）得 $z_{xx}(0,0)+1=0 \\implies z_{xx}(0,0)=-1$。<br>② 对 $y$ 求导：$z_y-\\ln(1+z^2)-\\dfrac{2yz}{1+z^2}z_y=0$。代 $(0,0,-1)$ 得 $z_y(0,0)=\\ln 2$。<br>再对 $y$ 求导：$z_{yy}-\\dfrac{4zz_y}{1+z^2}-2y\\cdot\\dfrac{\\partial}{\\partial y}\\!\\left(\\dfrac{zz_y}{1+z^2}\\right)=0$。代 $(0,0,-1)$ 得 $z_{yy}-\\dfrac{4(-1)\\ln 2}{2}=0 \\implies z_{yy}(0,0)=-2\\ln 2$。<br>综上：$\\left.(z_{xx}+z_{yy})\\right|_{(0,0)} = -1-2\\ln 2$。",
      keyPoint: "看到因子 $y$ 时千万别急着展开后面复杂的商求导，代 $y=0$ 后它直接全变成 $0$！"
    },

    // ===== 题型 45 (typeId: 210)：求多元隐函数的全微分 [228]–[230] =====
    {
      id: 228, sec: 2, typeId: 210, page: 71, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "设函数 $z=z(x,y)$ 由方程 $e^z+xyz+x+\\cos x=2$ 确定，则 $\\left.\\mathrm{d}z\\right|_{(0,1)}=$ ______。",
      answer: "$-\\mathrm{d}x$",
      hint: "先代 $(0,1)$ 算出 $z=0$，再直接对方程两边取全微分 $\\mathrm{d}$！",
      solution: "代 $x=0, y=1$ 得 $e^z+0+0+1=2 \\implies z=0$。<br>两边直接取全微分：$$e^z\\,\\mathrm{d}z + yz\\,\\mathrm{d}x + xz\\,\\mathrm{d}y + xy\\,\\mathrm{d}z + (1-\\sin x)\\,\\mathrm{d}x = 0.$$代入 $(0,1,0)$ 得 $\\mathrm{d}z + \\mathrm{d}x = 0 \\implies \\left.\\mathrm{d}z\\right|_{(0,1)} = -\\mathrm{d}x$。",
      keyPoint: "直接微分法求具体点 $\\mathrm{d}z$，不用分别算两个分数，又快又不易出错！"
    },
    {
      id: 229, sec: 2, typeId: 210, page: 72, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "设函数 $z=z(x,y)$ 由方程 $e^{x+2y+3z}+xyz=1$ 确定，则 $\\left.\\mathrm{d}z\\right|_{(0,0)}=$ ______。",
      answer: "$-\\dfrac{1}{3}\\,\\mathrm{d}x-\\dfrac{2}{3}\\,\\mathrm{d}y$",
      hint: "代 $(0,0)$ 得 $z=0$，两边直接取全微分后 $xyz$ 项全为 $0$！",
      solution: "代 $(0,0)$ 得 $e^{3z}=1 \\implies z=0$。<br>两边取全微分：$$e^{x+2y+3z}(\\mathrm{d}x+2\\,\\mathrm{d}y+3\\,\\mathrm{d}z) + yz\\,\\mathrm{d}x + xz\\,\\mathrm{d}y + xy\\,\\mathrm{d}z = 0.$$代入 $(0,0,0)$ 得 $\\mathrm{d}x+2\\,\\mathrm{d}y+3\\,\\mathrm{d}z=0 \\implies \\left.\\mathrm{d}z\\right|_{(0,0)}=-\\dfrac{1}{3}\\,\\mathrm{d}x-\\dfrac{2}{3}\\,\\mathrm{d}y$。",
      keyPoint: "多项乘积 $xyz$ 在 $(0,0,0)$ 处微分全归零，直接秒杀！"
    },
    {
      id: 230, sec: 2, typeId: 210, page: 72, kind: "fill", diff: 2, tags: ["技巧题"],
      prompt: "设函数 $f(u,v)$ 可微，$z=z(x,y)$ 由方程 $(x+1)z-y^2=x^2 f(x-z,y)$ 确定，则 $\\left.\\mathrm{d}z\\right|_{(0,1)}=$ ______。",
      answer: "$-\\mathrm{d}x+2\\,\\mathrm{d}y$",
      hint: "别被抽象的 $f(x-z,y)$ 吓到！两边直接取全微分后，因为前面乘了 $x^2$，代 $x=0$ 它整个消失！",
      solution: "代 $x=0, y=1$ 得 $z-1=0 \\implies z=1$。<br>方程两边取全微分：$$z\\,\\mathrm{d}x+(x+1)\\,\\mathrm{d}z-2y\\,\\mathrm{d}y = 2xf(x-z,y)\\,\\mathrm{d}x + x^2\\,\\mathrm{d}f(x-z,y).$$代入 $x=0,\\;y=1,\\;z=1$（右端两项均含因子 $x$ 而全为 $0$！）：$$\\mathrm{d}x+\\mathrm{d}z-2\\,\\mathrm{d}y = 0 \\implies \\left.\\mathrm{d}z\\right|_{(0,1)} = -\\mathrm{d}x+2\\,\\mathrm{d}y.$$",
      keyPoint: "抽象函数只要外面乘了 $x^2$ 且在 $x=0$ 处求一阶微分，就根本不用展开它！"
    },

    // ===== 题型 46 (typeId: 211)：极值点的判定 [231]–[238] =====
    {
      id: 231, sec: 2, typeId: 211, page: 73, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "$f(x,y)$ 在点 $(x_0,y_0)$ 处有一阶、二阶偏导数，且取得极小值，则下列成立的是（　）。",
      options: [
        { key: "A", text: "$f'_x(x_0,y_0)=f'_y(x_0,y_0)=0$" },
        { key: "B", text: "$f(x_0,y_0)=0$" },
        { key: "C", text: "$f''_{xx}\\cdot f''_{yy}-(f''_{xy})^2\\gt 0,\\;f''_{xx}\\gt 0$" },
        { key: "D", text: "$f''_{xx}\\cdot f''_{yy}-(f''_{xy})^2\\gt 0,\\;f''_{xx}\\lt 0$" }
      ],
      answer: "A",
      hint: "注意区分“必要条件”和“充分条件”！取极小值时 $AC-B^2$ 也有可能等于 $0$！",
      solution: "C 是极小值的**充分条件**而非必要条件（例如 $f(x,y)=x^4+y^4$ 在 $(0,0)$ 取得极小值，但 $AC-B^2=0$！）。而一阶偏导存在时，取得极值的**必要条件**是 $f'_x(x_0,y_0)=f'_y(x_0,y_0)=0$，必定成立。故选 **A**。",
      keyPoint: "极小值反例 $x^4+y^4$：永远记住 $AC-B^2\\gt 0, A\\gt 0$ 只是充分条件！"
    },
    {
      id: 232, sec: 2, typeId: 211, page: 73, kind: "mcq", diff: 1, tags: [],
      prompt: "设可微函数 $f(x,y)$ 在点 $(x_0,y_0)$ 处取得极小值，则下列结论正确的是（　）。",
      options: [
        { key: "A", text: "$f(x_0,y)$ 在 $y=y_0$ 处的导数大于零" },
        { key: "B", text: "$f(x_0,y)$ 在 $y=y_0$ 处的导数等于零" },
        { key: "C", text: "$f(x_0,y)$ 在 $y=y_0$ 处的导数小于零" },
        { key: "D", text: "$f(x_0,y)$ 在 $y=y_0$ 处的导数不存在" }
      ],
      answer: "B",
      hint: "$f(x_0,y)$ 在 $y=y_0$ 处的导数就是偏导数 $f'_y(x_0,y_0)$！",
      solution: "因 $f(x,y)$ 可微且在 $(x_0,y_0)$ 取得极值，由必要条件知 $f'_y(x_0,y_0)=0$，即一元函数 $f(x_0,y)$ 在 $y=y_0$ 处的导数等于 $0$，故选 **B**。",
      keyPoint: "换个说法考 $f'_y(x_0,y_0)=0$，别被表述绕晕。"
    },
    {
      id: 233, sec: 2, typeId: 211, page: 73, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "设函数 $z=f(x,y)$ 的全微分为 $\\mathrm{d}z=x\\,\\mathrm{d}x+y\\,\\mathrm{d}y$，则点 $(0,0)$（　）。",
      options: [
        { key: "A", text: "不是 $f(x,y)$ 的连续点" },
        { key: "B", text: "不是 $f(x,y)$ 的极值点" },
        { key: "C", text: "是 $f(x,y)$ 的极大值点" },
        { key: "D", text: "是 $f(x,y)$ 的极小值点" }
      ],
      answer: "D",
      hint: "由全微分读出 $f'_x=x,\\;f'_y=y$，可直接算 $A,B,C$（或积分看出 $f=\\frac{1}{2}(x^2+y^2)+C$）！",
      solution: "由 $\\mathrm{d}z=x\\,\\mathrm{d}x+y\\,\\mathrm{d}y$ 知 $f'_x=x,\\;f'_y=y$。在 $(0,0)$ 处 $f'_x=f'_y=0$（驻点），且 $A=f''_{xx}=1,\\;B=f''_{xy}=0,\\;C=f''_{yy}=1$。因 $AC-B^2=1\\gt 0$ 且 $A=1\\gt 0$，故 $(0,0)$ 是**极小值点**，选 **D**。",
      keyPoint: "直接积出 $f(x,y)=\\frac{1}{2}(x^2+y^2)+C$ 更直观：开口向上的旋转抛物面！"
    },
    {
      id: 234, sec: 2, typeId: 211, page: 73, kind: "mcq", diff: 1, tags: [],
      prompt: "设 $z=e^{2x}(x+y^2+2y)$，则点 $\\left(\\dfrac{1}{2},-1\\right)$ 是该函数的（　）。",
      options: [
        { key: "A", text: "驻点，但不是极值点" },
        { key: "B", text: "驻点，且是极小值点" },
        { key: "C", text: "驻点，且是极大值点" },
        { key: "D", text: "驻点，偏导数不存在的点" }
      ],
      answer: "B",
      hint: "直接求出一阶、二阶偏导数并代入 $\\left(\\frac{1}{2},-1\\right)$ 算 $AC-B^2$。",
      solution: "$z_x = e^{2x}(2x+2y^2+4y+1)$，$z_y = e^{2x}(2y+2)$。代入 $\\left(\\frac{1}{2},-1\\right)$ 得 $z_x=0,\\;z_y=0$（确为驻点）。<br>二阶偏导：$z_{xx}=e^{2x}(4x+4y^2+8y+4)$，$z_{xy}=2e^{2x}(2y+2)$，$z_{yy}=2e^{2x}$。<br>代入 $\\left(\\frac{1}{2},-1\\right)$ 得 $A=2e,\\;B=0,\\;C=2e$。因 $AC-B^2=4e^2\\gt 0$ 且 $A=2e\\gt 0$，故为**极小值点**，选 **B**。",
      keyPoint: "注意求 $z_x$ 时 $e^{2x}$ 求导多出一个系数 $2$，别漏乘！"
    },
    {
      id: 235, sec: 2, typeId: 211, page: 73, kind: "mcq", diff: 2, tags: ["高频必考"],
      prompt: "设函数 $f(x),g(x)$ 均有二阶连续导数，满足 $f(0)\\gt 0,\\;g(0)\\lt 0$，且 $f'(0)=g'(0)=0$，则函数 $z=f(x)g(y)$ 在点 $(0,0)$ 处取得极小值的一个充分条件是（　）。",
      options: [
        { key: "A", text: "$f''(0)\\lt 0,\\;g''(0)\\gt 0$" },
        { key: "B", text: "$f''(0)\\lt 0,\\;g''(0)\\lt 0$" },
        { key: "C", text: "$f''(0)\\gt 0,\\;g''(0)\\gt 0$" },
        { key: "D", text: "$f''(0)\\gt 0,\\;g''(0)\\lt 0$" }
      ],
      answer: "A",
      hint: "极小值的充分条件是 $A\\gt 0,\\;C\\gt 0$（因为本题 $B=0$），注意 $f(0)\\gt 0$ 而 $g(0)\\lt 0$！",
      solution: "在 $(0,0)$ 处：$z_x=f'(0)g(0)=0,\\;z_y=f(0)g'(0)=0$。<br>二阶偏导：$A=f''(0)g(0)$，$B=f'(0)g'(0)=0$，$C=f(0)g''(0)$。<br>极小值的充分条件为 $AC-B^2=AC\\gt 0$ 且 $A\\gt 0$，等价于 $A\\gt 0$ 且 $C\\gt 0$。<br>因 $g(0)\\lt 0$，故 $A\\gt 0 \\iff f''(0)\\lt 0$；因 $f(0)\\gt 0$，故 $C\\gt 0 \\iff g''(0)\\gt 0$。选 **A**。",
      keyPoint: "分离变量型 $z=f(x)g(y)$ 的混合偏导在驻点处必为 $0$，极小值等价于 $A\\gt 0$ 且 $C\\gt 0$！"
    },
    {
      id: 236, sec: 2, typeId: 211, page: 73, kind: "mcq", diff: 2, tags: ["技巧题"],
      prompt: "若 $\\displaystyle\\int_{-\\pi}^{\\pi}(x-a_1\\cos x-b_1\\sin x)^2\\,\\mathrm{d}x=\\min\\limits_{a,b\\in\\mathbf{R}}\\left\\{\\int_{-\\pi}^{\\pi}(x-a\\cos x-b\\sin x)^2\\,\\mathrm{d}x\\right\\}$，则 $a_1\\cos x+b_1\\sin x=$（　）。",
      options: [
        { key: "A", text: "$2\\sin x$" },
        { key: "B", text: "$2\\cos x$" },
        { key: "C", text: "$2\\pi\\sin x$" },
        { key: "D", text: "$2\\pi\\cos x$" }
      ],
      answer: "A",
      hint: "把积分看成二元函数 $F(a,b)$，求偏导令 $F'_a=0,\\;F'_b=0$（利用奇偶性和正交性瞬间算出）！",
      solution: "记 $F(a,b)=\\displaystyle\\int_{-\\pi}^{\\pi}(x-a\\cos x-b\\sin x)^2\\,\\mathrm{d}x$，在最小值点满足：$$F'_a = -2\\int_{-\\pi}^{\\pi}(x-a_1\\cos x-b_1\\sin x)\\cos x\\,\\mathrm{d}x = 0,$$$$F'_b = -2\\int_{-\\pi}^{\\pi}(x-a_1\\cos x-b_1\\sin x)\\sin x\\,\\mathrm{d}x = 0.$$利用对称区间奇偶性与三角函数正交性：$\\int_{-\\pi}^{\\pi}x\\cos x\\,\\mathrm{d}x=0$，$\\int_{-\\pi}^{\\pi}\\cos x\\sin x\\,\\mathrm{d}x=0$，得 $a_1\\pi=0 \\implies a_1=0$；<br>又 $\\int_{-\\pi}^{\\pi}x\\sin x\\,\\mathrm{d}x=2\\pi$，$\\int_{-\\pi}^{\\pi}\\sin^2 x\\,\\mathrm{d}x=\\pi$，得 $b_1\\pi=2\\pi \\implies b_1=2$。<br>故 $a_1\\cos x+b_1\\sin x=2\\sin x$，选 **A**。",
      keyPoint: "其实就是傅里叶级数的最佳平方逼近性质：系数正好等于傅里叶系数！"
    },
    {
      id: 237, sec: 2, typeId: 211, page: 73, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "二元函数 $z=xy(3-x-y)$ 的极值点是（　）。",
      options: [
        { key: "A", text: "$(0,0)$" },
        { key: "B", text: "$(0,3)$" },
        { key: "C", text: "$(3,0)$" },
        { key: "D", text: "$(1,1)$" }
      ],
      answer: "D",
      hint: "把四个选项直接代进 $AC-B^2$ 验证，$(1,1)$ 处为正而其余三点全为负！",
      solution: "$z_x = y(3-2x-y)=0$，$z_y = x(3-x-2y)=0$，四个驻点正好是 $(0,0),(0,3),(3,0),(1,1)$。<br>二阶偏导：$A=-2y,\\;B=3-2x-2y,\\;C=-2x$。<br>在 $(0,0),(0,3),(3,0)$ 处都有 $AC=0,\\;B=\\pm 3 \\implies AC-B^2=-9\\lt 0$（均不是极值点）；<br>在 $(1,1)$ 处：$A=-2,\\;B=-1,\\;C=-2 \\implies AC-B^2=4-1=3\\gt 0$（极大值点）。故选 **D**。",
      keyPoint: "四个选项都是驻点时，直接验算 $AC-B^2$ 即可秒杀！"
    },
    {
      id: 238, sec: 2, typeId: 211, page: 74, kind: "fill", diff: 1, tags: [],
      prompt: "函数 $f(x,y)=2x^3-9x^2-6y^4+12x+24y$ 的极值点是 ______。",
      answer: "$(1,1)$",
      hint: "$x$ 和 $y$ 完全分离！各自求驻点，再保证二阶导数同号！",
      solution: "令 $f_x = 6(x-1)(x-2)=0 \\implies x=1$ 或 $x=2$；<br>令 $f_y = -24(y^3-1)=0 \\implies y=1$。<br>得驻点 $(1,1)$ 与 $(2,1)$。二阶偏导：$A=12x-18,\\;B=0,\\;C=-72y^2$。<br>• 在 $(1,1)$：$A=-6, C=-72 \\implies AC-B^2=432\\gt 0$，是极大值点；<br>• 在 $(2,1)$：$A=6, C=-72 \\implies AC-B^2=-432\\lt 0$，不是极值点。<br>故唯一极值点为 $(1,1)$。",
      keyPoint: "变量分离型函数只要 $A$ 与 $C$ 异号就一定是鞍点，不能算极值点。"
    },

    // ===== 题型 47 (typeId: 212)：求多元函数的无条件极值 [239]–[245] =====
    {
      id: 239, sec: 2, typeId: 212, page: 74, kind: "solve", diff: 1, tags: ["高频必考", "经典母题"],
      prompt: "求函数 $z=3axy-x^3-y^3\\,(a\\gt 0)$ 的极值。",
      answer: "在 $(a,a)$ 处取得极大值 $a^3$",
      hint: "求驻点得 $(0,0)$ 和 $(a,a)$，分别计算 $AC-B^2$ 即可。",
      solution: "解驻点方程组 $\\begin{cases} z_x = 3ay-3x^2=0, \\\\ z_y = 3ax-3y^2=0, \\end{cases}$ 得驻点 $(0,0)$ 和 $(a,a)$。<br>二阶偏导：$A=-6x,\\;B=3a,\\;C=-6y$。<br>• 在 $(0,0)$：$AC-B^2=-9a^2\\lt 0$，无极值；<br>• 在 $(a,a)$：$A=-6a\\lt 0,\\;AC-B^2=36a^2-9a^2=27a^2\\gt 0$，故在 $(a,a)$ 处取得**极大值 $z(a,a)=a^3$**。",
      keyPoint: "高数教材第一道无条件极值母题，必须滚瓜烂熟！"
    },
    {
      id: 240, sec: 2, typeId: 212, page: 74, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "求函数 $f(x,y)=x^3+8y^3-xy$ 的极值。",
      answer: "在 $\\left(\\dfrac{1}{6},\\dfrac{1}{12}\\right)$ 处取得极小值 $-\\dfrac{1}{216}$",
      hint: "与题 [239] 完全同构！注意 $y$ 前面系数是 $8$，解方程时细心算。",
      solution: "解 $\\begin{cases} f_x = 3x^2-y=0, \\\\ f_y = 24y^2-x=0, \\end{cases}$ 得 $y=3x^2$ 代入第二式：$216x^4-x=0 \\implies x(6x-1)(\\cdots)=0$，实数驻点为 $(0,0)$ 和 $\\left(\\frac{1}{6},\\frac{1}{12}\\right)$。<br>二阶偏导：$A=6x,\\;B=-1,\\;C=48y$。<br>• 在 $(0,0)$：$AC-B^2=-1\\lt 0$，无极值；<br>• 在 $\\left(\\frac{1}{6},\\frac{1}{12}\\right)$：$A=1\\gt 0,\\;C=4,\\;AC-B^2=3\\gt 0$，故取得**极小值 $f\\!\\left(\\frac{1}{6},\\frac{1}{12}\\right)=-\\dfrac{1}{216}$**。",
      keyPoint: "注意题目问“极值”，必须算出函数值 $-\\frac{1}{216}$，不要只停在驻点坐标！"
    },
    {
      id: 241, sec: 2, typeId: 212, page: 74, kind: "solve", diff: 3, tags: ["易错陷阱", "技巧题"],
      prompt: "求函数 $f(x,y)=(y-x^2)(y-x^3)$ 的极值。",
      answer: "在 $\\left(\\dfrac{2}{3},\\dfrac{10}{27}\\right)$ 处取得极小值 $-\\dfrac{4}{729}$",
      hint: "驻点 $(0,0)$ 处 $AC-B^2=0$，需用正负号判定：分别看 $y=2x^2$ 和 $y=\\frac{x^2+x^3}{2}$！",
      solution: "展开得 $f(x,y)=y^2-(x^2+x^3)y+x^5$。解驻点方程：$$\\begin{cases} f_x = -(2x+3x^2)y+5x^4=0, \\\\ f_y = 2y-(x^2+x^3)=0, \\end{cases}$$由第二式得 $y=\\frac{1}{2}(x^2+x^3)$ 代入第一式整理得：$$x^3(x-1)(3x-2)=0 \\implies x=0,\\;1,\\;\\frac{2}{3}.$$得三个驻点：$(0,0),\\;(1,1),\\;\\left(\\frac{2}{3},\\frac{10}{27}\\right)$。<br>二阶偏导：$A=-2(1+3x)y+20x^3,\\;B=-2x-3x^2,\\;C=2$。<br>• 在 $(0,0)$：$A=0,B=0,C=2 \\implies AC-B^2=0$。但当 $x\\gt 0$ 充分小时，沿 $y=2x^2$ 有 $f\\gt 0$，沿 $y=\\frac{x^2+x^3}{2}$ 有 $f\\lt 0$，故 $(0,0)$ **不是极值点**；<br>• 在 $(1,1)$：$A=12,B=-5,C=2 \\implies AC-B^2=-1\\lt 0$，**不是极值点**；<br>• 在 $\\left(\\frac{2}{3},\\frac{10}{27}\\right)$：$A=\\frac{100}{27}\\gt 0,\\;B=-\\frac{8}{3},\\;C=2 \\implies AC-B^2=\\frac{8}{27}\\gt 0$，故取得**极小值 $f\\!\\left(\\frac{2}{3},\\frac{10}{27}\\right)=-\\dfrac{4}{729}$**。",
      keyPoint: "当 $AC-B^2=0$ 时，只要能在任意小邻域内找到一点 $f\\gt f_0$ 和一点 $f\\lt f_0$，就能一锤定音不是极值！"
    },
    {
      id: 242, sec: 2, typeId: 212, page: 74, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "求函数 $f(x,y)=xe^{\\cos y}+\\dfrac{x^2}{2}$ 的极值。",
      answer: "在 $(-e,2k\\pi)\\,(k\\in\\mathbf{Z})$ 处取得极小值 $-\\dfrac{e^2}{2}$",
      hint: "由 $f_x=0$ 得 $x=-e^{\\cos y}\\neq 0$，代入 $f_y=0$ 得 $\\sin y=0 \\implies y=k\\pi$，要分 $k$ 为偶数与奇数讨论！",
      solution: "驻点方程组：$$\\begin{cases} f_x = e^{\\cos y}+x=0, \\\\ f_y = -xe^{\\cos y}\\sin y=0. \\end{cases}$$因 $x=-e^{\\cos y}\\lt 0$ 恒非零，第二式等价于 $\\sin y=0 \\implies y=k\\pi\\,(k\\in\\mathbf{Z})$。<br>二阶偏导：$A=1,\\;B=-e^{\\cos y}\\sin y,\\;C=xe^{\\cos y}(\\sin^2 y-\\cos y)$。<br>在驻点处 $B=0,\\;C=e^{2\\cos y}\\cos y$：<br>• 当 $k$ 为**偶数**（$y=2m\\pi,\\,\\cos y=1$）：驻点 $(-e,2m\\pi)$，$A=1\\gt 0,\\;C=e^2\\gt 0 \\implies AC-B^2=e^2\\gt 0$，取得**极小值 $-\\dfrac{e^2}{2}$**；<br>• 当 $k$ 为**奇数**（$y=(2m+1)\\pi,\\,\\cos y=-1$）：$A=1,\\;C=-e^{-2} \\implies AC-B^2=-e^{-2}\\lt 0$，无极值。",
      keyPoint: "三角函数驻点有无穷多个，一定要用 $k\\in\\mathbf{Z}$ 并区分 $2m\\pi$ 与 $(2m+1)\\pi$！"
    },
    {
      id: 243, sec: 2, typeId: 212, page: 74, kind: "solve", diff: 2, tags: ["易错陷阱"],
      prompt: "求函数 $f(x,y)=2\\ln|x|+\\dfrac{(x-1)^2+y^2}{2x^2}$ 的极值。",
      answer: "在 $\\left(\\dfrac{1}{2},0\\right)$ 处取得极小值 $\\dfrac{1}{2}-2\\ln 2$；在 $(-1,0)$ 处取得极小值 $2$",
      hint: "千万别漏掉负半平面 $x\\lt 0$ 的驻点 $(-1,0)$！（对任意 $x\\neq 0$，都满足 $(\\ln|x|)'=\\frac{1}{x}$。）",
      solution: "函数定义域为 $x\\neq 0$，且可化简为 $f(x,y)=2\\ln|x|+\\dfrac{1}{2}-\\dfrac{1}{x}+\\dfrac{1+y^2}{2x^2}$。<br>解驻点方程组：$$\\begin{cases} f_x = \\dfrac{2}{x}+\\dfrac{1}{x^2}-\\dfrac{1+y^2}{x^3} = 0, \\\\ f_y = \\dfrac{y}{x^2} = 0, \\end{cases}$$由第二式得 $y=0$，代入第一式得 $2x^2+x-1=0 \\implies (2x-1)(x+1)=0 \\implies x=\\frac{1}{2}$ 或 $x=-1$。<br>二阶偏导：$A=-\\dfrac{2}{x^2}-\\dfrac{2}{x^3}+\\dfrac{3(1+y^2)}{x^4},\\;B=-\\dfrac{2y}{x^3},\\;C=\\dfrac{1}{x^2}$。<br>• 在 $\\left(\\frac{1}{2},0\\right)$：$A=24\\gt 0,B=0,C=4 \\implies AC-B^2=96\\gt 0$，**极小值 $\\dfrac{1}{2}-2\\ln 2$**；<br>• 在 $(-1,0)$：$A=3\\gt 0,B=0,C=1 \\implies AC-B^2=3\\gt 0$，**极小值 $2$**。",
      keyPoint: "看到 $\\ln|x|$ 要记住其定义域包含 $x\\lt 0$，解出 $x=-1$ 千万不能随手舍去！"
    },
    {
      id: 244, sec: 2, typeId: 212, page: 74, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "已知函数 $f(x,y)$ 满足 $f''_{xy}(x,y)=2(y+1)e^x$，$f'_x(x,0)=(x+1)e^x$，$f(0,y)=y^2+2y$，求 $f(x,y)$ 的极值。",
      answer: "在 $(0,-1)$ 处取得极小值 $-1$",
      hint: "依次对 $y$ 和 $x$ 积分并代入两个初始条件，先还原出 $f(x,y)=(x+y^2+2y)e^x$！",
      solution: "① 对 $y$ 积分：$f'_x(x,y)=(y^2+2y)e^x+\\varphi(x)$。代 $y=0$ 得 $\\varphi(x)=(x+1)e^x$，故 $f'_x=(x+1+y^2+2y)e^x$。<br>② 对 $x$ 积分（$\\int(x+1)e^x\\mathrm{d}x=xe^x$）：$f(x,y)=(x+y^2+2y)e^x+\\psi(y)$。代 $x=0$ 得 $y^2+2y+\\psi(y)=y^2+2y \\implies \\psi(y)=0$。<br>故 $f(x,y)=(x+y^2+2y)e^x$。<br>③ 解驻点：$f_x=(x+1+y^2+2y)e^x=0$，$f_y=(2y+2)e^x=0$，得唯一驻点 $(0,-1)$。<br>④ 二阶偏导在 $(0,-1)$ 处：$A=1\\gt 0,\\;B=0,\\;C=2 \\implies AC-B^2=2\\gt 0$，故取得**极小值 $f(0,-1)=-1$**。",
      keyPoint: "还原表达式 + 求极值的经典综合大题，分步稳扎稳打就能拿满分！"
    },
    {
      id: 245, sec: 2, typeId: 212, page: 75, kind: "solve", diff: 3, tags: ["高频必考", "经典母题"],
      prompt: "已知可微函数 $f(u,v)$ 满足 $\\dfrac{\\partial f(u,v)}{\\partial u}-\\dfrac{\\partial f(u,v)}{\\partial v}=2(u-v)e^{-(u+v)}$ 且 $f(u,0)=u^2e^{-u}$。<br>(1) 记 $g(x,y)=f(x,y-x)$，求 $\\dfrac{\\partial g(x,y)}{\\partial x}$；<br>(2) 求 $f(u,v)$ 的表达式和极值。",
      answer: "(1) $2(2x-y)e^{-y}$；(2) $f(u,v)=(u^2+v^2)e^{-(u+v)}$，在 $(0,0)$ 处取得极小值 $0$",
      hint: "(1) 用链式法则算出 $g_x = f_u - f_v$，正好就是题目给的 PDE 左端！(2) 积分后代 $y=x$ 定出任意函数。",
      solution: "(1) 由链式法则：$$\\frac{\\partial g}{\\partial x} = f'_u(x,y-x) - f'_v(x,y-x) = 2[x-(y-x)]e^{-[x+(y-x)]} = 2(2x-y)e^{-y}.$$<br>(2) 对 $x$ 积分得 $g(x,y)=(2x^2-2xy)e^{-y}+\\varphi(y)$。令 $y=x$，由 $g(x,x)=f(x,0)=x^2e^{-x}$ 得 $\\varphi(x)=x^2e^{-x}$，故 $g(x,y)=(2x^2-2xy+y^2)e^{-y}$。<br>反代 $x=u,\\;y=u+v$ 得：$$f(u,v) = \\left[2u^2-2u(u+v)+(u+v)^2\\right]e^{-(u+v)} = (u^2+v^2)e^{-(u+v)}.$$求驻点：$f_u=(2u-u^2-v^2)e^{-(u+v)}=0,\\;f_v=(2v-u^2-v^2)e^{-(u+v)}=0$，得驻点 $(0,0)$ 和 $(1,1)$。<br>• 在 $(0,0)$：$A=2,B=0,C=2 \\implies AC-B^2=4\\gt 0,\\;A\\gt 0$，取得**极小值 $0$**；<br>• 在 $(1,1)$：$A=0,B=-2e^{-2},C=0 \\implies AC-B^2=-4e^{-4}\\lt 0$，无极值。",
      keyPoint: "（压轴好题）因为 $f(u,v)=(u^2+v^2)e^{-(u+v)}\\ge 0$ 恒成立且 $f(0,0)=0$，也能一眼验证 $(0,0)$ 确实是极小值点！"
    },

    // ===== 题型 48 (typeId: 213)：求二元隐函数的无条件极值 [246]–[247] =====
    {
      id: 246, sec: 2, typeId: 213, page: 75, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "设 $z=z(x,y)$ 是由方程 $x^2+y^2+z^2-2x+4y-6z-11=0$ 所确定的函数，求该函数的极值。",
      answer: "在 $(1,-2)$ 处取得极大值 $8$，在 $(1,-2)$ 处取得极小值 $-2$",
      hint: "既可以用隐函数求导法，也可以直接配成球面方程 $(x-1)^2+(y+2)^2+(z-3)^2=25$ 秒看最高点和最低点！",
      solution: "配方得球面方程：$$(x-1)^2+(y+2)^2+(z-3)^2 = 25.$$当且仅当 $x=1, y=-2$ 时，$z$ 达到极值（用隐函数求导同理：$F_x=2x-2=0,\\;F_y=2y+4=0$）。<br>代入得 $(z-3)^2=25 \\implies z=8$ 或 $z=-2$。<br>验证二阶偏导：$F_z=2z-6$，$F_{xx}=F_{yy}=2,\\;F_{xy}=0$：<br>• 当 $z=8$ 时，$F_z=10$，故 $A=C=-\\frac{2}{10}=-\\frac{1}{5}\\lt 0,\\;B=0 \\implies AC-B^2\\gt 0$，取得**极大值 $8$**；<br>• 当 $z=-2$ 时，$F_z=-10$，故 $A=C=\\frac{1}{5}\\gt 0,\\;B=0 \\implies AC-B^2\\gt 0$，取得**极小值 $-2$**。",
      keyPoint: "二元隐函数求极值在驻点处（$z_x=z_y=0$）有神级速算公式：$z_{xx}=-\\frac{F_{xx}}{F_z},\\;z_{xy}=-\\frac{F_{xy}}{F_z},\\;z_{yy}=-\\frac{F_{yy}}{F_z}$！"
    },
    {
      id: 247, sec: 2, typeId: 213, page: 75, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "已知函数 $z=z(x,y)$ 由方程 $(x^2+y^2)z+\\ln z+2(x+y+1)=0$ 确定，求 $z=z(x,y)$ 的极值。",
      answer: "在 $(-1,-1)$ 处取得极大值 $1$",
      hint: "由 $F_x=0, F_y=0$ 得 $x=y=-\\frac{1}{z}$，代回原方程解出 $z=1$！",
      solution: "令 $F=(x^2+y^2)z+\\ln z+2(x+y+1)=0$。驻点满足：$$\\begin{cases} F_x = 2xz+2=0 \\implies x=-\\dfrac{1}{z}, \\\\ F_y = 2yz+2=0 \\implies y=-\\dfrac{1}{z}. \\end{cases}$$代入原方程得：$$\\frac{2}{z}+\\ln z-\\frac{4}{z}+2=0 \\implies \\ln z + 2 - \\frac{2}{z} = 0.$$注意到左端在 $(0,+\\infty)$ 上严格递增且当 $z=1$ 时恰好为 $0$，故唯一解为 $z=1$，对应驻点 $(-1,-1)$。<br>在 $(-1,-1,1)$ 处：$F_z = x^2+y^2+\\frac{1}{z} = 3$，$F_{xx}=2z=2,\\;F_{xy}=0,\\;F_{yy}=2z=2$。<br>因驻点处 $z_x=z_y=0$，故 $A=-\\frac{F_{xx}}{F_z}=-\\frac{2}{3}\\lt 0,\\;B=0,\\;C=-\\frac{2}{3}$，$AC-B^2=\\frac{4}{9}\\gt 0$，函数在 $(-1,-1)$ 处取得**极大值 $1$**。",
      keyPoint: "用单调性说明 $\\ln z + 2 - \\frac{2}{z} = 0$ 只有唯一根 $z=1$，论证无懈可击！"
    },

    // ===== 题型 49 (typeId: 214)：利用条件极值求二元函数的最大(小)值 [248]–[254] =====
    {
      id: 248, sec: 2, typeId: 214, page: 75, kind: "solve", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "求 $f(x,y)=x^2-y^2+2$ 在椭圆域 $D=\\left\\{(x,y)\\;\\middle|\\;x^2+\\dfrac{y^2}{4}\\le 1\\right\\}$ 上的最大值和最小值。",
      answer: "最大值 $3$，最小值 $-2$",
      hint: "内部驻点 $(0,0)$ 得 $2$；边界用拉格朗日乘数法得 $(\\pm 1,0)$ 和 $(0,\\pm 2)$。",
      solution: "① 内部驻点：由 $f_x=2x=0,\\;f_y=-2y=0$ 得 $(0,0)\\in D$，$f(0,0)=2$。<br>② 边界条件极值：作 $L=x^2-y^2+2+\\lambda\\left(x^2+\\frac{y^2}{4}-1\\right)$，解 $L_x=2x(1+\\lambda)=0,\\;L_y=2y(\\frac{\\lambda}{4}-1)=0,\\;x^2+\\frac{y^2}{4}=1$ 得边界候选点：$(\\pm 1,0)$ 处 $f=3$，$(0,\\pm 2)$ 处 $f=-2$。<br>③ 比较得最大值 **$3$**，最小值 **$-2$**。",
      keyPoint: "也可直接代入边界 $x^2=1-\\frac{y^2}{4}$ 化为关于 $y^2\\in[0,4]$ 的一次函数 $3-\\frac{5}{4}y^2$ 秒算！"
    },
    {
      id: 249, sec: 2, typeId: 214, page: 76, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "将长为 $2\\,\\mathrm{m}$ 的铁丝分为三段，依次围成圆、正方形与正三角形。三个图形的面积之和是否存在最小值？若存在，求出最小值。",
      answer: "存在，最小值为 $\\dfrac{1}{\\pi+4+3\\sqrt{3}}\\,\\mathrm{m}^2$",
      hint: "设三段长为 $x,y,z$（$x+y+z=2$），分别用周长表达三个图形的面积！",
      solution: "设三段铁丝长分别为 $x,y,z\\gt 0$，满足 $x+y+z=2$。三个面积依次为 $\\frac{x^2}{4\\pi},\\;\\frac{y^2}{16},\\;\\frac{\\sqrt{3}z^2}{36}$，总面积：$$S(x,y,z) = \\frac{x^2}{4\\pi}+\\frac{y^2}{16}+\\frac{\\sqrt{3}z^2}{36}.$$作拉格朗日函数 $L=S+\\lambda(x+y+z-2)$，令偏导为零：$$\\frac{x}{2\\pi}=\\frac{y}{8}=\\frac{\\sqrt{3}z}{18}=-\\lambda.$$由等比性质：$$-\\lambda = \\frac{x+y+z}{2\\pi+8+6\\sqrt{3}} = \\frac{1}{\\pi+4+3\\sqrt{3}}.$$故唯一驻点在内部（$x=\\frac{2\\pi}{\\pi+4+3\\sqrt{3}},\\;y=\\frac{8}{\\pi+4+3\\sqrt{3}},\\;z=\\frac{6\\sqrt{3}}{\\pi+4+3\\sqrt{3}}$）。又由实际问题（或边界全用单段围成均更大）知必有最小值，即：$$S_{\\min} = \\frac{1}{2}(x+y+z)(-\\lambda) = \\frac{1}{\\pi+4+3\\sqrt{3}}\\,\\mathrm{m}^2.$$",
      keyPoint: "利用等比性质 $\\frac{a}{p}=\\frac{b}{q}=\\frac{c}{r}=\\frac{a+b+c}{p+q+r}$ 解对称拉格朗日方程组快到飞起！"
    },
    {
      id: 250, sec: 2, typeId: 214, page: 76, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "在椭圆 $x^2+4y^2=4$ 上求一点，使其到直线 $2x+3y-6=0$ 的距离最短。",
      answer: "点 $\\left(\\dfrac{8}{5},\\dfrac{3}{5}\\right)$（最短距离为 $\\dfrac{\\sqrt{13}}{13}$）",
      hint: "椭圆与直线不相交（可检验），所以只需最小化线性函数 $2x+3y-6$（或最大化 $2x+3y$）！",
      solution: "点 $(x,y)$ 到直线距离 $d=\\dfrac{|2x+3y-6|}{\\sqrt{13}}$。作 $L=(2x+3y-6)+\\lambda(x^2+4y^2-4)$，令偏导为 $0$：$$2+2\\lambda x=0,\\qquad 3+8\\lambda y=0,\\qquad x^2+4y^2=4.$$解得 $x=-\\frac{1}{\\lambda},\\;y=-\\frac{3}{8\\lambda}$，代入椭圆方程得 $\\frac{25}{16\\lambda^2}=4 \\implies \\lambda=\\pm\\frac{5}{8}$。<br>• $\\lambda=-\\frac{5}{8}$：得 $\\left(\\frac{8}{5},\\frac{3}{5}\\right)$，此时 $2x+3y-6=-1$，距离 $d=\\dfrac{1}{\\sqrt{13}}=\\dfrac{\\sqrt{13}}{13}$；<br>• $\\lambda=+\\frac{5}{8}$：得 $\\left(-\\frac{8}{5},-\\frac{3}{5}\\right)$，此时 $2x+3y-6=-11$，距离 $d=\\dfrac{11\\sqrt{13}}{13}$。<br>（因两极值同号，说明椭圆全在直线同侧，不相交！）故最近点为 **$\\left(\\dfrac{8}{5},\\dfrac{3}{5}\\right)$**。",
      keyPoint: "几何上相当于求与 $2x+3y-6=0$ 平行的椭圆切线切点，验证不相交极其重要！"
    },
    {
      id: 251, sec: 2, typeId: 214, page: 76, kind: "solve", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "求曲线 $x^3-xy+y^3=1\\,(x\\ge 0,y\\ge 0)$ 上的点到坐标原点的最长距离与最短距离。",
      answer: "最长距离 $\\sqrt{2}$（在 $(1,1)$ 处），最短距离 $1$（在 $(1,0)$ 和 $(0,1)$ 处）",
      hint: "把目标改成距离平方 $x^2+y^2$，别忘了检查第一象限的边界端点 $(1,0)$ 和 $(0,1)$！",
      solution: "令 $f(x,y)=x^2+y^2$，作 $L=x^2+y^2+\\lambda(x^3-xy+y^3-1)$，解：$$\\begin{cases} 2x+\\lambda(3x^2-y)=0, \\\\ 2y+\\lambda(3y^2-x)=0, \\\\ x^3-xy+y^3=1. \\end{cases}$$前两式分别乘 $y, x$ 相减得 $\\lambda(x-y)[3xy+x+y]=0$。因 $x,y\\ge 0$ 且 $(x,y)\\neq(0,0)$，且 $\\lambda\\neq 0$，故必有 $x=y$。代入曲线方程得 $2x^3-x^2-1=(x-1)(2x^2+x+1)=0$，唯一实根 $x=y=1$，对应距离 $\\sqrt{2}$。<br>再检查端点：令 $y=0$ 得 $(1,0)$，距离 $1$；令 $x=0$ 得 $(0,1)$，距离 $1$。<br>比较得最长距离为 **$\\sqrt{2}$**，最短距离为 **$1$**。",
      keyPoint: "带 $x\\ge 0, y\\ge 0$ 限制的曲线，千万不能只算拉格朗日驻点，必须把坐标轴端点 $(1,0),(0,1)$ 也拿来比较！"
    },
    {
      id: 252, sec: 2, typeId: 214, page: 76, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "已知曲线 $C:\\begin{cases} x^2+2y^2-z=6, \\\\ 4x+2y+z=30, \\end{cases}$ 求 $C$ 上的点到 $xOy$ 坐标面距离的最大值。",
      answer: "$66$",
      hint: "到 $xOy$ 面的距离是 $|z|$！先求 $z$ 的最大值和最小值，再取绝对值的最大者！",
      solution: "作拉格朗日函数 $L = z + \\lambda(x^2+2y^2-z-6) + \\mu(4x+2y+z-30)$，令各偏导为 $0$：$$2\\lambda x+4\\mu=0,\\quad 4\\lambda y+2\\mu=0,\\quad 1-\\lambda+\\mu=0.$$由前两式得 $x=-\\frac{2\\mu}{\\lambda},\\;y=-\\frac{\\mu}{2\\lambda}$，故 $x=4y$。代入两曲面消去 $z$ 得：$$x^2+2y^2+4x+2y-36=0 \\implies 18y^2+18y-36=0 \\implies (y+2)(y-1)=0.$$得 $y=-2$（$x=-8,\\;z=66$）和 $y=1$（$x=4,\\;z=12$）。<br>因 $z$ 均为正且投影椭圆有界闭合，距离 $|z|$ 的最大值为 **$66$**。",
      keyPoint: "本题也可直接从第二式解出 $z=30-4x-2y$，再配成圆锥面截线投影椭圆上的单约束问题！"
    },
    {
      id: 253, sec: 2, typeId: 214, page: 76, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "求函数 $u=x^2+y^2+z^2$ 在约束条件 $z=x^2+y^2$ 和 $x+y+z=4$ 下的最大和最小值。",
      answer: "最大值 $72$，最小值 $6$",
      hint: "目标函数可先用第一个约束改成 $z + z^2$！或者直接双乘子拉格朗日法！",
      solution: "由 $x^2+y^2=z$ 得目标函数简化为 $u = z + z^2$（$z\\ge 0$），且交线方程给出 $z = 4-x-y$，用单乘子或双乘子均可：<br>作 $L = x^2+y^2+z^2+\\lambda(x^2+y^2-z)+\\mu(x+y+z-4)$，令偏导为零：$$2(1+\\lambda)x+\\mu=0,\\quad 2(1+\\lambda)y+\\mu=0,\\quad 2z-\\lambda+\\mu=0.$$前两式相减得 $2(1+\\lambda)(x-y)=0$。因若 $\\lambda=-1$ 则 $\\mu=0$ 得 $z=0$ 与 $x+y=4$ 和 $x^2+y^2=0$ 矛盾，故必有 $x=y$。<br>代入两约束：$z=2x^2$ 且 $2x+2x^2=4 \\implies x^2+x-2=0 \\implies x=1$ 或 $x=-2$。<br>• $x=y=1,\\;z=2$：$u = 1+1+4 = 6$；<br>• $x=y=-2,\\;z=8$：$u = 4+4+64 = 72$。<br>故最大值为 **$72$**，最小值为 **$6$**。",
      keyPoint: "双约束题先看对称性（$x=y$），注意讨论系数 $1+\\lambda=0$ 的可能性以保证逻辑严密！"
    },
    {
      id: 254, sec: 2, typeId: 214, page: 76, kind: "solve", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "求函数 $u=xy+2yz$ 在约束条件 $x^2+y^2+z^2=10$ 下的最大值和最小值。",
      answer: "最大值 $5\\sqrt{5}$，最小值 $-5\\sqrt{5}$",
      hint: "作拉格朗日函数求偏导，把三个方程分别乘 $x,y,z$ 相加可得 $u = -10\\lambda$！",
      solution: "作 $L = xy+2yz+\\lambda(x^2+y^2+z^2-10)$，令偏导为零：$$\\begin{cases} y+2\\lambda x=0, \\\\ x+2z+2\\lambda y=0, \\\\ 2y+2\\lambda z=0, \\\\ x^2+y^2+z^2=10. \\end{cases}$$前三式分别乘以 $x,y,z$ 相加得：$$2(xy+2yz)+2\\lambda(x^2+y^2+z^2)=0 \\implies u = -10\\lambda.$$若 $\\lambda=0$ 则 $y=0,\\;x+2z=0$，此时 $u=0$；<br>若 $\\lambda\\neq 0$，由第 1、3 式得 $x=-\\frac{y}{2\\lambda},\\;z=-\\frac{y}{\\lambda}$，代入第 2 式得：$$\\left(-\\frac{1}{2\\lambda}-\\frac{2}{\\lambda}+2\\lambda\\right)y = 0.$$若 $y\\neq 0$，则 $2\\lambda = \\frac{5}{2\\lambda} \\implies \\lambda^2 = \\frac{5}{4} \\implies \\lambda = \\pm\\frac{\\sqrt{5}}{2}$。<br>代入 $u=-10\\lambda$ 得 $u = \\mp 5\\sqrt{5}$。<br>（也可直接用柯西不等式秒验：$|u|=|y(x+2z)|\\le |y|\\sqrt{5(x^2+z^2)}\\le \\sqrt{5}\\cdot\\frac{y^2+x^2+z^2}{2}=5\\sqrt{5}$！）<br>故最大值为 **$5\\sqrt{5}$**，最小值为 **$-5\\sqrt{5}$**。",
      keyPoint: "二次齐次约束极值题永远先“乘 $x,y,z$ 相加”，一眼得出 $u = -R^2\\lambda$！"
    }
  ]
};
