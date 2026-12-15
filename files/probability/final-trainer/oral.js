window.MID = [
{t:"Inclusion-exclusion principle; probability of derangements", a:String.raw`- Statement for $n$ events: $\mathbb P(\cup A_i)=\sum_{k=1}^n(-1)^{k+1}\sum_{i_1<\dots<i_k}\mathbb P(A_{i_1}\cdots A_{i_k})$. Proof idea: induction from $\mathbb P(A\cup B)=\mathbb P(A)+\mathbb P(B)-\mathbb P(AB)$, or count how many times each outcome is counted: $\sum_k(-1)^{k+1}\binom mk=1$.
- Derangement: permutation with no fixed points. $A_i$ = "$i$ is in place": $\mathbb P(A_{i_1}\cdots A_{i_k})=\frac{(n-k)!}{n!}$, there are $\binom nk$ such terms, so $\mathbb P(\cup A_i)=\sum_{k=1}^n\frac{(-1)^{k+1}}{k!}$.
- $\mathbb P(\text{derangement})=\sum_{k=0}^n\frac{(-1)^k}{k!}\to e^{-1}\approx0.368$; number $D_n=n!\sum_{k=0}^n\frac{(-1)^k}{k!}$ ($D_4=9$).
- Exactly $k$ matches (hat problem): $\frac{1}{k!}\sum_{j=0}^{n-k}\frac{(-1)^j}{j!}\to\frac{e^{-1}}{k!}$ — Poisson(1) limit.
- Other applications: surjections ($\sum_k(-1)^k\binom mk(m-k)^n$), coupon collector $\mathbb P(\text{some face missing})$.`},
{t:"Conditional probability, total probability rule, multiplication rule; examples", a:String.raw`- $\mathbb P(A\mid B)=\mathbb P(AB)/\mathbb P(B)$; it is a probability measure on the reduced space $B$.
- Multiplication rule $\mathbb P(A_1\cdots A_n)=\mathbb P(A_1)\mathbb P(A_2\mid A_1)\cdots$ — sequential experiments (drawing without replacement: 3 aces in a row $=\frac4{52}\frac3{51}\frac2{50}$).
- Total probability: partition $B_i$: $\mathbb P(A)=\sum\mathbb P(A\mid B_i)\mathbb P(B_i)$ — "condition on the first step". Example: archer hits w.p. $0.3\cdot0.4+0.7\cdot0.7=0.61$.
- First-step analysis: NoRed game — $p=\frac16p+\frac26$ gives $p=\frac25$; tennis deuce $p_A=p^2+2pq\,p_A\Rightarrow p_A=\frac{p^2}{p^2+q^2}$.
- Independence ⇔ $\mathbb P(A\mid B)=\mathbb P(A)$. Conditional independence vs independence (coin chosen at random: tosses are dependent).`},
{t:"Bayes formula; examples of application", a:String.raw`- $\mathbb P(B_k\mid A)=\frac{\mathbb P(A\mid B_k)\mathbb P(B_k)}{\sum_i\mathbb P(A\mid B_i)\mathbb P(B_i)}$ — derived from the definition of conditional probability + total probability.
- Prior → likelihood → posterior; sequential updating (posterior becomes the new prior).
- Cab problem: $\frac{0.12}{0.12+0.17}\approx0.41$ — base-rate fallacy (witness is 80% reliable but answer < 50%).
- Medical test: low prevalence ⇒ many false positives.
- Fair vs two-headed coin: after $k$ heads $\mathbb P(\text{fair})=\frac{2^{-k}}{2^{-k}+1}$: $\frac13,\frac15,\frac19$.
- Plane search: unsuccessful search in region 1 lowers its posterior to $\frac{0.4}{2.4}=\frac16$, others $\frac5{12}$.
- Naive Bayes classifier, spam filtering.`},
{t:"Discrete random variables; their properties and generating functions", a:String.raw`- Definition, p.m.f., c.d.f. (step function), $\mathbb E$, $\operatorname{Var}$.
- Standard ones: Bernoulli, $B(n,p)$, $G(p)$, $\mathcal P(\lambda)$ with means/variances; Poisson limit of binomial.
- p.g.f. $G_X(s)=\mathbb Es^X$: determines distribution; $G'(1)=\mathbb EX$, $G''(1)=\mathbb EX(X-1)$, $\operatorname{Var}=G''(1)+G'(1)-G'(1)^2$.
- Independent sums: $G_{X+Y}=G_XG_Y$ — e.g. $\mathcal P(\lambda)+\mathcal P(\mu)=\mathcal P(\lambda+\mu)$, sum of $n$ Bernoulli = $B(n,p)$.
- Random sums: $G_{X_1+\dots+X_N}(s)=G_N(G_X(s))$; Poisson–geometric compound $e^{\lambda(G_X(s)-1)}$.
- Example: $G(p)$: $G(s)=\frac{ps}{1-qs}$, $\mathbb E=1/p$, $\operatorname{Var}=q/p^2$.`},
{t:"Continuous random variables; their properties and generating functions", a:String.raw`- Density $f\ge0$, $\int f=1$, $F'=f$, $\mathbb P(X=a)=0$; $\mathbb Eg(X)=\int g f$.
- Uniform, exponential, normal, gamma: densities, mean, variance.
- m.g.f. $M(t)=\mathbb Ee^{tX}$: moments $M^{(k)}(0)=\mathbb EX^k$; uniqueness; $M_{X+Y}=M_XM_Y$ for independent; linear transform $M_{aX+b}(t)=e^{bt}M(at)$.
- Examples: $M_{U(a,b)}=\frac{e^{tb}-e^{ta}}{t(b-a)}$, $M_{\mathcal E(\lambda)}=\frac{\lambda}{\lambda-t}$, $M_{N(\mu,\sigma^2)}=e^{\mu t+\sigma^2t^2/2}$ ⇒ sums of independent normals are normal; sum of $n$ $\mathcal E(\lambda)$ has $(\frac{\lambda}{\lambda-t})^n$ ⇒ $\Gamma(n,\lambda)$.
- Transformations: c.d.f. method and the change-of-variables formula.`},
{t:"Expected value; moments; variance; correlation", a:String.raw`- Definitions (discrete/continuous); $\mathbb Eg(X)$; linearity (even for dependent r.v.'s); $\mathbb E XY=\mathbb EX\mathbb EY$ for independent.
- Indicator trick: $\mathbb E\#=\sum\mathbb P(A_i)$ (expected number of fixed points $=1$; coupon collector $6H_6=14.7$).
- Total expectation $\mathbb EX=\sum\mathbb E(X\mid B_i)\mathbb P(B_i)$; tail formula $\mathbb EX=\sum_{k\ge1}\mathbb P(X\ge k)$.
- Variance properties; $\operatorname{Var}(\sum X_i)=\sum\operatorname{Var}X_i+2\sum_{i<j}\operatorname{Cov}$.
- Covariance, correlation, $|\rho|\le1$, $|\rho|=1$ iff linear; uncorrelated ≠ independent ($Z$ and $Z^2$).
- Example: sampling without replacement $X_1,X_2$ from $1..10$: $\operatorname{Cov}=-\frac{8.25}{9}<0$.`},
{t:"Independent random variables; examples and properties", a:String.raw`- Definition: $\mathbb P(X\in A,Y\in B)=\mathbb P(X\in A)\mathbb P(Y\in B)$ ⇔ $F=F_XF_Y$ ⇔ $p=p_Xp_Y$ / $f=f_Xf_Y$.
- Check: joint table must be the product of marginals (a single zero cell with positive marginals ⇒ dependent); for densities, support must be a product set ("rectangle") and $f$ factorizes.
- Properties: $g(X),h(Y)$ independent; $\mathbb EXY=\mathbb EX\mathbb EY$; $\operatorname{Var}(X+Y)=\operatorname{Var}X+\operatorname{Var}Y$; generating functions multiply; convolution.
- Examples: $9e^{-3x-3y}$ — independent $\mathcal E(3)$; uniform on triangle — dependent; max and min of two dice — dependent.
- Counter-example: $Y=XZ$ with random sign $X$: $Y\sim N(0,1)$, uncorrelated with $Z$, but dependent ($|Y|=|Z|$), and $Z+Y$ is not normal.`},
{t:"Normal distribution and its properties", a:String.raw`- Density, standardization $Z=(X-\mu)/\sigma$, $\Phi$ table, symmetry $\Phi(-x)=1-\Phi(x)$; 68–95–99.7 rule.
- $\mathbb E=\mu$, $\operatorname{Var}=\sigma^2$, m.g.f. $e^{\mu t+\sigma^2t^2/2}$.
- Linear transforms and independent sums stay normal; $\bar X\sim N(\mu,\sigma^2/n)$.
- $Z^2\sim\chi^2_1$; $\sum Z_i^2\sim\chi^2_n$; $Z/\sqrt{V/k}\sim t_k$; for normal samples $\bar X$ and $S^2$ are independent, $(n-1)S^2/\sigma^2\sim\chi^2_{n-1}$.
- CLT: normal as a universal limit. Approximations of binomial and Poisson.
- Caution: marginally normal ≠ jointly normal ($Y=XZ$ example).`},
{t:"Exponential distribution and its properties", a:String.raw`- $f=\lambda e^{-\lambda x}$, $\mathbb P(X>x)=e^{-\lambda x}$, mean $1/\lambda$, variance $1/\lambda^2$, m.g.f. $\frac{\lambda}{\lambda-t}$.
- Memorylessness $\mathbb P(X>s+t\mid X>s)=\mathbb P(X>t)$ — the only continuous memoryless distribution; continuous analogue of geometric.
- $\min(X,Y)\sim\mathcal E(\lambda+\mu)$; $\mathbb P(X<Y)=\frac{\lambda}{\lambda+\mu}$; $|X-Y|\sim\mathcal E(\lambda)$ for i.i.d. (shopping: $\mathbb EM=7.5$, $\mathbb EW=15$).
- Sum of $n$ i.i.d. ⇒ $\Gamma(n,\lambda)$; $2\lambda\sum X_i\sim\chi^2_{2n}$ (pivot for CIs/tests).
- Interarrival times of a Poisson process; scale family ($X/\lambda$ for $X\sim\mathcal E(1)$).`},
{t:"Joint and marginal distributions; conditional distribution; examples", a:String.raw`- Joint p.m.f./p.d.f./c.d.f.; marginals by summing/integrating out.
- Conditional $p_{X\mid Y}=p/p_Y$, $f_{X\mid Y}=f/f_Y$; conditional expectation; $\mathbb EX=\mathbb E[\mathbb E(X\mid Y)]$.
- Example 1: coin tossed 3 times, $X$=heads in first two, $Y$=tails in last two — table, marginals $B(2,\frac12)$, dependent.
- Example 2: $f=2$ on triangle $x+y<1$: $f_X=2(1-x)$, $X\mid Y=y\sim U(0,1-y)$, $\operatorname{Cov}=-\frac1{36}$.
- Example 3: $X\sim\mathcal P(\lambda)$, $Y\mid X=k\sim B(k,p)$ ⇒ $Y\sim\mathcal P(\lambda p)$, $X-Y\sim\mathcal P(\lambda q)$, independent (thinning).`},
{t:"Law of large numbers; examples and applications", a:String.raw`- Markov $\mathbb P(X\ge a)\le\mathbb EX/a$; Chebyshev $\mathbb P(|X-\mu|\ge a)\le\sigma^2/a^2$; one-sided $\mathbb P(X-\mu\ge a)\le\frac{\sigma^2}{\sigma^2+a^2}$.
- WLLN: $\mathbb P(|\bar X_n-\mu|>\varepsilon)\le\frac{\sigma^2}{n\varepsilon^2}\to0$. SLLN: a.s. convergence.
- Applications: frequency → probability; Monte Carlo integration; consistency of estimators; ecdf → cdf (Glivenko–Cantelli).
- Sample-size calculation: $\sigma=1$, want $\pm0.05$ w.p. $0.99$: $n\ge\frac{1}{0.05^2\cdot0.01}=40000$ (Chebyshev, conservative).
- Difference between convergence in probability and a.s.`},
{t:"Central Limit theorem; examples and applications", a:String.raw`- Statement for i.i.d. with finite variance; standardized sum → $N(0,1)$ in distribution.
- Idea of proof via m.g.f.: $M_{Z_n}(s)=M_X(\frac{s}{\sigma\sqrt n})^n=(1+\frac{s^2}{2n}+o(\frac1n))^n\to e^{s^2/2}$.
- Normal approximation of $B(n,p)$, $\mathcal P(n)$, sums of uniforms; continuity correction.
- Examples: airline overbooking $\mathbb P(B(324,0.9)>300)\approx0.05$; factory $\mathbb P(N>220)=\mathbb P(S_{220}\le1000)\approx\Phi(1.62)=0.947$.
- Approximate confidence intervals and $z$-tests for large samples.`},
{t:"Point estimators; moment method and MLE", a:String.raw`- Estimator vs estimate; desirable properties: unbiasedness, consistency, small MSE.
- Method of moments: equate $\mathbb E_\theta X^k$ to sample moments. Example $\mathcal E(2\theta)$: $\frac1{2\theta}=\bar X\Rightarrow\hat\Theta=\frac1{2\bar X}$.
- MLE: maximize $L(\theta)=\prod f(x_i\mid\theta)$ via $(\ln L)'=0$. Example $N(0,\theta/2)$: $\hat\Theta=\frac2n\sum X_i^2$.
- Boundary case: $f=\theta/x^2$, $x\ge\theta$ ⇒ $L$ increases up to $\min x_i$, $\hat\Theta=\min X_i$; $U(0,\theta)$ ⇒ $\max X_i$.
- Discrete example: balls with replacement, 3 green out of 5 ⇒ $\hat\theta=6$ of 10.
- MLE properties: invariance, consistency, asymptotic normality (under regularity).`},
{t:"Unbiased estimators; examples", a:String.raw`- $\mathbb E_\theta\hat\Theta=\theta$ for all $\theta$; bias; asymptotic unbiasedness; MSE $=\operatorname{Var}+\text{bias}^2$.
- $\bar X$ unbiased for $\mu$; $S^2=\frac1{n-1}\sum(X_i-\bar X)^2$ unbiased for $\sigma^2$ (proof: $\mathbb E\sum(X_i-\bar X)^2=(n-1)\sigma^2$).
- $\frac1{2\bar X}$ for $\mathcal E(2\theta)$: $\mathbb E=\frac{n}{n-1}\theta$ — biased but asymptotically unbiased; corrected $\frac{n-1}{n}\hat\Theta$ is unbiased.
- $\max X_i$ for $U(0,\theta)$: $\mathbb E=\frac{n}{n+1}\theta$; $\frac{n+1}{n}\max X_i$ unbiased.
- Unbiased is not always best: a biased estimator may have smaller MSE.`},
{t:"Construction of confidence intervals", a:String.raw`- Definition and interpretation of level $1-\alpha$.
- Pivot method: find $Q(X,\theta)$ with known distribution, take its quantiles $q_{\alpha/2},q_{1-\alpha/2}$, solve $q_{\alpha/2}\le Q\le q_{1-\alpha/2}$ for $\theta$.
- Normal mean: $z$ (σ known), $t_{n-1}$ (σ unknown); variance: $\chi^2_{n-1}$.
- Scale parameter (exponential): $2\lambda T\sim\chi^2_{2n}$ ⇒ $\Big[\frac{\chi^2_{2n,\alpha/2}}{2T},\frac{\chi^2_{2n,1-\alpha/2}}{2T}\Big]$.
- Location parameter: $\bar X-a$ has a distribution free of $a$ ⇒ $[\bar X-c,\bar X+c]$.
- Approximate (CLT) intervals: $\bar X\pm z\,S/\sqrt n$; proportion $\hat p\pm z\sqrt{\hat p(1-\hat p)/n}$. Width $\propto1/\sqrt n$.`},
{t:"Basic notions of the Neyman–Pearson approach to hypothesis testing", a:String.raw`- $H_0$ vs $H_1$ (simple/composite), test = critical region $C$.
- Errors: type I ($\alpha$), type II ($\beta$); asymmetry: fix $\alpha$ (size/level), then maximize power $1-\beta$.
- Power function $\pi(\theta)=\mathbb P_\theta(X\in C)$.
- Neyman–Pearson lemma: for simple $H_0:\theta_0$ vs $H_1:\theta_1$, the most powerful test of size $\alpha$ rejects when $\frac{L(\theta_1)}{L(\theta_0)}>k$.
- Example (honey): $N(\mu,2)$, $H_0:\mu=10$ vs $\mu<10$: LR monotone in $\bar X$ ⇒ reject if $\bar X<10-1.645\sqrt{2/n}$; UMP for the composite one-sided alternative.
- p-value as the smallest level at which we reject.`},
{t:"The idea behind z-test and t-test for the mean of normal distributions", a:String.raw`- Statistic measures the distance $\bar X-\mu_0$ in standard-error units.
- $z$: σ known, $Z\sim N(0,1)$ under $H_0$. $t$: σ replaced by $S$, $T\sim t_{n-1}$ (because $\bar X\perp S^2$, $(n-1)S^2/\sigma^2\sim\chi^2_{n-1}$).
- Rejection regions for $\mu>\mu_0$, $\mu<\mu_0$, $\mu\ne\mu_0$; p-values.
- Example: $n=25$, $\bar x=10.6$, $\sigma=1.5$: $z=2$, $p=0.023$ (one-sided) ⇒ reject at 5%.
- Relation to confidence intervals: two-sided test at level $\alpha$ rejects iff $\mu_0\notin$ CI of level $1-\alpha$. For large $n$ t ≈ z.`},
{t:"Testing equality of means of two samples", a:String.raw`- **Task:** decide from data whether two populations have the same mean, e.g. scores of two groups, a drug vs placebo.
- **Setting:** independent samples $X_1..X_n\sim N(\mu_X,\sigma_X^2)$, $Y_1..Y_m\sim N(\mu_Y,\sigma_Y^2)$; $H_0:\mu_X=\mu_Y$ vs $H_1:\mu_X\ne\mu_Y$ (or $>$, $<$). Natural statistic: $\bar X-\bar Y\sim N\big(\mu_X-\mu_Y,\frac{\sigma_X^2}n+\frac{\sigma_Y^2}m\big)$.
- **Known variances → z-test:** $Z=\frac{\bar X-\bar Y}{\sqrt{\sigma_X^2/n+\sigma_Y^2/m}}\sim N(0,1)$ under $H_0$.
- **Unknown, equal variances → pooled t-test:** $S_p^2=\frac{(n-1)S_X^2+(m-1)S_Y^2}{n+m-2}$, $T=\frac{\bar X-\bar Y}{S_p\sqrt{1/n+1/m}}\sim t_{n+m-2}$ (why $t$: normal numerator, independent $\chi^2_{n+m-2}$ in the denominator). Check equal variances first with the $F$-test.
- **Unknown, unequal variances → Welch test:** $T=\frac{\bar X-\bar Y}{\sqrt{S_X^2/n+S_Y^2/m}}\approx t_\nu$ (Satterthwaite d.f.). **Large samples:** CLT ⇒ $z$-test with $S_X,S_Y$ even without normality.
- **Paired (dependent) samples:** one-sample $t$-test on $D_i=X_i-Y_i$, $T=\frac{\bar D}{S_D/\sqrt n}\sim t_{n-1}$.
- **Rejection regions** (level $\alpha$): two-sided $|T|>t_{1-\alpha/2}$; $H_1:\mu_X>\mu_Y$: $T>t_{1-\alpha}$; $H_1:\mu_X<\mu_Y$: $T<-t_{1-\alpha}$ (with $z$-quantiles for the $z$-test). p-value $=2(1-F(|t|))$ for the two-sided case.
- **Example:** $n=m=10$, $\bar x=5.2$, $\bar y=4.4$, $s_X^2=1.2$, $s_Y^2=1$: $s_p^2=1.1$, $t=1.71<t_{18,0.975}=2.101$ ⇒ do not reject, $p\approx0.105$.`},
{t:"Testing equality of variances of two samples", a:String.raw`- Independent normal samples; $H_0:\sigma_X^2=\sigma_Y^2$.
- $\frac{(n-1)S_X^2}{\sigma_X^2}\sim\chi^2_{n-1}$, $\frac{(m-1)S_Y^2}{\sigma_Y^2}\sim\chi^2_{m-1}$, independent ⇒ $\frac{S_X^2/\sigma_X^2}{S_Y^2/\sigma_Y^2}\sim F_{n-1,m-1}$.
- Under $H_0$: $F=S_X^2/S_Y^2\sim F_{n-1,m-1}$; reject when $F$ is too large/small; $F_{a,b,\alpha}=1/F_{b,a,1-\alpha}$.
- Example: $s_X^2=12.5$ ($n=11$), $s_Y^2=5$ ($m=13$): $F=2.5<F_{10,12,0.95}=2.75$, $p\approx0.068$ — not rejected at 5% (one-sided).
- Sensitive to non-normality; needed before the pooled $t$-test.`},
{t:"Pearson χ²-test", a:String.raw`- Data in $k$ categories with observed counts $O_i$; $H_0$: probabilities $p_i$ (expected $E_i=np_i$).
- Statistic $\chi^2=\sum\frac{(O_i-E_i)^2}{E_i}\xrightarrow{d}\chi^2_{k-1-r}$ under $H_0$ ($r$ = number of estimated parameters). Reject for large values.
- Rule of thumb: $E_i\ge5$ (merge categories otherwise).
- Example: die rolled 60 times, counts 5,8,9,8,10,20: $\chi^2=13.4>\chi^2_{5,0.95}=11.07$, $p\approx0.02$ ⇒ die not fair.
- Uses: goodness of fit, test of independence in contingency tables (d.f. $(r-1)(c-1)$), homogeneity.`},
{t:"p-value of a test; derivation for a test of your choice", a:String.raw`- Definition: $p=\mathbb P_{H_0}(T\text{ at least as extreme as }t_{obs})$; reject iff $p\le\alpha$.
- Derivation for two-sided $t$-test: $p=\mathbb P(|T_{n-1}|\ge|t|)=2(1-F_{t_{n-1}}(|t|))$.
- One-sided $z$: $p=1-\Phi(z)$. $\chi^2$-variance test, $H_1:\sigma^2>\sigma_0^2$: $p=1-F_{\chi^2_{n-1}}(\chi^2_{obs})$; two-sided: $2\min(F,1-F)$.
- Under $H_0$ (continuous statistic) the p-value is $U(0,1)$ ⇒ $\mathbb P(p\le\alpha)=\alpha$.
- Misinterpretations: not $\mathbb P(H_0\mid\text{data})$, not effect size.`},
{t:"Distribution of parameter estimates in linear regression", a:String.raw`- Model $Y_i=a+bx_i+\varepsilon_i$, $\varepsilon_i\sim N(0,\sigma^2)$ i.i.d.
- $\hat b=\sum c_iY_i$ with $c_i=\frac{x_i-\bar x}{S_{xx}}$ — linear in $Y$ ⇒ normal: $\hat b\sim N\big(b,\frac{\sigma^2}{S_{xx}}\big)$.
- $\hat a\sim N\Big(a,\sigma^2\big(\frac1n+\frac{\bar x^2}{S_{xx}}\big)\Big)$; $\operatorname{Cov}(\hat a,\hat b)=-\frac{\sigma^2\bar x}{S_{xx}}$.
- $\frac{(n-2)S^2}{\sigma^2}\sim\chi^2_{n-2}$, independent of $(\hat a,\hat b)$ ⇒ $\frac{\hat b-b}{S/\sqrt{S_{xx}}}\sim t_{n-2}$ — CIs and tests ($H_0:b=0$).
- CI for mean response $a+bx_0$ and prediction interval (extra $+1$ under the root).`},
{t:"Goodness-of-fit in linear regression", a:String.raw`- Decomposition $SST=SSR+SSE$.
- $R^2=SSR/SST$, $=r_{xy}^2$ in simple regression; adjusted $R^2$ for multiple regression.
- Residual standard error $S=\sqrt{SSE/(n-2)}$.
- $F$-test of $H_0:b=0$: $F=\frac{SSR/1}{SSE/(n-2)}\sim F_{1,n-2}$ ($=t^2$).
- Residual diagnostics: residuals should look like i.i.d. normal noise (no pattern vs $x$, Q–Q plot).
- Example: $x=1..5$, $y=2,4,5,4,5$: $R^2=0.6$, $s^2=0.8$.`},
{t:"Markov chains; states and limiting probability distribution", a:String.raw`- Markov property, transition matrix, $n$-step transitions $P^n$.
- Classification: communicating classes, recurrent/transient, absorbing, period.
- Stationary distribution $\pi=\pi P$; ergodic theorem: $P^n_{ij}\to\pi_j$, $\pi_j$ = long-run fraction of time.
- Example (umbrellas, $n=2$): $\pi_0=\frac{q}{3-p}$, $\mathbb P(\text{wet per trip})=\frac{pq}{3-p}$.
- Example (urns, 3+3 balls): $\pi_i=\binom3i^2/\binom63=(\frac1{20},\frac9{20},\frac9{20},\frac1{20})$.
- Absorbing chains: absorption probabilities and expected time via first-step equations (HHH: $\frac1p+\frac1{p^2}+\frac1{p^3}$).`},
{t:"Poisson processes: definition, examples and properties", a:String.raw`- Definitions: (i) independent stationary increments with $N_t\sim\mathcal P(\lambda t)$; (ii) i.i.d. $\mathcal E(\lambda)$ interarrival times; (iii) infinitesimal: $\mathbb P(N_h=1)=\lambda h+o(h)$, $\mathbb P(N_h\ge2)=o(h)$.
- Arrival times $S_n\sim\Gamma(n,\lambda)$; memorylessness.
- Conditional: $N_s\mid N_t=n\sim B(n,s/t)$; arrival times given $N_t=n$ are ordered uniforms.
- Splitting / merging.
- Examples: votes, calls, power surges; $\mathbb E[N_7\mid N_{10}=7]=4.9$; compound sums: $\mathbb E=\lambda t\mu$, $\operatorname{Var}=\lambda t(\sigma^2+\mu^2)$.`}
];

