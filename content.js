// Everything you are likely to edit lives in this file.
// Leave a detail empty ("") and the site shows a dashed "To add" box in its place.
const SITE = {
  draft: false,    // false hides the draft notice, the dashed boxes and empty sections
  youtube: "https://www.youtube.com/channel/UCNGkEjcONdALeyiW7ARn48g",    // full channel link, e.g. https://www.youtube.com/@yourchannel
  whatsapp: "",   // number with country code, digits only
  email: "",
  photo: "saheb-sir.jpg",   // image file in this folder; give a new photo a new file name
  bio: "",        // two or three sentences for the About page
  qualifications: [
    "MSc (Mathematics)",
    "M.Tech (Math and Computing) from IIT Madras",
    "GATE AIR 50",
    "SET/NET qualified",
    "MTTS alumni"
  ],
  experience: [   // past and present teaching posts
    "Ex-faculty, SGGS IE&T, Nanded (Government Autonomous)",
    "Ex-faculty, School of Mathematical Sciences, SRTM University, Nanded"
  ],
  classes: "",    // where and when you teach, online or offline
  notices: [],    // { date: "5 Jan 2027", text: "..." }
  lectures: [],   // { unit: "Limits", title: "...", url: "https://..." }
  assignments: [] // { unit: "Limits", title: "...", url: "https://..." }
};

// The 14 mathematics units of the JEE Main syllabus.
const UNITS = [
  "Sets, relations and functions", "Complex numbers and quadratics", "Matrices and determinants",
  "Permutations and combinations", "Binomial theorem", "Sequences and series",
  "Limits, continuity and differentiability", "Integral calculus", "Differential equations",
  "Coordinate geometry", "Three dimensional geometry", "Vector algebra",
  "Statistics and probability", "Trigonometry"
];

