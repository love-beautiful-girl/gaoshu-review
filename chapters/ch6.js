// 高等数学习题精选精解（专科版）第二版 · 第六章 向量代数与空间解析几何
// 完整 3 节核心内容 + 10 个题型 + 39 道习题精解（全部经 Python SymPy 核验）

window.CHAPTER_PARTS = window.CHAPTER_PARTS || {};
window.CHAPTER_PARTS["ch6"] = {
  chapterId: 6,
  chapterTitle: "第六章 向量代数与空间解析几何",
  chapterShort: "向量与几何",
  pages: "P158–P169",
  sections: [
    { id: 1, name: "第一节 向量及其运算", short: "一·向量运算", pages: "P158–P160" },
    { id: 2, name: "第二节 空间平面和直线", short: "二·平面与直线", pages: "P161–P166" },
    { id: 3, name: "第三节 空间曲面和空间曲线", short: "三·曲面与曲线", pages: "P167–P170" }
  ],
  types: [
    { id: 1, sec: 1, name: "向量的数量积、向量积运算" },
    { id: 2, sec: 1, name: "关于向量的平行、垂直、共面及夹角问题" },
    { id: 3, sec: 1, name: "利用向量计算面积" },
    { id: 4, sec: 2, name: "求平面方程" },
    { id: 5, sec: 2, name: "空间直线方程的建立" },
    { id: 6, sec: 2, name: "有关平面、直线相互关系的问题" },
    { id: 7, sec: 2, name: "求点到平面或直线的距离" },
    { id: 8, sec: 2, name: "求直线与直线间的距离" },
    { id: 9, sec: 2, name: "点到直线距离的应用" },
    { id: 10, sec: 3, name: "关于常见二次曲面的标准方程及作图问题" }
  ],
  notes: [
    {
      sec: 1,
      title: "第一节 向量及其运算 · 数量积 / 向量积 / 混合积",
      subtitle: "教材 P158–P159",
      html: `
        <div class="formula-grid">
          <div class="formula-item">
            <h4>1. 数量积（点乘 / 内积）</h4>
            <p>设 $\\boldsymbol{a}=\\{a_1,a_2,a_3\\},\\;\\boldsymbol{b}=\\{b_1,b_2,b_3\\}$：</p>
            <p><span class="cloze">$\\boldsymbol{a}\\cdot\\boldsymbol{b}=|\\boldsymbol{a}|\\,|\\boldsymbol{b}|\\cos(\\widehat{\\boldsymbol{a},\\boldsymbol{b}})=a_1b_1+a_2b_2+a_3b_3$</span></p>
            <p>• <strong>垂直充要条件：</strong><span class="cloze">$\\boldsymbol{a}\\perp\\boldsymbol{b}\\iff \\boldsymbol{a}\\cdot\\boldsymbol{b}=0$</span></p>
            <p>• 满足交换律 $\\boldsymbol{a}\\cdot\\boldsymbol{b}=\\boldsymbol{b}\\cdot\\boldsymbol{a}$、分配律与数乘结合律；注意 $(\\boldsymbol{a}\\pm\\boldsymbol{b})^2=|\\boldsymbol{a}|^2\\pm 2\\boldsymbol{a}\\cdot\\boldsymbol{b}+|\\boldsymbol{b}|^2$。</p>
            <p>• <strong>投影公式：</strong>$\\boldsymbol{a}$ 在 $\\boldsymbol{b}$ 方向上的投影为 $\\operatorname{Prj}_{\\boldsymbol{b}}\\boldsymbol{a}=\\dfrac{\\boldsymbol{a}\\cdot\\boldsymbol{b}}{|\\boldsymbol{b}|}$。</p>
          </div>
          <div class="formula-item">
            <h4>2. 向量积（叉乘 / 外积）</h4>
            <p>模长：<span class="cloze">$|\\boldsymbol{a}\\times\\boldsymbol{b}|=|\\boldsymbol{a}|\\,|\\boldsymbol{b}|\\sin(\\widehat{\\boldsymbol{a},\\boldsymbol{b}})$</span>（等于平行四边形面积，<strong>三角形面积为一半</strong>）。</p>
            <p>方向：垂直于 $\\boldsymbol{a},\\boldsymbol{b}$ 所决定的平面，且 $\\boldsymbol{a},\\boldsymbol{b},\\boldsymbol{a}\\times\\boldsymbol{b}$ 构成右手系。</p>
            <p>坐标式：<span class="cloze">$\\boldsymbol{a}\\times\\boldsymbol{b}=\\begin{vmatrix}\\boldsymbol{i}&\\boldsymbol{j}&\\boldsymbol{k}\\\\a_1&a_2&a_3\\\\b_1&b_2&b_3\\end{vmatrix}$</span></p>
            <p>• <strong>平行充要条件：</strong><span class="cloze">$\\boldsymbol{a}\\parallel\\boldsymbol{b}\\iff \\boldsymbol{a}\\times\\boldsymbol{b}=\\boldsymbol{0}$</span></p>
            <p>• <strong>反交换律：</strong><span class="cloze">$\\boldsymbol{a}\\times\\boldsymbol{b}=-\\boldsymbol{b}\\times\\boldsymbol{a}$</span>（绝不能直接交换！）</p>
          </div>
        </div>
        <div class="note-callout">
          <strong>3. 混合积（标量）：</strong>$[\\boldsymbol{a},\\boldsymbol{b},\\boldsymbol{c}]=(\\boldsymbol{a}\\times\\boldsymbol{b})\\cdot\\boldsymbol{c}=\\begin{vmatrix}a_1&a_2&a_3\\\\b_1&b_2&b_3\\\\c_1&c_2&c_3\\end{vmatrix}$。<br>
          • 几何意义：$|(\\boldsymbol{a}\\times\\boldsymbol{b})\\cdot\\boldsymbol{c}|$ 等于以 $\\boldsymbol{a},\\boldsymbol{b},\\boldsymbol{c}$ 为邻棱的平行六面体体积。<br>
          • <strong>共面充要条件：</strong>$\\boldsymbol{a},\\boldsymbol{b},\\boldsymbol{c}$ 共面 $\\iff (\\boldsymbol{a}\\times\\boldsymbol{b})\\cdot\\boldsymbol{c}=0$。<br>
          • 轮换对称性：$(\\boldsymbol{a}\\times\\boldsymbol{b})\\cdot\\boldsymbol{c}=(\\boldsymbol{b}\\times\\boldsymbol{c})\\cdot\\boldsymbol{a}=(\\boldsymbol{c}\\times\\boldsymbol{a})\\cdot\\boldsymbol{b}$。
        </div>
      `
    },
    {
      sec: 2,
      title: "第二节 空间平面和直线 · 方程汇总",
      subtitle: "教材 P161–P162",
      html: `
        <table class="formula-table">
          <thead><tr><th>类型</th><th>方程形式</th><th>关键要素</th></tr></thead>
          <tbody>
            <tr><td>平面 · 点法式</td><td><span class="cloze">$A(x-x_0)+B(y-y_0)+C(z-z_0)=0$</span></td><td>过点 $M_0(x_0,y_0,z_0)$，法向量 $\\boldsymbol{n}=\\{A,B,C\\}$</td></tr>
            <tr><td>平面 · 一般式</td><td>$Ax+By+Cz+D=0$</td><td>$A,B,C$ 不全为零，法向量 $\\boldsymbol{n}=\\{A,B,C\\}$</td></tr>
            <tr><td>平面 · 截距式</td><td><span class="cloze">$\\dfrac{x}{a}+\\dfrac{y}{b}+\\dfrac{z}{c}=1$</span></td><td>在 $x,y,z$ 轴上的截距分别为 $a,b,c$</td></tr>
            <tr><td>平面 · 三点式</td><td>$\\begin{vmatrix}x-x_1&y-y_1&z-z_1\\\\x_2-x_1&y_2-y_1&z_2-z_1\\\\x_3-x_1&y_3-y_1&z_3-z_1\\end{vmatrix}=0$</td><td>过不共线三点 $A,B,C$</td></tr>
            <tr><td>直线 · 对称式（点向式）</td><td><span class="cloze">$\\dfrac{x-x_0}{l}=\\dfrac{y-y_0}{m}=\\dfrac{z-z_0}{n}$</span></td><td>过点 $M_0$，方向向量 $\\boldsymbol{s}=\\{l,m,n\\}$</td></tr>
            <tr><td>直线 · 参数式</td><td>$\\begin{cases}x=x_0+lt\\\\y=y_0+mt\\\\z=z_0+nt\\end{cases}$</td><td>设对称式 $=t$ 即得，求交点/垂足利器</td></tr>
            <tr><td>直线 · 两点式</td><td>$\\dfrac{x-x_1}{x_2-x_1}=\\dfrac{y-y_1}{y_2-y_1}=\\dfrac{z-z_1}{z_2-z_1}$</td><td>过 $M_1,M_2$ 两点</td></tr>
            <tr><td>直线 · 一般式</td><td>$\\begin{cases}A_1x+B_1y+C_1z+D_1=0\\\\A_2x+B_2y+C_2z+D_2=0\\end{cases}$</td><td>两平面交线，方向向量 <span class="cloze">$\\boldsymbol{s}=\\boldsymbol{n}_1\\times\\boldsymbol{n}_2$</span></td></tr>
          </tbody>
        </table>
        <div class="note-callout">
          <strong>找向量万能心法：</strong><br>
          • 平面法向量 $\\boldsymbol{n}$ <strong>垂直于</strong>平面内的所有向量：若平面包含 $\\boldsymbol{u},\\boldsymbol{v}$（或平行于 $\\boldsymbol{u}$ 且垂直于另一平面法向量 $\\boldsymbol{n}_1$），直接叉乘 $\\boldsymbol{n}=\\boldsymbol{u}\\times\\boldsymbol{v}$！<br>
          • 直线方向向量 $\\boldsymbol{s}$ <strong>平行于</strong>直线：若直线垂直于两个方向（或平行于两个平面），直接叉乘 $\\boldsymbol{s}=\\boldsymbol{n}_1\\times\\boldsymbol{n}_2$！
        </div>
      `
    },
    {
      sec: 2,
      title: "第二节 空间平面和直线 · 夹角、位置关系与距离公式",
      subtitle: "教材 P162–P163",
      html: `
        <table class="formula-table">
          <thead><tr><th>对象关系</th><th>夹角公式（取锐角或直角）</th><th>平行条件</th><th>垂直条件</th></tr></thead>
          <tbody>
            <tr>
              <td>两平面 $\\pi_1,\\pi_2$<br>法向量 $\\boldsymbol{n}_1,\\boldsymbol{n}_2$</td>
              <td><span class="cloze">$\\cos\\theta=\\dfrac{|\\boldsymbol{n}_1\\cdot\\boldsymbol{n}_2|}{|\\boldsymbol{n}_1|\\,|\\boldsymbol{n}_2|}$</span></td>
              <td>$\\dfrac{A_1}{A_2}=\\dfrac{B_1}{B_2}=\\dfrac{C_1}{C_2}$</td>
              <td>$A_1A_2+B_1B_2+C_1C_2=0$</td>
            </tr>
            <tr>
              <td>两直线 $L_1,L_2$<br>方向向量 $\\boldsymbol{s}_1,\\boldsymbol{s}_2$</td>
              <td><span class="cloze">$\\cos\\theta=\\dfrac{|\\boldsymbol{s}_1\\cdot\\boldsymbol{s}_2|}{|\\boldsymbol{s}_1|\\,|\\boldsymbol{s}_2|}$</span></td>
              <td>$\\dfrac{l_1}{l_2}=\\dfrac{m_1}{m_2}=\\dfrac{n_1}{n_2}$</td>
              <td>$l_1l_2+m_1m_2+n_1n_2=0$</td>
            </tr>
            <tr>
              <td>直线 $L$ 与平面 $\\pi$<br>$\\boldsymbol{s}$ 与 $\\boldsymbol{n}$</td>
              <td><span class="cloze">$\\sin\\theta=\\dfrac{|\\boldsymbol{n}\\cdot\\boldsymbol{s}|}{|\\boldsymbol{n}|\\,|\\boldsymbol{s}|}$</span></td>
              <td><span class="cloze">$\\boldsymbol{s}\\cdot\\boldsymbol{n}=0$</span><br>（垂直关系反过来！）</td>
              <td><span class="cloze">$\\dfrac{l}{A}=\\dfrac{m}{B}=\\dfrac{n}{C}$</span><br>（平行关系反过来！）</td>
            </tr>
          </tbody>
        </table>
        <div class="formula-grid">
          <div class="formula-item">
            <h4>点到平面 / 点到直线距离</h4>
            <p>• 点 $M_0(x_0,y_0,z_0)$ 到平面 $Ax+By+Cz+D=0$：</p>
            <p><span class="cloze">$d=\\dfrac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^2+B^2+C^2}}$</span></p>
            <p>• 点 $P_1$ 到直线 $(M_0,\\boldsymbol{s})$：</p>
            <p><span class="cloze">$d=\\dfrac{|\\overrightarrow{M_0P_1}\\times\\boldsymbol{s}|}{|\\boldsymbol{s}|}$</span></p>
          </div>
          <div class="formula-item">
            <h4>两直线共面条件 & 异面直线距离</h4>
            <p>直线 $L_1(P_1,\\boldsymbol{a})$ 与 $L_2(P_2,\\boldsymbol{b})$：</p>
            <p>• <strong>共面充要条件：</strong><span class="cloze">$\\overrightarrow{P_1P_2}\\cdot(\\boldsymbol{a}\\times\\boldsymbol{b})=0$</span></p>
            <p>• <strong>异面直线距离：</strong><span class="cloze">$d=\\dfrac{|\\overrightarrow{P_1P_2}\\cdot(\\boldsymbol{a}\\times\\boldsymbol{b})|}{|\\boldsymbol{a}\\times\\boldsymbol{b}|}$</span></p>
          </div>
        </div>
      `
    },
    {
      sec: 3,
      title: "第三节 空间曲面和空间曲线 · 旋转面 / 柱面 / 二次曲面",
      subtitle: "教材 P167–P168",
      html: `
        <div class="formula-grid">
          <div class="formula-item">
            <h4>1. 旋转曲面方程（“绕谁谁不变”）</h4>
            <p>平面曲线绕某坐标轴旋转：<strong>该坐标轴对应的变量保持不变</strong>，把另一变量改写为 $\\pm\\sqrt{\\text{该变量}^2+\\text{第三变量}^2}$。</p>
            <p>• $yOz$ 面曲线 $f(y,z)=0$ 绕 $z$ 轴：<span class="cloze">$f(\\pm\\sqrt{x^2+y^2},z)=0$</span></p>
            <p>• $yOz$ 面曲线 $f(y,z)=0$ 绕 $y$ 轴：<span class="cloze">$f(y,\\pm\\sqrt{x^2+z^2})=0$</span></p>
            <p>• $xOy$ 面曲线 $f(x,y)=0$ 绕 $x$ 轴：<span class="cloze">$f(x,\\pm\\sqrt{y^2+z^2})=0$</span></p>
          </div>
          <div class="formula-item">
            <h4>2. 柱面方程（“缺谁平行谁”）</h4>
            <p>方程中<strong>缺少哪个变量</strong>，母线就平行于哪个坐标轴：</p>
            <p>• $F(x,y)=0$：母线平行于 $z$ 轴；</p>
            <p>• $G(y,z)=0$：母线平行于 $x$ 轴；</p>
            <p>• $H(x,z)=0$：母线平行于 $y$ 轴。</p>
          </div>
        </div>
        <table class="formula-table">
          <thead><tr><th>二次曲面名称</th><th>标准方程（以 $z$ 轴为主轴）</th><th>符号特征口诀</th></tr></thead>
          <tbody>
            <tr><td>椭球面 / 球面</td><td>$\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}+\\dfrac{z^2}{c^2}=1$</td><td>三个全正 $=1$</td></tr>
            <tr><td>单叶双曲面</td><td><span class="cloze">$\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}-\\dfrac{z^2}{c^2}=1$</span></td><td>两正一负 $=1$（连成一片）</td></tr>
            <tr><td>双叶双曲面</td><td><span class="cloze">$\\dfrac{z^2}{c^2}-\\dfrac{x^2}{a^2}-\\dfrac{y^2}{b^2}=1$</span></td><td>一正两负 $=1$（分成上下两叶）</td></tr>
            <tr><td>椭圆锥面</td><td>$\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}-\\dfrac{z^2}{c^2}=0$</td><td>两正一负 $=0$（过顶点）</td></tr>
            <tr><td>椭圆抛物面</td><td>$\\dfrac{x^2}{a^2}+\\dfrac{y^2}{b^2}=z$</td><td>两正同号 $=$ 一次项（碗形）</td></tr>
            <tr><td>双曲抛物面（马鞍面）</td><td>$\\dfrac{x^2}{a^2}-\\dfrac{y^2}{b^2}=z$</td><td>一正一负 $=$ 一次项（马鞍形）</td></tr>
          </tbody>
        </table>
      `
    }
  ],
  knowledgeCards: [
    {
      id: "ch6_dot",
      title: "数量积（点乘）：算夹角、长度、垂直",
      keywords: ["\\cdot", "数量积", "点乘", "垂直", "正交", "投影", "分力", "夹角"],
      summary: "对应坐标相乘再相加，结果是一个数；点乘为 0 ⇔ 互相垂直",
      html: `
        <p><strong>① 怎么算？</strong>设 $\\boldsymbol{a}=\\{a_1,a_2,a_3\\},\\;\\boldsymbol{b}=\\{b_1,b_2,b_3\\}$，有两种算法：</p>
        <p>• 几何式：$\\boldsymbol{a}\\cdot\\boldsymbol{b}=|\\boldsymbol{a}|\\,|\\boldsymbol{b}|\\cos\\theta$（$\\theta\\in[0,\\pi]$）；<br>• 坐标式：$\\boldsymbol{a}\\cdot\\boldsymbol{b}=a_1b_1+a_2b_2+a_3b_3$。</p>
        <p><strong>② 三大考场绝招：</strong></p>
        <p>• 判垂直：$\\boldsymbol{a}\\perp\\boldsymbol{b}\\iff\\boldsymbol{a}\\cdot\\boldsymbol{b}=0$；<br>• 求模长平方：$|\\boldsymbol{a}\\pm\\boldsymbol{b}|^2=|\\boldsymbol{a}|^2\\pm 2\\boldsymbol{a}\\cdot\\boldsymbol{b}+|\\boldsymbol{b}|^2$（<strong>见模长就平方！</strong>）；<br>• 求投影：$\\boldsymbol{a}$ 在 $\\boldsymbol{b}$ 上的标量投影为 $\\dfrac{\\boldsymbol{a}\\cdot\\boldsymbol{b}}{|\\boldsymbol{b}|}$，分力向量再乘单位向量 $\\dfrac{\\boldsymbol{b}}{|\\boldsymbol{b}|}$。</p>
        <div class="kc-example">避坑提醒：点乘算出来是<strong>标量（数）</strong>，所以 $\\boldsymbol{a}\\cdot(\\boldsymbol{b}\\cdot\\boldsymbol{c})$ 没有意义！</div>
      `
    },
    {
      id: "ch6_cross",
      title: "向量积（叉乘）：造公垂向量 & 算面积",
      keywords: ["\\times", "向量积", "叉乘", "面积", "平行", "共面", "混合积"],
      summary: "叉乘结果仍是向量，同时垂直于原来的两个向量；模长 = 平行四边形面积",
      html: `
        <p><strong>① 三阶行列式口诀：</strong>$$\\boldsymbol{a}\\times\\boldsymbol{b}=\\begin{vmatrix}\\boldsymbol{i}&\\boldsymbol{j}&\\boldsymbol{k}\\\\a_1&a_2&a_3\\\\b_1&b_2&b_3\\end{vmatrix}=(a_2b_3-a_3b_2)\\boldsymbol{i}-(a_1b_3-a_3b_1)\\boldsymbol{j}+(a_1b_2-a_2b_1)\\boldsymbol{k}$$<strong>特别注意中间 $\\boldsymbol{j}$ 前面有一个负号！</strong></p>
        <p><strong>② 最核心用途：</strong>只要题目说“既垂直 $\\boldsymbol{u}$ 又垂直 $\\boldsymbol{v}$”，不用设方程组，直接写 $\\boldsymbol{u}\\times\\boldsymbol{v}$！</p>
        <p><strong>③ 面积公式：</strong>以 $\\boldsymbol{a},\\boldsymbol{b}$ 为邻边的<strong>平行四边形面积</strong>为 $|\\boldsymbol{a}\\times\\boldsymbol{b}|$，<strong>三角形面积</strong>为 $\\dfrac{1}{2}|\\boldsymbol{a}\\times\\boldsymbol{b}|$。</p>
        <div class="kc-example">验算习惯：算完 $\\boldsymbol{c}=\\boldsymbol{a}\\times\\boldsymbol{b}$，顺手心算 $\\boldsymbol{c}\\cdot\\boldsymbol{a}=0$ 和 $\\boldsymbol{c}\\cdot\\boldsymbol{b}=0$，一秒揪出正负号错误！</div>
      `
    },
    {
      id: "ch6_plane",
      title: "平面方程与法向量 n = {A, B, C}",
      keywords: ["平面", "法向量", "截距", "点法式"],
      summary: "确定平面只需要“一个点 + 一个法向量 n”；平面方程的 x,y,z 系数就是法向量",
      html: `
        <p><strong>① 认出法向量：</strong>看到平面 $Ax+By+Cz+D=0$，直接把系数抄下来就是法向量 $\\boldsymbol{n}=\\{A,B,C\\}$（垂直于这个平面！）。</p>
        <p><strong>② 四种常用列式场景：</strong></p>
        <p>• 过点 $M_0$ 且知法向量 $\\boldsymbol{n}$：用<strong>点法式</strong> $A(x-x_0)+B(y-y_0)+C(z-z_0)=0$；<br>• 已知三个不共线点 $A,B,C$：先算 $\\boldsymbol{n}=\\overrightarrow{AB}\\times\\overrightarrow{AC}$ 再用点法式；<br>• 过某条坐标轴（如 $z$ 轴）：方程必缺该变量且无常数项，如 $Ax+By=0$；<br>• 已知三轴截距比 $a:b:c=p:q:r$：用<strong>截距式</strong> $\\dfrac{x}{pt}+\\dfrac{y}{qt}+\\dfrac{z}{rt}=1$。</p>
      `
    },
    {
      id: "ch6_line",
      title: "空间直线方程与方向向量 s = {l, m, n}",
      keywords: ["直线", "方向向量", "对称式", "参数方程", "相交", "垂足"],
      summary: "一般式交线先叉乘找方向向量；求交点/垂足第一时间化为参数方程",
      html: `
        <p><strong>① 确定直线只需“一个点 + 一个方向向量 $\\boldsymbol{s}$”：</strong>对称式为 $\\dfrac{x-x_0}{l}=\\dfrac{y-y_0}{m}=\\dfrac{z-z_0}{n}$。</p>
        <p><strong>② 一般式（两平面交线）化对称式三步走：</strong><br>Step 1：令 $x=0$（或 $z=0$）解二元一次方程组，找一个线上点 $M_0$；<br>Step 2：叉乘两平面法向量得方向向量 $\\boldsymbol{s}=\\boldsymbol{n}_1\\times\\boldsymbol{n}_2$；<br>Step 3：拼出对称式（若某个分量为 $0$，对称式允许分母写 $0$，表示对应分子恒为 $0$！）。</p>
        <p><strong>③ 参数方程神技：</strong>遇到“直线与另一条直线<strong>相交</strong>”或“求<strong>垂足</strong>”，立刻设参数 $t$ 把动点坐标表示成 $(x_0+lt,y_0+mt,z_0+nt)$，再用垂直/平行条件解出 $t$！</p>
      `
    },
    {
      id: "ch6_rel",
      title: "直线与平面位置关系（最容易搞混 sin 与 cos！）",
      keywords: ["夹角", "位置关系", "斜交", "在平面上", "并行", "异面"],
      summary: "同类（面面/线线）用 cos；异类（线面）用 sin，平行/垂直条件也恰好对调",
      html: `
        <p><strong>① 夹角记忆口诀：</strong><br>• <strong>面与面、线与线</strong>（同类）：$\\cos\\theta = \\dfrac{|\\boldsymbol{v}_1\\cdot\\boldsymbol{v}_2|}{|\\boldsymbol{v}_1|\\,|\\boldsymbol{v}_2|}$；<br>• <strong>线与面</strong>（异类）：$\\sin\\theta = \\dfrac{|\\boldsymbol{n}\\cdot\\boldsymbol{s}|}{|\\boldsymbol{n}|\\,|\\boldsymbol{s}|}$（因为法向量垂直于平面，线与面的角和线与法向量的角<strong>互余</strong>！）。</p>
        <p><strong>② 线面平行 vs 在平面上：</strong>先验 $\\boldsymbol{s}\\cdot\\boldsymbol{n}=0$；如果成立，再取直线上<strong>任意一点</strong>代入平面方程：<strong>满足就是在平面上，不满足就是平行！</strong></p>
      `
    },
    {
      id: "ch6_dist",
      title: "三大距离公式（点面 / 点线 / 异面直线）",
      keywords: ["距离", "异面"],
      summary: "点到平面用绝对值除以法向量模；点到直线用叉乘模；异面直线用混合积绝对值除以叉乘模",
      html: `
        <p>• <strong>点 $M_0$ 到平面 $Ax+By+Cz+D=0$：</strong>$$d=\\frac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^2+B^2+C^2}}$$（代入点坐标取绝对值，再除以法向量长度！）</p>
        <p>• <strong>点 $P$ 到直线 $(M_0,\\boldsymbol{s})$：</strong>$$d=\\frac{|\\overrightarrow{M_0P}\\times\\boldsymbol{s}|}{|\\boldsymbol{s}|}$$（平行四边形面积 ÷ 底边长 = 高！）</p>
        <p>• <strong>异面直线 $L_1(P_1,\\boldsymbol{a}),\\;L_2(P_2,\\boldsymbol{b})$：</strong>$$d=\\frac{|\\overrightarrow{P_1P_2}\\cdot(\\boldsymbol{a}\\times\\boldsymbol{b})|}{|\\boldsymbol{a}\\times\\boldsymbol{b}|}$$（平行六面体体积 ÷ 底面积 = 高！）</p>
      `
    },
    {
      id: "ch6_surface",
      title: "二次曲面识别与旋转面/柱面速记",
      keywords: ["曲面", "抛物面", "双曲面", "椭球面", "锥面", "柱面", "马鞍面", "旋转"],
      summary: "看平方项正负号个数和右边是 1、0 还是一次项，3 秒认出所有二次曲面",
      html: `
        <p><strong>① 右边是 $1$（中心曲面）：</strong><br>• 三个平方项全正 $\\Rightarrow$ <strong>椭球面</strong>（若三系数全等则为球面）；<br>• 两正一负 $\\Rightarrow$ <strong>单叶双曲面</strong>（负号变量是中心轴）；<br>• 一正两负 $\\Rightarrow$ <strong>双叶双曲面</strong>（正号变量是中心轴）。</p>
        <p><strong>② 右边是 $0$：</strong>两正一负 $\\Rightarrow$ <strong>椭圆锥面</strong>（负号变量是轴线方向）。</p>
        <p><strong>③ 缺一个平方项、变成一次项：</strong><br>• 两平方项同号 $\\Rightarrow$ <strong>椭圆抛物面</strong>（系数相同为旋转抛物面）；<br>• 两平方项异号 $\\Rightarrow$ <strong>双曲抛物面（马鞍面）</strong>。</p>
        <p><strong>④ 彻底缺少某个变量：</strong>就是<strong>柱面</strong>（母线平行于缺少的那个坐标轴！）。</p>
      `
    }
  ],
  tutorSteps: {
    6: [
      { t: "把“平行”翻译成代数表达式", c: "向量 $\\boldsymbol{x}$ 与 $\\boldsymbol{a}=2\\boldsymbol{i}-\\boldsymbol{j}+3\\boldsymbol{k}$ 平行，说明它们只差一个实数倍！立刻设：$$\\boldsymbol{x}=\\lambda\\boldsymbol{a}=\\{2\\lambda,-\\lambda,3\\lambda\\}$$" },
      { t: "代入方程 $\\boldsymbol{a}\\cdot\\boldsymbol{x}=7$", c: "$$\\boldsymbol{a}\\cdot(\\lambda\\boldsymbol{a})=\\lambda|\\boldsymbol{a}|^2=\\lambda(2^2+(-1)^2+3^2)=14\\lambda=7$$解得 <strong>$\\lambda=\\dfrac{1}{2}$</strong>。" },
      { t: "代回写出向量 $\\boldsymbol{x}$", c: "$$\\boldsymbol{x}=\\frac{1}{2}(2\\boldsymbol{i}-\\boldsymbol{j}+3\\boldsymbol{k})=\\boldsymbol{i}-\\frac{1}{2}\\boldsymbol{j}+\\frac{3}{2}\\boldsymbol{k}$$" }
    ],
    15: [
      { t: "把“与 $\\boldsymbol{a},\\boldsymbol{b}$ 共面”写成线性组合", c: "因为 $\\boldsymbol{a}=\\{1,0,0\\}$ 与 $\\boldsymbol{b}=\\{0,1,-2\\}$ 不共线，共面向量必可写成：$$\\boldsymbol{m}=u\\boldsymbol{a}+v\\boldsymbol{b}=\\{u,\\;v,\\;-2v\\}$$" },
      { t: "利用 $\\boldsymbol{m}\\perp\\boldsymbol{c}$ 找 $u,v$ 的比例", c: "与 $\\boldsymbol{c}=\\{2,-2,1\\}$ 垂直，点乘为 $0$：$$2u-2v-2v=0\\implies 2u=4v\\implies u=2v$$于是 $\\boldsymbol{m}=v\\{2,1,-2\\}$。" },
      { t: "单位化（别忘了正负两个方向！）", c: "向量 $\\{2,1,-2\\}$ 的模长为 $\\sqrt{2^2+1^2+(-2)^2}=\\sqrt{9}=3$，因此单位向量有<strong>两个</strong>：$$\\boldsymbol{m}=\\pm\\frac{1}{3}\\{2,1,-2\\}=\\pm\\left(\\frac{2}{3}\\boldsymbol{i}+\\frac{1}{3}\\boldsymbol{j}-\\frac{2}{3}\\boldsymbol{k}\\right)$$" }
    ],
    18: [
      { t: "先确定求平面方程所需的两个要素", c: "需要<strong>一个点</strong>（题目给了 $M_1(1,1,1)$）和<strong>一个法向量 $\\boldsymbol{n}$</strong>。" },
      { t: "找出平面内两个“垂直于 $\\boldsymbol{n}$”的方向向量", c: "• 平面过 $M_1,M_2$，所以向量 $\\overrightarrow{M_1M_2}=\\{0-1,1-1,-1-1\\}=\\{-1,0,-2\\}$ 在平面内，必垂直于 $\\boldsymbol{n}$；<br>• 平面垂直于已知平面 $x+y+z=0$，其法向量 $\\boldsymbol{n}_1=\\{1,1,1\\}$ 必平行于所求平面，也垂直于 $\\boldsymbol{n}$！" },
      { t: "直接叉乘造出法向量 $\\boldsymbol{n}$", c: "$$\\boldsymbol{n}=\\overrightarrow{M_1M_2}\\times\\boldsymbol{n}_1=\\begin{vmatrix}\\boldsymbol{i}&\\boldsymbol{j}&\\boldsymbol{k}\\\\-1&0&-2\\\\1&1&1\\end{vmatrix}=\\{2,-1,-1\\}$$顺手验证：$2(-1)+(-1)(0)+(-1)(-2)=0$，$2-1-1=0$，全对！" },
      { t: "代入点法式化简", c: "过 $M_1(1,1,1)$：$2(x-1)-(y-1)-(z-1)=0\\implies$ <strong>$2x-y-z=0$</strong>。代 $M_2(0,1,-1)$ 检验：$0-1+1=0$，完全正确！" }
    ],
    28: [
      { t: "用“参数方程”抓住相交点 $Q$", c: "把直线 $L_1$ 写成参数形式：设 $\\dfrac{x+1}{3}=\\dfrac{y-3}{1}=\\dfrac{z}{2}=t$，则交点坐标为：$$Q(-1+3t,\\;3+t,\\;2t)$$" },
      { t: "写出直线 $L$ 的方向向量 $\\overrightarrow{M_1Q}$", c: "$$\\overrightarrow{M_1Q}=Q-M_1=\\{3t,\\;t+3,\\;2t-4\\}$$" },
      { t: "利用“平行于平面 $\\pi_1$”解出 $t$", c: "直线平行于平面 $\\iff$ 方向向量垂直于法向量 $\\boldsymbol{n}_1=\\{3,-4,1\\}$：$$3(3t)-4(t+3)+(2t-4)=0\\implies 7t-16=0\\implies t=\\frac{16}{7}$$" },
      { t: "代回求方向向量并化整", c: "$$\\overrightarrow{M_1Q}=\\left\\{\\frac{48}{7},\\frac{37}{7},\\frac{4}{7}\\right\\}\\parallel\\{48,37,4\\}$$故直线 $L$ 的方程为 $\\dfrac{x+1}{48}=\\dfrac{y}{37}=\\dfrac{z-4}{4}$。" }
    ],
    30: [
      { t: "两头设参数：在 $L_1,L_2$ 上各取一个动点", c: "设 $L_1$ 上交点为 $P_1(-3+2s,5+s,s)$，$L_2$ 上交点为 $P_2(3+t,-1+4t,t)$。" },
      { t: "利用“与 $L_3$ 平行”列向量方程", c: "向量 $\\overrightarrow{P_1P_2}$ 必须与 $L_3$ 的方向向量 $\\boldsymbol{s}_3=\\{3,2,1\\}$ 平行，即 $\\overrightarrow{P_1P_2}=k\\boldsymbol{s}_3$：$$\\begin{cases}6+t-2s=3k\\\\-6+4t-s=2k\\\\t-s=k\\end{cases}$$" },
      { t: "解三元一次方程组", c: "由第三式 $t=s+k$ 代入第一式：$6-s+k=3k\\implies s=6-2k$；<br>再代入第二式：$-6+4(6-k)-(6-2k)=2k\\implies 12-2k=2k\\implies k=3$！<br>于是 $s=0,\\;t=3$。" },
      { t: "写出直线方程", c: "交点 $P_1(-3,5,0)$（也可取 $P_2(6,11,3)$），方向向量 $\\{3,2,1\\}$，故直线为：$$\\frac{x+3}{3}=\\frac{y-5}{2}=\\frac{z}{1}$$" }
    ],
    34: [
      { t: "先将一般式直线 $L$ 转为“一点 + 方向向量”", c: "• <strong>找点 $M_0$：</strong>令 $z=0$，解 $\\begin{cases}x+y=-1\\\\2x-y=4\\end{cases}$ 得 $x=1,y=-2$，即 $M_0(1,-2,0)$。<br>• <strong>找方向向量 $\\boldsymbol{s}$：</strong>$$\\boldsymbol{s}=\\boldsymbol{n}_1\\times\\boldsymbol{n}_2=\\begin{vmatrix}\\boldsymbol{i}&\\boldsymbol{j}&\\boldsymbol{k}\\\\1&1&-1\\\\2&-1&1\\end{vmatrix}=\\{0,-3,-3\\}\\parallel\\{0,1,1\\}$$" },
      { t: "算出向量 $\\overrightarrow{M_0P}$ 及其与 $\\boldsymbol{s}$ 的叉乘", c: "取简化方向向量 $\\boldsymbol{s}_0=\\{0,1,1\\}$，$\\overrightarrow{M_0P}=\\{3-1,-1-(-2),2-0\\}=\\{2,1,2\\}$。$$\\overrightarrow{M_0P}\\times\\boldsymbol{s}_0=\\begin{vmatrix}\\boldsymbol{i}&\\boldsymbol{j}&\\boldsymbol{k}\\\\2&1&2\\\\0&1&1\\end{vmatrix}=\\{-1,-2,2\\}$$" },
      { t: "套点到直线距离公式", c: "$$d=\\frac{|\\overrightarrow{M_0P}\\times\\boldsymbol{s}_0|}{|\\boldsymbol{s}_0|}=\\frac{\\sqrt{(-1)^2+(-2)^2+2^2}}{\\sqrt{0^2+1^2+1^2}}=\\frac{3}{\\sqrt{2}}=\\frac{3\\sqrt{2}}{2}$$" }
    ],
    36: [
      { t: "第一步：计算 $\\boldsymbol{a}\\times\\boldsymbol{b}$", c: "$$\\boldsymbol{a}\\times\\boldsymbol{b}=\\begin{vmatrix}\\boldsymbol{i}&\\boldsymbol{j}&\\boldsymbol{k}\\\\3&1&-2\\\\0&2&3\\end{vmatrix}=(3-(-4))\\boldsymbol{i}-(9-0)\\boldsymbol{j}+(6-0)\\boldsymbol{k}=\\{7,-9,6\\}$$验算：$\\{7,-9,6\\}\\cdot\\{3,1,-2\\}=21-9-12=0$，$\\{7,-9,6\\}\\cdot\\{0,2,3\\}=-18+18=0$，100% 正确！" },
      { t: "第二步：在两直线上各取一点并做向量", c: "$l_1$ 上取 $P_1(-2,3,0)$，$l_2$ 上取 $P_2=M(3,2,1)$，于是：$$\\overrightarrow{P_1P_2}=\\{5,-1,1\\}$$" },
      { t: "第三步：套异面直线距离公式", c: "分子：$|\\overrightarrow{P_1P_2}\\cdot(\\boldsymbol{a}\\times\\boldsymbol{b})|=|5\\times 7+(-1)\\times(-9)+1\\times 6|=|35+9+6|=50$；<br>分母：$|\\boldsymbol{a}\\times\\boldsymbol{b}|=\\sqrt{49+81+36}=\\sqrt{166}$。<br>故距离 $d=\\dfrac{50}{\\sqrt{166}}=\\dfrac{25\\sqrt{166}}{83}$。" }
    ],
    39: [
      { t: "按是否含有 $z^2$ 项分成两大类", c: "• <strong>第一大类 $q=0$：</strong>方程退化为 $z=x^2+py^2$，只需看 $p$ 的正负（$>0$ 椭圆抛物面、$=0$ 抛物柱面、$\\lt 0$ 双曲抛物面）。<br>• <strong>第二大类 $q\\neq 0$：</strong>含有 $z^2$ 与 $z$，立刻对 $z$ <strong>配方</strong>！" },
      { t: "对 $z$ 配方化为标准中心形式", c: "移项得 $x^2+py^2+qz^2-z=0$，配方：$$x^2+py^2+q\\left(z-\\frac{1}{2q}\\right)^2=\\frac{1}{4q}$$两边同乘 $4q$：$$4qx^2+4pqy^2+4q^2\\left(z-\\frac{1}{2q}\\right)^2=1$$" },
      { t: "紧盯三个系数 $(4q,\\;4pq,\\;4q^2)$ 的正负号！", c: "注意 $4q^2\\gt 0$ 恒正，所以：<br>• 若 $q\\gt 0$：$4q\\gt 0$，$p\\gt 0$ 时三正（椭球面，注意 $p=1$ 旋转椭球面、$p=q=1$ 球面！）；$p=0$ 时椭圆柱面（$q=1$ 圆柱面）；$p\\lt 0$ 时两正一负（单叶双曲面）。<br>• 若 $q\\lt 0$：$4q\\lt 0$，$p\\gt 0$ 时两负一正（双叶双曲面）；$p=0$ 时双曲柱面；$p\\lt 0$ 时一负两正（单叶双曲面）！" }
    ]
  },
  questions: [
    // ===== 第一节 向量及其运算 [1]-[17] =====
    {
      id: 1, sec: 1, typeId: 1, page: 159, kind: "fill", diff: 1, tags: ["高频必考", "经典母题"],
      prompt: "向量 $|\\boldsymbol{a}|=13,\\;|\\boldsymbol{b}|=19,\\;|\\boldsymbol{a}+\\boldsymbol{b}|=24$，则 $|\\boldsymbol{a}-\\boldsymbol{b}|=$ ________。",
      answer: "$22$",
      hint: "利用平行四边形恒等式：$|\\boldsymbol{a}+\\boldsymbol{b}|^2+|\\boldsymbol{a}-\\boldsymbol{b}|^2=2(|\\boldsymbol{a}|^2+|\\boldsymbol{b}|^2)$。",
      solution: "将两式平方相加消去交叉项：<br>$$|\\boldsymbol{a}+\\boldsymbol{b}|^2+|\\boldsymbol{a}-\\boldsymbol{b}|^2=2(|\\boldsymbol{a}|^2+|\\boldsymbol{b}|^2)$$代入已知数值：$$24^2+|\\boldsymbol{a}-\\boldsymbol{b}|^2=2(13^2+19^2)=2(169+361)=1060$$解得 $|\\boldsymbol{a}-\\boldsymbol{b}|^2=1060-576=484$，故 $|\\boldsymbol{a}-\\boldsymbol{b}|=\\mathbf{22}$。",
      keyPoint: "平行四边形法则恒等式：两对角线平方和等于四条边的平方和，秒算 $|\\boldsymbol{a}\\pm\\boldsymbol{b}|$！"
    },
    {
      id: 2, sec: 1, typeId: 1, page: 159, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "设 $\\boldsymbol{a},\\boldsymbol{b}$ 为向量，若 $|\\boldsymbol{a}|=2,\\;|\\boldsymbol{b}|=3$，$\\boldsymbol{a}$ 与 $\\boldsymbol{b}$ 的夹角为 $\\dfrac{\\pi}{3}$，则 $|\\boldsymbol{a}+\\boldsymbol{b}|=$ ________。",
      answer: "$\\sqrt{19}$",
      hint: "见模长就平方！展开 $|\\boldsymbol{a}+\\boldsymbol{b}|^2=|\\boldsymbol{a}|^2+2\\boldsymbol{a}\\cdot\\boldsymbol{b}+|\\boldsymbol{b}|^2$。",
      solution: "$$|\\boldsymbol{a}+\\boldsymbol{b}|^2=|\\boldsymbol{a}|^2+2|\\boldsymbol{a}|\\,|\\boldsymbol{b}|\\cos\\frac{\\pi}{3}+|\\boldsymbol{b}|^2=4+2\\times 2\\times 3\\times\\frac{1}{2}+9=19$$故 $|\\boldsymbol{a}+\\boldsymbol{b}|=\\mathbf{\\sqrt{19}}$。",
      keyPoint: "求向量的和/差模长，永远先算平方再开方。"
    },
    {
      id: 3, sec: 1, typeId: 1, page: 159, kind: "fill", diff: 1, tags: ["高频必考", "经典母题"],
      prompt: "已知 $\\boldsymbol{a},\\boldsymbol{b},\\boldsymbol{c}$ 都是单位向量，且满足 $\\boldsymbol{a}+\\boldsymbol{b}+\\boldsymbol{c}=\\boldsymbol{0}$，则 $\\boldsymbol{a}\\cdot\\boldsymbol{b}+\\boldsymbol{b}\\cdot\\boldsymbol{c}+\\boldsymbol{c}\\cdot\\boldsymbol{a}=$ ________。",
      answer: "$-\\dfrac{3}{2}$",
      hint: "将 $\\boldsymbol{a}+\\boldsymbol{b}+\\boldsymbol{c}=\\boldsymbol{0}$ 两边同时平方（自身点乘）。",
      solution: "由 $|\\boldsymbol{a}+\\boldsymbol{b}+\\boldsymbol{c}|^2=0$ 展开得：$$|\\boldsymbol{a}|^2+|\\boldsymbol{b}|^2+|\\boldsymbol{c}|^2+2(\\boldsymbol{a}\\cdot\\boldsymbol{b}+\\boldsymbol{b}\\cdot\\boldsymbol{c}+\\boldsymbol{c}\\cdot\\boldsymbol{a})=0$$因为 $|\\boldsymbol{a}|=|\\boldsymbol{b}|=|\\boldsymbol{c}|=1$，所以 $3+2(\\boldsymbol{a}\\cdot\\boldsymbol{b}+\\boldsymbol{b}\\cdot\\boldsymbol{c}+\\boldsymbol{c}\\cdot\\boldsymbol{a})=0$，解得：$$\\boldsymbol{a}\\cdot\\boldsymbol{b}+\\boldsymbol{b}\\cdot\\boldsymbol{c}+\\boldsymbol{c}\\cdot\\boldsymbol{a}=\\mathbf{-\\frac{3}{2}}$$",
      keyPoint: "见 $\\boldsymbol{a}+\\boldsymbol{b}+\\boldsymbol{c}$ 与模长条件，第一反应直接平方展开。"
    },
    {
      id: 4, sec: 1, typeId: 1, page: 159, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "已知 $|\\boldsymbol{a}|=\\sqrt{13},\\;|\\boldsymbol{b}|=\\sqrt{5},\\;|\\boldsymbol{c}|=\\sqrt{10}$ 及 $\\boldsymbol{a}+\\boldsymbol{b}+\\boldsymbol{c}=3\\boldsymbol{i}+\\boldsymbol{j}-2\\boldsymbol{k}$，则 $\\boldsymbol{a}\\cdot\\boldsymbol{b}+\\boldsymbol{b}\\cdot\\boldsymbol{c}+\\boldsymbol{c}\\cdot\\boldsymbol{a}=$ ________。",
      answer: "$-7$",
      hint: "同 [3] 题思路：两边同时取模的平方！",
      solution: "先算合向量的模平方：$|\\boldsymbol{a}+\\boldsymbol{b}+\\boldsymbol{c}|^2=3^2+1^2+(-2)^2=14$。<br>展开得：$$|\\boldsymbol{a}|^2+|\\boldsymbol{b}|^2+|\\boldsymbol{c}|^2+2(\\boldsymbol{a}\\cdot\\boldsymbol{b}+\\boldsymbol{b}\\cdot\\boldsymbol{c}+\\boldsymbol{c}\\cdot\\boldsymbol{a})=14$$代入 $13+5+10=28$：$$28+2(\\boldsymbol{a}\\cdot\\boldsymbol{b}+\\boldsymbol{b}\\cdot\\boldsymbol{c}+\\boldsymbol{c}\\cdot\\boldsymbol{a})=14\\implies \\boldsymbol{a}\\cdot\\boldsymbol{b}+\\boldsymbol{b}\\cdot\\boldsymbol{c}+\\boldsymbol{c}\\cdot\\boldsymbol{a}=\\mathbf{-7}$$",
      keyPoint: "本题是 [3] 题的推广版，同样靠 $|\\boldsymbol{a}+\\boldsymbol{b}+\\boldsymbol{c}|^2$ 一行解决。"
    },
    {
      id: 5, sec: 1, typeId: 1, page: 159, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "已知向量 $\\boldsymbol{a}=a_x\\boldsymbol{i}+3\\boldsymbol{j}+4\\boldsymbol{k},\\;\\boldsymbol{b}=4\\boldsymbol{i}+a_x\\boldsymbol{j}-7\\boldsymbol{k}$，则当 $a_x=$ ________ 时，$\\boldsymbol{a}$ 垂直于 $\\boldsymbol{b}$。",
      answer: "$4$",
      hint: "两向量垂直 $\\iff$ 数量积 $\\boldsymbol{a}\\cdot\\boldsymbol{b}=0$。",
      solution: "由 $\\boldsymbol{a}\\perp\\boldsymbol{b}$ 得：$$\\boldsymbol{a}\\cdot\\boldsymbol{b}=4a_x+3a_x-28=7a_x-28=0\\implies a_x=\\mathbf{4}$$",
      keyPoint: "垂直问题直接套对应坐标相乘之和为 $0$。"
    },
    {
      id: 6, sec: 1, typeId: 1, page: 159, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "设向量 $\\boldsymbol{x}$ 与向量 $\\boldsymbol{a}=2\\boldsymbol{i}-\\boldsymbol{j}+3\\boldsymbol{k}$ 平行，且满足方程 $\\boldsymbol{a}\\cdot\\boldsymbol{x}=7$，则向量 $\\boldsymbol{x}=$ ________。",
      answer: "$\\boldsymbol{i}-\\dfrac{1}{2}\\boldsymbol{j}+\\dfrac{3}{2}\\boldsymbol{k}$",
      hint: "设 $\\boldsymbol{x}=\\lambda\\boldsymbol{a}$，代入 $\\boldsymbol{a}\\cdot\\boldsymbol{x}=7$ 求出 $\\lambda$。",
      solution: "因 $\\boldsymbol{x}\\parallel\\boldsymbol{a}$，可设 $\\boldsymbol{x}=\\lambda\\boldsymbol{a}$。代入方程得：$$\\lambda|\\boldsymbol{a}|^2=\\lambda(2^2+(-1)^2+3^2)=14\\lambda=7\\implies \\lambda=\\frac{1}{2}$$故 $\\boldsymbol{x}=\\frac{1}{2}(2\\boldsymbol{i}-\\boldsymbol{j}+3\\boldsymbol{k})=\\mathbf{\\boldsymbol{i}-\\frac{1}{2}\\boldsymbol{j}+\\frac{3}{2}\\boldsymbol{k}}$。",
      keyPoint: "遇到平行向量 $\\boldsymbol{x}\\parallel\\boldsymbol{a}$，第一步立刻设 $\\boldsymbol{x}=\\lambda\\boldsymbol{a}$。"
    },
    {
      id: 7, sec: 1, typeId: 1, page: 159, kind: "mcq", diff: 1, tags: ["易错陷阱", "高频必考"],
      prompt: "下列等式正确的是（　）。",
      options: [
        { key: "A", text: "$|\\boldsymbol{a}|\\boldsymbol{a}=\\boldsymbol{a}^2$" },
        { key: "B", text: "$\\boldsymbol{a}\\cdot(\\boldsymbol{b}\\cdot\\boldsymbol{b})=-\\boldsymbol{a}\\boldsymbol{b}^2$" },
        { key: "C", text: "$\\boldsymbol{a}\\cdot\\boldsymbol{b}=\\boldsymbol{b}\\cdot\\boldsymbol{a}$" },
        { key: "D", text: "$\\boldsymbol{a}\\times\\boldsymbol{b}=\\boldsymbol{b}\\times\\boldsymbol{a}$" }
      ],
      answer: "C",
      hint: "逐项检查左边右边是“向量”还是“标量”，以及点乘/叉乘的交换律！",
      solution: "• A 错：左边 $|\\boldsymbol{a}|\\boldsymbol{a}$ 是向量，右边 $\\boldsymbol{a}^2=|\\boldsymbol{a}|^2$ 是数量，类型都不同！<br>• B 错：$\\boldsymbol{b}\\cdot\\boldsymbol{b}$ 是数量，向量与数量不能再做点乘，写法本身无意义；<br>• C 正确：数量积满足交换律 $\\boldsymbol{a}\\cdot\\boldsymbol{b}=\\boldsymbol{b}\\cdot\\boldsymbol{a}$；<br>• D 错：向量积满足反交换律 $\\boldsymbol{a}\\times\\boldsymbol{b}=-\\boldsymbol{b}\\times\\boldsymbol{a}$。<br>故选 **C**。",
      keyPoint: "做向量选择题先辨别“标量 vs 向量”，再记点乘可交换、叉乘换位变负号。"
    },
    {
      id: 8, sec: 1, typeId: 1, page: 159, kind: "proof", diff: 2, tags: ["经典母题"],
      prompt: "设向量 $\\boldsymbol{a}=\\{1,-1,1\\},\\;\\boldsymbol{b}=\\{3,-4,5\\},\\;\\boldsymbol{x}=\\boldsymbol{a}+\\lambda\\boldsymbol{b}$，$\\lambda$ 为实数，证明：使模 $|\\boldsymbol{x}|$ 最小的向量 $\\boldsymbol{x}$ 垂直于向量 $\\boldsymbol{b}$。",
      answer: "见证明过程（当 $\\lambda=-\\dfrac{6}{25}$ 时 $|\\boldsymbol{x}|$ 最小，且 $\\boldsymbol{x}\\cdot\\boldsymbol{b}=0$）",
      hint: "把 $|\\boldsymbol{x}|^2$ 写成关于 $\\lambda$ 的二次函数，求其最小值点 $\\lambda_0$，再验证 $\\boldsymbol{x}(\\lambda_0)\\cdot\\boldsymbol{b}=0$。",
      solution: "<strong>证法一（坐标展开）：</strong><br>$\\boldsymbol{x}=\\{1+3\\lambda,\\;-1-4\\lambda,\\;1+5\\lambda\\}$，则<br>$$|\\boldsymbol{x}|^2=(1+3\\lambda)^2+(-1-4\\lambda)^2+(1+5\\lambda)^2=50\\lambda^2+24\\lambda+3$$这是开口向上的二次函数，当 $\\lambda=-\\dfrac{24}{100}=-\\dfrac{6}{25}$ 时 $|\\boldsymbol{x}|^2$（从而 $|\\boldsymbol{x}|$）取得最小值。<br>此时 $\\boldsymbol{x}=\\left\\{\\frac{7}{25},-\\frac{1}{25},-\\frac{5}{25}\\right\\}$，验证数量积：$$\\boldsymbol{x}\\cdot\\boldsymbol{b}=\\frac{7\\times 3+(-1)\\times(-4)+(-5)\\times 5}{25}=\\frac{21+4-25}{25}=0$$故 $\\boldsymbol{x}\\perp\\boldsymbol{b}$。<br><strong>证法二（抽象求导，更通用）：</strong><br>记 $f(\\lambda)=|\\boldsymbol{a}+\\lambda\\boldsymbol{b}|^2=|\\boldsymbol{a}|^2+2\\lambda(\\boldsymbol{a}\\cdot\\boldsymbol{b})+\\lambda^2|\\boldsymbol{b}|^2$。使 $f(\\lambda)$ 最小的 $\\lambda$ 必满足 $f'(\\lambda)=0$，即 $2(\\boldsymbol{a}\\cdot\\boldsymbol{b})+2\\lambda|\\boldsymbol{b}|^2=2(\\boldsymbol{a}+\\lambda\\boldsymbol{b})\\cdot\\boldsymbol{b}=2\\boldsymbol{x}\\cdot\\boldsymbol{b}=0$，故 $\\boldsymbol{x}\\perp\\boldsymbol{b}$。证毕。",
      keyPoint: "几何意义：点到直线的最短连线就是垂线！证法二说明对任意非零向量 $\\boldsymbol{b}$ 都成立。"
    },
    {
      id: 9, sec: 1, typeId: 1, page: 160, kind: "proof", diff: 2, tags: ["技巧题"],
      prompt: "设 $\\boldsymbol{a},\\boldsymbol{b},\\boldsymbol{c}$ 均为非零向量，其中任意两个向量不共线，但 $\\boldsymbol{a}+\\boldsymbol{b}$ 与 $\\boldsymbol{c}$ 共线，$\\boldsymbol{b}+\\boldsymbol{c}$ 与 $\\boldsymbol{a}$ 共线，证明：$\\boldsymbol{a}+\\boldsymbol{b}+\\boldsymbol{c}=\\boldsymbol{0}$。",
      answer: "见证明过程",
      hint: "把两个共线条件写成 $\\boldsymbol{a}+\\boldsymbol{b}=\\lambda\\boldsymbol{c}$ 和 $\\boldsymbol{b}+\\boldsymbol{c}=\\mu\\boldsymbol{a}$，用两种方式表示 $\\boldsymbol{a}+\\boldsymbol{b}+\\boldsymbol{c}$ 后比较系数！",
      solution: "<strong>证明：</strong>由题意，存在实数 $\\lambda,\\mu$ 使得<br>$$\\boldsymbol{a}+\\boldsymbol{b}=\\lambda\\boldsymbol{c},\\qquad \\boldsymbol{b}+\\boldsymbol{c}=\\mu\\boldsymbol{a}$$两式分别加上 $\\boldsymbol{c}$ 与 $\\boldsymbol{a}$，得到：$$\\boldsymbol{a}+\\boldsymbol{b}+\\boldsymbol{c}=(\\lambda+1)\\boldsymbol{c}=(\\mu+1)\\boldsymbol{a}$$移项得 $(\\mu+1)\\boldsymbol{a}-(\\lambda+1)\\boldsymbol{c}=\\boldsymbol{0}$。<br>因为题目已知 $\\boldsymbol{a}$ 与 $\\boldsymbol{c}$ <strong>不共线</strong>（线性无关），所以系数必须同时为零：$$\\mu+1=0,\\qquad \\lambda+1=0$$即 $\\lambda=\\mu=-1$。代回即得 $\\boldsymbol{a}+\\boldsymbol{b}+\\boldsymbol{c}=(-1+1)\\boldsymbol{c}=\\boldsymbol{0}$。证毕。",
      keyPoint: "两个不共线非零向量满足 $k_1\\boldsymbol{a}+k_2\\boldsymbol{c}=\\boldsymbol{0}$，必然 $k_1=k_2=0$！"
    },
    {
      id: 10, sec: 1, typeId: 1, page: 160, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "设有一力 $\\boldsymbol{F}=\\boldsymbol{i}-2\\boldsymbol{j}+2\\boldsymbol{k}$，求 $\\boldsymbol{F}$ 在 $\\boldsymbol{a}=\\boldsymbol{i}+\\boldsymbol{j}+\\boldsymbol{k}$ 方向上的分力。",
      answer: "$\\dfrac{1}{3}(\\boldsymbol{i}+\\boldsymbol{j}+\\boldsymbol{k})$（标量投影为 $\\dfrac{\\sqrt{3}}{3}$）",
      hint: "先求标量投影 $\\operatorname{Prj}_{\\boldsymbol{a}}\\boldsymbol{F}=\\dfrac{\\boldsymbol{F}\\cdot\\boldsymbol{a}}{|\\boldsymbol{a}|}$，再乘上 $\\boldsymbol{a}$ 方向的单位向量 $\\boldsymbol{a}^0=\\dfrac{\\boldsymbol{a}}{|\\boldsymbol{a}|}$。",
      solution: "计算数量积与模长：<br>$$\\boldsymbol{F}\\cdot\\boldsymbol{a}=1\\times 1+(-2)\\times 1+2\\times 1=1,\\qquad |\\boldsymbol{a}|=\\sqrt{1^2+1^2+1^2}=\\sqrt{3}$$因此 $\\boldsymbol{F}$ 在 $\\boldsymbol{a}$ 方向上的投影（大小）为 $\\operatorname{Prj}_{\\boldsymbol{a}}\\boldsymbol{F}=\\dfrac{\\boldsymbol{F}\\cdot\\boldsymbol{a}}{|\\boldsymbol{a}|}=\\dfrac{1}{\\sqrt{3}}=\\dfrac{\\sqrt{3}}{3}$。<br>再乘以 $\\boldsymbol{a}$ 方向的单位向量 $\\boldsymbol{a}^0=\\dfrac{\\boldsymbol{a}}{|\\boldsymbol{a}|}$，得到分力（向量）：$$\\boldsymbol{F}_{\\boldsymbol{a}}=\\frac{\\boldsymbol{F}\\cdot\\boldsymbol{a}}{|\\boldsymbol{a}|^2}\\boldsymbol{a}=\\frac{1}{3}(\\boldsymbol{i}+\\boldsymbol{j}+\\boldsymbol{k})=\\frac{1}{3}\\boldsymbol{i}+\\frac{1}{3}\\boldsymbol{j}+\\frac{1}{3}\\boldsymbol{k}$$",
      keyPoint: "区分“投影（标量）”和“分力/投影向量（向量）”：分力 = $\\dfrac{\\boldsymbol{F}\\cdot\\boldsymbol{a}}{|\\boldsymbol{a}|^2}\\boldsymbol{a}$。"
    },
    {
      id: 11, sec: 1, typeId: 1, page: 160, kind: "solve", diff: 2, tags: ["技巧题", "易错陷阱"],
      prompt: "设 $\\boldsymbol{a}=\\boldsymbol{i}+\\boldsymbol{j},\\;\\boldsymbol{b}=\\boldsymbol{j}+\\boldsymbol{k}$，且三向量 $\\boldsymbol{a},\\boldsymbol{b}$ 和 $\\boldsymbol{c}$ 长度相等，两两的夹角相等，求 $\\boldsymbol{c}$。",
      answer: "$\\boldsymbol{c}=\\boldsymbol{i}+\\boldsymbol{k}$ 或 $\\boldsymbol{c}=-\\dfrac{1}{3}\\boldsymbol{i}+\\dfrac{4}{3}\\boldsymbol{j}-\\dfrac{1}{3}\\boldsymbol{k}$",
      hint: "设 $\\boldsymbol{c}=\\{x,y,z\\}$，由长度相等且两两夹角相等得 $\\boldsymbol{a}\\cdot\\boldsymbol{c}=\\boldsymbol{b}\\cdot\\boldsymbol{c}=\\boldsymbol{a}\\cdot\\boldsymbol{b}$ 和 $|\\boldsymbol{c}|^2=|\\boldsymbol{a}|^2$。",
      solution: "易知 $|\\boldsymbol{a}|=|\\boldsymbol{b}|=\\sqrt{2}$，$\\boldsymbol{a}\\cdot\\boldsymbol{b}=1$。<br>设 $\\boldsymbol{c}=\\{x,y,z\\}$。因三向量长度相等且两两夹角相等，故它们的两两数量积也相等：$$\\begin{cases}x+y=1\\\\y+z=1\\\\x^2+y^2+z^2=2\\end{cases}$$由前两式得 $x=z=1-y$，代入第三式：$$2(1-y)^2+y^2=2\\implies 3y^2-4y=0\\implies y=0\\text{ 或 }y=\\frac{4}{3}$$• 当 $y=0$ 时，$x=z=1$，得 $\\boldsymbol{c}=\\boldsymbol{i}+\\boldsymbol{k}$；<br>• 当 $y=\\dfrac{4}{3}$ 时，$x=z=-\\dfrac{1}{3}$，得 $\\boldsymbol{c}=-\\dfrac{1}{3}\\boldsymbol{i}+\\dfrac{4}{3}\\boldsymbol{j}-\\dfrac{1}{3}\\boldsymbol{k}$。<br>（几何上，这两组解关于 $\\boldsymbol{a},\\boldsymbol{b}$ 所在平面对称，故有两解！）",
      keyPoint: "切勿漏掉第二解！空间中与两已知等长向量等角等长的向量关于它们所在平面对称，必有两解。"
    },
    {
      id: 12, sec: 1, typeId: 1, page: 160, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "已知 $\\boldsymbol{a},\\boldsymbol{b}$ 均为非零向量，而 $|\\boldsymbol{a}+\\boldsymbol{b}|=|\\boldsymbol{a}-\\boldsymbol{b}|$，则（　）。",
      options: [
        { key: "A", text: "$\\boldsymbol{a}-\\boldsymbol{b}=\\boldsymbol{0}$" },
        { key: "B", text: "$\\boldsymbol{a}+\\boldsymbol{b}=\\boldsymbol{0}$" },
        { key: "C", text: "$\\boldsymbol{a}\\cdot\\boldsymbol{b}=0$" },
        { key: "D", text: "$\\boldsymbol{a}\\times\\boldsymbol{b}=\\boldsymbol{0}$" }
      ],
      answer: "C",
      hint: "两边平方展开，或从几何意义想：对角线相等的平行四边形是什么图形？",
      solution: "两边同时平方：$$|\\boldsymbol{a}|^2+2\\boldsymbol{a}\\cdot\\boldsymbol{b}+|\\boldsymbol{b}|^2=|\\boldsymbol{a}|^2-2\\boldsymbol{a}\\cdot\\boldsymbol{b}+|\\boldsymbol{b}|^2\\implies 4\\boldsymbol{a}\\cdot\\boldsymbol{b}=0\\implies \\boldsymbol{a}\\cdot\\boldsymbol{b}=0$$（几何上：对角线相等的平行四边形是矩形，邻边垂直。）故选 **C**。",
      keyPoint: "$|\\boldsymbol{a}+\\boldsymbol{b}|=|\\boldsymbol{a}-\\boldsymbol{b}|\\iff\\boldsymbol{a}\\perp\\boldsymbol{b}\\iff\\boldsymbol{a}\\cdot\\boldsymbol{b}=0$。"
    },
    {
      id: 13, sec: 1, typeId: 1, page: 160, kind: "proof", diff: 1, tags: ["高频必考", "经典母题"],
      prompt: "已知向量 $\\boldsymbol{a},\\boldsymbol{b},\\boldsymbol{c}$ 满足 $\\boldsymbol{a}+\\boldsymbol{b}+\\boldsymbol{c}=\\boldsymbol{0}$，证明：$\\boldsymbol{a}\\times\\boldsymbol{b}=\\boldsymbol{b}\\times\\boldsymbol{c}=\\boldsymbol{c}\\times\\boldsymbol{a}$。",
      answer: "见证明过程",
      hint: "用 $\\boldsymbol{a}$ 去左叉乘等式两端，再用 $\\boldsymbol{b}$ 去左叉乘等式两端！记住 $\\boldsymbol{a}\\times\\boldsymbol{a}=\\boldsymbol{0}$ 和反交换律。",
      solution: "<strong>证明：</strong>用 $\\boldsymbol{a}$ 从左边叉乘 $\\boldsymbol{a}+\\boldsymbol{b}+\\boldsymbol{c}=\\boldsymbol{0}$ 两边：<br>$$\\boldsymbol{a}\\times\\boldsymbol{a}+\\boldsymbol{a}\\times\\boldsymbol{b}+\\boldsymbol{a}\\times\\boldsymbol{c}=\\boldsymbol{0}$$因 $\\boldsymbol{a}\\times\\boldsymbol{a}=\\boldsymbol{0}$ 且 $\\boldsymbol{a}\\times\\boldsymbol{c}=-\\boldsymbol{c}\\times\\boldsymbol{a}$，故 $\\boldsymbol{a}\\times\\boldsymbol{b}=\\boldsymbol{c}\\times\\boldsymbol{a}$。<br>再用 $\\boldsymbol{b}$ 从左边叉乘 $\\boldsymbol{a}+\\boldsymbol{b}+\\boldsymbol{c}=\\boldsymbol{0}$ 两边：$$\\boldsymbol{b}\\times\\boldsymbol{a}+\\boldsymbol{b}\\times\\boldsymbol{b}+\\boldsymbol{b}\\times\\boldsymbol{c}=\\boldsymbol{0}$$因 $\\boldsymbol{b}\\times\\boldsymbol{b}=\\boldsymbol{0}$ 且 $\\boldsymbol{b}\\times\\boldsymbol{a}=-\\boldsymbol{a}\\times\\boldsymbol{b}$，故 $\\boldsymbol{a}\\times\\boldsymbol{b}=\\boldsymbol{b}\\times\\boldsymbol{c}$。<br>综上，$\\boldsymbol{a}\\times\\boldsymbol{b}=\\boldsymbol{b}\\times\\boldsymbol{c}=\\boldsymbol{c}\\times\\boldsymbol{a}$。证毕。",
      keyPoint: "三角形正弦定理的向量版证明：同一三角形用不同两边叉乘，有向面积完全相等。"
    },
    {
      id: 14, sec: 1, typeId: 2, page: 160, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "已知 $\\boldsymbol{a}=\\{3,-2,1\\},\\;\\boldsymbol{b}=\\{2,1,2\\},\\;\\boldsymbol{c}=\\{3,-1,2\\}$，判断向量 $\\boldsymbol{a},\\boldsymbol{b},\\boldsymbol{c}$ 是否共面。",
      answer: "不共面（混合积为 $3\\neq 0$）",
      hint: "三向量共面 $\\iff$ 混合积 $(\\boldsymbol{a}\\times\\boldsymbol{b})\\cdot\\boldsymbol{c}=0$。",
      solution: "计算混合积行列式：<br>$$(\\boldsymbol{a}\\times\\boldsymbol{b})\\cdot\\boldsymbol{c}=\\begin{vmatrix}3&-2&1\\\\2&1&2\\\\3&-1&2\\end{vmatrix}=3(2-(-2))-(-2)(4-6)+1(-2-3)=12-4-5=3\\neq 0$$因此向量 $\\boldsymbol{a},\\boldsymbol{b},\\boldsymbol{c}$ <strong>不共面</strong>。",
      keyPoint: "判三向量共面，直接写三阶行列式算混合积是否为 $0$。"
    },
    {
      id: 15, sec: 1, typeId: 2, page: 161, kind: "solve", diff: 2, tags: ["高频必考", "经典母题", "易错陷阱"],
      prompt: "已知 $\\boldsymbol{a}=\\boldsymbol{i},\\;\\boldsymbol{b}=\\boldsymbol{j}-2\\boldsymbol{k},\\;\\boldsymbol{c}=2\\boldsymbol{i}-2\\boldsymbol{j}+\\boldsymbol{k}$，求一单位向量 $\\boldsymbol{m}$，使 $\\boldsymbol{m}\\perp\\boldsymbol{c}$，且 $\\boldsymbol{m}$ 与 $\\boldsymbol{a},\\boldsymbol{b}$ 共面。",
      answer: "$\\pm\\left(\\dfrac{2}{3}\\boldsymbol{i}+\\dfrac{1}{3}\\boldsymbol{j}-\\dfrac{2}{3}\\boldsymbol{k}\\right)$",
      hint: "方法一：设 $\\boldsymbol{m}=u\\boldsymbol{a}+v\\boldsymbol{b}$，用 $\\boldsymbol{m}\\cdot\\boldsymbol{c}=0$ 和 $|\\boldsymbol{m}|=1$ 求解；方法二：$\\boldsymbol{m}\\parallel (\\boldsymbol{a}\\times\\boldsymbol{b})\\times\\boldsymbol{c}$。",
      solution: "<strong>解法一（线性组合法）：</strong><br>因为 $\\boldsymbol{a}=\\{1,0,0\\},\\;\\boldsymbol{b}=\\{0,1,-2\\}$ 不共线，由 $\\boldsymbol{m}$ 与 $\\boldsymbol{a},\\boldsymbol{b}$ 共面，可设：$$\\boldsymbol{m}=u\\boldsymbol{a}+v\\boldsymbol{b}=\\{u,\\;v,\\;-2v\\}$$由 $\\boldsymbol{m}\\perp\\boldsymbol{c}$ 得：$$\\boldsymbol{m}\\cdot\\boldsymbol{c}=2u-2v-2v=2u-4v=0\\implies u=2v$$于是 $\\boldsymbol{m}=v\\{2,1,-2\\}$。再由 $|\\boldsymbol{m}|=1$：$$|v|\\sqrt{2^2+1^2+(-2)^2}=3|v|=1\\implies v=\\pm\\frac{1}{3}$$故所求单位向量为：$$\\boldsymbol{m}=\\pm\\left(\\frac{2}{3}\\boldsymbol{i}+\\frac{1}{3}\\boldsymbol{j}-\\frac{2}{3}\\boldsymbol{k}\\right)$$（题干说“求一单位向量”，答其中任一个或两个都写均可，写 $\\pm$ 最严谨！）",
      keyPoint: "共面就设线性组合 $u\\boldsymbol{a}+v\\boldsymbol{b}$，垂直就点乘为 $0$，单位化就除以模长并注意 $\\pm$。"
    },
    {
      id: 16, sec: 1, typeId: 3, page: 161, kind: "fill", diff: 2, tags: ["高频必考"],
      prompt: "以向量 $\\boldsymbol{a}=\\boldsymbol{m}+2\\boldsymbol{n}$ 和 $\\boldsymbol{b}=\\boldsymbol{m}-3\\boldsymbol{n}$ 为边的三角形的面积为 ________，其中 $|\\boldsymbol{m}|=5,\\;|\\boldsymbol{n}|=3,\\;(\\widehat{\\boldsymbol{m},\\boldsymbol{n}})=\\dfrac{\\pi}{6}$。",
      answer: "$\\dfrac{75}{4}$",
      hint: "三角形面积 $S=\\dfrac{1}{2}|\\boldsymbol{a}\\times\\boldsymbol{b}|$，利用叉乘分配律和反交换律展开！",
      solution: "先算叉乘（记住 $\\boldsymbol{m}\\times\\boldsymbol{m}=\\boldsymbol{n}\\times\\boldsymbol{n}=\\boldsymbol{0}$，$\\boldsymbol{n}\\times\\boldsymbol{m}=-\\boldsymbol{m}\\times\\boldsymbol{n}$）：$$\\boldsymbol{a}\\times\\boldsymbol{b}=(\\boldsymbol{m}+2\\boldsymbol{n})\\times(\\boldsymbol{m}-3\\boldsymbol{n})=-3(\\boldsymbol{m}\\times\\boldsymbol{n})+2(\\boldsymbol{n}\\times\\boldsymbol{m})=-5(\\boldsymbol{m}\\times\\boldsymbol{n})$$因此三角形面积为：$$S=\\frac{1}{2}|\\boldsymbol{a}\\times\\boldsymbol{b}|=\\frac{5}{2}|\\boldsymbol{m}\\times\\boldsymbol{n}|=\\frac{5}{2}|\\boldsymbol{m}|\\,|\\boldsymbol{n}|\\sin\\frac{\\pi}{6}=\\frac{5}{2}\\times 5\\times 3\\times\\frac{1}{2}=\\mathbf{\\frac{75}{4}}$$",
      keyPoint: "千万别忘三角形面积公式前面有 $\\dfrac{1}{2}$，平行四边形才没有 $\\dfrac{1}{2}$！"
    },
    {
      id: 17, sec: 1, typeId: 3, page: 161, kind: "proof", diff: 2, tags: ["技巧题"],
      prompt: "已知向量 $\\overrightarrow{OA}=\\boldsymbol{a},\\;\\overrightarrow{OB}=\\boldsymbol{b},\\;\\angle ODA=\\dfrac{\\pi}{2}$（$D$ 为点 $A$ 在直线 $OB$ 上的垂足）。<br>(1) 证明：$\\triangle ODA$ 的面积等于 $\\dfrac{|\\boldsymbol{a}\\cdot\\boldsymbol{b}|\\cdot|\\boldsymbol{a}\\times\\boldsymbol{b}|}{2|\\boldsymbol{b}|^2}$；<br>(2) 当 $\\boldsymbol{a},\\boldsymbol{b}$ 的夹角 $\\theta$ 为何值时，$\\triangle ODA$ 的面积最大？",
      answer: "(1) 见证明；(2) $\\theta=\\dfrac{\\pi}{4}$（若允许 $\\theta$ 为钝角，还包括 $\\theta=\\dfrac{3\\pi}{4}$）",
      hint: "(1) 分别用 $|\\cos\\theta|$ 和 $\\sin\\theta$ 表示直角边 $OD$ 和 $DA$；(2) 面积化为 $\\dfrac{1}{4}|\\boldsymbol{a}|^2|\\sin 2\\theta|$。",
      solution: "<strong>(1) 证明：</strong>设 $\\theta=(\\widehat{\\boldsymbol{a},\\boldsymbol{b}})\\in[0,\\pi]$，在直角三角形 $\\triangle ODA$ 中：<br>• 底边 $OD=|\\boldsymbol{a}|\\,|\\cos\\theta|=\\dfrac{|\\boldsymbol{a}|\\,|\\boldsymbol{b}|\\,|\\cos\\theta|}{|\\boldsymbol{b}|}=\\dfrac{|\\boldsymbol{a}\\cdot\\boldsymbol{b}|}{|\\boldsymbol{b}|}$；<br>• 高 $DA=|\\boldsymbol{a}|\\sin\\theta=\\dfrac{|\\boldsymbol{a}|\\,|\\boldsymbol{b}|\\sin\\theta}{|\\boldsymbol{b}|}=\\dfrac{|\\boldsymbol{a}\\times\\boldsymbol{b}|}{|\\boldsymbol{b}|}$。<br>因此面积为：$$S_{\\triangle ODA}=\\frac{1}{2}OD\\cdot DA=\\frac{|\\boldsymbol{a}\\cdot\\boldsymbol{b}|\\cdot|\\boldsymbol{a}\\times\\boldsymbol{b}|}{2|\\boldsymbol{b}|^2}$$证毕。<br><strong>(2) 解：</strong>由 (1) 得：$$S_{\\triangle ODA}=\\frac{1}{2}|\\boldsymbol{a}|^2|\\cos\\theta|\\sin\\theta=\\frac{1}{4}|\\boldsymbol{a}|^2|\\sin 2\\theta|$$因 $|\\sin 2\\theta|\\le 1$，当 $|\\sin 2\\theta|=1$ 即 $2\\theta=\\dfrac{\\pi}{2}$ 或 $\\dfrac{3\\pi}{2}$ 时面积取得最大值 $\\dfrac{1}{4}|\\boldsymbol{a}|^2$。故当 $\\theta=\\mathbf{\\dfrac{\\pi}{4}}$（结合图 6-1 锐角情形；广义上还包括 $\\dfrac{3\\pi}{4}$）时，$\\triangle ODA$ 面积最大。",
      keyPoint: "用三角恒等式 $\\sin\\theta\\cos\\theta=\\dfrac{1}{2}\\sin 2\\theta$ 秒求极值。"
    },

    // ===== 第二节 空间平面和直线 [18]-[37] =====
    {
      id: 18, sec: 2, typeId: 4, page: 164, kind: "solve", diff: 1, tags: ["高频必考", "经典母题"],
      prompt: "一平面过 $M_1(1,1,1)$ 和 $M_2(0,1,-1)$，且垂直于平面 $x+y+z=0$，求其方程。",
      answer: "$2x-y-z=0$",
      hint: "法向量 $\\boldsymbol{n}$ 同时垂直于 $\\overrightarrow{M_1M_2}$ 和已知平面的法向量 $\\boldsymbol{n}_1=\\{1,1,1\\}$，直接叉乘！",
      solution: "所求平面包含向量 $\\overrightarrow{M_1M_2}=\\{-1,0,-2\\}$，又垂直于法向量为 $\\boldsymbol{n}_1=\\{1,1,1\\}$ 的平面，故所求平面的法向量可取：$$\\boldsymbol{n}=\\overrightarrow{M_1M_2}\\times\\boldsymbol{n}_1=\\begin{vmatrix}\\boldsymbol{i}&\\boldsymbol{j}&\\boldsymbol{k}\\\\-1&0&-2\\\\1&1&1\\end{vmatrix}=\\{2,-1,-1\\}$$由点法式（过 $M_1(1,1,1)$）：$$2(x-1)-(y-1)-(z-1)=0\\implies \\mathbf{2x-y-z=0}$$",
      keyPoint: "平面过两点且垂直另一平面：直接叉乘 $\\overrightarrow{M_1M_2}\\times\\boldsymbol{n}_1$ 得法向量，零误差！"
    },
    {
      id: 19, sec: 2, typeId: 4, page: 164, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "过三个点 $P(2,3,0),\\;Q(-2,-3,4),\\;R(0,6,0)$ 的平面方程是 ________。",
      answer: "$3x+2y+6z-12=0$",
      hint: "算 $\\boldsymbol{n}=\\overrightarrow{PQ}\\times\\overrightarrow{PR}$，约去公因数后再代入点 $P$ 写点法式。",
      solution: "计算平面内两向量：$\\overrightarrow{PQ}=\\{-4,-6,4\\}$，$\\overrightarrow{PR}=\\{-2,3,0\\}$。<br>法向量：$$\\overrightarrow{PQ}\\times\\overrightarrow{PR}=\\begin{vmatrix}\\boldsymbol{i}&\\boldsymbol{j}&\\boldsymbol{k}\\\\-4&-6&4\\\\-2&3&0\\end{vmatrix}=\\{-12,-8,-24\\}=-4\\{3,2,6\\}$$取简化法向量 $\\boldsymbol{n}=\\{3,2,6\\}$，过点 $P(2,3,0)$ 得：$$3(x-2)+2(y-3)+6z=0\\implies \\mathbf{3x+2y+6z-12=0}$$检验 $Q(-2,-3,4)$：$-6-6+24-12=0$；检验 $R(0,6,0)$：$0+12+0-12=0$，完全正确！",
      keyPoint: "三点求平面用叉乘法比展开三阶行列式更快、更不易算错！"
    },
    {
      id: 20, sec: 2, typeId: 4, page: 164, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "求过 $z$ 轴及点 $(1,1,1)$ 的平面方程。",
      answer: "$x-y=0$",
      hint: "过 $z$ 轴的平面方程不含 $z$ 和常数项，直接设为 $Ax+By=0$！",
      solution: "因平面过 $z$ 轴，方程中不含变量 $z$ 与常数项，故可设为 $Ax+By=0$（$A,B$ 不全为零）。<br>将点 $(1,1,1)$ 代入得 $A+B=0\\implies B=-A$，取 $A=1,B=-1$，即得平面方程：$$\\mathbf{x-y=0}$$",
      keyPoint: "牢记特殊平面：过 $z$ 轴 $\\Rightarrow Ax+By=0$；平行于 $z$ 轴 $\\Rightarrow Ax+By+D=0$。"
    },
    {
      id: 21, sec: 2, typeId: 4, page: 164, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "设平面经过原点及点 $(6,-3,2)$，且与平面 $4x-y+2z=8$ 垂直，则此平面方程为 ________。",
      answer: "$2x+2y-3z=0$",
      hint: "同 [18] 题：法向量 $\\boldsymbol{n}=\\{6,-3,2\\}\\times\\{4,-1,2\\}$，且过原点故 $D=0$。",
      solution: "法向量同时垂直于 $\\{6,-3,2\\}$ 与 $\\{4,-1,2\\}$：$$\\boldsymbol{n}=\\begin{vmatrix}\\boldsymbol{i}&\\boldsymbol{j}&\\boldsymbol{k}\\\\6&-3&2\\\\4&-1&2\\end{vmatrix}=\\{-4,-4,6\\}=-2\\{2,2,-3\\}$$因过原点，平面方程为 $\\mathbf{2x+2y-3z=0}$。",
      keyPoint: "过原点的平面常数项 $D$ 必为 $0$，算完顺手代入 $(6,-3,2)$：$12-6-6=0$！"
    },
    {
      id: 22, sec: 2, typeId: 4, page: 164, kind: "solve", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "一平面与原点的距离为 $6$，且在三坐标轴上的截距之比 $a:b:c=1:3:2$，求该平面方程。",
      answer: "$6x+2y+3z\\pm 42=0$（即 $6x+2y+3z-42=0$ 或 $6x+2y+3z+42=0$）",
      hint: "设截距分别为 $t,3t,2t$（$t\\neq 0$），写截距式化为一般式，再用原点到平面距离公式等于 $6$ 求解 $t$（注意绝对值有正负两解！）。",
      solution: "依题意设三截距为 $a=t,\\;b=3t,\\;c=2t$（$t\\neq 0$），平面截距式方程为：$$\\frac{x}{t}+\\frac{y}{3t}+\\frac{z}{2t}=1$$两边同乘 $6t$ 化为一般式：$$6x+2y+3z-6t=0$$由原点 $(0,0,0)$ 到该平面的距离为 $6$ 得：$$\\frac{|-6t|}{\\sqrt{6^2+2^2+3^2}}=\\frac{6|t|}{7}=6\\implies |t|=7\\implies t=\\pm 7$$故所求平面方程为 $\\mathbf{6x+2y+3z-42=0}$ 或 $\\mathbf{6x+2y+3z+42=0}$（可合写为 $6x+2y+3z\\pm 42=0$）。",
      keyPoint: "距离公式里的绝对值会产生 $\\pm$ 两解，漏写负号是高频失分点！"
    },
    {
      id: 23, sec: 2, typeId: 4, page: 164, kind: "solve", diff: 1, tags: ["高频必考", "易错陷阱"],
      prompt: "求与平面 $6x+3y+2z+12=0$ 平行，而使点 $(0,2,-1)$ 与这两平面的距离相等的平面方程。",
      answer: "$6x+3y+2z-20=0$",
      hint: "设所求平行平面为 $6x+3y+2z+D=0$（$D\\neq 12$），列点到两平面距离相等的绝对值方程。",
      solution: "设所求平面为 $6x+3y+2z+D=0$（$D\\neq 12$）。<br>点 $(0,2,-1)$ 到原平面的距离为：$$d_1=\\frac{|6\\times 0+3\\times 2+2\\times(-1)+12|}{\\sqrt{6^2+3^2+2^2}}=\\frac{16}{7}$$到所求平面的距离为：$$d_2=\\frac{|6\\times 0+3\\times 2+2\\times(-1)+D|}{7}=\\frac{|D+4|}{7}$$由 $d_2=d_1$ 得 $|D+4|=16\\implies D+4=\\pm 16$，解得 $D=12$（即原平面本身，舍去）或 $D=-20$。<br>故所求平面方程为 $\\mathbf{6x+3y+2z-20=0}$。",
      keyPoint: "与已知平面平行且等距（在点两侧），记得排除与原平面重合的解 $D=12$！"
    },
    {
      id: 24, sec: 2, typeId: 4, page: 165, kind: "solve", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "平面过 $z$ 轴，且与平面 $2x+y-\\sqrt{5}z=0$ 的夹角为 $\\dfrac{\\pi}{3}$，求此平面方程。",
      answer: "$x+3y=0$ 或 $3x-y=0$",
      hint: "设所求平面为 $Ax+By=0$，法向量 $\\boldsymbol{n}=\\{A,B,0\\}$，用两平面夹角余弦公式 $\\cos\\dfrac{\\pi}{3}=\\dfrac{1}{2}$ 求解 $A:B$。",
      solution: "因平面过 $z$ 轴，设其方程为 $Ax+By=0$，法向量 $\\boldsymbol{n}=\\{A,B,0\\}$。<br>已知平面法向量 $\\boldsymbol{n}_1=\\{2,1,-\\sqrt{5}\\}$，且 $|\\boldsymbol{n}_1|=\\sqrt{4+1+5}=\\sqrt{10}$。由夹角公式：$$\\cos\\frac{\\pi}{3}=\\frac{|2A+B|}{\\sqrt{A^2+B^2}\\cdot\\sqrt{10}}=\\frac{1}{2}$$两边平方去根号并化简：$$4(2A+B)^2=10(A^2+B^2)\\implies 6A^2+16AB-6B^2=0$$即 $3A^2+8AB-3B^2=0$，因式分解得：$$(3A-B)(A+3B)=0$$• 当 $B=3A$ 时，得平面 $\\mathbf{x+3y=0}$；<br>• 当 $A=3B$ 时，得平面 $\\mathbf{3x-y=0}$。",
      keyPoint: "二次齐次方程 $(3A-B)(A+3B)=0$ 恰好给出两个不同平面，别忘了夹角公式分子要加绝对值！"
    },
    {
      id: 25, sec: 2, typeId: 5, page: 165, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "过点 $M_0(2,4,0)$ 且与直线 $L_1:\\begin{cases}x+2z-1=0,\\\\y-3z-2=0\\end{cases}$ 平行的直线方程是 ________。",
      answer: "$\\dfrac{x-2}{-2}=\\dfrac{y-4}{3}=\\dfrac{z}{1}$（或 $\\dfrac{x-2}{2}=\\dfrac{y-4}{-3}=\\dfrac{z}{-1}$）",
      hint: "两平面交线的方向向量 $\\boldsymbol{s}=\\boldsymbol{n}_1\\times\\boldsymbol{n}_2$。",
      solution: "直线 $L_1$ 是两平面的交线，法向量分别为 $\\boldsymbol{n}_1=\\{1,0,2\\},\\;\\boldsymbol{n}_2=\\{0,1,-3\\}$。<br>故 $L_1$ 的方向向量为：$$\\boldsymbol{s}=\\boldsymbol{n}_1\\times\\boldsymbol{n}_2=\\begin{vmatrix}\\boldsymbol{i}&\\boldsymbol{j}&\\boldsymbol{k}\\\\1&0&2\\\\0&1&-3\\end{vmatrix}=\\{-2,3,1\\}$$（也可直接从方程组反解 $x=1-2z,\\;y=2+3z$ 得 $\\boldsymbol{s}=\\{-2,3,1\\}$！）<br>故所求直线对称式方程为：$$\\mathbf{\\frac{x-2}{-2}=\\frac{y-4}{3}=\\frac{z}{1}}$$",
      keyPoint: "当直线方程很干净时（如 $x,y$ 都能直接用 $z$ 表示），直接反解比叉乘还快！"
    },
    {
      id: 26, sec: 2, typeId: 5, page: 165, kind: "fill", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "已知直线 $L$ 过点 $M_0(-1,0,4)$，且与直线 $L_1:\\begin{cases}x+2y-z=0,\\\\x+2y+2z+4=0\\end{cases}$ 垂直，又与平面 $\\pi:3x-4y+z-10=0$ 平行，则直线 $L$ 的方程是 ________。",
      answer: "$\\dfrac{x+1}{1}=\\dfrac{y}{2}=\\dfrac{z-4}{5}$",
      hint: "先求 $L_1$ 的方向向量 $\\boldsymbol{s}_1=\\boldsymbol{n}_1\\times\\boldsymbol{n}_2$，再把 $\\boldsymbol{s}_1$ 与平面法向量 $\\boldsymbol{n}_\\pi$ 叉乘得 $\\boldsymbol{s}$！",
      solution: "先求 $L_1$ 的方向向量：$$\\boldsymbol{s}_1=\\{1,2,-1\\}\\times\\{1,2,2\\}=\\begin{vmatrix}\\boldsymbol{i}&\\boldsymbol{j}&\\boldsymbol{k}\\\\1&2&-1\\\\1&2&2\\end{vmatrix}=\\{6,-3,0\\}\\parallel\\{2,-1,0\\}$$因为 $L\\perp L_1$ 且 $L\\parallel\\pi$（即 $\\boldsymbol{s}\\perp\\boldsymbol{n}_\\pi=\\{3,-4,1\\}$），故 $L$ 的方向向量为：$$\\boldsymbol{s}=\\boldsymbol{s}_1\\times\\boldsymbol{n}_\\pi=\\begin{vmatrix}\\boldsymbol{i}&\\boldsymbol{j}&\\boldsymbol{k}\\\\2&-1&0\\\\3&-4&1\\end{vmatrix}=\\{-1,-2,-5\\}\\parallel\\{1,2,5\\}$$过点 $M_0(-1,0,4)$ 的直线方程为：$$\\mathbf{\\frac{x+1}{1}=\\frac{y}{2}=\\frac{z-4}{5}}$$",
      keyPoint: "方向向量同时垂直两个向量：做两次叉乘即可，最后记得约去负号或公因数化到最简。"
    },
    {
      id: 27, sec: 2, typeId: 5, page: 165, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "求过点 $M_0(0,2,4)$，且与两个平面 $\\pi_1,\\pi_2$ 都平行的直线方程，其中 $\\pi_1:x+y-2z-1=0;\\;\\pi_2:x+2y-z+1=0$。",
      answer: "$\\dfrac{x}{3}=\\dfrac{y-2}{-1}=\\dfrac{z-4}{1}$",
      hint: "与两平面都平行 $\\iff$ 方向向量 $\\boldsymbol{s}$ 同时垂直于 $\\boldsymbol{n}_1$ 和 $\\boldsymbol{n}_2$。",
      solution: "两平面的法向量为 $\\boldsymbol{n}_1=\\{1,1,-2\\},\\;\\boldsymbol{n}_2=\\{1,2,-1\\}$。<br>所求直线的方向向量为：$$\\boldsymbol{s}=\\boldsymbol{n}_1\\times\\boldsymbol{n}_2=\\begin{vmatrix}\\boldsymbol{i}&\\boldsymbol{j}&\\boldsymbol{k}\\\\1&1&-2\\\\1&2&-1\\end{vmatrix}=\\{3,-1,1\\}$$过点 $M_0(0,2,4)$ 的直线方程为：$$\\mathbf{\\frac{x}{3}=\\frac{y-2}{-1}=\\frac{z-4}{1}}$$",
      keyPoint: "平行于两平面的直线方向向量 = 两平面交线的方向向量 = $\\boldsymbol{n}_1\\times\\boldsymbol{n}_2$。"
    },
    {
      id: 28, sec: 2, typeId: 5, page: 165, kind: "solve", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "求过点 $M_1(-1,0,4)$，且与平面 $\\pi_1:3x-4y+z-10=0$ 平行，又与直线 $L_1:\\dfrac{x+1}{3}=\\dfrac{y-3}{1}=\\dfrac{z}{2}$ 相交的直线 $L$ 的方程。",
      answer: "$\\dfrac{x+1}{48}=\\dfrac{y}{37}=\\dfrac{z-4}{4}$",
      hint: "将 $L_1$ 化为参数方程设出交点 $Q(-1+3t,3+t,2t)$，再由 $\\overrightarrow{M_1Q}\\perp\\boldsymbol{n}_1$ 求出 $t$。",
      solution: "设直线 $L$ 与 $L_1$ 的交点为 $Q$。由 $L_1$ 的参数方程可设 $Q(-1+3t,\\;3+t,\\;2t)$。<br>则直线 $L$ 的方向向量为：$$\\overrightarrow{M_1Q}=\\{3t,\\;t+3,\\;2t-4\\}$$因 $L\\parallel\\pi_1$，故 $\\overrightarrow{M_1Q}\\perp\\boldsymbol{n}_1=\\{3,-4,1\\}$：$$3(3t)-4(t+3)+1(2t-4)=0\\implies 7t-16=0\\implies t=\\frac{16}{7}$$代回得：$$\\overrightarrow{M_1Q}=\\left\\{\\frac{48}{7},\\;\\frac{37}{7},\\;\\frac{4}{7}\\right\\}\\parallel\\{48,37,4\\}$$故所求直线 $L$ 的对称式方程为：$$\\mathbf{\\frac{x+1}{48}=\\frac{y}{37}=\\frac{z-4}{4}}$$",
      keyPoint: "“过一点、平行一平面、相交一直线”：用参数方程设交点 $Q$ 是最稳最快的一招！"
    },
    {
      id: 29, sec: 2, typeId: 5, page: 165, kind: "solve", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "设直线 $L$ 过点 $P_0(1,1,1)$，并且与直线 $L_1:x=\\dfrac{y}{2}=\\dfrac{z}{3}$ 相交，与直线 $L_2:\\dfrac{x-1}{2}=\\dfrac{y-2}{1}=\\dfrac{z-3}{4}$ 垂直，求直线 $L$ 的方程。",
      answer: "$\\dfrac{x-1}{9}=\\dfrac{y-1}{2}=\\dfrac{z-1}{-5}$",
      hint: "同 [28] 题！在 $L_1$ 上设交点 $Q(t,2t,3t)$，利用 $\\overrightarrow{P_0Q}\\perp\\boldsymbol{s}_2=\\{2,1,4\\}$ 求出 $t$。",
      solution: "设 $L$ 与 $L_1$ 的交点为 $Q(t,2t,3t)$，则直线 $L$ 的方向向量为：$$\\overrightarrow{P_0Q}=\\{t-1,\\;2t-1,\\;3t-1\\}$$因 $L\\perp L_2$，其方向向量 $\\boldsymbol{s}_2=\\{2,1,4\\}$ 满足 $\\overrightarrow{P_0Q}\\cdot\\boldsymbol{s}_2=0$：$$2(t-1)+1(2t-1)+4(3t-1)=0\\implies 16t-7=0\\implies t=\\frac{7}{16}$$代回得：$$\\overrightarrow{P_0Q}=\\left\\{-\\frac{9}{16},\\;-\\frac{2}{16},\\;\\frac{5}{16}\\right\\}\\parallel\\{9,2,-5\\}$$故所求直线 $L$ 的方程为：$$\\mathbf{\\frac{x-1}{9}=\\frac{y-1}{2}=\\frac{z-1}{-5}}$$",
      keyPoint: "同 [28] 题完全一模一样的套路：参数设交点 + 点乘垂直 = $0$。"
    },
    {
      id: 30, sec: 2, typeId: 5, page: 166, kind: "solve", diff: 3, tags: ["技巧题", "经典母题"],
      prompt: "求与已知直线 $L_1:\\dfrac{x+3}{2}=\\dfrac{y-5}{1}=\\dfrac{z}{1}$ 和 $L_2:\\dfrac{x-3}{1}=\\dfrac{y+1}{4}=\\dfrac{z}{1}$ 都相交，且与 $L_3:\\dfrac{x+2}{3}=\\dfrac{y-1}{2}=\\dfrac{z-3}{1}$ 平行的直线方程。",
      answer: "$\\dfrac{x+3}{3}=\\dfrac{y-5}{2}=\\dfrac{z}{1}$（或写成 $\\dfrac{x-6}{3}=\\dfrac{y-11}{2}=\\dfrac{z-3}{1}$）",
      hint: "在 $L_1,L_2$ 上分别用参数 $s,t$ 设交点 $P_1,P_2$，令 $\\overrightarrow{P_1P_2}=k\\{3,2,1\\}$ 解方程组！",
      solution: "设所求直线与 $L_1,L_2$ 的交点分别为：<br>$$P_1(-3+2s,\\;5+s,\\;s),\\qquad P_2(3+t,\\;-1+4t,\\;t)$$则 $\\overrightarrow{P_1P_2}=\\{6+t-2s,\\;-6+4t-s,\\;t-s\\}$。<br>因为所求直线平行于 $L_3$，故存在实数 $k$ 使 $\\overrightarrow{P_1P_2}=k\\{3,2,1\\}$：$$\\begin{cases}6+t-2s=3k\\\\-6+4t-s=2k\\\\t-s=k\\end{cases}$$由第三式得 $t=s+k$，代入第一、二式：$$\\begin{cases}6-s+k=3k\\\\-6+3s+4k=2k\\end{cases}\\implies\\begin{cases}s+2k=6\\\\3s+2k=6\\end{cases}$$两式相减得 $2s=0\\implies s=0$，进而 $k=3,\\;t=3$。<br>于是交点为 $P_1(-3,5,0)$（及 $P_2(6,11,3)$），故直线方程为：$$\\mathbf{\\frac{x+3}{3}=\\frac{y-5}{2}=\\frac{z}{1}}$$",
      keyPoint: "两头设参解比例方程，比“两平面相交法”简洁且不容易出错！"
    },
    {
      id: 31, sec: 2, typeId: 6, page: 166, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "设有直线 $L_1:\\dfrac{x-1}{1}=\\dfrac{y-5}{-2}=\\dfrac{z+8}{1}$ 与 $L_2:\\begin{cases}x-y=6,\\\\2y+z=3,\\end{cases}$ 则 $L_1$ 与 $L_2$ 的夹角为（　）。",
      options: [
        { key: "A", text: "$\\dfrac{\\pi}{6}$" },
        { key: "B", text: "$\\dfrac{\\pi}{4}$" },
        { key: "C", text: "$\\dfrac{\\pi}{3}$" },
        { key: "D", text: "$\\dfrac{\\pi}{2}$" }
      ],
      answer: "C",
      hint: "先求 $L_2$ 的方向向量 $\\boldsymbol{s}_2=\\{1,-1,0\\}\\times\\{0,2,1\\}$，再套两直线夹角余弦公式。",
      solution: "$L_1$ 的方向向量为 $\\boldsymbol{s}_1=\\{1,-2,1\\}$；<br>$L_2$ 的方向向量为：$$\\boldsymbol{s}_2=\\begin{vmatrix}\\boldsymbol{i}&\\boldsymbol{j}&\\boldsymbol{k}\\\\1&-1&0\\\\0&2&1\\end{vmatrix}=\\{-1,-1,2\\}$$代入夹角公式：$$\\cos\\theta=\\frac{|\\boldsymbol{s}_1\\cdot\\boldsymbol{s}_2|}{|\\boldsymbol{s}_1|\\,|\\boldsymbol{s}_2|}=\\frac{|-1+2+2|}{\\sqrt{6}\\cdot\\sqrt{6}}=\\frac{3}{6}=\\frac{1}{2}$$故 $\\theta=\\dfrac{\\pi}{3}$。选 **C**。",
      keyPoint: "两直线夹角范围是 $\\left[0,\\dfrac{\\pi}{2}\\right]$，所以余弦公式分子一定要加绝对值！"
    },
    {
      id: 32, sec: 2, typeId: 6, page: 166, kind: "mcq", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "设有直线 $L:\\begin{cases}x+3y+2z+1=0,\\\\2x-y-10z+3=0\\end{cases}$ 及平面 $\\pi:4x-2y+z-2=0$，则直线 $L$（　）。",
      options: [
        { key: "A", text: "平行于 $\\pi$" },
        { key: "B", text: "在 $\\pi$ 上" },
        { key: "C", text: "垂直于 $\\pi$" },
        { key: "D", text: "与 $\\pi$ 斜交" }
      ],
      answer: "C",
      hint: "求出直线 $L$ 的方向向量 $\\boldsymbol{s}=\\boldsymbol{n}_1\\times\\boldsymbol{n}_2$，与平面法向量 $\\boldsymbol{n}=\\{4,-2,1\\}$ 比较是否成比例！",
      solution: "计算直线 $L$ 的方向向量：$$\\boldsymbol{s}=\\begin{vmatrix}\\boldsymbol{i}&\\boldsymbol{j}&\\boldsymbol{k}\\\\1&3&2\\\\2&-1&-10\\end{vmatrix}=\\{-28,\\;14,\\;-7\\}=-7\\{4,-2,1\\}$$而平面 $\\pi$ 的法向量恰好为 $\\boldsymbol{n}=\\{4,-2,1\\}$！<br>可见 $\\boldsymbol{s}=-7\\boldsymbol{n}$，即 $\\boldsymbol{s}\\parallel\\boldsymbol{n}$，因此直线 $L$ <strong>垂直于 $\\pi$</strong>。选 **C**。",
      keyPoint: "注意别一看见题目有“平行 / 在平面上”就先算点乘，算完 $\\boldsymbol{s}$ 直接看是否成比例！"
    },
    {
      id: 33, sec: 2, typeId: 7, page: 166, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "点 $(2,1,0)$ 到平面 $3x+4y+5z=0$ 的距离 $d=$ ________。",
      answer: "$\\sqrt{2}$",
      hint: "直接套点到平面距离公式 $d=\\dfrac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^2+B^2+C^2}}$。",
      solution: "$$d=\\frac{|3\\times 2+4\\times 1+5\\times 0|}{\\sqrt{3^2+4^2+5^2}}=\\frac{10}{\\sqrt{50}}=\\frac{10}{5\\sqrt{2}}=\\mathbf{\\sqrt{2}}$$",
      keyPoint: "送分题，分母根号下记得是 $A^2+B^2+C^2$，结果记得分母有理化。"
    },
    {
      id: 34, sec: 2, typeId: 7, page: 166, kind: "solve", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "求点 $P(3,-1,2)$ 到直线 $L:\\begin{cases}x+y-z+1=0,\\\\2x-y+z-4=0\\end{cases}$ 的距离。",
      answer: "$\\dfrac{3\\sqrt{2}}{2}$",
      hint: "先在 $L$ 上找一点 $M_0$ 并求出方向向量 $\\boldsymbol{s}$，再套点到直线距离公式 $d=\\dfrac{|\\overrightarrow{M_0P}\\times\\boldsymbol{s}|}{|\\boldsymbol{s}|}$。",
      solution: "<strong>Step 1（找线上点 $M_0$ 与方向向量 $\\boldsymbol{s}$）：</strong><br>令 $z=0$，解 $\\begin{cases}x+y=-1\\\\2x-y=4\\end{cases}$ 得 $x=1,y=-2$，故取 $M_0(1,-2,0)$。<br>$$\\boldsymbol{s}=\\{1,1,-1\\}\\times\\{2,-1,1\\}=\\begin{vmatrix}\\boldsymbol{i}&\\boldsymbol{j}&\\boldsymbol{k}\\\\1&1&-1\\\\2&-1&1\\end{vmatrix}=\\{0,-3,-3\\}\\parallel\\{0,1,1\\}$$取 $\\boldsymbol{s}_0=\\{0,1,1\\}$。<br><strong>Step 2（套距离公式）：</strong><br>$\\overrightarrow{M_0P}=\\{2,1,2\\}$，叉乘得：$$\\overrightarrow{M_0P}\\times\\boldsymbol{s}_0=\\begin{vmatrix}\\boldsymbol{i}&\\boldsymbol{j}&\\boldsymbol{k}\\\\2&1&2\\\\0&1&1\\end{vmatrix}=\\{-1,-2,2\\}$$故距离为：$$d=\\frac{|\\overrightarrow{M_0P}\\times\\boldsymbol{s}_0|}{|\\boldsymbol{s}_0|}=\\frac{\\sqrt{(-1)^2+(-2)^2+2^2}}{\\sqrt{0^2+1^2+1^2}}=\\frac{3}{\\sqrt{2}}=\\mathbf{\\frac{3\\sqrt{2}}{2}}$$",
      keyPoint: "先将方向向量约简成 $\\{0,1,1\\}$ 再叉乘，计算量骤降！"
    },
    {
      id: 35, sec: 2, typeId: 7, page: 166, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "求点 $P(1,2,-1)$ 到直线 $L:\\dfrac{x-1}{2}=\\dfrac{y+1}{-1}=\\dfrac{z-2}{3}$ 的距离。",
      answer: "$\\dfrac{3\\sqrt{42}}{7}$",
      hint: "直接取 $M_0(1,-1,2)$ 和 $\\boldsymbol{s}=\\{2,-1,3\\}$，计算 $\\dfrac{|\\overrightarrow{M_0P}\\times\\boldsymbol{s}|}{|\\boldsymbol{s}|}$。",
      solution: "直线上取点 $M_0(1,-1,2)$，方向向量 $\\boldsymbol{s}=\\{2,-1,3\\}$。<br>于是 $\\overrightarrow{M_0P}=\\{0,3,-3\\}$，计算叉乘：$$\\overrightarrow{M_0P}\\times\\boldsymbol{s}=\\begin{vmatrix}\\boldsymbol{i}&\\boldsymbol{j}&\\boldsymbol{k}\\\\0&3&-3\\\\2&-1&3\\end{vmatrix}=\\{6,-6,-6\\}$$模长 $|\\overrightarrow{M_0P}\\times\\boldsymbol{s}|=6\\sqrt{3}$，$|\\boldsymbol{s}|=\\sqrt{4+1+9}=\\sqrt{14}$，故：$$d=\\frac{6\\sqrt{3}}{\\sqrt{14}}=\\frac{6\\sqrt{42}}{14}=\\mathbf{\\frac{3\\sqrt{42}}{7}}$$",
      keyPoint: "叉乘完发现结果都是 $6$ 的倍数，直接提公因数 $6$ 再算模长！"
    },
    {
      id: 36, sec: 2, typeId: 8, page: 167, kind: "solve", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "已知 $l_1:\\dfrac{x+2}{3}=\\dfrac{y-3}{1}=\\dfrac{z}{-2},\\;\\boldsymbol{a}=(3,1,-2)$，$l_2$ 过点 $M(3,2,1)$ 且与向量 $\\boldsymbol{b}=(0,2,3)$ 平行，计算 $\\boldsymbol{a}\\times\\boldsymbol{b}$，并求直线 $l_1$ 与 $l_2$ 的距离。",
      answer: "$\\boldsymbol{a}\\times\\boldsymbol{b}=(7,-9,6)$；距离 $d=\\dfrac{25\\sqrt{166}}{83}$",
      hint: "套异面直线距离公式 $d=\\dfrac{|\\overrightarrow{P_1P_2}\\cdot(\\boldsymbol{a}\\times\\boldsymbol{b})|}{|\\boldsymbol{a}\\times\\boldsymbol{b}|}$，其中 $P_1(-2,3,0),\\;P_2(3,2,1)$。",
      solution: "<strong>(1) 计算 $\\boldsymbol{a}\\times\\boldsymbol{b}$：</strong>$$\\boldsymbol{a}\\times\\boldsymbol{b}=\\begin{vmatrix}\\boldsymbol{i}&\\boldsymbol{j}&\\boldsymbol{k}\\\\3&1&-2\\\\0&2&3\\end{vmatrix}=(3+4)\\boldsymbol{i}-(9-0)\\boldsymbol{j}+(6-0)\\boldsymbol{k}=\\mathbf{(7,-9,6)}$$其模长为 $|\\boldsymbol{a}\\times\\boldsymbol{b}|=\\sqrt{7^2+(-9)^2+6^2}=\\sqrt{49+81+36}=\\sqrt{166}$。<br><strong>(2) 求两异面直线距离：</strong><br>在 $l_1$ 上取点 $P_1(-2,3,0)$，在 $l_2$ 上取点 $P_2=M(3,2,1)$，则 $\\overrightarrow{P_1P_2}=(5,-1,1)$。<br>混合积为：$$\\overrightarrow{P_1P_2}\\cdot(\\boldsymbol{a}\\times\\boldsymbol{b})=5\\times 7+(-1)\\times(-9)+1\\times 6=35+9+6=50\\neq 0$$（说明两直线确为异面直线。）因此距离为：$$d=\\frac{|\\overrightarrow{P_1P_2}\\cdot(\\boldsymbol{a}\\times\\boldsymbol{b})|}{|\\boldsymbol{a}\\times\\boldsymbol{b}|}=\\frac{50}{\\sqrt{166}}=\\mathbf{\\frac{25\\sqrt{166}}{83}}$$",
      keyPoint: "先算公垂向量 $\\boldsymbol{a}\\times\\boldsymbol{b}$，再把 $\\overrightarrow{P_1P_2}$ 往公垂向量上做投影就得公垂线段长！"
    },
    {
      id: 37, sec: 2, typeId: 9, page: 167, kind: "solve", diff: 1, tags: ["高频必考", "经典母题"],
      prompt: "过点 $(1,-1,2)$，作直线 $\\dfrac{x+1}{1}=\\dfrac{y-1}{2}=\\dfrac{z}{1}$ 的垂线，求垂足的坐标。",
      answer: "$(-1,1,0)$",
      hint: "把直线化为参数方程设垂足为 $Q(-1+t,1+2t,t)$，利用 $\\overrightarrow{PQ}\\cdot\\boldsymbol{s}=0$ 解出 $t$！",
      solution: "记已知点 $P(1,-1,2)$，直线的方向向量 $\\boldsymbol{s}=\\{1,2,1\\}$。<br>设垂足坐标为 $Q(-1+t,\\;1+2t,\\;t)$，则：$$\\overrightarrow{PQ}=\\{t-2,\\;2t+2,\\;t-2\\}$$由 $\\overrightarrow{PQ}\\perp\\boldsymbol{s}$ 得：$$1(t-2)+2(2t+2)+1(t-2)=0\\implies 6t=0\\implies t=0$$将 $t=0$ 代回参数方程，得垂足坐标为 $\\mathbf{(-1,1,0)}$。",
      keyPoint: "求点到直线的垂足，永远优先“设参数 $t$ + 点乘方向向量 = $0$”，三行出答案！"
    },

    // ===== 第三节 空间曲面和空间曲线 [38]-[39] =====
    {
      id: 38, sec: 3, typeId: 10, page: 168, kind: "solve", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "请指出下列二次曲面的名称，并作草图：<br>(1) $16x^2-9y^2-9z^2=-25$；　(2) $16x^2-9y^2-9z^2=25$；<br>(3) $y^2+z^2=4x$；　(4) $2(x-1)^2+(y-2)^2-(z-3)^2=0$。",
      answer: "(1) 单叶旋转双曲面；(2) 双叶旋转双曲面；(3) 旋转抛物面；(4) 椭圆锥面",
      hint: "将常数项化为 $1$（或 $0$），对照标准方程看正负号个数及哪两个变量的系数相同！",
      solution: "<strong>(1) 单叶旋转双曲面：</strong><br>两边同除以 $-25$ 化为标准式：$$\\frac{y^2}{(5/3)^2}+\\frac{z^2}{(5/3)^2}-\\frac{x^2}{(5/4)^2}=1$$两正一负 $=1$，且 $y^2,z^2$ 系数相同，故为以 $x$ 轴为旋转轴的<strong>单叶旋转双曲面</strong>（由 $xOy$ 面上的双曲线 $\\frac{y^2}{(5/3)^2}-\\frac{x^2}{(5/4)^2}=1$ 绕 $x$ 轴旋转而成，腰圆在 $x=0$ 平面上，半径为 $\\frac{5}{3}$）。<br><strong>(2) 双叶旋转双曲面：</strong><br>两边同除以 $25$ 化为标准式：$$\\frac{x^2}{(5/4)^2}-\\frac{y^2}{(5/3)^2}-\\frac{z^2}{(5/3)^2}=1$$一正两负 $=1$，且 $y^2,z^2$ 系数相同，故为以 $x$ 轴为旋转轴的<strong>双叶旋转双曲面</strong>（两叶顶点在 $(\\pm\\frac{5}{4},0,0)$，分别向 $x\\gt\\frac{5}{4}$ 和 $x\\lt -\\frac{5}{4}$ 开口）。<br><strong>(3) 旋转抛物面：</strong><br>方程 $y^2+z^2=4x$（需 $x\\ge 0$），为由 $xOy$ 面上的抛物线 $y^2=4x$ 绕 $x$ 轴旋转而成的<strong>旋转抛物面</strong>（顶点在原点，沿 $x$ 轴正向开口的“碗”）。<br><strong>(4) 椭圆锥面：</strong><br>化为标准平移形式：$$\\frac{(x-1)^2}{(1/\\sqrt{2})^2}+\\frac{(y-2)^2}{1^2}-(z-3)^2=0$$两正一负 $=0$，故为以 <strong>$(1,2,3)$ 为顶点</strong>、对称轴平行于 $z$ 轴的<strong>椭圆锥面</strong>（平行于 $xOy$ 面的截痕为椭圆，长轴平行于 $y$ 轴，短轴平行于 $x$ 轴）。",
      keyPoint: "先化标准式（右边变 $1$ 或 $0$），两变量平方系数相等即“旋转”曲面；括号里有 $(x-x_0)$ 就是中心/顶点平移！"
    },
    {
      id: 39, sec: 3, typeId: 10, page: 168, kind: "solve", diff: 3, tags: ["技巧题", "易错陷阱"],
      prompt: "就 $p,q$ 的各种情况说明二次曲面 $z=x^2+py^2+qz^2$ 的类型。",
      answer: "按 $q=0,\\;q\\gt 0,\\;q\\lt 0$ 与 $p\\gt 0,\\;p=0,\\;p\\lt 0$ 共 $9$ 种情况分类（见详解）",
      hint: "先分 $q=0$（抛物类）与 $q\\neq 0$（对 $z$ 配方化为 $4qx^2+4pqy^2+4q^2(z-\\frac{1}{2q})^2=1$），再分别按 $p$ 的符号讨论！",
      solution: "<strong>一、当 $q=0$ 时，方程为 $z=x^2+py^2$：</strong><br>• $p\\gt 0$：<strong>椭圆抛物面</strong>（特别地，$p=1$ 时为旋转抛物面）；<br>• $p=0$：方程为 $z=x^2$，<strong>抛物柱面</strong>（母线平行于 $y$ 轴）；<br>• $p\\lt 0$：<strong>双曲抛物面（马鞍面）</strong>。<br><br><strong>二、当 $q\\neq 0$ 时，对 $z$ 配方：</strong>$$x^2+py^2+q\\left(z-\\frac{1}{2q}\\right)^2=\\frac{1}{4q}$$两边同乘 $4q$，化为标准中心形式：$$4qx^2+4pqy^2+4q^2\\left(z-\\frac{1}{2q}\\right)^2=1$$注意到 $4q^2\\gt 0$ 恒成立，中心在 $\\left(0,0,\\dfrac{1}{2q}\\right)$：<br><br><strong>1. 当 $q\\gt 0$ 时（此时 $4q\\gt 0,\\;4q^2\\gt 0$）：</strong><br>• $p\\gt 0$：三正 $=1$ $\\Rightarrow$ <strong>椭球面</strong>（特别地，$p=1$ 且 $q\\neq 1$ 时为旋转椭球面；$p=1$ 且 $q=1$ 时为<strong>球面</strong>）；<br>• $p=0$：缺 $y$ 且两正 $=1$ $\\Rightarrow$ <strong>椭圆柱面</strong>（母线平行于 $y$ 轴；特别地，$q=1$ 时为<strong>圆柱面</strong>）；<br>• $p\\lt 0$：两正一负 $=1$ $\\Rightarrow$ <strong>单叶双曲面</strong>（中心轴平行于 $y$ 轴）。<br><br><strong>2. 当 $q\\lt 0$ 时（此时 $4q\\lt 0,\\;4q^2\\gt 0$）：</strong><br>• $p\\gt 0$：一正两负 $=1$ $\\Rightarrow$ <strong>双叶双曲面</strong>（特别地，$p=1$ 时为旋转双叶双曲面，轴为 $z$ 轴）；<br>• $p=0$：缺 $y$ 且一正一负 $=1$ $\\Rightarrow$ <strong>双曲柱面</strong>（母线平行于 $y$ 轴）；<br>• $p\\lt 0$：两正一负 $=1$（因为 $4pq\\gt 0$ 且 $4q^2\\gt 0$）$\\Rightarrow$ <strong>单叶双曲面</strong>（中心轴平行于 $x$ 轴）。",
      keyPoint: "对 $z$ 配方后把 $9$ 个格子画成 $3\\times 3$ 表格，别漏掉 $p=1,q=1$（球面）、$p=0,q=1$（圆柱面）等特殊情形！"
    }
  ]
};
