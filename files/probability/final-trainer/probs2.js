window.PROBS = window.PROBS.concat([
// ===== T6 Continuous r.v. =====
{tp:"Continuous random variables", src:"Seminar 6, P1", t:"Transformations of a standard normal",
q:String.raw`$Z\sim N(0,1)$. Find the p.d.f. of (a) $2Z-3$; (b) $|Z|$; (c) $Z^2$.`,
h:String.raw`Linear: $f_Y(y)=\frac1{|a|}f_Z\big(\frac{y-b}a\big)$. Non-monotone: start from the c.d.f.`,
s:String.raw`(a) $f(y)=\frac12\varphi\big(\frac{y+3}2\big)=\frac{1}{2\sqrt{2\pi}}e^{-(y+3)^2/8}$, i.e. $N(-3,4)$.
(b) $\mathbb P(|Z|\le y)=2\Phi(y)-1$ ⇒ $f(y)=2\varphi(y)=\sqrt{\frac2\pi}e^{-y^2/2}$, $y>0$.
(c) $\mathbb P(Z^2\le y)=2\Phi(\sqrt y)-1$ ⇒ $f(y)=2\varphi(\sqrt y)\frac{1}{2\sqrt y}=\frac{1}{\sqrt{2\pi y}}e^{-y/2}$, $y>0$ — $\chi^2_1=\Gamma(\frac12,\frac12)$.`,
a:String.raw`(a) $N(-3,4)$; (b) $2\varphi(y)$, $y>0$; (c) $\frac{e^{-y/2}}{\sqrt{2\pi y}}$, $y>0$`},
{tp:"Continuous random variables", src:"Seminar 6, P2", t:"Max and min of uniforms",
q:String.raw`$X_1,\dots,X_n$ i.i.d. $U(0,a)$. Find the c.d.f. and p.d.f. of $U=\max X_i$ and $V=\min X_i$.`,
h:String.raw`$\{\max\le x\}=\cap\{X_i\le x\}$; $\{\min>x\}=\cap\{X_i>x\}$.`,
s:String.raw`$F_U(x)=\big(\frac xa\big)^n$, $f_U(x)=\frac{nx^{n-1}}{a^n}$, $0<x<a$; $\mathbb EU=\frac{n}{n+1}a$.
$F_V(x)=1-\big(1-\frac xa\big)^n$, $f_V(x)=\frac na\big(1-\frac xa\big)^{n-1}$; $\mathbb EV=\frac a{n+1}$.`,
a:String.raw`$F_U=(x/a)^n$; $F_V=1-(1-x/a)^n$`},
{tp:"Continuous random variables", src:"Seminar 6, P3", t:"Sum and difference of exponentials",
q:String.raw`$f_{X,Y}(x,y)=9e^{-3x-3y}$, $x,y\ge0$. (a) Marginals, independence. (b) Distribution of $S=X+Y$. (c) Distribution of $D=X-Y$.`,
h:String.raw`Use $(S,Y)$ and $(D,Y)$ with Jacobian 1; integrate out $Y$.`,
s:String.raw`(a) $f_X=3e^{-3x}$, $f_Y=3e^{-3y}$, product = joint ⇒ independent $\mathcal E(3)$.
(b) $f_{S,Y}(s,y)=9e^{-3s}$, $0\le y\le s$. $f_S(s)=9se^{-3s}$, $s>0$ — $\Gamma(2,3)$.
(c) $f_{D,Y}(d,y)=9e^{-3d-6y}$, $y\ge\max(0,-d)$. For $d\ge0$: $\int_0^\infty9e^{-3d-6y}dy=\frac32e^{-3d}$; for $d<0$: $\int_{-d}^\infty=\frac32e^{3d}$. So $f_D(d)=\frac32e^{-3|d|}$ — Laplace.`,
a:String.raw`$S\sim\Gamma(2,3)$: $9se^{-3s}$; $D$: $\frac32e^{-3|d|}$`},
{tp:"Continuous random variables", src:"Seminar 6, P5", t:"Shopping times (min and |X−Y|)",
q:String.raw`Alice's and Bob's shopping times $X,Y$ are independent exponential with mean 15 min. (a) Distribution and mean of $M=\min(X,Y)$. (b) Distribution of $W=|X-Y|$. (c) Why is $\mathbb EM+\mathbb EW>15$ not a contradiction?`,
h:String.raw`Rate $\lambda=\frac1{15}$. Memorylessness after the first one finishes.`,
s:String.raw`(a) $\mathbb P(M>t)=e^{-2t/15}$ ⇒ $M\sim\mathcal E(\frac2{15})$, $\mathbb EM=7.5$.
(b) When the first finishes, the other's remaining time is again $\mathcal E(\frac1{15})$ by memorylessness ⇒ $W\sim\mathcal E(\frac1{15})$, $\mathbb EW=15$.
(c) $M+W=\max(X,Y)$, and $\mathbb E\max=22.5>15$: we compare with the mean of one shopper, but the max waits for the slower one.`,
a:String.raw`$M\sim\mathcal E(2/15)$, mean 7.5; $W\sim\mathcal E(1/15)$, mean 15; $\mathbb E\max=22.5$`},
{tp:"Continuous random variables", src:"Seminar 6, P6", t:"Uniform on a triangle",
q:String.raw`$f(x,y)=a$ for $x,y>0$, $x+y<1$. Find $a$, marginals, $\mathbb EX$, $\mathbb EXY$, $\operatorname{Cov}(X,Y)$, $f_{X\mid Y}(x\mid0.5)$ and $\mathbb E(X\mid Y=0.5)$.`,
h:String.raw`Area of the triangle is 1/2.`,
s:String.raw`$a=2$. $f_X(x)=\int_0^{1-x}2\,dy=2(1-x)$, $0<x<1$; same for $Y$. Not independent ($f\ne f_Xf_Y$, support is not a rectangle).
$\mathbb EX=\int_0^12x(1-x)dx=\frac13$. $\mathbb EXY=\int_0^1\int_0^{1-x}2xy\,dy\,dx=\int_0^1x(1-x)^2dx=\frac1{12}$.
$\operatorname{Cov}=\frac1{12}-\frac19=-\frac1{36}$.
$f_{X\mid Y}(x\mid0.5)=\frac{2}{2\cdot0.5}=2$ on $(0,0.5)$: $U(0,0.5)$, mean $0.25$.`,
a:String.raw`$a=2$, $f_X=2(1-x)$, $\mathbb EX=1/3$, $\operatorname{Cov}=-1/36$, $\mathbb E(X\mid Y=.5)=1/4$`},
{tp:"Continuous random variables", src:"Seminar 6, P4", t:"Moment generating functions",
q:String.raw`Compute the m.g.f. of (a) $U(a,b)$; (b) $\mathcal E(\lambda)$; (c) $N(\mu,\sigma^2)$, and use (b) to find the mean and variance of $\mathcal E(\lambda)$.`,
h:String.raw`For the normal, complete the square.`,
s:String.raw`(a) $\int_a^b\frac{e^{tx}}{b-a}dx=\frac{e^{tb}-e^{ta}}{t(b-a)}$ ($t\ne0$), $M(0)=1$.
(b) $\int_0^\infty\lambda e^{-(\lambda-t)x}dx=\frac{\lambda}{\lambda-t}$, $t<\lambda$. $M'(0)=\frac1\lambda$, $M''(0)=\frac2{\lambda^2}$ ⇒ $\operatorname{Var}=\frac1{\lambda^2}$.
(c) For $Z$: $\int\frac1{\sqrt{2\pi}}e^{tz-z^2/2}dz=e^{t^2/2}\int\frac1{\sqrt{2\pi}}e^{-(z-t)^2/2}dz=e^{t^2/2}$; $X=\mu+\sigma Z$ ⇒ $M_X(t)=e^{\mu t+\sigma^2t^2/2}$.`,
a:String.raw`$\frac{e^{tb}-e^{ta}}{t(b-a)}$, $\frac{\lambda}{\lambda-t}$, $e^{\mu t+\sigma^2t^2/2}$`},
{tp:"Continuous random variables", src:"Seminar 6, P7", t:"Uncorrelated but dependent normals",
q:String.raw`$Z\sim N(0,1)$, $X=\pm1$ w.p. $\frac12$ independent of $Z$, $Y=XZ$. Show: (a) $Y\sim N(0,1)$; (b) $Z,Y$ dependent; (c) $\operatorname{Cov}(Z,Y)=0$; (d) $Z+Y$ is not normal.`,
h:String.raw`Condition on $X$; note $|Y|=|Z|$.`,
s:String.raw`(a) $\mathbb P(Y\le y)=\frac12\Phi(y)+\frac12\mathbb P(-Z\le y)=\Phi(y)$.
(b) $\mathbb P(|Z|<1,|Y|>1)=0$ but $\mathbb P(|Z|<1)\mathbb P(|Y|>1)>0$.
(c) $\operatorname{Cov}=\mathbb E[XZ^2]=\mathbb EX\,\mathbb EZ^2=0$.
(d) $Z+Y=(1+X)Z$ equals 0 w.p. $\frac12$ — has an atom, so not normal. Lesson: normal marginals don't imply jointly normal.`,
a:String.raw`$\mathbb P(Z+Y=0)=1/2$`},
// ===== T7 Limit theorems =====
{tp:"Limit theorems", src:"Seminar 7, P1", t:"Bounds for Poisson(10)",
q:String.raw`$X\sim\mathcal P(10)$. Bound $p_1=\mathbb P(X\ge40)$ using (a) Markov, (b) one-sided and two-sided Chebyshev; (c) approximate $p_1$ by CLT.`,
h:String.raw`$\mathbb EX=\operatorname{Var}X=10$. One-sided Chebyshev: $\mathbb P(X-\mu\ge a)\le\frac{\sigma^2}{\sigma^2+a^2}$.`,
s:String.raw`(a) $p_1\le\frac{10}{40}=0.25$.
(b) Two-sided: $\mathbb P(|X-10|\ge30)\le\frac{10}{900}\approx0.0111$. One-sided: $\frac{10}{10+900}\approx0.0110$ (slightly better).
(c) $p_1\approx1-\Phi\big(\frac{39.5-10}{\sqrt{10}}\big)=1-\Phi(9.33)\approx0$ (true value $\approx7\cdot10^{-13}$; the Chernoff bound $e^{-10}(10e/40)^{40}\approx9\cdot10^{-12}$).
Also $p_2=\mathbb P(X\le90)\ge1-\frac{10}{90}$ (Markov lower bound), Chebyshev gives $\ge1-\frac{10}{10+6400}$.`,
a:String.raw`Markov 0.25; Chebyshev ≈0.011; CLT ≈ 0`},
{tp:"Limit theorems", src:"Seminar 7, P2", t:"Sum of 120 uniforms",
q:String.raw`$X=U_1+\dots+U_{120}$, $U_i\sim U(0,1)$ i.i.d. (a) Markov bound for $\mathbb P(X\ge80)$; (b) one-sided Chebyshev bounds for $\mathbb P(X\ge80)$ and $\mathbb P(X\ge50)$; (c) what distribution is $X$ close to? (d) approximate both probabilities.`,
h:String.raw`$\mathbb EX=60$, $\operatorname{Var}X=120/12=10$.`,
s:String.raw`(a) $\mathbb P(X\ge80)\le\frac{60}{80}=0.75$.
(b) $\mathbb P(X\ge80)\le\frac{10}{10+400}\approx0.024$. $\mathbb P(X<50)=\mathbb P(60-X>10)\le\frac{10}{110}$ ⇒ $\mathbb P(X\ge50)\ge1-\frac1{11}\approx0.909$.
(c) By CLT $X\approx N(60,10)$.
(d) $\mathbb P(X\ge50)\approx\Phi\big(\frac{10}{\sqrt{10}}\big)=\Phi(3.16)\approx0.9992$; $\mathbb P(X\ge80)\approx1-\Phi(6.32)\approx1.3\cdot10^{-10}$.`,
a:String.raw`$N(60,10)$; $\approx0.9992$ and $\approx10^{-10}$`},
{tp:"Limit theorems", src:"Seminar 7, P3", t:"Gadgets factory",
q:String.raw`Daily production $X_n$ i.i.d., mean 4, variance 25. (a) Approximate $\mathbb P(S_{100}<400)$. (b) Largest $n$ with $\mathbb P(S_n>200+4n)<0.05$. (c) $N$ = first day when total exceeds 1000; approximate $\mathbb P(N>220)$.`,
h:String.raw`$S_n\approx N(4n,25n)$. $\{N>220\}=\{S_{220}\le1000\}$.`,
s:String.raw`(a) $S_{100}\approx N(400,2500)$: $\mathbb P\approx\Phi(0)=0.5$.
(b) $\mathbb P\big(Z>\frac{200}{5\sqrt n}\big)<0.05$ ⇔ $\frac{40}{\sqrt n}>1.645$ ⇔ $n<591.3$ ⇒ $n=591$.
(c) $\mathbb P(S_{220}\le1000)\approx\Phi\big(\frac{1000-880}{5\sqrt{220}}\big)=\Phi(1.62)\approx0.947$.`,
a:String.raw`(a) 0.5; (b) 591; (c) ≈0.947`},
{tp:"Limit theorems", src:"Seminar 7, P4", t:"Max of uniforms converges",
q:String.raw`$X_i$ i.i.d. $U(0,a)$, $Z_n=\max_{i\le n}X_i$. Show (a) $Z_n\xrightarrow{\mathbb P}a$; (b) for $a=1$, $U_n=n(1-Z_n)\xrightarrow{d}\mathcal E(1)$.`,
h:String.raw`$\mathbb P(Z_n\le x)=(x/a)^n$.`,
s:String.raw`(a) For $0<\varepsilon<a$: $\mathbb P(|Z_n-a|>\varepsilon)=\mathbb P(Z_n<a-\varepsilon)=\big(1-\frac\varepsilon a\big)^n\to0$.
(b) $\mathbb P(U_n\le x)=\mathbb P\big(Z_n\ge1-\frac xn\big)=1-\big(1-\frac xn\big)^n\to1-e^{-x}$, $x>0$.`,
a:String.raw`$(1-\varepsilon/a)^n\to0$; limit $1-e^{-x}$`},
{tp:"Limit theorems", src:"Seminar 7, P6", t:"Sample size for estimating mean height",
q:String.raw`Estimate the mean height with $\bar X_n$, $\sigma\approx1$ m. (a) $n$ such that $\operatorname{sd}(\bar X_n)\le1$ cm? (b) $n$ such that Chebyshev guarantees $|\bar X_n-h|\le5$ cm w.p. $\ge0.99$? (c) If heights are in $[1.4,2.0]$, revise using $\sigma^2\le\frac{(b-a)^2}4$.`,
h:String.raw`$\operatorname{Var}\bar X_n=\sigma^2/n$; Chebyshev $\frac{\sigma^2}{n\varepsilon^2}\le0.01$.`,
s:String.raw`(a) $\frac{1}{\sqrt n}\le0.01$ ⇒ $n\ge10\,000$.
(b) $\frac{1}{n\cdot0.05^2}\le0.01$ ⇒ $n\ge40\,000$.
(c) $\sigma\le0.3$: (a) $\frac{0.3}{\sqrt n}\le0.01$ ⇒ $n\ge900$; (b) $\frac{0.09}{n\cdot0.0025}\le0.01$ ⇒ $n\ge3600$.`,
a:String.raw`10000, 40000; revised 900, 3600`},
{tp:"Limit theorems", src:"Colloquium III, Further P1", t:"Airline overbooking",
q:String.raw`Each passenger shows up w.p. 0.9 independently. (a) 324 reservations, 300 seats: probability of overbooking? (b) How many tickets can be sold for 144 seats to be 99% sure there is no overbooking?`,
h:String.raw`$X\sim B(n,0.9)\approx N(0.9n,0.09n)$, continuity correction.`,
s:String.raw`(a) $\mu=291.6$, $\sigma=5.4$: $\mathbb P(X\ge301)\approx1-\Phi\big(\frac{300.5-291.6}{5.4}\big)=1-\Phi(1.65)\approx0.05$.
(b) Need $\mathbb P(X\ge145)\le0.01$: $\frac{144.5-0.9n}{0.3\sqrt n}\ge2.326$. $n=151$: $\frac{8.6}{3.69}=2.33$ ✓; $n=152$: $\frac{7.7}{3.70}=2.08$ ✗. Answer: 151.`,
a:String.raw`(a) ≈0.05; (b) 151`},
{tp:"Limit theorems", src:"Colloquium III, Further P3", t:"Election poll",
q:String.raw`50% support Arman, 20% Barbara, 30% the others. A poll of 1000. (a) Probability that at least 52.5% of polled support Arman? (b) Probability that less than 25% support the others? (c) 200 of 1000 voted for Dorothy: find $\varepsilon$ s.t. $p_D\in[0.2\pm\varepsilon]$ w.p. 0.95.`,
h:String.raw`$\hat p\approx N(p,p(1-p)/n)$.`,
s:String.raw`(a) $\operatorname{sd}=\sqrt{0.25/1000}=0.0158$: $1-\Phi\big(\frac{0.025}{0.0158}\big)=1-\Phi(1.58)\approx0.057$.
(b) $\operatorname{sd}=\sqrt{0.21/1000}=0.0145$: $\Phi\big(\frac{-0.05}{0.0145}\big)=\Phi(-3.45)\approx0.0003$.
(c) $\varepsilon=1.96\sqrt{\frac{0.2\cdot0.8}{1000}}\approx0.025$ (conservative with $p(1-p)\le\frac14$: $0.031$).`,
a:String.raw`(a) ≈0.057; (b) ≈0.0003; (c) ε≈0.025`},
// ===== T9 Estimation =====
{tp:"Point estimation", src:"Seminar 9, P1", t:"c·exp(−x²/θ): MoM, MLE, MSE",
q:String.raw`$X_i$ i.i.d. with $f(x\mid\theta)=c\,e^{-x^2/\theta}$. (a) Identify the family and $c$. (b) MoM estimator. (c) MLE. (d) Unbiased? (e) MSE. (f) Consistent?`,
h:String.raw`Compare with $N(0,\sigma^2)$: $\frac{x^2}{2\sigma^2}=\frac{x^2}\theta$. Hint: $\sum X_i^2\sim\Gamma(\frac n2,\frac1\theta)$.`,
s:String.raw`(a) $N(0,\frac\theta2)$, $c=\frac{1}{\sqrt{\pi\theta}}$.
(b) $\mathbb EX=0$ is useless; use $\mathbb EX^2=\frac\theta2$: $\hat\Theta=\frac2n\sum X_i^2$.
(c) $\ln L=-\frac n2\ln(\pi\theta)-\frac1\theta\sum x_i^2$; $\frac{d}{d\theta}=-\frac n{2\theta}+\frac{\sum x_i^2}{\theta^2}=0$ ⇒ same $\frac2n\sum X_i^2$.
(d) $\mathbb E\hat\Theta=\frac2n\cdot n\frac\theta2=\theta$ — unbiased.
(e) $\operatorname{Var}X^2=\mathbb EX^4-(\mathbb EX^2)^2=3\sigma^4-\sigma^4=2\sigma^4=\frac{\theta^2}2$; $\mathrm{MSE}=\operatorname{Var}\hat\Theta=\frac4{n^2}\cdot n\cdot\frac{\theta^2}2=\frac{2\theta^2}n$.
(f) Yes: unbiased with MSE → 0 (or LLN: $\frac1n\sum X_i^2\to\frac\theta2$).`,
a:String.raw`$\hat\Theta=\frac2n\sum X_i^2$, unbiased, MSE $=2\theta^2/n$, consistent`},
{tp:"Point estimation", src:"Seminar 9, P2", t:"c·exp(−2θx): biased MLE",
q:String.raw`$X_i$ i.i.d., $f(x\mid\theta)=c\,e^{-2\theta x}$, $x>0$. Find $c$, MoM and ML estimators; are they unbiased? MSE? Consistent?`,
h:String.raw`$T=\sum X_i\sim\Gamma(n,2\theta)$; $\mathbb E\frac1T=\frac{2\theta}{n-1}$, $\mathbb E\frac1{T^2}=\frac{(2\theta)^2}{(n-1)(n-2)}$.`,
s:String.raw`$\mathcal E(2\theta)$, $c=2\theta$. $\mathbb EX=\frac1{2\theta}$ ⇒ MoM $\hat\Theta=\frac1{2\bar X}=\frac n{2T}$. MLE: $\ln L=n\ln2\theta-2\theta T$ ⇒ $\frac n\theta=2T$ ⇒ same.
$\mathbb E\hat\Theta=\frac n2\cdot\frac{2\theta}{n-1}=\frac{n}{n-1}\theta$ — biased, asymptotically unbiased.
$\mathbb E\hat\Theta^2=\frac{n^2\theta^2}{(n-1)(n-2)}$; $\mathrm{MSE}=\theta^2\Big[\frac{n^2}{(n-1)(n-2)}-\frac{2n}{n-1}+1\Big]=\frac{(n+2)\theta^2}{(n-1)(n-2)}\to0$ ⇒ consistent (also: $\bar X\to\frac1{2\theta}$ by LLN, continuous mapping).`,
a:String.raw`$\hat\Theta=\frac1{2\bar X}$, $\mathbb E=\frac{n\theta}{n-1}$, MSE $=\frac{(n+2)\theta^2}{(n-1)(n-2)}$`},
{tp:"Point estimation", src:"Seminar 9, P3", t:"Green balls with replacement",
q:String.raw`A box has 10 balls, $\theta$ green. 5 draws with replacement give $0,1,1,0,1$ (1 = green). (a) Distribution of $X_i$? (b) Likelihood for each $\theta$; (c) ML estimate; (d) MLE in general — unbiased? consistent?`,
h:String.raw`$X_i\sim$ Bernoulli$(\theta/10)$.`,
s:String.raw`(a) Bernoulli($\theta/10$), $\theta\in\{0,\dots,10\}$.
(b) $L(\theta)=\big(\frac\theta{10}\big)^3\big(1-\frac\theta{10}\big)^2$.
(c) Max of $p^3(1-p)^2$ at $p=\frac35$ ⇒ $\hat\theta=6$.
(d) $\hat\Theta=10\bar X$ (rounded to an integer if needed); $\mathbb E=10\cdot\frac\theta{10}=\theta$ unbiased; $\operatorname{Var}=\frac{100}{n}\frac\theta{10}(1-\frac\theta{10})\to0$ consistent. MoM gives the same.`,
a:String.raw`$\hat\theta=6$; $\hat\Theta=10\bar X$`},
{tp:"Point estimation", src:"Seminar 9, P4", t:"Discrete four-point model",
q:String.raw`$\mathbb P(X=1)=\frac\theta4$, $\mathbb P(X=2)=\frac{3\theta}4$, $\mathbb P(X=3)=\frac{1-\theta}3$, $\mathbb P(X=4)=\frac{2(1-\theta)}3$. Find the MLE of $\theta$; unbiased? consistent?`,
h:String.raw`Let $n_k$ = number of observations equal to $k$.`,
s:String.raw`$L\propto\theta^{n_1+n_2}(1-\theta)^{n_3+n_4}$ ⇒ $\hat\Theta=\frac{n_1+n_2}{n}$ = fraction of observations in $\{1,2\}$.
$n_1+n_2\sim B(n,\theta)$ ⇒ $\mathbb E\hat\Theta=\theta$ (unbiased), $\operatorname{Var}=\frac{\theta(1-\theta)}n\to0$ (consistent).`,
a:String.raw`$\hat\Theta=\frac{n_1+n_2}n$`},
{tp:"Point estimation", src:"Seminar 9, P5", t:"Support depends on θ",
q:String.raw`$f(x\mid\theta)=\frac{\theta}{x^2}$ for $x\ge\theta$ ($\theta>0$). Find the likelihood and the MLE.`,
h:String.raw`Don't differentiate blindly: the indicator $\mathbf 1\{\theta\le\min x_i\}$ matters.`,
s:String.raw`$L(\theta)=\theta^n\prod x_i^{-2}\cdot\mathbf 1\{\theta\le\min x_i\}$. It increases as $\theta^n$ on $(0,\min x_i]$ and is 0 after. Maximum at the boundary: $\hat\Theta=\min_iX_i$.`,
a:String.raw`$\hat\Theta=\min X_i$`},
{tp:"Point estimation", src:"Seminar 9, P7", t:"Muon decay: (1+θx)/2",
q:String.raw`$f(x\mid\theta)=c\frac{1+\theta x}2$ on $[-1,1]$, $\theta\in[-1,1]$. Find $c$, MoM estimator, its bias and MSE; CLT approximation of $\mathbb P(|\hat\Theta|>0.5)$ for $n=25$, $\theta=0$.`,
h:String.raw`$\mathbb EX=\int_{-1}^1x\frac{1+\theta x}2dx$, $\mathbb EX^2=\frac13$.`,
s:String.raw`$c=1$. $\mathbb EX=\frac\theta3$ ⇒ $\hat\Theta=3\bar X$, unbiased.
$\operatorname{Var}X=\frac13-\frac{\theta^2}9$ ⇒ $\mathrm{MSE}=\frac{9}{n}\big(\frac13-\frac{\theta^2}9\big)=\frac{3-\theta^2}{n}$ → consistent.
$\theta=0$, $n=25$: $\hat\Theta\approx N(0,0.12)$, $\mathbb P(|\hat\Theta|>0.5)\approx2(1-\Phi(1.443))\approx0.149$. (MLE has no closed form: solve $\sum\frac{x_i}{1+\theta x_i}=0$ numerically.)`,
a:String.raw`$\hat\Theta=3\bar X$, MSE $=\frac{3-\theta^2}n$, prob ≈0.149`},
// ===== T10 CIs & Bayes =====
{tp:"Interval & Bayesian estimation", src:"Seminar 10, P1", t:"Exact CI for an exponential rate",
q:String.raw`$X_i$ i.i.d., $f=c\,e^{-3\theta x}$, $x>0$. (a) $c$; (b) is $\theta$ a scale parameter? (c) distribution of $T=\sum X_i$ and of $6\theta T$; (d) $100(1-\alpha)\%$ CI for $\theta$.`,
h:String.raw`$\Gamma(n,\lambda)$ scaled by $c$ is $\Gamma(n,\lambda/c)$; $\Gamma(n,\frac12)=\chi^2_{2n}$.`,
s:String.raw`(a) $\mathcal E(3\theta)$, $c=3\theta$. (b) $1/\theta$ is a scale parameter ($X=\frac{1}{3\theta}Y$, $Y\sim\mathcal E(1)$); $\theta$ itself is an inverse scale.
(c) $T\sim\Gamma(n,3\theta)$; $6\theta T\sim\Gamma(n,\frac12)=\chi^2_{2n}$ — a pivot.
(d) $\chi^2_{2n,\alpha/2}\le6\theta T\le\chi^2_{2n,1-\alpha/2}$ ⇒ $\theta\in\Big[\dfrac{\chi^2_{2n,\alpha/2}}{6T},\ \dfrac{\chi^2_{2n,1-\alpha/2}}{6T}\Big]$.`,
a:String.raw`$\Big[\frac{\chi^2_{2n,\alpha/2}}{6T},\frac{\chi^2_{2n,1-\alpha/2}}{6T}\Big]$`},
{tp:"Interval & Bayesian estimation", src:"Classic", t:"t-interval and variance interval",
q:String.raw`A normal sample of size $n=16$ has $\bar x=10.3$, $s=2$. Find 95% confidence intervals for $\mu$ and for $\sigma^2$. ($t_{15,0.975}=2.131$, $\chi^2_{15,0.025}=6.262$, $\chi^2_{15,0.975}=27.488$.)`,
h:String.raw`$\frac{\bar X-\mu}{S/\sqrt n}\sim t_{15}$; $\frac{15S^2}{\sigma^2}\sim\chi^2_{15}$.`,
s:String.raw`$\mu$: $10.3\pm2.131\cdot\frac2{4}=10.3\pm1.066=[9.23,\ 11.37]$.
$\sigma^2$: $\Big[\frac{15\cdot4}{27.488},\frac{15\cdot4}{6.262}\Big]=[2.18,\ 9.58]$; for $\sigma$: $[1.48,3.10]$.`,
a:String.raw`$\mu\in[9.23,11.37]$, $\sigma^2\in[2.18,9.58]$`},
{tp:"Interval & Bayesian estimation", src:"Seminar 10, P3", t:"Approximate CI for Poisson mean",
q:String.raw`$f(x\mid\theta)=c\,\theta^x/x!$, $x\in\mathbb Z_+$. Identify the family, distribution of $S_n=\sum X_i$, and give an approximate $100(1-\alpha)\%$ CI for $\theta$.`,
h:String.raw`$c=e^{-\theta}$; CLT for $\bar X$.`,
s:String.raw`$\mathcal P(\theta)$, $c=e^{-\theta}$; $\theta$ is neither location nor scale. $S_n\sim\mathcal P(n\theta)$.
CLT: $\frac{\bar X-\theta}{\sqrt{\theta/n}}\approx N(0,1)$. Replacing $\theta$ in the variance by $\bar X$ (or by $S^2$, with $t_{n-1}$ quantiles): $\bar X\pm z_{1-\alpha/2}\sqrt{\bar X/n}$ (or $\bar X\pm t_{n-1,1-\alpha/2}S/\sqrt n$).`,
a:String.raw`$\bar X\pm z_{1-\alpha/2}\sqrt{\bar X/n}$`},
{tp:"Interval & Bayesian estimation", src:"Seminar 10, P4", t:"Beta prior for a coin",
q:String.raw`Prior for $\theta=\mathbb P(H)$: $f(x)=6x(1-x)$ on $(0,1)$. 10 flips gave 7 heads. Find the posterior and the Bayes estimate (quadratic loss).`,
h:String.raw`Posterior ∝ likelihood × prior. $\mathbb E\,\mathrm{Beta}(r,s)=\frac r{r+s}$.`,
s:String.raw`Prior $\mathrm{Beta}(2,2)$. Likelihood $\propto\theta^7(1-\theta)^3$. Posterior $\propto\theta^8(1-\theta)^4$ ⇒ $\mathrm{Beta}(9,5)$: $\pi(\theta\mid x)=\frac{\theta^8(1-\theta)^4}{B(9,5)}$.
Bayes estimate $=\frac9{14}\approx0.643$ (between MLE 0.7 and prior mean 0.5).`,
a:String.raw`$\mathrm{Beta}(9,5)$, $\hat\theta_B=9/14$`},
{tp:"Interval & Bayesian estimation", src:"Seminar 10, P5", t:"Battery lifetime with shifted exponential",
q:String.raw`Lifetime density $f(x\mid\theta)=e^{-(x-\theta)}$ for $x>\theta>0$; prior $\pi(\theta)=2e^{-2\theta}$. Given one observation $x$, find the posterior and the Bayes estimate.`,
h:String.raw`The likelihood is nonzero only for $\theta<x$.`,
s:String.raw`$\pi(\theta\mid x)\propto e^{-(x-\theta)}\cdot2e^{-2\theta}\propto e^{-\theta}$, $0<\theta<x$ ⇒ $\pi(\theta\mid x)=\frac{e^{-\theta}}{1-e^{-x}}$ — exponential(1) truncated to $(0,x)$.
$\hat\theta_B=\frac{\int_0^x\theta e^{-\theta}d\theta}{1-e^{-x}}=\frac{1-(1+x)e^{-x}}{1-e^{-x}}$.`,
a:String.raw`$\hat\theta_B=\frac{1-(1+x)e^{-x}}{1-e^{-x}}$`},
{tp:"Interval & Bayesian estimation", src:"Colloquium III, Further P6", t:"Gamma prior for chip lifetimes",
q:String.raw`Chip lifetimes are $\mathcal E(\lambda)$; prior $g(\lambda)=\frac{\lambda^2e^{-\lambda}}2$. The first 20 chips have average life 4.6 h. Find the posterior and the Bayes estimate of $\lambda$.`,
h:String.raw`Gamma prior is conjugate: $\Gamma(\alpha,\beta)\to\Gamma(\alpha+n,\beta+\sum x_i)$.`,
s:String.raw`Prior $\Gamma(3,1)$. Likelihood $\lambda^{20}e^{-92\lambda}$ ($\sum x_i=20\cdot4.6=92$).
Posterior $\propto\lambda^{22}e^{-93\lambda}$ ⇒ $\Gamma(23,93)$. Bayes estimate $=\frac{23}{93}\approx0.247$ per hour.`,
a:String.raw`$\Gamma(23,93)$, $\hat\lambda=23/93\approx0.247$`},
// ===== T11-12 Testing =====
{tp:"Hypothesis testing", src:"Seminar 11, P1", t:"Honey jars: LRT",
q:String.raw`Volume $X\sim N(\mu,2)$. Derive the likelihood-ratio test at $\alpha=0.05$ for $H_0:\mu=10$ vs $H_1:\mu<10$ based on $n$ jars.`,
h:String.raw`For $\mu_1<10$: $\frac{L(\mu_1)}{L(10)}$ is a decreasing function of $\bar x$.`,
s:String.raw`$\ln\frac{L(\mu_1)}{L(10)}=\frac{1}{2\sigma^2}\sum[(x_i-10)^2-(x_i-\mu_1)^2]=\frac{n(\mu_1-10)}{\sigma^2}\big(\bar x-\frac{10+\mu_1}2\big)$, decreasing in $\bar x$ when $\mu_1<10$.
So reject when $\bar X<c$. Size: $\mathbb P_{10}(\bar X<c)=\Phi\big(\frac{c-10}{\sqrt{2/n}}\big)=0.05$ ⇒ $c=10-1.645\sqrt{2/n}$.
The region doesn't depend on $\mu_1$ ⇒ UMP test for $\mu<10$.`,
a:String.raw`Reject if $\bar X<10-1.645\sqrt{2/n}$`},
{tp:"Hypothesis testing", src:"Seminar 11, P2", t:"Single observation, θ/(θ+x)²",
q:String.raw`$p(x\mid\theta)=\frac{\theta}{(\theta+x)^2}$, $x>0$. From one observation find the best rejection region of size 0.05 for $H_0:\theta=1$ vs $H_1:\theta=2$ and its type II error.`,
h:String.raw`$\mathbb P_\theta(X>c)=\frac{\theta}{\theta+c}$.`,
s:String.raw`$\frac{p(x\mid2)}{p(x\mid1)}=\frac{2(1+x)^2}{(2+x)^2}$, increasing in $x$ ⇒ by Neyman–Pearson reject when $X>c$.
$\mathbb P_1(X>c)=\frac1{1+c}=0.05$ ⇒ $c=19$.
$\beta=\mathbb P_2(X\le19)=1-\frac2{21}=\frac{19}{21}\approx0.905$ (low power with one observation).`,
a:String.raw`$C=\{x>19\}$, $\beta=19/21$`},
{tp:"Hypothesis testing", src:"Seminar 11, P3", t:"Exponential mean: θ=2 vs θ=1",
q:String.raw`$X_i$ i.i.d. $\mathcal E(1/\theta)$ (mean $\theta$). Test $H_0:\theta=2$ vs $H_1:\theta=1$: find the LRT statistic, its distribution, the rejection region of size $\alpha$, and the power. Evaluate for $n=10$, $\alpha=0.05$.`,
h:String.raw`$\frac{2T}{\theta}\sim\chi^2_{2n}$ for $T=\sum X_i$.`,
s:String.raw`$L(\theta)=\theta^{-n}e^{-T/\theta}$; $\frac{L(1)}{L(2)}=2^ne^{-T/2}$ — large when $T$ is small ⇒ reject if $T<c$.
Under $H_0$: $T=\frac{2T}{2}\sim\chi^2_{2n}$ ⇒ $c=\chi^2_{2n,\alpha}$.
Power: under $H_1$, $2T\sim\chi^2_{2n}$: $\mathbb P_1(T<c)=F_{\chi^2_{2n}}(2c)$.
$n=10$: $c=\chi^2_{20,0.05}=10.85$; power $=F_{\chi^2_{20}}(21.7)\approx0.64$, $\beta\approx0.36$.`,
a:String.raw`Reject if $\sum X_i<\chi^2_{2n,\alpha}$; $n=10$: $c=10.85$, power ≈0.64`},
{tp:"Hypothesis testing", src:"Classic (z-test)", t:"One-sided z-test and its power",
q:String.raw`$n=25$ observations from $N(\mu,1.5^2)$, $\bar x=10.6$. Test $H_0:\mu=10$ vs $H_1:\mu>10$ at 5%: statistic, decision, p-value. What is the power at $\mu=10.5$?`,
h:String.raw`$Z=\frac{\bar X-10}{0.3}$.`,
s:String.raw`$z=\frac{0.6}{0.3}=2>1.645$ ⇒ reject $H_0$. $p=1-\Phi(2)\approx0.023$.
Power at 10.5: reject when $\bar X>10+1.645\cdot0.3=10.49$: $\mathbb P_{10.5}(\bar X>10.49)=1-\Phi\big(\frac{-0.0065}{0.3}\big)\approx0.51$.`,
a:String.raw`$z=2$, reject, $p\approx0.023$, power ≈0.51`},
{tp:"Hypothesis testing", src:"Classic (t-test)", t:"Two-sided t-test",
q:String.raw`$n=9$, $\bar x=4.8$, $s=0.9$ from a normal population. Test $H_0:\mu=5$ vs $H_1:\mu\ne5$ at 5% ($t_{8,0.975}=2.306$). Give the p-value.`,
h:String.raw`$T=\frac{\bar X-5}{S/3}\sim t_8$.`,
s:String.raw`$t=\frac{-0.2}{0.3}=-0.667$; $|t|<2.306$ ⇒ do not reject. $p=2(1-F_{t_8}(0.667))\approx0.52$.`,
a:String.raw`$t=-0.67$, $p\approx0.52$, don't reject`},
{tp:"Hypothesis testing", src:"Classic (χ², F)", t:"Tests for variances",
q:String.raw`(a) $n=20$, $s^2=2.1$: test $H_0:\sigma^2=1$ vs $\sigma^2>1$ at 5% ($\chi^2_{19,0.95}=30.14$). (b) Two samples: $s_X^2=12.5$ ($n=11$), $s_Y^2=5$ ($m=13$): test $H_0:\sigma_X^2=\sigma_Y^2$ vs $\sigma_X^2>\sigma_Y^2$ ($F_{10,12,0.95}=2.75$).`,
h:String.raw`$\chi^2=\frac{(n-1)S^2}{\sigma_0^2}$; $F=S_X^2/S_Y^2$.`,
s:String.raw`(a) $\chi^2=19\cdot2.1=39.9>30.14$ ⇒ reject; $p\approx0.003$.
(b) $F=2.5<2.75$ ⇒ do not reject; $p\approx0.068$.`,
a:String.raw`(a) reject ($\chi^2=39.9$); (b) not reject ($F=2.5$)`},
{tp:"Hypothesis testing", src:"Classic (two-sample t)", t:"Equality of two means",
q:String.raw`Two independent normal samples, $n=m=10$: $\bar x=5.2$, $s_X^2=1.2$; $\bar y=4.4$, $s_Y^2=1.0$. Assuming equal variances, test $H_0:\mu_X=\mu_Y$ vs $\ne$ at 5% ($t_{18,0.975}=2.101$).`,
h:String.raw`$S_p^2=\frac{9\cdot1.2+9\cdot1.0}{18}$.`,
s:String.raw`$S_p^2=1.1$; $t=\frac{0.8}{\sqrt{1.1}\sqrt{0.2}}=\frac{0.8}{0.469}=1.71<2.101$ ⇒ do not reject; $p\approx0.105$.`,
a:String.raw`$t=1.71$, not rejected`},
{tp:"Hypothesis testing", src:"Classic (Pearson χ²)", t:"Is the die fair?",
q:String.raw`A die rolled 60 times gave counts $5,8,9,8,10,20$ for faces 1..6. Test fairness at 5% ($\chi^2_{5,0.95}=11.07$).`,
h:String.raw`Expected count 10 each; d.f. $=6-1$.`,
s:String.raw`$\chi^2=\frac{25+4+1+4+0+100}{10}=13.4>11.07$ ⇒ reject: the die is not fair. $p\approx0.02$.`,
a:String.raw`$\chi^2=13.4$, reject`},
{tp:"Hypothesis testing", src:"Seminar 11, P4", t:"Poisson rate: 24 vs 12",
q:String.raw`$X_i$ i.i.d. $\mathcal P(\theta)$, test $H_0:\theta=24$ vs $H_1:\theta=12$. Find the LRT statistic and its distribution, and an (approximate) rejection region of size $\alpha$.`,
h:String.raw`$\frac{L(12)}{L(24)}=2^{-S}e^{12n}$ with $S=\sum X_i$.`,
s:String.raw`$\frac{L(12)}{L(24)}=\big(\frac12\big)^Se^{12n}$ — large when $S$ is small ⇒ reject if $S\le c$.
$S\sim\mathcal P(24n)$ under $H_0$; exact $c$ = largest with $\mathbb P(\mathcal P(24n)\le c)\le\alpha$. Normal approx.: $c\approx24n-z_{1-\alpha}\sqrt{24n}$.
$n=1$, $\alpha=0.05$: exact $c=15$ (size 0.034); power $\mathbb P(\mathcal P(12)\le15)\approx0.84$.`,
a:String.raw`Reject if $\sum X_i\le c$, $c\approx24n-1.645\sqrt{24n}$`},
// ===== T13 Regression =====
{tp:"Linear regression", src:"Seminar 13 (by hand)", t:"Fit a regression line",
q:String.raw`Data: $x=1,2,3,4,5$; $y=2,4,5,4,5$. Find $\hat a$, $\hat b$, $SST$, $SSR$, $SSE$, $R^2$ and $\hat\sigma^2$.`,
h:String.raw`$\hat b=S_{xy}/S_{xx}$, $\hat a=\bar y-\hat b\bar x$.`,
s:String.raw`$\bar x=3$, $\bar y=4$. Deviations $x$: $-2,-1,0,1,2$; $y$: $-2,0,1,0,1$.
$S_{xx}=10$, $S_{xy}=4+0+0+0+2=6$ ⇒ $\hat b=0.6$, $\hat a=4-1.8=2.2$.
$SST=4+0+1+0+1=6$, $SSR=\hat b^2S_{xx}=3.6$, $SSE=2.4$, $R^2=0.6$, $\hat\sigma^2=\frac{2.4}{3}=0.8$.
$\operatorname{se}(\hat b)=\sqrt{0.8/10}=0.283$, $t=0.6/0.283=2.12<t_{3,0.975}=3.18$ — slope not significant at 5%.`,
a:String.raw`$\hat y=2.2+0.6x$, $R^2=0.6$, $\hat\sigma^2=0.8$`},
// ===== T14 Markov chains =====
{tp:"Markov chains", src:"Seminar 14, P1", t:"Toss until HHH",
q:String.raw`A coin ($\mathbb P(H)=p$) is tossed until three heads in a row. State $i$ = current run of heads ($0..3$). Write $P$, classify states and find the expected number of tosses from state 0.`,
h:String.raw`First-step equations $m_i=1+\sum_jp_{ij}m_j$, $m_3=0$.`,
s:String.raw`$P$: from $i<3$: to $i+1$ w.p. $p$, to 0 w.p. $q$; state 3 absorbing. States 0,1,2 transient, 3 absorbing (limiting distribution $(0,0,0,1)$).
$m_2=1+qm_0$, $m_1=1+pm_2+qm_0$, $m_0=1+pm_1+qm_0$.
Solve: $m_0=\frac1p+\frac1{p^2}+\frac1{p^3}$; fair coin: $2+4+8=14$.`,
a:String.raw`$m_0=\frac1p+\frac1{p^2}+\frac1{p^3}$ (14 for $p=\frac12$)`},
{tp:"Markov chains", src:"Seminar 14, P2", t:"Two urns (Bernoulli–Laplace)",
q:String.raw`3 white and 3 black balls, 3 in each urn. State $i$ = number of white balls in urn 1. Each step one random ball from each urn is swapped. Find $P$ and the limiting distribution.`,
h:String.raw`Urn 1: $i$ white, $3-i$ black; urn 2: $3-i$ white, $i$ black.`,
s:String.raw`$p_{i,i-1}=\frac{i}{3}\cdot\frac{i}{3}=\frac{i^2}9$, $p_{i,i+1}=\frac{(3-i)^2}9$, $p_{ii}=\frac{2i(3-i)}9$.
Rows: $0:(0,1,0,0)$; $1:(\frac19,\frac49,\frac49,0)$; $2:(0,\frac49,\frac49,\frac19)$; $3:(0,0,1,0)$.
Irreducible, aperiodic (loops) ⇒ $\pi_i=\frac{\binom3i^2}{\binom63}$: $\pi=\big(\frac1{20},\frac9{20},\frac9{20},\frac1{20}\big)$ (check: $\pi_0=\frac19\pi_1$ ✓).`,
a:String.raw`$\pi=(1/20,9/20,9/20,1/20)$`},
{tp:"Markov chains", src:"Seminar 14, P4", t:"Die: 1,1 vs 1,2",
q:String.raw`A die is rolled until "1,1" (Alice wins) or "1,2" (Bob wins). Find the winning probabilities. Also find the expected number of rolls until "1,1" alone and until "1,2" alone.`,
h:String.raw`States: S (last roll not 1), O (last roll 1), absorbing A, B.`,
s:String.raw`From O: to A w.p. $\frac16$, to B w.p. $\frac16$, to S w.p. $\frac46$. By symmetry from O both are equally likely ⇒ $\mathbb P(\text{Alice})=\frac12$.
Until 11: $m_S=1+\frac16m_O+\frac56m_S$, $m_O=1+\frac56m_S$ ⇒ $m_S=42$.
Until 12: $m_O=1+\frac16m_O+\frac46m_S$ (a 1 keeps you in O), $m_S=1+\frac16m_O+\frac56m_S$ ⇒ $m_S=36$.
No contradiction: "12" occurs sooner on average, but the race is fair because after a 1 both patterns need exactly one specific roll.`,
a:String.raw`1/2 each; 42 and 36 rolls`},
{tp:"Markov chains", src:"Seminar 14, P5", t:"Arman's umbrellas",
q:String.raw`Arman has 2 umbrellas; it rains w.p. $p$ on each trip. State = number of umbrellas at his current location. Find $P$, the limiting distribution, and the long-run probability of getting wet on a trip.`,
h:String.raw`From 0 he arrives where both umbrellas are.`,
s:String.raw`$P$: $0\to2$ w.p. 1; $1\to2$ w.p. $p$, $1\to1$ w.p. $q$; $2\to1$ w.p. $p$, $2\to0$ w.p. $q$.
$\pi_0=q\pi_2$, $\pi_1=q\pi_1+p\pi_2$ ⇒ $\pi_1=\pi_2$. Normalize: $\pi=\big(\frac q{3-p},\frac1{3-p},\frac1{3-p}\big)$.
Wet on a trip = state 0 and rain: $\frac{pq}{3-p}$. In general with $n$ umbrellas: $\frac{pq}{n+q}$.`,
a:String.raw`$\pi_0=\frac q{3-p}$; $\mathbb P(\text{wet})=\frac{pq}{3-p}$`},
{tp:"Markov chains", src:"Seminar 14, P8", t:"Flea on a triangle",
q:String.raw`A flea jumps between triangle vertices, clockwise w.p. $\frac23$, counter-clockwise w.p. $\frac13$. Find $P$, the stationary distribution, and the probability to be back after $n$ hops.`,
h:String.raw`$P$ is doubly stochastic. Eigenvalues of a circulant matrix: $\frac23\omega+\frac13\bar\omega$, $\omega=e^{2\pi i/3}$.`,
s:String.raw`$P=\begin{pmatrix}0&\frac23&\frac13\\\frac13&0&\frac23\\\frac23&\frac13&0\end{pmatrix}$; doubly stochastic ⇒ $\pi=(\frac13,\frac13,\frac13)$.
Other eigenvalues $-\frac12\pm\frac{\sqrt3}6i=\frac1{\sqrt3}e^{\pm i5\pi/6}$. So $P^n_{00}=\frac13+\frac23\big(\frac1{\sqrt3}\big)^n\cos\frac{5\pi n}6\to\frac13$. Check: $n=1$: 0; $n=2$: $\frac49$.`,
a:String.raw`$\pi$ uniform; $P^n_{00}=\frac13+\frac23 3^{-n/2}\cos\frac{5\pi n}6$`},
// ===== T15 Poisson processes =====
{tp:"Poisson & Bernoulli processes", src:"Seminar 15, P2", t:"Quick Poisson process facts",
q:String.raw`$(N_t)$ is a Poisson process of rate $\lambda$. Compute (a) $\mathbb P(N_5\ge2\mid N_{10}=5)$; (b) $\mathbb E(N_7\mid N_{10}=7)$; (c) $\mathbb E(N_{10}\mid N_7=7)$; (d) $\mathbb E(N_7N_{10})$.`,
h:String.raw`$N_s\mid N_t=n\sim B(n,s/t)$; independent increments.`,
s:String.raw`(a) $N_5\mid N_{10}=5\sim B(5,\frac12)$: $1-\frac1{32}-\frac5{32}=\frac{13}{16}$.
(b) $B(7,0.7)$: $4.9$.
(c) $7+\mathbb E(N_{10}-N_7)=7+3\lambda$.
(d) $\mathbb E[N_7(N_7+(N_{10}-N_7))]=\mathbb EN_7^2+\mathbb EN_7\cdot3\lambda=7\lambda+49\lambda^2+21\lambda^2=7\lambda+70\lambda^2$.`,
a:String.raw`$13/16$; $4.9$; $7+3\lambda$; $7\lambda+70\lambda^2$`},
{tp:"Poisson & Bernoulli processes", src:"Seminar 15, P5", t:"Votes for Arman",
q:String.raw`Votes arrive as a Poisson process of rate 60/hour from 8:00; each vote is for Arman w.p. 0.5. (a) Given 300 votes by 13:00, probability Arman got $n$ of them? (b) ... got $n$ of them by noon? (c) Density of the arrival time $T$ of the first Arman vote.`,
h:String.raw`Given the total, votes are i.i.d. uniform in time and i.i.d. in choice. Splitting.`,
s:String.raw`(a) $B(300,\frac12)$: $\binom{300}n2^{-300}$.
(b) Each vote is before noon (4 of 5 hours) and for Arman independently: $B(300,\frac45\cdot\frac12)=B(300,0.4)$.
(c) Arman's votes form a Poisson process of rate 30/hour ⇒ $T\sim\mathcal E(30)$: $f(t)=30e^{-30t}$ ($t$ in hours after 8:00).`,
a:String.raw`$B(300,1/2)$; $B(300,0.4)$; $\mathcal E(30)$`},
{tp:"Poisson & Bernoulli processes", src:"Seminar 15, P6", t:"Power surges during maintenance",
q:String.raw`Surges form a Poisson process of rate 4/hour; protection is off for 15 min. (a) Probability that at least one surge occurs? that at least two occur? (b) If the off time is exponential with mean 10 min, probability of at least one surge?`,
h:String.raw`$N_{1/4}\sim\mathcal P(1)$; race of exponentials.`,
s:String.raw`(a) $1-e^{-1}\approx0.632$; $1-e^{-1}-e^{-1}=1-2e^{-1}\approx0.264$.
(b) Surge time $\mathcal E(4)$ vs end of service $\mathcal E(6)$ (per hour): $\mathbb P=\frac4{4+6}=0.4$.`,
a:String.raw`0.632; 0.264; 0.4`},
{tp:"Poisson & Bernoulli processes", src:"Seminar 15, P9", t:"Bank customers given 4 in an hour",
q:String.raw`Customers arrive at rate 4/hour; 4 arrived during the first hour. Find the probability that (a) none arrived in the first 15 min; (b) at least one arrived in the first 30 min.`,
h:String.raw`$N_s\mid N_1=4\sim B(4,s)$.`,
s:String.raw`(a) $N_{1/4}\mid N_1=4\sim B(4,\frac14)$: $(\frac34)^4=\frac{81}{256}\approx0.316$.
(b) $1-(\frac12)^4=\frac{15}{16}$.`,
a:String.raw`$(3/4)^4\approx0.316$; $15/16$`},
{tp:"Poisson & Bernoulli processes", src:"Seminar 15, P3–4", t:"Compound sums (bus weights)",
q:String.raw`Passengers arrive as a Poisson process of rate $\lambda$; buses come every $t$ minutes; weights are i.i.d. with mean $\mu$, variance $\sigma^2$. Find the mean and variance of the total weight boarding one bus.`,
h:String.raw`Condition on $N\sim\mathcal P(\lambda t)$: $\mathbb E(W\mid N)=N\mu$, $\operatorname{Var}(W\mid N)=N\sigma^2$.`,
s:String.raw`$\mathbb EW=\mathbb E[N\mu]=\lambda t\mu$.
$\operatorname{Var}W=\mathbb E\operatorname{Var}(W\mid N)+\operatorname{Var}\mathbb E(W\mid N)=\lambda t\sigma^2+\mu^2\lambda t=\lambda t(\sigma^2+\mu^2)$.
Same idea for calls before a battery dies (time $T$ with mean $m$, variance $s^2$): $\mathbb EN(T)=\lambda m$, $\operatorname{Var}N(T)=\lambda m+\lambda^2s^2$.`,
a:String.raw`$\lambda t\mu$; $\lambda t(\sigma^2+\mu^2)$`},
{tp:"Poisson & Bernoulli processes", src:"Seminar 15, P8", t:"Crossing the road",
q:String.raw`Cars pass at rate 10/min (Poisson). Arman needs $s$ seconds to cross. (a) Probability of no car during crossing for $s=5$? (b) If he survives one car but not two, probability for $s=5$?`,
h:String.raw`$N_s\sim\mathcal P(10s/60)$.`,
s:String.raw`(a) $e^{-50/60}=e^{-5/6}\approx0.435$.
(b) $\mathbb P(N_s\le1)=e^{-5/6}(1+\frac56)\approx0.797$. Equivalently $\mathbb P(S_2>s)$ with $S_2\sim\Gamma(2,\lambda)$.`,
a:String.raw`0.435; 0.797`}
]);