// u: unit number (0 to 13), l: "Main" or "Advanced" level, q: question, s: solution.
// Multiple choice: o = options, a = index of the right one. Numerical: a = the number, no o.
const r = String.raw;
const QUESTIONS = [
{id:"fn1",u:0,l:"Main",q:r`The domain of $f(x)=\sqrt{\log_{1/2}\left(\dfrac{x-1}{x+5}\right)}$ is`,o:[r`$(1,\infty)$`,r`$(-\infty,-5)\cup(1,\infty)$`,r`$[1,\infty)$`,r`$(-5,1)$`],a:0,s:r`The base is less than 1, so we need $0<\dfrac{x-1}{x+5}\le 1$. The right inequality gives $\dfrac{-6}{x+5}\le 0$, so $x>-5$. With $x>-5$, the left inequality gives $x>1$. The domain is $(1,\infty)$.`},
{id:"qd1",u:1,l:"Main",q:r`If $\alpha,\beta$ are the roots of $x^2-4x+1=0$, find $\alpha^3+\beta^3$.`,a:52,s:r`$\alpha+\beta=4$ and $\alpha\beta=1$. So $\alpha^3+\beta^3=(\alpha+\beta)^3-3\alpha\beta(\alpha+\beta)=64-12=52$.`},
{id:"cx1",u:1,l:"Main",q:r`A complex number $z$ satisfies $|z-3-4i|=2$. Find the product of the greatest and least values of $|z|$.`,a:21,s:r`$z$ lies on a circle with centre $3+4i$, at distance $5$ from the origin, and radius $2$. So $|z|$ runs from $5-2=3$ to $5+2=7$, and the product is $21$.`},
{id:"mt1",u:2,l:"Main",q:r`$A$ is a $3\times3$ matrix with $|A|=2$. The value of $|\operatorname{adj}(2A)|$ is`,o:["$64$","$128$","$256$","$512$"],a:2,s:r`$|2A|=2^3\cdot2=16$. For order $3$, $|\operatorname{adj}B|=|B|^2$, so the value is $16^2=256$.`},
{id:"pc1",u:3,l:"Main",q:r`In how many arrangements of the letters of VECTOR are the two vowels not next to each other?`,a:480,s:r`There are $6!=720$ arrangements in all. Treating E and O as one block gives $5!\cdot2!=240$ with the vowels together. So $720-240=480$.`},
{id:"pc2",u:3,l:"Advanced",q:r`Find the number of non-negative integer solutions of $x+y+z=12$ in which none of $x,y,z$ exceeds $6$.`,a:28,s:r`Without the limit there are $\binom{14}{2}=91$ solutions. If $x\ge7$, put $x=x'+7$, so $x'+y+z=5$ has $\binom72=21$ solutions. Two variables cannot both be $7$ or more, so the answer is $91-3\cdot21=28$.`},
{id:"bn1",u:4,l:"Main",q:r`Find the term independent of $x$ in $\left(x^2+\dfrac1x\right)^9$.`,a:84,s:r`The general term is $\binom9r x^{18-2r}x^{-r}=\binom9r x^{18-3r}$. Setting $18-3r=0$ gives $r=6$, and $\binom96=84$.`},
{id:"sq1",u:5,l:"Main",q:r`The sum to infinity of $\dfrac13+\dfrac2{3^2}+\dfrac3{3^3}+\cdots$ is`,o:[r`$\dfrac12$`,r`$\dfrac34$`,"$1$",r`$\dfrac32$`],a:1,s:r`Let the sum be $S$. Then $S-\dfrac S3=\dfrac13+\dfrac1{3^2}+\cdots=\dfrac12$. So $\dfrac{2S}3=\dfrac12$ and $S=\dfrac34$.`},
{id:"lm1",u:6,l:"Main",q:r`$\displaystyle\lim_{x\to0}\frac{e^x-\cos x-x}{x^2}$ equals`,o:["$0$",r`$\dfrac12$`,"$1$",r`$\dfrac32$`],a:2,s:r`Near $0$, $e^x=1+x+\dfrac{x^2}2+\cdots$ and $\cos x=1-\dfrac{x^2}2+\cdots$. The numerator is $x^2$ plus higher powers, so the limit is $1$.`},
{id:"df1",u:6,l:"Advanced",q:r`At how many real points is $f(x)=(x-1)\,|x^2-3x+2|$ not differentiable?`,a:1,s:r`$f(x)=(x-1)|x-1|\,|x-2|$. Only $x=1$ and $x=2$ need checking. The factor $(x-1)|x-1|$ is differentiable at $1$, and $|x-2|$ is smooth there, so $f$ is differentiable at $1$. At $x=2$ the other factor equals $1\ne0$, so the corner of $|x-2|$ remains. There is $1$ such point.`},
{id:"ad1",u:6,l:"Main",q:r`For how many integers $k$ does $x^3-3x+k=0$ have three distinct real roots?`,a:3,s:r`Let $g(x)=x^3-3x+k$. Its turning points are at $x=\pm1$, with $g(-1)=k+2$ and $g(1)=k-2$. Three distinct roots need $k+2>0$ and $k-2<0$, so $k=-1,0,1$.`},
{id:"in1",u:7,l:"Main",q:r`$\displaystyle\int_0^{\pi}\frac{x\sin x}{1+\cos^2x}\,dx$ equals`,o:[r`$\dfrac{\pi^2}{8}$`,r`$\dfrac{\pi^2}{4}$`,r`$\dfrac{\pi^2}{2}$`,r`$\dfrac{\pi}{4}$`],a:1,s:r`Replace $x$ by $\pi-x$ and add: $2I=\pi\displaystyle\int_0^\pi\frac{\sin x}{1+\cos^2x}dx$. With $t=\cos x$ the integral is $\displaystyle\int_{-1}^{1}\frac{dt}{1+t^2}=\frac\pi2$. So $I=\dfrac{\pi^2}4$.`},
{id:"ar1",u:7,l:"Main",q:r`The area enclosed between $y^2=4x$ and $y=x$ is`,o:[r`$\dfrac43$`,r`$\dfrac83$`,r`$\dfrac{16}3$`,"$4$"],a:1,s:r`The curves meet at $x=0$ and $x=4$. The area is $\displaystyle\int_0^4(2\sqrt x-x)\,dx=\frac{32}3-8=\frac83$.`},
{id:"in2",u:7,l:"Advanced",q:r`$\displaystyle\lim_{n\to\infty}\left(\frac1{n+1}+\frac1{n+2}+\cdots+\frac1{2n}\right)$ equals`,o:["$0$","$1$",r`$\ln2$`,r`$\dfrac12$`],a:2,s:r`Write the sum as $\displaystyle\frac1n\sum_{r=1}^n\frac1{1+r/n}$. This is a Riemann sum with limit $\displaystyle\int_0^1\frac{dx}{1+x}=\ln2$.`},
{id:"de1",u:8,l:"Main",q:r`If $\dfrac{dy}{dx}+\dfrac yx=x$ for $x>0$ and $y(1)=1$, then $y(2)$ is`,o:[r`$\dfrac43$`,r`$\dfrac53$`,"$2$",r`$\dfrac73$`],a:1,s:r`The integrating factor is $x$, so $(xy)'=x^2$ and $xy=\dfrac{x^3}3+C$. From $y(1)=1$, $C=\dfrac23$. At $x=2$, $2y=\dfrac83+\dfrac23=\dfrac{10}3$, so $y=\dfrac53$.`},
{id:"pb1",u:9,l:"Main",q:r`One end of a focal chord of $y^2=12x$ is $(12,12)$. The length of the chord is`,o:[r`$\dfrac{75}4$`,"$15$",r`$\dfrac{45}2$`,"$24$"],a:0,s:r`Here $a=3$, and $(at^2,2at)=(12,12)$ gives $t=2$. The other end has parameter $-\dfrac1t$, so the length is $a\left(t+\dfrac1t\right)^2=3\cdot\dfrac{25}4=\dfrac{75}4$.`},
{id:"pb2",u:9,l:"Advanced",q:r`Tangents are drawn to $y^2=8x$ at the two ends of a variable focal chord. The locus of their point of intersection is`,o:["$x+2=0$","$x-2=0$","$y=0$","$y^2=2x$"],a:0,s:r`Tangents at $t_1,t_2$ meet at $\big(at_1t_2,\,a(t_1+t_2)\big)$. For a focal chord $t_1t_2=-1$, so $x=-a=-2$. The locus is the directrix, $x+2=0$.`},
{id:"cr1",u:9,l:"Main",q:r`Find the length of the chord that the circle $x^2+y^2-6x+8y=0$ cuts from the line $3x+4y+22=0$.`,a:8,s:r`The centre is $(3,-4)$ and the radius is $5$. The distance to the line is $\dfrac{|9-16+22|}5=3$. The chord is $2\sqrt{25-9}=8$.`},
{id:"el1",u:9,l:"Main",q:r`$P$ moves on $\dfrac{x^2}{25}+\dfrac{y^2}{16}=1$, whose foci are $F_1$ and $F_2$. Find the greatest area of triangle $PF_1F_2$.`,a:12,s:r`$c=\sqrt{25-16}=3$, so $F_1F_2=6$. The height is greatest, $4$, at an end of the minor axis. The area is $\dfrac12\cdot6\cdot4=12$.`},
{id:"td1",u:10,l:"Main",q:r`The shortest distance between $\vec r=(1,0,0)+s(1,1,0)$ and $\vec r=(2,1,3)+t(0,1,1)$ is`,o:["$1$",r`$\sqrt2$`,r`$\sqrt3$`,"$3$"],a:2,s:r`$(1,1,0)\times(0,1,1)=(1,-1,1)$, with magnitude $\sqrt3$. The vector joining the given points is $(1,1,3)$, and $(1,1,3)\cdot(1,-1,1)=3$. The distance is $\dfrac3{\sqrt3}=\sqrt3$.`},
{id:"vc1",u:11,l:"Main",q:r`If $|\vec a|=2$, $|\vec b|=3$ and $|\vec a+\vec b|=\sqrt{19}$, the angle between $\vec a$ and $\vec b$ is`,o:[r`$30^\circ$`,r`$45^\circ$`,r`$60^\circ$`,r`$90^\circ$`],a:2,s:r`$19=4+9+2\,\vec a\cdot\vec b$, so $\vec a\cdot\vec b=3$. Then $\cos\theta=\dfrac3{2\cdot3}=\dfrac12$ and $\theta=60^\circ$.`},
{id:"pr1",u:12,l:"Main",q:r`Two fair dice show a total of $8$. The probability that at least one of them shows $3$ is`,o:[r`$\dfrac15$`,r`$\dfrac25$`,r`$\dfrac13$`,r`$\dfrac{11}{36}$`],a:1,s:r`A total of $8$ comes from $(2,6),(3,5),(4,4),(5,3),(6,2)$. Two of these five outcomes contain a $3$, so the probability is $\dfrac25$.`},
{id:"st1",u:12,l:"Main",q:r`Five observations have variance $4$. Each is multiplied by $3$ and then increased by $2$. Find the new variance.`,a:36,s:r`Adding a constant does not change the variance. Multiplying by $3$ multiplies it by $3^2=9$. The new variance is $36$.`},
{id:"tr1",u:13,l:"Main",q:r`Find the number of solutions of $2\sin^2x-3\sin x+1=0$ in $[0,2\pi]$.`,a:3,s:r`$(2\sin x-1)(\sin x-1)=0$. $\sin x=\dfrac12$ gives $x=\dfrac\pi6,\dfrac{5\pi}6$, and $\sin x=1$ gives $x=\dfrac\pi2$. There are $3$ solutions.`},
{id:"tr2",u:13,l:"Main",q:r`$\tan^{-1}\dfrac12+\tan^{-1}\dfrac13$ equals`,o:[r`$\dfrac\pi6$`,r`$\dfrac\pi4$`,r`$\dfrac\pi3$`,r`$\dfrac\pi2$`],a:1,s:r`Since $\dfrac12\cdot\dfrac13<1$, the sum is $\tan^{-1}\dfrac{\frac12+\frac13}{1-\frac16}=\tan^{-1}1=\dfrac\pi4$.`}
];

