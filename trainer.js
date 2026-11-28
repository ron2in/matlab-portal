/* ==========================================================================
   РАЗДЕЛ: ГЕНЕРАТОР ТРЕНИРОВОЧНЫХ ЗАДАЧ ПО ВСЕМ ТЕМАМ (27+ ТЕМ)
   ========================================================================== */
window.MATLAB_SECTIONS = window.MATLAB_SECTIONS || {};

window.MATLAB_SECTIONS.trainer = String.raw`
  <div class="section-hero" style="--sec-accent: #f472b6;">
    <div class="section-badge" style="color: #f472b6;">Практика • Полный тренажёр</div>
    <h2>Генератор тренировочных задач</h2>
    <p>Интерактивный тренажёр по всем 27 темам портала: от матриц и УМФ до графов, $M(X)$ и критерия $\chi^2$. Проверка ответа с точностью до $0.01$ и пошаговым решением.</p>
  </div>

  <article class="card widget-card">
    <div class="widget-header">
      <div class="widget-title"><i data-lucide="brain"></i><span>Задача для самопроверки</span></div>
      <div class="btn-group">
        <span id="trScorePill" class="status-pill status-ok">Счёт: 0 / 0</span>
        <button class="btn sm active-tab" id="trNextBtn">↻ Новая задача</button>
      </div>
    </div>

    <div style="display:flex; flex-wrap:wrap; align-items:center; gap:10px; margin-bottom:14px;">
      <label class="field-label" for="trTopicSel" style="margin:0;">Тема:</label>
      <select id="trTopicSel" class="input-field" style="width:auto; min-width:260px; max-width:100%;">
        <option value="random">🎲 Случайная тема (все 4 дисциплины)</option>
        <optgroup label="1. Высшая математика">
          <option value="det3">1.1 Линал: Определитель матрицы 3×3</option>
          <option value="dot">1.1 АнГем: Скалярное произведение векторов</option>
          <option value="limit">1.2 Матан: Предел (Лопиталь / замечательный)</option>
          <option value="deriv">1.2 Матан: Производная в точке f'(x₀)</option>
          <option value="integral">1.2 Матан: Определённый интеграл</option>
          <option value="grad">1.3 ФНП: Модуль градиента |∇f| в точке</option>
          <option value="doubleInt">1.3 ФНП: Двойной интеграл по прямоугольнику</option>
          <option value="series">1.4 Ряды: Сумма бесконечной геом. прогрессии</option>
          <option value="ode">1.5 ОДУ: Задача Коши y' = ky</option>
          <option value="complex">1.6 ТФКП: Модуль комплексного числа</option>
          <option value="div">1.7 Векторный анализ: Дивергенция div F</option>
          <option value="tensor">1.8 Дифгем/Тензоры: След матрицы / метрика</option>
          <option value="pdeType">1.9 УМФ: Дискриминант УРЧП B² - AC</option>
          <option value="normL2">1.10 Функан: Норма вектора в l₂</option>
          <option value="gradStep">1.11 Оптимизация: Шаг градиентного спуска</option>
          <option value="newtonStep">1.12 Чисмет: Итерация метода Ньютона</option>
        </optgroup>
        <optgroup label="2. Дискретная математика">
          <option value="sets">2.1 Множества: Формула включений-исключений</option>
          <option value="logic">2.2 Булева алгебра: Значение формулы</option>
          <option value="comb">2.3 Комбинаторика: C_n^k и A_n^k</option>
          <option value="catalan">2.3 Комбинаторика: Числа Каталана</option>
          <option value="graph">2.4 Графы: Эйлерова формула / остовы Кэли</option>
          <option value="coding">2.5 Кодирование: Сумма Крафта — Макмиллана</option>
        </optgroup>
        <optgroup label="3. Теория вероятностей">
          <option value="bayes">3.1 Формула Байеса P(H₁ | A)</option>
          <option value="bernoulli">3.1 Схема Бернулли P_n(k)</option>
          <option value="uniform">3.2 Равномерное распределение R(a, b)</option>
          <option value="mx">3.3 Математическое ожидание M(X)</option>
          <option value="dx">3.3 Дисперсия D(X) дискретной СВ</option>
          <option value="cov">3.4 Многомерные СВ: M(aX + bY)</option>
          <option value="chebyshev">3.5 Неравенство Чебышёва (верхняя оценка)</option>
        </optgroup>
        <optgroup label="4. Математическая статистика">
          <option value="stats">4.1 Выборочное среднее x̄ и дисперсия s²</option>
          <option value="mle">4.2 ММП (оценка параметра λ / p)</option>
          <option value="ci">4.3 Полуширина доверительного интервала</option>
          <option value="chi2">4.4 Критерий согласия χ² Пирсона</option>
          <option value="reg">4.5 Линейная регрессия: прогноз ŷ(x₀)</option>
        </optgroup>
      </select>
    </div>

    <div id="trProblemBox" class="step-output" style="font-size:0.95rem;"></div>

    <div style="display:flex; flex-wrap:wrap; align-items:center; gap:10px; margin-top:14px;">
      <input type="number" step="any" id="trAnswerInp" class="input-field mono" placeholder="Ваш ответ (напр. 12.5)" style="max-width:220px;" />
      <button class="btn active-tab" id="trCheckBtn">✓ Проверить ответ</button>
      <span id="trFeedback"></span>
    </div>

    <details class="accordion" id="trSolutionAcc" style="margin-top:14px;">
      <summary>Показать пошаговое решение</summary>
      <div class="accordion-body" id="trSolutionBody"></div>
    </details>
  </article>
`;

