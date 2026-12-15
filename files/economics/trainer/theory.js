// Payoff matrix: rows, cols, data[r][c]="a, b", ne=["r,c"]
const mx=(rn,cn,rows,cols,data,ne=[])=>`<div class="scroll"><table class="mx"><thead><tr><th>${rn} \\ ${cn}</th>${cols.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.map((r,i)=>`<tr><th>${r}</th>${data[i].map((d,j)=>`<td class="${ne.includes(i+','+j)?'ne':''}">${d}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const tb=(head,rows)=>`<div class="scroll"><table class="tb"><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
// Tree: leaf {v}, node {k:'p'|'d'|'c', l:label, ch:[[edge,node,best]]}
function tree(root,colW=150,rowH=40){let y=0,maxD=0;const E=[],N=[];
 const walk=(n,d)=>{maxD=Math.max(maxD,d);n.x=d;if(!n.ch){n.y=y++;return}n.ch.forEach(c=>walk(c[1],d+1));n.y=(n.ch[0][1].y+n.ch[n.ch.length-1][1].y)/2};walk(root,0);
 const X=d=>26+d*colW,Y=v=>24+v*rowH;
 const draw=n=>{if(n.ch)n.ch.forEach(([e,m,b])=>{const x1=X(n.x),y1=Y(n.y),x2=X(m.x),y2=Y(m.y),xm=x1+34;E.push(`<path d="M${x1} ${y1}L${xm} ${y2}L${x2} ${y2}" class="${b?'eb':'e'}"/>`);E.push(`<text x="${xm+6}" y="${y2-6}" class="el">${e}</text>`);draw(m)});
  const x=X(n.x),yy=Y(n.y);if(!n.ch)N.push(`<text x="${x+6}" y="${yy+5}" class="lv">${n.v}</text>`);
  else{N.push(n.k==='c'?`<circle cx="${x}" cy="${yy}" r="10" class="nc"/>`:n.k==='d'?`<rect x="${x-10}" y="${yy-10}" width="20" height="20" class="nd"/>`:`<circle cx="${x}" cy="${yy}" r="12" class="np"/>`);N.push(n.k==='p'||!n.k?`<text x="${x}" y="${yy+5}" class="nt">${n.l}</text>`:`<text x="${x}" y="${yy-15}" class="nv">${n.l||''}</text>`)}};
 draw(root);const w=X(maxD)+150,h=y*rowH+12;return `<div class="scroll"><svg class="tree" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Дерево">${E.join('')}${N.join('')}</svg></div>`}

const LINES={g:{n:'Теорія ігор',c:'var(--red)'},i:{n:'Інформація',c:'var(--blue)'},m:{n:'Моделювання',c:'var(--green)'}};
const TOP=[
{id:'games',l:'g',w:'1',s:'Послідовні й одночасні ігри',t:'Послідовні та одночасні ігри, домінування',h:`
<p class="lead">Гра — це ситуація, де твій результат залежить від дій інших. Спершу визнач тип гри, бо від нього залежить метод.</p>
${tb(['Тип','Як розпізнати','Метод'],[['Sequential','Ходять по черзі, бачать попередній хід','Дерево + <b>backward induction</b>: з кінця до початку'],['Simultaneous','Обирають незалежно, не знаючи ходу іншого','Матриця: домінування, best response, Nash']])}
<h3>Backward induction: «look forward, reason back»</h3>
<p>Приклад із семінару: заходити на ринок монополіста чи ні? Якщо зайшов, суперник обирає між поділом (100) і ціновою війною (−100). Йому вигідніше поділити, тому ти заходиш.</p>
${tree({l:'Я',ch:[['enter',{l:'Р',ch:[['split',{v:'100, 100'},1],['price war',{v:'−200, −100'}]]},1],['don’t enter',{v:'0, 300'}]]})}
<p>Погроза ціновою війною <b>не є credible</b>, бо виконати її невигідно самому суперникові. Завжди порівнюй виплати того, хто погрожує, у його власному вузлі.</p>
<h3>Чотири правила для одночасних ігор</h3>
<ol><li>Маєш <b>dominant strategy</b> — грай її.</li><li>Не маєш, але має суперник — дай best response на його домінантну.</li><li>Викресли всі <b>dominated strategies</b>, потім ще раз у меншій матриці (<b>IEDS</b>).</li><li>Нічого не лишилось викреслювати — шукай <b>Nash equilibrium</b> через best responses.</li></ol>
<div class="trap"><b>Пастка.</b> Порядок викреслювання не важить для strictly dominated, але важить для weakly dominated: можна втратити частину рівноваг.</div>
<h3>Flags: 21 прапорець, беруть 1–3</h3>
<p>Хочеш узяти останній — лишай супернику число, кратне 4. Перший хід: взяти 1, лишити 20. Далі щоразу доповнюй хід суперника до 4.</p>
<h3>Ultimatum game</h3>
<p>Теорія: B погодиться на будь-яку копійку, отже A лишає собі 99+. На практиці з даних семінару A просить у середньому 67, а B відхиляє 21,5% пропозицій. Причини: соціальні норми, репутація, емоції, страх покарання.</p>`},
{id:'nash',l:'g',w:'2',s:'Nash, дилема в’язня',t:'Nash equilibrium, дилема в’язня, повторювані ігри',h:`
<p class="lead"><b>Nash equilibrium</b>: жоден гравець не може виграти, змінивши лише свою стратегію. Це не те саме, що найкращий спільний результат.</p>
<h3>Як знайти: best-response analysis</h3>
<p>Для кожного стовпця підкресли найбільшу виплату гравця-рядка, для кожного рядка — найбільшу виплату гравця-стовпця. Клітинка з двома підкресленнями — рівновага. Немає таких — чистої рівноваги нема, рахуй змішану.</p>
<h3>Prisoners’ dilemma</h3>
${mx('A','B',['Silence','Confess'],['Silence','Confess'],[['−3, −3','−25, −1'],['−1, −25','−10, −10']],['1,1'])}
<p>Щоб <b>formally confirm</b>, що це PD, покажи дві речі: (1) в обох є dominant strategy; (2) результат, де обидва її грають, гірший для обох, ніж спільна кооперація. Для виплат: <code>T &gt; R &gt; P &gt; S</code> (зрада проти кооперації &gt; взаємна кооперація &gt; взаємна зрада &gt; обманутий).</p>
<p>У бізнесі: цінова конкуренція, реклама, price discrimination, free-riding у груповому проєкті, базові дослідження в R&amp;D.</p>
<h3>Ігри з кількома рівновагами</h3>
${tb(['Гра','Рівноваги','Що вирішує'],[['Coordination','Дві однаково добрі','Focal point, конвенція, просто домовитись'],['Assurance (investment)','Обидві симетричні, одна Pareto-краща, інша безпечніша','Довіра, лідерство'],['Battle of the sexes','Дві, кожна вигідніша комусь одному','Хто ходить першим, сила, конвенція'],['Chicken','Дві асиметричні: один поступається','Commitment, щоб поступився інший']])}
<h3>Чи втримається кооперація</h3>
<p><b>Скінченна кількість раундів</b>: розкручується з кінця, в останньому раунді всі зраджують, отже і в кожному попередньому. Відповідь на «played five times» — ні.</p>
<p><b>Нескінченна гра</b> (grim trigger) з імовірністю продовження p: кооперація тримається, коли</p>
<p class="f">R/(1−p) ≥ T + P·p/(1−p)</p>
<p>Семінар: 25/(1−p) &gt; 49, отже p &gt; 24/49 ≈ 0,49. Зі ставкою r: <code>R + R/r ≥ T + P/r</code>, тобто <code>r ≤ (R−P)/(T−R)</code>.</p>
<p><b>Tit-for-tat</b> (Axelrod): be nice, be forgiving, be easily provoked, be clear, don’t be envious. Альтернативи: generous tit-for-tat, win-stay lose-shift.</p>
<h3>Гарантія найнижчої ціни (price matching)</h3>
${mx('Toys“R”Us','Wal-Mart',['High','Low','Match'],['High','Low','Match'],[['10, 10','2, 15','10, 10'],['15, 2','5, 5','5, 5'],['10, 10','5, 5','10, 10']],['1,1','2,2'])}
<p>High слабко домінується Match. Прибираємо High, тоді Low слабко домінується Match. Обидві грають Match, ціни лишаються високими. Для покупця це виглядає як знижка, а насправді прибирає стимул її робити.</p>
<h3>Як вийти з PD</h3>
<ul><li>Зробити зраду видимою та караною; повторювати гру.</li><li>Commitment: репутація, інвестиція, most-favored-customer clause.</li><li>Змінити виплати: диференціація, нижчі витрати, обмін частками компаній.</li></ul>`},
{id:'mixed',l:'g',w:'2–3',s:'Змішані стратегії, ціни',t:'Змішані стратегії та неперервні ціни',h:`
<p class="lead">Немає чистої рівноваги — грай випадково, але з правильними ймовірностями. Твій мікс робить <b>суперника</b> байдужим між його варіантами.</p>
<h3>Рецепт для 2×2</h3>
<ol><li>p — імовірність першого рядка. Запиши виплату <b>стовпця</b> за кожного з двох його ходів.</li><li>Прирівняй їх — отримаєш p.</li><li>q — імовірність першого стовпця. Прирівняй виплати <b>рядка</b> — отримаєш q.</li><li>Підстав назад: це очікувана виплата.</li></ol>
${mx('Evert','Navratilova',['DL','CC'],['DL','CC'],[['50, 50','80, 20'],['90, 10','20, 80']])}
<p>Navratilova байдужа: 50p + 10(1−p) = 20p + 80(1−p), p = 0,7. Evert байдужа: 50q + 80(1−q) = 90q + 20(1−q), q = 0,6. Виплати: 62 і 38.</p>
<div class="trap"><b>Найчастіша помилка.</b> Шукати p з власних виплат. Мій p завжди береться з виплат суперника. Тому подвоєння бонусу шерифа <b>не змінює</b> рівноваги: у його рівнянні обидві сторони подвоїлись.</div>
<h3>Неперервні стратегії: ціни двох ресторанів</h3>
<p>Q<sub>x</sub> = 44 − 2P<sub>x</sub> + P<sub>y</sub> (сотні), витрати 8 на клієнта.</p>
<ol><li>Прибуток: (P<sub>x</sub> − 8)(44 − 2P<sub>x</sub> + P<sub>y</sub>).</li><li>Похідна = 0: 60 + P<sub>y</sub> − 4P<sub>x</sub> = 0, отже P<sub>x</sub> = 15 + 0,25P<sub>y</sub>. Це best-response function.</li><li>Симетрія: P = 15 + 0,25P, <b>P = 20</b>. Клієнтів 2400, прибуток $28 800.</li><li>Якби обидва поставили 24: 2000 клієнтів × 16 = $32 000. Обом краще, але не рівновага. Знову PD.</li></ol>`},
{id:'strategy',l:'g',w:'3',s:'Вхід на ринок, R&D',t:'Стратегічні ходи, диференціація, вхід на ринок, R&D',h:`
<h3>Strategic moves</h3>
${tb(['Термін','Суть'],[['Commitment','Безумовний хід: «я зроблю X, хай що»'],['Threat','Покараю, якщо не послухаєш. Виконувати невигідно й мені'],['Promise','Винагороджу, якщо послухаєш. Виконувати коштує мені'],['Warning / assurance','Те саме на словах, але зробити так мені справді вигідно, тому це лише інформація'],['Deterrence','Мета: щоб інший <b>не</b> зробив'],['Compellence','Мета: щоб інший <b>зробив</b>']])}
<p><b>Credibility, вісім шляхів:</b> contracts, reputation, cut off communication, burn bridges, leave the outcome beyond your control, move in small steps, teamwork, mandated agents. Загальна ідея: зробити відступ дорогим або неможливим.</p>
<h3>Bertrand paradox</h3>
<p>Двоє продавців з однаковим товаром, разова цінова гра, прозорий ринок, без обмежень потужності: ціна падає до витрат, прибуток нуль. У житті прибуток є, бо якесь припущення порушено. Головний вихід — <b>product differentiation</b>:</p>
<ul><li><b>Horizontal</b>: за однакової ціни одні оберуть A, інші B (смак, місце). Hotelling: два морозивники на пляжі.</li><li><b>Vertical</b>: за однакової ціни всі оберуть A (якість).</li></ul>
<p>Ціни й прибутки ростуть з відстанню між продавцями, дискомфортом «ходьби» (силою вподобань), кількістю клієнтів і різницею у willingness to pay.</p>
<p><b>Porter’s generic strategies:</b> cost leadership, differentiation, focus. Без жодної — «stuck in the middle». Ambidexterity: свідоме поєднання може працювати.</p>
<h3>П’ять сил Портера</h3>
<p>Rivalry among existing competitors; threat of new entrants; threat of substitutes; bargaining power of suppliers; bargaining power of buyers. Чим сильніша кожна сила, тим менш привабливий ринок.</p>
<h3>Бар’єри та вхід</h3>
<ul><li><b>Structural</b>: ресурси, патенти, канали, локації, слоти, economies of scale/scope.</li><li><b>Strategic</b>: навмисні дії incumbent.</li></ul>
${tb(['Хто вхід планує','Хто вхід стримує'],[['Commitment: великі sunk costs','Raising entry barriers, switching costs'],['Value chain reconfiguration / disruptive innovation: Netflix, міні-сталеварні','Commitment до агресивної реакції'],['Judo strategy: нижча ціна + обмежена потужність','Limit pricing: низька ціна як сигнал слабкого попиту або низьких витрат'],['Niche market','Predatory pricing: навіть нижче витрат, щоб витіснити'],['','Pre-emption: надлишкові точки, варіанти, потужність']])}
<p>Limit і predatory pricing працюють лише за <b>incomplete information</b>.</p>
<h3>Judo strategy: чи атакуватимуть тебе</h3>
<p class="f">Не атакує, якщо p<sub>H</sub>·x<sub>E</sub> &lt; (p<sub>H</sub> − p<sub>L</sub>)·x</p>
<p>Ліворуч — скільки incumbent втрачає, віддавши тобі x<sub>E</sub>. Праворуч — скільки втрачає, знизивши ціну на весь ринок x.</p>
<h3>Holland Sweetener vs NutraSweet</h3>
<p>HSC зайшла після патенту, ціна впала, виграли Coke і Pepsi: отримали дешевші контракти з NutraSweet (≈ $200 млн економії). Урок: <b>твій вхід має цінність для клієнта, тож бери плату за участь у грі</b>.</p>
<h3>R&amp;D</h3>
<p>Монополіст: <b>replacement effect</b> (інновація з’їдає власний прибуток, менше стимулу) проти <b>efficiency effect</b> (є загроза входу, більше стимулу). Приклад: витрати 10, виграш 24 самому або 10 удвох, імовірність успіху p.</p>
${tb(['p','Хто інвестує'],[['&lt; 0,417','Ніхто (24p &lt; 10)'],['0,417 – 0,714','Одна фірма, pre-emption'],['&gt; 0,714','Обидві: 24p(1−p) + 10p² &gt; 10']])}`},
{id:'bargain',l:'g',w:'4',s:'Переговори, BATNA',t:'Переговори: strategic view, Nash, BATNA',h:`
<p class="lead">Спершу знайди «пиріг»: скільки додаткової цінності створює домовленість порівняно з відсутністю домовленості. Ділять саме його.</p>
<p class="f">Pie = спільна виплата з угодою − сума виплат без угоди (fallback)</p>
<p class="f">Частка гравця = його fallback + ½ pie</p>
<h3>Приклад: софт за 30, вигоди 50 і 80</h3>
<p>Самі: 20 і 50. Разом: 100. Pie = 100 − 70 = 30. A: 20 + 15 = 35, B: 50 + 15 = 65, платять по 15.</p>
<div class="trap"><b>Якщо софт за 60.</b> A сам мав би −10, тож не інвестує: його fallback — <b>0, а не −10</b>. B: 20. Разом 70, pie = 50. A має 25 (платить 25), B має 45 (платить 35).</div>
<h3>Strategic view: офер за офером</h3>
<ul><li>Рухайся з кінця. В останньому раунді той, хто пропонує, забирає все.</li><li>Раунд раніше: запропонуй іншому рівно те, що він отримав би, почекавши (з дисконтом).</li><li>Нетерплячий (низький discount factor D = 1/(1+r)) отримує менше.</li></ul>
<p>Дім: M = 10 000, D = 0,8, два раунди, покупець пропонує першим. Продавець у 2-му раунді взяв би все, що зараз коштує 8000. Ціна 158 000.</p>
<p>Готель і профспілка, 100 днів по $1000: поділ 500/500. Якщо профспілка під час страйку заробляє $300/день, поділ 650/350: вона отримує свої 300 + половину від 700.</p>
<h3>Non-strategic (axiomatic) view</h3>
<p class="f">max [S₁(z) − D₁]·[S₂(z) − D₂]</p>
<p>Брати ділять $1: z(1−z), z = ½. Старший має бонус 0,5 за згоду: (z + 0,5)(1 − z), z = 0,25. Обидва мають по 0,75.</p>
<p><b>Висновок:</b> бонус за угоду робить тебе поступливішим (тому продавці з бонусами дають більші знижки). Щоб посилити позицію: зменш свій виграш від угоди (знайди кращу альтернативу) або збільш виграш іншого. Найкращий час просити підвищення — коли маєш інший офер.</p>
<h3>Right of first refusal</h3>
<p>Гравець вартий 10 обом командам, офер коштує rival 0,5. <b>З правом</b>: incumbent перекриє будь-який офер, тож rival не витрачає 0,5, і гравець отримує ≈ 0. <b>Без права</b>: incumbent мусить одразу дати 9,5. Одне речення в контракті коштує гравцеві 9,5 млн.</p>
<p><b>Renegotiation-proof contract</b>: для кожної сторони лишатися в контракті вигідніше, ніж його розірвати.</p>`},
{id:'coop',l:'g',w:'4',s:'Co-opetition, PARTS',t:'Co-opetition, Value Net, PARTS',h:`
<p class="lead">Співпрацюємо, коли створюємо пиріг, конкуруємо, коли його ділимо. Можна міняти саму гру, а не лише грати краще.</p>
<h3>Value Net</h3>
<p>Компанія в центрі; зверху customers, знизу suppliers, збоку competitors і complementors.</p>
${tb(['','З боку клієнта','З боку постачальника'],[['Competitor','Клієнт цінує твій товар <b>менше</b>, коли має їхній','Постачальнику <b>менш</b> вигідно працювати з тобою, якщо він обслуговує й їх'],['Complementor','Клієнт цінує твій товар <b>більше</b>, коли має їхній','Постачальнику <b>вигідніше</b> працювати з обома']])}
<p>Один гравець може мати кілька ролей. Для питання «UCU Value Net»: customers — студенти, батьки, роботодавці; suppliers — викладачі, донори; competitors — інші університети; complementors — IT-компанії, стажування, гуртожитки, місто.</p>
<h3>PARTS: що можна змінити</h3>
${tb(['Елемент','Що робити','Приклади'],[['<b>P</b>layers','Привести клієнтів, постачальників, комплементорів, навіть конкурентів','HSC для Coke; Tesla і патенти; Groupon'],['<b>A</b>dded value','Підняти свою або зменшити чужу','Nintendo, De Beers, miles program'],['<b>R</b>ules','MFC, meet-the-competition, take-or-pay, best price guarantee','Менше гнучкості = жорсткіший переговорник'],['<b>T</b>actics','Змінити сприйняття: lift, preserve або stir the fog','Гарантія, pay-for-performance; складні тарифи'],['<b>S</b>cope','Зв’язати чи розв’язати ігри','Принтери й картриджі Epson, bundling']])}
<p class="f">Added value = total value with you − total value without you</p>
<p><b>Nintendo, 1988:</b> запит 110 млн картриджів, реальний попит 45, випуск 33. Дефіцит урізав силу роздрібу й розробників. Ризик: дірка на ринку запрошує нових гравців.</p>
<h3>Заходити в гру нижчою ціною?</h3>
<p><b>Проти:</b> шанс малий, краще витратити час інакше; виграш за низьку ціну часто збитковий; incumbent відповість і ви обміняєтесь вигідними клієнтами на невигідні; свої клієнти побачать нову планку; ти покращуєш витрати конкурентів своїх клієнтів. <b>За:</b> новий клієнт, якщо тобі <b>платять за участь</b> (контракт, покриті витрати на офер, гарантований обсяг).</p>
<h3>MFC і MCC</h3>
<p><b>Most-favored-customer</b>: «ніхто не отримає кращу ціну». Продавцю стає дорого робити знижки, тому він торгується жорсткіше. <b>Meet-the-competition</b>: право перекрити чужу ціну, тому конкурент не має стимулу її пропонувати.</p>
<h3>Preserving the fog</h3>
<p>За: приховує слабкі сторони, ускладнює порівняння цін, дозволяє домовитись попри різні оцінки. Проти: недовіра, дорожчі переговори, ризик, що хтось інший розвіє туман першим.</p>
<h3>Loyalty</h3>
<p>Дякуй у натуральній формі, не грошима ($1000 для клієнта коштує авіалінії $20); найкраще — найкращим клієнтам; так, щоб росло твоє ж діло; попереджай заздалегідь; дай і конкурентам мати лояльних клієнтів — це послаблює цінову війну.</p>`},
{id:'auctions',l:'i',w:'5',s:'Аукціони',t:'Аукціони й прокляття переможця',h:`
<p class="lead">Аукціон знаходить покупця з найвищою оцінкою і встановлює ціну без переговорів.</p>
${tb(['Формат','Хто платить скільки','Оптимальна стратегія'],[['English (oral)','Переможець ≈ 2-гу оцінку','Торгуйся до своєї оцінки'],['Vickrey (second-price sealed)','Другу ставку','Став рівно свою оцінку (weakly dominant)'],['First-price sealed','Свою ставку','<b>Shade</b>: став нижче оцінки; менше, якщо конкуренція сильна'],['Dutch','Ціну, на якій зупинив годинник','Те саме, що first-price']])}
<p><b>Дві пари еквівалентності:</b> English ≈ Vickrey, Dutch ≈ first-price.</p>
<h3>Чому у Vickrey ставиш правду</h3>
<p>Оцінка 10. Ставка 15 змінює щось, лише коли інша ставка між 10 і 15, скажімо 12: виграєш і втрачаєш 2. Ставка 5 змінює щось, лише коли інша між 5 і 10, скажімо 8: програєш те, на чому заробила б 2.</p>
<h3>Revenue equivalence theorem</h3>
<p>Risk-neutral учасники, приватні, незалежні оцінки з одного розподілу — усі чотири формати дають продавцю однаковий <b>expected</b> дохід. Порушення: collusion (відкриті аукціони вразливіші), common values (відкриті торги дають інформацію), risk-averse (first-price і Dutch дають більше), asymmetric bidders (first-price дає шанс слабшим).</p>
<h3>Collusion (bid rigging)</h3>
<p>Оцінки 5, 4, 3, 2, 1. Чесно: ціна ≈ 4. Якщо двоє найсильніших змовились: ≈ 3. Форми: bidding ring з knockout auction; bid rotation. <b>Ймовірніша</b> у відкритих, малих і частих аукціонах. Проти: не проводити відкритих, малих і частих торгів, не розкривати учасників, переможців і ставки.</p>
<h3>Common value і winner’s curse</h3>
<p>Цінність однакова для всіх, але невідома (монети в банці, IPO, спектр, родовище). Виграє <b>найоптимістичніша</b> оцінка, тобто майже напевно завищена. Гірше, коли більше учасників або інші знають більше. Учаснику: вважай себе найбільшим оптимістом і знизь оцінку. Продавцю: розкрий якнайбільше інформації.</p>
<h3>Гібриди та реклама</h3>
<ul><li><b>Prozorro.Sale</b>: спадна фаза → закриті ставки інших → право останньої ставки для того, хто зупинив годинник.</li><li>eBay ≈ second-price; Google — ставка × якість; Meta — VCG: платиш за шкоду, яку завдаєш іншим.</li><li>Google IPO (2004) — modified Dutch: єдина ціна відсікання для всіх.</li></ul>`},
{id:'asym',l:'i',w:'6',s:'Adverse selection, moral hazard',t:'Adverse selection та moral hazard',h:`
<p class="lead">Adverse selection — прихована <b>характеристика</b>, проблема <b>до</b> угоди. Moral hazard — прихована <b>дія</b>, проблема <b>після</b> угоди.</p>
${tb(['','Adverse selection','Moral hazard'],[['Що приховано','Тип (hidden information)','Поведінка (hidden action)'],['Коли','До контракту','Після контракту'],['Страхування','Купують ті, хто в групі ризику','Застрахований їздить необережніше'],['Банк','По кредит приходять ризиковіші','Узявши гроші, ризикує більше'],['Що робити','Screening, signaling, зібрати дані','Incentive pay, monitoring, deductible']])}
<h3>Market for lemons (Akerlof)</h3>
<p>Авто вартістю від 2000 до 4000 рівномірно. Покупець дає середнє 3000, і продавці авто, дорожчих за 3000, ідуть. Нове середнє 2500, ідуть наступні. Розкручується до 2000: лишаються самі «лимони».</p>
<h3>Страхування велосипеда за $100</h3>
<p>Ризик 0,2 або 0,4: очікувані втрати 20 і 40. За ціни 30 купують тільки ризикові, і страховик втрачає 10 на кожному. <b>Anticipate</b>: став ціну під ризикових, 40–45, а низькоризикові лишаться без страховки (unconsummated wealth-creating transaction).</p>
<h3>Screening і signaling</h3>
<ul><li><b>Screening</b> робить <b>менш</b> поінформована сторона, щоб типи розкрили себе. Меню: повна страховка за 45 або часткова (виплата 50) за 15. Ризикові беруть повну, обережні часткову.</li><li><b>Signaling</b> робить <b>більш</b> поінформована: гарантія, бренд, диплом.</li><li>Умова обох: іншому типу має бути <b>невигідно імітувати</b>.</li></ul>
<p>Продавці: ліниві роблять 50 продажів, працьовиті 100, обидва хочуть 800. Комісія $10 за продаж: ліниві заробили б 500 і не прийдуть. З ризиком для працівника краще $500 + $10 за кожен продаж понад 50.</p>
<h3>Principal–agent</h3>
<p>Principal наймає, agent виконує і знає більше. Рішення: <b>incentive compensation</b> (проблеми: вихід важко виміряти, на нього впливає не лише зусилля, ризик для агента, кілька задач) та <b>supervision</b> (хто наглядає за наглядачем, змова). First-best: повна інформація, агент несе мало ризику. Зазвичай шукаємо second-best.</p>
<h3>Leverage</h3>
<p>Акція $100, половина позичена під 6%. Акція −30%: маєш 70 − 50·1,06 = 17 зі своїх 50, тобто −66%. Акція +30%: 130 − 53 = 77, +54%. Плече посилює обидва боки, а «too big to fail» перекладає нижній бік на інших.</p>`},
{id:'tvm',l:'m',w:'8',s:'Моделі, NPV, IRR',t:'Моделювання та вартість грошей у часі',h:`
<h3>Типи моделей</h3>
<p><b>Descriptive</b> просто описують ситуацію. <b>Optimization</b> підказують бажаний курс дій. Речення «Descriptive models suggest a desirable course of action» — <b>False</b>.</p>
<h3>Сім кроків моделювання</h3>
<ol><li>Problem definition</li><li>Data collection</li><li>Model development</li><li>Model verification</li><li>Optimization and decision making</li><li>Model communication to management</li><li>Model implementation</li></ol>
<p><b>Verification</b> — порівняти модель з реальністю: (1) з історичними/спостереженими даними; (2) підставити крайні або прості значення, де відповідь очевидна. «Модель каже 6,09 хв, спостерігали 6,25» — це verification. <b>Heuristic</b>: метод здорового глузду, дає добре, але не обов’язково оптимальне рішення.</p>
<h3>Частини таблиці</h3>
<p>Inputs (сині), decision variables / changing cells (червоні, <b>без формул</b>), objective (сіра). Числа не «закопувати» у формули. Sensitivity analysis: як змінюється output, коли змінюється input.</p>
<h3>Time value of money</h3>
<p class="f">FV = PV·(1 + i/n)<sup>n·t</sup> &nbsp; &nbsp; PV = FV/(1+r)<sup>t</sup></p>
<p>1/(1+r) — discount factor. Simple interest: I = P·r·t (відсотки не капіталізуються).</p>
<h3>NPV та IRR</h3>
<p class="f">NPV = −C₀ + Σ CF<sub>t</sub>/(1+r)<sup>t</sup></p>
<ul><li>NPV &gt; 0 — приймаємо. IRR — ставка, за якої NPV = 0. Приймаємо, якщо IRR &gt; required rate.</li><li>Приклад за r = 14%: (−100; 115; 0) → +0,88, беремо. (−100; 60; 60) → −1,20, ні. Хоча 120 &gt; 115: час важливіший за суму.</li></ul>
<h3>Ануїтети</h3>
<p><b>Ordinary annuity</b>: платежі в <b>кінці</b> періоду, type = 0. <b>Annuity due</b>: на <b>початку</b>, type = 1. FV ануїтету на початку = FV звичайного × (1 + r).</p>
<div class="trap"><b>Пастка з Test 6.</b> «at the <b>end</b> of each year» — це type 0. 2000 двічі під 5%: =FV(5%,2,-2000,0,0) = 4100. З одиницею на кінці вийде 4305, і це мінус бал.</div>
<h3>Sunk cost і регресія</h3>
<p>Витрачене й незворотне не впливає на рішення далі: порівнюй лише майбутні потоки. Регресія: силабус її згадує, окремого семінару в архіві немає. З розділу 2 PMS досить знати: scatter chart → trendline (linear, power, exponential), обираємо криву з найменшою середньою відносною похибкою (MAPE), екстраполяція далеко за межі даних ненадійна.</p>`},
{id:'lp',l:'m',w:'9',s:'Оптимізація, Solver',t:'Оптимізація, Solver, чутливість',h:`
<p class="lead">Будь-яка LP-модель має три частини: <b>decision variables</b>, <b>objective</b> і <b>constraints</b>. У Solver це changing cells, objective cell і список обмежень.</p>
<h3>Словник</h3>
${tb(['Термін','Значення'],[['Feasible solution','Задовольняє <b>всі</b> обмеження (не обов’язково найкраще)'],['Feasible region','Множина всіх feasible solutions'],['Optimal solution','Feasible з найкращим значенням objective'],['Corner point','Якщо оптимум LP існує, його можна знайти в <b>кутовій точці</b>'],['Binding constraint','Виконується як рівність, вузьке місце'],['Nonbinding, slack','Є запас; slack = різниця сторін'],['Infeasible','Немає жодного допустимого: обмеження суперечать одне одному'],['Unbounded','Objective росте без меж: майже завжди забуте обмеження']])}
<h3>Чому LP: три властивості</h3>
<p><b>Proportionality</b> (удвічі більше — удвічі більший внесок), <b>additivity</b> (внески додаються), <b>divisibility</b> (дробові значення дозволені). Тоді Simplex LP гарантує глобальний оптимум.</p>
<div class="trap"><b>IF, MAX, MIN, ABS, VLOOKUP від changing cells</b> або добуток двох changing cells роблять модель нелінійною. Simplex LP видасть помилку лінійності.</div>
<h3>Приклад: Monet</h3>
<p>max 6x₁ + 2x₂ + 4x₃ + 3x₄ за лімітів праці 4000, металу 6000, скла 10 000 і продажів. Оптимум (1000, 800, 400, 0), прибуток <b>$9200</b>. Праця і метал binding, скло має slack 2000 − 0 = перевір: використано 8000 з 10 000.</p>
<h3>Sensitivity report</h3>
<ul><li><b>Reduced cost</b>: наскільки має змінитись коефіцієнт objective змінної, що зараз 0 (або на верхній межі), щоб її значення змінилось.</li><li><b>Allowable increase/decrease</b> для коефіцієнта: у цих межах оптимальний <b>план</b> той самий, міняється лише прибуток.</li><li><b>Shadow price</b>: зміна objective, якщо праву частину обмеження збільшити на 1. У Monet: праця 1,20, метал 0,40, скло 0. Це максимум, який варто <b>доплатити</b> за ще одну годину.</li><li>Nonbinding constraint завжди має shadow price 0.</li></ul>
<p>Shadow price діє лише у своєму діапазоні. Для Monet: 4000 → 4500 годин дає +550, а не +600, бо посередині план перебудовується.</p>
<p><b>SolverTable</b> — надбудова, що перезапускає Solver для ряду значень input. Data Table цього не робить: вона лише перераховує формули, план лишається старим.</p>`},
{id:'models',l:'m',w:'10',s:'Графіки, транспорт, CPM',t:'Типові LP-моделі: графік, виробництво, транспорт, проєкт',h:`
<p class="lead">Питання в тесті — «розпиши модель». Вивчи п’ять рядків для кожної з чотирьох моделей, числа на іспиті будуть інші, а структура та сама.</p>
${[['Workforce scheduling',['Мінімум працівників на кожен день','Скільки людей <b>починає</b> п’ятиденну зміну в кожен день (7 клітинок)','Загальна кількість найнятих → min','Скільки людей працює щодня','Працює ≥ потрібно; integer; ≥ 0']],['Aggregate planning (SureStep)',['Початкові запаси й працівники, ставки, попит, витрати на найм/звільнення/зберігання','Найнято, звільнено, вироблено, понаднормові години — щомісяця','Загальні витрати → min','Працівники після змін, години, capacity, запас після виробництва, кінцевий запас','Overtime ≤ max; production ≤ capacity; inventory after production ≥ demand']],['Transportation (Grand Prix)',['Capacity заводів, demand регіонів, вартість перевезення','Скільки авто з кожного заводу в кожен регіон','Вартість перевезень → min','Відправлено з кожного заводу, отримано кожним регіоном','Shipped out ≤ capacity; received ≥ demand']],['Project / critical path',['Тривалості етапів, попередники','Час настання кожного вузла E<sub>i</sub>','Час останнього вузла → min','E<sub>i</sub> + t<sub>ij</sub>','E<sub>j</sub> ≥ E<sub>i</sub> + t<sub>ij</sub> для кожної дуги']],['Project crashing',['Те саме + вартість дня скорочення і максимум','Часи вузлів + на скільки днів скоротити кожен етап','Вартість скорочень → min','E<sub>i</sub> + t<sub>ij</sub> − скорочення','Дуги; скорочення ≤ max; <b>тривалість ≤ deadline</b>']]].map(([n,a])=>`<h3>${n}</h3>${tb(['Поле','Що писати'],['Input variables','Decision variables','Objective','Other calculated variables','Constraints'].map((k,i)=>[`<b>${k}</b>`,a[i]]))}`).join('')}
<div class="trap"><b>Графік змін.</b> Decision variable — не «скільки працює в понеділок», а «скільки <b>починає</b> в понеділок». Хто працює, вже рахується: у понеділок це ті, хто почав у Пн, Чт, Пт, Сб, Нд.</div>
<h3>Critical path</h3>
<p>Етап критичний, якщо його затримка затримує весь проєкт; у Sensitivity Report його обмеження має shadow price 1. Приклад Тома: A-B-D-E-H-J = 4+4+3+4+3+2 = 20 днів. (G теж 4 дні, тож шлях через G такий самий; Solver показує один з них.) Скоротити до 15 коштує мінімум <b>$580</b>.</p>
<h3>Багатоперіодні моделі</h3>
<p>Періоди пов’язує баланс: <code>кінцевий запас = початковий + вироблено − попит</code>. <b>Rolling planning horizon</b>: виконуєш лише перший період, потім перераховуєш з новими даними.</p>`},
{id:'trees',l:'m',w:'11',s:'Дерева рішень, EVPI',t:'Дерева рішень, EMV, цінність інформації, ризик',h:`
<h3>Критерії вибору</h3>
${tb(['Рішення','O₁ (0,4)','O₂ (0,4)','O₃ (0,2)','Min','Max','EMV'],[['D1','10','10','10','<b>10</b>','10','10'],['D2','−10','20','40','−10','40','12'],['D3','−30','30','70','−30','<b>70</b>','<b>14</b>']])}
<p><b>Maximin</b> (песиміст): найкращий з найгірших, D1. <b>Maximax</b> (оптиміст): D3. <b>EMV</b>: зважене середнє, D3. EMV доречний, коли суми помірні відносно статків.</p>
<h3>Позначення</h3>
<p><b>Квадрат</b> — decision node (обираєш max). <b>Коло</b> — probability node (рахуєш середнє). <b>Трикутник</b> — end node. Час зліва направо, <b>folding back</b> справа наліво.</p>
<h3>Acme 2 повністю ($1000)</h3>
${tree({k:'d',l:'797',ch:[['no test',{k:'d',l:'74',ch:[['market',{v:'EMV 74'},1],['don’t',{v:'0'}]]}],['test (−100)',{k:'c',l:'897',ch:[['great 0,369',{k:'d',l:'2430',ch:[['market',{v:'2430'},1],['don’t',{v:'0'}]]}],['fair 0,4125',{k:'d',l:'0',ch:[['market',{v:'−948'}],['don’t',{v:'0'},1]]}],['awful 0,2185',{k:'d',l:'0',ch:[['market',{v:'−1976'}],['don’t',{v:'0'},1]]}]]},1]]},150,36)}
<p>Стратегія: провести тест; виходити на національний ринок лише після «great». EMV = 0,369·2430 − 100 ≈ 797.</p>
<h3>Bayes</h3>
<p class="f">P(N|T) = P(T|N)·P(N) / Σ P(T|N<sub>i</sub>)·P(N<sub>i</sub>)</p>
<p>P(test great) = 0,64·0,45 + 0,18·0,35 + 0,09·0,20 = 0,369. P(natl great | test great) = 0,288/0,369 = 0,780. У таблиці: рядок ймовірностей має давати суму 1 <b>по горизонталі результатів тесту</b>.</p>
<h3>Цінність інформації</h3>
<p class="f">EVSI = EMV з безкоштовною інформацією − EMV без неї</p>
<p class="f">EVPI = EMV з безкоштовною <u>досконалою</u> інформацією − EMV без неї</p>
<p>Acme 2: EVSI = 896,8 − 74 = <b>822,8</b>, отже платити 100 варто. EVPI = 0,45·3800 − 74 = <b>1636</b>: більше за це не платиш ні за яку інформацію. Інформація має цінність, лише якщо може <b>змінити рішення</b>.</p>
<h3>Ризик і корисність</h3>
<p>Risk-averse готовий пожертвувати частиною EMV. <b>Certainty equivalent</b> — гарантована сума, рівноцінна лотереї; risk premium = EMV − CE. Exponential utility:</p>
<p class="f">U(x) = 1 − e<sup>−x/R</sup></p>
<p>R — risk tolerance: більше R, <b>менша</b> нелюбов до ризику. Оцінка R: за якого R тобі байдуже між «нічого» і монеткою «+R або −R/2». Для компаній (Howard): ≈ 6,4% net sales, 124% net income, 15,7% equity. Згортаєш дерево так само, але з U замість грошей.</p>`},
{id:'sim',l:'m',w:'12–13',s:'Симуляції Monte Carlo',t:'Симуляції: навіщо і як',h:`
<p class="lead">Симуляція — модель, де хоча б один input <b>випадковий</b>. Вона дає не одну цифру, а <b>весь розподіл</b> результатів: середнє, найгірше, найкраще, ризик збитку.</p>
<h3>Навіщо, якщо є середнє?</h3>
<p><b>Flaw of averages</b>: підставити середній попит ≠ отримати середній прибуток. Walton: середній попит 172,5; якщо замовити 175 і вважати попит рівним 172,5, прибуток вийде ≈ 419. Насправді очікуваний прибуток ≈ 231: за низького попиту втрачаєш, а за високого не можеш продати більше, ніж замовила.</p>
<h3>П’ять кроків</h3>
<ol><li>Inputs і decision variable (order quantity).</li><li>Випадковий input через RAND() і потрібний розподіл.</li><li>Звичайні формули до output (прибуток).</li><li>Повторити 1000+ разів (Data Table або копіювання рядка).</li><li>AVERAGE, STDEV, PERCENTILE, COUNTIF. Повторити для різних рішень і порівняти.</li></ol>
<h3>Більше ітерацій</h3>
<p>Зі 100 до 10 000: <b>оцінка</b> очікуваного прибутку точніша, похибка s/√n менша в 10 разів. Сам очікуваний прибуток, його стандартне відхилення і worst case <b>не зменшуються</b>.</p>
<h3>Розподіли</h3>
${tb(['Розподіл','Коли','Excel'],[['Discrete','Є таблиця ймовірностей','VLOOKUP(RAND(), table, 2)'],['Normal','Симетричний навколо середнього','NORM.INV(RAND(), mean, sd)'],['Triangular','Знаєш min, most likely, max','Формула через SQRT (вкладка Excel)'],['Uniform','Усе рівноймовірне','a + (b−a)*RAND()']])}
<h3>Walton Bookstore</h3>
<p>Купівля 7,50, продаж 10, повернення 2,50. Прибуток = 10·min(D,Q) + 2,5·max(Q−D,0) − 7,5·Q.</p>
${tb(['Q','100','150','200','250','300'],[['E[profit]','250','<b>262,5</b>','200','25','−206']])}
<p><b>Перевірка без симуляції:</b> шукаємо Q, де P(D ≤ Q) = C<sub>u</sub>/(C<sub>u</sub>+C<sub>o</sub>) = 2,5/(2,5+5) = 1/3. Для трикутного попиту Q ≈ 171, для нормального (200; 40) Q ≈ 183. Зверни увагу: оптимум нижчий за середній попит, бо зайвий календар коштує 5, а втрачений продаж лише 2,5.</p>
<h3>Багатші моделі</h3>
<ul><li><b>Walton 4</b>: випадкові попит, постачання і розпродаж. Середній прибуток майже плоский після Q = 200, але 5-й перцентиль падає з 262 (Q = 150) до 65 (Q = 200). Середнє ховає ризик.</li><li><b>GF Auto</b>: NPV нового авто. Середнє ≈ $135 млн, але ≈ 16% шансів на від’ємну NPV.</li><li><b>CCAmerica</b>: цінність клієнта дуже чутлива до retention: ≈ $180 за 85% і ≈ $251 за 90%.</li><li><b>Contract bidding</b>: нижча ставка — більша ймовірність виграти, але менша маржа; симулюєш ставки конкурентів.</li></ul>`}
];
TOP.find(t=>t.id==='lp').h=TOP.find(t=>t.id==='lp').h.replace('скло має slack 2000 − 0 = перевір: використано 8000 з 10 000.','скло ні: використано 8000 з 10 000, slack 2000.');

// glossary: topic, term, English definition, Ukrainian hint
const GL=[
['games','Strategy','A player’s complete plan of actions in a game.','Повний план дій'],
['games','Dominant strategy','The best strategy regardless of what the opponent does.','Найкраща за будь-якого ходу суперника'],
['games','Dominated strategy','A strategy that is worse than some other strategy whatever the opponent does.','Завжди гірша за якусь іншу'],
['games','Backward induction','Solving a sequential game from the last decision to the first.','З кінця до початку'],
['nash','Nash equilibrium','A strategy profile in which each strategy is a best response to the others.','Ніхто не хоче змінити хід самостійно'],
['nash','Prisoners’ dilemma','Both players have a dominant strategy, yet the resulting outcome is worse for both than mutual cooperation.','Особистий інтерес шкодить обом'],
['nash','Grim trigger','Cooperate until the other defects once, then defect forever.','Одна зрада — покарання назавжди'],
['nash','Tit-for-tat','Start by cooperating, then copy the opponent’s previous move.','Око за око, починаючи з добра'],
['nash','Assurance game','Two equilibria, one Pareto-superior and one safer; trust decides which occurs.','Питання довіри'],
['mixed','Mixed strategy','Choosing among pure strategies at random with fixed probabilities.','Випадковий вибір з імовірностями'],
['mixed','Indifference property','In a mixed equilibrium your mix makes the opponent indifferent between her pure strategies.','Мій мікс — з її виплат'],
['strategy','Credible threat','A threat the player would find it optimal to carry out.','Погроза, яку вигідно виконати'],
['strategy','Horizontal differentiation','At equal prices some consumers prefer A and others prefer B.','Різні смаки'],
['strategy','Vertical differentiation','At equal prices every consumer prefers A over B.','Різна якість'],
['strategy','Bertrand paradox','Two firms with identical products compete prices down to cost and earn zero profit.','Двох досить для нульового прибутку'],
['strategy','Judo strategy','An entrant prices low but limits capacity so the incumbent prefers not to fight.','Мало й дешево, щоб не били'],
['strategy','Limit pricing','An incumbent keeps price low to signal an unattractive market or low costs and deter entry.','Низька ціна як сигнал'],
['strategy','Predatory pricing','Pricing very low, even below cost, to drive rivals out and deter entry.','Витіснити ціною'],
['strategy','Replacement effect','A monopolist has less incentive to innovate because innovation replaces its existing profit.','Монополісту є що втрачати'],
['bargain','BATNA','Best alternative to a negotiated agreement.','Що маєш без угоди'],
['bargain','The pie','Joint payoff with agreement minus the sum of the fallback payoffs.','Додаткова цінність угоди'],
['bargain','Nash bargaining solution','The agreement that maximizes the product of the players’ surpluses over their disagreement values.','Макс добутку виграшів'],
['bargain','Right of first refusal','The right to match any rival offer before the deal closes.','Право перекрити офер'],
['coop','Complementor','A player whose product makes customers value yours more.','Разом цінніше'],
['coop','Added value','Total value with you in the game minus total value without you.','Що зникне без тебе'],
['coop','Most-favored-customer clause','A guarantee that the customer gets the best price the firm gives anyone.','Ніхто не отримає дешевше'],
['auctions','Vickrey auction','A sealed-bid auction where the highest bidder wins and pays the second-highest bid.','Платиш другу ціну'],
['auctions','Bid shading','Bidding below your value in a first-price auction.','Став нижче оцінки'],
['auctions','Common-value auction','The item has the same but unknown value to every bidder.','Цінність одна, ніхто її не знає'],
['auctions','Winner’s curse','Winning reveals that your estimate was the most optimistic, so you probably overpaid.','Виграла — переоцінила'],
['auctions','Revenue equivalence','With risk-neutral bidders and independent private values all four standard formats give the same expected revenue.','Формат не важить, якщо припущення виконані'],
['asym','Adverse selection','Hidden characteristics lead to a pool of undesirable types before the contract.','Прихований тип, до угоди'],
['asym','Moral hazard','Hidden actions: people take more risk when someone else bears the cost.','Прихована дія, після угоди'],
['asym','Screening','The less-informed party makes types reveal themselves.','Розпитує той, хто не знає'],
['asym','Signaling','The informed party communicates its type in a way others find unprofitable to mimic.','Доводить той, хто знає'],
['tvm','Descriptive model','A model that simply describes a situation.','Описує'],
['tvm','Optimization model','A model that suggests a desirable course of action.','Радить'],
['tvm','Heuristic','A method guided by common sense and trial and error; good but not necessarily optimal.','Добре, але без гарантії'],
['tvm','Net present value','The sum of all cash flows discounted to today, including the initial investment.','Усе в сьогоднішніх грошах'],
['tvm','Internal rate of return','The discount rate that makes NPV equal to zero.','Ставка, де NPV = 0'],
['tvm','Annuity due','A constant stream of payments made at the beginning of each period.','type = 1'],
['lp','Feasible solution','A set of decision values that satisfies all constraints.','Дозволене'],
['lp','Binding constraint','A constraint that holds as an equality at the optimal solution.','Вузьке місце'],
['lp','Shadow price','The change in the optimal objective when the right side of a constraint increases by one unit.','Ціна ще однієї одиниці ресурсу'],
['lp','Reduced cost','How much the objective coefficient of a zero variable must change before it becomes positive.','Скільки бракує, щоб почати'],
['lp','Infeasibility','No solution satisfies all constraints.','Обмеження суперечать'],
['lp','Unboundedness','The objective can improve without limit, almost always a modeling error.','Забуте обмеження'],
['models','Critical activity','An activity whose delay delays the whole project.','Shadow price 1'],
['models','Project crashing','Paying extra to shorten activities so the project meets a deadline.','Купити дні'],
['trees','Expected monetary value','The probability-weighted average of the payoffs of a decision.','Зважене середнє'],
['trees','Maximin criterion','Choose the decision with the best worst outcome.','Песиміст'],
['trees','EVPI','EMV with free perfect information minus EMV with no information.','Стеля ціни будь-якої інформації'],
['trees','EVSI','EMV with free sample information minus EMV without information.','Максимум за конкретний тест'],
['trees','Risk tolerance','The parameter R of exponential utility; the higher it is, the less risk averse you are.','Більше R — сміливіше'],
['sim','Simulation model','A model that explicitly includes uncertainty in one or more input variables.','Випадковий input'],
['sim','Flaw of averages','Plugging average inputs into a model does not give the average output.','Середнє бреше'],
];