const TEST = { minutes: 25, ids: ["fn1","mt1","sq1","in1","de1","pb1","td1","pr1","qd1","cr1"] };

const FORMULAS = [
["Quadratics",[["Sum and product of roots",r`\alpha+\beta=-\tfrac ba,\quad \alpha\beta=\tfrac ca`],["Nature of roots",r`D=b^2-4ac`],["Difference of roots",r`|\alpha-\beta|=\tfrac{\sqrt D}{|a|}`]]],
["Sequences and series",[["AP, sum of n terms",r`S_n=\tfrac n2\,[2a+(n-1)d]`],["GP, sum to infinity",r`S_\infty=\tfrac a{1-r},\ |r|<1`],["Sum of squares",r`\sum n^2=\tfrac{n(n+1)(2n+1)}6`]]],
["Binomial theorem",[["General term",r`T_{r+1}=\tbinom nr a^{n-r}b^r`],["Sum of coefficients",r`\sum_{r=0}^n\tbinom nr=2^n`],["Pascal's rule",r`\tbinom nr+\tbinom n{r-1}=\tbinom{n+1}r`]]],
["Limits",[["Sine limit",r`\lim_{x\to0}\tfrac{\sin x}x=1`],["Exponential limit",r`\lim_{x\to0}\tfrac{e^x-1}x=1`],[r`Form $1^\infty$`,r`\lim f^{\,g}=e^{\lim g(f-1)}`]]],
["Integrals",[["Reflection property",r`\int_a^b\! f(x)dx=\int_a^b\! f(a+b-x)dx`],["By parts",r`\int u\,dv=uv-\int v\,du`],["Inverse tangent form",r`\int\!\tfrac{dx}{x^2+a^2}=\tfrac1a\tan^{-1}\tfrac xa+C`]]],
["Parabola $y^2=4ax$",[["Point with parameter t",r`(at^2,\,2at)`],["Tangent at t",r`ty=x+at^2`],["Focal chord",r`t_1t_2=-1`]]],
["Vectors and 3D",[["Scalar triple product",r`[\vec a\,\vec b\,\vec c]=\vec a\cdot(\vec b\times\vec c)`],["Vector triple product",r`\vec a\times(\vec b\times\vec c)=(\vec a\cdot\vec c)\vec b-(\vec a\cdot\vec b)\vec c`],["Distance between skew lines",r`\tfrac{|(\vec a_2-\vec a_1)\cdot(\vec b_1\times\vec b_2)|}{|\vec b_1\times\vec b_2|}`]]],
["Trigonometry",[["Double angle",r`\cos2x=1-2\sin^2x`],["Sum to product",r`\sin C+\sin D=2\sin\tfrac{C+D}2\cos\tfrac{C-D}2`],["Range",r`|a\sin x+b\cos x|\le\sqrt{a^2+b^2}`]]]
];