window.initTrainerWidgets = function() {
  let currentAnswer = 0;
  let solvedCount = 0;
  let totalCount = 0;
  let currentChecked = false;

  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const fact = x => { let r = 1; for (let i = 2; i <= x; i++) r *= i; return r; };

  const generators = {
    // 1. ВЫСШАЯ МАТЕМАТИКА
    det3() {
      const m = Array.from({ length: 3 }, () => Array.from({ length: 3 }, () => randInt(-4, 5)));
      const [a, b, c] = m[0], [d, e, f] = m[1], [g, h, i] = m[2];
      const m1 = e * i - f * h, m2 = d * i - f * g, m3 = d * h - e * g;
      const det = a * m1 - b * m2 + c * m3;
      return {
        prompt: `Вычислите определитель матрицы $A$: $$A = \\begin{pmatrix} ${a} & ${b} & ${c} \\\\ ${d} & ${e} & ${f} \\\\ ${g} & ${h} & ${i} \\end{pmatrix}$$`,
        answer: det,
        solution: `Разложение по 1-й строке: $$\\det A = ${a}\\cdot(${m1}) - (${b})\\cdot(${m2}) + (${c})\\cdot(${m3}) = \\mathbf{${det}}$$`
      };
    },
    dot() {
      const a = [randInt(-5, 5), randInt(-5, 5), randInt(-5, 5)];
      const b = [randInt(-5, 5), randInt(-5, 5), randInt(-5, 5)];
      const ans = a[0]*b[0] + a[1]*b[1] + a[2]*b[2];
      return {
        prompt: `Найдите скалярное произведение $\\vec{a} \\cdot \\vec{b}$ для векторов $\\vec{a} = (${a.join(', ')})$ и $\\vec{b} = (${b.join(', ')})$.`,
        answer: ans,
        solution: `$$\\vec{a}\\cdot\\vec{b} = (${a[0]})(${b[0]}) + (${a[1]})(${b[1]}) + (${a[2]})(${b[2]}) = \\mathbf{${ans}}$$`
      };
    },
    limit() {
      const k = randInt(2, 9), m = randInt(1, 5);
      const ans = k / m;
      return {
        prompt: `Вычислите предел: $$\\lim_{x \\to 0} \\frac{\\sin(${k}x)}{${m}x}$$`,
        answer: ans,
        solution: `Используя 1-й замечательный предел $\\frac{\\sin(kx)}{kx} \\to 1$: $$\\lim_{x\\to 0}\\frac{\\sin(${k}x)}{${m}x} = \\frac{${k}}{${m}} = \\mathbf{${ans.toFixed(4)}}$$`
      };
    },
    deriv() {
      const a = randInt(1, 4), b = randInt(-5, 5), c = randInt(1, 5), x0 = randInt(-2, 3);
      const ans = 3 * a * x0 * x0 + 2 * b * x0 + c;
      return {
        prompt: `Найдите значение производной $f'(${x0})$ для функции: $$f(x) = ${a}x^3 ${b >= 0 ? '+' : ''}${b}x^2 + ${c}x - 7$$`,
        answer: ans,
        solution: `$f'(x) = ${3*a}x^2 ${2*b >= 0 ? '+' : ''}${2*b}x + ${c}$. Подставляем $x_0 = ${x0}$: $$f'(${x0}) = \\mathbf{${ans}}$$`
      };
    },
    integral() {
      const a = randInt(1, 3), b = randInt(1, 4), hi = randInt(1, 3);
      const ans = a * hi * hi * hi + b * hi;
      return {
        prompt: `Вычислите определённый интеграл: $$\\int_0^{${hi}} (${3*a}x^2 + ${b})\\,dx$$`,
        answer: ans,
        solution: `Первообразная $F(x) = ${a}x^3 + ${b}x$. По формуле Ньютона — Лейбница: $$F(${hi}) - F(0) = ${a}\\cdot${hi}^3 + ${b}\\cdot${hi} = \\mathbf{${ans}}$$`
      };
    },
    grad() {
      const a = randInt(1, 4), b = randInt(1, 4), x0 = randInt(1, 3), y0 = randInt(1, 3);
      const gx = 2 * a * x0, gy = 2 * b * y0;
      const ans = Math.sqrt(gx * gx + gy * gy);
      return {
        prompt: `Найдите модуль градиента $|\\nabla f|$ функции $f(x,y) = ${a}x^2 + ${b}y^2$ в точке $M(${x0}, ${y0})$.`,
        answer: ans,
        solution: `$\\nabla f = (${2*a}x,\\; ${2*b}y)$. В точке $M$: $\\nabla f(M) = (${gx},\\; ${gy})$. $$|\\nabla f| = \\sqrt{${gx}^2 + ${gy}^2} = \\mathbf{${ans.toFixed(4)}}$$`
      };
    },
    doubleInt() {
      const c = randInt(1, 5), xMax = randInt(1, 3), yMax = randInt(1, 3);
      const ans = c * (xMax * xMax / 2) * yMax;
      return {
        prompt: `Вычислите двойной интеграл по прямоугольнику $D = [0, ${xMax}] \\times [0, ${yMax}]$: $$\\iint_D ${c}x\\,dx\\,dy$$`,
        answer: ans,
        solution: `$$\\int_0^{${yMax}} dy \\int_0^{${xMax}} ${c}x\\,dx = ${yMax} \\cdot \\left.\\frac{${c}x^2}{2}\\right|_0^{${xMax}} = \\mathbf{${ans.toFixed(2)}}$$`
      };
    },
    series() {
      const a1 = randInt(2, 8), q = [0.2, 0.25, 0.4, 0.5, 0.6][randInt(0, 4)];
      const ans = a1 / (1 - q);
      return {
        prompt: `Найдите сумму бесконечного ряда: $$\\sum_{n=0}^{\\infty} ${a1} \\cdot (${q})^n$$`,
        answer: ans,
        solution: `Геометрическая прогрессия со знаменателем $|q| = ${q} < 1$: $$S = \\frac{a_1}{1 - q} = \\frac{${a1}}{1 - ${q}} = \\mathbf{${ans.toFixed(4)}}$$`
      };
    },
    ode() {
      const k = randInt(1, 3), y0 = randInt(1, 5), x = randInt(1, 2);
      const ans = y0 * Math.exp(k * x);
      return {
        prompt: `Решите задачу Коши $y' = ${k}y$, $y(0) = ${y0}$. Найдите значение $y(${x})$.`,
        answer: ans,
        solution: `Общее решение: $y(x) = C e^{${k}x}$. Из $y(0)=${y0}$ имеем $C=${y0}$. $$y(${x}) = ${y0}e^{${k*x}} \\approx \\mathbf{${ans.toFixed(4)}}$$`
      };
    },
    complex() {
      const re = randInt(-6, 6), im = randInt(-6, 6);
      const ans = Math.hypot(re, im);
      return {
        prompt: `Найдите модуль комплексного числа $z = ${re} ${im >= 0 ? '+' : ''}${im}i$.`,
        answer: ans,
        solution: `$$|z| = \\sqrt{(${re})^2 + (${im})^2} = \\sqrt{${re*re + im*im}} \\approx \\mathbf{${ans.toFixed(4)}}$$`
      };
    },
    div() {
      const a = randInt(1, 4), b = randInt(1, 4), c = randInt(1, 4), x = randInt(1, 3), y = randInt(1, 3);
      const ans = 2 * a * x + b + c;
      return {
        prompt: `Найдите дивергенцию $\\operatorname{div}\\mathbf{F}$ векторного поля $\\mathbf{F} = (${a}x^2,\\; ${b}y,\\; ${c}z)$ в точке $M(${x}, ${y}, 1)$.`,
        answer: ans,
        solution: `$$\\operatorname{div}\\mathbf{F} = \\frac{\\partial F_x}{\\partial x} + \\frac{\\partial F_y}{\\partial y} + \\frac{\\partial F_z}{\\partial z} = ${2*a}x + ${b} + ${c} = \\mathbf{${ans}}$$`
      };
    },
    tensor() {
      const g11 = randInt(1, 5), g22 = randInt(1, 5), g12 = randInt(0, 2);
      const vx = randInt(1, 3), vy = randInt(1, 3);
      const ans = g11 * vx * vx + 2 * g12 * vx * vy + g22 * vy * vy;
      return {
        prompt: `Метрический тензор задан матрицей $g = \\begin{pmatrix} ${g11} & ${g12} \\\\ ${g12} & ${g22} \\end{pmatrix}$. Найдите квадрат длины вектора $ds^2 = g_{ij}v^i v^j$ для $v = (${vx}, ${vy})^T$.`,
        answer: ans,
        solution: `$$ds^2 = ${g11}\\cdot${vx}^2 + 2\\cdot${g12}\\cdot${vx}\\cdot${vy} + ${g22}\\cdot${vy}^2 = \\mathbf{${ans}}$$`
      };
    },
    pdeType() {
      const A = randInt(1, 5), B = randInt(-4, 4), C = randInt(1, 5);
      const ans = B * B - A * C;
      const tp = ans > 0 ? 'гиперболическое' : (ans === 0 ? 'параболическое' : 'эллиптическое');
      return {
        prompt: `Вычислите характеристический дискриминант $\\Delta = B^2 - AC$ для УРЧП: $$${A}u_{xx} + ${2*B}u_{xy} + ${C}u_{yy} = 0$$`,
        answer: ans,
        solution: `Здесь $A=${A},\\; B=${B},\\; C=${C}$. $$\\Delta = (${B})^2 - ${A}\\cdot${C} = \\mathbf{${ans}} \\quad (\\text{уравнение ${tp}})$$`
      };
    },
    normL2() {
      const v = [randInt(-3, 4), randInt(-3, 4), randInt(-3, 4), randInt(-3, 4)];
      const sq = v.reduce((s, x) => s + x * x, 0);
      const ans = Math.sqrt(sq);
      return {
        prompt: `Найдите норму вектора $x = (${v.join(', ')})$ в гильбертовом пространстве $l_2$.`,
        answer: ans,
        solution: `$$\\|x\\|_2 = \\sqrt{${v.map(z=>`(${z})^2`).join('+')}} = \\sqrt{${sq}} \\approx \\mathbf{${ans.toFixed(4)}}$$`
      };
    },
    gradStep() {
      const x0 = randInt(2, 6), eta = [0.1, 0.2, 0.25, 0.5][randInt(0, 3)], a = randInt(1, 3);
      const x1 = x0 - eta * (2 * a * x0);
      return {
        prompt: `Выполните один шаг градиентного спуска $x_1 = x_0 - \\eta f'(x_0)$ для $f(x) = ${a}x^2$ из точки $x_0 = ${x0}$ с шагом $\\eta = ${eta}$.`,
        answer: x1,
        solution: `$f'(x) = ${2*a}x$, $f'(${x0}) = ${2*a*x0}$. $$x_1 = ${x0} - ${eta}\\cdot${2*a*x0} = \\mathbf{${x1.toFixed(4)}}$$`
      };
    },
    newtonStep() {
      const x0 = randInt(2, 4), c = randInt(2, 5);
      const x1 = x0 - (x0 * x0 - c) / (2 * x0);
      return {
        prompt: `Найдите следующее приближение $x_1$ по методу Ньютона для уравнения $x^2 - ${c} = 0$, начиная с $x_0 = ${x0}$.`,
        answer: x1,
        solution: `$x_1 = x_0 - \\frac{f(x_0)}{f'(x_0)} = ${x0} - \\frac{${x0}^2 - ${c}}{2\\cdot${x0}} = \\mathbf{${x1.toFixed(4)}}$$`
      };
    },

    // 2. ДИСКРЕТНАЯ МАТЕМАТИКА
    sets() {
      const a = randInt(10, 25), b = randInt(10, 25), inter = randInt(2, Math.min(a, b) - 1);
      const ans = a + b - inter;
      return {
        prompt: `В группе $|A| = ${a}$ человек учат Python, $|B| = ${b}$ — C++, а оба языка знают $|A\\cap B| = ${inter}$ человек. Сколько человек знают хотя бы один язык ($|A\\cup B|$)?`,
        answer: ans,
        solution: `По формуле включений-исключений: $$|A\\cup B| = |A| + |B| - |A\\cap B| = ${a} + ${b} - ${inter} = \\mathbf{${ans}}$$`
      };
    },
    logic() {
      const a = randInt(0, 1), b = randInt(0, 1), c = randInt(0, 1);
      const res = (!(a && b) || c) ? 1 : 0;
      return {
        prompt: `Вычислите логическое значение формулы $(A \\land B) \\to C$ при $A=${a},\\; B=${b},\\; C=${c}$ (введите 1 или 0).`,
        answer: res,
        solution: `$A\\land B = ${a && b ? 1 : 0}$. Импликация $(${a && b ? 1 : 0}) \\to ${c}$ равна $\\mathbf{${res}}$.`
      };
    },
    comb() {
      const isC = Math.random() < 0.5;
      const n = randInt(5, 9), k = randInt(2, 4);
      const ans = isC ? fact(n) / (fact(k) * fact(n - k)) : fact(n) / fact(n - k);
      return {
        prompt: isC
          ? `Сколькими способами можно выбрать $k=${k}$ элементов из $n=${n}$ (порядок не важен, $C_${n}^${k}$)?`
          : `Сколькими способами можно выбрать и упорядочить $k=${k}$ элементов из $n=${n}$ ($A_${n}^${k}$)?`,
        answer: ans,
        solution: isC
          ? `$$C_${n}^${k} = \\frac{${n}!}{${k}!\\cdot(${n}-${k})!} = \\mathbf{${ans}}$$`
          : `$$A_${n}^${k} = \\frac{${n}!}{(${n}-${k})!} = \\mathbf{${ans}}$$`
      };
    },
    catalan() {
      const n = randInt(3, 6);
      const ans = fact(2 * n) / (fact(n + 1) * fact(n));
      return {
        prompt: `Вычислите $n$-е число Каталана $Cat_${n}$ (число правильных скобочных последовательностей из ${n} пар скобок).`,
        answer: ans,
        solution: `$$Cat_${n} = \\frac{1}{${n}+1}\\binom{${2*n}}{${n}} = \\mathbf{${ans}}$$`
      };
    },
    graph() {
      const v = randInt(5, 10), e = randInt(v, v + 5);
      const f = 2 - v + e;
      return {
        prompt: `В связном планарном графе $V = ${v}$ вершин и $E = ${e}$ рёбер. Сколько граней $F$ имеет этот граф по формуле Эйлера?`,
        answer: f,
        solution: `Из $V - E + F = 2$ получаем: $$F = 2 - V + E = 2 - ${v} + ${e} = \\mathbf{${f}}$$`
      };
    },
    coding() {
      const l1 = 1, l2 = 2, l3 = randInt(2, 4);
      const ans = Math.pow(2, -l1) + Math.pow(2, -l2) + Math.pow(2, -l3);
      return {
        prompt: `Вычислите сумму Крафта $\\sum_{i=1}^3 2^{-l_i}$ для двоичного кода с длинами кодовых слов $l_1=${l1},\\; l_2=${l2},\\; l_3=${l3}$.`,
        answer: ans,
        solution: `$$2^{-${l1}} + 2^{-${l2}} + 2^{-${l3}} = ${Math.pow(2,-l1)} + ${Math.pow(2,-l2)} + ${Math.pow(2,-l3)} = \\mathbf{${ans.toFixed(4)}}$$`
      };
    },

    // 3. ТЕОРИЯ ВЕРОЯТНОСТЕЙ
    bayes() {
      const ph1 = randInt(1, 4) * 0.1, pah1 = randInt(6, 9) * 0.1, pah2 = randInt(1, 3) * 0.1;
      const pa = ph1 * pah1 + (1 - ph1) * pah2;
      const ans = (ph1 * pah1) / pa;
      return {
        prompt: `Дано: $P(H_1)=${ph1.toFixed(1)}$, $P(H_2)=${(1-ph1).toFixed(1)}$, $P(A\\mid H_1)=${pah1.toFixed(1)}$, $P(A\\mid H_2)=${pah2.toFixed(1)}$. Найдите $P(H_1 \\mid A)$.`,
        answer: ans,
        solution: `$P(A) = ${pa.toFixed(4)}$. $$P(H_1\\mid A) = \\frac{${(ph1*pah1).toFixed(4)}}{${pa.toFixed(4)}} \\approx \\mathbf{${ans.toFixed(4)}}$$`
      };
    },
    bernoulli() {
      const n = randInt(4, 6), k = randInt(1, 3), p = [0.2, 0.3, 0.5][randInt(0, 2)];
      const cnk = fact(n) / (fact(k) * fact(n - k));
      const ans = cnk * Math.pow(p, k) * Math.pow(1 - p, n - k);
      return {
        prompt: `По схеме Бернулли при $n=${n}$ испытаниях и $p=${p}$ найдите вероятность ровно $k=${k}$ успехов.`,
        answer: ans,
        solution: `$$P_${n}(${k}) = C_${n}^${k}\\cdot ${p}^${k}\\cdot ${(1-p).toFixed(1)}^{${n-k}} = ${cnk}\\cdot${(Math.pow(p,k)*Math.pow(1-p,n-k)).toFixed(5)} \\approx \\mathbf{${ans.toFixed(4)}}$$`
      };
    },
    uniform() {
      const a = randInt(0, 4), b = a + randInt(4, 10), x = a + randInt(1, b - a - 1);
      const ans = (x - a) / (b - a);
      return {
        prompt: `Случайная величина $X \\sim R(${a}, ${b})$ распределена равномерно. Найдите $P(X < ${x})$.`,
        answer: ans,
        solution: `$$P(X < ${x}) = \\frac{${x} - ${a}}{${b} - ${a}} = \\frac{${x-a}}{${b-a}} \\approx \\mathbf{${ans.toFixed(4)}}$$`
      };
    },
    mx() {
      const xs = [randInt(-2, 1), randInt(2, 4), randInt(5, 8)];
      const p1 = randInt(1, 3) * 0.1, p2 = randInt(2, 5) * 0.1, p3 = Number((1 - p1 - p2).toFixed(1));
      const mx = xs[0] * p1 + xs[1] * p2 + xs[2] * p3;
      return {
        prompt: `Найдите математическое ожидание $M(X)$: $$\\begin{array}{c|ccc} x_i & ${xs[0]} & ${xs[1]} & ${xs[2]} \\\\ \\hline p_i & ${p1.toFixed(1)} & ${p2.toFixed(1)} & ${p3.toFixed(1)} \\end{array}$$`,
        answer: mx,
        solution: `$$M(X) = (${xs[0]})\\cdot${p1.toFixed(1)} + ${xs[1]}\\cdot${p2.toFixed(1)} + ${xs[2]}\\cdot${p3.toFixed(1)} = \\mathbf{${mx.toFixed(2)}}$$`
      };
    },
    dx() {
      const x1 = 0, x2 = randInt(2, 5), p1 = [0.2, 0.4, 0.5][randInt(0, 2)], p2 = Number((1 - p1).toFixed(1));
      const mx = x1 * p1 + x2 * p2, mx2 = x1*x1*p1 + x2*x2*p2;
      const ans = mx2 - mx * mx;
      return {
        prompt: `Найдите дисперсию $D(X)$ случайной величины: $P(X=${x1})=${p1}$, $P(X=${x2})=${p2}$.`,
        answer: ans,
        solution: `$M(X)=${mx.toFixed(2)}$, $M(X^2)=${mx2.toFixed(2)}$. $$D(X) = M(X^2) - [M(X)]^2 = ${mx2.toFixed(2)} - (${mx.toFixed(2)})^2 = \\mathbf{${ans.toFixed(4)}}$$`
      };
    },
    cov() {
      const a = randInt(2, 4), b = randInt(-3, 3), mx = randInt(1, 5), my = randInt(1, 5);
      const ans = a * mx + b * my;
      return {
        prompt: `Известно $M(X)=${mx}$, $M(Y)=${my}$. Найдите $M(${a}X ${b>=0?'+':''}${b}Y)$.`,
        answer: ans,
        solution: `По свойству линейности математического ожидания: $$M(${a}X ${b>=0?'+':''}${b}Y) = ${a}\\cdot${mx} ${b>=0?'+':''}${b}\\cdot${my} = \\mathbf{${ans}}$$`
      };
    },
    chebyshev() {
      const dx = randInt(2, 9), eps = randInt(2, 5);
      const ans = dx / (eps * eps);
      return {
        prompt: `Дисперсия СВ равна $D(X) = ${dx}$. Оцените сверху вероятность $P(|X - M(X)| \\ge ${eps})$ по неравенству Чебышёва.`,
        answer: ans,
        solution: `$$P(|X - M(X)| \\ge ${eps}) \\le \\frac{D(X)}{\\varepsilon^2} = \\frac{${dx}}{${eps}^2} \\approx \\mathbf{${ans.toFixed(4)}}$$`
      };
    },

    // 4. МАТЕМАТИЧЕСКАЯ СТАТИСТИКА
    stats() {
      const arr = Array.from({ length: 5 }, () => randInt(2, 12));
      const mean = arr.reduce((a, b) => a + b, 0) / 5;
      const s2 = arr.reduce((s, x) => s + (x - mean) ** 2, 0) / 4;
      const askVar = Math.random() < 0.5;
      return {
        prompt: askVar
          ? `Дана выборка: $\\{${arr.join(', ')}\\}$. Найдите исправленную выборочную дисперсию $s^2$.`
          : `Дана выборка: $\\{${arr.join(', ')}\\}$. Найдите выборочное среднее $\\bar{x}$.`,
        answer: askVar ? s2 : mean,
        solution: askVar
          ? `$\\bar{x} = ${mean.toFixed(2)}$. $$s^2 = \\frac{1}{4}\\sum_{i=1}^5 (x_i - ${mean.toFixed(2)})^2 = \\mathbf{${s2.toFixed(3)}}$$`
          : `$$\\bar{x} = \\frac{${arr.join('+')}}{5} = \\mathbf{${mean.toFixed(2)}}$$`
      };
    },
    mle() {
      const arr = Array.from({ length: 4 }, () => randInt(2, 10));
      const mean = arr.reduce((a, b) => a + b, 0) / 4;
      const ans = 1 / mean;
      return {
        prompt: `По выборке $\\{${arr.join(', ')}\\}$ из показательного распределения $f(x)=\\lambda e^{-\\lambda x}$ найдите оценку ММП $\\hat{\\lambda} = 1 / \\bar{x}$.`,
        answer: ans,
        solution: `$\\bar{x} = ${mean.toFixed(2)}$. $$\\hat{\\lambda}_{\\text{ММП}} = \\frac{1}{\\bar{x}} = \\frac{1}{${mean.toFixed(2)}} \\approx \\mathbf{${ans.toFixed(4)}}$$`
      };
    },
    ci() {
      const sig = randInt(4, 12), n = [16, 25, 36, 64, 100][randInt(0, 4)], z = 1.96;
      const ans = z * (sig / Math.sqrt(n));
      return {
        prompt: `Найдите полуширину (погрешность) 95% доверительного интервала $z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}$ при известной $\\sigma = ${sig}$, объёме выборки $n = ${n}$ и $z_{0.025} = 1.96$.`,
        answer: ans,
        solution: `$$\\Delta = 1.96 \\cdot \\frac{${sig}}{\\sqrt{${n}}} = 1.96 \\cdot \\frac{${sig}}{${Math.sqrt(n)}} = \\mathbf{${ans.toFixed(4)}}$$`
      };
    },
    chi2() {
      const o = [randInt(15, 25), randInt(15, 25), randInt(15, 25)];
      const e = 20;
      const ans = o.reduce((s, v) => s + ((v - e) ** 2) / e, 0);
      return {
        prompt: `Наблюдаемые частоты $O = (${o.join(', ')})$, ожидаемые $E = (20, 20, 20)$. Вычислите статистику Пирсона $\\chi^2$.`,
        answer: ans,
        solution: `$$\\chi^2 = \\sum_{i=1}^3 \\frac{(O_i - 20)^2}{20} = \\mathbf{${ans.toFixed(3)}}$$`
      };
    },
    reg() {
      const b0 = randInt(1, 5), b1 = randInt(2, 4), x0 = randInt(2, 6);
      const ans = b0 + b1 * x0;
      return {
        prompt: `Построена парная линейная регрессия $\\hat{y} = ${b0} + ${b1}x$. Найдите прогнозное значение $\\hat{y}$ при $x = ${x0}$.`,
        answer: ans,
        solution: `$$\\hat{y}(${x0}) = ${b0} + ${b1}\\cdot${x0} = \\mathbf{${ans}}$$`
      };
    }
  };

  const generateTask = () => {
    let topic = document.getElementById('trTopicSel').value;
    const keys = Object.keys(generators);
    if (topic === 'random') topic = keys[randInt(0, keys.length - 1)];
    const task = generators[topic]();
    currentAnswer = task.answer;
    currentChecked = false;

    const pBox = document.getElementById('trProblemBox');
    const sBody = document.getElementById('trSolutionBody');
    pBox.innerHTML = task.prompt;
    sBody.innerHTML = task.solution;
    document.getElementById('trSolutionAcc').open = false;
    document.getElementById('trAnswerInp').value = '';
    document.getElementById('trFeedback').innerHTML = '';

    window.renderMathIn(pBox);
    window.renderMathIn(sBody);
  };

  const checkAnswer = () => {
    const val = parseFloat(document.getElementById('trAnswerInp').value);
    const fb = document.getElementById('trFeedback');
    if (Number.isNaN(val)) {
      fb.innerHTML = '<span class="status-pill status-warn">Введите число</span>';
      return;
    }
    const ok = Math.abs(val - currentAnswer) <= 0.015;
    if (!currentChecked) {
      totalCount++;
      if (ok) solvedCount++;
      currentChecked = true;
      document.getElementById('trScorePill').textContent = `Счёт: ${solvedCount} / ${totalCount}`;
    }
    fb.innerHTML = ok
      ? '<span class="status-pill status-ok">✓ Верно!</span>'
      : `<span class="status-pill status-err">✗ Неверно (верный ответ: ${(Math.round(currentAnswer * 1000) / 1000)})</span>`;
  };

  document.getElementById('trNextBtn').addEventListener('click', generateTask);
  document.getElementById('trTopicSel').addEventListener('change', generateTask);
  document.getElementById('trCheckBtn').addEventListener('click', checkAnswer);
  document.getElementById('trAnswerInp').addEventListener('keydown', (e) => { if (e.key === 'Enter') checkAnswer(); });

  generateTask();
};
