window.PROBS = window.PROBS.concat([
// ===================== MARKOV CHAINS =====================
{tp:"Markov chains", src:"Bertsekas–Tsitsiklis 6.1, 6.4, 6.14", t:"Up-to-date or behind: n-step, steady state, passage times",
q:String.raw`Each week Alice is up-to-date (state 1) or behind (state 2). $P=\begin{pmatrix}0.8&0.2\\0.6&0.4\end{pmatrix}$. (a) Find $r_{11}(2)$ and $r_{12}(2)$. (b) Steady-state probabilities. (c) If she is behind now, expected number of weeks until she is up-to-date. (d) Mean recurrence time of state 1.`,
h:String.raw`(c) First-passage equations: $t_1=0$, $t_2=1+p_{21}t_1+p_{22}t_2$. (d) $t_1^*=1+p_{11}t_1+p_{12}t_2$.`,
s:String.raw`(a) Chapman–Kolmogorov: $r_{11}(2)=0.8\cdot0.8+0.2\cdot0.6=0.76$, $r_{12}(2)=0.24$.
(b) Balance: $\pi_1=0.8\pi_1+0.6\pi_2$ ⇒ $0.2\pi_1=0.6\pi_2$ ⇒ $\pi_1=3\pi_2$; with $\pi_1+\pi_2=1$: $\pi=(\frac34,\frac14)$. Single recurrent class, aperiodic ($p_{11}>0$) ⇒ $r_{ij}(n)\to\pi_j$.
(c) $t_2=1+0.4t_2$ ⇒ $t_2=\frac1{0.6}=\frac53$ weeks.
(d) $t_1^*=1+0.8\cdot0+0.2\cdot\frac53=\frac43$ — equals $1/\pi_1$, as it should.`,
a:String.raw`$0.76$; $\pi=(3/4,1/4)$; $5/3$; $4/3=1/\pi_1$`},
{tp:"Markov chains", src:"Bertsekas–Tsitsiklis 6.2, 6.13", t:"Spiders and fly",
q:String.raw`A fly moves on positions $1..4$: left w.p. 0.3, right w.p. 0.3, stays w.p. 0.4. Spiders sit at 1 and 4 (capture = absorption). (a) Write $P$ and classify the states. (b) Starting at 2, probability of being caught at 4. (c) Expected time until capture from 2.`,
h:String.raw`Absorption equations $a_i=\sum_jp_{ij}a_j$; time equations $\mu_i=1+\sum_jp_{ij}\mu_j$ for transient $i$.`,
s:String.raw`(a) Rows: $1:(1,0,0,0)$; $2:(0.3,0.4,0.3,0)$; $3:(0,0.3,0.4,0.3)$; $4:(0,0,0,1)$. States 1 and 4 absorbing (recurrent), 2 and 3 transient.
(b) $a_2=0.4a_2+0.3a_3$, $a_3=0.3a_2+0.4a_3+0.3$. By symmetry $a_3=1-a_2$: $0.6a_2=0.3(1-a_2)$ ⇒ $a_2=\frac13$, $a_3=\frac23$.
(c) $\mu_2=1+0.4\mu_2+0.3\mu_3$, $\mu_3=1+0.3\mu_2+0.4\mu_3$; symmetry $\mu_2=\mu_3=\mu$: $\mu=1+0.7\mu$ ⇒ $\mu=\frac{10}3$.`,
a:String.raw`$a_2=1/3$; $\mu_2=10/3$`},
{tp:"Markov chains", src:"Bertsekas–Tsitsiklis 6.11", t:"Entering a recurrent class",
q:String.raw`States 1–5. State 1 is absorbing; $\{4,5\}$ is a closed recurrent class. From 2: to 1 w.p. 0.2, stays 0.3, to 3 w.p. 0.4, to 4 w.p. 0.1. From 3: to 2 w.p. 0.2, to 4 w.p. 0.8. Find the probabilities $a_2,a_3$ of eventually entering $\{4,5\}$.`,
h:String.raw`Lump $\{4,5\}$ into one absorbing state 6 — transitions inside the class are irrelevant. $a_1=0$, $a_6=1$.`,
s:String.raw`$a_2=0.2\cdot0+0.3a_2+0.4a_3+0.1\cdot1$, $a_3=0.2a_2+0.8$.
Substitute: $0.7a_2=0.4(0.2a_2+0.8)+0.1=0.08a_2+0.42$ ⇒ $0.62a_2=0.42$ ⇒ $a_2=\frac{21}{31}$.
$a_3=0.2\cdot\frac{21}{31}+0.8=\frac{29}{31}$.
Classification: 1 and $\{4,5\}$ recurrent; 2, 3 transient. The limit of $r_{ij}(n)$ depends on the start (two recurrent classes) — no unique steady state.`,
a:String.raw`$a_2=21/31$, $a_3=29/31$`},
{tp:"Markov chains", src:"Seminar 14, P3", t:"Urn game: who gets three white balls",
q:String.raw`3 white and 3 black balls; Alice and Bob have 3 each. Each step both pick a random ball from their urn and swap. $X_n$ = white balls in Alice's urn; Alice wins at $X_n=3$, Bob at $X_n=0$. (a) Transition matrix and classification. (b) $\mathbb P(\text{Alice wins})$ from $X_0=1,2$. (c) Expected duration of the game.`,
h:String.raw`Same transitions as the Bernoulli–Laplace chain, but 0 and 3 are now absorbing. Use symmetry $a_2=1-a_1$.`,
s:String.raw`(a) From $i\in\{1,2\}$: $p_{i,i-1}=\frac{i^2}9$, $p_{i,i+1}=\frac{(3-i)^2}9$, $p_{ii}=\frac{2i(3-i)}9$. Rows: $0:(1,0,0,0)$; $1:(\frac19,\frac49,\frac49,0)$; $2:(0,\frac49,\frac49,\frac19)$; $3:(0,0,0,1)$. States 0, 3 absorbing; 1, 2 transient. Limiting distribution depends on the start: $(1-a_k,0,0,a_k)$.
(b) $a_1=\frac49a_1+\frac49a_2$, with $a_2=1-a_1$: $\frac59a_1=\frac49(1-a_1)$ ⇒ $a_1=\frac49$, $a_2=\frac59$ ($a_0=0$, $a_3=1$).
(c) $m_1=1+\frac49m_1+\frac49m_2$; symmetry $m_1=m_2=m$: $m=1+\frac89m$ ⇒ $m=9$ steps.`,
a:String.raw`$a_1=4/9$, $a_2=5/9$; 9 steps`},
{tp:"Markov chains", src:"Seminar 14, P5–6", t:"Umbrellas: first days and how many to buy",
q:String.raw`Arman has $n$ umbrellas; it rains w.p. $p$ on each trip. State = umbrellas at his current location. (a) $n=2$, start in $S_2$: distribution after 1 and 2 trips. (b) Probability he gets wet on the first day (2 trips). (c) Long-run probability of getting wet on a trip, for general $n$. (d) For $p=\frac12$, how many umbrellas make it $<0.1$?`,
h:String.raw`General $n$: $\pi_0=\frac{q}{n+q}$, $\pi_1=\dots=\pi_n=\frac1{n+q}$.`,
s:String.raw`(a) Rows ($n=2$): $0\to2$ (1); $1\to1$ ($q$), $1\to2$ ($p$); $2\to1$ ($p$), $2\to0$ ($q$). From $(0,0,1)$: after 1 trip $(q,p,0)$; after 2: $q\cdot(0,0,1)+p\cdot(0,q,p)=(0,\ pq,\ q+p^2)$.
(b) Trip 1 starts with 2 umbrellas — never wet. He is in $S_0$ at the start of trip 2 w.p. $q$ (no rain on trip 1), then gets wet if it rains: $pq$.
(c) Balance: $\pi_0=q\pi_n$, and all other $\pi_i$ equal ⇒ $\pi_0=\frac{q}{n+q}$. Wet on a trip $=p\pi_0=\frac{pq}{n+q}$.
(d) $\frac{0.25}{n+0.5}<0.1$ ⇔ $n>2$: $n=2$ gives exactly $0.1$, so $n=3$ ($\approx0.071$).`,
a:String.raw`$(0,pq,q+p^2)$; $pq$; $\frac{pq}{n+q}$; $n=3$`},
{tp:"Markov chains", src:"Bertsekas–Tsitsiklis 6.7, 6.10", t:"Machine breakdowns and a small buffer",
q:String.raw`(a) A working machine breaks the next day w.p. $b$; a broken one is repaired w.p. $r$. Find the long-run fraction of working days; for $b=0.1$, $r=0.5$ and a repair cost of 100 per broken day, the long-run cost per day. (b) A buffer holds 0–3 packets; each period a packet arrives w.p. $b=0.2$, or (if nonempty) one leaves w.p. $d=0.4$. Find the steady state.`,
h:String.raw`(b) Birth–death chain: local balance $\pi_ib=\pi_{i+1}d$.`,
s:String.raw`(a) $b\pi_1=r\pi_2$ ⇒ $\pi=\big(\frac{r}{b+r},\frac{b}{b+r}\big)=(\frac56,\frac16)$; cost $\approx100\cdot\frac16\approx16.7$ per day (long-run frequency interpretation of $\pi$).
(b) $\rho=b/d=0.5$, $\pi_i=\rho^i\pi_0$: $\pi_0(1+0.5+0.25+0.125)=1$ ⇒ $\pi=\big(\frac8{15},\frac4{15},\frac2{15},\frac1{15}\big)$. Buffer is full $\frac1{15}$ of the time.`,
a:String.raw`(a) $5/6$, cost ≈16.7; (b) $(8,4,2,1)/15$`},
{tp:"Markov chains", src:"Module 5 practice", t:"Periodic chain: stationary but no limit",
q:String.raw`$P=\begin{pmatrix}0&1&0\\0.5&0&0.5\\0&1&0\end{pmatrix}$. (a) Classify the states and find the period. (b) Find $P^2$, $P^3$. (c) Find the stationary distribution. (d) Does $P^n$ converge? Explain via the convergence theorem.`,
h:String.raw`From state 2 you can only go to $\{1,3\}$ and back.`,
s:String.raw`(a) One recurrent class $\{1,2,3\}$ (irreducible). Subsets $S_1=\{2\}$, $S_2=\{1,3\}$ alternate ⇒ period 2.
(b) $P^2=\begin{pmatrix}0.5&0&0.5\\0&1&0\\0.5&0&0.5\end{pmatrix}$, $P^3=P$.
(c) $\pi=\pi P$: $\pi_1=0.5\pi_2$, $\pi_3=0.5\pi_2$ ⇒ $\pi=(\frac14,\frac12,\frac14)$.
(d) No: $P^n$ alternates between $P$ and $P^2$ (e.g. $r_{22}(n)=0,1,0,1,\dots$). The theorem requires aperiodicity. $\pi$ still gives long-run fractions of time.`,
a:String.raw`Period 2; $\pi=(1/4,1/2,1/4)$; no limit`},
// ===================== POISSON & BERNOULLI =====================
{tp:"Poisson & Bernoulli processes", src:"Bertsekas–Tsitsiklis 5.7–5.9", t:"Emails and accidents: counts",
q:String.raw`(a) Emails arrive as a Poisson process with $\lambda=0.2$/hour. Probability of 0 and of 1 message in an hour; of 0 messages in a day. (b) Accidents: 5/hour from 8 to 9 am, then an independent process of 3/hour from 9 to 11. Distribution of the total from 8 to 11.`,
h:String.raw`$N_\tau\sim\mathcal P(\lambda\tau)$; independent Poisson counts add.`,
s:String.raw`(a) $e^{-0.2}=0.819$; $0.2e^{-0.2}=0.164$; $e^{-0.2\cdot24}=e^{-4.8}\approx0.0082$ (equivalently, $(e^{-0.2})^{24}$ by independence of hours).
(b) $\mathcal P(5)+\mathcal P(3\cdot2)=\mathcal P(11)$; e.g. $\mathbb P(N=11)\approx0.119$, mean 11.`,
a:String.raw`0.819, 0.164, 0.0082; $\mathcal P(11)$`},
{tp:"Poisson & Bernoulli processes", src:"Bertsekas–Tsitsiklis 5.11, 5.16", t:"Competing exponentials",
q:String.raw`(a) Three bulbs with i.i.d. $\mathcal E(\lambda)$ lifetimes. Find $\mathbb E$ and $\operatorname{Var}$ of the time until the last one burns out. (b) You enter a bank where all 3 tellers are busy and nobody is waiting; service times are i.i.d. exponential. Probability you are the last to leave?`,
h:String.raw`Min of independent exponentials is exponential with the sum of rates; memorylessness restarts the race.`,
s:String.raw`(a) First burnout $\sim\mathcal E(3\lambda)$, then $\mathcal E(2\lambda)$, then $\mathcal E(\lambda)$, independent. $\mathbb E=\frac1{3\lambda}+\frac1{2\lambda}+\frac1\lambda=\frac{11}{6\lambda}$; $\operatorname{Var}=\frac1{9\lambda^2}+\frac1{4\lambda^2}+\frac1{\lambda^2}=\frac{49}{36\lambda^2}$.
(b) When you start service, the two others have remaining times $\mathcal E$ with the same rate (memoryless) as your own: symmetric ⇒ $\frac13$.`,
a:String.raw`$\frac{11}{6\lambda}$, $\frac{49}{36\lambda^2}$; $1/3$`},
{tp:"Poisson & Bernoulli processes", src:"Seminar 15, P10", t:"Cashier queue: Erlang times",
q:String.raw`Service times are i.i.d. $\mathcal E(0.5)$ per minute; 4 customers wait at a desk that just opened. (a) Probability nobody is served in the first 4 minutes. (b) Probability all 4 are served within 10 minutes. (c) Given the 4th leaves exactly at minute 10, probability the 2nd left within 6 minutes.`,
h:String.raw`Departures form a Poisson process of rate 0.5 while customers remain. $S_4\sim\Gamma(4,0.5)$, $\{S_4\le t\}=\{N_t\ge4\}$. Given $S_4=s$: $S_2$ has density $\frac{6z(s-z)}{s^3}$.`,
s:String.raw`(a) $\mathbb P(T_1>4)=e^{-0.5\cdot4}=e^{-2}\approx0.135$.
(b) $\mathbb P(S_4\le10)=\mathbb P(N_{10}\ge4)$ with $N_{10}\sim\mathcal P(5)$: $1-e^{-5}(1+5+12.5+20.83)\approx0.735$.
(c) $S_2=Z_1$, $S_4=Z_1+Z_2$, $Z_i\sim\Gamma(2,\lambda)$ i.i.d. $f_{Z_1\mid S_4=s}(z)=\frac{\lambda^2ze^{-\lambda z}\lambda^2(s-z)e^{-\lambda(s-z)}}{\lambda^4s^3e^{-\lambda s}/3!}=\frac{6z(s-z)}{s^3}$, $0<z<s$.
$\mathbb P(S_2<6\mid S_4=10)=\int_0^6\frac{6z(10-z)}{1000}dz=\frac{30z^2-2z^3}{1000}\Big|_0^6=\frac{648}{1000}=0.648$.`,
a:String.raw`$e^{-2}$; ≈0.735; 0.648`},
{tp:"Poisson & Bernoulli processes", src:"Seminar 15, P9(c)", t:"Bank: first in 15 min and all in 45 min",
q:String.raw`Customers arrive at rate 4/hour; exactly 4 arrived in the first hour. Find the probability that the first arrived in the first 15 minutes and all four arrived within the first 45 minutes.`,
h:String.raw`Event $=\{N_{1/4}\ge1,\ N_{3/4}=4\}$. Given $N_{3/4}=4$, $N_{1/4}\sim B(4,\frac13)$.`,
s:String.raw`Given $N_1=4$, the 4 arrival times are i.i.d. $U(0,1)$ (order statistics of uniforms).
"All four within 45 min and the first within 15 min" = all four in $[0,\frac34]$ minus "all four in $(\frac14,\frac34]$":
$\big(\frac34\big)^4-\big(\frac12\big)^4=\frac{81-16}{256}=\frac{65}{256}\approx0.254$.
Via counts: $\dfrac{\mathbb P(N_{1/4}\ge1,\ N_{3/4}=4,\ N_1-N_{3/4}=0)}{\mathbb P(N_1=4)}=\dfrac{e^{-3}\frac{3^4}{4!}\cdot\big(1-(\frac23)^4\big)\cdot e^{-1}}{e^{-4}\frac{4^4}{4!}}=\frac{81}{256}\cdot\frac{65}{81}=\frac{65}{256}$.
Careful: don't forget the factor $e^{-1}$ for "no arrivals in the last 15 minutes" (the seminar sheet's $\frac{75e}{256}$ misses it, and $1-(\frac23)^4=\frac{65}{81}$, not $\frac{75}{81}$).`,
a:String.raw`$\frac{65}{256}\approx0.254$`},
{tp:"Poisson & Bernoulli processes", src:"Bertsekas–Tsitsiklis 5.12", t:"Hotline queue: Erlang + CLT",
q:String.raw`You are 56th in line (excluding the caller being served); callers depart as a Poisson process of rate 2/min. (a) Distribution and mean of your waiting time. (b) Approximate the probability of waiting more than 35 minutes.`,
h:String.raw`By memorylessness the current call's remaining time is also $\mathcal E(2)$. Use CLT for a sum of 56 exponentials.`,
s:String.raw`(a) $Y=T_1+\dots+T_{56}\sim\Gamma(56,2)$ (Erlang): $\mathbb EY=28$ min, $\operatorname{Var}Y=\frac{56}{4}=14$.
(b) $Y\approx N(28,14)$: $\mathbb P(Y>35)\approx1-\Phi\big(\frac{7}{\sqrt{14}}\big)=1-\Phi(1.87)\approx0.031$ (exact ≈ 0.038).`,
a:String.raw`$\Gamma(56,2)$, mean 28; ≈0.03`},
{tp:"Poisson & Bernoulli processes", src:"Seminar 15, P7(d–f); B&T random incidence", t:"Random incidence at the bus stop",
q:String.raw`Buses: Poisson, 4/hour; students: independent Poisson, 20/hour; both running forever. (a) Arman arrives at a fixed time. Expected length of the inter-bus interval he falls into? (b) PMF of the number of students waiting when he arrives. (c) PMF of the number of other students boarding his bus. (d) Compare with buses arriving deterministically at :00 and :15 each hour.`,
h:String.raw`Look backward and forward from his arrival: both the elapsed and the remaining time are $\mathcal E(4)$, independent. In the merged process an event is a student w.p. $\frac{20}{24}=\frac56$.`,
s:String.raw`(a) Elapsed + remaining time: $\Gamma(2,4)$, mean $\frac24$ h = 30 min — twice the average gap of 15 min (he is more likely to land in a long gap).
(b) Going back in time, count students before the last bus: $\mathbb P(K=k)=(\frac56)^k\frac16$, $k\ge0$.
(c) Waiting ones + those arriving before the next bus: sum of two independent such geometrics: $\mathbb P(N=n)=(n+1)\big(\frac16\big)^2\big(\frac56\big)^n$, mean 10.
(d) Gaps 15 and 45 min; he lands in the 45-min gap w.p. $\frac34$: expected gap $15\cdot\frac14+45\cdot\frac34=37.5$ min > 30.`,
a:String.raw`30 min; $(5/6)^k/6$; $(n+1)(1/6)^2(5/6)^n$; 37.5 min`},
{tp:"Poisson & Bernoulli processes", src:"Bertsekas–Tsitsiklis 5.4", t:"Bernoulli process: fouling out (Pascal)",
q:String.raw`Each minute Alice commits a foul w.p. $p=0.1$, independently. She fouls out at her 6th foul; the game lasts 30 minutes. (a) PMF, mean and variance of the time $Y_6$ of the 6th foul. (b) Probability she fouls out. (c) PMF of her playing time $Z=\min(Y_6,30)$.`,
h:String.raw`$Y_k$ = sum of $k$ independent geometric($p$) interarrival times ⇒ Pascal of order $k$.`,
s:String.raw`(a) $\mathbb P(Y_6=t)=\binom{t-1}{5}p^6(1-p)^{t-6}$, $t\ge6$ (foul at $t$ and exactly 5 fouls before). $\mathbb EY_6=\frac6p=60$, $\operatorname{Var}=\frac{6(1-p)}{p^2}=540$.
(b) $\mathbb P(Y_6\le30)=\mathbb P(B(30,0.1)\ge6)\approx0.073$.
(c) $p_Z(z)=\binom{z-1}5p^6(1-p)^{z-6}$ for $z=6..29$; $p_Z(30)=1-\sum_{z=6}^{29}p_Z(z)$.`,
a:String.raw`Pascal(6, 0.1), mean 60; ≈0.073`},
{tp:"Poisson & Bernoulli processes", src:"Bertsekas–Tsitsiklis 5.3", t:"Bernoulli process: busy and idle periods",
q:String.raw`Each slot a priority task arrives w.p. $p$ (busy slot), independently. Find the PMF and mean of (a) $T$ = index of the first idle slot; (b) $B$ = length of the first busy period; (c) $I$ = length of the first idle period. Evaluate for $p=0.6$.`,
h:String.raw`Fresh-start property: after the first busy slot the process starts anew.`,
s:String.raw`(a) $T\sim G(1-p)$: $p^{k-1}(1-p)$, mean $\frac1{1-p}=2.5$.
(b) After the first busy slot, the number of slots until the next idle one is again $G(1-p)$, and it equals $B$: same PMF, mean 2.5.
(c) Swap roles: $I\sim G(p)$: $(1-p)^{k-1}p$, mean $\frac1p\approx1.67$.`,
a:String.raw`$T,B\sim G(1-p)$; $I\sim G(p)$`},
{tp:"Poisson & Bernoulli processes", src:"Bertsekas–Tsitsiklis 5.1, 5.13–5.14", t:"Splitting and merging",
q:String.raw`(a) Two independent Bernoulli processes with $p=0.3$ and $q=0.2$ are merged (arrival if at least one has an arrival). Parameter of the merged process and expected time to the first arrival. (b) Letters arrive at a post office at rate $\lambda_1=6$/hour and parcels at $\lambda_2=4$/hour (independent Poisson). Probability the next customer has a letter; probability of no customers in 15 minutes; probability that of the next 5 customers exactly 3 have letters.`,
h:String.raw`Bernoulli merge: $1-(1-p)(1-q)$. Poisson merge: rates add, each arrival is of type 1 w.p. $\frac{\lambda_1}{\lambda_1+\lambda_2}$ independently.`,
s:String.raw`(a) $1-0.7\cdot0.8=0.44$; first arrival $\sim G(0.44)$, mean $\approx2.27$ slots.
(b) Merged rate 10/hour. $\mathbb P(\text{letter})=0.6$. $\mathbb P(N_{1/4}=0)=e^{-2.5}\approx0.082$. Types are i.i.d.: $\binom53(0.6)^3(0.4)^2=0.3456$.`,
a:String.raw`0.44, 2.27; 0.6, 0.082, 0.3456`},
// ===================== KOLMOGOROV / K–S =====================
{tp:"Kolmogorov & K–S tests", src:"Kolmogorov test practice", t:"Kolmogorov test for an exponential model",
q:String.raw`Times between alerts (hours): $0.2,\ 0.5,\ 0.9,\ 1.6,\ 3.0$. Test $H_0$: the data come from $\mathcal E(1)$ at 5% (critical value for $n=5$: $0.563$). Explain why the same table works for any continuous $F_0$.`,
h:String.raw`$F_0(x)=1-e^{-x}$. $D_n=\max_i\max\big(\frac in-F_0(x_{(i)}),\ F_0(x_{(i)})-\frac{i-1}n\big)$.`,
s:String.raw`$F_0(x_{(i)})$: $0.181,\ 0.393,\ 0.593,\ 0.798,\ 0.950$.
Differences ($\frac in-F_0$ / $F_0-\frac{i-1}n$): $0.019/0.181$; $0.007/0.193$; $0.007/0.193$; $0.002/0.198$; $0.050/0.150$.
$D_5=0.198<0.563$ ⇒ do not reject ($p\approx0.97$).
Why distribution-free: $U_i=F_0(X_i)\sim U(0,1)$ under $H_0$, and $D_n=\sup_u|\hat G_n(u)-u|$ for the uniform sample — the same for every continuous $F_0$. Note: if $\lambda$ were estimated from these data, these critical values would be too large (Lilliefors correction).`,
a:String.raw`$D_5=0.198$, not rejected`},
{tp:"Kolmogorov & K–S tests", src:"Kolmogorov test practice", t:"Large-sample Kolmogorov test and p-value",
q:String.raw`For $n=100$ observations the maximal distance between the e.c.d.f. and a hypothesized continuous $F_0$ is $D_{100}=0.15$. (a) Test $H_0:F=F_0$ at 5%. (b) Approximate the p-value. (c) What does the Kolmogorov theorem state?`,
h:String.raw`$\sqrt nD_n\to K$, $K(x)=1-2\sum_{k\ge1}(-1)^{k-1}e^{-2k^2x^2}$, $K^{-1}(0.95)=1.36$.`,
s:String.raw`(a) $\sqrt{100}\cdot0.15=1.5>1.36$ ⇒ reject (equivalently $D>0.136$).
(b) $p\approx1-K(1.5)=2\big(e^{-2\cdot2.25}-e^{-8\cdot2.25}+\dots\big)\approx2e^{-4.5}\approx0.022$.
(c) For i.i.d. data with continuous $F$: $\mathbb P(\sqrt nD_n\le x)\to K(x)$ for all $x>0$, and the limit does not depend on $F$. Consistency: by Glivenko–Cantelli $D_n\to0$ a.s. under $H_0$, while under any fixed alternative $D_n\to\sup|F-F_0|>0$, so the power tends to 1.`,
a:String.raw`$\sqrt nD=1.5>1.36$, reject; $p\approx0.022$`},
{tp:"Kolmogorov & K–S tests", src:"Kolmogorov–Smirnov practice", t:"Two-sample Kolmogorov–Smirnov test",
q:String.raw`Alert durations (h) in two periods: $X$: $1.1,\ 2.3,\ 3.5,\ 4.0$; $Y$: $2.0,\ 4.5,\ 5.1,\ 6.2,\ 7.0$. Compute $D=\sup|\hat F_4-\hat G_5|$ and decide at 5% using the asymptotic critical value $1.36\sqrt{\frac{n+m}{nm}}$. State $H_0$ and the assumptions.`,
h:String.raw`Evaluate both step functions at every pooled data point (the sup is attained there).`,
s:String.raw`$H_0$: both samples come from the same continuous distribution ($F=G$); samples independent.
Pooled sorted: 1.1(X), 2.0(Y), 2.3(X), 3.5(X), 4.0(X), 4.5(Y), …
$\hat F-\hat G$: at 1.1: $0.25-0$; 2.0: $0.25-0.2$; 2.3: $0.5-0.2$; 3.5: $0.75-0.2$; 4.0: $1-0.2=0.8$; then $\hat F=1$ and $\hat G$ grows, so the gap shrinks.
$D=0.8$. Critical: $1.36\sqrt{9/20}=0.91$ ⇒ do not reject (exact $p\approx0.08$). Small samples ⇒ low power; with many more data the same gap would be significant.`,
a:String.raw`$D=0.8<0.91$, not rejected`},
{tp:"Kolmogorov & K–S tests", src:"Kolmogorov test practice", t:"Kolmogorov test for a normal model",
q:String.raw`Is the sample $9.1,\ 9.8,\ 10.2,\ 10.9,\ 11.5$ consistent with $N(10,1)$? Compute $D_5$ and decide at 5% (critical value $0.563$). What changes if $\mu,\sigma$ were estimated from the data?`,
h:String.raw`$F_0(x)=\Phi(x-10)$: $\Phi(-0.9)=0.184$, $\Phi(-0.2)=0.421$, $\Phi(0.2)=0.579$, $\Phi(0.9)=0.816$, $\Phi(1.5)=0.933$.`,
s:String.raw`$\frac in-F_0$: $0.016,\ -0.021,\ 0.021,\ -0.016,\ 0.067$.
$F_0-\frac{i-1}n$: $0.184,\ 0.221,\ 0.179,\ 0.216,\ 0.133$.
$D_5=0.221<0.563$ ⇒ do not reject $N(10,1)$.
With estimated $\hat\mu=\bar x$, $\hat\sigma=s$ the fitted c.d.f. is pulled towards the data, $D_n$ tends to be smaller, and the Kolmogorov table becomes conservative ⇒ use Lilliefors critical values (or a parametric bootstrap).`,
a:String.raw`$D_5=0.221$, not rejected`},
{tp:"Kolmogorov & K–S tests", src:"Kolmogorov test practice", t:"Probability integral transform in action",
q:String.raw`$X$ has c.d.f. $F(x)=x^2$ on $[0,1]$. (a) Show that $U=F(X)\sim U(0,1)$. (b) Data $0.3,\ 0.6,\ 0.7,\ 0.9$: compute the Kolmogorov statistic for $H_0:F(x)=x^2$ both directly and after transforming to $u_i=x_i^2$ and testing uniformity. (c) How large should $n$ be for a deviation $\sup|F-F_0|=0.1$ to be detectable at 5%?`,
h:String.raw`$\mathbb P(F(X)\le u)=\mathbb P(X\le F^{-1}(u))$. Critical value for $n=4$: $0.624$; large $n$: $1.36/\sqrt n$.`,
s:String.raw`(a) $\mathbb P(X^2\le u)=\mathbb P(X\le\sqrt u)=(\sqrt u)^2=u$ for $u\in[0,1]$ ⇒ uniform.
(b) $u_i=0.09,\ 0.36,\ 0.49,\ 0.81$. $\frac i4-u_i$: $0.16,\ 0.14,\ 0.26,\ 0.19$; $u_i-\frac{i-1}4$: $0.09,\ 0.11,\ -0.01,\ 0.06$. $D_4=0.26$ — identical to computing $\sup|\hat F_4(x)-x^2|$ directly, because the transform is monotone. $0.26<0.624$ ⇒ not rejected.
(c) Need roughly $\frac{1.36}{\sqrt n}<0.1$ ⇒ $n>185$ (rough guide to the sample size needed).`,
a:String.raw`$D_4=0.26$; $n\approx185+$`},
{tp:"Kolmogorov & K–S tests", src:"Kolmogorov–Smirnov practice", t:"Choosing a goodness-of-fit test (concepts)",
q:String.raw`For each situation choose a test and explain why: (a) $H_0$: alert durations are $\mathcal E(1/60)$ (λ given); (b) $H_0$: durations are exponential, λ unknown; (c) two samples (2023 vs 2024) come from the same distribution; (d) counts of alerts per day are Poisson. Also list the assumptions of the Kolmogorov test.`,
h:String.raw`Kolmogorov needs a fully specified continuous $F_0$; Pearson χ² works with categories and estimated parameters.`,
s:String.raw`(a) Kolmogorov one-sample test: continuous, fully specified $F_0$, distribution-free critical values, no binning.
(b) Estimated parameter ⇒ Lilliefors-type correction / parametric bootstrap for the Kolmogorov statistic, or Pearson χ² with d.f. reduced by 1.
(c) Two-sample Kolmogorov–Smirnov: $D=\sup|\hat F_n-\hat G_m|$, scaled by $\sqrt{nm/(n+m)}$.
(d) Discrete data ⇒ Pearson χ² goodness of fit (group so that expected counts ≥ 5; d.f. $=k-1-1$).
Assumptions of Kolmogorov: i.i.d. sample, continuous $F_0$ known completely (no parameters estimated from the same data). It is sensitive mostly near the centre of the distribution, less in the tails.`,
a:String.raw`(a) Kolmogorov; (b) Lilliefors/χ²; (c) two-sample K–S; (d) Pearson χ²`},
// ===================== TESTS & P-VALUES =====================
{tp:"Hypothesis testing", src:"Seminar 11 (email intro)", t:"Exponential interarrival times: λ=1 vs λ=0.5",
q:String.raw`Alice claims the time between emails is 1 hour on average ($\lambda=1$); the administration says $\lambda=0.5$. From $n=10$ interarrival times $X_i\sim\mathcal E(\lambda)$, test $H_0:\lambda=1$ vs $H_1:\lambda=0.5$ at 5%: statistic, its distribution, rejection region, power ($\chi^2_{20,0.95}=31.41$).`,
h:String.raw`$\frac{L(0.5)}{L(1)}=0.5^ne^{0.5T}$, $T=\sum X_i$; $2\lambda T\sim\chi^2_{2n}$.`,
s:String.raw`LR increases in $T$ ⇒ reject for large $T$ (longer gaps favour the smaller rate); by Neyman–Pearson this test is most powerful.
Under $H_0$: $2T\sim\chi^2_{20}$ ⇒ reject if $2T>31.41$, i.e. $T>15.7$ hours.
Power: under $H_1$, $2\cdot0.5\,T=T\sim\chi^2_{20}$: $\mathbb P(T>15.7)\approx0.73$; $\beta\approx0.27$.`,
a:String.raw`Reject if $\sum X_i>15.7$; power ≈0.73`},
{tp:"Hypothesis testing", src:"Module 4 practice", t:"Two-sample test for proportions",
q:String.raw`45 of 100 students using the trainer passed with distinction, versus 30 of 100 who didn't use it. Test equality of proportions at 5% (two-sided); give the p-value.`,
h:String.raw`Under $H_0$ use the pooled $\hat p=\frac{75}{200}$: $Z=\frac{\hat p_1-\hat p_2}{\sqrt{\hat p(1-\hat p)(1/n_1+1/n_2)}}$.`,
s:String.raw`$\hat p=0.375$, $\operatorname{se}=\sqrt{0.375\cdot0.625\cdot0.02}=0.0685$.
$z=\frac{0.45-0.30}{0.0685}=2.19>1.96$ ⇒ reject; $p=2(1-\Phi(2.19))\approx0.028$.
Caveat: observational data — significance doesn't prove the trainer causes the difference.`,
a:String.raw`$z=2.19$, $p\approx0.028$, reject`},
{tp:"Hypothesis testing", src:"Module 4 practice", t:"χ² goodness of fit with an estimated parameter",
q:String.raw`Number of alerts per day over 100 days: 0 alerts — 30 days, 1 — 40, 2 — 20, 3 — 10. Test at 5% whether the counts are Poisson ($\chi^2_{2,0.95}=5.99$).`,
h:String.raw`Estimate $\lambda$ by $\bar x$; last category is "$\ge3$"; d.f. $=k-1-(\text{number of estimated parameters})$.`,
s:String.raw`$\hat\lambda=\frac{0\cdot30+40+40+30}{100}=1.1$.
$p_0=e^{-1.1}=0.333$, $p_1=0.366$, $p_2=0.201$, $p_{\ge3}=0.100$ ⇒ $E=33.3,\ 36.6,\ 20.1,\ 10.0$.
$\chi^2=\frac{3.3^2}{33.3}+\frac{3.4^2}{36.6}+\frac{0.1^2}{20.1}+\frac{0^2}{10}\approx0.64$.
d.f. $=4-1-1=2$; $0.64<5.99$ ⇒ Poisson model not rejected ($p\approx0.73$).`,
a:String.raw`$\chi^2\approx0.64$, d.f. 2, not rejected`},
{tp:"Hypothesis testing", src:"Module 4 practice", t:"p-value: definition, computing, interpreting",
q:String.raw`A $z$-test of $H_0:\mu=50$ gives $z_{obs}=-2.3$. (a) p-value for $H_1:\mu<50$, $\mu>50$, $\mu\ne50$. (b) Decisions at $\alpha=0.05$ and $0.01$. (c) Which statements are wrong: "$\mathbb P(H_0\text{ true})=p$", "a small p-value means a large effect", "under $H_0$ the p-value is $U(0,1)$"?`,
h:String.raw`$p$ = probability under $H_0$ of a value at least as extreme in the direction of $H_1$.`,
s:String.raw`(a) $\Phi(-2.3)=0.0107$; $1-\Phi(-2.3)=0.989$; $2\cdot0.0107=0.021$.
(b) Left-sided: reject at 5%, but not at 1% ($0.0107>0.01$). Two-sided: reject at 5%, not at 1%. Right-sided: never.
(c) First two are wrong: the p-value is computed assuming $H_0$, and it mixes effect size with sample size. The third is true for a continuous statistic: $\mathbb P(p\le\alpha)=\alpha$.`,
a:String.raw`0.011, 0.989, 0.021`},
// ===================== REGRESSION =====================
{tp:"Linear regression", src:"Module 4 practice", t:"Full regression analysis by hand",
q:String.raw`$x=1,2,3,4,5,6$; $y=3,5,6,9,10,13$. Find $\hat a,\hat b$, $SST$, explained and residual sums of squares, $R^2$, $\hat\sigma^2$, $\operatorname{se}(\hat b)$, test $b=0$ and a 95% CI for $b$ ($t_{4,0.975}=2.776$).`,
h:String.raw`$\bar x=3.5$, $\bar y=7.67$, $S_{xx}=17.5$.`,
s:String.raw`$S_{xy}=\sum(x_i-\bar x)(y_i-\bar y)=34$ ⇒ $\hat b=\frac{34}{17.5}=1.943$, $\hat a=7.667-1.943\cdot3.5=0.867$.
$SST=67.33$; explained $=\hat b^2S_{xx}=66.06$; residual $=1.28$; $R^2=0.981$.
$\hat\sigma^2=\frac{1.28}{4}=0.319$, $\operatorname{se}(\hat b)=\sqrt{0.319/17.5}=0.135$.
$t=\frac{1.943}{0.135}=14.4>2.776$ ⇒ slope significant ($p\approx0.0001$).
CI: $1.943\pm2.776\cdot0.135=[1.57,\ 2.32]$.`,
a:String.raw`$\hat y=0.867+1.943x$, $R^2=0.98$, $b\in[1.57,2.32]$`},
{tp:"Linear regression", src:"Module 4 practice", t:"Reading a regression output",
q:String.raw`A regression on $n=20$ observations reports: slope $2.5$, standard error $0.8$, $R^2=0.35$. (a) Compute the $t$-statistic and p-value for $H_0:b=0$. (b) 95% CI for $b$ ($t_{18,0.975}=2.101$). (c) Sample correlation $r$. (d) The $F$-statistic.`,
h:String.raw`$t=\hat b/\operatorname{se}$; in simple regression $R^2=r^2$ and $F=t^2$.`,
s:String.raw`(a) $t=3.125$, d.f. 18, $p\approx0.006$ ⇒ significant.
(b) $2.5\pm2.101\cdot0.8=[0.82,\ 4.18]$ (does not contain 0, consistent with (a)).
(c) $r=+\sqrt{0.35}=0.59$ (same sign as the slope).
(d) $F=t^2\approx9.77$; also $F=\frac{R^2(n-2)}{1-R^2}=\frac{0.35\cdot18}{0.65}=9.69$ (difference only from rounding).`,
a:String.raw`$t=3.13$, $p\approx0.006$; $[0.82,4.18]$; $r=0.59$`},
{tp:"Linear regression", src:"Module 4 practice", t:"Regression through the origin",
q:String.raw`Model $Y_i=bx_i+\varepsilon_i$, $\varepsilon_i$ i.i.d. $N(0,\sigma^2)$. (a) Derive the least-squares (= ML) estimator of $b$. (b) Show it is unbiased and find its variance. (c) Its distribution.`,
h:String.raw`Minimize $Q(b)=\sum(Y_i-bx_i)^2$.`,
s:String.raw`(a) $Q'(b)=-2\sum x_i(Y_i-bx_i)=0$ ⇒ $\hat b=\frac{\sum x_iY_i}{\sum x_i^2}$. Under normality $\ln L=-\frac{Q(b)}{2\sigma^2}+\text{const}$, so MLE = LSE.
(b) $\mathbb E\hat b=\frac{\sum x_i\cdot bx_i}{\sum x_i^2}=b$. $\operatorname{Var}\hat b=\frac{\sum x_i^2\sigma^2}{(\sum x_i^2)^2}=\frac{\sigma^2}{\sum x_i^2}$.
(c) Linear combination of normals ⇒ $\hat b\sim N\big(b,\frac{\sigma^2}{\sum x_i^2}\big)$; with $\hat\sigma^2=\frac{\sum(Y_i-\hat bx_i)^2}{n-1}$, $\frac{\hat b-b}{\hat\sigma/\sqrt{\sum x_i^2}}\sim t_{n-1}$.`,
a:String.raw`$\hat b=\sum x_iY_i/\sum x_i^2$, $N(b,\sigma^2/\sum x_i^2)$`}
]);
