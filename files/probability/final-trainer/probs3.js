window.PROBS = window.PROBS.concat([
// ===== Module 4: testing & regression (8-pt problem) =====
{tp:"Hypothesis testing", src:"Module 4 practice", t:"z-test for a proportion",
q:String.raw`A coin is tossed 100 times and shows 60 heads. Test $H_0:p=0.5$ vs $H_1:p\ne0.5$ at the 5% level. State the setting, the statistic, the rejection region, the p-value and the decision.`,
h:String.raw`By the CLT, $\hat p\approx N\big(p,\frac{p(1-p)}n\big)$; under $H_0$ the standard error is $\sqrt{0.25/100}=0.05$.`,
s:String.raw`Setting: $X\sim B(100,p)$, large $n$ ⇒ normal approximation.
Statistic: $Z=\dfrac{\hat p-0.5}{\sqrt{0.5\cdot0.5/100}}\approx N(0,1)$ under $H_0$.
Rejection region (two-sided): $|Z|>z_{0.975}=1.96$.
Observed: $z=\frac{0.6-0.5}{0.05}=2>1.96$ ⇒ reject $H_0$.
p-value: $2(1-\Phi(2))\approx0.046$ (with the continuity correction $z=1.9$, $p\approx0.057$ — borderline; mention it).`,
a:String.raw`$z=2$, $p\approx0.046$, reject at 5%`},
{tp:"Hypothesis testing", src:"Module 4 practice", t:"Exact binomial test: size and power",
q:String.raw`To test $H_0:p=0.5$ vs $H_1:p=0.7$, a coin is tossed $n=20$ times and $H_0$ is rejected when the number of heads $X\ge c$. (a) Why is this form of the region optimal? (b) Find the smallest $c$ with size $\le0.05$. (c) Find the power and the type II error.`,
h:String.raw`Likelihood ratio $\frac{0.7^x0.3^{20-x}}{0.5^{20}}=\big(\frac73\big)^x\cdot\text{const}$ grows with $x$. Use binomial tails.`,
s:String.raw`(a) Neyman–Pearson: the most powerful test rejects when $\frac{L(0.7)}{L(0.5)}=\big(\frac{0.7}{0.3}\big)^x\big(\frac{0.3}{0.5}\big)^{20}$ is large, i.e. when $x$ is large.
(b) Under $H_0$: $\mathbb P(X\ge14)=0.058$, $\mathbb P(X\ge15)=0.021$ ⇒ $c=15$, actual size $0.021$ (discrete distribution: exact 0.05 is not attainable without randomization).
(c) Power $=\mathbb P_{0.7}(X\ge15)\approx0.416$; $\beta\approx0.584$.`,
a:String.raw`$c=15$, size 0.021, power ≈0.42`},
{tp:"Hypothesis testing", src:"Module 4 practice", t:"Sample size for a given power",
q:String.raw`$X_i\sim N(\mu,4)$. We test $H_0:\mu=0$ vs $H_1:\mu>0$ with the one-sided $z$-test at $\alpha=0.05$. How large must $n$ be so that the power at $\mu=1$ is at least 0.9?`,
h:String.raw`Reject when $\bar X>1.645\cdot\frac{2}{\sqrt n}$; require $\mathbb P_{\mu=1}(\text{reject})\ge0.9$.`,
s:String.raw`Rejection region: $\bar X>c=\frac{1.645\cdot2}{\sqrt n}$.
Power at $\mu=1$: $\mathbb P\Big(Z>\frac{c-1}{2/\sqrt n}\Big)=1-\Phi\Big(1.645-\frac{\sqrt n}{2}\Big)\ge0.9$ ⇔ $1.645-\frac{\sqrt n}2\le-1.282$ ⇔ $\sqrt n\ge2(1.645+1.282)=5.854$ ⇔ $n\ge34.3$.
General formula: $n\ge\Big(\frac{(z_{1-\alpha}+z_{1-\beta})\sigma}{\mu_1-\mu_0}\Big)^2$.`,
a:String.raw`$n=35$`},
{tp:"Hypothesis testing", src:"Module 4 practice", t:"Paired t-test",
q:String.raw`Six students wrote a test before and after a revision session; the differences (after − before) are $2,4,-1,3,5,1$. Assuming normal differences, test at 5% whether the session improves scores ($t_{5,0.95}=2.015$, $t_{5,0.975}=2.571$).`,
h:String.raw`The samples are dependent (same students) ⇒ work with differences $D_i$, one-sample $t$-test, $H_0:\mu_D=0$ vs $\mu_D>0$.`,
s:String.raw`$\bar d=\frac{14}6=2.333$, $s_D^2=\frac{\sum(d_i-\bar d)^2}{5}=\frac{23.33}{5}=4.667$, $s_D=2.160$.
$t=\frac{2.333}{2.160/\sqrt6}=2.65$.
One-sided rejection region $t>2.015$ ⇒ reject $H_0$; $p\approx0.023$. (Two-sided: $2.65>2.571$, $p\approx0.046$.)
Why not the two-sample test: the before/after scores of one student are correlated; pairing removes between-student variability.`,
a:String.raw`$t=2.65$, reject (one-sided $p\approx0.023$)`},
{tp:"Hypothesis testing", src:"Module 4 practice", t:"χ² test of independence (2×2 table)",
q:String.raw`100 students: among 50 who attended consultations, 30 passed; among 50 who didn't, 20 passed. Test at 5% whether passing is independent of attending ($\chi^2_{1,0.95}=3.841$).`,
h:String.raw`Expected counts $E_{ij}=\frac{(\text{row total})(\text{column total})}{n}$; d.f. $=(r-1)(c-1)$.`,
s:String.raw`Table: attended (30 pass, 20 fail), not (20 pass, 30 fail). Row and column totals 50 ⇒ all $E_{ij}=25$.
$\chi^2=\sum\frac{(O-E)^2}{E}=4\cdot\frac{25}{25}=4$, d.f. $=1$.
$4>3.841$ ⇒ reject independence; $p\approx0.046$.`,
a:String.raw`$\chi^2=4>3.84$, reject`},
{tp:"Kolmogorov & K–S tests", src:"Module 4 practice", t:"Kolmogorov goodness-of-fit by hand",
q:String.raw`Is the sample $0.1,\ 0.25,\ 0.4,\ 0.6,\ 0.95$ consistent with $U(0,1)$? Compute the Kolmogorov statistic and decide at 5% (critical value for $n=5$: $0.563$).`,
h:String.raw`$D_n=\max_i\max\big(\frac in-x_{(i)},\ x_{(i)}-\frac{i-1}n\big)$ for sorted data and $F_0(x)=x$.`,
s:String.raw`$i$: $\frac in-x_{(i)}$ / $x_{(i)}-\frac{i-1}n$:
- 1: $0.2-0.1=0.1$ / $0.1$
- 2: $0.4-0.25=0.15$ / $0.05$
- 3: $0.6-0.4=0.2$ / $0$
- 4: $0.8-0.6=0.2$ / $0$
- 5: $1-0.95=0.05$ / $0.15$
$D_5=0.2<0.563$ ⇒ no reason to reject uniformity. (Small $n$ ⇒ low power.)`,
a:String.raw`$D_5=0.2$, not rejected`},
{tp:"Linear regression", src:"Module 4 practice", t:"Regression from summary statistics",
q:String.raw`For $n=12$ pairs: $\bar x=5$, $\bar y=20$, $S_{xx}=40$, $S_{xy}=60$, $S_{yy}=120$. (a) Fit the line. (b) $SSR$, $SSE$, $R^2$, $\hat\sigma^2$. (c) Test $H_0:b=0$ at 5%. (d) 95% CI for $b$. (e) Predict $y$ at $x_0=6$ with a 95% CI for the mean response and a prediction interval ($t_{10,0.975}=2.228$).`,
h:String.raw`$\operatorname{se}(\hat b)=\hat\sigma/\sqrt{S_{xx}}$; mean response se $=\hat\sigma\sqrt{\frac1n+\frac{(x_0-\bar x)^2}{S_{xx}}}$, prediction adds $1$ under the root.`,
s:String.raw`(a) $\hat b=\frac{60}{40}=1.5$, $\hat a=20-1.5\cdot5=12.5$.
(b) $SSR=\hat b^2S_{xx}=90$, $SST=S_{yy}=120$, $SSE=30$, $R^2=0.75$, $\hat\sigma^2=\frac{30}{10}=3$.
(c) $\operatorname{se}(\hat b)=\sqrt{3/40}=0.274$, $t=\frac{1.5}{0.274}=5.48>2.228$ ⇒ reject: the slope is significant.
(d) $1.5\pm2.228\cdot0.274=[0.89,\ 2.11]$.
(e) $\hat y_0=21.5$; mean: $21.5\pm2.228\sqrt{3(\frac1{12}+\frac1{40})}=[20.23,\ 22.77]$; prediction: $21.5\pm2.228\sqrt{3(1+\frac1{12}+\frac1{40})}=[17.44,\ 25.56]$.`,
a:String.raw`$\hat y=12.5+1.5x$, $R^2=0.75$, $t=5.48$, $b\in[0.89,2.11]$`},
{tp:"Linear regression", src:"Module 4 practice", t:"Regression through simple data + F-test",
q:String.raw`Data: $x=0,1,2,3$; $y=1,3,2,6$. Fit the regression line, compute $R^2$ and test $H_0:b=0$ with the $F$-test ($F_{1,2,0.95}=18.51$).`,
h:String.raw`$F=\frac{SSR/1}{SSE/(n-2)}=t^2$.`,
s:String.raw`$\bar x=1.5$, $\bar y=3$; $x$-dev: $-1.5,-0.5,0.5,1.5$; $y$-dev: $-2,0,-1,3$.
$S_{xx}=5$, $S_{xy}=3+0-0.5+4.5=7$ ⇒ $\hat b=1.4$, $\hat a=3-2.1=0.9$.
$SST=4+0+1+9=14$, $SSR=1.4^2\cdot5=9.8$, $SSE=4.2$, $R^2=0.7$.
$F=\frac{9.8}{4.2/2}=4.67<18.51$ ⇒ cannot reject $b=0$ (only 4 points — little power, despite $R^2=0.7$).`,
a:String.raw`$\hat y=0.9+1.4x$, $R^2=0.7$, $F=4.67$, not significant`},
// ===== Markov chains (5-pt problems) =====
{tp:"Markov chains", src:"Seminar 14, P7", t:"Rabbit genes (always mate with a hybrid)",
q:String.raw`States GG, Gg, gg; each generation is mated with a hybrid Gg. (a) Write the transition matrix. (b) Starting from a hybrid, find $p_1,p_2,p_3$ and $p_n$. (c) Find the limiting distribution.`,
h:String.raw`Offspring gets one gene from each parent with prob. 1/2 each; the hybrid parent gives G or g with prob. 1/2.`,
s:String.raw`(a) From GG: (GG,Gg,gg) $=(\frac12,\frac12,0)$; from Gg: $(\frac14,\frac12,\frac14)$; from gg: $(0,\frac12,\frac12)$.
(b) $p_0=(0,1,0)$ ⇒ $p_1=(\frac14,\frac12,\frac14)$. Check: $p_1P=\frac14(\frac12,\frac12,0)+\frac12(\frac14,\frac12,\frac14)+\frac14(0,\frac12,\frac12)=(\frac14,\frac12,\frac14)$ ⇒ $p_n=(\frac14,\frac12,\frac14)$ for all $n\ge1$.
(c) Irreducible, aperiodic ⇒ limit $\pi=(\frac14,\frac12,\frac14)$ from any start.`,
a:String.raw`$\pi=(1/4,1/2,1/4)$; reached already at $n=1$ from Gg`},
{tp:"Markov chains", src:"Colloquium II, New P4", t:"Gambler's ruin",
q:String.raw`Alice has 2 coins, Bob 3; each game Alice wins a coin w.p. $p=0.6$, else loses one. They play until someone is broke. (a) Classify the states. (b) Probability that Alice wins everything. (c) Expected number of games.`,
h:String.raw`State = Alice's coins $k\in\{0..5\}$. $a_k=pa_{k+1}+qa_{k-1}$, $a_0=0$, $a_5=1$ ⇒ $a_k=\frac{1-r^k}{1-r^N}$, $r=q/p$.`,
s:String.raw`(a) 0 and 5 absorbing (recurrent), 1–4 transient.
(b) $r=\frac{0.4}{0.6}=\frac23$: $a_2=\frac{1-(2/3)^2}{1-(2/3)^5}=\frac{5/9}{211/243}=\frac{135}{211}\approx0.640$.
(c) $m_k=1+pm_{k+1}+qm_{k-1}$, $m_0=m_5=0$. General solution: $m_k=\frac{k}{q-p}-\frac{N}{q-p}\cdot\frac{1-r^k}{1-r^N}$: $m_2=\frac{2}{-0.2}+\frac{5}{0.2}\cdot0.640\approx6.0$ games.`,
a:String.raw`(b) $135/211\approx0.64$; (c) ≈6 games`},
{tp:"Markov chains", src:"Module 5 practice", t:"Classify states and absorption",
q:String.raw`$P=\begin{pmatrix}0.5&0.5&0&0\\0.5&0.5&0&0\\0.25&0.25&0.25&0.25\\0&0&0&1\end{pmatrix}$ on states 1–4. (a) Find the classes and classify them. (b) Starting from 3, find the probability of ending in $\{1,2\}$ and the expected time spent in 3. (c) Is there a unique stationary distribution?`,
h:String.raw`A finite class is recurrent iff it is closed.`,
s:String.raw`(a) $\{1,2\}$ closed ⇒ recurrent (aperiodic); $\{4\}$ absorbing; $\{3\}$ transient (leaks out, never returns once it leaves).
(b) $h=0.5+0.25h$ ⇒ $h=\frac23$; absorption in 4: $\frac13$. Steps spent in 3: geometric with leaving prob. $0.75$ ⇒ mean $\frac43$.
(c) No: $(\frac12,\frac12,0,0)$ and $(0,0,0,1)$ are both stationary (and every mixture) — two closed classes.`,
a:String.raw`$\{1,2\}$ recurrent, $\{4\}$ absorbing, $\{3\}$ transient; $2/3$, $4/3$; not unique`},
{tp:"Markov chains", src:"Module 5 practice", t:"Two-state weather chain",
q:String.raw`Sunny → sunny w.p. 0.8, rainy → rainy w.p. 0.6. (a) $P$ and $P^2$. (b) Today sunny: probability of rain in 2 days? (c) Stationary distribution and mean return time to rain. (d) $\mathbb P(\text{rain in }n\text{ days}\mid\text{sunny today})$.`,
h:String.raw`For a 2-state chain with $p_{12}=\alpha$, $p_{21}=\beta$: $\pi=(\frac{\beta}{\alpha+\beta},\frac{\alpha}{\alpha+\beta})$, second eigenvalue $1-\alpha-\beta$.`,
s:String.raw`(a) $P=\begin{pmatrix}0.8&0.2\\0.4&0.6\end{pmatrix}$, $P^2=\begin{pmatrix}0.72&0.28\\0.56&0.44\end{pmatrix}$.
(b) $0.28$.
(c) $\pi=(\frac23,\frac13)$; mean return time to rain $=1/\pi_R=3$ days.
(d) $P^n_{SR}=\frac13\big(1-0.4^n\big)$ (check $n=2$: $\frac13\cdot0.84=0.28$).`,
a:String.raw`$0.28$; $\pi=(2/3,1/3)$; $\frac13(1-0.4^n)$`},
// ===== Random processes (5-pt problems) =====
{tp:"Poisson & Bernoulli processes", src:"Seminar 15, P1", t:"Bernoulli process conditionals",
q:String.raw`$(X_k)$ is a Bernoulli process with parameter $p$, $N_k=X_1+\dots+X_k$. Find (a) $\mathbb P(N_5\ge2\mid N_{10}=5)$; (b) $\mathbb E(N_7\mid N_{10}=7)$; (c) $\mathbb E(N_{10}\mid N_7=7)$; (d) $\mathbb E(N_7N_{10})$.`,
h:String.raw`Given $N_{10}=m$, the positions of the successes are a uniformly random $m$-subset of $\{1..10\}$ ⇒ hypergeometric.`,
s:String.raw`(a) $N_5\mid N_{10}=5$ is hypergeometric: $1-\frac{\binom50\binom55+\binom51\binom54}{\binom{10}5}=1-\frac{26}{252}=\frac{113}{126}\approx0.897$ (compare: Poisson process gives $B(5,\frac12)$, $\frac{13}{16}$).
(b) Each of the 7 successes is in the first 7 positions w.p. $\frac7{10}$: $4.9$.
(c) $7+3p$.
(d) $\mathbb EN_7^2+\mathbb EN_7\cdot3p=7pq+49p^2+21p^2=7p+63p^2$ (using $7pq+49p^2=7p+42p^2$).`,
a:String.raw`$113/126$; $4.9$; $7+3p$; $7p+63p^2$`},
{tp:"Poisson & Bernoulli processes", src:"Module 5 practice", t:"Arrival times of a Poisson process",
q:String.raw`Customers arrive at rate $\lambda=2$ per hour. (a) Distribution, mean and variance of the 3rd arrival time $S_3$. (b) $\mathbb P(S_3\le1)$. (c) Given exactly one arrival in the first hour, the distribution of its time.`,
h:String.raw`$\{S_n\le t\}=\{N_t\ge n\}$.`,
s:String.raw`(a) $S_3\sim\Gamma(3,2)$: $f(t)=\frac{2^3t^2e^{-2t}}{2!}=4t^2e^{-2t}$; $\mathbb ES_3=1.5$ h, $\operatorname{Var}=\frac3{4}$.
(b) $\mathbb P(N_1\ge3)=1-e^{-2}(1+2+2)=1-5e^{-2}\approx0.323$.
(c) $\mathbb P(S_1\le s\mid N_1=1)=\frac{\mathbb P(N_s=1)\mathbb P(N_1-N_s=0)}{\mathbb P(N_1=1)}=\frac{2se^{-2s}e^{-2(1-s)}}{2e^{-2}}=s$ ⇒ $U(0,1)$.`,
a:String.raw`$\Gamma(3,2)$, mean 1.5; $1-5e^{-2}\approx0.323$; $U(0,1)$`},
{tp:"Poisson & Bernoulli processes", src:"Seminar 15, P7", t:"Shuttle buses and students",
q:String.raw`Buses arrive as a Poisson process of rate 4/hour, students independently at rate 20/hour; a bus takes everyone waiting. (a) PMF of the number of students on a bus (after the first). (b) Same, given the gap between buses is 20 min.`,
h:String.raw`Each next event of the merged process (rate 24) is a student w.p. $\frac{20}{24}$.`,
s:String.raw`(a) Count students before the next bus: $\mathbb P(K=k)=\big(\frac56\big)^k\frac16$, $k=0,1,\dots$ (geometric on $\mathbb Z_+$), mean $5$.
(b) Given the gap $t=\frac13$ h, students in it are $\mathcal P(20\cdot\frac13)$: $\mathbb P(K=k)=e^{-20/3}\frac{(20/3)^k}{k!}$.`,
a:String.raw`(a) $(5/6)^k(1/6)$; (b) $\mathcal P(20/3)$`},
{tp:"Poisson & Bernoulli processes", src:"Seminar 15, P12", t:"Splitting emails",
q:String.raw`Emails arrive at rate $\lambda$/hour; each is work w.p. $p$, personal w.p. $1-p$. Answer times: work mean $\mu_W$, var $\sigma_W^2$; personal $\mu_P$, $\sigma_P^2$; all independent. (a) Personal emails form what process? (b) Expected time on personal emails in $t$ hours. (c) Expected total time and its variance.`,
h:String.raw`Thinning; compound Poisson: $\mathbb E=\lambda t\,\mathbb EY$, $\operatorname{Var}=\lambda t\,\mathbb EY^2$.`,
s:String.raw`(a) Poisson process of rate $\lambda(1-p)$, independent of the work-email process (rate $\lambda p$).
(b) $\lambda(1-p)t\,\mu_P$.
(c) $\mathbb E=\lambda t\big(p\mu_W+(1-p)\mu_P\big)$. Variance $=\lambda t\,\mathbb EY^2=\lambda t\big[p(\sigma_W^2+\mu_W^2)+(1-p)(\sigma_P^2+\mu_P^2)\big]$, where $Y$ is the time for a random email.`,
a:String.raw`rate $\lambda(1-p)$; $\lambda t[p\mu_W+(1-p)\mu_P]$`},
{tp:"Poisson & Bernoulli processes", src:"Seminar 15, P11", t:"Total waiting time at a bus stop",
q:String.raw`Passengers arrive at rate $\lambda$; buses come exactly every $t$ minutes. Show that the expected total waiting time of the passengers boarding one bus is $\frac12\lambda t^2$.`,
h:String.raw`Given $N=n$ arrivals in $(0,t)$, arrival times are i.i.d. $U(0,t)$.`,
s:String.raw`Given $N=n$, waiting times $t-U_i$ are i.i.d. $U(0,t)$ with mean $\frac t2$ ⇒ $\mathbb E(W\mid N=n)=\frac{nt}2$.
$\mathbb EW=\mathbb E\frac{Nt}2=\frac t2\lambda t=\frac12\lambda t^2$.`,
a:String.raw`$\frac12\lambda t^2$`}
]);
