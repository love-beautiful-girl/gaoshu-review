// 高等数学习题精选精解（专科版）第二版 · 第五章 无穷级数
// 完整 2 节核心内容 + 17 个题型 + 94 道习题精解（部分数值/展开/求和经 SymPy 核验）

window.CHAPTER_PARTS = window.CHAPTER_PARTS || {};
window.CHAPTER_PARTS["ch5"] = {
  chapterId: 5,
  chapterTitle: "第五章 无穷级数",
  chapterShort: "无穷级数",
  pages: "P137–P157",
  sections: [
    { id: 1, name: "第一节 常数项级数", short: "一·常数项级数", pages: "P137–P147" },
    { id: 2, name: "第二节 幂级数", short: "二·幂级数", pages: "P148–P157" }
  ],
  types: [
    { id: 1, sec: 1, name: "利用部分和数列是否有极限判断级数的敛散性" },
    { id: 2, sec: 1, name: "利用级数收敛性质判断敛散性" },
    { id: 3, sec: 1, name: "利用级数收敛的必要条件判断级数的敛散性" },
    { id: 4, sec: 1, name: "利用正项级数的比较审敛法判断级数敛散性" },
    { id: 5, sec: 1, name: "利用正项级数的比值审敛法判断级数敛散性" },
    { id: 6, sec: 1, name: "用正项级数审敛法判断任意项级数的绝对收敛性" },
    { id: 7, sec: 1, name: "用交错级数审敛法判断任意项级数的条件收敛性" },
    { id: 8, sec: 1, name: "讨论任意项级数的敛散性" },
    { id: 9, sec: 1, name: "利用级数收敛的基本概念及性质判断任意项级数的敛散性" },
    { id: 10, sec: 2, name: "讨论函数项级数的收敛域" },
    { id: 11, sec: 2, name: "利用阿贝尔引理讨论级数的敛散性" },
    { id: 12, sec: 2, name: "求幂级数的收敛半径和收敛区间" },
    { id: 13, sec: 2, name: "求幂级数的和函数" },
    { id: 14, sec: 2, name: "使用间接展开法将函数展开成幂级数" },
    { id: 15, sec: 2, name: "使用变量代换将函数展开成幂级数" },
    { id: 16, sec: 2, name: "利用幂级数的和函数求数项级数的和" },
    { id: 17, sec: 2, name: "函数幂级数展开式的应用" }
  ],
  notes: [
    {
      sec: 1,
      title: "一、常数项级数的概念与性质",
      subtitle: "教材 P137–P138",
      html: `
        <div class="formula-grid">
          <div class="formula-item">
            <h4>定义与收敛判据</h4>
            <p>设前 $n$ 项部分和 $S_n = \\sum\\limits_{i=1}^{n} u_i$。</p>
            <p>若 $\\lim\\limits_{n\\to\\infty} S_n = S$（有限值），则级数<span class="cloze">收敛于 $S$</span>；否则<strong>发散</strong>。</p>
            <p><strong>收敛的必要条件：</strong>若 $\\sum u_n$ 收敛，则<span class="cloze">$\\lim\\limits_{n\\to\\infty} u_n = 0$</span>（逆否：$\\lim u_n \\neq 0 \\Rightarrow$ 必发散）。</p>
          </div>
          <div class="formula-item">
            <h4>五大基本性质</h4>
            <p>① 乘非零常数 $k$ 不改变敛散性；</p>
            <p>② 收敛 ± 收敛 = 收敛；收敛 ± 发散 = 发散；发散 ± 发散不定；</p>
            <p>③ 增减有限项不改变敛散性（但改变和）；</p>
            <p>④ 收敛级数任意加括号后仍收敛（正项级数反之亦真）；</p>
            <p>⑤ <strong>柯西收敛准则：</strong>$\\forall\\varepsilon\\gt 0,\\,\\exists N,\\,n\\gt N,\\,\\forall p\\ge 1 \\Rightarrow |u_{n+1}+\\cdots+u_{n+p}|\\lt \\varepsilon$。</p>
          </div>
        </div>
      `
    },
    {
      sec: 1,
      title: "二、正项级数的审敛法",
      subtitle: "教材 P140–P141",
      html: `
        <table class="formula-table">
          <thead><tr><th>方法 / 重要级数</th><th>结论</th></tr></thead>
          <tbody>
            <tr><td>等比级数 $\\sum\\limits_{n=0}^{\\infty} ar^n\\,(a\\neq 0)$</td><td><span class="cloze">$|r|\\lt 1$ 收敛；$|r|\\ge 1$ 发散</span></td></tr>
            <tr><td>$p$-级数 $\\sum\\limits_{n=1}^{\\infty} \\dfrac{1}{n^p}$</td><td><span class="cloze">$p\\gt 1$ 收敛；$p\\le 1$ 发散</span></td></tr>
            <tr><td>比较审敛法（$0\\le u_n\\le v_n$）</td><td>大收则小收；小发则大发</td></tr>
            <tr><td>比较审敛法极限形式（$\\lim\\dfrac{u_n}{v_n}=\\lambda$）</td><td>$0\\lt \\lambda\\lt +\\infty$ 时同敛散；$\\lambda=0$ 且 $\\sum v_n$ 收 $\\Rightarrow \\sum u_n$ 收；$\\lambda=+\\infty$ 且 $\\sum v_n$ 发 $\\Rightarrow \\sum u_n$ 发</td></tr>
            <tr><td>比值审敛法（$\\lim\\dfrac{u_{n+1}}{u_n}=\\rho$）</td><td><span class="cloze">$\\rho\\lt 1$ 收敛；$\\rho\\gt 1$ 发散；$\\rho=1$ 不定</span></td></tr>
          </tbody>
        </table>
        <div class="note-callout">
          <strong>考场四步流水线：</strong>① 先看 $u_n \\stackrel{?}{\\to} 0$；② 有阶乘 $n!$、指数 $a^n$、$n^n$ 优先<strong>比值法/根值法</strong>；③ 分式/根式/三角/对数优先<strong>等价无穷小 + 比较法</strong>（对标 $p$-级数或等比级数）；④ 都不行再尝试裂项求 $S_n$。
        </div>
      `
    },
    {
      sec: 1,
      title: "三、任意项级数与莱布尼茨判别法",
      subtitle: "教材 P143",
      html: `
        <div class="formula-grid">
          <div class="formula-item">
            <h4>交错级数莱布尼茨判别法</h4>
            <p>对交错级数 $\\sum\\limits_{n=1}^{\\infty} (-1)^{n-1} u_n\\,(u_n\\gt 0)$，若同时满足：</p>
            <p>① <span class="cloze">$u_n \\ge u_{n+1}$</span>（单调不增）；② <span class="cloze">$\\lim\\limits_{n\\to\\infty} u_n = 0$</span>，</p>
            <p>则级数收敛，且其和 $S \\le u_1$（严格递减时 $S\\lt u_1$）。</p>
          </div>
          <div class="formula-item">
            <h4>绝对收敛与条件收敛</h4>
            <p>① 若 $\\sum |u_n|$ 收敛 $\\Rightarrow \\sum u_n$ <strong>绝对收敛</strong>（且必收敛）；</p>
            <p>② 若 $\\sum u_n$ 收敛但 $\\sum |u_n|$ 发散 $\\Rightarrow \\sum u_n$ <strong>条件收敛</strong>；</p>
            <p>③ <strong>判别顺序：</strong>先套绝对值判 $\\sum |u_n|$；若发散，再用莱布尼茨、$u_n\\to 0$ 或部分和判 $\\sum u_n$。</p>
          </div>
        </div>
      `
    },
    {
      sec: 2,
      title: "一、幂级数的收敛半径、收敛域与性质",
      subtitle: "教材 P148–P150",
      html: `
        <div class="formula-grid">
          <div class="formula-item">
            <h4>阿贝尔（Abel）引理与收敛半径</h4>
            <p><strong>阿贝尔引理：</strong>若 $x_0$ 为收敛点，则一切 $|x|\\lt |x_0|$ 处<strong>绝对收敛</strong>；若 $x_0$ 为发散点，则一切 $|x|\\gt |x_0|$ 处<strong>发散</strong>。</p>
            <p><strong>比值法求半径：</strong>若 $\\lim\\limits_{n\\to\\infty}\\left|\\dfrac{a_{n+1}}{a_n}\\right|=\\rho$，则</p>
            <p><span class="cloze">$R = \\begin{cases} 1/\\rho, & 0\\lt \\rho\\lt +\\infty \\\\ +\\infty, & \\rho=0 \\\\ 0, & \\rho=+\\infty \\end{cases}$</span></p>
            <p>求<strong>收敛域</strong>时，必须把两个端点 $x=\\pm R$ 代回原级数逐一检验！</p>
          </div>
          <div class="formula-item">
            <h4>分析性质与四则运算</h4>
            <p>① <strong>连续性：</strong>$S(x)$ 在 $(-R,R)$ 内连续，收敛端点处单侧连续；</p>
            <p>② <strong>逐项微分 / 逐项积分：</strong>在 $(-R,R)$ 内收敛半径不变（微分后端点敛散性可能变差，积分后可能变好）；</p>
            <p>③ <strong>加减乘法：</strong>收敛半径至少为 $\\min\\{R_1, R_2\\}$；除法可能缩小。</p>
          </div>
        </div>
      `
    },
    {
      sec: 2,
      title: "二、常用麦克劳林展开式（必背六大母式）",
      subtitle: "教材 P155–P156",
      html: `
        <table class="formula-table">
          <thead><tr><th>函数</th><th>麦克劳林级数展开式</th><th>收敛域</th></tr></thead>
          <tbody>
            <tr><td>$\\dfrac{1}{1-x}$</td><td>$1 + x + x^2 + \\cdots + x^n + \\cdots = \\sum\\limits_{n=0}^{\\infty} x^n$</td><td><span class="cloze">$(-1,1)$</span></td></tr>
            <tr><td>$e^x$</td><td>$1 + x + \\dfrac{x^2}{2!} + \\cdots + \\dfrac{x^n}{n!} + \\cdots = \\sum\\limits_{n=0}^{\\infty} \\dfrac{x^n}{n!}$</td><td>$(-\\infty,+\\infty)$</td></tr>
            <tr><td>$\\sin x$</td><td>$x - \\dfrac{x^3}{3!} + \\dfrac{x^5}{5!} - \\cdots + (-1)^{n-1}\\dfrac{x^{2n-1}}{(2n-1)!} + \\cdots$</td><td>$(-\\infty,+\\infty)$</td></tr>
            <tr><td>$\\cos x$</td><td>$1 - \\dfrac{x^2}{2!} + \\dfrac{x^4}{4!} - \\cdots + (-1)^n\\dfrac{x^{2n}}{(2n)!} + \\cdots$</td><td>$(-\\infty,+\\infty)$</td></tr>
            <tr><td>$\\ln(1+x)$</td><td>$x - \\dfrac{x^2}{2} + \\dfrac{x^3}{3} - \\cdots + (-1)^{n-1}\\dfrac{x^n}{n} + \\cdots$</td><td><span class="cloze">$(-1,1]$</span></td></tr>
            <tr><td>$(1+x)^m$</td><td>$1 + mx + \\dfrac{m(m-1)}{2!}x^2 + \\cdots + \\dfrac{m(m-1)\\cdots(m-n+1)}{n!}x^n + \\cdots$</td><td>$(-1,1)$（端点视 $m$ 定）</td></tr>
          </tbody>
        </table>
      `
    }
  ],
  knowledgeCards: [
    {
      id: "ch5_p_geo",
      title: "两大标尺级数：等比级数 vs p-级数",
      keywords: ["等比级数", "p-级数", "调和级数", "\\frac{1}{n^p}"],
      summary: "所有比较审敛法最终都拿去和这两把“尺子”比！",
      html: `
        <p><strong>① 等比级数 $\\sum\\limits_{n=0}^{\\infty} ar^n\\,(a\\neq 0)$：</strong><br>• $|r| \\lt 1$ 时<strong>收敛</strong>，且和为 $\\dfrac{\\text{首项}}{1 - \\text{公比}} = \\dfrac{a}{1-r}$；<br>• $|r| \\ge 1$ 时<strong>发散</strong>。</p>
        <p><strong>② $p$-级数 $\\sum\\limits_{n=1}^{\\infty} \\dfrac{1}{n^p}$：</strong><br>• 指数 $p \\gt 1$ 时<strong>收敛</strong>（如 $\\frac{1}{n^2},\\,\\frac{1}{n^{3/2}}$）；<br>• 指数 $p \\le 1$ 时<strong>发散</strong>（尤其是 $p=1$ 的<strong>调和级数 $\\sum\\frac{1}{n}$ 发散！</strong>）。</p>
        <div class="kc-example">记忆口诀：<strong>“分母幂次必须严格大于 1 才收敛，等于 1（调和级数）就爆炸！”</strong></div>
      `
    },
    {
      id: "ch5_tests",
      title: "正项级数三大审敛法：比较 / 比值 / 根值",
      keywords: ["比较审敛法", "比值审敛法", "根值审敛法", "\\lim"],
      summary: "阶乘/指数找比值，幂次/根式找比较，极限=1 赶紧换方法",
      html: `
        <p><strong>① 比较审敛法（极限形式最好用）：</strong>找到一个你认识的标尺 $v_n$，算 $\\lim\\limits_{n\\to\\infty}\\dfrac{u_n}{v_n}=\\lambda$：<br>• $0\\lt \\lambda\\lt +\\infty$：两人命运完全相同（同收同发）；<br>• 常用等价替换：$\\sin\\alpha_n\\sim\\alpha_n,\\;\\ln(1+\\alpha_n)\\sim\\alpha_n,\\;1-\\cos\\alpha_n\\sim\\frac{1}{2}\\alpha_n^2,\\;a^{\\alpha_n}-1\\sim\\alpha_n\\ln a$。</p>
        <p><strong>② 比值审敛法（达朗贝尔）：</strong>算 $\\rho=\\lim\\dfrac{u_{n+1}}{u_n}$。<br>• $\\rho \\lt 1$ 收敛；$\\rho \\gt 1$ 发散；$\\rho = 1$ <strong>失效（不能判断！）</strong>。</p>
        <p><strong>③ 根值审敛法（柯西）：</strong>算 $\\rho=\\lim\\sqrt[n]{u_n}$，规则同上（尤其适合通项整体带 $n$ 次方）。</p>
        <div class="kc-example">看到 <strong>$n!,\\;(2n-1)!!,\\;n^n,\\;2^n$</strong> → 秒选比值法；看到 <strong>$\\frac{1}{n^2+n},\\;\\sin\\frac{1}{n}$</strong> → 秒选比较法！</div>
      `
    },
    {
      id: "ch5_leibniz",
      title: "交错级数与莱布尼茨判别法",
      keywords: ["交错级数", "莱布尼茨", "(-1)^n", "(-1)^{n-1}"],
      summary: "正负交替出现时，只需检查两条：越变越小 + 趋于 0",
      html: `
        <p>形如 $\\sum (-1)^{n-1} u_n$（$u_n \\gt 0$）的级数叫做<strong>交错级数</strong>。莱布尼茨说，只要满足两条就一定收敛：</p>
        <p>① <strong>单调不增：</strong>从某项起 $u_n \\ge u_{n+1}$（可以求导看 $f'(x)\\le 0$，或做差/做商）；<br>② <strong>极限为零：</strong>$\\lim\\limits_{n\\to\\infty} u_n = 0$。</p>
        <div class="kc-example">经典标杆：<strong>交错调和级数 $\\sum\\limits_{n=1}^{\\infty} \\dfrac{(-1)^{n-1}}{n}$</strong>（满足 $\\frac{1}{n}\\downarrow 0$），所以它<strong>收敛</strong>（且和为 $\\ln 2$）！</div>
      `
    },
    {
      id: "ch5_abs_cond",
      title: "绝对收敛 vs 条件收敛（最常考的概念辨析）",
      keywords: ["绝对收敛", "条件收敛", "重排"],
      summary: "套上绝对值还收敛叫绝对收敛；套上发散、不套收敛叫条件收敛",
      html: `
        <p>• <strong>绝对收敛：</strong>$\\sum |u_n|$ 收敛（那么原级数 $\\sum u_n$ 一定收敛，而且任意调换顺序和都不变！）。<br>• <strong>条件收敛：</strong>$\\sum u_n$ 收敛，但 $\\sum |u_n|$ 发散（最典型的就是 $\\sum \\dfrac{(-1)^{n-1}}{n}$）。</p>
        <p><strong>防坑提醒：</strong><br>• 看到“若 $\\sum u_n$ 收敛，则 $\\sum |u_n|$ 收敛”→ <strong>绝对错！</strong><br>• 看到“若 $\\sum u_n$ 收敛，则 $\\sum u_n^2$ 收敛”→ <strong>错！</strong>（反例 $u_n = \\frac{(-1)^n}{\\sqrt{n}}$）<br>• 看到“若 $\\sum u_n$ 收敛，则任意重排仍收敛”→ <strong>错！</strong>（只有绝对收敛才可以！）</p>
      `
    },
    {
      id: "ch5_radius",
      title: "幂级数的收敛半径、收敛区间与收敛域",
      keywords: ["收敛半径", "收敛区间", "收敛域", "阿贝尔"],
      summary: "收敛区间永远是开区间，收敛域要单独把两个端点代回去查！",
      html: `
        <p>对于标准型 $\\sum a_n (x - x_0)^n$：</p>
        <p><strong>① 收敛半径 $R$：</strong>用 $\\rho = \\lim\\left|\\dfrac{a_{n+1}}{a_n}\\right|$，则 $R = \\dfrac{1}{\\rho}$（$\\rho=0\\Rightarrow R=+\\infty$，$\\rho=+\\infty\\Rightarrow R=0$）。</p>
        <p><strong>② 收敛区间：</strong>永远是开区间 <strong>$(x_0 - R,\\; x_0 + R)$</strong>（缺项如 $x^{2n}$ 时，令 $t=x^2$ 算完再开方！）。</p>
        <p><strong>③ 收敛域：</strong>把左端点 $x_0 - R$ 和右端点 $x_0 + R$ <strong>分别代回原级数</strong>，变成两个常数项级数单独判敛散，收敛就用中括号 $[\\;]$，发散就用小括号 $(\\;)$！</p>
        <div class="kc-example">重要性质：逐项求导/积分不改变收敛半径 $R$，但可能改变端点敛散性！</div>
      `
    },
    {
      id: "ch5_expand_sum",
      title: "幂级数求和函数 & 间接展开的“三板斧”",
      keywords: ["和函数", "展开成幂级数", "逐项积分", "逐项微分", "麦克劳林"],
      summary: "求和使用“先积后导”或“先导后积”，核心都是往 1/(1-x) 上靠！",
      html: `
        <p><strong>① 求和函数核心口诀：</strong><br>• 系数在<strong>分子</strong>（如 $n x^{n-1}$）：先<strong>逐项积分</strong>变成 $x^n$，套 $\\frac{x}{1-x}$，最后再<strong>求导</strong>还原；<br>• 系数在<strong>分母</strong>（如 $\\frac{x^n}{n}$）：先<strong>逐项微分</strong>变成 $x^{n-1}$，套 $\\frac{1}{1-x}$，最后再<strong>从 $0$ 积分</strong>还原（别忘加 $S(0)$！）。</p>
        <p><strong>② 间接展开法三步：</strong><br>有理分式先<strong>裂项</strong>（如 $\\frac{1}{x^2-6x+5}$）；展开中心是 $x_0$ 就先令 $t=x-x_0$；凑出 $\\frac{1}{1-u}$ 后直接套等比级数（要求 $|u|\\lt 1$）！</p>
        <div class="kc-example">做完求和题务必代入 <strong>$x=0$</strong> 检验首项是否吻合，3 秒能抓出 90% 的符号/常数错误！</div>
      `
    }
  ],
  tutorSteps: {
    1: [
      { t: "认出经典裂项结构", c: "观察通项 $u_n = \\dfrac{1}{n(n+1)}$，分母是相邻两个正整数的乘积，标准裂项公式：<br>$$\\frac{1}{n(n+1)} = \\frac{1}{n} - \\frac{1}{n+1}$$" },
      { t: "写出前 n 项部分和 S_n 并消消乐", c: "$$S_n = \\left(1 - \\frac{1}{2}\\right) + \\left(\\frac{1}{2} - \\frac{1}{3}\\right) + \\cdots + \\left(\\frac{1}{n} - \\frac{1}{n+1}\\right)$$中间全部正负抵消，只剩头尾：$$S_n = 1 - \\frac{1}{n+1}$$" },
      { t: "求 n→∞ 时的极限", c: "$$\\lim_{n\\to\\infty} S_n = \\lim_{n\\to\\infty}\\left(1 - \\frac{1}{n+1}\\right) = 1$$因为极限存在且为有限值 $1$，所以级数<strong>收敛，且和为 $1$</strong>。" }
    ],
    24: [
      { t: "先比大小推出 a_n 和 b_n 的关系", c: "由 $\\cos a_n - a_n = \\cos b_n$ 且 $a_n \\gt 0$，得 $\\cos a_n - \\cos b_n = a_n \\gt 0$。<br>因为 $\\cos x$ 在 $(0,\\frac{\\pi}{2})$ 上<strong>严格递减</strong>，所以必有 <strong>$0 \\lt a_n \\lt b_n \\lt \\frac{\\pi}{2}$</strong>。" },
      { t: "证明 (1)：夹逼准则", c: "已知 $\\sum b_n$ 收敛，由收敛必要条件得 $\\lim\\limits_{n\\to\\infty} b_n = 0$。<br>再由 $0 \\lt a_n \\lt b_n$ 和夹逼准则，立刻得到 <strong>$\\lim\\limits_{n\\to\\infty} a_n = 0$</strong>。" },
      { t: "证明 (2)：拉格朗日中值定理放大放缩", c: "对 $\\cos x$ 在 $[a_n, b_n]$ 上用中值定理：<br>$$a_n = \\cos a_n - \\cos b_n = -\\sin\\xi_n (a_n - b_n) = \\sin\\xi_n (b_n - a_n)\\quad(a_n \\lt \\xi_n \\lt b_n)$$因为 $0 \\lt \\sin\\xi_n \\lt \\sin b_n \\lt b_n$ 且 $0 \\lt b_n - a_n \\lt b_n$，所以：$$a_n \\lt b_n \\cdot b_n = b_n^2 \\implies 0 \\lt \\frac{a_n}{b_n} \\lt b_n$$由正项级数比较审敛法，因为 $\\sum b_n$ 收敛，故 <strong>$\\sum \\dfrac{a_n}{b_n}$ 收敛</strong>！" }
    ],
    33: [
      { t: "别急着凭感觉选“既不充分也不必要”！", c: "已知 $a_n \\lt b_n$，而且 $\\sum a_n$ 与 $\\sum b_n$ <strong>都收敛</strong>。关键一步是造出正项级数 <strong>$c_n = b_n - a_n \\gt 0$</strong>！" },
      { t: "发现隐藏的“正项收敛级数”", c: "因为收敛减收敛仍收敛，所以 $\\sum (b_n - a_n) = \\sum b_n - \\sum a_n$ <strong>一定收敛</strong>！而且每一项都是正的，所以 $\\sum |b_n - a_n| = \\sum (b_n - a_n)$ 收敛！" },
      { t: "用三角不等式双向互推", c: "• <strong>充分性：</strong>若 $\\sum |a_n|$ 收敛，因 $|b_n| = |(b_n - a_n) + a_n| \\le (b_n - a_n) + |a_n|$，比较法得 $\\sum |b_n|$ 收敛；<br>• <strong>必要性：</strong>若 $\\sum |b_n|$ 收敛，因 $|a_n| = |b_n - (b_n - a_n)| \\le |b_n| + (b_n - a_n)$，比较法得 $\\sum |a_n|$ 收敛。<br>所以是<strong>充分必要条件</strong>，选 <strong>A</strong>！" }
    ],
    46: [
      { t: "认清核心条件 lim n/u_n = 1", c: "这告诉我们两点：① $u_n \\sim n$，所以 $\\lim\\dfrac{1}{u_n} = 0$ 且充分大时 $u_n \\gt 0$；② $\\dfrac{1}{u_n}$ 与调和级数 $\\dfrac{1}{n}$ 同阶。" },
      { t: "先判断原级数是否收敛（直接求部分和！）", c: "把 $(-1)^{n+1}(\\frac{1}{u_n}+\\frac{1}{u_{n+1}})$ 展开：<br>$$S_N = \\left(\\frac{1}{u_1}+\\frac{1}{u_2}\\right) - \\left(\\frac{1}{u_2}+\\frac{1}{u_3}\\right) + \\cdots + (-1)^{N+1}\\left(\\frac{1}{u_N}+\\frac{1}{u_{N+1}}\\right)$$全部对消，只剩：$$S_N = \\frac{1}{u_1} + (-1)^{N+1}\\frac{1}{u_{N+1}} \\xrightarrow{N\\to\\infty} \\frac{1}{u_1}$$所以原级数<strong>收敛</strong>！" },
      { t: "再判断绝对收敛（套绝对值比调和级数）", c: "充分大时 $u_n \\gt 0$，于是 $|v_n| = \\dfrac{1}{u_n} + \\dfrac{1}{u_{n+1}}$，算极限：<br>$$\\lim_{n\\to\\infty} \\frac{|v_n|}{1/n} = \\lim_{n\\to\\infty}\\left(\\frac{n}{u_n} + \\frac{n}{u_{n+1}}\\right) = 1 + 1 = 2$$因为 $\\sum\\frac{1}{n}$ 发散，所以 $\\sum |v_n|$ <strong>发散</strong>！原级数是<strong>条件收敛</strong>，选 <strong>C</strong>。" }
    ],
    70: [
      { t: "第一步：求收敛半径 R", c: "通项系数 $a_n = \\dfrac{1}{n[3^n + (-2)^n]}$，算相邻系数比值极限：<br>$$\\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right| = \\lim_{n\\to\\infty}\\frac{n}{n+1}\\cdot\\frac{|3^n+(-2)^n|}{|3^{n+1}+(-2)^{n+1}|} = \\frac{1}{3}$$所以收敛半径 <strong>$R = 3$</strong>，收敛区间为 <strong>$(-3, 3)$</strong>。" },
      { t: "第二步：检验右端点 x = 3", c: "代入 $x=3$ 得正项级数 $\\sum \\dfrac{3^n}{n[3^n+(-2)^n]} = \\sum \\dfrac{1}{n[1+(-2/3)^n]}$。<br>它与 $\\dfrac{1}{n}$ 的比值极限为 $1$，因调和级数发散，故 <strong>$x=3$ 处发散</strong>。" },
      { t: "第三步：检验左端点 x = −3（高频大坑！）", c: "代入 $x=-3$ 得 $\\sum (-1)^n \\dfrac{1}{n[1+(-2/3)^n]}$。<br>注意分母含 $(-2/3)^n$，<strong>不能直接断言它单调递减</strong>！最稳的办法是<strong>拆分</strong>：<br>$$\\frac{(-1)^n}{n[1+(-2/3)^n]} = \\frac{(-1)^n}{n} - \\frac{(-1)^n(-2/3)^n}{n[1+(-2/3)^n]} = \\frac{(-1)^n}{n} - \\frac{(2/3)^n}{n[1+(-2/3)^n]}$$前者是交错调和级数（收敛），后者通项绝对值 $\\le C(2/3)^n$（绝对收敛），相加故 <strong>$x=-3$ 处（条件）收敛</strong>！收敛域为 $[-3, 3)$。" }
    ],
    73: [
      { t: "第一步：求收敛域", c: "系数比值极限为 $1$，故 $R=1$，收敛区间 $(-1, 1)$。<br>$x=\\pm 1$ 时 $|u_n| = \\frac{1}{n(n+1)} \\lt \\frac{1}{n^2}$，两端点均绝对收敛，故收敛域为 <strong>$[-1, 1]$</strong>。" },
      { t: "第二步：拆项凑出 ln(1−x)（最快方法！）", c: "把 $\\dfrac{1}{n(n+1)}$ 裂成 $\\dfrac{1}{n} - \\dfrac{1}{n+1}$：<br>$$S(x) = \\sum_{n=1}^{\\infty}\\frac{x^n}{n} - \\sum_{n=1}^{\\infty}\\frac{x^n}{n+1}$$记住母式 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{x^n}{n} = -\\ln(1-x)$（当 $x\\in[-1,1)$）！" },
      { t: "第三步：第二项提一个 1/x 并补上 n=0 的缺项", c: "当 $x\\neq 0$ 时：<br>$$\\sum_{n=1}^{\\infty}\\frac{x^n}{n+1} = \\frac{1}{x}\\sum_{n=1}^{\\infty}\\frac{x^{n+1}}{n+1} = \\frac{1}{x}\\left[-\\ln(1-x) - x\\right] = -\\frac{\\ln(1-x)}{x} - 1$$代回得 $S(x) = 1 + \\dfrac{1-x}{x}\\ln(1-x)$。" },
      { t: "第四步：别漏掉 x=0 和 x=1 的分段值！", c: "• 代 $x=0$：原级数每项都是 $0$，所以 $S(0) = 0$；<br>• 代 $x=1$：原级数是裂项级数 $\\sum\\frac{1}{n(n+1)} = 1$（也等于 $\\lim\\limits_{x\\to 1^-} S(x) = 1$）。<br>写成分段函数才拿满分！" }
    ],
    78: [
      { t: "看清要凑成什么母式", c: "级数 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{2n-1}{2^n}x^{2n-2}$ 中，分子是 $2n-1$，正好是 $x^{2n-1}$ 求导的系数！<br>先提一个常数 $\\frac{1}{2}$ 整理成标准形式：$$S(x) = \\frac{1}{2}\\sum_{n=1}^{\\infty}(2n-1)\\left(\\frac{x}{\\sqrt{2}}\\right)^{2n-2}$$" },
      { t: "先积分、再求和、再求导", c: "令 $t = \\dfrac{x}{\\sqrt{2}}\\,(|t|\\lt 1)$，记 $g(t) = \\sum\\limits_{n=1}^{\\infty}(2n-1)t^{2n-2}$。<br>从 $0$ 到 $t$ 逐项积分：$$\\int_0^t g(u)\\,du = \\sum_{n=1}^{\\infty} t^{2n-1} = \\frac{t}{1-t^2}$$两边对 $t$ 求导：$$g(t) = \\frac{(1-t^2) - t(-2t)}{(1-t^2)^2} = \\frac{1+t^2}{(1-t^2)^2}$$" },
      { t: "代回 t = x/√2 并求数项级数的和", c: "$$S(x) = \\frac{1}{2}\\cdot\\frac{1 + x^2/2}{(1 - x^2/2)^2} = \\frac{2 + x^2}{(2 - x^2)^2}\\quad(|x|\\lt \\sqrt{2})$$把 $x=1$ 代入即得：$$\\sum_{n=1}^{\\infty}\\frac{2n-1}{2^n} = S(1) = \\frac{2+1}{(2-1)^2} = \\mathbf{3}$$" }
    ],
    89: [
      { t: "先把展开中心平移到原点", c: "题目要求展开成 <strong>$x-5$</strong> 的幂级数，立刻令 <strong>$t = x - 5$</strong>，即 $x = t + 5$！" },
      { t: "裂项拆成两个简单分式", c: "分母 $x^2-5x+6 = (x-2)(x-3) = (t+3)(t+2)$。<br>部分分式分解得：$$f(x) = \\frac{t+5}{(t+2)(t+3)} = \\frac{3}{t+2} - \\frac{2}{t+3}$$" },
      { t: "各自把常数提到 1，套等比级数", c: "• $\\dfrac{3}{t+2} = \\dfrac{3}{2}\\cdot\\dfrac{1}{1 - (-t/2)} = \\dfrac{3}{2}\\sum\\limits_{n=0}^{\\infty}\\left(-\\dfrac{1}{2}\\right)^n t^n$，要求 $|t|\\lt 2$；<br>• $\\dfrac{2}{t+3} = \\dfrac{2}{3}\\cdot\\dfrac{1}{1 - (-t/3)} = \\dfrac{2}{3}\\sum\\limits_{n=0}^{\\infty}\\left(-\\dfrac{1}{3}\\right)^n t^n$，要求 $|t|\\lt 3$。" },
      { t: "合并同类项并取收敛域交集", c: "交集为 $|t|\\lt 2$，即 <strong>$3 \\lt x \\lt 7$</strong>：<br>$$f(x) = \\sum_{n=0}^{\\infty}(-1)^n\\left(\\frac{3}{2^{n+1}} - \\frac{2}{3^{n+1}}\\right)(x-5)^n\\quad(3\\lt x\\lt 7)$$" }
    ]
  },
  questions: [
    // ===== 第一节 常数项级数 [1]-[52] =====
    {
      id: 1, sec: 1, typeId: 1, page: 138, kind: "solve", diff: 1, tags: ["高频必考", "经典母题"],
      prompt: "判断级数 $\\dfrac{1}{1\\cdot 2}+\\dfrac{1}{2\\cdot 3}+\\cdots+\\dfrac{1}{n(n+1)}+\\cdots$ 是否收敛。若收敛，求其和。",
      answer: "收敛，和为 $1$",
      hint: "把通项裂项为 $\\dfrac{1}{n}-\\dfrac{1}{n+1}$，求前 $n$ 项部分和 $S_n$ 再取极限。",
      solution: "因为 $\\dfrac{1}{n(n+1)}=\\dfrac{1}{n}-\\dfrac{1}{n+1}$，所以前 $n$ 项部分和为：<br>$$S_n=\\left(1-\\frac{1}{2}\\right)+\\left(\\frac{1}{2}-\\frac{1}{3}\\right)+\\cdots+\\left(\\frac{1}{n}-\\frac{1}{n+1}\\right)=1-\\frac{1}{n+1}$$<br>于是 $\\lim\\limits_{n\\to\\infty}S_n=\\lim\\limits_{n\\to\\infty}\\left(1-\\dfrac{1}{n+1}\\right)=1$。故级数<strong>收敛</strong>，其和为 <strong>$1$</strong>。",
      keyPoint: "相邻两项之差的裂项级数是定义法求和最基础的母题。"
    },
    {
      id: 2, sec: 1, typeId: 1, page: 138, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "级数 $\\sum\\limits_{n=1}^{\\infty}(\\sqrt{n+2}-2\\sqrt{n+1}+\\sqrt{n})=$ ________。",
      answer: "$1-\\sqrt{2}$",
      hint: "把通项拆成 $(\\sqrt{n+2}-\\sqrt{n+1})-(\\sqrt{n+1}-\\sqrt{n})$ 再裂项消去！",
      solution: "令 $a_n=\\sqrt{n+1}-\\sqrt{n}$，则通项 $u_n=a_{n+1}-a_n$。前 $n$ 项部分和为：<br>$$S_n=a_{n+1}-a_1=(\\sqrt{n+2}-\\sqrt{n+1})-(\\sqrt{2}-1)=\\frac{1}{\\sqrt{n+2}+\\sqrt{n+1}}+1-\\sqrt{2}$$<br>当 $n\\to\\infty$ 时，第一项趋于 $0$，故 $\\lim\\limits_{n\\to\\infty}S_n=1-\\sqrt{2}$。",
      keyPoint: "二阶差分型通项 $a_{n+2}-2a_{n+1}+a_n$ 一定先改写为 $(a_{n+2}-a_{n+1})-(a_{n+1}-a_n)$。"
    },
    {
      id: 3, sec: 1, typeId: 1, page: 138, kind: "solve", diff: 2, tags: ["经典母题"],
      prompt: "用定义验证级数 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{1}{n(n+1)(n+2)}$ 是否收敛。",
      answer: "收敛（和为 $\\dfrac{1}{4}$）",
      hint: "裂项公式：$\\dfrac{1}{n(n+1)(n+2)}=\\dfrac{1}{2}\\left[\\dfrac{1}{n(n+1)}-\\dfrac{1}{(n+1)(n+2)}\\right]$。",
      solution: "将通项裂项得：<br>$$\\frac{1}{n(n+1)(n+2)}=\\frac{1}{2}\\left[\\frac{1}{n(n+1)}-\\frac{1}{(n+1)(n+2)}\\right]$$<br>于是前 $n$ 项部分和为：<br>$$S_n=\\frac{1}{2}\\left[\\frac{1}{1\\cdot 2}-\\frac{1}{(n+1)(n+2)}\\right]=\\frac{1}{4}-\\frac{1}{2(n+1)(n+2)}$$<br>故 $\\lim\\limits_{n\\to\\infty}S_n=\\dfrac{1}{4}$，级数<strong>收敛</strong>，和为 $\\dfrac{1}{4}$。",
      keyPoint: "连续三个整数乘积的倒数裂项时，外面别忘乘 $\\dfrac{1}{2}$！"
    },
    {
      id: 4, sec: 1, typeId: 1, page: 138, kind: "solve", diff: 2, tags: ["经典母题"],
      prompt: "用定义验证级数 $\\sum\\limits_{n=2}^{\\infty}\\ln\\!\\left(1-\\dfrac{1}{n^2}\\right)$ 是否收敛。",
      answer: "收敛（和为 $-\\ln 2$）",
      hint: "先通分因式分解 $1-\\dfrac{1}{n^2}=\\dfrac{(n-1)(n+1)}{n^2}$，再把对数拆成加减！",
      solution: "通项变形为：<br>$$\\ln\\!\\left(1-\\frac{1}{n^2}\\right)=\\ln\\frac{(n-1)(n+1)}{n^2}=\\left(\\ln\\frac{n-1}{n}-\\ln\\frac{n}{n+1}\\right)$$<br>前 $n-1$ 项部分和（从 $k=2$ 到 $n$）为：<br>$$S_n=\\sum_{k=2}^{n}\\left(\\ln\\frac{k-1}{k}-\\ln\\frac{k}{k+1}\\right)=\\ln\\frac{1}{2}-\\ln\\frac{n}{n+1}$$<br>当 $n\\to\\infty$ 时 $\\ln\\dfrac{n}{n+1}\\to\\ln 1=0$，故 $\\lim\\limits_{n\\to\\infty}S_n=-\\ln 2$，级数<strong>收敛</strong>。",
      keyPoint: "遇到对数连加先化成乘积或写成 $\\ln a_k - \\ln a_{k+1}$ 裂项。"
    },
    {
      id: 5, sec: 1, typeId: 1, page: 138, kind: "mcq", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "设级数 $\\sum\\limits_{n=1}^{\\infty}u_n$ 收敛，则必收敛的级数为（　）。",
      options: [
        { key: "A", text: "$\\sum\\limits_{n=1}^{\\infty}(-1)^n\\dfrac{u_n}{n}$" },
        { key: "B", text: "$\\sum\\limits_{n=1}^{\\infty}u_n^2$" },
        { key: "C", text: "$\\sum\\limits_{n=1}^{\\infty}(u_{2n-1}-u_{2n})$" },
        { key: "D", text: "$\\sum\\limits_{n=1}^{\\infty}(u_n+u_{n+1})$" }
      ],
      answer: "D",
      hint: "A、B、C 都可用条件收敛的反例推翻，只有 D 可以用部分和极限证明！",
      solution: "逐项排除：<br>• <strong>A 错：</strong>取 $u_n=\\dfrac{(-1)^n}{\\ln(n+1)}$（收敛），则 $(-1)^n\\dfrac{u_n}{n}=\\dfrac{1}{n\\ln(n+1)}$ 发散；<br>• <strong>B 错：</strong>取 $u_n=\\dfrac{(-1)^n}{\\sqrt{n}}$（收敛），则 $u_n^2=\\dfrac{1}{n}$ 发散；<br>• <strong>C 错：</strong>取 $u_{2n-1}=\\dfrac{1}{n},\\,u_{2n}=-\\dfrac{1}{n}$，原级数收敛，但 $\\sum(u_{2n-1}-u_{2n})=\\sum\\dfrac{2}{n}$ 发散；<br>• <strong>D 对：</strong>记 $S_n=\\sum_{k=1}^n u_k\\to S$，则 D 的部分和 $T_n=S_n+(S_{n+1}-u_1)\\to 2S-u_1$，必收敛。故选 <strong>D</strong>。",
      keyPoint: "加括号不改收敛性只针对“同号相加”，改成减号（如 $u_{2n-1}-u_{2n}$）就不一定收敛！"
    },
    {
      id: 6, sec: 1, typeId: 2, page: 139, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "若级数 $\\sum\\limits_{n=1}^{\\infty}(a_n+b_n)$ 收敛，则（　）。",
      options: [
        { key: "A", text: "$\\sum\\limits_{n=1}^{\\infty}a_n,\\,\\sum\\limits_{n=1}^{\\infty}b_n$ 均收敛" },
        { key: "B", text: "$\\sum\\limits_{n=1}^{\\infty}a_n,\\,\\sum\\limits_{n=1}^{\\infty}b_n$ 中至少有一个收敛" },
        { key: "C", text: "$\\sum\\limits_{n=1}^{\\infty}a_n,\\,\\sum\\limits_{n=1}^{\\infty}b_n$ 不一定收敛" },
        { key: "D", text: "$\\sum\\limits_{n=1}^{\\infty}|a_n+b_n|$ 收敛" }
      ],
      answer: "C",
      hint: "想一想最简单的反例：$a_n=1,\\,b_n=-1$ 和 $a_n=\\frac{(-1)^n}{n}$。",
      solution: "取 $a_n=1,\\,b_n=-1$，则 $a_n+b_n=0$，和级数收敛，但 $\\sum a_n$ 与 $\\sum b_n$ 均发散，排除 A、B；<br>取 $a_n=\\dfrac{(-1)^n}{n},\\,b_n=0$，和级数条件收敛，但 $\\sum|a_n+b_n|=\\sum\\dfrac{1}{n}$ 发散，排除 D。故选 <strong>C</strong>。",
      keyPoint: "两个发散级数相加也可能抵消成收敛级数！"
    },
    {
      id: 7, sec: 1, typeId: 2, page: 139, kind: "mcq", diff: 1, tags: ["高频必考", "易错陷阱"],
      prompt: "若级数 $\\sum\\limits_{n=1}^{\\infty}a_n$ 收敛，则（　）。",
      options: [
        { key: "A", text: "$\\sum\\limits_{n=1}^{\\infty}|a_n|$ 收敛" },
        { key: "B", text: "$\\sum\\limits_{n=1}^{\\infty}(-1)^n a_n$ 收敛" },
        { key: "C", text: "$\\sum\\limits_{n=1}^{\\infty}a_n a_{n+1}$ 收敛" },
        { key: "D", text: "$\\sum\\limits_{n=1}^{\\infty}\\dfrac{a_n+a_{n+1}}{2}$ 收敛" }
      ],
      answer: "D",
      hint: "同第 [5] 题！利用部分和与线性组合性质直接选出必收敛项。",
      solution: "A、B 均可取 $a_n=\\dfrac{(-1)^n}{n}$ 排除；C 取 $a_{2n-1}=\\dfrac{1}{\\sqrt{n}},\\,a_{2n}=-\\dfrac{1}{\\sqrt{n}}$，原级数收敛，但 $a_n a_{n+1}$ 全为负且 $\\sum a_n a_{n+1}$ 发散（$=\\sum(-\\frac{1}{n}-\\frac{1}{\\sqrt{n(n+1)}})$）。<br>D 的部分和为 $\\dfrac{1}{2}(S_n+S_{n+1}-a_1)\\to S-\\dfrac{a_1}{2}$，必收敛。故选 <strong>D</strong>。",
      keyPoint: "本题与 [50] 同源：由 $\\sum a_n$ 收敛可直接推出 $\\sum (a_n+a_{n+1})$ 收敛。"
    },
    {
      id: 8, sec: 1, typeId: 2, page: 139, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "设 $\\{u_n\\}$ 是数列，则下列命题正确的是（　）。",
      options: [
        { key: "A", text: "若 $\\sum\\limits_{n=1}^{\\infty}u_n$ 收敛，则 $\\sum\\limits_{n=1}^{\\infty}(u_{2n-1}+u_{2n})$ 收敛" },
        { key: "B", text: "若 $\\sum\\limits_{n=1}^{\\infty}(u_{2n-1}+u_{2n})$ 收敛，则 $\\sum\\limits_{n=1}^{\\infty}u_n$ 收敛" },
        { key: "C", text: "若 $\\sum\\limits_{n=1}^{\\infty}u_n$ 收敛，则 $\\sum\\limits_{n=1}^{\\infty}(u_{2n-1}-u_{2n})$ 收敛" },
        { key: "D", text: "若 $\\sum\\limits_{n=1}^{\\infty}(u_{2n-1}-u_{2n})$ 收敛，则 $\\sum\\limits_{n=1}^{\\infty}u_n$ 收敛" }
      ],
      answer: "A",
      hint: "收敛级数任意加括号后所成的新级数仍收敛，且和不变。",
      solution: "$\\sum(u_{2n-1}+u_{2n})$ 正是原级数每两项加一次括号得到的级数，其部分和 $T_n=S_{2n}$ 是原部分和数列的子列，故原级数收敛必推出加括号后收敛（A 正确）。<br>B 反例：$u_n=(-1)^n$；C 反例：$u_{2n-1}=\\frac{1}{n},\\,u_{2n}=-\\frac{1}{n}$；D 反例：$u_n=1$。故选 <strong>A</strong>。",
      keyPoint: "加括号后的收敛只是原级数收敛的必要条件，不是充分条件（除非正项级数）。"
    },
    {
      id: 9, sec: 1, typeId: 2, page: 139, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "已知级数 $\\sum\\limits_{n=1}^{\\infty}(-1)^{n-1}a_n=2,\\;\\sum\\limits_{n=1}^{\\infty}a_{2n-1}=5$，则级数 $\\sum\\limits_{n=1}^{\\infty}a_n=$（　）。",
      options: [
        { key: "A", text: "3" },
        { key: "B", text: "7" },
        { key: "C", text: "8" },
        { key: "D", text: "9" }
      ],
      answer: "C",
      hint: "把奇数项和记作 $S_{\\text{奇}}=5$，偶数项和记作 $S_{\\text{偶}}$，由 $S_{\\text{奇}}-S_{\\text{偶}}=2$ 先求 $S_{\\text{偶}}$！",
      solution: "注意 $(-1)^{n-1}a_n = a_1 - a_2 + a_3 - a_4 + \\cdots$，即 $S_{\\text{奇}}-S_{\\text{偶}}=2$。<br>已知 $S_{\\text{奇}}=5$，故 $S_{\\text{偶}}=5-2=3$。<br>因此 $\\sum\\limits_{n=1}^{\\infty}a_n = S_{\\text{奇}} + S_{\\text{偶}} = 5 + 3 = 8$。故选 <strong>C</strong>。",
      keyPoint: "奇偶项拆合公式：两个奇偶子级数均收敛时，原级数才可拆成 $S_{\\text{奇}}\\pm S_{\\text{偶}}$。"
    },
    {
      id: 10, sec: 1, typeId: 2, page: 139, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "设常数项级数 $\\sum\\limits_{n=1}^{\\infty}u_n$ 收敛，则下列级数收敛的是（　）。",
      options: [
        { key: "A", text: "$\\sum\\limits_{n=1}^{\\infty}\\left(u_n+\\dfrac{1}{n}\\right)$" },
        { key: "B", text: "$\\sum\\limits_{n=1}^{\\infty}\\left(u_n+\\dfrac{1}{2}\\right)$" },
        { key: "C", text: "$\\sum\\limits_{n=1}^{\\infty}\\left(u_n+\\dfrac{1}{3^n}\\right)$" },
        { key: "D", text: "$\\sum\\limits_{n=1}^{\\infty}\\left(u_n-\\dfrac{1}{\\sqrt{n}}\\right)$" }
      ],
      answer: "C",
      hint: "收敛 ± 收敛 = 收敛；收敛 ± 发散 = 发散！逐一检查后面加上的级数即可。",
      solution: "A（调和级数）、B（通项不趋于 0）、D（$p=\\frac{1}{2}\\lt 1$）后面的级数均发散，故加减 $\\sum u_n$ 后必发散；<br>C 中 $\\sum\\dfrac{1}{3^n}$ 为 $|r|=\\dfrac{1}{3}\\lt 1$ 的等比级数（收敛），故两收敛级数相加仍收敛。故选 <strong>C</strong>。",
      keyPoint: "“收敛 ± 发散 = 必发散”，考场直接秒杀！"
    },
    {
      id: 11, sec: 1, typeId: 2, page: 139, kind: "mcq", diff: 2, tags: ["易错陷阱"],
      prompt: "设 $\\{u_n\\}$ 是单调增加的有界数列，则下列级数中收敛的是（　）。",
      options: [
        { key: "A", text: "$\\sum\\limits_{n=1}^{\\infty}\\dfrac{u_n}{n}$" },
        { key: "B", text: "$\\sum\\limits_{n=1}^{\\infty}(-1)^n\\dfrac{1}{u_n}$" },
        { key: "C", text: "$\\sum\\limits_{n=1}^{\\infty}\\left(1-\\dfrac{u_n}{u_{n+1}}\\right)$" },
        { key: "D", text: "$\\sum\\limits_{n=1}^{\\infty}(u_{n+1}^2-u_n^2)$" }
      ],
      answer: "D",
      hint: "单调有界数列必有极限！看看哪个选项的部分和能直接裂项抵消且无分母风险。",
      solution: "由单调有界准则，设 $\\lim\\limits_{n\\to\\infty}u_n=A$（有限常数）。<br>• A 反例：$u_n=1-\\frac{1}{n}\\to 1$，$\\sum\\frac{u_n}{n}$ 发散；<br>• B 反例：$u_n=1-\\frac{1}{n}\\to 1$，通项不趋于 $0$，发散；<br>• C 未限定 $u_n\\gt 0$，可能出现 $u_{n+1}=0$ 无意义或正负变号发散（如 $u_n=0$ 不行，$u_n=-\\frac{1}{n}$ 时 $1-\\frac{n+1}{n}=-\\frac{1}{n}$ 发散！）；<br>• D 的部分和 $S_n=\\sum_{k=1}^{n}(u_{k+1}^2-u_k^2)=u_{n+1}^2-u_1^2\\to A^2-u_1^2$，必收敛！故选 <strong>D</strong>。",
      keyPoint: "C 是极阴险的陷阱：取 $u_n=-\\frac{1}{n}$（单调增加且有界），通项为 $-\\frac{1}{n}$ 直接发散！"
    },
    {
      id: 12, sec: 1, typeId: 3, page: 139, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "判断级数 $\\dfrac{1}{2}+\\dfrac{1}{\\sqrt{2}}+\\dfrac{1}{\\sqrt[3]{2}}+\\cdots+\\dfrac{1}{\\sqrt[n]{2}}+\\cdots$ 的敛散性。",
      answer: "发散",
      hint: "先求通项 $\\lim\\limits_{n\\to\\infty}\\dfrac{1}{2^{1/n}}$，看它是否等于 $0$！",
      solution: "通项 $u_n=\\dfrac{1}{\\sqrt[n]{2}}=2^{-1/n}$，于是<br>$$\\lim_{n\\to\\infty}u_n=\\lim_{n\\to\\infty}2^{-1/n}=2^0=1\\neq 0$$<br>不满足级数收敛的必要条件，故该级数<strong>发散</strong>。",
      keyPoint: "判断敛散性第一眼永远先验 $\\lim u_n \\stackrel{?}{=} 0$。"
    },
    {
      id: 13, sec: 1, typeId: 3, page: 140, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "判断级数 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{1}{\\sqrt[n]{n}}$ 的敛散性。",
      answer: "发散",
      hint: "回忆经典极限 $\\lim\\limits_{n\\to\\infty}n^{1/n}$ 等于多少？",
      solution: "通项 $u_n=\\dfrac{1}{n^{1/n}}$。因为 $\\lim\\limits_{n\\to\\infty}n^{1/n}=\\lim\\limits_{n\\to\\infty}e^{\\frac{\\ln n}{n}}=e^0=1$，所以<br>$$\\lim_{n\\to\\infty}u_n=1\\neq 0$$<br>不满足收敛的必要条件，故级数<strong>发散</strong>。",
      keyPoint: "必背两个极限：$\\lim\\limits_{n\\to\\infty}\\sqrt[n]{a}=1\\,(a\\gt 0)$ 与 $\\lim\\limits_{n\\to\\infty}\\sqrt[n]{n}=1$。"
    },
    {
      id: 14, sec: 1, typeId: 3, page: 140, kind: "solve", diff: 2, tags: ["技巧题"],
      prompt: "判断级数 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{n^{n+\\frac{1}{n}}}{\\left(n+\\frac{1}{n}\\right)^n}$ 的敛散性。",
      answer: "发散",
      hint: "把分子拆成 $n^n\\cdot n^{1/n}$，上下同时除以 $n^n$ 后用第二重要极限！",
      solution: "将通项上下同除以 $n^n$：<br>$$u_n=\\frac{n^{1/n}}{\\left(1+\\frac{1}{n^2}\\right)^n}=\\frac{n^{1/n}}{\\left[\\left(1+\\frac{1}{n^2}\\right)^{n^2}\\right]^{1/n}}$$<br>当 $n\\to\\infty$ 时，分子 $n^{1/n}\\to 1$，分母 $\\to e^0=1$，故 $\\lim\\limits_{n\\to\\infty}u_n=1\\neq 0$。级数<strong>发散</strong>。",
      keyPoint: "幂指分式先提取主部 $n^n$，再检查极限是否非零。"
    },
    {
      id: 15, sec: 1, typeId: 3, page: 140, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "设 $u_n\\neq 0$，且 $\\sum\\limits_{n=1}^{\\infty}u_n$ 收敛，判断 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{1}{u_n}$ 的敛散性。",
      answer: "发散",
      hint: "既然 $\\sum u_n$ 收敛，则 $u_n\\to 0$，那它的倒数 $\\dfrac{1}{u_n}$ 趋向哪里？",
      solution: "因为 $\\sum\\limits_{n=1}^{\\infty}u_n$ 收敛，由必要条件知 $\\lim\\limits_{n\\to\\infty}u_n=0$。又 $u_n\\neq 0$，故 $\\lim\\limits_{n\\to\\infty}\\dfrac{1}{u_n}=\\infty\\neq 0$。不满足级数收敛的必要条件，所以 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{1}{u_n}$ <strong>发散</strong>。",
      keyPoint: "收敛级数通项趋于 $0$，其倒数必趋于 $\\infty$，因此倒数级数必发散。"
    },
    {
      id: 16, sec: 1, typeId: 4, page: 141, kind: "solve", diff: 1, tags: ["高频必考", "经典母题"],
      prompt: "用比较审敛法判断下列级数的敛散性：<br>(1) $\\sum\\limits_{n=1}^{\\infty}\\sin\\dfrac{\\pi}{2^n}$；　(2) $\\sum\\limits_{n=1}^{\\infty}\\dfrac{2+(-1)^n}{4^n}$；　(3) $\\sum\\limits_{n=1}^{\\infty}\\dfrac{1}{n\\sqrt[n]{n}}$；<br>(4) $\\sum\\limits_{n=1}^{\\infty}\\dfrac{1}{\\sqrt{n}}$；　(5) $\\sum\\limits_{n=1}^{\\infty}\\dfrac{1+n^2}{1+n^3}$；　(6) $\\sum\\limits_{n=1}^{\\infty}\\dfrac{1}{na+b}\\,(a\\gt 0,b\\gt 0)$。",
      answer: "(1) 收敛　(2) 收敛　(3) 发散　(4) 发散　(5) 发散　(6) 发散",
      hint: "分别与等比级数 $\\sum 2^{-n},\\sum 4^{-n}$ 或调和级数 $\\sum\\frac{1}{n}$ 比较（注意不等式 $\\sin x\\le x$ 对 $x\\gt 0$ 成立）。",
      solution: "(1) 因 $0\\lt \\sin\\dfrac{\\pi}{2^n}\\le\\dfrac{\\pi}{2^n}$，且等比级数 $\\sum\\dfrac{\\pi}{2^n}$ 收敛，故<strong>收敛</strong>。<br>(2) 因 $0\\lt \\dfrac{2+(-1)^n}{4^n}\\le\\dfrac{3}{4^n}$，且 $\\sum\\dfrac{3}{4^n}$ 收敛，故<strong>收敛</strong>。<br>(3) 与 $\\sum\\dfrac{1}{n}$ 比较：$\\lim\\limits_{n\\to\\infty}\\dfrac{1/(n\\sqrt[n]{n})}{1/n}=\\lim\\limits_{n\\to\\infty}\\dfrac{1}{\\sqrt[n]{n}}=1$，而调和级数发散，故<strong>发散</strong>。<br>(4) 为 $p$-级数，$p=\\dfrac{1}{2}\\le 1$，故<strong>发散</strong>（也可与 $\\dfrac{1}{n}$ 比较，$\\dfrac{1}{\\sqrt{n}}\\ge\\dfrac{1}{n}$）。<br>(5) 与 $\\sum\\dfrac{1}{n}$ 比较：$\\lim\\limits_{n\\to\\infty}\\dfrac{n(1+n^2)}{1+n^3}=1$，故<strong>发散</strong>。<br>(6) 与 $\\sum\\dfrac{1}{n}$ 比较：$\\lim\\limits_{n\\to\\infty}\\dfrac{n}{na+b}=\\dfrac{1}{a}\\in(0,+\\infty)$，故<strong>发散</strong>。",
      keyPoint: "比较审敛法的灵魂是“抓大头”，找准同阶的等比级数或 $p$-级数！"
    },
    {
      id: 17, sec: 1, typeId: 4, page: 141, kind: "mcq", diff: 3, tags: ["高频必考", "易错陷阱"],
      prompt: "设 $\\{a_n\\}$ 为正项数列，下列选项正确的是（　）。",
      options: [
        { key: "A", text: "若 $a_n\\gt a_{n+1}$，则 $\\sum\\limits_{n=1}^{\\infty}(-1)^{n-1}a_n$ 收敛" },
        { key: "B", text: "若 $\\sum\\limits_{n=1}^{\\infty}(-1)^{n-1}a_n$ 收敛，则 $a_n\\gt a_{n+1}$" },
        { key: "C", text: "若 $\\sum\\limits_{n=1}^{\\infty}a_n$ 收敛，则存在常数 $p\\gt 1$，使 $\\lim\\limits_{n\\to\\infty}n^p a_n$ 存在" },
        { key: "D", text: "若存在常数 $p\\gt 1$，使 $\\lim\\limits_{n\\to\\infty}n^p a_n$ 存在，则 $\\sum\\limits_{n=1}^{\\infty}a_n$ 收敛" }
      ],
      answer: "D",
      hint: "A 少了 $\\lim a_n=0$；B 把莱布尼茨充分当必要；C 想想反例 $\\dfrac{1}{n(\\ln n)^2}$！",
      solution: "• <strong>A 错：</strong>缺 $\\lim a_n=0$（反例 $a_n=1+\\frac{1}{n}$）；<br>• <strong>B 错：</strong>莱布尼茨条件不是必要条件（反例奇数项 $1/n^2$、偶数项 $1/n^3$）；<br>• <strong>C 错：</strong>反例 $a_n=\\dfrac{1}{n(\\ln n)^2}$ 收敛，但对任意 $p\\gt 1$，$n^p a_n=\\dfrac{n^{p-1}}{(\\ln n)^2}\\to+\\infty$；<br>• <strong>D 对：</strong>设 $\\lim n^p a_n=A\\ge 0$，则充分大时 $0\\lt a_n\\le\\dfrac{A+1}{n^p}$，而 $p\\gt 1$ 时 $\\sum\\dfrac{1}{n^p}$ 收敛，由比较法知 $\\sum a_n$ 收敛。故选 <strong>D</strong>。",
      keyPoint: "“存在 $p\\gt 1$ 使 $\\lim n^p a_n$ 存在”是正项级数收敛的充分不必要条件。"
    },
    {
      id: 18, sec: 1, typeId: 4, page: 142, kind: "solve", diff: 2, tags: ["高频必考", "技巧题"],
      prompt: "用比较审敛法判断下列级数的敛散性：<br>(1) $\\sum\\limits_{n=1}^{\\infty}\\left(a^{\\frac{1}{n^2}}-1\\right)\\,(a\\gt 1)$；　(2) $\\sum\\limits_{n=1}^{\\infty}2^n\\cdot\\sin\\dfrac{\\pi}{3^n}$；<br>(3) $\\sum\\limits_{n=1}^{\\infty}\\dfrac{1}{1+a^n}\\,(a\\gt 0)$；　(4) $\\sum\\limits_{n=1}^{\\infty}\\dfrac{\\ln n}{n^{\\frac{4}{3}}}$。",
      answer: "(1) 收敛　(2) 收敛　(3) $a\\gt 1$ 收敛，$0\\lt a\\le 1$ 发散　(4) 收敛",
      hint: "(1)(2) 用等价无穷小；(3) 分 $a\\gt 1$ 与 $0\\lt a\\le 1$ 讨论；(4) 用 $\\ln n$ 比任何正幂 $n^\\varepsilon$ 都增长慢！",
      solution: "(1) $a^{1/n^2}-1\\sim\\dfrac{\\ln a}{n^2}$，因 $\\ln a\\gt 0$ 且 $\\sum\\dfrac{1}{n^2}$ 收敛，故<strong>收敛</strong>。<br>(2) $2^n\\sin\\dfrac{\\pi}{3^n}\\sim\\pi\\left(\\dfrac{2}{3}\\right)^n$，为公比 $\\dfrac{2}{3}\\lt 1$ 的等比级数，故<strong>收敛</strong>。<br>(3) 当 $a\\gt 1$ 时，$\\dfrac{1}{1+a^n}\\lt \\dfrac{1}{a^n}$，与收敛等比级数比较知<strong>收敛</strong>；当 $0\\lt a\\le 1$ 时，$\\lim\\dfrac{1}{1+a^n}\\ge\\dfrac{1}{2}\\neq 0$，故<strong>发散</strong>。<br>(4) 取 $p=\\dfrac{7}{6}\\in(1,\\dfrac{4}{3})$，则 $\\lim\\limits_{n\\to\\infty}\\dfrac{\\ln n / n^{4/3}}{1/n^{7/6}}=\\lim\\limits_{n\\to\\infty}\\dfrac{\\ln n}{n^{1/6}}=0$。因 $\\sum\\dfrac{1}{n^{7/6}}$ 收敛，故<strong>收敛</strong>。",
      keyPoint: "对数函数放缩绝技：$\\sum\\dfrac{(\\ln n)^k}{n^p}$ 只要 $p\\gt 1$ 就收敛，$p\\le 1$ 就发散！"
    },
    {
      id: 19, sec: 1, typeId: 4, page: 142, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "给定两个正项级数 $\\sum\\limits_{n=1}^{\\infty}u_n$ 及 $\\sum\\limits_{n=1}^{\\infty}v_n$，已知 $\\lim\\limits_{n\\to\\infty}\\dfrac{u_n}{v_n}=\\rho$，当 $\\rho$ 为何值时，不能判断这两个正项级数有相同的敛散性（　）。",
      options: [
        { key: "A", text: "$\\rho=0$" },
        { key: "B", text: "$\\rho=\\dfrac{1}{2}$" },
        { key: "C", text: "$\\rho=1$" },
        { key: "D", text: "$\\rho=2$" }
      ],
      answer: "A",
      hint: "比较审敛法极限形式要求 $\\rho$ 是有限正数 $0\\lt \\rho\\lt +\\infty$！",
      solution: "当 $0\\lt \\rho\\lt +\\infty$ 时，两正项级数同敛散（B、C、D 均可判断）；<br>当 $\\rho=0$ 时，只能推出“若 $\\sum v_n$ 收敛则 $\\sum u_n$ 收敛”，若 $\\sum v_n$ 发散则无法确定 $\\sum u_n$（如 $u_n=\\frac{1}{n^2},v_n=\\frac{1}{n}$ 与 $u_n=\\frac{1}{n},v_n=\\frac{1}{\\sqrt{n}}$）。故选 <strong>A</strong>。",
      keyPoint: "记住比较审敛法极限形式的边界：$\\rho=0$ 与 $\\rho=+\\infty$ 都只能单向判断！"
    },
    {
      id: 20, sec: 1, typeId: 4, page: 142, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "设级数 $\\sum\\limits_{n=1}^{\\infty}a_n$ 满足 $0\\le a_n\\le\\dfrac{1}{5^n}$，则下列级数发散的是（　）。",
      options: [
        { key: "A", text: "$\\sum\\limits_{n=1}^{\\infty}3a_n$" },
        { key: "B", text: "$\\sum\\limits_{n=1}^{\\infty}a_{n+3}$" },
        { key: "C", text: "$\\sum\\limits_{n=1}^{\\infty}\\left(a_n+\\dfrac{1}{\\sqrt[3]{n^2}}\\right)$" },
        { key: "D", text: "$\\sum\\limits_{n=1}^{\\infty}\\left(a_n-\\dfrac{1}{\\sqrt{n^3}}\\right)$" }
      ],
      answer: "C",
      hint: "先由比较法知 $\\sum a_n$ 收敛，再看哪个选项加减了一个发散的 $p$-级数！",
      solution: "由 $0\\le a_n\\le\\dfrac{1}{5^n}$ 知 $\\sum a_n$ 收敛。因此 A（数乘）、B（去前三项）、D（减收敛的 $p=\\frac{3}{2}$ 级数）均收敛；<br>C 中 $\\sum\\dfrac{1}{n^{2/3}}$ 为 $p=\\dfrac{2}{3}\\le 1$ 的发散级数，“收敛 + 发散 = 必发散”。故选 <strong>C</strong>。",
      keyPoint: "看清根号指数：$\\sqrt[3]{n^2}=n^{2/3}\\;(p\\lt 1)$ 发散，$\\sqrt{n^3}=n^{3/2}\\;(p\\gt 1)$ 收敛！"
    },
    {
      id: 21, sec: 1, typeId: 4, page: 142, kind: "proof", diff: 3, tags: ["经典母题", "技巧题"],
      prompt: "设 $x_n$ 是 $x^n+nx-1=0$ 在 $(0,1)$ 内的根，证明：$a\\gt 1$ 时，级数 $\\sum\\limits_{n=1}^{\\infty}x_n^a$ 收敛。",
      answer: "证明见解析（$0\\lt x_n\\lt \\dfrac{1}{n}$，与 $\\sum\\dfrac{1}{n^a}$ 比较）",
      hint: "直接利用方程 $nx_n = 1 - x_n^n \\lt 1$，瞬间就能把 $x_n$ 放缩到 $\\dfrac{1}{n}$ 以下！",
      solution: "因为 $x_n\\in(0,1)$ 满足 $x_n^n+nx_n-1=0$，所以 $x_n^n\\gt 0$，从而：<br>$$nx_n = 1 - x_n^n \\lt 1 \\implies 0 \\lt x_n \\lt \\frac{1}{n}$$<br>当 $a\\gt 1$ 时，两边取 $a$ 次方得 $0\\lt x_n^a\\lt \\dfrac{1}{n^a}$。<br>由于 $p$-级数 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{1}{n^a}\\,(a\\gt 1)$ 收敛，由正项级数比较审敛法知 $\\sum\\limits_{n=1}^{\\infty}x_n^a$ <strong>收敛</strong>。",
      keyPoint: "方程根的放缩题往往只需把多余正项扔掉，一步出不等式！"
    },
    {
      id: 22, sec: 1, typeId: 5, page: 142, kind: "solve", diff: 1, tags: ["高频必考", "经典母题"],
      prompt: "判断下列级数的敛散性：<br>(1) $\\sum\\limits_{n=1}^{\\infty}\\dfrac{n^2}{3^n}$；　(2) $\\sum\\limits_{n=1}^{\\infty}\\dfrac{2^n}{2n-1}$；　(3) $\\sum\\limits_{n=1}^{\\infty}\\dfrac{n!}{n^n}$；　(4) $\\sum\\limits_{n=1}^{\\infty}\\dfrac{(n+1)!}{n^{n+1}}$。",
      answer: "(1) 收敛　(2) 发散　(3) 收敛　(4) 收敛",
      hint: "全部使用比值审敛法 $\\rho=\\lim\\dfrac{u_{n+1}}{u_n}$，遇到 $(1+1/n)^n$ 记住它的极限是 $e$！",
      solution: "(1) $\\rho=\\lim\\limits_{n\\to\\infty}\\dfrac{(n+1)^2}{3n^2}=\\dfrac{1}{3}\\lt 1$，故<strong>收敛</strong>。<br>(2) $\\rho=\\lim\\limits_{n\\to\\infty}\\dfrac{2(2n-1)}{2n+1}=2\\gt 1$，故<strong>发散</strong>。<br>(3) $\\rho=\\lim\\limits_{n\\to\\infty}\\dfrac{(n+1)!}{(n+1)^{n+1}}\\cdot\\dfrac{n^n}{n!}=\\lim\\limits_{n\\to\\infty}\\dfrac{1}{(1+1/n)^n}=\\dfrac{1}{e}\\lt 1$，故<strong>收敛</strong>。<br>(4) $\\rho=\\lim\\limits_{n\\to\\infty}\\dfrac{(n+2)!}{(n+1)^{n+2}}\\cdot\\dfrac{n^{n+1}}{(n+1)!}=\\lim\\limits_{n\\to\\infty}\\dfrac{n+2}{n+1}\\cdot\\dfrac{1}{(1+1/n)^{n+1}}=\\dfrac{1}{e}\\lt 1$，故<strong>收敛</strong>。",
      keyPoint: "只要通项里有 $n!$ 或 $n^n$，闭眼套比值法，化简后必出 $\\left(1+\\frac{1}{n}\\right)^n\\to e$！"
    },
    {
      id: 23, sec: 1, typeId: 5, page: 142, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "判断下列级数的敛散性：<br>(1) $\\sum\\limits_{n=1}^{\\infty}\\dfrac{(2n-1)!!}{3^n\\cdot n!}$；　(2) $\\sum\\limits_{n=1}^{\\infty}\\dfrac{2n\\cdot n!}{n^n}$；　(3) $\\sum\\limits_{n=1}^{\\infty}\\dfrac{(n!)^2}{(2n)!}$。",
      answer: "(1) 收敛　(2) 收敛　(3) 收敛",
      hint: "注意双阶乘 $(2n+1)!! = (2n+1)(2n-1)!!$，$(2n+2)! = (2n+2)(2n+1)(2n)!$。",
      solution: "(1) $\\rho=\\lim\\limits_{n\\to\\infty}\\dfrac{2n+1}{3(n+1)}=\\dfrac{2}{3}\\lt 1$，故<strong>收敛</strong>。<br>(2) $\\rho=\\lim\\limits_{n\\to\\infty}\\dfrac{2(n+1)(n+1)!}{(n+1)^{n+1}}\\cdot\\dfrac{n^n}{2n\\cdot n!}=\\lim\\limits_{n\\to\\infty}\\dfrac{n+1}{n}\\cdot\\dfrac{1}{(1+1/n)^n}=\\dfrac{1}{e}\\lt 1$，故<strong>收敛</strong>。<br>(3) $\\rho=\\lim\\limits_{n\\to\\infty}\\dfrac{(n+1)^2}{(2n+2)(2n+1)}=\\dfrac{1}{4}\\lt 1$，故<strong>收敛</strong>。",
      keyPoint: "记住 $(2n+2)!$ 相对于 $(2n)!$ 多出来的是<strong>两个</strong>因子 $(2n+1)(2n+2)$！"
    },
    {
      id: 24, sec: 1, typeId: 5, page: 143, kind: "proof", diff: 3, tags: ["经典母题", "技巧题"],
      prompt: "设数列 $\\{a_n\\},\\{b_n\\}$ 满足 $0\\lt a_n\\lt \\dfrac{\\pi}{2},\\;0\\lt b_n\\lt \\dfrac{\\pi}{2},\\;\\cos a_n - a_n = \\cos b_n$，且级数 $\\sum\\limits_{n=1}^{\\infty}b_n$ 收敛。证明：<br>(1) $\\lim\\limits_{n\\to\\infty}a_n=0$；<br>(2) 级数 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{a_n}{b_n}$ 收敛。",
      answer: "证明见解析（$0\\lt a_n\\lt b_n$，再用中值定理得 $\\dfrac{a_n}{b_n}\\lt b_n$）",
      hint: "由 $\\cos a_n - \\cos b_n = a_n \\gt 0$ 推出 $a_n \\lt b_n$；第 (2) 问对 $\\cos x$ 用拉格朗日中值定理！",
      solution: "(1) 由题设 $\\cos a_n - \\cos b_n = a_n \\gt 0$，又 $\\cos x$ 在 $(0,\\frac{\\pi}{2})$ 上严格单调递减，故 $0\\lt a_n\\lt b_n$。因为 $\\sum b_n$ 收敛，所以 $\\lim\\limits_{n\\to\\infty}b_n=0$，由夹逼准则得 $\\lim\\limits_{n\\to\\infty}a_n=0$。<br>(2) 对 $\\cos x$ 在 $[a_n,b_n]$ 上应用拉格朗日中值定理，存在 $\\xi_n\\in(a_n,b_n)$ 使：<br>$$a_n=\\cos a_n-\\cos b_n=\\sin\\xi_n\\,(b_n-a_n)$$<br>因为 $0\\lt \\sin\\xi_n\\lt \\xi_n\\lt b_n$ 且 $0\\lt b_n-a_n\\lt b_n$，故 $0\\lt a_n\\lt b_n^2$，即 $0\\lt \\dfrac{a_n}{b_n}\\lt b_n$。由于 $\\sum b_n$ 收敛，由比较审敛法知 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{a_n}{b_n}$ <strong>收敛</strong>。",
      keyPoint: "看到 $\\cos a_n - \\cos b_n$ 立刻联想拉格朗日中值定理 + $\\sin x\\lt x$！"
    },
    {
      id: 25, sec: 1, typeId: 6, page: 143, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "级数 $\\sum\\limits_{n=1}^{\\infty}(-1)^n\\left(1-\\cos\\dfrac{a}{n}\\right)\\,(a\\gt 0)$（　）。",
      options: [
        { key: "A", text: "绝对收敛" },
        { key: "B", text: "条件收敛" },
        { key: "C", text: "发散" },
        { key: "D", text: "收敛性与 $a$ 的取值有关" }
      ],
      answer: "A",
      hint: "套绝对值后用等价无穷小 $1-\\cos\\dfrac{a}{n}\\sim\\dfrac{a^2}{2n^2}$！",
      solution: "因为 $\\left|(-1)^n\\left(1-\\cos\\dfrac{a}{n}\\right)\\right|=1-\\cos\\dfrac{a}{n}\\sim\\dfrac{a^2}{2n^2}$（$n\\to\\infty$），而 $\\sum\\dfrac{1}{n^2}$ 收敛，故 $\\sum|u_n|$ 收敛，原级数<strong>绝对收敛</strong>。故选 <strong>A</strong>。",
      keyPoint: "别看到 $(-1)^n$ 就条件反射选条件收敛！永远先套绝对值！"
    },
    {
      id: 26, sec: 1, typeId: 6, page: 144, kind: "proof", diff: 1, tags: ["经典母题"],
      prompt: "求证级数 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{\\sin nx}{n^s}\\,(s\\gt 1)$ 绝对收敛。",
      answer: "证明见解析（$\\left|\\dfrac{\\sin nx}{n^s}\\right|\\le\\dfrac{1}{n^s}$）",
      hint: "利用三角函数的有界性 $|\\sin nx|\\le 1$ 即可一步放缩！",
      solution: "对任意实数 $x$，都有：<br>$$0\\le\\left|\\frac{\\sin nx}{n^s}\\right|\\le\\frac{1}{n^s}$$<br>当 $s\\gt 1$ 时，$p$-级数 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{1}{n^s}$ 收敛。由正项级数比较审敛法知 $\\sum\\limits_{n=1}^{\\infty}\\left|\\dfrac{\\sin nx}{n^s}\\right|$ 收敛，即原级数<strong>绝对收敛</strong>。",
      keyPoint: "出现 $\\sin nx,\\,\\cos nx$ 时，第一步永远用 $|\\sin nx|\\le 1$ 放大。"
    },
    {
      id: 27, sec: 1, typeId: 6, page: 144, kind: "mcq", diff: 2, tags: ["技巧题"],
      prompt: "级数 $\\sum\\limits_{n=1}^{\\infty}\\left(\\dfrac{1}{\\sqrt{n}}-\\dfrac{1}{\\sqrt{n+1}}\\right)\\sin(n+k)$（$k$ 为常数）（　）。",
      options: [
        { key: "A", text: "绝对收敛" },
        { key: "B", text: "条件收敛" },
        { key: "C", text: "发散" },
        { key: "D", text: "收敛性与 $k$ 有关" }
      ],
      answer: "A",
      hint: "放缩 $|\\sin(n+k)|\\le 1$，剩下的正好是一个收敛的裂项正项级数！",
      solution: "因 $\\dfrac{1}{\\sqrt{n}}-\\dfrac{1}{\\sqrt{n+1}}\\gt 0$ 且 $|\\sin(n+k)|\\le 1$，故：<br>$$|u_n|\\le\\frac{1}{\\sqrt{n}}-\\frac{1}{\\sqrt{n+1}}$$<br>而 $\\sum\\limits_{n=1}^{\\infty}\\left(\\dfrac{1}{\\sqrt{n}}-\\dfrac{1}{\\sqrt{n+1}}\\right)=1$（收敛），由比较审敛法知 $\\sum|u_n|$ 收敛，即原级数<strong>绝对收敛</strong>。故选 <strong>A</strong>。",
      keyPoint: "通项括号里的差其实阶数为 $n^{-3/2}$，所以本身就能绝对收敛！"
    },
    {
      id: 28, sec: 1, typeId: 6, page: 144, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "判断级数 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{n!\\,2^n\\sin\\frac{n\\pi}{5}}{n^n}$ 的敛散性。",
      answer: "绝对收敛（从而收敛）",
      hint: "先用 $|\\sin\\frac{n\\pi}{5}|\\le 1$ 放大成正项级数，再用比值审敛法！",
      solution: "有 $|u_n|\\le\\dfrac{n!\\,2^n}{n^n}=v_n$。对正项级数 $\\sum v_n$ 用比值审敛法：<br>$$\\lim_{n\\to\\infty}\\frac{v_{n+1}}{v_n}=\\lim_{n\\to\\infty}\\frac{2}{(1+1/n)^n}=\\frac{2}{e}\\lt 1$$<br>故 $\\sum v_n$ 收敛，从而 $\\sum|u_n|$ 收敛，原级数<strong>绝对收敛</strong>。",
      keyPoint: "记住常数大小：$e\\approx 2.718\\gt 2$，所以 $\\dfrac{2}{e}\\lt 1$！"
    },
    {
      id: 29, sec: 1, typeId: 6, page: 144, kind: "mcq", diff: 2, tags: ["高频必考", "技巧题"],
      prompt: "设常数 $\\lambda\\gt 0$，且级数 $\\sum\\limits_{n=1}^{\\infty}a_n^2$ 收敛，则级数 $\\sum\\limits_{n=1}^{\\infty}(-1)^n\\dfrac{|a_n|}{\\sqrt{n^2+\\lambda}}$（　）。",
      options: [
        { key: "A", text: "发散" },
        { key: "B", text: "条件收敛" },
        { key: "C", text: "绝对收敛" },
        { key: "D", text: "收敛性与 $\\lambda$ 有关" }
      ],
      answer: "C",
      hint: "用均值不等式 $|xy|\\le\\dfrac{1}{2}(x^2+y^2)$ 把两项拆开！",
      solution: "由均值不等式：<br>$$|u_n|=\\frac{|a_n|}{\\sqrt{n^2+\\lambda}}\\le\\frac{1}{2}\\left(a_n^2+\\frac{1}{n^2+\\lambda}\\right)$$<br>因为 $\\sum a_n^2$ 收敛，且 $0\\lt \\dfrac{1}{n^2+\\lambda}\\lt \\dfrac{1}{n^2}$ 故 $\\sum\\dfrac{1}{n^2+\\lambda}$ 收敛，所以 $\\sum|u_n|$ 收敛，原级数<strong>绝对收敛</strong>。故选 <strong>C</strong>。",
      keyPoint: "看到 $\\sum a_n^2$ 收敛配上一个 $1/n$ 型因子，条件反射用 $ab\\le\\frac{a^2+b^2}{2}$！"
    },
    {
      id: 30, sec: 1, typeId: 6, page: 144, kind: "mcq", diff: 2, tags: ["易错陷阱"],
      prompt: "设有两个数列 $\\{a_n\\},\\{b_n\\}$，若 $\\lim\\limits_{n\\to\\infty}a_n=0$，则（　）。",
      options: [
        { key: "A", text: "当 $\\sum\\limits_{n=1}^{\\infty}b_n$ 收敛时，$\\sum\\limits_{n=1}^{\\infty}a_n b_n$ 收敛" },
        { key: "B", text: "当 $\\sum\\limits_{n=1}^{\\infty}b_n$ 发散时，$\\sum\\limits_{n=1}^{\\infty}a_n b_n$ 发散" },
        { key: "C", text: "当 $\\sum\\limits_{n=1}^{\\infty}|b_n|$ 收敛时，$\\sum\\limits_{n=1}^{\\infty}a_n^2 b_n^2$ 收敛" },
        { key: "D", text: "当 $\\sum\\limits_{n=1}^{\\infty}|b_n|$ 发散时，$\\sum\\limits_{n=1}^{\\infty}a_n^2 b_n^2$ 发散" }
      ],
      answer: "C",
      hint: "收敛数列必有界！如果 $\\sum|b_n|$ 收敛，那么 $a_n^2|b_n|\\to 0$，充分大时 $\\le 1$！",
      solution: "• <strong>A 错：</strong>反例 $a_n=b_n=\\dfrac{(-1)^n}{\\sqrt{n}}$，则 $a_n b_n=\\dfrac{1}{n}$ 发散；<br>• <strong>B、D 错：</strong>反例 $a_n=b_n=\\dfrac{1}{n}$，$\\sum a_n b_n=\\sum\\dfrac{1}{n^2}$、$\\sum a_n^2 b_n^2=\\sum\\dfrac{1}{n^4}$ 均收敛；<br>• <strong>C 对：</strong>因为 $a_n\\to 0$ 且 $\\sum|b_n|$ 收敛（故 $b_n\\to 0$），充分大时 $a_n^2|b_n|\\le 1$，从而 $0\\le a_n^2 b_n^2\\le |b_n|$，由比较法知 $\\sum a_n^2 b_n^2$ 收敛。故选 <strong>C</strong>。",
      keyPoint: "只要有绝对收敛 $\\sum|b_n|$ 兜底，再乘上任何有界数列（包括趋于 $0$ 的数列）都绝对收敛！"
    },
    {
      id: 31, sec: 1, typeId: 6, page: 144, kind: "mcq", diff: 2, tags: ["高频必考"],
      prompt: "设 $a_n\\gt 0\\,(n=1,2,\\cdots)$，且级数 $\\sum\\limits_{n=1}^{\\infty}a_n$ 收敛，常数 $\\lambda\\in\\left(0,\\dfrac{\\pi}{2}\\right)$，则级数 $\\sum\\limits_{n=1}^{\\infty}(-1)^n\\left(n\\tan\\dfrac{\\lambda}{n}\\right)a_{2n}$（　）。",
      options: [
        { key: "A", text: "绝对收敛" },
        { key: "B", text: "条件收敛" },
        { key: "C", text: "发散" },
        { key: "D", text: "敛散性与 $\\lambda$ 有关" }
      ],
      answer: "A",
      hint: "正项收敛级数的子级数 $\\sum a_{2n}$ 必收敛，且 $\\lim n\\tan\\dfrac{\\lambda}{n}=\\lambda$！",
      solution: "因为 $\\sum a_n$ 是收敛的正项级数，其偶数项子级数 $\\sum a_{2n}$ 必收敛（部分和单调有界）。<br>又 $\\lim\\limits_{n\\to\\infty}n\\tan\\dfrac{\\lambda}{n}=\\lambda\\in\\left(0,\\dfrac{\\pi}{2}\\right)$，由比较审敛法极限形式知 $\\sum|u_n|=\\sum\\left(n\\tan\\dfrac{\\lambda}{n}\\right)a_{2n}$ 收敛，故原级数<strong>绝对收敛</strong>。故选 <strong>A</strong>。",
      keyPoint: "正项收敛级数任意抽出来的子级数都必然收敛！"
    },
    {
      id: 32, sec: 1, typeId: 6, page: 144, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "设 $0\\le a_n\\lt \\dfrac{1}{n}\\,(n=1,2,\\cdots)$，则下列级数中肯定收敛的是（　）。",
      options: [
        { key: "A", text: "$\\sum\\limits_{n=1}^{\\infty}a_n$" },
        { key: "B", text: "$\\sum\\limits_{n=1}^{\\infty}(-1)^n a_n$" },
        { key: "C", text: "$\\sum\\limits_{n=1}^{\\infty}\\sqrt{a_n}$" },
        { key: "D", text: "$\\sum\\limits_{n=1}^{\\infty}(-1)^n a_n^2$" }
      ],
      answer: "D",
      hint: "A、B、C 都可能太大（如取 $a_n=\\frac{1}{2n}$ 或交错改大）；平方后 $a_n^2\\lt \\dfrac{1}{n^2}$！",
      solution: "由 $0\\le a_n\\lt \\dfrac{1}{n}$ 得 $0\\le|(-1)^n a_n^2|=a_n^2\\lt \\dfrac{1}{n^2}$。因为 $\\sum\\dfrac{1}{n^2}$ 收敛，所以 D 必绝对收敛（从而收敛）。<br>A、C 反例 $a_n=\\dfrac{1}{2n}$；B 反例：奇数项 $a_{2k-1}=\\dfrac{1}{2k}$，偶数项 $a_{2k}=0$（此时 $\\sum(-1)^n a_n=-\\sum\\dfrac{1}{2k}$ 发散！）。故选 <strong>D</strong>。",
      keyPoint: "莱布尼茨要求“单调递减”，题目只给范围不等式时，B 选项永远不能选！"
    },
    {
      id: 33, sec: 1, typeId: 6, page: 144, kind: "mcq", diff: 3, tags: ["经典母题", "易错陷阱"],
      prompt: "已知 $a_n\\lt b_n\\,(n=1,2,\\cdots)$，若级数 $\\sum\\limits_{n=1}^{\\infty}a_n$ 与 $\\sum\\limits_{n=1}^{\\infty}b_n$ 均收敛，则“$\\sum\\limits_{n=1}^{\\infty}a_n$ 绝对收敛”是“$\\sum\\limits_{n=1}^{\\infty}b_n$ 绝对收敛”的（　）。",
      options: [
        { key: "A", text: "充分必要条件" },
        { key: "B", text: "充分不必要条件" },
        { key: "C", text: "必要不充分条件" },
        { key: "D", text: "既不充分也不必要条件" }
      ],
      answer: "A",
      hint: "构造正项收敛级数 $c_n = b_n - a_n \\gt 0$，再用三角不等式双向互推！",
      solution: "因为 $a_n\\lt b_n$，所以 $c_n=b_n-a_n\\gt 0$；又 $\\sum a_n$ 与 $\\sum b_n$ 均收敛，故正项级数 $\\sum(b_n-a_n)$ 收敛。<br>• <strong>充分性：</strong>$|b_n|=|(b_n-a_n)+a_n|\\le(b_n-a_n)+|a_n|$，若 $\\sum|a_n|$ 收敛则 $\\sum|b_n|$ 收敛；<br>• <strong>必要性：</strong>$|a_n|=|b_n-(b_n-a_n)|\\le|b_n|+(b_n-a_n)$，若 $\\sum|b_n|$ 收敛则 $\\sum|a_n|$ 收敛。<br>故二者为<strong>充分必要条件</strong>。故选 <strong>A</strong>。",
      keyPoint: "“两个收敛级数之差为正项级数”——这是考研/专升本级数压轴概念神题！"
    },
    {
      id: 34, sec: 1, typeId: 6, page: 145, kind: "mcq", diff: 2, tags: ["高频必考"],
      prompt: "若 $\\sum\\limits_{n=1}^{\\infty}n u_n$ 绝对收敛，$\\sum\\limits_{n=1}^{\\infty}\\dfrac{v_n}{n}$ 条件收敛，则（　）。",
      options: [
        { key: "A", text: "$\\sum\\limits_{n=1}^{\\infty}u_n v_n$ 条件收敛" },
        { key: "B", text: "$\\sum\\limits_{n=1}^{\\infty}u_n v_n$ 绝对收敛" },
        { key: "C", text: "$\\sum\\limits_{n=1}^{\\infty}(u_n+v_n)$ 收敛" },
        { key: "D", text: "$\\sum\\limits_{n=1}^{\\infty}(u_n+v_n)$ 发散" }
      ],
      answer: "B",
      hint: "把 $|u_n v_n|$ 写成 $(n|u_n|)\\cdot\\left|\\dfrac{v_n}{n}\\right|$，利用收敛级数通项有界！",
      solution: "因为 $\\sum\\dfrac{v_n}{n}$ 收敛，所以 $\\lim\\limits_{n\\to\\infty}\\dfrac{v_n}{n}=0$，故存在常数 $M\\gt 0$ 使 $\\left|\\dfrac{v_n}{n}\\right|\\le M$。<br>于是 $|u_n v_n|=n|u_n|\\cdot\\left|\\dfrac{v_n}{n}\\right|\\le M\\cdot n|u_n|$。又 $\\sum n|u_n|$ 收敛，由比较审敛法知 $\\sum u_n v_n$ <strong>绝对收敛</strong>。故选 <strong>B</strong>。",
      keyPoint: "绝对收敛 × 通项趋于 0（或有界） = 必绝对收敛！"
    },
    {
      id: 35, sec: 1, typeId: 6, page: 145, kind: "proof", diff: 3, tags: ["经典母题", "技巧题"],
      prompt: "已知函数 $f(x)$ 可导，且 $f(0)=1,\\;0\\lt f'(x)\\lt \\dfrac{1}{2}$。设数列 $\\{x_n\\}$ 满足 $x_{n+1}=f(x_n)\\,(n=1,2,\\cdots)$。证明：<br>(1) 级数 $\\sum\\limits_{n=1}^{\\infty}(x_{n+1}-x_n)$ 绝对收敛；<br>(2) $\\lim\\limits_{n\\to\\infty}x_n$ 存在，且 $0\\lt \\lim\\limits_{n\\to\\infty}x_n\\lt 2$。",
      answer: "证明见解析（压缩映射：$|x_{n+1}-x_n|\\lt \\dfrac{1}{2^{n-1}}|x_2-x_1|$）",
      hint: "对 $x_{n+1}-x_n = f(x_n)-f(x_{n-1})$ 用拉格朗日中值定理，得到公比 $\\dfrac{1}{2}$ 的几何放缩！",
      solution: "(1) 由拉格朗日中值定理，对任意 $n\\ge 2$，存在 $\\xi_n$ 介于 $x_n$ 与 $x_{n-1}$ 之间，使<br>$$|x_{n+1}-x_n|=|f(x_n)-f(x_{n-1})|=f'(\\xi_n)|x_n-x_{n-1}|\\le\\frac{1}{2}|x_n-x_{n-1}|$$<br>递推得 $|x_{n+1}-x_n|\\le\\dfrac{1}{2^{n-1}}|x_2-x_1|$。由于等比级数 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{1}{2^{n-1}}|x_2-x_1|$ 收敛，故 $\\sum\\limits_{n=1}^{\\infty}(x_{n+1}-x_n)$ <strong>绝对收敛</strong>。<br>(2) 该级数前 $n-1$ 项部分和为 $x_n-x_1$，因级数收敛，故 $\\lim\\limits_{n\\to\\infty}x_n=A$ 存在。<br>对 $x_{n+1}=f(x_n)$ 两边取极限（$f$ 可导必连续），得 $A=f(A)$。<br>• 若 $A\\le 0$，由 $f'(x)\\gt 0$ 知 $f$ 单调递增，则 $A=f(A)\\le f(0)=1$；若 $A\\lt 0$，则 $f(0)-f(A)=f'(\\xi)(0-A)\\lt \\dfrac{1}{2}(-A)$，即 $1-A\\lt -\\dfrac{1}{2}A\\Rightarrow 1\\lt \\dfrac{1}{2}A\\lt 0$ 矛盾！若 $A=0$，则 $f(0)=0\\neq 1$ 矛盾！故 $A\\gt 0$。<br>• 因 $A\\gt 0$，由中值定理 $f(A)-f(0)=f'(\\eta)A\\lt \\dfrac{1}{2}A$，即 $A-1\\lt \\dfrac{1}{2}A\\Rightarrow A\\lt 2$。<br>综上，$0\\lt \\lim\\limits_{n\\to\\infty}x_n\\lt 2$。",
      keyPoint: "级数与递推数列结合的经典压轴：$|x_{n+1}-x_n|\\le q|x_n-x_{n-1}|$ 直接变成 telescoping 级数绝对收敛！"
    },
    {
      id: 36, sec: 1, typeId: 7, page: 145, kind: "solve", diff: 1, tags: ["高频必考", "经典母题"],
      prompt: "判断级数 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{n\\cos n\\pi}{1+n^2}$ 的敛散性。",
      answer: "条件收敛",
      hint: "注意 $\\cos n\\pi = (-1)^n$！它其实就是标准交错级数 $\\sum (-1)^n\\dfrac{n}{1+n^2}$。",
      solution: "因为 $\\cos n\\pi = (-1)^n$，原级数为交错级数 $\\sum\\limits_{n=1}^{\\infty}(-1)^n\\dfrac{n}{1+n^2}$。<br>① <strong>绝对收敛性：</strong>$|u_n|=\\dfrac{n}{1+n^2}\\sim\\dfrac{1}{n}$，调和级数发散，故 $\\sum|u_n|$ 发散；<br>② <strong>原级数敛散性：</strong>令 $f(x)=\\dfrac{x}{1+x^2}$，则 $f'(x)=\\dfrac{1-x^2}{(1+x^2)^2}\\le 0\\,(x\\ge 1)$，故 $u_n=\\dfrac{n}{1+n^2}$ 单调递减，且 $\\lim\\limits_{n\\to\\infty}\\dfrac{n}{1+n^2}=0$。由莱布尼茨判别法知原级数收敛。<br>综上，原级数<strong>条件收敛</strong>。",
      keyPoint: "遇到 $\\cos n\\pi$ 立刻写成 $(-1)^n$；证数列单调递减用辅助函数求导最省力！"
    },
    {
      id: 37, sec: 1, typeId: 7, page: 145, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "级数 $\\sum\\limits_{n=2}^{\\infty}(-1)^n\\dfrac{\\ln n}{n}$ 的敛散性为 ________。",
      answer: "条件收敛",
      hint: "先套绝对值放缩 $\\dfrac{\\ln n}{n}\\ge\\dfrac{1}{n}\\,(n\\ge 3)$，再用 $f(x)=\\dfrac{\\ln x}{x}$ 求导证单调递减！",
      solution: "① $n\\ge 3$ 时 $\\dfrac{\\ln n}{n}\\gt \\dfrac{1}{n}$，因调和级数发散，故非绝对收敛；<br>② 令 $f(x)=\\dfrac{\\ln x}{x}$，则 $f'(x)=\\dfrac{1-\\ln x}{x^2}\\lt 0\\,(x\\gt e)$，故 $n\\ge 3$ 时 $\\dfrac{\\ln n}{n}$ 单调递减，且 $\\lim\\limits_{n\\to\\infty}\\dfrac{\\ln n}{n}=0$。由莱布尼茨判别法知收敛。<br>因此为<strong>条件收敛</strong>。",
      keyPoint: "从第 3 项起单调递减也完全满足莱布尼茨判别法（有限项不影响敛散性）。"
    },
    {
      id: 38, sec: 1, typeId: 7, page: 145, kind: "mcq", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "已知级数 $\\sum\\limits_{n=1}^{\\infty}(-1)^n\\sqrt{n}\\sin\\dfrac{1}{n^\\alpha}$ 绝对收敛，级数 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{(-1)^n}{n^{2-\\alpha}}$ 条件收敛，则（　）。",
      options: [
        { key: "A", text: "$0\\lt \\alpha\\le\\dfrac{1}{2}$" },
        { key: "B", text: "$\\dfrac{1}{2}\\lt \\alpha\\le 1$" },
        { key: "C", text: "$1\\lt \\alpha\\le\\dfrac{3}{2}$" },
        { key: "D", text: "$\\dfrac{3}{2}\\lt \\alpha\\le 2$" }
      ],
      answer: "D",
      hint: "前一个用等价无穷小转 $p$-级数，后一个用交错 $p$-级数条件收敛范围 $0\\lt p\\le 1$！",
      solution: "① 对第一级数（须 $\\alpha\\gt 0$）：$\\sqrt{n}\\left|\\sin\\dfrac{1}{n^\\alpha}\\right|\\sim\\dfrac{1}{n^{\\alpha-1/2}}$，绝对收敛 $\\iff \\alpha-\\dfrac{1}{2}\\gt 1\\iff \\alpha\\gt \\dfrac{3}{2}$；<br>② 对第二级数：交错 $p$-级数条件收敛 $\\iff 0\\lt 2-\\alpha\\le 1\\iff 1\\le\\alpha\\lt 2$。<br>联立得 $\\dfrac{3}{2}\\lt \\alpha\\lt 2$（注：原书选项 D 印刷右端为 $\\le 2$，严格说 $\\alpha=2$ 时第二级数为 $\\sum(-1)^n$ 发散），匹配选 <strong>D</strong>。",
      keyPoint: "交错 $p$-级数 $\\sum\\dfrac{(-1)^n}{n^p}$：$p\\gt 1$ 绝对收敛，$0\\lt p\\le 1$ 条件收敛，$p\\le 0$ 发散！"
    },
    {
      id: 39, sec: 1, typeId: 7, page: 145, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "判断级数 $\\sum\\limits_{n=2}^{\\infty}\\dfrac{(-1)^n}{n-\\ln n}$ 的敛散性。",
      answer: "条件收敛",
      hint: "先看分母 $f(x)=x-\\ln x$ 的单调性！它的导数 $1-\\frac{1}{x}\\gt 0$！",
      solution: "① 绝对收敛性：因 $0\\lt n-\\ln n\\lt n$，故 $\\dfrac{1}{n-\\ln n}\\gt \\dfrac{1}{n}$，调和级数发散，所以非绝对收敛；<br>② 设 $f(x)=x-\\ln x$，当 $x\\ge 2$ 时 $f'(x)=1-\\dfrac{1}{x}\\gt 0$，即 $n-\\ln n$ 严格递增，故 $u_n=\\dfrac{1}{n-\\ln n}$ 严格递减，且 $\\lim\\limits_{n\\to\\infty}\\dfrac{1}{n-\\ln n}=0$。<br>由莱布尼茨判别法知原级数收敛。故原级数<strong>条件收敛</strong>。",
      keyPoint: "分母正且严格递增 $\\iff$ 整个分数严格递减，求分母导数更简单！"
    },
    {
      id: 40, sec: 1, typeId: 7, page: 146, kind: "proof", diff: 3, tags: ["经典母题", "技巧题"],
      prompt: "设 $u_n=\\int_{n\\pi}^{(n+1)\\pi}\\dfrac{\\sin x}{x}\\,dx$，证明级数 $\\sum\\limits_{n=1}^{\\infty}u_n$ 收敛。",
      answer: "证明见解析（换元 $x=t+n\\pi$ 化为交错级数，再用莱布尼茨判别法）",
      hint: "做代换 $t = x - n\\pi$，把积分区间统统拉回 $[0,\\pi]$，符号 $(-1)^n$ 自己就跑出来了！",
      solution: "作换元 $x=t+n\\pi$，则 $\\sin(t+n\\pi)=(-1)^n\\sin t$，于是：<br>$$u_n=(-1)^n\\int_0^{\\pi}\\frac{\\sin t}{t+n\\pi}\\,dt=(-1)^n a_n$$<br>其中 $a_n=\\int_0^{\\pi}\\dfrac{\\sin t}{t+n\\pi}\\,dt\\gt 0$（因为在 $(0,\\pi)$ 上 $\\sin t\\gt 0$）。<br>① <strong>单调递减：</strong>对 $t\\in(0,\\pi)$，有 $\\dfrac{\\sin t}{t+(n+1)\\pi}\\lt \\dfrac{\\sin t}{t+n\\pi}$，故 $a_{n+1}\\lt a_n$；<br>② <strong>极限为零：</strong>$0\\lt a_n\\le\\int_0^{\\pi}\\dfrac{1}{n\\pi}\\,dt=\\dfrac{1}{n}\\to 0$。<br>由莱布尼茨判别法知 $\\sum\\limits_{n=1}^{\\infty}u_n$ <strong>收敛</strong>。",
      keyPoint: "周期积分 $\\int_{n\\pi}^{(n+1)\\pi}$ 判敛散性，标准动作是平移换元拉回 $[0,\\pi]$！"
    },
    {
      id: 41, sec: 1, typeId: 8, page: 146, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "下列级数发散的是（　）。",
      options: [
        { key: "A", text: "$\\sum\\limits_{n=1}^{\\infty}\\dfrac{n}{3^n}$" },
        { key: "B", text: "$\\sum\\limits_{n=1}^{\\infty}\\dfrac{1}{\\sqrt{n}}\\ln\\!\\left(1+\\dfrac{1}{n}\\right)$" },
        { key: "C", text: "$\\sum\\limits_{n=2}^{\\infty}\\dfrac{(-1)^n+1}{\\ln n}$" },
        { key: "D", text: "$\\sum\\limits_{n=1}^{\\infty}\\dfrac{n!}{n^n}$" }
      ],
      answer: "C",
      hint: "看 C：$(-1)^n+1$ 只取 $0$ 和 $2$，它根本不是交错级数！",
      solution: "• A 比值法 $\\rho=\\frac{1}{3}\\lt 1$，收敛；<br>• B 等价于 $\\dfrac{1}{n^{3/2}}$（$p=\\frac{3}{2}\\gt 1$），收敛；<br>• D 比值法 $\\rho=\\frac{1}{e}\\lt 1$，收敛；<br>• C 为非负项级数，偶数项为 $\\dfrac{2}{\\ln(2k)}\\gt \\dfrac{2}{2k}=\\dfrac{1}{k}$，而调和级数发散，故 C <strong>发散</strong>。故选 <strong>C</strong>。",
      keyPoint: "$(-1)^n+1$ 是纯正/零交替的<strong>非负项</strong>级数，千万别误套莱布尼茨！"
    },
    {
      id: 42, sec: 1, typeId: 8, page: 146, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "下列级数发散的是（　）。",
      options: [
        { key: "A", text: "$\\sum\\limits_{n=1}^{\\infty}\\dfrac{1}{n^2+n}$" },
        { key: "B", text: "$\\sum\\limits_{n=1}^{\\infty}\\dfrac{(-1)^n}{\\sqrt{n}}$" },
        { key: "C", text: "$\\sum\\limits_{n=1}^{\\infty}\\left(\\dfrac{1}{n}-\\sin\\dfrac{1}{n}\\right)$" },
        { key: "D", text: "$\\sum\\limits_{n=1}^{\\infty}\\ln\\dfrac{n+1}{n}$" }
      ],
      answer: "D",
      hint: "D 可以等价无穷小，也可以直接写出它的部分和 $\\ln(n+1)$！",
      solution: "• A 为裂项级数（收敛于 1）；<br>• B 由莱布尼茨判别法知收敛；<br>• C 通项 $\\dfrac{1}{n}-\\sin\\dfrac{1}{n}\\sim\\dfrac{1}{6n^3}$（$p=3\\gt 1$），收敛；<br>• D 部分和 $S_n=\\sum_{k=1}^{n}[\\ln(k+1)-\\ln k]=\\ln(n+1)\\to+\\infty$，<strong>发散</strong>！故选 <strong>D</strong>。",
      keyPoint: "记住 $\\ln\\dfrac{n+1}{n}=\\ln\\left(1+\\dfrac{1}{n}\\right)\\sim\\dfrac{1}{n}$，同调和级数发散！"
    },
    {
      id: 43, sec: 1, typeId: 8, page: 146, kind: "mcq", diff: 1, tags: ["高频必考", "易错陷阱"],
      prompt: "若级数 $\\sum\\limits_{n=1}^{\\infty}u_n$ 收敛，则级数 $\\sum\\limits_{n=1}^{\\infty}u_n^2$（　）。",
      options: [
        { key: "A", text: "绝对收敛" },
        { key: "B", text: "条件收敛" },
        { key: "C", text: "发散" },
        { key: "D", text: "可能收敛，也可能发散" }
      ],
      answer: "D",
      hint: "举两个最简单例子：$u_n=\\dfrac{1}{n^2}$ 与 $u_n=\\dfrac{(-1)^n}{\\sqrt{n}}$。",
      solution: "• 取 $u_n=\\dfrac{1}{n^2}$，原级数收敛，$\\sum u_n^2=\\sum\\dfrac{1}{n^4}$ 收敛；<br>• 取 $u_n=\\dfrac{(-1)^n}{\\sqrt{n}}$，原级数（条件）收敛，但 $\\sum u_n^2=\\sum\\dfrac{1}{n}$ 发散。<br>因此可能收敛，也可能发散。故选 <strong>D</strong>。",
      keyPoint: "只有当 $\\sum u_n$ 为正项（或绝对收敛）级数时，才必有 $\\sum u_n^2$ 收敛！"
    },
    {
      id: 44, sec: 1, typeId: 8, page: 146, kind: "solve", diff: 2, tags: ["易错陷阱", "经典母题"],
      prompt: "若 $\\sum\\limits_{n=1}^{\\infty}u_n$ 收敛，且 $\\lim\\limits_{n\\to\\infty}\\dfrac{v_n}{u_n}=1$，则可否断定 $\\sum\\limits_{n=1}^{\\infty}v_n$ 收敛？",
      answer: "不能断定",
      hint: "比较审敛法极限形式只适用于<strong>正项级数</strong>！任意项级数可以构造反例 $v_n = u_n + \\dfrac{1}{n}$！",
      solution: "<strong>不能断定。</strong>比较审敛法极限形式仅对同号（如正项）级数成立，对任意项级数不成立。<br><strong>反例：</strong>令 $u_n=\\dfrac{(-1)^n}{\\sqrt{n}}$，$v_n=\\dfrac{(-1)^n}{\\sqrt{n}}+\\dfrac{1}{n}$。<br>则 $\\sum u_n$ 收敛，且 $\\lim\\limits_{n\\to\\infty}\\dfrac{v_n}{u_n}=\\lim\\limits_{n\\to\\infty}\\left(1+\\dfrac{(-1)^n}{\\sqrt{n}}\\right)=1$，但 $\\sum v_n=\\sum u_n+\\sum\\dfrac{1}{n}$ 为“收敛 + 发散”，<strong>发散</strong>！",
      keyPoint: "任意项级数严禁乱用等价无穷小替换！必须先套绝对值或拆项！"
    },
    {
      id: 45, sec: 1, typeId: 8, page: 146, kind: "solve", diff: 3, tags: ["技巧题"],
      prompt: "设发散级数 $\\sum\\limits_{n=1}^{\\infty}u_n$ 及 $\\sum\\limits_{n=1}^{\\infty}v_n$ 各项不为负数，求下列级数的敛散性：<br>(1) $\\sum\\limits_{n=1}^{\\infty}\\min(u_n,v_n)$；　(2) $\\sum\\limits_{n=1}^{\\infty}\\max(u_n,v_n)$。",
      answer: "(1) 敛散性不定　(2) 必发散",
      hint: "(2) 用 $\\max(u_n,v_n)\\ge u_n$ 比较；(1) 构造奇数项和偶数项轮流为 $0$ 的反例！",
      solution: "(1) <strong>不能确定（可能收敛也可能发散）。</strong><br>• 若 $u_n=v_n=\\dfrac{1}{n}$，则 $\\min(u_n,v_n)=\\dfrac{1}{n}$，级数发散；<br>• 若 $u_{2k-1}=1,\\,u_{2k}=0$，$v_{2k-1}=0,\\,v_{2k}=1$，则两原级数均发散，但 $\\min(u_n,v_n)\\equiv 0$，级数收敛。<br>(2) <strong>必发散。</strong>因 $\\max(u_n,v_n)\\ge u_n\\ge 0$，而 $\\sum u_n$ 发散，由比较审敛法知 $\\sum\\max(u_n,v_n)$ 必发散。",
      keyPoint: "“小的”可能全变 0，“大的”永远压在发散级数上面。"
    },
    {
      id: 46, sec: 1, typeId: 8, page: 147, kind: "mcq", diff: 2, tags: ["高频必考", "技巧题"],
      prompt: "设 $u_n\\neq 0\\,(n=1,2,3,\\cdots)$，且 $\\lim\\limits_{n\\to\\infty}\\dfrac{n}{u_n}=1$，则级数 $\\sum\\limits_{n=1}^{\\infty}(-1)^{n+1}\\left(\\dfrac{1}{u_n}+\\dfrac{1}{u_{n+1}}\\right)$（　）。",
      options: [
        { key: "A", text: "发散" },
        { key: "B", text: "绝对收敛" },
        { key: "C", text: "条件收敛" },
        { key: "D", text: "收敛性根据所给条件不能判定" }
      ],
      answer: "C",
      hint: "原级数直接写部分和裂项消去；绝对值级数用 $\\lim\\frac{n}{u_n}=1$ 与调和级数比较！",
      solution: "① <strong>原级数收敛：</strong>前 $N$ 项部分和 $S_N=\\dfrac{1}{u_1}+(-1)^{N+1}\\dfrac{1}{u_{N+1}}$。由 $\\lim\\dfrac{n}{u_n}=1$ 知 $\\lim\\dfrac{1}{u_n}=0$，故 $\\lim S_N=\\dfrac{1}{u_1}$，原级数收敛；<br>② <strong>非绝对收敛：</strong>充分大时 $u_n\\gt 0$，于是 $\\lim\\limits_{n\\to\\infty}\\dfrac{\\frac{1}{u_n}+\\frac{1}{u_{n+1}}}{1/n}=\\lim\\limits_{n\\to\\infty}\\left(\\dfrac{n}{u_n}+\\dfrac{n}{n+1}\\cdot\\dfrac{n+1}{u_{n+1}}\\right)=2$，而 $\\sum\\dfrac{1}{n}$ 发散，故 $\\sum|v_n|$ 发散。<br>综上，原级数<strong>条件收敛</strong>。故选 <strong>C</strong>。",
      keyPoint: "只要给出 $\\lim\\frac{n}{u_n}=1$ 没给单调性，优先想裂项求部分和，不要硬套莱布尼茨！"
    },
    {
      id: 47, sec: 1, typeId: 8, page: 147, kind: "mcq", diff: 2, tags: ["高频必考"],
      prompt: "设 $a_n\\gt 0,\\,n=1,2,\\cdots$，若 $\\sum\\limits_{n=1}^{\\infty}a_n$ 发散，$\\sum\\limits_{n=1}^{\\infty}(-1)^{n-1}a_n$ 收敛，下列结论正确的是（　）。",
      options: [
        { key: "A", text: "$\\sum\\limits_{n=1}^{\\infty}a_{2n-1}$ 收敛，$\\sum\\limits_{n=1}^{\\infty}a_{2n}$ 发散" },
        { key: "B", text: "$\\sum\\limits_{n=1}^{\\infty}a_{2n}$ 收敛，$\\sum\\limits_{n=1}^{\\infty}a_{2n-1}$ 发散" },
        { key: "C", text: "$\\sum\\limits_{n=1}^{\\infty}(a_{2n-1}+a_{2n})$ 收敛" },
        { key: "D", text: "$\\sum\\limits_{n=1}^{\\infty}(a_{2n-1}-a_{2n})$ 收敛" }
      ],
      answer: "D",
      hint: "收敛级数任意加括号后仍收敛！把 $\\sum(-1)^{n-1}a_n$ 每两项加一个括号就是 D！",
      solution: "因为 $\\sum(-1)^{n-1}a_n = (a_1-a_2)+(a_3-a_4)+\\cdots$ 收敛，每两项加括号所得的 $\\sum(a_{2n-1}-a_{2n})$ 必收敛（D 正确）。<br>C 为正项发散级数加括号，仍发散；A、B 若其中一个收敛、另一个发散，则交错级数和为 $\\infty$，与收敛矛盾（实际上奇偶子级数均发散于 $+\\infty$）。故选 <strong>D</strong>。",
      keyPoint: "条件收敛级数的正项部分与负项部分必然各自发散于 $\\pm\\infty$！"
    },
    {
      id: 48, sec: 1, typeId: 9, page: 147, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "已知级数 $\\sum\\limits_{n=1}^{\\infty}u_n$ 收敛，则下列收敛的是（　）。",
      options: [
        { key: "A", text: "$\\sum\\limits_{n=1}^{\\infty}|u_n|$" },
        { key: "B", text: "$\\sum\\limits_{n=1}^{\\infty}\\left(u_n^2+\\dfrac{1}{n}\\right)$" },
        { key: "C", text: "$\\sum\\limits_{n=1}^{\\infty}(-1)^n u_n$" },
        { key: "D", text: "$\\sum\\limits_{n=1}^{\\infty}\\left(u_n+\\dfrac{1}{n^2}\\right)$" }
      ],
      answer: "D",
      hint: "收敛 + 收敛 = 收敛！直接看 $\\sum\\dfrac{1}{n^2}$！",
      solution: "A、C 取 $u_n=\\dfrac{(-1)^n}{n}$ 排除；B 因 $u_n^2+\\dfrac{1}{n}\\ge\\dfrac{1}{n}$ 必发散；D 为收敛级数 $\\sum u_n$ 与收敛 $p$-级数 $\\sum\\dfrac{1}{n^2}$ 之和，必收敛。故选 <strong>D</strong>。",
      keyPoint: "做概念选择题时，“收敛 + 已知收敛”永远是最稳的正确答案。"
    },
    {
      id: 49, sec: 1, typeId: 9, page: 147, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "正项级数 $\\sum\\limits_{n=1}^{\\infty}a_n$ 收敛的一个充分条件是（　）。",
      options: [
        { key: "A", text: "$\\sum\\limits_{n=1}^{\\infty}a_n^2$ 收敛" },
        { key: "B", text: "$\\sum\\limits_{n=1}^{\\infty}(-1)^{n-1}a_n$ 收敛" },
        { key: "C", text: "$\\sum\\limits_{n=1}^{\\infty}(a_{2n-1}+a_{2n})$ 收敛" },
        { key: "D", text: "$\\sum\\limits_{n=1}^{\\infty}(a_{2n-1}-a_{2n})$ 收敛" }
      ],
      answer: "C",
      hint: "正项级数有个王牌性质：加括号后收敛 $\\iff$ 原级数收敛！",
      solution: "A、B、D 反例均为调和级数 $a_n=\\dfrac{1}{n}$；<br>对正项级数，部分和 $S_n$ 单调递增，若子列 $S_{2n}=\\sum_{k=1}^n(a_{2k-1}+a_{2k})$ 收敛（有界），则 $S_n$ 必有界，故 $\\sum a_n$ 收敛。故选 <strong>C</strong>。",
      keyPoint: "正项级数的部分和单调增加，只要有一个子列有界（如偶数项和），原级数必收敛！"
    },
    {
      id: 50, sec: 1, typeId: 9, page: 147, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "若级数 $\\sum\\limits_{n=1}^{\\infty}a_n$ 收敛，下列结论正确的是（　）。",
      options: [
        { key: "A", text: "$\\sum\\limits_{n=1}^{\\infty}|a_n|$ 收敛" },
        { key: "B", text: "$\\sum\\limits_{n=1}^{\\infty}(-1)^n a_n$ 收敛" },
        { key: "C", text: "$\\sum\\limits_{n=1}^{\\infty}a_n a_{n+1}$ 收敛" },
        { key: "D", text: "$\\sum\\limits_{n=1}^{\\infty}\\dfrac{a_n+a_{n+1}}{2}$ 收敛" }
      ],
      answer: "D",
      hint: "同第 [7] 题，利用部分和的线性组合即可。",
      solution: "A、B 反例 $a_n=\\dfrac{(-1)^n}{n}$；C 反例 $a_{2k-1}=\\dfrac{1}{\\sqrt{k}},\\,a_{2k}=-\\dfrac{1}{\\sqrt{k}}$；<br>D 的部分和为 $\\dfrac{1}{2}(S_n+S_{n+1}-a_1)\\to S-\\dfrac{a_1}{2}$，必收敛。故选 <strong>D</strong>。",
      keyPoint: "记住：本题与第 [7] 题在原书上是重复经典题，考频极高！"
    },
    {
      id: 51, sec: 1, typeId: 9, page: 147, kind: "mcq", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "下列关于级数的命题，正确的个数为（　）。<br>(1) 若 $\\lim\\limits_{n\\to\\infty}u_n\\neq 0$，则 $\\sum\\limits_{n=1}^{\\infty}u_n$ 必发散；<br>(2) 若 $u_n\\ge 0,\\,u_n\\ge u_{n+1}\\,(n=1,2,3,\\cdots)$ 且 $\\lim\\limits_{n\\to\\infty}u_n=0$，则 $\\sum\\limits_{n=1}^{\\infty}u_n$ 必收敛；<br>(3) 若 $\\sum\\limits_{n=1}^{\\infty}u_n$ 收敛，则 $\\sum\\limits_{n=1}^{\\infty}|u_n|$ 必收敛；<br>(4) 若 $\\sum\\limits_{n=1}^{\\infty}u_n$ 收敛于 $s$，则任意改变该级数项的位置所得到的新的级数仍收敛于 $s$。",
      options: [
        { key: "A", text: "0" },
        { key: "B", text: "1" },
        { key: "C", text: "2" },
        { key: "D", text: "3" }
      ],
      answer: "B",
      hint: "逐条排查反例：(2) 调和级数，(3) 交错调和级数，(4) 黎曼重排定理！",
      solution: "• (1) <strong>正确：</strong>收敛必要条件的逆否命题；<br>• (2) <strong>错误：</strong>反例调和级数 $u_n=\\dfrac{1}{n}$；<br>• (3) <strong>错误：</strong>反例交错调和级数 $u_n=\\dfrac{(-1)^n}{n}$；<br>• (4) <strong>错误：</strong>只有<strong>绝对收敛</strong>级数才可任意重排不改变和。<br>正确个数为 $1$，故选 <strong>B</strong>。",
      keyPoint: "四大经典判断题一口气复盘：必要条件、调和级数、条件收敛、重排定理！"
    },
    {
      id: 52, sec: 1, typeId: 9, page: 148, kind: "mcq", diff: 2, tags: ["高频必考"],
      prompt: "下列结论正确的是（　）。",
      options: [
        { key: "A", text: "若级数 $\\sum\\limits_{n=1}^{\\infty}a_n^2,\\,\\sum\\limits_{n=1}^{\\infty}b_n^2$ 均收敛，则级数 $\\sum\\limits_{n=1}^{\\infty}(a_n+b_n)^2$ 收敛" },
        { key: "B", text: "若级数 $\\sum\\limits_{n=1}^{\\infty}|a_n b_n|$ 收敛，则级数 $\\sum\\limits_{n=1}^{\\infty}a_n^2,\\,\\sum\\limits_{n=1}^{\\infty}b_n^2$ 均收敛" },
        { key: "C", text: "若级数 $\\sum\\limits_{n=1}^{\\infty}a_n$ 发散，则 $a_n\\ge\\dfrac{1}{n}$" },
        { key: "D", text: "若级数 $\\sum\\limits_{n=1}^{\\infty}a_n$ 收敛，$a_n\\ge b_n$，则级数 $\\sum\\limits_{n=1}^{\\infty}b_n$ 收敛" }
      ],
      answer: "A",
      hint: "基本不等式 $(a_n+b_n)^2\\le 2(a_n^2+b_n^2)$！",
      solution: "• <strong>A 对：</strong>$0\\le(a_n+b_n)^2\\le 2(a_n^2+b_n^2)$，由比较审敛法知 $\\sum(a_n+b_n)^2$ 收敛；<br>• <strong>B 错：</strong>反例 $a_n=\\dfrac{1}{n^2},\\,b_n=1$；<br>• <strong>C 错：</strong>反例 $a_n=\\dfrac{1}{n\\ln(n+1)}$；<br>• <strong>D 错：</strong>缺少 $b_n\\ge 0$（反例 $a_n=0,\\,b_n=-1$）。故选 <strong>A</strong>。",
      keyPoint: "比较审敛法不能漏掉非负前提 $0\\le b_n\\le a_n$！"
    },

    // ===== 第二节 幂级数 [53]-[94] =====
    {
      id: 53, sec: 2, typeId: 10, page: 150, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "级数 $\\sum\\limits_{n=1}^{\\infty}(\\ln x)^n$ 的收敛域是 ________。",
      answer: "$\\left(\\dfrac{1}{e},e\\right)$",
      hint: "把它看作公比 $r=\\ln x$ 的等比级数！",
      solution: "原级数是以 $\\ln x$ 为公比的等比级数（定义域需 $x\\gt 0$），它收敛当且仅当 $|\\ln x|\\lt 1$，即 $-1\\lt \\ln x\\lt 1$，解得 $\\dfrac{1}{e}\\lt x\\lt e$。故收敛域为 $\\left(\\dfrac{1}{e},e\\right)$。",
      keyPoint: "形如 $\\sum [f(x)]^n$ 的函数项级数，直接解 $|f(x)|\\lt 1$！"
    },
    {
      id: 54, sec: 2, typeId: 10, page: 150, kind: "fill", diff: 2, tags: ["高频必考", "技巧题"],
      prompt: "已知级数 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{n!}{n^n}e^{-nx}$ 的收敛域为 $(a,+\\infty)$，则 $a=$ ________。",
      answer: "$-1$",
      hint: "令 $t = e^{-x}$ 变成幂级数 $\\sum\\dfrac{n!}{n^n}t^n$，用比值法求出 $t$ 的范围再反解 $x$！",
      solution: "令 $t=e^{-x}\\gt 0$，级数化为正项级数 $\\sum\\dfrac{n!}{n^n}t^n$。由比值审敛法：<br>$$\\lim_{n\\to\\infty}\\frac{u_{n+1}}{u_n}=t\\lim_{n\\to\\infty}\\frac{1}{(1+1/n)^n}=\\frac{t}{e}$$<br>当 $\\dfrac{t}{e}\\lt 1\\iff e^{-x}\\lt e\\iff x\\gt -1$ 时收敛；当 $x\\lt -1$ 时发散；当 $x=-1$ 时 $t=e$，因 $\\dfrac{n!\\,e^n}{n^n}\\to+\\infty$（非趋于 0）故发散。所以收敛域为 $(-1,+\\infty)$，即 $a=-1$。",
      keyPoint: "换元 $t=e^{-x}$ 后解不等式别忘底数 $e\\gt 1$，$-x\\lt 1\\Rightarrow x\\gt -1$！"
    },
    {
      id: 55, sec: 2, typeId: 10, page: 150, kind: "mcq", diff: 2, tags: ["高频必考"],
      prompt: "设数列 $\\{a_n\\}$ 单调减少，$\\lim\\limits_{n\\to\\infty}a_n=0$，$S_n=\\sum\\limits_{k=1}^{n}a_k\\,(n=1,2,\\cdots)$ 无界，则幂级数 $\\sum\\limits_{n=1}^{\\infty}a_n(x-1)^n$ 的收敛域为（　）。",
      options: [
        { key: "A", text: "$(-1,1]$" },
        { key: "B", text: "$[-1,1)$" },
        { key: "C", text: "$[0,2)$" },
        { key: "D", text: "$(0,2]$" }
      ],
      answer: "C",
      hint: "分别代入中心右侧 $x=2$ 和左侧 $x=0$：一个发散、一个由莱布尼茨收敛！",
      solution: "因为 $a_n$ 单调递减趋于 $0$，所以 $a_n\\ge 0$。<br>• 当 $x=2$ 时，级数为 $\\sum a_n$，因部分和 $S_n$ 无界，故<strong>发散</strong>；<br>• 当 $x=0$ 时，级数为交错级数 $\\sum(-1)^n a_n$，由莱布尼茨判别法知<strong>收敛</strong>。<br>由阿贝尔引理，收敛中心 $x_0=1$、收敛半径 $R=1$，收敛域为 $[0,2)$。故选 <strong>C</strong>。",
      keyPoint: "只要知道一个端点收敛、一个端点发散，就可以直接锁定收敛半径和收敛域！"
    },
    {
      id: 56, sec: 2, typeId: 10, page: 151, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "若级数 $\\sum\\limits_{n=1}^{\\infty}a_n$ 条件收敛，则 $x=\\sqrt{3}$ 与 $x=3$ 依次为幂级数 $\\sum\\limits_{n=1}^{\\infty}n a_n(x-1)^n$ 的（　）。",
      options: [
        { key: "A", text: "收敛点，收敛点" },
        { key: "B", text: "收敛点，发散点" },
        { key: "C", text: "发散点，收敛点" },
        { key: "D", text: "发散点，发散点" }
      ],
      answer: "B",
      hint: "由条件收敛确定 $\\sum a_n t^n$ 的收敛半径 $R=1$，乘以 $n$ 不改变收敛半径！",
      solution: "$\\sum a_n$ 条件收敛意味着 $\\sum a_n t^n$ 在 $t=1$ 收敛且不绝对收敛，由阿贝尔引理知其收敛半径 $R=1$。<br>因逐项求导不改变收敛半径，故 $\\sum n a_n (x-1)^n$ 的收敛半径仍为 $1$，收敛区间为 $(0,2)$。<br>因 $\\sqrt{3}\\approx 1.732\\in(0,2)$，故为<strong>收敛点</strong>；因 $3\\gt 2$，故为<strong>发散点</strong>。故选 <strong>B</strong>。",
      keyPoint: "看到“条件收敛”四个字，立刻锁定收敛半径 $R=|x_{\\text{cond}}-x_0|$！"
    },
    {
      id: 57, sec: 2, typeId: 11, page: 151, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "若 $\\sum\\limits_{n=1}^{\\infty}a_n(x-1)^n$ 在 $x=-1$ 处收敛，则此级数在 $x=2$ 处（　）。",
      options: [
        { key: "A", text: "条件收敛" },
        { key: "B", text: "绝对收敛" },
        { key: "C", text: "发散" },
        { key: "D", text: "敛散性不变" }
      ],
      answer: "B",
      hint: "算到收敛中心 $x_0=1$ 的距离：$|{-1}-1|=2$，$|2-1|=1\\lt 2$！",
      solution: "收敛中心 $x_0=1$，已知 $|-1-1|=2$ 处收敛，故收敛半径 $R\\ge 2$。<br>在 $x=2$ 处，$|2-1|=1\\lt 2\\le R$，由阿贝尔引理知级数在此处必<strong>绝对收敛</strong>。故选 <strong>B</strong>。",
      keyPoint: "阿贝尔引理就是画圆：圆心 $x_0$，离圆心更近的点绝对收敛，更远的点发散！"
    },
    {
      id: 58, sec: 2, typeId: 11, page: 151, kind: "mcq", diff: 1, tags: ["高频必考"],
      prompt: "若 $\\sum\\limits_{n=1}^{\\infty}a_n x^n$ 在 $x=3$ 处发散，则级数 $\\sum\\limits_{n=1}^{\\infty}a_n\\left(x-\\dfrac{1}{2}\\right)^n$ 在 $x=-3$ 处（　）。",
      options: [
        { key: "A", text: "条件收敛" },
        { key: "B", text: "绝对收敛" },
        { key: "C", text: "发散" },
        { key: "D", text: "敛散性不变" }
      ],
      answer: "C",
      hint: "算距离：$x=3$ 距中心 $0$ 为 $3$；而 $x=-3$ 距新中心 $\\dfrac{1}{2}$ 为 $3.5\\gt 3$！",
      solution: "由 $\\sum a_n x^n$ 在 $x=3$ 发散知其收敛半径 $R\\le 3$。<br>将 $x=-3$ 代入新级数，得 $\\sum a_n\\left(-\\dfrac{7}{2}\\right)^n$，因 $\\left|-\\dfrac{7}{2}\\right|=3.5\\gt 3\\ge R$，由阿贝尔引理知必<strong>发散</strong>。故选 <strong>C</strong>。",
      keyPoint: "平移幂级数 $\\sum a_n(x-x_0)^n$ 时，比较的是 $|x-x_0|$ 与原半径 $R$ 的大小！"
    },
    {
      id: 59, sec: 2, typeId: 11, page: 151, kind: "mcq", diff: 3, tags: ["易错陷阱"],
      prompt: "设 $R$ 为幂级数 $\\sum\\limits_{n=1}^{\\infty}a_n x^n$ 的收敛半径，$r$ 是实数，则（　）。",
      options: [
        { key: "A", text: "当 $\\sum\\limits_{n=1}^{\\infty}a_{2n} r^{2n}$ 发散时，$|r|\\ge R$" },
        { key: "B", text: "当 $\\sum\\limits_{n=1}^{\\infty}a_{2n} r^{2n}$ 发散时，$|r|\\le R$" },
        { key: "C", text: "当 $|r|\\ge R$ 时，$\\sum\\limits_{n=1}^{\\infty}a_{2n} r^{2n}$ 发散" },
        { key: "D", text: "当 $|r|\\le R$ 时，$\\sum\\limits_{n=1}^{\\infty}a_{2n} r^{2n}$ 收敛" }
      ],
      answer: "A",
      hint: "当 $|r|\\lt R$ 时 $\\sum a_n r^n$ 绝对收敛，其偶数项子级数 $\\sum a_{2n} r^{2n}$ 必收敛！取逆否命题！",
      solution: "若 $|r|\\lt R$，则 $\\sum a_n r^n$ 绝对收敛，其子级数 $\\sum a_{2n} r^{2n}$ 也必绝对收敛（从而收敛）。<br>取逆否命题：当 $\\sum a_{2n} r^{2n}$ 发散时，必有 $|r|\\ge R$！<br>（反例排除 C：取 $a_{2n}=0,\\,a_{2n-1}=1$，则 $R=1$，但 $\\sum a_{2n} r^{2n}$ 对一切 $r$ 收敛；D 错在端点 $|r|=R$ 可能发散。）故选 <strong>A</strong>。",
      keyPoint: "“绝对收敛级数的任意子级数仍收敛”，逆否命题秒杀子级数半径题！"
    },
    {
      id: 60, sec: 2, typeId: 12, page: 151, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "幂级数 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{x^n}{n}$ 的收敛域为 ________。",
      answer: "$[-1,1)$",
      hint: "求出 $R=1$ 后，把 $x=-1$（交错调和）和 $x=1$（调和）代回去！",
      solution: "由比值法得 $R=\\lim\\limits_{n\\to\\infty}\\dfrac{n+1}{n}=1$，收敛区间 $(-1,1)$。<br>• $x=-1$：$\\sum\\dfrac{(-1)^n}{n}$ 条件收敛；<br>• $x=1$：$\\sum\\dfrac{1}{n}$ 发散。<br>故收敛域为 <strong>$[-1,1)$</strong>。",
      keyPoint: "最基础的半开半闭收敛域样板，务必秒出！"
    },
    {
      id: 61, sec: 2, typeId: 12, page: 151, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "已知级数 $\\sum\\limits_{n=1}^{\\infty}(-1)^{n-1}\\dfrac{x^n}{n}=x-\\dfrac{x^2}{2}+\\dfrac{x^3}{3}-\\cdots$，求收敛半径及收敛域。",
      answer: "收敛半径 $R=1$，收敛域 $(-1,1]$",
      hint: "这就是 $\\ln(1+x)$ 的麦克劳林级数！检验端点 $x=1$ 和 $x=-1$。",
      solution: "由 $\\lim\\limits_{n\\to\\infty}\\left|\\dfrac{a_{n+1}}{a_n}\\right|=\\lim\\limits_{n\\to\\infty}\\dfrac{n}{n+1}=1$ 得收敛半径 <strong>$R=1$</strong>。<br>• $x=1$：$\\sum\\dfrac{(-1)^{n-1}}{n}$ 收敛（交错调和级数）；<br>• $x=-1$：$-\\sum\\dfrac{1}{n}$ 发散。<br>故收敛域为 <strong>$(-1,1]$</strong>。",
      keyPoint: "记住 $\\ln(1+x)$ 的收敛域是 $(-1,1]$，左开右闭！"
    },
    {
      id: 62, sec: 2, typeId: 12, page: 151, kind: "fill", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "幂级数 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{n}{2^n+(-3)^n}x^{2n-1}$ 的收敛半径 $R=$ ________。",
      answer: "$\\sqrt{3}$",
      hint: "缺项幂级数（只含 $x^{2n-1}$）别直接套公式 $\\lim|a_n/a_{n+1}|$，对通项整体用比值审敛法！",
      solution: "对通项整体用比值审敛法：<br>$$\\lim_{n\\to\\infty}\\left|\\frac{u_{n+1}}{u_n}\\right|=x^2\\lim_{n\\to\\infty}\\frac{n+1}{n}\\left|\\frac{2^n+(-3)^n}{2^{n+1}+(-3)^{n+1}}\\right|=\\frac{x^2}{3}$$<br>令 $\\dfrac{x^2}{3}\\lt 1$，解得 $|x|\\lt \\sqrt{3}$，故收敛半径 $R=\\mathbf{\\sqrt{3}}$。",
      keyPoint: "缺项幂级数（如 $x^{2n},x^{2n-1},x^{3n}$）一律直接对整个通项 $|u_{n+1}/u_n|\\lt 1$ 求解，100% 不掉坑！"
    },
    {
      id: 63, sec: 2, typeId: 12, page: 151, kind: "mcq", diff: 2, tags: ["高频必考", "易错陷阱"],
      prompt: "幂级数 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{3+(-1)^n}{3^n}x^n$ 的收敛半径是（　）。",
      options: [
        { key: "A", text: "6" },
        { key: "B", text: "$\\dfrac{3}{2}$" },
        { key: "C", text: "3" },
        { key: "D", text: "$\\dfrac{1}{3}$" }
      ],
      answer: "C",
      hint: "分子 $3+(-1)^n$ 在 $2$ 和 $4$ 之间摆动（比值法极限不存在），改用根值审敛法或放缩夹逼！",
      solution: "因 $2\\le 3+(-1)^n\\le 4$，故 $\\dfrac{2^{1/n}}{3}\\le\\sqrt[n]{|a_n|}\\le\\dfrac{4^{1/n}}{3}$。<br>由夹逼准则得 $\\lim\\limits_{n\\to\\infty}\\sqrt[n]{|a_n|}=\\dfrac{1}{3}$，故收敛半径 $R=\\dfrac{1}{1/3}=3$。故选 <strong>C</strong>。",
      keyPoint: "系数含 $(-1)^n$ 摆动时比值法会失效，立刻切根值法（$\\sqrt[n]{2}\\to 1,\\,\\sqrt[n]{4}\\to 1$）！"
    },
    {
      id: 64, sec: 2, typeId: 12, page: 151, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "设幂级数 $\\sum\\limits_{n=0}^{\\infty}a_n x^n$ 的收敛半径为 $8$，则幂级数 $\\sum\\limits_{n=0}^{\\infty}\\dfrac{a_n x^n}{3^n}$ 的收敛半径为 ________。",
      answer: "$24$",
      hint: "把新级数看成 $\\sum a_n\\left(\\dfrac{x}{3}\\right)^n$，令 $\\left|\\dfrac{x}{3}\\right|\\lt 8$！",
      solution: "新级数即为 $\\sum\\limits_{n=0}^{\\infty}a_n\\left(\\dfrac{x}{3}\\right)^n$，当 $\\left|\\dfrac{x}{3}\\right|\\lt 8$ 即 $|x|\\lt 24$ 时收敛，$|x|\\gt 24$ 时发散，故收敛半径为 <strong>$24$</strong>。",
      keyPoint: "整体换元法：看见 $\\dfrac{x^n}{3^n}$ 就当成 $\\left(\\dfrac{x}{3}\\right)^n$。"
    },
    {
      id: 65, sec: 2, typeId: 12, page: 152, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "设幂级数 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{n}{a^n}x^n$ 的收敛半径为 $2$，则幂级数 $\\sum\\limits_{n=1}^{\\infty}a^n(x-1)^n$ 的收敛区间为 ________。",
      answer: "$\\left(\\dfrac{1}{2},\\dfrac{3}{2}\\right)$",
      hint: "由第一个级数算出 $|a|=2$，再代入第二个等比级数解 $|a(x-1)|\\lt 1$！",
      solution: "对 $\\sum\\dfrac{n}{a^n}x^n$，收敛半径 $R=|a|=2$。<br>对 $\\sum a^n(x-1)^n$，它是公比为 $a(x-1)$ 的等比级数，收敛当且仅当 $|a(x-1)|\\lt 1$，即 $|x-1|\\lt \\dfrac{1}{|a|}=\\dfrac{1}{2}$，解得 $\\dfrac{1}{2}\\lt x\\lt \\dfrac{3}{2}$。故收敛区间为 $\\left(\\dfrac{1}{2},\\dfrac{3}{2}\\right)$。",
      keyPoint: "只需知道 $|a|=2$，无需关心 $a$ 的正负！"
    },
    {
      id: 66, sec: 2, typeId: 12, page: 152, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "设常数 $a\\gt 0$，若幂级数 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{(x-1)^n}{a^n}$ 的收敛区间为 $(-1,3)$，则 $a=$ ________。",
      answer: "$2$",
      hint: "区间 $(-1,3)$ 的一半长度就是收敛半径 $R=\\dfrac{3-(-1)}{2}=2$！",
      solution: "该级数是公比为 $\\dfrac{x-1}{a}$ 的等比级数，收敛区间为 $|x-1|\\lt a$，即 $(1-a,1+a)$。与 $(-1,3)$ 比较得 $a=2$。",
      keyPoint: "对称区间 $(x_0-R,x_0+R)$ 的半径 $R=\\dfrac{\\text{右}-\\text{左}}{2}$。"
    },
    {
      id: 67, sec: 2, typeId: 12, page: 152, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "设幂级数 $\\sum\\limits_{n=0}^{\\infty}a_n x^n$ 的收敛半径为 $3$，则幂级数 $\\sum\\limits_{n=1}^{\\infty}n a_n(x-1)^{n+1}$ 的收敛区间为 ________。",
      answer: "$(-2,4)$",
      hint: "多乘一个 $(x-1)$ 与系数乘 $n$ 都不改变收敛半径，只需把中心移到 $x_0=1$！",
      solution: "逐项微分（乘 $n$）及整体乘 $(x-1)$ 均不改变收敛半径，故新级数以 $x_0=1$ 为中心，收敛半径仍为 $R=3$。于是收敛区间为 $(1-3,1+3)=(-2,4)$。",
      keyPoint: "记住“平移定中心，求导/积分不改半径”。"
    },
    {
      id: 68, sec: 2, typeId: 12, page: 152, kind: "fill", diff: 1, tags: ["高频必考", "易错陷阱"],
      prompt: "设有级数 $\\sum\\limits_{n=0}^{\\infty}a_n\\left(\\dfrac{x+1}{2}\\right)^n$，若 $\\lim\\limits_{n\\to\\infty}\\left|\\dfrac{a_n}{a_{n+1}}\\right|=\\dfrac{1}{3}$，则该幂级数的收敛半径为 ________。",
      answer: "$\\dfrac{2}{3}$",
      hint: "注意题目问的是关于 $x$ 的收敛半径！令 $\\left|\\dfrac{x+1}{2}\\right|\\lt \\dfrac{1}{3}$。",
      solution: "令 $t=\\dfrac{x+1}{2}$，则 $\\sum a_n t^n$ 的收敛半径为 $\\lim\\left|\\dfrac{a_n}{a_{n+1}}\\right|=\\dfrac{1}{3}$，即 $|t|\\lt \\dfrac{1}{3}$。<br>代回得 $\\left|\\dfrac{x+1}{2}\\right|\\lt \\dfrac{1}{3}\\iff |x+1|\\lt \\dfrac{2}{3}$，故收敛半径为 <strong>$\\dfrac{2}{3}$</strong>。",
      keyPoint: "别忘了把分母上的 $2$ 乘到右边去！"
    },
    {
      id: 69, sec: 2, typeId: 12, page: 152, kind: "mcq", diff: 2, tags: ["技巧题"],
      prompt: "设幂级数 $\\sum\\limits_{n=1}^{\\infty}a_n x^n$ 与 $\\sum\\limits_{n=1}^{\\infty}b_n x^n$ 的收敛半径分别为 $\\dfrac{\\sqrt{5}}{3}$ 与 $\\dfrac{1}{3}$，则幂级数 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{a_n^2}{b_n^2}x^n$ 的收敛半径为（　）。",
      options: [
        { key: "A", text: "5" },
        { key: "B", text: "$\\dfrac{\\sqrt{5}}{3}$" },
        { key: "C", text: "$\\dfrac{1}{3}$" },
        { key: "D", text: "$\\dfrac{1}{5}$" }
      ],
      answer: "A",
      hint: "利用公式 $\\lim\\left|\\dfrac{a_{n+1}}{a_n}\\right|=\\dfrac{1}{R_a}$ 与 $\\lim\\left|\\dfrac{b_{n+1}}{b_n}\\right|=\\dfrac{1}{R_b}$ 直接算比值！",
      solution: "（假定比值极限存在）由题意 $\\lim\\left|\\dfrac{a_{n+1}}{a_n}\\right|=\\dfrac{3}{\\sqrt{5}},\\;\\lim\\left|\\dfrac{b_{n+1}}{b_n}\\right|=3$。<br>新级数系数 $c_n=\\dfrac{a_n^2}{b_n^2}$，则：<br>$$\\lim_{n\\to\\infty}\\left|\\frac{c_{n+1}}{c_n}\\right|=\\frac{(3/\\sqrt{5})^2}{3^2}=\\frac{1}{5}$$<br>故收敛半径 $R=\\dfrac{1}{1/5}=5$。故选 <strong>A</strong>。",
      keyPoint: "这类抽象半径选择题可取特殊值验证：$a_n=(3/\\sqrt{5})^n,\\,b_n=3^n$，10 秒出答案！"
    },
    {
      id: 70, sec: 2, typeId: 12, page: 152, kind: "solve", diff: 3, tags: ["高频必考", "易错陷阱", "经典母题"],
      prompt: "求幂级数 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{1}{3^n+(-2)^n}\\dfrac{x^n}{n}$ 的收敛区间，并讨论该区间端点处的敛散性。",
      answer: "收敛区间 $(-3,3)$；$x=3$ 发散，$x=-3$ 条件收敛（收敛域 $[-3,3)$）",
      hint: "在 $x=-3$ 处分母含 $(-2/3)^n$ 摆动，不能盲目套莱布尼茨！要把通项拆成 $\\dfrac{(-1)^n}{n}-\\dfrac{(2/3)^n}{n[1+(-2/3)^n]}$！",
      solution: "① <strong>收敛区间：</strong>比值极限 $\\lim\\limits_{n\\to\\infty}\\left|\\dfrac{a_{n+1}}{a_n}\\right|=\\lim\\limits_{n\\to\\infty}\\dfrac{n}{n+1}\\cdot\\dfrac{|3^n+(-2)^n|}{|3^{n+1}+(-2)^{n+1}|}=\\dfrac{1}{3}$，故 $R=3$，收敛区间为 <strong>$(-3,3)$</strong>。<br>② <strong>右端点 $x=3$：</strong>级数为正项级数 $\\sum\\dfrac{1}{n[1+(-2/3)^n]}$，与调和级数 $\\sum\\dfrac{1}{n}$ 的比值极限为 $1$，故<strong>发散</strong>。<br>③ <strong>左端点 $x=-3$：</strong>通项变形为：<br>$$\\frac{(-1)^n}{n[1+(-2/3)^n]}=\\frac{(-1)^n}{n}-\\frac{(2/3)^n}{n[1+(-2/3)^n]}$$<br>第一部分为交错调和级数（收敛）；第二部分因 $1+(-2/3)^n\\ge\\frac{1}{3}$，绝对值 $\\le 3(2/3)^n$（绝对收敛）。两收敛级数之差必收敛，且由绝对值发散（同 $x=3$），故 $x=-3$ 处<strong>条件收敛</strong>。",
      keyPoint: "本题左端点是考研级别经典大坑：拆项比硬证单调性优雅且严谨十倍！"
    },
    {
      id: 71, sec: 2, typeId: 12, page: 152, kind: "mcq", diff: 2, tags: ["高频必考"],
      prompt: "设幂级数 $\\sum\\limits_{n=1}^{\\infty}n a_n(x-2)^n$ 的收敛区间为 $(-2,6)$，则幂级数 $\\sum\\limits_{n=1}^{\\infty}a_n(x+1)^{2n}$ 的收敛区间为（　）。",
      options: [
        { key: "A", text: "$(-2,6)$" },
        { key: "B", text: "$(-3,1)$" },
        { key: "C", text: "$(-5,3)$" },
        { key: "D", text: "$(-17,15)$" }
      ],
      answer: "B",
      hint: "从 $(-2,6)$ 读出半径 $R=4$，再解 $|(x+1)^2|\\lt 4$！",
      solution: "由 $(-2,6)$ 知 $\\sum n a_n t^n$ 的收敛半径 $R=\\dfrac{6-(-2)}{2}=4$，从而 $\\sum a_n t^n$ 的收敛半径也为 $4$。<br>令 $t=(x+1)^2$，收敛区间满足 $|(x+1)^2|\\lt 4\\iff |x+1|\\lt 2\\iff -3\\lt x\\lt 1$，即 $(-3,1)$。故选 <strong>B</strong>。",
      keyPoint: "缺项变换只需把新幂底数整体塞进 $|\\cdot|\\lt R$！"
    },
    {
      id: 72, sec: 2, typeId: 13, page: 152, kind: "solve", diff: 1, tags: ["高频必考", "经典母题"],
      prompt: "求 $\\sum\\limits_{n=1}^{\\infty}nx^{n-1}$ 的收敛域及和函数，并求级数 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{n}{2^n}$ 的和 $S$。",
      answer: "收敛域 $(-1,1)$，$S(x)=\\dfrac{1}{(1-x)^2}$；$S=2$",
      hint: "逐项积分得 $\\sum x^n=\\dfrac{x}{1-x}$ 再求导；最后算 $\\dfrac{1}{2}S\\!\\left(\\dfrac{1}{2}\\right)$！",
      solution: "① <strong>收敛域：</strong>$R=1$，$x=\\pm 1$ 时通项不趋于 $0$ 均发散，故收敛域为 <strong>$(-1,1)$</strong>。<br>② <strong>和函数：</strong>在 $(-1,1)$ 内逐项积分：<br>$$\\int_0^x S(t)\\,dt=\\sum_{n=1}^{\\infty}x^n=\\frac{x}{1-x}$$<br>两边求导得 $S(x)=\\dfrac{1}{(1-x)^2}\\quad(x\\in(-1,1))$。<br>③ <strong>求和：</strong>$\\sum\\limits_{n=1}^{\\infty}\\dfrac{n}{2^n}=\\dfrac{1}{2}\\sum\\limits_{n=1}^{\\infty}n\\left(\\dfrac{1}{2}\\right)^{n-1}=\\dfrac{1}{2}\\cdot\\dfrac{1}{(1-1/2)^2}=\\mathbf{2}$。",
      keyPoint: "背死两大黄金和函数：$\\sum n x^{n-1}=\\dfrac{1}{(1-x)^2}$ 与 $\\sum n x^n=\\dfrac{x}{(1-x)^2}$！"
    },
    {
      id: 73, sec: 2, typeId: 13, page: 152, kind: "solve", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "求幂级数 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{1}{n(n+1)}x^n$ 的收敛域及和函数。",
      answer: "收敛域 $[-1,1]$；$S(x)=\\begin{cases}1+\\dfrac{1-x}{x}\\ln(1-x), & x\\in[-1,1),\\,x\\neq 0,\\\\ 0, & x=0,\\\\ 1, & x=1.\\end{cases}$",
      hint: "把系数裂项成 $\\dfrac{1}{n}-\\dfrac{1}{n+1}$，利用 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{x^n}{n}=-\\ln(1-x)$！",
      solution: "① <strong>收敛域：</strong>$R=1$，$x=\\pm 1$ 时 $|u_n|=\\dfrac{1}{n(n+1)}\\lt \\dfrac{1}{n^2}$ 均绝对收敛，故收敛域为 <strong>$[-1,1]$</strong>。<br>② <strong>和函数：</strong>当 $x=0$ 时，$S(0)=0$；当 $x\\in[-1,1)$ 且 $x\\neq 0$ 时：<br>$$S(x)=\\sum_{n=1}^{\\infty}\\frac{x^n}{n}-\\frac{1}{x}\\sum_{n=1}^{\\infty}\\frac{x^{n+1}}{n+1}=-\\ln(1-x)-\\frac{1}{x}[-\\ln(1-x)-x]=1+\\frac{1-x}{x}\\ln(1-x)$$<br>当 $x=1$ 时，由裂项求和（或单侧连续性）得 $S(1)=\\sum\\dfrac{1}{n(n+1)}=1$。",
      keyPoint: "分母有 $x$ 的和函数必须单独写出 $x=0$ 的函数值，否则要扣分！"
    },
    {
      id: 74, sec: 2, typeId: 13, page: 153, kind: "solve", diff: 3, tags: ["技巧题"],
      prompt: "求幂级数 $\\sum\\limits_{n=0}^{\\infty}\\dfrac{4n^2+4n+3}{2n+1}x^{2n}$ 的收敛域及和函数。",
      answer: "收敛域 $(-1,1)$；$S(x)=\\begin{cases}\\dfrac{1+x^2}{(1-x^2)^2}+\\dfrac{1}{x}\\ln\\dfrac{1+x}{1-x}, & 0\\lt |x|\\lt 1,\\\\ 3, & x=0.\\end{cases}$",
      hint: "先做多项式除法：$\\dfrac{4n^2+4n+3}{2n+1}=2n+1+\\dfrac{2}{2n+1}$，立刻拆成两半秒杀！",
      solution: "① <strong>收敛域：</strong>通项比值极限为 $x^2$，故 $R=1$；$x=\\pm 1$ 时通项趋于 $+\\infty$ 发散，收敛域为 <strong>$(-1,1)$</strong>。<br>② <strong>拆项求和：</strong>因为 $\\dfrac{4n^2+4n+3}{2n+1}=2n+1+\\dfrac{2}{2n+1}$，故：<br>• $\\sum\\limits_{n=0}^{\\infty}(2n+1)x^{2n}=\\dfrac{d}{dx}\\left(\\sum\\limits_{n=0}^{\\infty}x^{2n+1}\\right)=\\dfrac{d}{dx}\\left(\\dfrac{x}{1-x^2}\\right)=\\dfrac{1+x^2}{(1-x^2)^2}$；<br>• 当 $x\\neq 0$ 时，$\\sum\\limits_{n=0}^{\\infty}\\dfrac{2}{2n+1}x^{2n}=\\dfrac{2}{x}\\sum\\limits_{n=0}^{\\infty}\\dfrac{x^{2n+1}}{2n+1}=\\dfrac{1}{x}\\ln\\dfrac{1+x}{1-x}$。<br>• 当 $x=0$ 时，首项 $n=0$ 得 $S(0)=3$。<br>合并即得所求和函数。",
      keyPoint: "有理分式系数分子次数 ≥ 分母次数时，第一步永远先<strong>带余除法</strong>拆成多项式 + 真分式！"
    },
    {
      id: 75, sec: 2, typeId: 13, page: 153, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "求幂级数 $\\sum\\limits_{n=0}^{\\infty}(n+1)(n+3)x^n$ 的收敛域及和函数。",
      answer: "收敛域 $(-1,1)$；$S(x)=\\dfrac{3-x}{(1-x)^3}$",
      hint: "把 $(n+1)(n+3)$ 改写为 $(n+1)(n+2)+(n+1)$，直接套 $\\sum (n+1)(n+2)x^n=\\dfrac{2}{(1-x)^3}$！",
      solution: "① <strong>收敛域：</strong>$R=1$，$x=\\pm 1$ 时通项趋于 $+\\infty$ 发散，故收敛域为 <strong>$(-1,1)$</strong>。<br>② <strong>和函数：</strong>将 $(n+1)(n+3)=(n+1)(n+2)+(n+1)$：<br>因为 $\\sum\\limits_{n=0}^{\\infty}(n+1)x^n=\\left(\\dfrac{1}{1-x}\\right)'=\\dfrac{1}{(1-x)^2}$，再求导得 $\\sum\\limits_{n=0}^{\\infty}(n+1)(n+2)x^n=\\dfrac{2}{(1-x)^3}$。<br>相加得：<br>$$S(x)=\\frac{2}{(1-x)^3}+\\frac{1}{(1-x)^2}=\\frac{2+(1-x)}{(1-x)^3}=\\frac{3-x}{(1-x)^3}\\quad(|x|\\lt 1)$$",
      keyPoint: "把 $(n+1)(n+3)$ 写成 $(n+1)(n+2)+(n+1)$，比直接两次逐项积分快 3 倍！"
    },
    {
      id: 76, sec: 2, typeId: 13, page: 153, kind: "solve", diff: 2, tags: ["技巧题"],
      prompt: "已知年复利为 $0.05$，现存 $a$ 万元，第一年取出 $19$ 万元，第二年取出 $28$ 万元，$\\cdots$，第 $n$ 年取出 $10+9n$ 万元，问 $a$ 至少为多少时，可以一直取下去？",
      answer: "$3980$ 万元（按每年末取款计）",
      hint: "把第 $n$ 年取的 $10+9n$ 万元折现到现在：$\\dfrac{10+9n}{1.05^n}$，然后套等比级数与 $\\sum nx^n$ 求和！",
      solution: "按每年末取款折现，现值总和为：<br>$$S=\\sum_{n=1}^{\\infty}\\frac{10+9n}{(1.05)^n}$$<br>令 $x=\\dfrac{1}{1.05}=\\dfrac{20}{21}\\in(0,1)$，利用 $\\sum\\limits_{n=1}^{\\infty}x^n=\\dfrac{x}{1-x}$ 与 $\\sum\\limits_{n=1}^{\\infty}nx^n=\\dfrac{x}{(1-x)^2}$：<br>$$S=10\\cdot\\frac{x}{1-x}+9\\cdot\\frac{x}{(1-x)^2}=10\\times 20+9\\times 20\\times 21=200+3780=3980\\text{（万元）}$$<br>故 $a$ 至少为 <strong>$3980$ 万元</strong>（若按每年初取款，则乘 $1.05$ 得 $4179$ 万元）。",
      keyPoint: "复利折现技巧：记住 $x=\\dfrac{20}{21}$ 时 $\\dfrac{x}{1-x}=20,\\;\\dfrac{1}{1-x}=21$，心算秒出！"
    },
    {
      id: 77, sec: 2, typeId: 13, page: 153, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "求幂级数 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{(-1)^{n-1}}{2n-1}x^{2n}$ 的收敛域及和函数。",
      answer: "收敛域 $[-1,1]$；$S(x)=x\\arctan x$",
      hint: "先提出一个 $x$，剩下的正是 $\\arctan x$ 的展开式！",
      solution: "① <strong>收敛域：</strong>通项比值极限为 $x^2$，故 $R=1$；$x=\\pm 1$ 时级数为 $\\sum\\dfrac{(-1)^{n-1}}{2n-1}$（莱布尼茨收敛），故收敛域为 <strong>$[-1,1]$</strong>。<br>② <strong>和函数：</strong>提出一个 $x$：<br>$$S(x)=x\\sum_{n=1}^{\\infty}\\frac{(-1)^{n-1}}{2n-1}x^{2n-1}$$<br>记 $g(x)=\\sum\\limits_{n=1}^{\\infty}\\dfrac{(-1)^{n-1}}{2n-1}x^{2n-1}$，则 $g'(x)=\\sum\\limits_{n=1}^{\\infty}(-1)^{n-1}x^{2n-2}=\\dfrac{1}{1+x^2}$，$g(0)=0$，故 $g(x)=\\arctan x$（$|x|\\lt 1$）。<br>由端点单侧连续性知在 $[-1,1]$ 上仍有 <strong>$S(x)=x\\arctan x$</strong>。",
      keyPoint: "必备展开：$\\arctan x = \\sum\\limits_{n=1}^{\\infty}\\dfrac{(-1)^{n-1}}{2n-1}x^{2n-1}\\;([-1,1])$。"
    },
    {
      id: 78, sec: 2, typeId: 13, page: 153, kind: "solve", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "利用逐项求导，逐项微分求下面级数在其收敛区间上的和：$\\sum\\limits_{n=1}^{\\infty}\\dfrac{2n-1}{2^n}x^{2n-2},\\;|x|\\lt \\sqrt{2}$，并求 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{2n-1}{2^n}$。",
      answer: "$S(x)=\\dfrac{2+x^2}{(2-x^2)^2}\\,(|x|\\lt \\sqrt{2})$；$\\sum\\limits_{n=1}^{\\infty}\\dfrac{2n-1}{2^n}=3$",
      hint: "把 $2^n$ 改写为 $2\\cdot(\\sqrt{2})^{2n-2}$，令 $t=\\dfrac{x}{\\sqrt{2}}$ 先积后导！",
      solution: "令 $t=\\dfrac{x}{\\sqrt{2}}\\,(|t|\\lt 1)$，则：<br>$$S(x)=\\frac{1}{2}\\sum_{n=1}^{\\infty}(2n-1)t^{2n-2}=\\frac{1}{2}\\frac{d}{dt}\\left(\\sum_{n=1}^{\\infty}t^{2n-1}\\right)=\\frac{1}{2}\\frac{d}{dt}\\left(\\frac{t}{1-t^2}\\right)=\\frac{1}{2}\\cdot\\frac{1+t^2}{(1-t^2)^2}$$<br>代回 $t^2=\\dfrac{x^2}{2}$，得：<br>$$S(x)=\\frac{2+x^2}{(2-x^2)^2}\\quad(|x|\\lt \\sqrt{2})$$<br>令 $x=1$，即得 $\\sum\\limits_{n=1}^{\\infty}\\dfrac{2n-1}{2^n}=S(1)=\\dfrac{2+1}{(2-1)^2}=\\mathbf{3}$。",
      keyPoint: "用 $x=1$ 代入和函数求数项级数时，一定先确认 $x=1$ 落在收敛区间 $(-\\sqrt{2},\\sqrt{2})$ 内！"
    },
    {
      id: 79, sec: 2, typeId: 13, page: 153, kind: "solve", diff: 3, tags: ["技巧题"],
      prompt: "求幂级数 $\\sum\\limits_{n=0}^{\\infty}\\dfrac{x^{2n+2}}{(n+1)(2n+1)}$ 的收敛域及和函数。",
      answer: "收敛域 $[-1,1]$；$S(x)=\\begin{cases}x\\ln\\dfrac{1+x}{1-x}+\\ln(1-x^2), & |x|\\lt 1,\\\\ 2\\ln 2, & x=\\pm 1.\\end{cases}$",
      hint: "把 $\\dfrac{1}{(n+1)(2n+1)}$ 裂项成 $\\dfrac{2}{2n+1}-\\dfrac{1}{n+1}$，分别套 $\\ln\\dfrac{1+x}{1-x}$ 和 $\\ln(1-x^2)$！",
      solution: "① <strong>收敛域：</strong>$R=1$；$x=\\pm 1$ 时 $|u_n|=\\dfrac{1}{(n+1)(2n+1)}\\lt \\dfrac{1}{2n^2}$，均绝对收敛，故收敛域为 <strong>$[-1,1]$</strong>。<br>② <strong>裂项求和（$|x|\\lt 1$）：</strong>利用 $\\dfrac{1}{(n+1)(2n+1)}=\\dfrac{2}{2n+1}-\\dfrac{1}{n+1}$：<br>$$S(x)=2x\\sum_{n=0}^{\\infty}\\frac{x^{2n+1}}{2n+1}-\\sum_{n=0}^{\\infty}\\frac{(x^2)^{n+1}}{n+1}=x\\ln\\frac{1+x}{1-x}+\\ln(1-x^2)$$<br>（验算 $x=0$ 时 $S(0)=0$，吻合！）<br>③ <strong>端点值：</strong>化简 $S(x)=(1+x)\\ln(1+x)+(1-x)\\ln(1-x)$，令 $x\\to\\pm 1$，因 $\\lim_{u\\to 0^+}u\\ln u=0$，得 $S(\\pm 1)=2\\ln 2$。",
      keyPoint: "化成 $(1+x)\\ln(1+x)+(1-x)\\ln(1-x)$ 后，奇偶性、端点极限一眼看穿！"
    },
    {
      id: 80, sec: 2, typeId: 13, page: 154, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "幂级数 $\\sum\\limits_{n=1}^{\\infty}(-1)^{n-1}nx^{n-1}$ 在区间 $(-1,1)$ 内的和函数 $S(x)=$ ________。",
      answer: "$\\dfrac{1}{(1+x)^2}$",
      hint: "把第 [72] 题 $\\sum nx^{n-1}=\\dfrac{1}{(1-x)^2}$ 中的 $x$ 换成 $-x$！",
      solution: "令 $t=-x$，则 $\\sum\\limits_{n=1}^{\\infty}(-1)^{n-1}nx^{n-1}=\\sum\\limits_{n=1}^{\\infty}nt^{n-1}=\\dfrac{1}{(1-t)^2}=\\dfrac{1}{(1+x)^2}$。",
      keyPoint: "也可逐项积分得 $\\sum(-1)^{n-1}x^n=\\dfrac{x}{1+x}$，再求导得 $\\dfrac{1}{(1+x)^2}$。"
    },
    {
      id: 81, sec: 2, typeId: 13, page: 154, kind: "solve", diff: 3, tags: ["经典母题", "技巧题"],
      prompt: "设数列 $\\{a_n\\}$ 满足 $a_1=1,\\;(n+1)a_{n+1}=\\left(n+\\dfrac{1}{2}\\right)a_n$。证明：当 $|x|\\lt 1$ 时，幂级数 $\\sum\\limits_{n=1}^{\\infty}a_n x^n$ 收敛，并求其和函数。",
      answer: "收敛证明见解析；$S(x)=\\dfrac{2}{\\sqrt{1-x}}-2$",
      hint: "把递推式两边乘 $x^n$ 并从 $n=1$ 求和，凑出 $S(x)$ 的一阶线性微分方程！",
      solution: "① <strong>证明收敛：</strong>由递推式知 $a_n\\gt 0$，且 $\\lim\\limits_{n\\to\\infty}\\dfrac{a_{n+1}}{a_n}=\\lim\\limits_{n\\to\\infty}\\dfrac{n+1/2}{n+1}=1$，故收敛半径 $R=1$。因此当 $|x|\\lt 1$ 时幂级数收敛。<br>② <strong>求和函数：</strong>设 $S(x)=\\sum\\limits_{n=1}^{\\infty}a_n x^n$，则 $S(0)=0$，$S'(x)=\\sum\\limits_{n=1}^{\\infty}n a_n x^{n-1}$。<br>将 $(n+1)a_{n+1}=(n+\\frac{1}{2})a_n$ 两边乘 $x^n$ 并对 $n=1,2,\\cdots$ 求和：<br>$$S'(x)-a_1 = xS'(x)+\\frac{1}{2}S(x)$$<br>因 $a_1=1$，整理得微分方程 $(1-x)S'(x)-\\dfrac{1}{2}S(x)=1$。<br>即 $\\left[\\sqrt{1-x}\\,(S(x)+2)\\right]'=0$，代入 $S(0)=0$ 得 $\\sqrt{1-x}(S(x)+2)=2$，故：<br>$$S(x)=\\frac{2}{\\sqrt{1-x}}-2\\quad(|x|\\lt 1)$$",
      keyPoint: "给出系数递推关系求和函数，标准通法就是“两边乘 $x^n$ 求和 → 建微分方程 → 代 $S(0)$ 定常数”！"
    },
    {
      id: 82, sec: 2, typeId: 13, page: 154, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "设 $u_n(x)=e^{-nx}+\\dfrac{x^{n+1}}{n(n+1)}\\,(n=1,2,\\cdots)$，求级数 $\\sum\\limits_{n=1}^{\\infty}u_n(x)$ 的收敛域及和函数。",
      answer: "收敛域 $(0,1]$；$S(x)=\\dfrac{1}{e^x-1}+x+(1-x)\\ln(1-x)$（$x=1$ 时 $S(1)=\\dfrac{1}{e-1}+1$）",
      hint: "拆成两个级数：第一个是公比 $e^{-x}$ 的等比级数，第二个是第 [73] 题乘以 $x$！",
      solution: "将原级数拆为两部分：<br>• $\\sum\\limits_{n=1}^{\\infty}e^{-nx}$：等比级数，收敛域为 $e^{-x}\\lt 1\\iff x\\gt 0$，和函数为 $S_1(x)=\\dfrac{e^{-x}}{1-e^{-x}}=\\dfrac{1}{e^x-1}$；<br>• $\\sum\\limits_{n=1}^{\\infty}\\dfrac{x^{n+1}}{n(n+1)}$：收敛域为 $[-1,1]$，由第 [73] 题乘以 $x$ 得 $S_2(x)=x+(1-x)\\ln(1-x)$（$x=1$ 时为 $1$）。<br>因 $S_1$ 收敛域为 $(0,+\\infty)$，$S_2$ 收敛域为 $[-1,1]$，取交集得总收敛域为 <strong>$(0,1]$</strong>（当 $x\\le 0$ 时 $e^{-nx}\\ge 1$ 而第二项收敛，故发散！）。<br>和函数为 $S(x)=\\begin{cases}\\dfrac{1}{e^x-1}+x+(1-x)\\ln(1-x), & 0\\lt x\\lt 1,\\\\ \\dfrac{e}{e-1}, & x=1.\\end{cases}$",
      keyPoint: "一收一发相加必发散，所以“收敛域 ∩ 收敛域”直接等于总收敛域！"
    },
    {
      id: 83, sec: 2, typeId: 13, page: 154, kind: "solve", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "设 $n$ 为正整数，$y=y_n(x)$ 是微分方程 $xy'-(n+1)y=0$ 满足条件 $y_n(1)=\\dfrac{1}{n(n+1)}$ 的解。求：<br>(1) $y_n(x)$；<br>(2) 级数 $\\sum\\limits_{n=1}^{\\infty}y_n(x)$ 的收敛域及和函数。",
      answer: "(1) $y_n(x)=\\dfrac{x^{n+1}}{n(n+1)}$；(2) 收敛域 $[-1,1]$，$S(x)=\\begin{cases}x+(1-x)\\ln(1-x), & -1\\le x\\lt 1,\\\\ 1, & x=1.\\end{cases}$",
      hint: "分离变量解出通解 $y=Cx^{n+1}$，代入初值定 $C$，再借用第 [73] 题求和！",
      solution: "(1) 分离变量 $\\dfrac{dy}{y}=(n+1)\\dfrac{dx}{x}$，积分得 $y=Cx^{n+1}$。由 $y_n(1)=\\dfrac{1}{n(n+1)}$ 得 $C=\\dfrac{1}{n(n+1)}$，故 $y_n(x)=\\dfrac{x^{n+1}}{n(n+1)}$。<br>(2) 收敛半径 $R=1$，$x=\\pm 1$ 时 $|y_n|\\le\\dfrac{1}{n(n+1)}$ 均绝对收敛，故收敛域为 <strong>$[-1,1]$</strong>。<br>和函数为：<br>$$S(x)=x\\sum_{n=1}^{\\infty}\\frac{x^n}{n(n+1)}=\\begin{cases}x+(1-x)\\ln(1-x), & -1\\le x\\lt 1,\\\\ 1, & x=1.\\end{cases}$$（注：$x=0$ 代入式子本身也得 $0$，与级数吻合！）",
      keyPoint: "微分方程 + 幂级数求和是综合大题常客，其实每一小问都很基础。"
    },
    {
      id: 84, sec: 2, typeId: 13, page: 154, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "$\\sum\\limits_{n=0}^{\\infty}\\dfrac{x^{2n}}{(2n)!}=$ ________。",
      answer: "$\\dfrac{e^x+e^{-x}}{2}$（即 $\\cosh x$）",
      hint: "把 $e^x$ 与 $e^{-x}$ 的展开式相加再除以 $2$！",
      solution: "因为 $e^x=1+x+\\dfrac{x^2}{2!}+\\dfrac{x^3}{3!}+\\cdots$，$e^{-x}=1-x+\\dfrac{x^2}{2!}-\\dfrac{x^3}{3!}+\\cdots$，相加除以 $2$ 消去全部奇次项，得：<br>$$\\sum_{n=0}^{\\infty}\\frac{x^{2n}}{(2n)!}=\\frac{e^x+e^{-x}}{2}=\\cosh x\\quad(x\\in\\mathbf{R})$$",
      keyPoint: "双曲余弦 $\\cosh x$ 是 $e^x$ 的偶次项之和，双曲正弦 $\\sinh x$ 是奇次项之和！"
    },
    {
      id: 85, sec: 2, typeId: 14, page: 156, kind: "solve", diff: 1, tags: ["高频必考", "经典母题"],
      prompt: "把 $y=\\dfrac{1}{2-x}$ 展开成 $x$ 的幂级数。",
      answer: "$\\sum\\limits_{n=0}^{\\infty}\\dfrac{x^n}{2^{n+1}}\\quad(-2\\lt x\\lt 2)$",
      hint: "分母先提出 $2$ 凑成 $\\dfrac{1}{2}\\cdot\\dfrac{1}{1-x/2}$！",
      solution: "$$y=\\frac{1}{2}\\cdot\\frac{1}{1-\\frac{x}{2}}=\\frac{1}{2}\\sum_{n=0}^{\\infty}\\left(\\frac{x}{2}\\right)^n=\\sum_{n=0}^{\\infty}\\frac{x^n}{2^{n+1}}$$收敛条件为 $\\left|\\dfrac{x}{2}\\right|\\lt 1$，即 <strong>$-2\\lt x\\lt 2$</strong>。",
      keyPoint: "展开式后面<strong>必须写出收敛域</strong>，不写收敛域必扣步骤分！"
    },
    {
      id: 86, sec: 2, typeId: 14, page: 156, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "$\\dfrac{1}{x^2-6x+5}$ 展开成 $x$ 的幂级数为 ________。",
      answer: "$\\sum\\limits_{n=0}^{\\infty}\\dfrac{1}{4}\\left(1-\\dfrac{1}{5^{n+1}}\\right)x^n\\;(-1\\lt x\\lt 1)$",
      hint: "因式分解 $(x-1)(x-5)$ 后裂项，各自套 $\\dfrac{1}{1-u}$ 再取收敛域交集！",
      solution: "裂项得：<br>$$\\frac{1}{x^2-6x+5}=\\frac{1}{4}\\left(\\frac{1}{1-x}-\\frac{1}{5-x}\\right)=\\frac{1}{4}\\left(\\frac{1}{1-x}-\\frac{1}{5}\\cdot\\frac{1}{1-x/5}\\right)$$<br>在 $|x|\\lt 1$ 与 $|x|\\lt 5$ 的交集 $(-1,1)$ 内展开：<br>$$=\\frac{1}{4}\\sum_{n=0}^{\\infty}\\left(1-\\frac{1}{5^{n+1}}\\right)x^n\\quad(-1\\lt x\\lt 1)$$",
      keyPoint: "两个级数收敛域取<strong>交集</strong>（选更小的区间）！"
    },
    {
      id: 87, sec: 2, typeId: 14, page: 156, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "将函数 $f(x)=\\dfrac{1}{x^2+24x-25}$ 展开成 $x$ 的幂级数。",
      answer: "$\\sum\\limits_{n=0}^{\\infty}\\dfrac{1}{26}\\left[\\dfrac{(-1)^{n+1}}{25^{n+1}}-1\\right]x^n\\;(-1\\lt x\\lt 1)$",
      hint: "因式分解 $x^2+24x-25=(x-1)(x+25)$，裂项后套等比级数！",
      solution: "裂项得：<br>$$f(x)=\\frac{1}{26}\\left(\\frac{1}{x-1}-\\frac{1}{x+25}\\right)=\\frac{1}{26}\\left(-\\frac{1}{1-x}-\\frac{1}{25}\\cdot\\frac{1}{1+x/25}\\right)$$<br>在 $|x|\\lt 1$ 与 $|x|\\lt 25$ 的交集 $(-1,1)$ 内：<br>$$f(x)=\\frac{1}{26}\\sum_{n=0}^{\\infty}\\left[-1-\\frac{(-1)^n}{25^{n+1}}\\right]x^n=\\frac{1}{26}\\sum_{n=0}^{\\infty}\\left[\\frac{(-1)^{n+1}}{25^{n+1}}-1\\right]x^n\\quad(-1\\lt x\\lt 1)$$",
      keyPoint: "展开完代 $x=0$ 验算：$\\dfrac{1}{26}\\left(-\\dfrac{1}{25}-1\\right)=-\\dfrac{1}{25}=f(0)$，瞬间确认无误！"
    },
    {
      id: 88, sec: 2, typeId: 15, page: 156, kind: "solve", diff: 1, tags: ["高频必考"],
      prompt: "将 $f(x)=e^{-x^2}$ 展开成 $x$ 的幂级数。",
      answer: "$\\sum\\limits_{n=0}^{\\infty}\\dfrac{(-1)^n}{n!}x^{2n}\\quad(-\\infty\\lt x\\lt +\\infty)$",
      hint: "直接把 $e^u=\\sum\\limits_{n=0}^{\\infty}\\dfrac{u^n}{n!}$ 中的 $u$ 换成 $-x^2$！",
      solution: "利用 $e^u=\\sum\\limits_{n=0}^{\\infty}\\dfrac{u^n}{n!}\\,(u\\in\\mathbf{R})$，令 $u=-x^2$ 即得：<br>$$e^{-x^2}=\\sum_{n=0}^{\\infty}\\frac{(-x^2)^n}{n!}=\\sum_{n=0}^{\\infty}\\frac{(-1)^n}{n!}x^{2n}\\quad(-\\infty\\lt x\\lt +\\infty)$$",
      keyPoint: "送分题！但一定别把 $(-1)^n$ 漏掉，也别忘写 $(-\\infty,+\\infty)$。"
    },
    {
      id: 89, sec: 2, typeId: 15, page: 156, kind: "solve", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "将函数 $f(x)=\\dfrac{x}{x^2-5x+6}$ 展开成 $x-5$ 的幂级数。",
      answer: "$\\sum\\limits_{n=0}^{\\infty}(-1)^n\\left(\\dfrac{3}{2^{n+1}}-\\dfrac{2}{3^{n+1}}\\right)(x-5)^n\\quad(3\\lt x\\lt 7)$",
      hint: "令 $t = x-5$，把 $x$ 全换成 $t+5$ 后裂项并套等比级数！",
      solution: "令 $t=x-5$，则 $x=t+5$，分母为 $(x-2)(x-3)=(t+3)(t+2)$。<br>裂项得：<br>$$f(x)=\\frac{t+5}{(t+2)(t+3)}=\\frac{3}{t+2}-\\frac{2}{t+3}=\\frac{3}{2}\\cdot\\frac{1}{1+t/2}-\\frac{2}{3}\\cdot\\frac{1}{1+t/3}$$<br>在 $|t|\\lt 2$ 与 $|t|\\lt 3$ 的交集 $|t|\\lt 2$（即 <strong>$3\\lt x\\lt 7$</strong>）内展开：<br>$$f(x)=\\sum_{n=0}^{\\infty}(-1)^n\\left(\\frac{3}{2^{n+1}}-\\frac{2}{3^{n+1}}\\right)(x-5)^n\\quad(3\\lt x\\lt 7)$$",
      keyPoint: "求谁的幂级数就设 $t$ 等于谁，最后再把 $|t|\\lt R$ 翻译回 $x$ 的范围！"
    },
    {
      id: 90, sec: 2, typeId: 16, page: 157, kind: "fill", diff: 1, tags: ["高频必考"],
      prompt: "幂级数 $\\sum\\limits_{n=0}^{\\infty}\\dfrac{(-1)^n}{(2n)!}x^n$ 在 $(0,+\\infty)$ 内的和函数 $S(x)=$ ________。",
      answer: "$\\cos\\sqrt{x}$",
      hint: "在 $(0,+\\infty)$ 内把 $x^n$ 写成 $(\\sqrt{x})^{2n}$！",
      solution: "因为 $x\\gt 0$，所以 $x^n=(\\sqrt{x})^{2n}$，代入 $\\cos u=\\sum\\limits_{n=0}^{\\infty}\\dfrac{(-1)^n}{(2n)!}u^{2n}$ 即得：<br>$$S(x)=\\sum_{n=0}^{\\infty}\\frac{(-1)^n}{(2n)!}(\\sqrt{x})^{2n}=\\cos\\sqrt{x}$$",
      keyPoint: "题目专门给 $(0,+\\infty)$ 就是提醒你直接写 $\\cos\\sqrt{x}$（$x\\lt 0$ 时则为 $\\cosh\\sqrt{-x}$）。"
    },
    {
      id: 91, sec: 2, typeId: 16, page: 157, kind: "mcq", diff: 2, tags: ["高频必考", "技巧题"],
      prompt: "$\\sum\\limits_{n=0}^{\\infty}(-1)^n\\dfrac{2n+3}{(2n+1)!}=$（　）。",
      options: [
        { key: "A", text: "$\\sin 1+\\cos 1$" },
        { key: "B", text: "$2\\sin 1+\\cos 1$" },
        { key: "C", text: "$2\\sin 1+2\\cos 1$" },
        { key: "D", text: "$2\\sin 1+3\\cos 1$" }
      ],
      answer: "B",
      hint: "把分子 $2n+3$ 拆成 $(2n+1)+2$，约掉一个阶乘因子直接变成 $\\cos 1$ 和 $2\\sin 1$！",
      solution: "将通项裂项：<br>$$(-1)^n\\frac{(2n+1)+2}{(2n+1)!}=\\frac{(-1)^n}{(2n)!}+2\\cdot\\frac{(-1)^n}{(2n+1)!}$$<br>从 $n=0$ 到 $\\infty$ 求和，第一项为 $\\cos 1$，第二项为 $2\\sin 1$，故总和为 $2\\sin 1+\\cos 1$。故选 <strong>B</strong>。",
      keyPoint: "分子线性、分母阶乘 $(2n+1)!$ 时，拆出 $(2n+1)$ 约分是满分秒杀技！"
    },
    {
      id: 92, sec: 2, typeId: 16, page: 157, kind: "mcq", diff: 2, tags: ["高频必考", "技巧题"],
      prompt: "已知幂级数 $\\sum\\limits_{n=0}^{\\infty}a_n x^n$ 的和函数为 $\\ln(2+x)$，则 $\\sum\\limits_{n=0}^{\\infty}n a_{2n}=$（　）。",
      options: [
        { key: "A", text: "$-\\dfrac{1}{6}$" },
        { key: "B", text: "$-\\dfrac{1}{3}$" },
        { key: "C", text: "$\\dfrac{1}{6}$" },
        { key: "D", text: "$\\dfrac{1}{3}$" }
      ],
      answer: "A",
      hint: "先展开 $\\ln(2+x)=\\ln 2+\\ln\\left(1+\\frac{x}{2}\\right)$ 读出 $a_{2n}$，再直接用等比级数求和！",
      solution: "将 $\\ln(2+x)$ 在 $x=0$ 展开：<br>$$\\ln(2+x)=\\ln 2+\\ln\\!\\left(1+\\frac{x}{2}\\right)=\\ln 2+\\sum_{n=1}^{\\infty}\\frac{(-1)^{n-1}}{n\\cdot 2^n}x^n\\quad(-2\\lt x\\le 2)$$<br>故对 $n\\ge 1$，$a_{2n}=\\dfrac{(-1)^{2n-1}}{2n\\cdot 2^{2n}}=-\\dfrac{1}{2n\\cdot 4^n}$。于是：<br>$$\\sum_{n=0}^{\\infty}n a_{2n}=\\sum_{n=1}^{\\infty}\\left(-\\frac{1}{2\\cdot 4^n}\\right)=-\\frac{1}{2}\\cdot\\frac{1/4}{1-1/4}=-\\frac{1}{6}$$故选 <strong>A</strong>。",
      keyPoint: "也可以用奇偶项函数 $f(x)+f(-x)$ 对求导后再代 $x=1$ 检验，同样秒得 $-\\dfrac{1}{6}$！"
    },
    {
      id: 93, sec: 2, typeId: 17, page: 157, kind: "solve", diff: 2, tags: ["高频必考"],
      prompt: "将 $f(x)=e^x$ 在 $x=0$ 处展开，并求出 $\\sum\\limits_{n=0}^{\\infty}\\dfrac{an^2+b}{n!}x^n$ 的收敛半径及和函数（$a,b$ 为非零常数）。",
      answer: "$e^x=\\sum\\limits_{n=0}^{\\infty}\\dfrac{x^n}{n!}\\,(-\\infty,+\\infty)$；$R=+\\infty$，$S(x)=(ax^2+ax+b)e^x$",
      hint: "把 $n^2$ 拆成 $n(n-1)+n$！这样就能直接约掉阶乘 $n!$！",
      solution: "① $e^x=\\sum\\limits_{n=0}^{\\infty}\\dfrac{x^n}{n!}\\quad(x\\in(-\\infty,+\\infty))$。<br>② 由比值法知 $\\lim\\limits_{n\\to\\infty}\\left|\\dfrac{a(n+1)^2+b}{(n+1)(an^2+b)}\\right|=0$，故收敛半径 <strong>$R=+\\infty$</strong>。<br>③ 将分子变形：$an^2+b=a[n(n-1)+n]+b$，于是：<br>$$S(x)=a\\sum_{n=2}^{\\infty}\\frac{x^n}{(n-2)!}+a\\sum_{n=1}^{\\infty}\\frac{x^n}{(n-1)!}+b\\sum_{n=0}^{\\infty}\\frac{x^n}{n!}=ax^2 e^x+ax e^x+b e^x=(ax^2+ax+b)e^x$$",
      keyPoint: "处理 $n^2/n!$ 永动机公式：<strong>$n^2 = n(n-1) + n$</strong>，千万别死算两次导数！"
    },
    {
      id: 94, sec: 2, typeId: 17, page: 157, kind: "solve", diff: 2, tags: ["高频必考", "经典母题"],
      prompt: "已知 $\\cos 2x - \\dfrac{1}{(1+x)^2} = \\sum\\limits_{n=0}^{\\infty}a_n x^n\\;(-1\\lt x\\lt 1)$，求 $a_n$。",
      answer: "$a_n=\\begin{cases}\\dfrac{(-1)^k\\,2^{2k}}{(2k)!}-(2k+1), & n=2k,\\;k=0,1,2,\\cdots,\\\\ n+1, & n=2k-1,\\;k=1,2,\\cdots.\\end{cases}$",
      hint: "把两项分别展开成 $x$ 的幂级数，然后按 $n$ 为偶数 / 奇数分别合并同类项系数！",
      solution: "在 $(-1,1)$ 内分别展开：<br>• $\\cos 2x=\\sum\\limits_{k=0}^{\\infty}\\dfrac{(-1)^k(2x)^{2k}}{(2k)!}=\\sum\\limits_{k=0}^{\\infty}\\dfrac{(-1)^k 2^{2k}}{(2k)!}x^{2k}$（只有偶次项）；<br>• $\\dfrac{1}{(1+x)^2}=\\sum\\limits_{n=0}^{\\infty}(-1)^n(n+1)x^n$（由 $\\left(-\\dfrac{1}{1+x}\\right)'$ 得到）。<br>相减并比较 $x^n$ 的系数：<br>• 当 $n=2k$（偶数，$k\\ge 0$）时：$a_{2k}=\\dfrac{(-1)^k 2^{2k}}{(2k)!}-(2k+1)$；<br>• 当 $n=2k-1$（奇数，$k\\ge 1$）时：$a_n=-(-1)^n(n+1)=n+1$。<br>（代入前几项核验：$a_0=0,\\,a_1=2,\\,a_2=-5,\\,a_3=4,\\,a_4=-\\frac{13}{3}$，完全吻合！）",
      keyPoint: "合并两个幂级数时，一奇一偶必分类讨论 $n=2k$ 与 $n=2k-1$，并验算 $n=0,1,2$！"
    }
  ]
};