window.ADV = [
{t:"How the Bayes rule is used in the naive Bayes classifier", a:String.raw`- Task: classify object with features $x=(x_1,\dots,x_d)$ into class $c\in\{1..K\}$.
- Bayes: $\mathbb P(c\mid x)=\frac{\mathbb P(x\mid c)\mathbb P(c)}{\mathbb P(x)}\propto\mathbb P(c)\,\mathbb P(x\mid c)$; denominator is the same for all classes.
- "Naive" assumption: features conditionally independent given the class: $\mathbb P(x\mid c)=\prod_j\mathbb P(x_j\mid c)$ — reduces parameters from exponential to linear in $d$.
- Decision (MAP): $\hat c=\arg\max_c\big[\ln\mathbb P(c)+\sum_j\ln\mathbb P(x_j\mid c)\big]$ (logs avoid underflow).
- Estimation: priors = class frequencies; $\mathbb P(x_j\mid c)$ = frequencies with Laplace smoothing $\frac{n_{jc}+1}{n_c+V}$; continuous features — Gaussian per class.
- Example: spam filter with word indicators; works well despite wrong independence assumption because only the argmax matters.`},
{t:"Total probability rule for expectation: derivation and application", a:String.raw`- For a partition $B_i$: $\mathbb E X=\sum_i\mathbb E(X\mid B_i)\mathbb P(B_i)$. Derivation (discrete): $\mathbb EX=\sum_xx\mathbb P(X=x)=\sum_xx\sum_i\mathbb P(X=x\mid B_i)\mathbb P(B_i)=\sum_i\mathbb P(B_i)\sum_xx\mathbb P(X=x\mid B_i)$.
- General form $\mathbb EX=\mathbb E[\mathbb E(X\mid Y)]$; continuous $\mathbb EX=\int\mathbb E(X\mid Y=y)f_Y(y)dy$.
- Application 1 (geometric mean): $m=1\cdot p+(1+m)q\Rightarrow m=1/p$.
- Application 2 (HHH): condition on T, HT, HHT, HHH: $m=q(1+m)+pq(2+m)+p^2q(3+m)+3p^3$ ⇒ $m=\frac1p+\frac1{p^2}+\frac1{p^3}$ (=14 for fair coin).
- Application 3 (random sums): $\mathbb E\sum_{i=1}^NX_i=\mathbb EN\,\mathbb EX$ (Wald); elevator: $\mathbb EY=10\cdot\frac12=5$.
- Variance analogue: $\operatorname{Var}X=\mathbb E\operatorname{Var}(X\mid Y)+\operatorname{Var}\mathbb E(X\mid Y)$.`},
{t:"Generating functions and the distribution of a sum of independent r.v.'s", a:String.raw`- p.g.f. $G_X(s)=\mathbb Es^X$, m.g.f. $M_X(t)=\mathbb Ee^{tX}$; both determine the distribution (uniqueness).
- For independent $X,Y$: $\mathbb Es^{X+Y}=\mathbb Es^X\mathbb Es^Y$ ⇒ $G_{X+Y}=G_XG_Y$ (same for m.g.f.).
- Examples: $B(n,p)$ = sum of Bernoulli: $(q+ps)^n$; $\mathcal P(\lambda)+\mathcal P(\mu)$: $e^{(\lambda+\mu)(s-1)}$ ⇒ $\mathcal P(\lambda+\mu)$; $N(\mu_1,\sigma_1^2)+N(\mu_2,\sigma_2^2)=N(\mu_1+\mu_2,\sigma_1^2+\sigma_2^2)$; $n$ i.i.d. $\mathcal E(\lambda)$: $(\frac{\lambda}{\lambda-t})^n$ ⇒ $\Gamma(n,\lambda)$; $\chi^2$ additivity.
- Random number of summands: $G_S(s)=G_N(G_X(s))$ (condition on $N$). Poisson–geometric: $e^{\lambda(\frac{ps}{1-qs}-1)}$.
- Moments from derivatives; CLT proof via m.g.f.`},
{t:"Distribution of transformed random vectors; X²+Y² for independent standard normal X,Y", a:String.raw`- Theorem: $(U,V)=g(X,Y)$ one-to-one, smooth: $f_{U,V}(u,v)=f_{X,Y}(x(u,v),y(u,v))\,|J|$, $J=\det\frac{\partial(x,y)}{\partial(u,v)}$.
- Polar coordinates: $X=R\cos\Phi$, $Y=R\sin\Phi$, $|J|=r$. $f_{X,Y}=\frac1{2\pi}e^{-(x^2+y^2)/2}$ ⇒ $f_{R,\Phi}(r,\varphi)=\frac{1}{2\pi}\cdot re^{-r^2/2}$: $R$ and $\Phi$ independent, $\Phi\sim U(0,2\pi)$, $R$ Rayleigh.
- $W=R^2=X^2+Y^2$: $\mathbb P(W\le w)=\mathbb P(R\le\sqrt w)=1-e^{-w/2}$ ⇒ $W\sim\mathcal E(\frac12)=\chi^2_2$.
- Other examples: sum $S=X+Y$ via $(S,Y)$ with $|J|=1$; difference of exponentials = Laplace; Box–Muller method generates normals from uniforms (inverse of this).
- Also by c.d.f.: $\mathbb P(X^2+Y^2\le w)=\iint_{disc}\frac1{2\pi}e^{-r^2/2}\,r\,dr\,d\varphi$.`},
{t:"Why Z² ~ Γ(1/2,1/2)=χ²₁; getting χ²ₙ from normals; its mean and variance", a:String.raw`- c.d.f.: $F_{Z^2}(y)=\mathbb P(-\sqrt y\le Z\le\sqrt y)=2\Phi(\sqrt y)-1$; differentiate: $f(y)=\frac{1}{\sqrt{2\pi y}}e^{-y/2}$, $y>0$.
- Compare with $\Gamma(p,\lambda)$ density $\frac{\lambda^p}{\Gamma(p)}y^{p-1}e^{-\lambda y}$ with $p=\lambda=\frac12$, $\Gamma(\frac12)=\sqrt\pi$: identical ⇒ $Z^2\sim\Gamma(\frac12,\frac12)=\chi^2_1$.
- Gamma additivity (m.g.f. $(\frac{\lambda}{\lambda-t})^p$ multiply): $Z_1^2+\dots+Z_n^2\sim\Gamma(\frac n2,\frac12)=\chi^2_n$.
- Moments: $\mathbb EZ^2=1$, $\mathbb EZ^4=3$ ⇒ $\operatorname{Var}Z^2=2$; so $\mathbb E\chi^2_n=n$, $\operatorname{Var}\chi^2_n=2n$ (or from Gamma: $p/\lambda=n$, $p/\lambda^2=2n$).
- Use: $(n-1)S^2/\sigma^2\sim\chi^2_{n-1}$ — CIs for variance, χ²-tests.`},
{t:"Properties of the gamma distribution Γ(p,λ)", a:String.raw`- Density $\frac{\lambda^p}{\Gamma(p)}x^{p-1}e^{-\lambda x}$, $x>0$; $\mathbb E=p/\lambda$, $\operatorname{Var}=p/\lambda^2$, m.g.f. $(\frac{\lambda}{\lambda-t})^p$.
- Scaling: $X\sim\Gamma(p,\lambda)$ ⇒ $cX\sim\Gamma(p,\lambda/c)$; $\lambda$ is an inverse scale parameter.
- Additivity: $\Gamma(p,\lambda)+\Gamma(q,\lambda)=\Gamma(p+q,\lambda)$ (independent).
- Special cases: $\Gamma(1,\lambda)=\mathcal E(\lambda)$; $\Gamma(n,\lambda)$ = Erlang = $n$-th arrival time of a Poisson process; $\Gamma(\frac n2,\frac12)=\chi^2_n$.
- Interval estimation: for exponential sample $2\lambda\sum X_i\sim\chi^2_{2n}$ ⇒ CI $\big[\frac{\chi^2_{2n,\alpha/2}}{2\sum X_i},\frac{\chi^2_{2n,1-\alpha/2}}{2\sum X_i}\big]$; for normal variance via $\chi^2_{n-1}$.
- Testing: LRT for exponential rate uses $\sum X_i$ with Gamma/χ² distribution; conjugate prior for Poisson/exponential rates.`},
{t:"Derive the Weak Law of Large Numbers", a:String.raw`- Markov inequality: $X\ge0$ ⇒ $\mathbb P(X\ge a)\le\frac{\mathbb EX}{a}$ (since $a\mathbf 1\{X\ge a\}\le X$).
- Chebyshev: apply Markov to $(X-\mu)^2$: $\mathbb P(|X-\mu|\ge a)\le\frac{\sigma^2}{a^2}$.
- For i.i.d. with mean $\mu$, variance $\sigma^2$: $\mathbb E\bar X_n=\mu$, $\operatorname{Var}\bar X_n=\sigma^2/n$ (independence ⇒ variances add).
- Hence $\mathbb P(|\bar X_n-\mu|\ge\varepsilon)\le\frac{\sigma^2}{n\varepsilon^2}\to0$, i.e. $\bar X_n\xrightarrow{\mathbb P}\mu$.
- Without finite variance: Chernoff bound $\mathbb P(\bar X_n\ge a)\le e^{-n\varphi(a)}$, or m.g.f./characteristic functions: $M_{\bar X_n}(t)=M(t/n)^n\to e^{\mu t}$.
- Example: Bernoulli frequencies; sample-size planning.`},
{t:"Why the empirical c.d.f. converges to the c.d.f.", a:String.raw`- **Definition:** for a sample $X_1..X_n$, $\hat F_n(x)=\frac1n\#\{i:X_i\le x\}=\frac1n\sum_i\mathbf 1\{X_i\le x\}$ — a step function jumping by $\frac1n$ at each observation, from 0 to 1. **Example:** data $2,5,5,9$: $\hat F_4=0$ for $x<2$, $\frac14$ on $[2,5)$, $\frac34$ on $[5,9)$, $1$ for $x\ge9$.
- **Key observation:** for fixed $x$, the indicators $\mathbf 1\{X_i\le x\}$ are i.i.d. Bernoulli($F(x)$) ⇒ $n\hat F_n(x)\sim B(n,F(x))$, $\mathbb E\hat F_n(x)=F(x)$ (unbiased), $\operatorname{Var}\hat F_n(x)=\frac{F(x)(1-F(x))}{n}\le\frac1{4n}$.
- **Pointwise convergence with probability 1:** $\hat F_n(x)$ is a sample mean of i.i.d. bounded r.v.'s, so by the **SLLN** $\hat F_n(x)\to F(x)$ almost surely for every fixed $x$ (WLLN/Chebyshev give convergence in probability).
- **Uniform convergence with probability 1 — Glivenko–Cantelli theorem:** $D_n=\sup_x|\hat F_n(x)-F(x)|\to0$ a.s. Idea: use SLLN at finitely many points $x_1<\dots<x_k$ splitting the line into pieces where $F$ grows by $\le\varepsilon$, plus monotonicity of $\hat F_n$ and $F$ between them.
- **Rate:** CLT ⇒ $\sqrt n(\hat F_n(x)-F(x))\xrightarrow{d}N(0,F(1-F))$; error is of order $1/\sqrt n$.
- **Applications:** Kolmogorov test of $H_0:F=F_0$ with $D_n=\sup|\hat F_n-F_0|$ (reject when large; $\sqrt nD_n\to$ Kolmogorov distribution, free of continuous $F_0$); Kolmogorov–Smirnov two-sample test with $\sup|\hat F_n-\hat G_m|$; also justifies Q–Q plots, bootstrap and estimating quantiles from data.`},
{t:"Interval estimator for a scale parameter (exponential or normal)", a:String.raw`- Scale parameter: $X=\theta Y$ where the distribution of $Y$ does not depend on $\theta$ ⇒ $X/\theta$ is a pivot.
- Exponential $f=\frac1\theta e^{-x/\theta}$: $T=\sum X_i\sim\Gamma(n,1/\theta)$ ⇒ $\frac{2T}{\theta}\sim\chi^2_{2n}$.
- $\mathbb P\big(\chi^2_{2n,\alpha/2}\le\frac{2T}{\theta}\le\chi^2_{2n,1-\alpha/2}\big)=1-\alpha$ ⇒ $\theta\in\Big[\frac{2T}{\chi^2_{2n,1-\alpha/2}},\frac{2T}{\chi^2_{2n,\alpha/2}}\Big]$.
- For rate $3\theta$ (seminar): $6\theta T\sim\chi^2_{2n}$ ⇒ $\theta\in\big[\frac{\chi^2_{2n,\alpha/2}}{6T},\frac{\chi^2_{2n,1-\alpha/2}}{6T}\big]$.
- Normal $\sigma$: $\frac{(n-1)S^2}{\sigma^2}\sim\chi^2_{n-1}$ ⇒ $\sigma^2\in\big[\frac{(n-1)S^2}{\chi^2_{1-\alpha/2}},\frac{(n-1)S^2}{\chi^2_{\alpha/2}}\big]$.
- Compare with CLT-based interval $\bar X\pm z\bar X/\sqrt n$ (approximate). Intervals are multiplicative, not symmetric.`},
{t:"Interval estimator for a location parameter (e.g. uniform)", a:String.raw`- Location parameter: $X=a+Y$, distribution of $Y$ free of $a$ ⇒ $X-a$ is a pivot.
- Uniform $U(\theta,\theta+1)$: $M=\min X_i-\theta\sim$ min of $n$ $U(0,1)$, $\mathbb P(M>c)=(1-c)^n$. Since $\theta\le\min X_i$: $\mathbb P(\min X_i-c\le\theta\le\min X_i)=1-(1-c)^n=1-\alpha$ ⇒ $c=1-\alpha^{1/n}$, CI $[\min X_i-(1-\alpha^{1/n}),\min X_i]$.
- $U(0,\theta)$ (scale): $\max X_i/\theta$ has c.d.f. $x^n$ ⇒ $[\max X_i,\ \max X_i\,\alpha^{-1/n}]$.
- Laplace $\frac12e^{-|x-a|}$: $\bar X-a$ symmetric, free of $a$ ⇒ $[\bar X-c_{1-\alpha/2},\bar X+c_{1-\alpha/2}]$ with quantile $c$ of $\bar Y$ (CLT: $c\approx z\sqrt{2/n}$).
- Normal mean (σ known) is the classic location case.`},
{t:"Derive the p-value for the two-sided t-test", a:String.raw`- Setting: $X_i\sim N(\mu,\sigma^2)$, σ unknown, $H_0:\mu=\mu_0$ vs $H_1:\mu\ne\mu_0$.
- Under $H_0$: $\frac{\bar X-\mu_0}{\sigma/\sqrt n}\sim N(0,1)$, $\frac{(n-1)S^2}{\sigma^2}\sim\chi^2_{n-1}$, independent ⇒ $T=\frac{\bar X-\mu_0}{S/\sqrt n}\sim t_{n-1}$.
- Test rejects for large $|T|$: $C=\{|T|>t_{n-1,1-\alpha/2}\}$, size $\alpha$.
- Observed $t$: $p=\mathbb P_{H_0}(|T|\ge|t|)=2\big(1-F_{t_{n-1}}(|t|)\big)$ (symmetry of $t$).
- Equivalence: $p\le\alpha$ ⇔ $|t|\ge t_{n-1,1-\alpha/2}$ ⇔ $\mu_0\notin$ CI.
- Example: $n=9$, $\bar x=4.8$, $s=0.9$, $\mu_0=5$: $t=-0.667$, $p=2(1-F_{t_8}(0.667))\approx0.52$.`},
{t:"Idea behind χ²-test and F-test for variances of normal distributions", a:String.raw`- $S^2$ estimates $\sigma^2$; for normal data $\frac{(n-1)S^2}{\sigma^2}\sim\chi^2_{n-1}$ (Cochran; $n-1$ because $\bar X$ is estimated).
- χ²-test $H_0:\sigma^2=\sigma_0^2$: statistic $\chi^2=\frac{(n-1)S^2}{\sigma_0^2}$; large values support $\sigma^2>\sigma_0^2$, small support $<$; two-sided: both tails.
- F-test: ratio of independent $\chi^2$ divided by d.f. is $F$: $\frac{S_X^2/\sigma_X^2}{S_Y^2/\sigma_Y^2}\sim F_{n-1,m-1}$; under $H_0$ $F=S_X^2/S_Y^2$; values far from 1 contradict $H_0$.
- Both follow from the likelihood-ratio principle.
- Example: $n=20$, $s^2=2.1$: $\chi^2=39.9>30.14$ ⇒ variance larger than 1.
- Assumption of normality is essential (not robust).`},
{t:"Derive the p-value for the χ² or F-test", a:String.raw`- χ²-test, $H_1:\sigma^2>\sigma_0^2$: rejection region $\{\chi^2>\chi^2_{n-1,1-\alpha}\}$; for observed $c$, $p=\mathbb P(\chi^2_{n-1}\ge c)=1-F_{\chi^2_{n-1}}(c)$.
- $H_1:\sigma^2<\sigma_0^2$: $p=F_{\chi^2_{n-1}}(c)$. Two-sided (asymmetric distribution): $p=2\min\{F(c),1-F(c)\}$.
- F-test: $p=1-F_{F_{n-1,m-1}}(f)$ for $H_1:\sigma_X^2>\sigma_Y^2$; two-sided $2\min\{F(f),1-F(f)\}$.
- Justification: p-value = smallest $\alpha$ at which $c$ falls into the rejection region; under $H_0$ it is $U(0,1)$.
- Example: $\chi^2=39.9$, d.f. 19: $p\approx0.0034$; $F=2.5$, d.f. (10,12): $p\approx0.068$.`},
{t:"Idea of the Kolmogorov and Kolmogorov–Smirnov tests", a:String.raw`- Kolmogorov (one-sample) goodness of fit: $H_0:F=F_0$ fully specified, continuous. Statistic $D_n=\sup_x|\hat F_n(x)-F_0(x)|$ (computed at the data points).
- Distribution-free: $F_0(X_i)\sim U(0,1)$, so law of $D_n$ under $H_0$ does not depend on $F_0$; $\sqrt nD_n\to K$ (Kolmogorov distribution), $\mathbb P(K\le x)=1-2\sum(-1)^{k-1}e^{-2k^2x^2}$; critical value at 5% ≈ $1.36/\sqrt n$.
- Reject for large $D_n$; works because $\hat F_n\to F$ uniformly (Glivenko–Cantelli).
- Two-sample K–S: $H_0:F=G$; $D=\sup|\hat F_n-\hat G_m|$, scaled by $\sqrt{\frac{nm}{n+m}}$.
- Caveat: if parameters are estimated from data, standard critical values are too conservative (Lilliefors). Compare to Pearson χ² (needs grouping).`},
{t:"Parameter estimation in linear regression models", a:String.raw`- Model $Y_i=a+bx_i+\varepsilon_i$; OLS: minimize $Q(a,b)=\sum(Y_i-a-bx_i)^2$.
- Normal equations: $\partial_a Q=0\Rightarrow\bar Y=a+b\bar x$; $\partial_bQ=0\Rightarrow\sum x_i(Y_i-a-bx_i)=0$ ⇒ $\hat b=\frac{S_{xy}}{S_{xx}}$, $\hat a=\bar Y-\hat b\bar x$.
- MLE under normal errors: $\ln L=-\frac n2\ln(2\pi\sigma^2)-\frac{Q(a,b)}{2\sigma^2}$ ⇒ same $\hat a,\hat b$; $\hat\sigma^2_{MLE}=SSE/n$ (biased), unbiased $SSE/(n-2)$.
- Matrix form (multiple regression): $\hat\beta=(X^TX)^{-1}X^TY$.
- Example: $x=1..5$, $y=2,4,5,4,5$: $S_{xy}=6$, $S_{xx}=10$, $\hat b=0.6$, $\hat a=2.2$.`},
{t:"Properties of the estimators in linear regression models", a:String.raw`- Linearity: $\hat b=\sum c_iY_i$, $c_i=\frac{x_i-\bar x}{S_{xx}}$, $\sum c_i=0$, $\sum c_ix_i=1$.
- Unbiased: $\mathbb E\hat b=\sum c_i(a+bx_i)=b$; $\mathbb E\hat a=a$.
- Variances: $\operatorname{Var}\hat b=\sigma^2\sum c_i^2=\frac{\sigma^2}{S_{xx}}$; $\operatorname{Var}\hat a=\sigma^2(\frac1n+\frac{\bar x^2}{S_{xx}})$ — smaller when $x$'s are spread out.
- Gauss–Markov: OLS is BLUE (minimal variance among linear unbiased estimators) — needs only uncorrelated, homoscedastic errors.
- Under normality: exact normal distributions, $S^2$ independent, $t_{n-2}$ statistics; consistency when $S_{xx}\to\infty$.`},
{t:"Determination coefficient in linear regression: derivation and interpretation", a:String.raw`- Decomposition: $y_i-\bar y=(\hat y_i-\bar y)+(y_i-\hat y_i)$; the cross term $\sum(\hat y_i-\bar y)e_i=0$ because residuals sum to 0 and are orthogonal to $x$ ⇒ $SST=SSR+SSE$.
- $R^2=\frac{SSR}{SST}=1-\frac{SSE}{SST}$.
- Simple regression: $SSR=\hat b^2S_{xx}=\frac{S_{xy}^2}{S_{xx}}$ ⇒ $R^2=\frac{S_{xy}^2}{S_{xx}S_{yy}}=r_{xy}^2$.
- Interpretation: fraction of variance of $y$ explained by the linear dependence on $x$; $R^2=1$ perfect fit, $0$ — no linear relation.
- Limitations: increases with more regressors (use adjusted $R^2$), doesn't detect non-linearity or causality; relation to $F$-test $F=\frac{R^2(n-2)}{1-R^2}$.`},
{t:"Distribution of interarrival times in a Poisson process", a:String.raw`- $T_1>t$ ⇔ no arrivals in $[0,t]$: $\mathbb P(T_1>t)=\mathbb P(N_t=0)=e^{-\lambda t}$ ⇒ $T_1\sim\mathcal E(\lambda)$.
- $T_2$ given $T_1=s$: $\mathbb P(T_2>t\mid T_1=s)=\mathbb P(\text{no arrivals in }(s,s+t]\mid T_1=s)=e^{-\lambda t}$ by independent and stationary increments ⇒ $T_2\sim\mathcal E(\lambda)$, independent of $T_1$; induction for all $T_k$.
- $S_n=T_1+\dots+T_n\sim\Gamma(n,\lambda)$; alternatively $\mathbb P(S_n>t)=\mathbb P(N_t\le n-1)=\sum_{k<n}e^{-\lambda t}\frac{(\lambda t)^k}{k!}$, differentiate to get $\frac{\lambda^nt^{n-1}e^{-\lambda t}}{(n-1)!}$.
- Memorylessness explains the "waiting-time paradox".
- Converse: i.i.d. exponential gaps generate a Poisson process.`}
];
