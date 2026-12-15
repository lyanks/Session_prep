window.PROBS = [
// ===== T1 Combinatorics & classical/geometric probability =====
{tp:"Combinatorics & classical probability", src:"Seminar 1, P1", t:"Highest rank of 5 cards",
q:String.raw`Arman is dealt 5 random cards from a standard 52-card deck; ranks are 1..13 (each rank has 4 cards). Let $R$ be the highest rank among his cards. Find $\mathbb P(R\le k)$ and $\mathbb P(R=10)$.`,
h:String.raw`Order doesn't matter, all $\binom{52}5$ hands are equally likely. $\{R\le k\}$ = all 5 cards among the $4k$ cards of ranks $\le k$.`,
s:String.raw`Classical probability with $|\Omega|=\binom{52}{5}$.
$\mathbb P(R\le k)=p_k=\dfrac{\binom{4k}{5}}{\binom{52}{5}}$.
$\{R=10\}=\{R\le10\}\setminus\{R\le9\}$, so $\mathbb P(R=10)=p_{10}-p_9=\dfrac{\binom{40}5-\binom{36}5}{\binom{52}5}$.
Directly: choose $j\ge1$ tens (out of 4) and $5-j$ cards among the 36 lower ones: $\sum_{j=1}^4\binom4j\binom{36}{5-j}=\binom{40}5-\binom{36}5$ — same.`,
a:String.raw`$\mathbb P(R=10)=\frac{\binom{40}5-\binom{36}5}{\binom{52}5}\approx0.108$`},
{tp:"Combinatorics & classical probability", src:"Seminar 1, P2", t:"Seating in a row and in a circle",
q:String.raw`Anna, Ben, Charlie, Diane and 8 other students (12 in total) are seated randomly in a row. Find the probability that Anna sits (a) next to Ben; (b) next to neither Charlie nor Diane. (c) Repeat (a) for a round table.`,
h:String.raw`Use a reduced sample space: only the positions of Anna and the relevant people matter.`,
s:String.raw`(a) Positions of Anna and Ben: $12\cdot11$ ordered pairs equally likely; adjacent pairs: $2\cdot11$. $\mathbb P=\frac{22}{132}=\frac16$.
(b) Condition on Anna's seat. End seat (prob $\frac2{12}$): one neighbour, $\mathbb P(\text{neighbour}\notin\{C,D\})=\frac{9}{11}$. Inner seat (prob $\frac{10}{12}$): two neighbours chosen from 11 others, $\mathbb P=\frac{\binom92}{\binom{11}2}=\frac{36}{55}$.
Total: $\frac2{12}\cdot\frac9{11}+\frac{10}{12}\cdot\frac{36}{55}=\frac{3}{22}+\frac{6}{11}=\frac{15}{22}$.
(c) Circle: fix Anna; Ben is equally likely in any of the other 11 seats, 2 are adjacent: $\frac2{11}$.`,
a:String.raw`(a) $1/6$; (b) $15/22$; (c) $2/11$`},
{tp:"Combinatorics & classical probability", src:"Seminar 1, P3", t:"Each poker player gets an ace",
q:String.raw`Four players are dealt 5 cards each from a shuffled 52-card deck. Find the probability that each player gets exactly one ace.`,
h:String.raw`Think of the deck: the first 5 cards go to player 1, next 5 to player 2, etc. Only the positions of the 4 aces matter.`,
s:String.raw`Positions of the 4 aces: $\binom{52}4$ equally likely sets. Favourable: one ace in each of the four blocks of 5 positions: $5^4$ ways.
$\mathbb P=\dfrac{5^4}{\binom{52}4}=\dfrac{625}{270725}$.`,
a:String.raw`$\frac{625}{270725}\approx0.0023$`},
{tp:"Combinatorics & classical probability", src:"Seminar 1, P5", t:"Candies and multinomial teams",
q:String.raw`(a) Candies come in 6 colours; how many colour combinations of 10 candies are possible? (b) In how many ways can 21 students form teams of sizes 8, 7, 6 for three different projects? (c) If teams are formed randomly, what is the probability that Alice and Bob are in different teams?`,
h:String.raw`(a) Combinations with repetition (stars and bars). (b) Multinomial coefficient. (c) Complement: same team.`,
s:String.raw`(a) Solutions of $x_1+\dots+x_6=10$, $x_i\ge0$: $\binom{10+5}{5}=\binom{15}5=3003$.
(b) $\dfrac{21!}{8!\,7!\,6!}$.
(c) Given Alice's team, Bob is uniformly placed among the remaining 20 spots. $\mathbb P(\text{same})=\frac8{21}\cdot\frac7{20}+\frac7{21}\cdot\frac6{20}+\frac6{21}\cdot\frac5{20}=\frac{56+42+30}{420}=\frac{32}{105}$.
$\mathbb P(\text{different})=1-\frac{32}{105}=\frac{73}{105}$.`,
a:String.raw`(a) 3003; (b) $\frac{21!}{8!7!6!}$; (c) $73/105\approx0.695$`},
{tp:"Combinatorics & classical probability", src:"Seminar 1, P6", t:"Two random points in [0,1]",
q:String.raw`$x,y$ are independent $U(0,1)$. Find the probability that (a) $|x-y|\le0.5$; (b) the point $0.5$ lies between $x$ and $y$; (c) the midpoint $\frac{x+y}2\le\frac12$; (d) $x$ is closer to 1 than to $y$.`,
h:String.raw`Geometric probability in the unit square: probability = area.`,
s:String.raw`Sample space: unit square, uniform measure, so $\mathbb P$ = area.
(a) Complement: two corner triangles $|x-y|>\frac12$ with legs $\frac12$: area $2\cdot\frac18=\frac14$. Answer $\frac34$.
(b) $x<\frac12<y$ or $y<\frac12<x$: two squares $\frac14$ each: $\frac12$.
(c) $x+y\le1$: triangle of area $\frac12$.
(d) $1-x<|x-y|$. If $y<x$: $1-x<x-y\iff y<2x-1$: area $\int_{1/2}^1(2x-1)dx=\frac14$. If $y>x$: $1-x<y-x\iff y>1$: impossible. Answer $\frac14$.`,
a:String.raw`(a) 3/4; (b) 1/2; (c) 1/2; (d) 1/4`},
{tp:"Combinatorics & classical probability", src:"Colloquium I, P15", t:"Integer solutions of an inequality",
q:String.raw`How many solutions in non-negative integers does $x_1+x_2+\dots+x_{10}\le77$ have?`,
h:String.raw`Add a slack variable $x_{11}\ge0$ to turn the inequality into an equation.`,
s:String.raw`$x_1+\dots+x_{10}+x_{11}=77$ with all $x_i\ge0$: stars and bars with 11 variables: $\binom{77+10}{10}=\binom{87}{10}$.`,
a:String.raw`$\binom{87}{10}$`},
// ===== T2 Axioms, inclusion-exclusion =====
{tp:"Axioms & inclusion-exclusion", src:"Seminar 2, P2", t:"Programming languages (counting with I-E)",
q:String.raw`Among 100 freshmen, 24 know Python, 22 Java, 14 C++; 12 know Python and Java, 6 Python and C++, 4 Java and C++, 2 know all three. A freshman is chosen at random. Find the probability that he/she knows (a) none of the languages; (b) exactly two.`,
h:String.raw`$|P\cup J\cup C|=|P|+|J|+|C|-|PJ|-|PC|-|JC|+|PJC|$.`,
s:String.raw`(a) $|P\cup J\cup C|=24+22+14-12-6-4+2=40$, so 60 know none: $\mathbb P=0.6$.
(b) Exactly two: $(|PJ|-2)+(|PC|-2)+(|JC|-2)=10+4+2=16$: $\mathbb P=0.16$.`,
a:String.raw`(a) 0.6; (b) 0.16`},
{tp:"Axioms & inclusion-exclusion", src:"Seminar 2, P5", t:"Surjections & coupon collector",
q:String.raw`(a) 8 problems are assigned to 5 students so that each student gets at least one. How many assignments? (b) A fair die is rolled until all 6 values appear. Find the probability that more than 10 rolls are needed.`,
h:String.raw`Let $E_j$ = "student $j$ gets nothing" / "value $j$ hasn't appeared in 10 rolls"; use inclusion-exclusion for $\cup E_j$.`,
s:String.raw`(a) All assignments: $5^8$. $|E_{j_1}\cdots E_{j_k}|=(5-k)^8$. Good ones: $\sum_{k=0}^5(-1)^k\binom5k(5-k)^8=390625-5\cdot65536+10\cdot6561-10\cdot256+5=126000$.
(b) More than 10 rolls ⇔ after 10 rolls some value is missing: $\mathbb P(\cup E_j)=\sum_{k=1}^{5}(-1)^{k+1}\binom6k\big(1-\frac k6\big)^{10}$.`,
a:String.raw`(a) 126000; (b) $\sum_{k=1}^5(-1)^{k+1}\binom6k(1-\frac k6)^{10}\approx0.728$`},
{tp:"Axioms & inclusion-exclusion", src:"Colloquium I, P13–14", t:"Derangements and matches",
q:String.raw`$n$ men take off their hats, hats are mixed and each man picks one at random. Find (a) the probability of no matches; (b) the probability of exactly $k$ matches; (c) the limits as $n\to\infty$.`,
h:String.raw`$A_i$ = "man $i$ gets his hat": $\mathbb P(A_{i_1}\cdots A_{i_k})=\frac{(n-k)!}{n!}$.`,
s:String.raw`(a) $\mathbb P(\cup A_i)=\sum_{k=1}^n(-1)^{k+1}\binom nk\frac{(n-k)!}{n!}=\sum_{k=1}^n\frac{(-1)^{k+1}}{k!}$, so $\mathbb P(\text{no match})=\sum_{k=0}^n\frac{(-1)^k}{k!}$.
(b) Choose the $k$ who match ($\binom nk$), the rest form a derangement of $n-k$: $D_{n-k}=(n-k)!\sum_{j=0}^{n-k}\frac{(-1)^j}{j!}$. Divide by $n!$: $\frac1{k!}\sum_{j=0}^{n-k}\frac{(-1)^j}{j!}$.
(c) $e^{-1}\approx0.368$ and $\frac{e^{-1}}{k!}$ — the number of matches is approximately Poisson(1).`,
a:String.raw`(a) $\sum_{k=0}^n\frac{(-1)^k}{k!}\to e^{-1}$; (b) $\frac1{k!}\sum_{j=0}^{n-k}\frac{(-1)^j}{j!}\to\frac{e^{-1}}{k!}$`},
{tp:"Axioms & inclusion-exclusion", src:"Seminar 2, P11", t:"Newspapers",
q:String.raw`Town of 100,000: 10% read I, 30% II, 5% III, 8% I&II, 2% I&III, 4% II&III, 1% all three. Find the number of people who read (a) exactly one paper; (b) at least two; (c) none; (d) at least one morning paper (I or III) plus the evening paper II.`,
h:String.raw`Draw the Venn diagram and fill it from the centre outwards.`,
s:String.raw`Regions (in %): all three 1; I&II only 7; I&III only 1; II&III only 3; I only $10-7-1-1=1$; II only $30-7-3-1=19$; III only $5-1-3-1=0$.
(a) $1+19+0=20\%$ → 20,000. (b) $7+1+3+1=12\%$ → 12,000. (c) union $=32\%$, none 68,000.
(d) $|II\cap(I\cup III)|=|I\,II|+|II\,III|-|I\,II\,III|=8+4-1=11\%$ → 11,000.`,
a:String.raw`(a) 20,000; (b) 12,000; (c) 68,000; (d) 11,000`},
{tp:"Axioms & inclusion-exclusion", src:"Seminar 2, P3", t:"NoRed game (series)",
q:String.raw`A die has 1 red, 2 green and 3 blue faces. It is rolled until a green or blue face appears; Gloria wins if green comes first. Find the probability that Gloria wins.`,
h:String.raw`$G_n$ = "first $n-1$ rolls red, $n$-th green" are disjoint.`,
s:String.raw`$\mathbb P(G_n)=\big(\frac16\big)^{n-1}\frac26$. $\mathbb P(G)=\sum_{n\ge1}\frac13\big(\frac16\big)^{n-1}=\frac{1/3}{1-1/6}=\frac25$.
Shortcut: red rolls are irrelevant; condition on "not red": $\frac{2/6}{5/6}=\frac25$.`,
a:String.raw`$2/5$`},
{tp:"Axioms & inclusion-exclusion", src:"Seminar 2, P10", t:"Bounds with disjoint/independent events",
q:String.raw`$A$ and $B$ are disjoint, $B$ and $C$ independent, $\mathbb P(A)=0.3$, $\mathbb P(B)=0.4$, $\mathbb P(C)=0.5$. Find the minimal possible probability that (a) at least one of $A,B,C$ occurs; (b) all three occur.`,
h:String.raw`$\mathbb P(BC)=0.2$ is fixed. $\mathbb P(A\cup B\cup C)=\mathbb P(A\cup B)+\mathbb P(C)-\mathbb P(C\cap(A\cup B))$.`,
s:String.raw`(b) $ABC\subseteq AB=\varnothing$, so $\mathbb P(ABC)=0$ always.
(a) $\mathbb P(A\cup B)=0.7$. $\mathbb P(C\cap(A\cup B))=\mathbb P(AC)+\mathbb P(BC)=\mathbb P(AC)+0.2$, and $\mathbb P(AC)\le\min(0.3,\ \mathbb P(C\setminus B)=0.3)=0.3$. So $\mathbb P(\cup)\ge0.7+0.5-0.5=0.7$, attained when $C\setminus B=A$, i.e. $C=A\cup(\text{half of }B)$ in measure.`,
a:String.raw`(a) 0.7; (b) 0`},
// ===== T3 Conditional probability & Bayes =====
{tp:"Conditional probability & Bayes", src:"Seminar 3, P2", t:"Fair coin vs two-headed coin",
q:String.raw`A gambler picks at random a fair coin or a two-headed coin and flips it. (a) It shows heads; what is the probability that the coin is fair? (b) Same after two heads; (c) after three heads. (d) Are the events "H on 1st toss" and "H on 2nd toss" independent?`,
h:String.raw`Bayes with prior $\frac12,\frac12$; $\mathbb P(k\text{ heads}\mid\text{fair})=2^{-k}$.`,
s:String.raw`$\mathbb P(\text{fair}\mid k\text{ H})=\dfrac{\frac12 2^{-k}}{\frac122^{-k}+\frac12}=\dfrac{1}{1+2^k}$: (a) $\frac13$, (b) $\frac15$, (c) $\frac19$.
(d) $\mathbb P(E_1)=\mathbb P(E_2)=\frac12\cdot\frac12+\frac12=\frac34$; $\mathbb P(E_1E_2)=\frac12\cdot\frac14+\frac12=\frac58\ne\frac9{16}$ — dependent (conditionally independent given the coin).`,
a:String.raw`(a) 1/3; (b) 1/5; (c) 1/9; (d) no`},
{tp:"Conditional probability & Bayes", src:"Seminar 3, P3", t:"Hit-and-run cab",
q:String.raw`85% of cabs are Green, 15% Blue. A witness identifies the cab as Blue; he identifies each colour correctly 80% of the time. What is the probability that the cab was Blue?`,
h:String.raw`Bayes: prior 0.15, likelihoods 0.8 and 0.2.`,
s:String.raw`$\mathbb P(B\mid\text{"B"})=\dfrac{0.8\cdot0.15}{0.8\cdot0.15+0.2\cdot0.85}=\dfrac{0.12}{0.29}\approx0.414$. Despite the reliable witness, Green is still more likely (base-rate effect).`,
a:String.raw`$12/29\approx0.414$`},
{tp:"Conditional probability & Bayes", src:"Seminar 3, P5", t:"Five coins",
q:String.raw`Five coins: one double-headed, two double-tailed, two normal. A coin is picked at random and tossed. (a) Probability that the lower face is a head? (b) The upper face shows heads; probability that the lower face is a head? (c) The same coin is tossed again; probability that the lower face is a head?`,
h:String.raw`List (coin, upper face) outcomes. In (c), first update the probabilities of the coins.`,
s:String.raw`(a) Lower H: double-headed ($\frac15$) or normal showing T ($\frac25\cdot\frac12$): $\frac15+\frac15=\frac25$.
(b) $\mathbb P(\text{upper H})=\frac15+\frac25\cdot\frac12=\frac25$; both faces H only for double-headed: $\frac{1/5}{2/5}=\frac12$.
(c) Posterior: DH $\frac12$, normal $\frac12$. New toss lower H: $\frac12\cdot1+\frac12\cdot\frac12=\frac34$.`,
a:String.raw`(a) 2/5; (b) 1/2; (c) 3/4`},
{tp:"Conditional probability & Bayes", src:"Seminar 3, P6", t:"Tennis deuce",
q:String.raw`Alice wins each point with probability $p$ (independently), $q=1-p$. At deuce, the game is won by the first to lead by two points. Find the probability that Alice wins.`,
h:String.raw`Condition on the next two points: AA, BB, or mixed (back to deuce).`,
s:String.raw`Let $x$ = P(Alice wins from deuce). $x=p^2\cdot1+q^2\cdot0+2pq\cdot x$ ⇒ $x(1-2pq)=p^2$, and $1-2pq=p^2+q^2$.
$x=\dfrac{p^2}{p^2+q^2}$.
Variant "two points in a row": let $x_0$ = from deuce, $x_A$ = after Alice won last point, $x_B$ after Bob. $x_A=p+qx_B$, $x_B=px_A$, $x_0=px_A+qx_B$. Then $x_A=\frac{p}{1-pq}$, $x_0=\frac{p^2(1+q)}{1-pq}$.`,
a:String.raw`$\frac{p^2}{p^2+q^2}$`},
{tp:"Conditional probability & Bayes", src:"Seminar 3, P7", t:"Lost plane",
q:String.raw`A plane crashed in region $R_i$ w.p. $\frac13$ each. Search in $R_i$ finds the plane (if there) w.p. $p_1=0.6$, $p_2=0.7$, $p_3=0.5$. The search in region 1 was unsuccessful. Find the posterior probabilities of the regions.`,
h:String.raw`$\mathbb P(\text{fail}\mid R_1)=0.4$, $\mathbb P(\text{fail}\mid R_2)=\mathbb P(\text{fail}\mid R_3)=1$.`,
s:String.raw`$\mathbb P(\text{fail})=\frac13(0.4+1+1)=0.8$.
$\mathbb P(R_1\mid\text{fail})=\frac{0.4/3}{0.8}=\frac16$, $\mathbb P(R_2\mid\text{fail})=\mathbb P(R_3\mid\text{fail})=\frac{1/3}{0.8}=\frac5{12}$.`,
a:String.raw`$1/6,\ 5/12,\ 5/12$`},
{tp:"Conditional probability & Bayes", src:"Seminar 3, P8", t:"Archer in the wind",
q:String.raw`An archer hits w.p. 0.4 when windy and 0.7 otherwise; a gust happens w.p. 0.3 independently on each shot. Find (a) $\mathbb P$(wind and hit); (b) $\mathbb P$(hit on first shot); (c) $\mathbb P$(exactly one hit in two shots); (d) $\mathbb P$(no wind | missed).`,
h:String.raw`Total probability; shots are independent with hit probability 0.61.`,
s:String.raw`(a) $0.3\cdot0.4=0.12$. (b) $0.12+0.7\cdot0.7=0.61$. (c) $2\cdot0.61\cdot0.39=0.4758$.
(d) $\mathbb P(\text{miss})=0.39$, $\mathbb P(\text{no wind},\text{miss})=0.7\cdot0.3=0.21$: $\frac{0.21}{0.39}=\frac7{13}\approx0.538$.`,
a:String.raw`(a) 0.12; (b) 0.61; (c) 0.4758; (d) 7/13`},
{tp:"Conditional probability & Bayes", src:"Colloquium I, P4", t:"Green T-shirts",
q:String.raw`A store has 4 green, 3 purple, 3 grey T-shirts. Alice picks one at random, then Bob picks one of the rest. $A$ = Alice's is green, $B$ = Bob's is green. Find $\mathbb P(A)$, $\mathbb P(A\mid B)$; are $A,B$ independent? Find $\mathbb P(A\cup B)$, $\mathbb P$(different colours), $\mathbb P$(green | same colour).`,
h:String.raw`By symmetry $\mathbb P(B)=\mathbb P(A)$. Ordered pairs: $10\cdot9=90$.`,
s:String.raw`$\mathbb P(A)=\frac4{10}=\frac25$; $\mathbb P(A\mid B)=\frac39=\frac13$ (given Bob has a green one, Alice's is a random one of the other 9). Since $\frac13\ne\frac25$ — dependent.
$\mathbb P(A\cup B)=1-\frac6{10}\cdot\frac59=\frac23$.
Same colour: $\frac{4\cdot3+3\cdot2+3\cdot2}{90}=\frac{24}{90}$; different: $\frac{66}{90}=\frac{11}{15}$.
Green given same: $\frac{12}{24}=\frac12$.`,
a:String.raw`$2/5$, $1/3$, dependent, $2/3$, $11/15$, $1/2$`},
{tp:"Conditional probability & Bayes", src:"Seminar 3, P10", t:"Oscar's lost dog",
q:String.raw`The dog is in forest A w.p. 0.4, B w.p. 0.6. A day's search finds it (if it's there) w.p. 0.25 in A and 0.15 in B. (a) Where to search on day 1? (b) Searched A, not found: $\mathbb P$(dog in A)? (c) Forest chosen by a fair coin, dog found on day 1: $\mathbb P$(searched A)?`,
h:String.raw`Compare $0.4\cdot0.25$ and $0.6\cdot0.15$. Bayes for (b), (c).`,
s:String.raw`(a) A: $0.1$; B: $0.09$ ⇒ search A.
(b) $\mathbb P(A\mid\text{not found in A})=\frac{0.4\cdot0.75}{0.4\cdot0.75+0.6}=\frac{0.3}{0.9}=\frac13$.
(c) $\mathbb P(\text{found})=\frac12(0.1)+\frac12(0.09)=0.095$; $\mathbb P(\text{A}\mid\text{found})=\frac{0.05}{0.095}=\frac{10}{19}$.`,
a:String.raw`(a) A; (b) 1/3; (c) 10/19`},
// ===== T4 Discrete r.v. =====
{tp:"Discrete random variables", src:"Seminar 4, P1", t:"Max and min of two dice",
q:String.raw`A fair die is rolled twice; $X$ = max, $Y$ = min. Find the p.m.f.'s of $X$ and $Y$, the joint p.m.f., and decide whether $X,Y$ are independent.`,
h:String.raw`$\mathbb P(X\le j)=(j/6)^2$.`,
s:String.raw`$p_X(j)=\big(\frac j6\big)^2-\big(\frac{j-1}6\big)^2=\frac{2j-1}{36}$. $\mathbb P(Y\ge j)=\big(\frac{7-j}6\big)^2$ ⇒ $p_Y(j)=\frac{13-2j}{36}$; $p_X(j)=p_Y(7-j)$ by the symmetry $k\mapsto7-k$ (max ↔ min).
Joint: $p(x,y)=\frac2{36}$ if $y<x$, $\frac1{36}$ if $y=x$, $0$ if $y>x$.
Dependent: $p(1,6)=0$ while $p_X(1)p_Y(6)=\frac1{36}\cdot\frac1{36}>0$.`,
a:String.raw`$p_X(j)=\frac{2j-1}{36}$, $p_Y(j)=\frac{13-2j}{36}$; dependent`},
{tp:"Discrete random variables", src:"Seminar 4, P2", t:"Heads in first two, tails in last two",
q:String.raw`A fair coin is tossed 3 times. $X$ = heads in tosses 1–2, $Y$ = tails in tosses 2–3. Find the joint p.m.f., marginals, decide independence, and find $p_{X\mid Y}(\cdot\mid1)$.`,
h:String.raw`Enumerate the 8 outcomes.`,
s:String.raw`Outcomes → $(X,Y)$: HHH(2,0) HHT(2,1) HTH(1,1) HTT(1,2) THH(1,0) THT(1,1) TTH(0,1) TTT(0,2).
Joint (×1/8): $Y=0$: $X=0{:}0,\ 1{:}1,\ 2{:}1$; $Y=1$: $1,2,1$; $Y=2$: $1,1,0$.
Marginals: $X,Y\sim B(2,\frac12)$: $\frac14,\frac12,\frac14$.
Dependent: $p(0,0)=0\ne\frac1{16}$.
$p_{X\mid Y}(x\mid1)=\frac{p(x,1)}{1/2}$: $\frac14,\frac12,\frac14$ for $x=0,1,2$.`,
a:String.raw`Marginals $B(2,1/2)$; dependent; $X\mid Y=1$: $(1/4,1/2,1/4)$`},
{tp:"Discrete random variables", src:"Seminar 4, P3", t:"Poisson cases in two cities",
q:String.raw`Daily cases $X\sim\mathcal P(10)$ (city A), $Y\sim\mathcal P(20)$ (city B), independent. (a) Show $X+Y\sim\mathcal P(30)$. (b) Given $X+Y=30$, find $\mathbb P(X=k)$.`,
h:String.raw`Convolution or p.g.f.; then $\mathbb P(X=k\mid X+Y=n)=\frac{\mathbb P(X=k)\mathbb P(Y=n-k)}{\mathbb P(X+Y=n)}$.`,
s:String.raw`(a) $\mathbb P(X+Y=n)=\sum_k e^{-10}\frac{10^k}{k!}e^{-20}\frac{20^{n-k}}{(n-k)!}=\frac{e^{-30}}{n!}\sum_k\binom nk10^k20^{n-k}=e^{-30}\frac{30^n}{n!}$. (Or $G=e^{10(s-1)}e^{20(s-1)}$.)
(b) $\dfrac{e^{-10}\frac{10^k}{k!}e^{-20}\frac{20^{30-k}}{(30-k)!}}{e^{-30}\frac{30^{30}}{30!}}=\binom{30}k\big(\tfrac13\big)^k\big(\tfrac23\big)^{30-k}$ — binomial $B(30,\frac13)$.`,
a:String.raw`$X\mid X+Y=30\sim B(30,1/3)$`},
{tp:"Discrete random variables", src:"Seminar 4, P4", t:"Repetition code over a noisy channel",
q:String.raw`Each digit is flipped w.p. 0.2 independently. Each bit is sent 5 times and decoded by majority. A message has $n$ bits. Find (a) $\mathbb P$(message decoded wrongly); (b) $\mathbb P$(at most two bits wrong).`,
h:String.raw`A bit is wrong if at least 3 of its 5 copies are flipped: $B(5,0.2)$.`,
s:String.raw`$p_e=\mathbb P(B(5,0.2)\ge3)=10(0.2)^3(0.8)^2+5(0.2)^4(0.8)+(0.2)^5=0.05792$.
Number of wrong bits $W\sim B(n,p_e)$ (independence of bits).
(a) $1-(1-p_e)^n$. (b) $\sum_{k=0}^2\binom nk p_e^k(1-p_e)^{n-k}$.`,
a:String.raw`$p_e=0.05792$; (a) $1-0.94208^n$`},
{tp:"Discrete random variables", src:"Seminar 4, P6", t:"Random coin: mixture of binomials",
q:String.raw`Coin A shows heads w.p. 0.4, coin B w.p. 0.6. One coin is chosen at random and flipped 10 times; $X$ = number of heads. (a) Is $X$ binomial? (b) p.m.f. of $X$; (c) $\mathbb P(\text{coin A}\mid X=k)$; for which $k$ is it $>0.5$?`,
h:String.raw`Total probability over the coin; Bayes.`,
s:String.raw`(b) $\mathbb P(X=k)=\frac12\binom{10}k\big(0.4^k0.6^{10-k}+0.6^k0.4^{10-k}\big)$. (a) Not binomial: it is a mixture (e.g. variance $>10\cdot0.5\cdot0.5$).
(c) $\mathbb P(A\mid X=k)=\dfrac{0.4^k0.6^{10-k}}{0.4^k0.6^{10-k}+0.6^k0.4^{10-k}}=\dfrac{1}{1+(1.5)^{2k-10}}$, which is $>\frac12$ iff $2k-10<0$, i.e. $k\le4$.`,
a:String.raw`$\mathbb P(A\mid X=k)=\frac1{1+1.5^{2k-10}}$, $>0.5$ for $k\le4$`},
{tp:"Discrete random variables", src:"Seminar 4, P7", t:"Given 6 heads in 10 tosses",
q:String.raw`A coin with $\mathbb P(H)=p$ is flipped 10 times; there were 6 heads in total. Find the conditional probability that the first 3 outcomes are (a) HTT; (b) contain exactly $k$ heads.`,
h:String.raw`Given the total, all $\binom{10}6$ arrangements are equally likely (p cancels).`,
s:String.raw`(a) $\frac{p^6q^4\cdot\binom75\,/\,(p^6q^4)}{\binom{10}6}$: HTT fixed, the remaining 7 tosses contain 5 heads: $\frac{\binom75}{\binom{10}6}=\frac{21}{210}=\frac1{10}$.
(b) Hypergeometric: $\dfrac{\binom3k\binom7{6-k}}{\binom{10}6}$, $k=0..3$: $\frac{7}{210},\frac{63}{210},\frac{105}{210},\frac{35}{210}$.`,
a:String.raw`(a) 1/10; (b) $\binom3k\binom7{6-k}/\binom{10}6$`},
{tp:"Discrete random variables", src:"Seminar 4, P11", t:"Accidents on a highway",
q:String.raw`Daily number of accidents $X\sim\mathcal P(3)$. Find (a) $\mathbb P(X\ge3)$; (b) the same given that at least one accident has already occurred.`,
h:String.raw`Complement. For (b) condition on $X\ge1$.`,
s:String.raw`(a) $1-e^{-3}(1+3+\frac92)=1-8.5e^{-3}\approx0.577$.
(b) $\mathbb P(X\ge3\mid X\ge1)=\frac{0.577}{1-e^{-3}}\approx0.607$. (If "one accident occurred" is modeled via a Poisson process — the rest of the day is $\mathcal P(\cdot)$ for the remaining time — memorylessness gives a different model; state your assumption.)`,
a:String.raw`(a) $\approx0.577$; (b) $\approx0.607$`},
// ===== T5 Expectation, variance, pgf =====
{tp:"Expectation, variance, p.g.f.", src:"Seminar 5, P1", t:"Linearity drills",
q:String.raw`$\mathbb EX=1$, $\mathbb EY=-1$, $\operatorname{Var}X=4$, $\operatorname{Var}Y=3$. Find (a) $\mathbb E(3X^2-5X)$; (b) $\mathbb E((-4-Y)Y)$. With $\mathbb EX=2$, $\mathbb EX^2=5$, $\mathbb EY=-1$, $\mathbb EY^2=4$: (c) $\operatorname{Var}(\pi+3Y)$; (d) $\mathbb E((5-X)Y)$ assuming independence.`,
h:String.raw`$\mathbb EX^2=\operatorname{Var}X+(\mathbb EX)^2$.`,
s:String.raw`(a) $\mathbb EX^2=5$: $15-5=10$.
(b) $\mathbb EY^2=4$: $-4(-1)-4=0$.
(c) $\operatorname{Var}Y=4-1=3$: $9\cdot3=27$.
(d) $5\mathbb EY-\mathbb EX\mathbb EY=-5+2=-3$ (needs independence or $\operatorname{Cov}=0$).`,
a:String.raw`(a) 10; (b) 0; (c) 27; (d) −3`},
{tp:"Expectation, variance, p.g.f.", src:"Seminar 5, P2", t:"Sampling without replacement",
q:String.raw`Balls 1..10, two drawn without replacement: $X_1,X_2$. Find $\mathbb EX_1$, $\operatorname{Var}X_1$, $\operatorname{Cov}(X_1,X_2)$. Are they independent?`,
h:String.raw`$X_1+\dots+X_{10}=55$ if all balls were drawn: $\operatorname{Var}(\sum X_i)=0$.`,
s:String.raw`$X_1,X_2$ both uniform on 1..10 (symmetry). $\mathbb EX_1=5.5$, $\mathbb EX_1^2=\frac{385}{10}=38.5$, $\operatorname{Var}=38.5-30.25=8.25$.
Imagine drawing all 10: $0=\operatorname{Var}(\sum X_i)=10\cdot8.25+90c$ ⇒ $c=\operatorname{Cov}(X_1,X_2)=-\frac{8.25}{9}=-\frac{11}{12}$.
Negative as expected (a large first ball leaves smaller ones); dependent.`,
a:String.raw`$5.5$, $8.25$, $-11/12$; dependent`},
{tp:"Expectation, variance, p.g.f.", src:"Seminar 5, P3", t:"Toss until two equal in a row",
q:String.raw`A fair coin is tossed until two consecutive heads or two consecutive tails appear; $N$ = number of tosses. Find the p.m.f., $\mathbb EN$, $\operatorname{Var}N$. Also find $\mathbb EN_1$ where $N_1$ = tosses until HT first appears.`,
h:String.raw`After the first toss, each further toss ends the game w.p. 1/2.`,
s:String.raw`$N-1\sim G(\frac12)$: $\mathbb P(N=n)=\big(\frac12\big)^{n-1}$, $n\ge2$. $\mathbb EN=1+2=3$, $\operatorname{Var}N=\frac{1/2}{1/4}=2$.
$N_1$: wait for the first H ($G(\frac12)$), then for the first T after it ($G(\frac12)$): $N_1$ = sum of two independent $G(\frac12)$, $\mathbb P(N_1=n)=\frac{n-1}{2^n}$, $\mathbb EN_1=4$.`,
a:String.raw`$\mathbb P(N=n)=2^{1-n}$, $\mathbb EN=3$, $\operatorname{Var}N=2$; $\mathbb EN_1=4$`},
{tp:"Expectation, variance, p.g.f.", src:"Seminar 5, P5", t:"p.g.f. of geometric and compound sum",
q:String.raw`$X\sim G(p)$ on $\{1,2,\dots\}$. (a) Find $G_X(s)$. (b) Use it for $\mathbb EX$, $\mathbb EX(X-1)$, $\operatorname{Var}X$. (c) $N\sim\mathcal P(\lambda)$ independent of i.i.d. $X_i\sim G(p)$; find the p.g.f. of $S=X_1+\dots+X_N$.`,
h:String.raw`Geometric series; condition on $N=n$.`,
s:String.raw`(a) $G(s)=\sum_{k\ge1}q^{k-1}ps^k=\frac{ps}{1-qs}$.
(b) $G'(s)=\frac{p}{(1-qs)^2}$ ⇒ $\mathbb EX=\frac1p$. $G''(s)=\frac{2pq}{(1-qs)^3}$ ⇒ $\mathbb EX(X-1)=\frac{2q}{p^2}$. $\operatorname{Var}=\frac{2q}{p^2}+\frac1p-\frac1{p^2}=\frac{q}{p^2}$.
(c) $\mathbb E(s^S\mid N=n)=G_X(s)^n$ ⇒ $G_S(s)=\sum_n\mathbb P(N=n)G_X(s)^n=G_N(G_X(s))=\exp\Big(\lambda\big(\frac{ps}{1-qs}-1\big)\Big)$.`,
a:String.raw`$G_X=\frac{ps}{1-qs}$; $\mathbb E=1/p$, $\operatorname{Var}=q/p^2$; $G_S=e^{\lambda(\frac{ps}{1-qs}-1)}$`},
{tp:"Expectation, variance, p.g.f.", src:"Seminar 5, P7", t:"Library shelves (size-biased sampling)",
q:String.raw`Shelves hold 35, 20, 45, 60 books. Alice picks a random book; $X$ = number of books on its shelf. Bob picks a random shelf; $Y$ = number of books on it. Compare $\mathbb EX$ and $\mathbb EY$.`,
h:String.raw`$\mathbb P(X=n_i)=n_i/160$.`,
s:String.raw`$\mathbb EY=\frac{35+20+45+60}{4}=40$. $\mathbb EX=\sum\frac{n_i}{160}n_i=\frac{1225+400+2025+3600}{160}=\frac{7250}{160}\approx45.3$.
$\mathbb EX>\mathbb EY$: big shelves are more likely to be hit by a random book (size bias; in general $\mathbb EX=\mathbb EY^2/\mathbb EY\ge\mathbb EY$).`,
a:String.raw`$\mathbb EX\approx45.31>\mathbb EY=40$`},
{tp:"Expectation, variance, p.g.f.", src:"Seminar 5, P8", t:"Coupon collector (die)",
q:String.raw`How many rolls of a fair die are expected until every face has appeared?`,
h:String.raw`Split into stages: waiting time for the $k$-th new face is geometric.`,
s:String.raw`After $k-1$ distinct faces, a new one appears w.p. $\frac{7-k}6$: waiting time $G\big(\frac{7-k}6\big)$ with mean $\frac6{7-k}$.
$\mathbb E T=6\big(1+\frac12+\frac13+\frac14+\frac15+\frac16\big)=14.7$.`,
a:String.raw`$14.7$`},
{tp:"Expectation, variance, p.g.f.", src:"Seminar 5, P9", t:"Urn winnings",
q:String.raw`Two balls are drawn from 8 white, 4 black, 2 orange. Win \$2 per black, lose \$1 per white. Find the distribution, mean and variance of the winnings $X$.`,
h:String.raw`$\binom{14}2=91$ pairs.`,
s:String.raw`WW: $-2$, $\frac{28}{91}$; WO: $-1$, $\frac{16}{91}$; OO: $0$, $\frac1{91}$; WB: $1$, $\frac{32}{91}$; BO: $2$, $\frac8{91}$; BB: $4$, $\frac6{91}$.
$\mathbb EX=\frac{-56-16+32+16+24}{91}=0$ (also: $2\cdot2\cdot\frac4{14}-2\cdot\frac8{14}=0$).
$\mathbb EX^2=\frac{112+16+32+32+96}{91}=\frac{288}{91}$; $\operatorname{Var}X=\frac{288}{91}\approx3.165$.`,
a:String.raw`$\mathbb EX=0$, $\operatorname{Var}X=288/91\approx3.16$`},
{tp:"Expectation, variance, p.g.f.", src:"Seminar 5, P10", t:"Mean and variance of max of two dice",
q:String.raw`A fair die is rolled twice. Find $\mathbb E$ and $\operatorname{Var}$ of (a) the maximum; (b) the difference first minus second.`,
h:String.raw`$p(j)=\frac{2j-1}{36}$. For the difference use independence.`,
s:String.raw`(a) $\mathbb EX=\frac{\sum j(2j-1)}{36}=\frac{161}{36}\approx4.47$; $\mathbb EX^2=\frac{\sum j^2(2j-1)}{36}=\frac{791}{36}$; $\operatorname{Var}=\frac{791}{36}-\big(\frac{161}{36}\big)^2=\frac{2555}{1296}\approx1.97$.
(b) $\mathbb E(D_1-D_2)=0$, $\operatorname{Var}=2\cdot\frac{35}{12}=\frac{35}6$.
(min: $\mathbb E=7-\frac{161}{36}=\frac{91}{36}$, same variance.)`,
a:String.raw`(a) $161/36$, $2555/1296$; (b) $0$, $35/6$`},
{tp:"Expectation, variance, p.g.f.", src:"Seminar 5, P6", t:"Centipede shoes",
q:String.raw`A centipede has $m$ pairs of legs with shoes. Each shoe is lost w.p. $p$ independently. Given that $n$ shoes are left, what is the expected number of pairs of legs still fully shod?`,
h:String.raw`Indicators $I_k$ for each pair; given $N=n$, the set of remaining shoes is a uniform $n$-subset of $2m$.`,
s:String.raw`$\mathbb P(I_k=1\mid N=n)=\frac{\binom{2m-2}{n-2}}{\binom{2m}{n}}=\frac{n(n-1)}{2m(2m-1)}$.
$\mathbb E\big(\sum I_k\mid N=n\big)=m\cdot\frac{n(n-1)}{2m(2m-1)}=\frac{n(n-1)}{2(2m-1)}$ (does not depend on $p$).`,
a:String.raw`$\frac{n(n-1)}{2(2m-1)}$`}
];
