/* Weekly tests, taken inside the app with the student's own sign-in.
   Results go to Firestore results/{testId}/entries/{uid}; each student's best attempt is kept for the rank list.
   To add a test, append to WEEKLY with a new id. */
(()=>{
const R = String.raw;
const Q = [
  /* ---------- Section A: MCQ ---------- */
  { t:"mcq", q:R`The number of elements of order \(10\) in the group \(\Z_{30}\times\Z_{20}\) is`,
    o:[R`\(24\)`,R`\(48\)`,R`\(72\)`,R`\(96\)`], a:2,
    s:R`Let \(N(d)\) be the number of pairs whose order divides \(d\); in \(\Z_n\) there are \(\gcd(d,n)\) such elements. \(N(10)=10\cdot10,\ N(5)=5\cdot5,\ N(2)=2\cdot2,\ N(1)=1\). Order exactly \(10\): \(100-25-4+1=72\).` },
  { t:"mcq", q:R`Let \(p\) be a prime and \(G\) a non-abelian group of order \(p^3\). Then \(|Z(G)|\) equals`,
    o:[R`\(1\)`,R`\(p\)`,R`\(p^2\)`,R`\(p^3\)`], a:1,
    s:R`A \(p\)-group has non-trivial centre. \(|Z(G)|=p^3\) means \(G\) abelian; \(|Z(G)|=p^2\) makes \(G/Z(G)\) cyclic, again forcing \(G\) abelian. Hence \(|Z(G)|=p\).` },
  { t:"mcq", q:R`The number of group homomorphisms from \(S_3\) to \(S_3\) is`,
    o:[R`\(4\)`,R`\(6\)`,R`\(9\)`,R`\(10\)`], a:3,
    s:R`Classify by kernel. Kernel \(\{e\}\): automorphisms, \(|\operatorname{Aut}S_3|=6\). Kernel \(A_3\): image is a subgroup of order \(2\), and \(S_3\) has \(3\) of them. Kernel \(S_3\): the trivial map. Total \(6+3+1=10\).` },
  { t:"mcq", q:R`Let \(G=\Q/\Z\) and let \(n\) be a positive integer. Then \(G\) has a cyclic subgroup of order \(n\):`,
    o:[R`not necessarily`,R`yes, and it is the unique subgroup of \(G\) of order \(n\)`,R`yes, but it need not be unique`,R`never, since \(G\) is infinite`], a:1,
    s:R`\(\tfrac1n+\Z\) has order \(n\). Any element \(x\) of order dividing \(n\) satisfies \(nx\in\Z\), so \(x\in\langle \tfrac1n+\Z\rangle\). The subgroup \(\left\{\tfrac kn+\Z\right\}\) is therefore the only one of order \(n\).` },
  { t:"mcq", q:R`The number of distinct subgroups of the cyclic group \(\Z_{50000}\) is`,
    o:[R`\(30\)`,R`\(20\)`,R`\(25\)`,R`\(36\)`], a:0,
    s:R`A cyclic group of order \(n\) has exactly one subgroup for each divisor of \(n\). \(50000=2^4\cdot5^5\), so \(\tau(n)=(4+1)(5+1)=30\).` },
  { t:"mcq", q:R`The number of elements of order \(6\) in the symmetric group \(S_6\) is`,
    o:[R`\(240\)`,R`\(120\)`,R`\(200\)`,R`\(360\)`], a:0,
    s:R`Cycle types with lcm \(6\) on \(6\) points: a \(6\)-cycle, \(5!=120\); and type \((3)(2)(1)\), \(\binom63\cdot2\cdot\binom32=120\). Total \(240\).` },
  { t:"mcq", q:R`The number of elements of order \(2\) in the group \(U(1000)\) is`,
    o:[R`\(1\)`,R`\(3\)`,R`\(7\)`,R`\(15\)`], a:2,
    s:R`\(U(1000)\cong U(8)\times U(125)\cong(\Z_2\times\Z_2)\times\Z_{100}\). Elements with \(x^2=e\): \(4\cdot2=8\). Removing the identity leaves \(7\).` },
  { t:"mcq", q:R`The number of distinct subgroups of \(\Z_4\times\Z_2\) is`,
    o:[R`\(5\)`,R`\(6\)`,R`\(7\)`,R`\(8\)`], a:3,
    s:R`Order \(1\): \(1\). Order \(2\): one per element of order \(2\), namely \((2,0),(0,1),(2,1)\), giving \(3\). Order \(4\): cyclic \(\langle(1,0)\rangle,\langle(1,1)\rangle\) and the Klein group \(\{(0,0),(2,0),(0,1),(2,1)\}\), giving \(3\). Order \(8\): \(1\). Total \(8\).` },
  { t:"mcq", q:R`The remainder when \(3^{2026}\) is divided by \(100\) is`,
    o:[R`\(9\)`,R`\(29\)`,R`\(49\)`,R`\(69\)`], a:1,
    s:R`The exponent of \(U(100)\cong\Z_2\times\Z_{20}\) is \(20\), so \(3^{20}\equiv1\pmod{100}\). Since \(2026\equiv6\pmod{20}\), \(3^{2026}\equiv3^6=729\equiv29\).` },
  { t:"mcq", q:R`Let \(S\) be the set of positive divisors of \(10^{55}\). The number of elements of \(S\) that are multiples of \(10^{44}\) is`,
    o:[R`\(11\)`,R`\(12\)`,R`\(121\)`,R`\(144\)`], a:3,
    s:R`Divisors are \(2^a5^b\) with \(0\le a,b\le55\). Multiples of \(10^{44}\) need \(44\le a,b\le55\): \(12\) choices each, so \(12^2=144\).` },

  /* ---------- Section B: MSQ ---------- */
  { t:"msq", q:R`In \(S_4\), let \(H=\{e,(1\,2)(3\,4)\}\) and \(K=\{e,(1\,2)(3\,4),(1\,3)(2\,4),(1\,4)(2\,3)\}\). Which of the following are true?`,
    o:[R`\(K\) is normal in \(S_4\)`,R`\(H\) is normal in \(K\), but \(H\) is not normal in \(A_4\)`,R`\(A_4\) has a subgroup of order \(6\)`,R`\(S_4/K\cong S_3\)`], a:[0,1,3],
    s:R`(A) \(K\) is a union of conjugacy classes. (B) \(K\) is abelian, so \(H\trianglelefteq K\); conjugating \((1\,2)(3\,4)\) by \((1\,2\,3)\in A_4\) gives \((2\,3)(1\,4)\notin H\). (C) False: the classic counterexample to the converse of Lagrange. (D) \(S_4/K\) has order \(6\) and is non-abelian, so it is \(S_3\).` },
  { t:"msq", q:R`Let \(G=\Z_{10}\times\Z_{15}\). Which of the following are true?`,
    o:[R`\(G\) has exactly one element of order \(2\)`,R`\(G\cong\Z_{150}\)`,R`\(G\) has exactly \(24\) elements of order \(5\)`,R`\(G\) has exactly \(24\) elements of order \(10\)`], a:[0,2,3],
    s:R`\(G\cong\Z_2\times\Z_3\times(\Z_5\times\Z_5)\). (A) The Sylow \(2\)-subgroup is \(\Z_2\). (B) False, since \(\gcd(10,15)\ne1\). (C) \(\Z_5\times\Z_5\) has \(25-1=24\) elements of order \(5\). (D) Order \(10\) means \(2\)-part of order \(2\) (one choice) and \(5\)-part of order \(5\) (\(24\) choices), \(3\)-part trivial: \(24\).` },
  { t:"msq", q:R`Let \(G=S_3\times S_3\). Which of the following are true?`,
    o:[R`\(A_3\times A_3\) is a normal subgroup of \(G\)`,R`The centre \(Z(G)\) is trivial`,R`\(G\) has a normal subgroup of order \(18\)`,R`Every subgroup of \(G\) of order \(4\) is normal in \(G\)`], a:[0,1,2],
    s:R`(A) A product of normal subgroups is normal. (B) \(Z(G)=Z(S_3)\times Z(S_3)\) is trivial. (C) \(S_3\times A_3\) has index \(2\). (D) False: subgroups of order \(4\) are Sylow \(2\)-subgroups \(\langle\tau\rangle\times\langle\sigma\rangle\), and there are \(3\cdot3=9\) of them, so none is normal.` },
  { t:"msq", q:R`On a group \(G\) define \(a\sim b \iff b=gag^{-1}\) for some \(g\in G\). Which of the following are true?`,
    o:[R`\(\sim\) is an equivalence relation on \(G\)`,R`The equivalence class of the identity \(e\) is \(\{e\}\)`,R`For \(G=S_4\), the number of equivalence classes is \(5\)`,R`Every equivalence class is a subgroup of \(G\)`], a:[0,1,2],
    s:R`(A) Conjugacy is reflexive, symmetric and transitive. (B) \(geg^{-1}=e\). (C) Classes of \(S_4\) correspond to cycle types, i.e. the \(5\) partitions of \(4\). (D) False: a class other than \(\{e\}\) does not contain \(e\).` },
  { t:"msq", q:R`Which of the following groups are cyclic?`,
    o:[R`\(U(162)\)`,R`\(U(1000)\)`,R`\(\Z_{10}\times\Z_{21}\)`,R`The multiplicative group \(\F_{27}^{\,*}\) of the field with \(27\) elements`], a:[0,2,3],
    s:R`\(U(n)\) is cyclic exactly for \(n=1,2,4,p^k,2p^k\) with \(p\) an odd prime. (A) \(162=2\cdot3^4\): cyclic. (B) \(8\mid1000\): not cyclic. (C) \(\gcd(10,21)=1\), so it is \(\Z_{210}\). (D) The multiplicative group of a finite field is always cyclic.` }
];

/* Weekly Test 2: classes of 12-16 Oct 2026 (3 MCQ + 3 MSQ from each class day) */
const Q2 = [
  /* ---------- Section A: MCQ ---------- */
  // 12 Oct · Group Theory IV: cosets, normal subgroups, quotient groups
  { t:"mcq", q:R`The number of normal subgroups of the symmetric group \(S_4\) is`,
    o:[R`\(3\)`,R`\(4\)`,R`\(5\)`,R`\(6\)`], a:1,
    s:R`A normal subgroup is a union of conjugacy classes containing \(e\), of order dividing \(24\). Class sizes in \(S_4\): \(1,3,6,8,6\). The possible unions are \(\{e\}\) (\(1\)), \(V_4=\{e\}\cup\{\text{double transpositions}\}\) (\(4\)), \(A_4\) (\(1+3+8=12\)) and \(S_4\). So \(4\).` },
  { t:"mcq", q:R`The quotient group \((\Z_4\times\Z_8)/\langle(1,2)\rangle\) is isomorphic to`,
    o:[R`\(\Z_8\)`,R`\(\Z_4\times\Z_2\)`,R`\(\Z_2\times\Z_2\times\Z_2\)`,R`\(Q_8\)`], a:0,
    s:R`\(H=\langle(1,2)\rangle\) has order \(\operatorname{lcm}(4,4)=4\), so the quotient has order \(8\) and is abelian. For \((0,1)+H\): \((0,k)\in H\) means \((0,k)=(m,2m)\) with \(m\equiv0\pmod4\), so \(k=2m\equiv0\pmod8\). Hence \((0,1)+H\) has order \(8\) and the quotient is cyclic.` },
  { t:"mcq", q:R`The number of subgroups of index \(2\) in \(\Z_2\times\Z_4\times\Z_6\) is`,
    o:[R`\(3\)`,R`\(5\)`,R`\(7\)`,R`\(8\)`], a:2,
    s:R`Subgroups of index \(2\) are kernels of onto homomorphisms \(G\to\Z_2\), and distinct onto maps to \(\Z_2\) have distinct kernels. \(\operatorname{Hom}(G,\Z_2)\cong\Z_2^3\) (one \(\Z_2\) for each even cyclic factor), so there are \(2^3-1=7\).` },
  // 13 Oct · Group Theory V & VI: homomorphisms, isomorphisms, permutation groups
  { t:"mcq", q:R`The number of group homomorphisms from \(S_3\) to \(\Z_6\) is`,
    o:[R`\(1\)`,R`\(2\)`,R`\(3\)`,R`\(6\)`], a:1,
    s:R`The image is abelian, so the map factors through \(S_3/[S_3,S_3]=S_3/A_3\cong\Z_2\). Homomorphisms \(\Z_2\to\Z_6\) send the generator to an element of order dividing \(2\): \(0\) or \(3\). So \(2\).` },
  { t:"mcq", q:R`The number of one-one homomorphisms from \(\Z_6\) into \(S_5\) is`,
    o:[R`\(10\)`,R`\(20\)`,R`\(30\)`,R`\(40\)`], a:1,
    s:R`A one-one map is fixed by the image of \(1\), which must have order exactly \(6\). In \(S_5\) these are the products of a \(3\)-cycle and a disjoint transposition: \(\binom53\cdot2\cdot1=20\).` },
  { t:"mcq", q:R`The order of \(\operatorname{Aut}(\Z_2\times\Z_2\times\Z_2)\) is`,
    o:[R`\(24\)`,R`\(48\)`,R`\(168\)`,R`\(336\)`], a:2,
    s:R`\(\Z_2^3\) is a vector space over \(\F_2\), and its automorphisms are the invertible linear maps: \(|GL_3(\F_2)|=(8-1)(8-2)(8-4)=168\).` },
  // 14 Oct · Group Theory VII & VIII: dihedral, Klein, Q8, Sylow
  { t:"mcq", q:R`The number of elements of order \(2\) in the dihedral group \(D_6\) of order \(12\) is`,
    o:[R`\(5\)`,R`\(6\)`,R`\(7\)`,R`\(8\)`], a:2,
    s:R`All \(6\) reflections have order \(2\), and among the rotations \(r^k\) (\(r^6=e\)) only \(r^3\) does. Total \(7\).` },
  { t:"mcq", q:R`The number of Sylow \(3\)-subgroups of \(S_5\) is`,
    o:[R`\(1\)`,R`\(4\)`,R`\(6\)`,R`\(10\)`], a:3,
    s:R`A Sylow \(3\)-subgroup has order \(3\) and is generated by a \(3\)-cycle. There are \(\binom53\cdot2=20\) three-cycles, two in each subgroup, giving \(10\). Check: \(10\equiv1\pmod3\) and \(10\mid40\).` },
  { t:"mcq", q:R`Let \(G\) be a simple group of order \(168\). The number of elements of order \(7\) in \(G\) is`,
    o:[R`\(6\)`,R`\(42\)`,R`\(48\)`,R`\(56\)`], a:2,
    s:R`\(n_7\equiv1\pmod7\) and \(n_7\mid24\), so \(n_7\in\{1,8\}\). Simplicity rules out \(1\), so \(n_7=8\). Distinct subgroups of prime order meet trivially, so the count is \(8\cdot6=48\).` },
  // 15 Oct · Ring Theory I & II: rings, units, zero divisors, integral domains
  { t:"mcq", q:R`The number of idempotent matrices (\(A^2=A\)) in the ring \(M_2(\Z_2)\) is`,
    o:[R`\(2\)`,R`\(4\)`,R`\(6\)`,R`\(8\)`], a:3,
    s:R`Besides \(0\) and \(I\), an idempotent has rank \(1\) and is fixed by its image and kernel, two distinct lines of \(\F_2^2\) with image \(\oplus\) kernel \(=\F_2^2\). There are \(3\) lines, so \(3\cdot2=6\) ordered pairs. Total \(2+6=8\).` },
  { t:"mcq", q:R`The number of nilpotent matrices in the ring \(M_2(\Z_2)\) is`,
    o:[R`\(2\)`,R`\(3\)`,R`\(4\)`,R`\(6\)`], a:2,
    s:R`A \(2\times2\) nilpotent matrix satisfies \(A^2=0\), i.e. trace \(0\) and det \(0\): \(A=\begin{pmatrix}a&b\\c&a\end{pmatrix}\) with \(a^2=bc\) over \(\Z_2\). \(a=0\): \(bc=0\), \(3\) choices; \(a=1\): \(b=c=1\), \(1\) choice. Total \(4\).` },
  { t:"mcq", q:R`The number of units in the ring \(M_2(\Z_6)\) is`,
    o:[R`\(96\)`,R`\(144\)`,R`\(288\)`,R`\(576\)`], a:2,
    s:R`\(M_2(\Z_6)\cong M_2(\Z_2)\times M_2(\Z_3)\) by CRT, so the units are \(GL_2(\Z_2)\times GL_2(\Z_3)\): \(6\cdot48=288\), since \(|GL_2(\Z_3)|=(9-1)(9-3)=48\).` },
  // 16 Oct · Ring Theory III: ideals, quotient rings, ring homomorphisms
  { t:"mcq", q:R`The number of ideals of the ring \(\Z_{12}\times\Z_9\) is`,
    o:[R`\(9\)`,R`\(12\)`,R`\(18\)`,R`\(24\)`], a:2,
    s:R`In a product of rings with \(1\), every ideal is \(I\times J\). \(\Z_{12}\) has \(\tau(12)=6\) ideals and \(\Z_9\) has \(\tau(9)=3\), giving \(18\).` },
  { t:"mcq", q:R`The number of maximal ideals of \(\Z_{30}\times\Z_4\) is`,
    o:[R`\(3\)`,R`\(4\)`,R`\(5\)`,R`\(6\)`], a:1,
    s:R`Maximal ideals of \(R_1\times R_2\) are \(M\times R_2\) or \(R_1\times M\) with \(M\) maximal. \(\Z_{30}\) has \(3\) (\(\langle2\rangle,\langle3\rangle,\langle5\rangle\)) and \(\Z_4\) has \(1\) (\(\langle2\rangle\)). Total \(4\).` },
  { t:"mcq", q:R`The number of ring homomorphisms (not necessarily unital) from \(\Z_{20}\) to \(\Z_{30}\) is`,
    o:[R`\(2\)`,R`\(4\)`,R`\(6\)`,R`\(8\)`], a:1,
    s:R`\(e=f(1)\) must satisfy \(e^2=e\) and \(20e=0\) in \(\Z_{30}\). The idempotents of \(\Z_{30}\) are \(0,1,6,10,15,16,21,25\), and \(20e\equiv0\pmod{30}\iff3\mid e\). That leaves \(0,6,15,21\): \(4\).` },

  /* ---------- Section B: MSQ ---------- */
  // 12 Oct
  { t:"msq", q:R`Which of the following are true?`,
    o:[R`Every subgroup of index \(2\) is normal`,R`If \(H\trianglelefteq K\) and \(K\trianglelefteq G\), then \(H\trianglelefteq G\)`,R`The centre of \(S_n\) is trivial for \(n\ge3\)`,R`\(A_n\) is the only subgroup of index \(2\) in \(S_n\) (\(n\ge2\))`], a:[0,2,3],
    s:R`(A) True: the left and right cosets are both \(H\) and \(G\setminus H\). (B) False: in \(D_4\), \(\langle s\rangle\trianglelefteq\{e,r^2,s,r^2s\}\trianglelefteq D_4\), but \(\langle s\rangle\) is not normal in \(D_4\). (C) True. (D) True: an index-\(2\) subgroup is normal and contains all squares, hence all \(3\)-cycles, which generate \(A_n\).` },
  { t:"msq", q:R`For the quaternion group \(Q_8\), which of the following are true?`,
    o:[R`Every subgroup of \(Q_8\) is normal`,R`\(Q_8/Z(Q_8)\cong\Z_4\)`,R`\(Q_8\) has exactly one element of order \(2\)`,R`\(Q_8\cong D_4\)`], a:[0,2],
    s:R`(A) True: the subgroups are \(\{1\},\{\pm1\},\langle i\rangle,\langle j\rangle,\langle k\rangle,Q_8\); each has index \(\le2\) or is central. (B) False: if \(G/Z(G)\) is cyclic then \(G\) is abelian; here \(Q_8/\{\pm1\}\cong V_4\). (C) True: only \(-1\). (D) False: \(D_4\) has \(5\) elements of order \(2\).` },
  { t:"msq", q:R`Let \(H=\langle(1\,2\,3)\rangle\le A_4\). Which of the following are true?`,
    o:[R`\(H\) is normal in \(A_4\)`,R`\(H\) has exactly \(4\) left cosets in \(A_4\)`,R`\(A_4\) has no subgroup of order \(6\)`,R`The normaliser of \(H\) in \(A_4\) is \(H\) itself`], a:[1,2,3],
    s:R`(A) False: \(A_4\) has \(4\) Sylow \(3\)-subgroups. (B) True: \([A_4:H]=12/3=4\). (C) True: a subgroup of order \(6\) would have index \(2\), so it would contain all \(8\) three-cycles (squares), which is impossible. (D) True: \(n_3=[A_4:N(H)]=4\), so \(|N(H)|=3\).` },
  // 13 Oct
  { t:"msq", q:R`Which of the following are true?`,
    o:[R`\(\Z_6\cong S_3\)`,R`\(\operatorname{Aut}(\Z_8)\cong\Z_2\times\Z_2\)`,R`\(\operatorname{Aut}(\Z_n)\) is cyclic for every \(n\ge1\)`,R`\(\operatorname{Inn}(S_3)\cong S_3\)`], a:[1,3],
    s:R`(A) False: \(S_3\) is non-abelian. (B) True: \(\operatorname{Aut}(\Z_8)\cong U(8)=\{1,3,5,7\}\), every element of order \(\le2\). (C) False: (B) is a counterexample. (D) True: \(\operatorname{Inn}(G)\cong G/Z(G)\) and \(Z(S_3)\) is trivial.` },
  { t:"msq", q:R`Which of the following are true?`,
    o:[R`\(S_n\) is generated by \((1\,2)\) and \((1\,2\,\cdots\,n)\)`,R`For \(n\ge3\), every element of \(A_n\) is a product of \(3\)-cycles`,R`\(S_4\) has a normal subgroup of order \(4\)`,R`\(S_5\) has a normal subgroup of order \(12\)`], a:[0,1,2],
    s:R`(A) True: conjugating \((1\,2)\) by powers of the \(n\)-cycle gives all \((i\ i{+}1)\), which generate \(S_n\). (B) True: \((a\,b)(a\,c)=(a\,c\,b)\) and \((a\,b)(c\,d)=(a\,c\,b)(a\,c\,d)\). (C) True: \(V_4\). (D) False: the normal subgroups of \(S_5\) are \(\{e\},A_5,S_5\).` },
  { t:"msq", q:R`Which of the following homomorphisms exist?`,
    o:[R`An onto homomorphism \(\Z_{24}\to\Z_8\)`,R`An onto homomorphism \(S_4\to S_3\)`,R`An onto homomorphism \(\Z\to\Z_2\times\Z_2\)`,R`A non-trivial homomorphism \(A_5\to\Z_5\)`], a:[0,1],
    s:R`(A) Yes: reduction mod \(8\), since \(8\mid24\). (B) Yes: \(S_4/V_4\cong S_3\). (C) No: a quotient of \(\Z\) is cyclic, but \(\Z_2\times\Z_2\) is not. (D) No: \(A_5\) is simple and non-abelian, so the kernel would be \(A_5\).` },
  // 14 Oct
  { t:"msq", q:R`Which of the following are true?`,
    o:[R`Every group of order \(35\) is cyclic`,R`Every group of order \(30\) has a normal subgroup of order \(15\)`,R`No group of order \(56\) is simple`,R`Every group of order \(12\) has a normal Sylow \(3\)-subgroup`], a:[0,1,2],
    s:R`(A) True: \(n_5=n_7=1\), so \(G\cong\Z_5\times\Z_7\). (B) True: if \(n_3=10\) and \(n_5=6\), there would be \(20+24>30\) elements; so one is normal, \(P_3P_5\) is a subgroup of order \(15\), of index \(2\). (C) True: if \(n_7=8\), the \(48\) elements of order \(7\) leave room for only one Sylow \(2\)-subgroup. (D) False: \(A_4\) has \(n_3=4\).` },
  { t:"msq", q:R`For the dihedral group \(D_4\) of order \(8\), which of the following are true?`,
    o:[R`\(|Z(D_4)|=2\)`,R`\(D_4\) has exactly \(5\) elements of order \(2\)`,R`\(D_4\) has a subgroup isomorphic to the Klein group \(V_4\)`,R`Every subgroup of \(D_4\) is normal`], a:[0,1,2],
    s:R`(A) True: \(Z(D_4)=\{e,r^2\}\). (B) True: \(r^2\) and the \(4\) reflections. (C) True: \(\{e,r^2,s,r^2s\}\). (D) False: \(\langle s\rangle\) is not normal, since \(rsr^{-1}=r^2s\).` },
  { t:"msq", q:R`Which of the following groups have a normal Sylow \(2\)-subgroup?`,
    o:[R`\(S_4\)`,R`\(D_6\) (order \(12\))`,R`\(A_4\)`,R`\(Q_8\times\Z_3\)`], a:[2,3],
    s:R`(A) No: \(S_4\) has \(3\) Sylow \(2\)-subgroups (copies of \(D_4\)). (B) No: \(D_6\) has \(3\) Sylow \(2\)-subgroups \(\{e,r^3,s r^k,s r^{k+3}\}\). (C) Yes: \(V_4\trianglelefteq A_4\). (D) Yes: \(Q_8\times\{0\}\) is the unique subgroup of order \(8\) (it is all elements of \(2\)-power order).` },
  // 15 Oct
  { t:"msq", q:R`Let \(R\) be a ring with unity. Which of the following are true?`,
    o:[R`If \(ab=1\) then \(ba=1\)`,R`If \(R\) is finite and \(ab=1\), then \(ba=1\)`,R`A non-zero nilpotent element of a commutative ring is a zero divisor`,R`Every Boolean ring is commutative`], a:[1,2,3],
    s:R`(A) False: on sequences, the left shift \(L\) and right shift \(S\) satisfy \(LS=1\ne SL\). (B) True: \(x\mapsto bx\) is one-one (as \(bx=0\Rightarrow abx=x=0\)), hence onto, so \(bc=1\) for some \(c\), and \(c=abc=a\). (C) True: if \(a^n=0\) with \(n\) minimal, then \(a\cdot a^{n-1}=0\) with \(a^{n-1}\ne0\). (D) True: \((a+b)^2=a+b\) gives \(ab+ba=0\), and \(2x=0\), so \(ab=ba\).` },
  { t:"msq", q:R`Which of the following are integral domains?`,
    o:[R`\(\Z[x]\)`,R`\(\Z_6[x]\)`,R`\(\Z[\sqrt{-5}]\)`,R`\(\R[x]/\langle x^2\rangle\)`], a:[0,2],
    s:R`(A) True: a polynomial ring over an integral domain. (B) False: \(2\cdot3=0\). (C) True: a subring of \(\C\). (D) False: \(\bar x\cdot\bar x=0\) with \(\bar x\ne0\).` },
  { t:"msq", q:R`Which of the following subsets of \(M_2(\R)\) are subrings (not necessarily containing \(I\))?`,
    o:[R`Upper triangular matrices`,R`Matrices with determinant \(0\)`,R`\(\left\{\begin{pmatrix}a&0\\0&0\end{pmatrix}:a\in\R\right\}\)`,R`Matrices with trace \(0\)`], a:[0,2],
    s:R`(A) True: closed under subtraction and products. (B) False: \(\begin{pmatrix}1&0\\0&0\end{pmatrix}+\begin{pmatrix}0&0\\0&1\end{pmatrix}=I\). (C) True. (D) False: \(\begin{pmatrix}0&1\\0&0\end{pmatrix}\begin{pmatrix}0&0\\1&0\end{pmatrix}=\begin{pmatrix}1&0\\0&0\end{pmatrix}\) has trace \(1\).` },
  // 16 Oct
  { t:"msq", q:R`Which of the following quotient rings are fields?`,
    o:[R`\(\Z[x]/\langle 3,\ x^2+1\rangle\)`,R`\(\Z[x]/\langle 5,\ x^2+1\rangle\)`,R`\(\Q[x]/\langle x^4+1\rangle\)`,R`\(\R[x]/\langle x^2-2x+2\rangle\)`], a:[0,2,3],
    s:R`(A) True: \(\cong\Z_3[x]/\langle x^2+1\rangle\), and \(x^2+1\) has no root mod \(3\), giving a field of \(9\) elements. (B) False: mod \(5\), \(x^2+1=(x-2)(x+2)\). (C) True: \(x^4+1\) is irreducible over \(\Q\) (apply Eisenstein at \(2\) to \((x+1)^4+1\)). (D) True: the discriminant is \(-4<0\), so it is irreducible over \(\R\) and the quotient is \(\cong\C\).` },
  { t:"msq", q:R`Which of the following are true?`,
    o:[R`\(\Z[x]\) is a principal ideal domain`,R`In \(\Z[x]\), the ideal \(\langle x\rangle\) is prime but not maximal`,R`Every ideal of \(\Z_n\) is principal`,R`\(F[x]\) is a principal ideal domain for every field \(F\)`], a:[1,2,3],
    s:R`(A) False: \(\langle2,x\rangle\) is not principal. (B) True: \(\Z[x]/\langle x\rangle\cong\Z\), an integral domain but not a field. (C) True: ideals of \(\Z_n\) are subgroups of a cyclic group. (D) True: by the division algorithm.` },
  { t:"msq", q:R`Let \(\varphi:\Z[x]\to\Z_5\), \(\varphi(f)=f(2)\bmod5\). Which of the following are true?`,
    o:[R`\(\varphi\) is an onto ring homomorphism`,R`\(\ker\varphi=\langle5,\ x-2\rangle\)`,R`\(\ker\varphi\) is a maximal ideal of \(\Z[x]\)`,R`\(\ker\varphi=\langle x-2\rangle\)`], a:[0,1,2],
    s:R`(A) True: evaluation followed by reduction, and constants already cover \(\Z_5\). (B) True: \(f=(x-2)q+f(2)\), so \(f\in\ker\varphi\iff5\mid f(2)\iff f\in\langle5,x-2\rangle\). (C) True: \(\Z[x]/\ker\varphi\cong\Z_5\), a field. (D) False: \(5\in\ker\varphi\) but \(5\notin\langle x-2\rangle\).` },
];
/* Weekly Test 3: Group Theory, CSIR NET / GATE level (15 MCQ + 10 MSQ) */
const Q3 = [
  /* ---------- Section A: MCQ ---------- */
  { t:"mcq", q:R`The number of elements of order \(4\) in the symmetric group \(S_6\) is`,
    o:[R`\(90\)`,R`\(180\)`,R`\(270\)`,R`\(360\)`], a:1,
    s:R`Cycle types on \(6\) points with lcm \(4\): \((4)(1)(1)\) and \((4)(2)\). Type \((4)(1)(1)\): \(\binom64\cdot3!=90\). Type \((4)(2)\): \(\binom64\cdot3!\cdot1=90\). Total \(180\).` },
  { t:"mcq", q:R`The number of conjugacy classes in the dihedral group \(D_{10}\) of order \(20\) is`,
    o:[R`\(8\)`,R`\(7\)`,R`\(10\)`,R`\(11\)`], a:0,
    s:R`With \(r^{10}=e\): \(\{e\}\), \(\{r^5\}\) (central), and \(\{r^k,r^{-k}\}\) for \(k=1,2,3,4\), giving \(6\) rotation classes. Since \(n=10\) is even, the reflections split into two classes \(\{r^{2j}s\}\) and \(\{r^{2j+1}s\}\). Total \(6+2=8\), i.e. \((n+6)/2\).` },
  { t:"mcq", q:R`The number of Sylow \(2\)-subgroups of \(S_5\) is`,
    o:[R`\(5\)`,R`\(10\)`,R`\(15\)`,R`\(45\)`], a:2,
    s:R`A Sylow \(2\)-subgroup has order \(8\), moves only \(4\) points (an element moving all \(5\) points has order \(5\) or \(6\)), so it is a Sylow \(2\)-subgroup of some \(S_4\le S_5\) fixing one point. Each \(S_4\) has \(3\) of them (\(\cong D_4\)), and there are \(5\) choices of the fixed point: \(5\cdot3=15\). Check: \(15\equiv1\pmod2\) and \(15\mid15\).` },
  { t:"mcq", q:R`The number of group homomorphisms from \(\Z_6\) to \(S_4\) is`,
    o:[R`\(12\)`,R`\(16\)`,R`\(24\)`,R`\(18\)`], a:3,
    s:R`A homomorphism from \(\Z_6\) is fixed by the image \(x\) of \(1\), any \(x\) with \(x^6=e\), i.e. order \(1,2,3\) or \(6\). In \(S_4\): identity \(1\), transpositions \(6\), double transpositions \(3\), \(3\)-cycles \(8\), no element of order \(6\). Total \(18\).` },
  { t:"mcq", q:R`The order of the automorphism group \(\operatorname{Aut}(\Z_2\times\Z_4)\) is`,
    o:[R`\(8\)`,R`\(6\)`,R`\(4\)`,R`\(24\)`], a:0,
    s:R`An automorphism sends the generator \((0,1)\) of order \(4\) to an element of order \(4\): \((0,1),(0,3),(1,1),(1,3)\), \(4\) choices. It sends \((1,0)\) to an element \(y\) of order \(2\) not in the image of \(\langle(0,1)\rangle\), i.e. \(y\ne(0,2)\): \(y\in\{(1,0),(1,2)\}\), \(2\) choices. So \(|\operatorname{Aut}|=8\) (it is \(\cong D_4\)).` },
  { t:"mcq", q:R`The number of non-isomorphic abelian groups of order \(1800\) is`,
    o:[R`\(6\)`,R`\(8\)`,R`\(12\)`,R`\(18\)`], a:2,
    s:R`\(1800=2^3\cdot3^2\cdot5^2\). By the fundamental theorem the count is \(p(3)\,p(2)\,p(2)=3\cdot2\cdot2=12\), where \(p\) is the partition function.` },
  { t:"mcq", q:R`Which of the following can be the class equation of a group of order \(10\)?`,
    o:[R`\(10=1+1+1+2+5\)`,R`\(10=1+1+2+2+2+2\)`,R`\(10=1+2+3+4\)`,R`\(10=1+2+2+5\)`], a:3,
    s:R`The \(1\)'s form \(Z(G)\), whose order divides \(10\), and every class size divides \(10\). (A) \(|Z(G)|=3\nmid10\). (B) \(|Z(G)|=2\) makes \(G/Z(G)\) of order \(5\), cyclic, so \(G\) is abelian and all classes are singletons: contradiction. (C) \(3,4\nmid10\). (D) is the class equation of \(D_5\): \(\{e\},\{r,r^4\},\{r^2,r^3\}\) and the \(5\) reflections.` },
  { t:"mcq", q:R`The number of subgroups of order \(4\) in \(S_4\) is`,
    o:[R`\(4\)`,R`\(7\)`,R`\(6\)`,R`\(9\)`], a:1,
    s:R`Cyclic: each is generated by a \(4\)-cycle and contains two of them, so \(6/2=3\). Klein: the normal \(V_4=\{e,(12)(34),(13)(24),(14)(23)\}\), and \(\{e,(12),(34),(12)(34)\}\)-type, one for each of the \(3\) splittings of \(\{1,2,3,4\}\) into pairs, giving \(3\). Total \(3+1+3=7\).` },
  { t:"mcq", q:R`The smallest \(n\) for which the alternating group \(A_n\) contains an element of order \(30\) is`,
    o:[R`\(10\)`,R`\(11\)`,R`\(12\)`,R`\(13\)`], a:2,
    s:R`We need disjoint cycles with lcm \(30\) and an even number of even-length cycles. The cheapest lcm-\(30\) types are \(2+3+5=10\) (odd: one transposition), \(6+5=11\) (odd: one \(6\)-cycle), \(10+3=13\). Adding a second transposition fixes the parity: \((2)(2)(3)(5)\) on \(12\) points is even with order \(30\). Nothing of sum \(\le11\) works, so \(n=12\).` },
  { t:"mcq", q:R`The maximum possible order of an element of \(S_{10}\) is`,
    o:[R`\(30\)`,R`\(24\)`,R`\(21\)`,R`\(35\)`], a:0,
    s:R`We maximise \(\operatorname{lcm}\) of a partition of \(10\). \(2+3+5\) gives \(30\); \(7+3\) gives \(21\); \(4+5+1\) gives \(20\); \(5+7=12>10\) so \(35\) is impossible; \(24=8\cdot3\) needs \(8+3=11\) points. So the maximum is \(30\) (Landau's function \(g(10)=30\)).` },
  { t:"mcq", q:R`The smallest \(n\) such that the quaternion group \(Q_8\) is isomorphic to a subgroup of \(S_n\) is`,
    o:[R`\(4\)`,R`\(6\)`,R`\(24\)`,R`\(8\)`], a:3,
    s:R`A faithful action of \(Q_8\) on \(n\) points has some orbit with trivial point stabiliser: every non-trivial subgroup of \(Q_8\) contains \(-1\), so if every stabiliser were non-trivial, \(-1\) would fix every point. That orbit has size \(8\), so \(n\ge8\), and Cayley's theorem gives \(Q_8\hookrightarrow S_8\).` },
  { t:"mcq", q:R`Let \(G\) be a non-abelian group of order \(105\). The number of Sylow \(3\)-subgroups of \(G\) is`,
    o:[R`\(1\)`,R`\(5\)`,R`\(7\)`,R`\(35\)`], a:2,
    s:R`\(n_5\in\{1,21\}\), \(n_7\in\{1,15\}\); both large would need \(84+90>105\) elements, so one of \(P_5,P_7\) is normal and \(P_5P_7\) is a subgroup of order \(35\), cyclic, of index \(3\) (smallest prime), hence normal. Its characteristic subgroups \(P_5,P_7\) are normal in \(G\). If also \(n_3=1\), \(G\cong P_3\times P_5\times P_7\) is cyclic. So \(n_3\ne1\), and \(n_3\mid35,\ n_3\equiv1\pmod3\) gives \(n_3=7\).` },
  { t:"mcq", q:R`The number of normal subgroups of the dihedral group \(D_8\) of order \(16\) is`,
    o:[R`\(5\)`,R`\(7\)`,R`\(6\)`,R`\(9\)`], a:1,
    s:R`Every subgroup of the rotation group \(\langle r\rangle\cong\Z_8\) is normal: \(\tau(8)=4\) of them. A normal subgroup containing a reflection contains its whole class, which forces index \(\le2\): the two dihedral subgroups \(\langle r^2,s\rangle,\langle r^2,rs\rangle\) of index \(2\), and \(D_8\) itself. Total \(4+2+1=7\).` },
  { t:"mcq", q:R`The number of onto group homomorphisms from \(S_4\) to \(S_3\) is`,
    o:[R`\(6\)`,R`\(3\)`,R`\(1\)`,R`\(12\)`], a:0,
    s:R`The kernel must be a normal subgroup of order \(4\), so it is \(V_4\), and \(S_4/V_4\cong S_3\). Onto maps with this fixed kernel correspond to isomorphisms \(S_4/V_4\to S_3\), i.e. to \(\operatorname{Aut}(S_3)\), which has order \(6\).` },
  { t:"mcq", q:R`The number of elements of order \(3\) in \(A_4\times\Z_3\) is`,
    o:[R`\(8\)`,R`\(24\)`,R`\(27\)`,R`\(26\)`], a:3,
    s:R`Elements with \(x^3=e\): in \(A_4\) these are \(e\) and the \(8\) three-cycles (\(9\)); in \(\Z_3\), all \(3\). So \(9\cdot3=27\) solutions of \(x^3=e\); removing the identity leaves \(26\).` },

  /* ---------- Section B: MSQ ---------- */
  { t:"msq", q:R`Which of the following pairs of groups are isomorphic?`,
    o:[R`\(U(8)\) and \(U(12)\)`,R`\(U(16)\) and \(\Z_8\)`,R`\(\Z_6\times\Z_4\) and \(\Z_{12}\times\Z_2\)`,R`\(D_6\) (order \(12\)) and \(S_3\times\Z_2\)`], a:[0,2,3],
    s:R`(A) True: both are \(\Z_2\times\Z_2\) (every non-identity element has order \(2\)). (B) False: \(U(16)\cong\Z_2\times\Z_4\) has no element of order \(8\). (C) True: both are \(\Z_2\times\Z_4\times\Z_3\). (D) True: \(r^3\) is central in \(D_6\), and \(D_6=\langle r^2,s\rangle\times\langle r^3\rangle\cong D_3\times\Z_2\).` },
  { t:"msq", q:R`Let \(G\) be any group of order \(30\). Which of the following are true?`,
    o:[R`\(G\) has a normal subgroup of order \(15\)`,R`\(G\) has a normal Sylow \(5\)-subgroup`,R`\(G\) has a normal Sylow \(3\)-subgroup`,R`\(G\) is abelian`], a:[0,1,2],
    s:R`If \(n_3=10\) and \(n_5=6\), there would be \(20+24>30\) elements, so \(P_3\) or \(P_5\) is normal, and \(P_3P_5\) is a subgroup of order \(15\), of index \(2\), hence normal (A). It is cyclic, so \(P_3,P_5\) are characteristic in it and therefore normal in \(G\) (B, C). (D) False: \(D_{15}\) has order \(30\).` },
  { t:"msq", q:R`For which of the following \(n\) is there <b>no</b> simple group of order \(n\)?`,
    o:[R`\(56\)`,R`\(60\)`,R`\(148\)`,R`\(200\)`], a:[0,2,3],
    s:R`(A) \(56=2^3\cdot7\): if \(n_7=8\) there are \(48\) elements of order \(7\), leaving exactly \(8\) for a unique Sylow \(2\)-subgroup. So some Sylow subgroup is normal. (B) \(A_5\) is simple of order \(60\). (C) \(148=4\cdot37\): \(n_{37}\mid4\), \(n_{37}\equiv1\pmod{37}\) gives \(n_{37}=1\). (D) \(200=8\cdot25\): \(n_5\mid8\), \(n_5\equiv1\pmod5\) gives \(n_5=1\).` },
  { t:"msq", q:R`Which of the following are true?`,
    o:[R`\(S_7\) has an element of order \(10\)`,R`\(S_7\) has an element of order \(12\)`,R`\(S_7\) has an element of order \(15\)`,R`\(A_7\) has an element of order \(6\)`], a:[0,1,3],
    s:R`(A) True: \((5)(2)\). (B) True: \((4)(3)\). (C) False: order \(15\) needs a \(3\)-cycle and a \(5\)-cycle, i.e. \(8\) points. (D) True: \((1\,2\,3)(4\,5)(6\,7)\) is even (two transpositions) and has order \(6\).` },
  { t:"msq", q:R`Let \(G\) be a group and \(H\trianglelefteq G\). Which of the following are true?`,
    o:[R`If \(H\) and \(G/H\) are abelian, then \(G\) is abelian`,R`If \(G\) is cyclic, then \(G/H\) is cyclic`,R`If \(G/Z(G)\) is cyclic, then \(G\) is abelian`,R`If \(H\) and \(G/H\) are cyclic, then \(G\) is cyclic`], a:[1,2],
    s:R`(A) False: \(S_3\) with \(H=A_3\). (B) True: \(gH\) generates \(G/H\) when \(g\) generates \(G\). (C) True: standard; write \(x=g^ia,\ y=g^jb\) with \(a,b\in Z(G)\). (D) False: \(\Z_2\times\Z_2\) with \(H=\Z_2\times\{0\}\).` },
  { t:"msq", q:R`Consider group homomorphisms \(\varphi:\Z_{24}\to\Z_{18}\). Which of the following are true?`,
    o:[R`There are exactly \(6\) such homomorphisms`,R`Some \(\varphi\) is onto`,R`Some \(\varphi\) is one-one`,R`For every \(\varphi\), \(|\varphi(\Z_{24})|\) divides \(6\)`], a:[0,3],
    s:R`\(\varphi\) is fixed by \(x=\varphi(1)\) with \(24x\equiv0\pmod{18}\): there are \(\gcd(24,18)=6\) such \(x\) (A). The image is cyclic of order dividing \(\gcd(24,18)=6\) (D), so it is never onto (needs \(18\)) nor one-one (needs \(24\)).` },
  { t:"msq", q:R`Which of the following are true?`,
    o:[R`\((1\,2\,3)(4\,5)\) and \((1\,4)(2\,3\,5)\) are conjugate in \(S_5\)`,R`\((1\,2\,3)\) and \((1\,3\,2)\) are conjugate in \(A_4\)`,R`\((1\,2\,3\,4\,5)\) and \((1\,3\,5\,2\,4)\) are conjugate in \(A_5\)`,R`The centraliser of \((1\,2\,3)\) in \(S_5\) has order \(6\)`], a:[0,3],
    s:R`(A) True: same cycle type. (B) False: the \(8\) three-cycles split into two \(A_4\)-classes of size \(4\); \(\sigma\) and \(\sigma^{-1}\) lie in different ones. (C) False: \((1\,3\,5\,2\,4)=\sigma^2\) for \(\sigma=(1\,2\,3\,4\,5)\); the \(5\)-cycles split into two \(A_5\)-classes of size \(12\), with \(\sigma\sim\sigma^{4}\) but \(\sigma\not\sim\sigma^2\). (D) True: the class of \((1\,2\,3)\) has \(20\) elements, so the centraliser has \(120/20=6\) elements, namely \(\langle(1\,2\,3)\rangle\times\langle(4\,5)\rangle\).` },
  { t:"msq", q:R`Let \(p\) be an odd prime and \(G\) a group of order \(2p\). Which of the following are true?`,
    o:[R`\(G\) has a normal subgroup of order \(p\)`,R`\(G\) is either cyclic or isomorphic to \(D_p\)`,R`\(G\) has either exactly \(1\) or exactly \(p\) elements of order \(2\)`,R`\(|Z(G)|=2\)`], a:[0,1,2],
    s:R`(A) True: index \(2\). (B) True: with \(P=\langle a\rangle\) of order \(p\) and \(b\) of order \(2\), \(bab^{-1}=a^k\) with \(k^2\equiv1\pmod p\), so \(k=\pm1\). (C) True: \(\Z_{2p}\) has \(1\), \(D_p\) has \(p\). (D) False: \(Z(\Z_{2p})\) has order \(2p\) and \(Z(D_p)\) is trivial.` },
  { t:"msq", q:R`Which of the following are true for finite groups?`,
    o:[R`Every subgroup of index \(2\) is normal`,R`A subgroup whose index is the smallest prime dividing \(|G|\) is normal`,R`\(A_4\) has a subgroup of order \(6\)`,R`Every subgroup of index \(3\) is normal`], a:[0,1],
    s:R`(A) True: left and right cosets coincide. (B) True: \(G\) acts on the \(p\) cosets of \(H\); the kernel \(K\le H\) has \([G:K]\mid p!\) and also divides \(|G|\), forcing \([G:K]=p\), so \(K=H\). (C) False: the converse of Lagrange fails for \(A_4\). (D) False: \(\langle(1\,2)\rangle\) has index \(3\) in \(S_3\) and is not normal.` },
  { t:"msq", q:R`Let \(G=\Z_8\times\Z_2\). Which of the following are true?`,
    o:[R`\(G\) has exactly \(3\) elements of order \(2\)`,R`\(G\) has exactly \(4\) elements of order \(8\)`,R`\(G\) has a subgroup isomorphic to \(\Z_4\times\Z_2\)`,R`\(G/\langle(2,0)\rangle\cong\Z_2\times\Z_2\)`], a:[0,2,3],
    s:R`(A) True: \((4,0),(0,1),(4,1)\). (B) False: \((a,b)\) has order \(8\) iff \(a\) is odd: \(4\cdot2=8\) elements. (C) True: \(\langle2\rangle\times\Z_2\). (D) True: \(\langle(2,0)\rangle\) has order \(4\), the quotient has order \(4\) and is \(\Z_8/\langle2\rangle\times\Z_2\cong\Z_2\times\Z_2\).` },
];
const Q4 = [
  /* ---------- Section A: MCQ (CSIR NET / GATE previous-year style) ---------- */
  { t:"mcq", q:R`The number of units in the ring \(\Z[i]/\langle 3\rangle\) is`,
    o:[R`\(4\)`,R`\(6\)`,R`\(8\)`,R`\(9\)`], a:2,
    s:R`\(3\equiv3\pmod4\) is a Gaussian prime, so \(\langle3\rangle\) is maximal and \(\Z[i]/\langle3\rangle\) is a field with \(N(3)=9\) elements. Its units are the \(8\) non-zero elements.` },
  { t:"mcq", q:R`The number of ideals of the ring \(\Z_7[x]/\langle x^3-1\rangle\) is`,
    o:[R`\(3\)`,R`\(4\)`,R`\(6\)`,R`\(8\)`], a:3,
    s:R`Since \(3\mid7-1\), \(x^3-1=(x-1)(x-2)(x-4)\) over \(\Z_7\) with distinct roots. By CRT the ring is \(\cong\Z_7\times\Z_7\times\Z_7\), a product of \(3\) fields, which has \(2^3=8\) ideals.` },
  { t:"mcq", q:R`The ring \(\Q[x]/\langle x^2-5x+6\rangle\) is isomorphic to`,
    o:[R`a field`,R`\(\Q\times\Q\)`,R`\(\Q[x]/\langle x^2\rangle\)`,R`\(\Q(\sqrt5)\)`], a:1,
    s:R`\(x^2-5x+6=(x-2)(x-3)\) with coprime factors, so by CRT \(\Q[x]/\langle x^2-5x+6\rangle\cong\Q[x]/\langle x-2\rangle\times\Q[x]/\langle x-3\rangle\cong\Q\times\Q\). It has zero divisors and no non-zero nilpotents.` },
  { t:"mcq", q:R`In the ring \(\Z[\sqrt{-5}]\), the element \(2\) is`,
    o:[R`a unit`,R`a prime element`,R`irreducible but not prime`,R`reducible`], a:2,
    s:R`\(N(a+b\sqrt{-5})=a^2+5b^2\) never equals \(2\), so \(2\) has no proper factor: it is irreducible. But \(2\mid(1+\sqrt{-5})(1-\sqrt{-5})=6\) while \(2\nmid1\pm\sqrt{-5}\), so \(2\) is not prime. Hence \(\Z[\sqrt{-5}]\) is not a UFD.` },
  { t:"mcq", q:R`The number of ring homomorphisms \(f:\Z[x]\to\Z_{12}\) with \(f(1)=1\) is`,
    o:[R`\(1\)`,R`\(6\)`,R`\(4\)`,R`\(12\)`], a:3,
    s:R`A unital homomorphism from \(\Z[x]\) is fixed by the image of \(x\), which can be any element (universal property of the polynomial ring). So there are \(|\Z_{12}|=12\).` },
  { t:"mcq", q:R`The number of generators of the multiplicative group of the field \(\Z_2[x]/\langle x^4+x+1\rangle\) is`,
    o:[R`\(8\)`,R`\(4\)`,R`\(6\)`,R`\(15\)`], a:0,
    s:R`\(x^4+x+1\) is irreducible over \(\Z_2\), so the quotient is \(\F_{16}\). Its multiplicative group is cyclic of order \(15\), with \(\varphi(15)=8\) generators.` },
  { t:"mcq", q:R`The number of maximal ideals of \(\R[x]/\langle x^4-1\rangle\) is`,
    o:[R`\(2\)`,R`\(3\)`,R`\(4\)`,R`\(1\)`], a:1,
    s:R`Over \(\R\), \(x^4-1=(x-1)(x+1)(x^2+1)\) with \(3\) distinct irreducible factors. Maximal ideals of \(\R[x]/\langle f\rangle\) correspond to irreducible factors of \(f\): \(3\). (The ring is \(\R\times\R\times\C\).)` },
  { t:"mcq", q:R`Which of the following rings is a principal ideal domain?`,
    o:[R`\(\Z[x]\)`,R`\(\Q[x,y]\)`,R`\(\Z[i]\)`,R`\(\Z[\sqrt{-5}]\)`], a:2,
    s:R`\(\Z[i]\) is Euclidean with the norm, hence a PID. \(\langle2,x\rangle\subset\Z[x]\) and \(\langle x,y\rangle\subset\Q[x,y]\) are not principal, and \(\Z[\sqrt{-5}]\) is not even a UFD.` },
  { t:"mcq", q:R`The number of nilpotent elements in the ring \(\Z_4[x]/\langle x^2\rangle\) is`,
    o:[R`\(4\)`,R`\(12\)`,R`\(8\)`,R`\(16\)`], a:2,
    s:R`Write elements as \(a+bx\) (\(a,b\in\Z_4\)). Modulo the nilpotent ideal \(\langle2,x\rangle\) the ring is \(\Z_2\), a field, so the nilradical is exactly \(\langle2,x\rangle=\{a+bx: a\in\{0,2\}\}\): \(2\cdot4=8\) elements.` },
  { t:"mcq", q:R`The degree of the splitting field of \(x^3-2\) over \(\Q(\sqrt{-3})\) is`,
    o:[R`\(1\)`,R`\(2\)`,R`\(3\)`,R`\(6\)`], a:2,
    s:R`\(\Q(\sqrt{-3})=\Q(\omega)\) already contains the cube roots of unity. The splitting field is \(\Q(\omega,\sqrt[3]2)\) of degree \(6\) over \(\Q\), so its degree over \(\Q(\omega)\) is \(6/2=3\).` },
  /* ---------- Section B: MSQ ---------- */
  { t:"msq", q:R`Which of the following are fields?`,
    o:[R`\(\Z_3[x]/\langle x^2+x+2\rangle\)`,R`\(\Z_5[x]/\langle x^2+2\rangle\)`,R`\(\Z[x]/\langle x^2+1\rangle\)`,R`\(\R[x]/\langle x^2+x+1\rangle\)`], a:[0,1,3],
    s:R`(A) True: no root in \(\Z_3\) (\(2,1,2\)), so irreducible; field of order \(9\). (B) True: \(-2=3\) is not a square mod \(5\); field of order \(25\). (C) False: it is \(\Z[i]\), not a field. (D) True: discriminant \(-3\lt0\), so irreducible over \(\R\); the quotient is \(\cong\C\).` },
  { t:"msq", q:R`Which of the following statements about units are true?`,
    o:[R`The units of \(\Z[x]\) are \(\pm1\) only`,R`\(1+2x\) is a unit in \(\Z_4[x]\)`,R`Every unit of \(\Z_4[x]\) is a constant`,R`The units of \(\Z[i]\) are \(\pm1,\pm i\)`], a:[0,1,3],
    s:R`(A) True: \(\Z\) is an integral domain, so degrees add. (B) True: \((1+2x)^2=1+4x+4x^2=1\) in \(\Z_4[x]\). (C) False: by (B). (In general \(a_0+a_1x+\dots\) is a unit iff \(a_0\) is a unit and the other coefficients are nilpotent.) (D) True: \(N(\alpha)=1\).` },
  { t:"msq", q:R`Which of the following are correct for ideals of \(\Z[x]\)?`,
    o:[R`\(\langle 2,x\rangle\) is maximal`,R`\(\langle x\rangle\) is prime but not maximal`,R`\(\langle x^2+1\rangle\) is maximal`,R`\(\langle 4,x\rangle\) is prime`], a:[0,1],
    s:R`(A) True: quotient \(\Z_2\). (B) True: quotient \(\Z\), a domain but not a field. (C) False: quotient \(\Z[i]\) is not a field. (D) False: quotient \(\Z_4\) has zero divisors.` },
  { t:"msq", q:R`Which of the following rings are integral domains?`,
    o:[R`\(\Z[x]/\langle x^2\rangle\)`,R`\(\Z_p[x]\), \(p\) prime`,R`\(\C[x,y]/\langle xy\rangle\)`,R`\(\Z[\sqrt2]\)`], a:[1,3],
    s:R`(A) False: \(\bar x\) is a non-zero nilpotent. (B) True: polynomials over a field. (C) False: \(\bar x\cdot\bar y=0\). (D) True: a subring of \(\R\).` },
  { t:"msq", q:R`Let \(R\) be a finite commutative ring with \(1\). Which of the following are necessarily true?`,
    o:[R`Every prime ideal of \(R\) is maximal`,R`Every element of \(R\) is either a unit or a zero divisor`,R`If \(R\) is an integral domain then \(R\) is a field`,R`\(R\) has a non-zero nilpotent element`], a:[0,1,2],
    s:R`(A) True: \(R/P\) is a finite domain, hence a field. (B) True: if \(a\) is not a zero divisor, \(x\mapsto ax\) is injective, hence onto, so \(ax=1\) for some \(x\). (C) True: by (B). (D) False: \(\Z_6\) is reduced.` },
  { t:"msq", q:R`Which of the following are true about finite fields?`,
    o:[R`\(\F_{16}\) has a subfield with \(4\) elements`,R`\(\F_8\) has a subfield with \(4\) elements`,R`\(x^{16}-x\) is the product of all monic irreducible polynomials over \(\Z_2\) of degree dividing \(4\)`,R`There are exactly \(8\) monic irreducible cubics over \(\Z_3\)`], a:[0,2,3],
    s:R`(A) True: \(2\mid4\). (B) False: \(2\nmid3\). (C) True: the standard factorisation of \(x^{p^n}-x\). (D) True: \(\frac{3^3-3}3=8\).` },
  { t:"msq", q:R`Which of the following polynomials are irreducible over \(\Q\)?`,
    o:[R`\(x^4+1\)`,R`\(x^4-4\)`,R`\(x^3+x+1\)`,R`\(x^5+5x+10\)`], a:[0,2,3],
    s:R`(A) True: \((x+1)^4+1\) is Eisenstein at \(2\). (B) False: \((x^2-2)(x^2+2)\). (C) True: a reducible cubic has a rational root, and \(\pm1\) give \(3,-1\). (D) True: Eisenstein at \(5\).` },
  { t:"msq", q:R`Which of the following are true?`,
    o:[R`Every principal ideal domain is a unique factorisation domain`,R`\(\Z[x]\) is a principal ideal domain`,R`\(\Z[i]\) is a Euclidean domain`,R`\(\Z[x]\) is a unique factorisation domain`], a:[0,2,3],
    s:R`(A) True: standard. (B) False: \(\langle2,x\rangle\) is not principal. (C) True: with \(N(a+bi)=a^2+b^2\). (D) True: Gauss's lemma, \(R\) UFD implies \(R[x]\) UFD.` },
  { t:"msq", q:R`Which of the following statements about the characteristic are true?`,
    o:[R`The characteristic of \(\Z_3\times\Z_5\) is \(15\)`,R`A ring of characteristic \(6\) can be an integral domain`,R`The characteristic of an integral domain is \(0\) or a prime`,R`The characteristic of \(\Z_4[x]\) is \(4\)`], a:[0,2,3],
    s:R`(A) True: \(\mathrm{lcm}(3,5)\). (B) False: \((2\cdot1)(3\cdot1)=6\cdot1=0\) with both factors non-zero. (C) True: by the same argument. (D) True: \(4\cdot1=0\) and \(2\cdot1\ne0\).` },
  { t:"msq", q:R`Which of the following are true?`,
    o:[R`\([\C:\R]=2\)`,R`\(\Q(\sqrt2)\) and \(\Q(\sqrt3)\) are isomorphic as fields`,R`\(\R\) has a non-identity field automorphism`,R`The only automorphism of \(\Q(\sqrt[3]2)\) is the identity`], a:[0,3],
    s:R`(A) True: basis \(1,i\). (B) False: an isomorphism would send \(\sqrt2\) to a square root of \(2\) in \(\Q(\sqrt3)\), which does not exist. (C) False: an automorphism of \(\R\) preserves squares, hence order, and fixes \(\Q\), so it is the identity. (D) True: \(\sqrt[3]2\) is the only real root of \(x^3-2\).` },
];
const Q5 = [
  /* ---------- Section A: MCQ (CSIR NET / GATE previous-year style) ---------- */
  { t:"mcq", q:R`Let \(A=[a_{ij}]\) be the \(4\times4\) matrix with \(a_{ij}=|i-j|\). Then \(\det A\) is`,
    o:[R`\(12\)`,R`\(0\)`,R`\(-12\)`,R`\(-6\)`], a:2,
    s:R`For the distance matrix \([|i-j|]\) of order \(n\), \(\det=(-1)^{n-1}(n-1)2^{n-2}\). With \(n=4\): \((-1)^3\cdot3\cdot4=-12\). (Row operations \(R_i-R_{i+1}\) turn rows into \(\pm1\) patterns and reduce it quickly.)` },
  { t:"mcq", q:R`The rank of the \(4\times4\) matrix \(A=[a_{ij}]\) with \(a_{ij}=ij+1\) is`,
    o:[R`\(1\)`,R`\(2\)`,R`\(3\)`,R`\(4\)`], a:1,
    s:R`\(A=uu^T+ee^T\) with \(u=(1,2,3,4)^T\), \(e=(1,1,1,1)^T\). Every column lies in \(\operatorname{span}\{u,e\}\), and \(u,e\) are independent, so the rank is \(2\).` },
  { t:"mcq", q:R`Let \(A\in M_3(\R)\) with \(\det A=-2\). Then \(\det\big(\operatorname{adj}(A^T)\cdot3A^{-1}\big)\) is`,
    o:[R`\(-54\)`,R`\(54\)`,R`\(-27\)`,R`\(108\)`], a:0,
    s:R`\(\det\operatorname{adj}(A^T)=(\det A)^{2}=4\) and \(\det(3A^{-1})=3^3/\det A=27/(-2)\). The product is \(4\cdot(-13.5)=-54\).` },
  { t:"mcq", q:R`The number of \(2\times2\) matrices over \(\Z_3\) of rank exactly \(1\) is`,
    o:[R`\(24\)`,R`\(33\)`,R`\(48\)`,R`\(32\)`], a:3,
    s:R`There are \(3^4=81\) matrices, \(|GL_2(\F_3)|=(9-1)(9-3)=48\) of rank \(2\) and one of rank \(0\). So \(81-48-1=32\) have rank \(1\).` },
  { t:"mcq", q:R`The system \(x+2y+3z=6,\ 2x+3y+4z=9,\ 3x+4y+az=b\) has infinitely many solutions if and only if`,
    o:[R`\(a=5,\ b=12\)`,R`\(a=5,\ b\ne12\)`,R`\(a\ne5\)`,R`\(a=12,\ b=5\)`], a:0,
    s:R`Row reduction gives \(\begin{pmatrix}1&2&3&6\\0&-1&-2&-3\\0&0&5-a&12-b\end{pmatrix}\). For \(a\ne5\) the solution is unique; for \(a=5\) it is inconsistent unless \(b=12\), when the rank is \(2<3\) and there are infinitely many solutions.` },
  { t:"mcq", q:R`Let \(A\) be a real \(6\times8\) matrix of rank \(4\). The dimension of \(\{y\in\R^6:y^TA=0\}\) is`,
    o:[R`\(2\)`,R`\(4\)`,R`\(0\)`,R`\(6\)`], a:0,
    s:R`\(y^TA=0\iff A^Ty=0\). \(A^T\) is \(8\times6\) of rank \(4\), so its null space in \(\R^6\) has dimension \(6-4=2\).` },
  { t:"mcq", q:R`The dimension of the space of real symmetric \(4\times4\) matrices whose every row sum is \(0\) is`,
    o:[R`\(10\)`,R`\(7\)`,R`\(9\)`,R`\(6\)`], a:3,
    s:R`The \(6\) entries above the diagonal can be chosen freely; each diagonal entry is then forced (\(a_{ii}=-\sum_{j\ne i}a_{ij}\)), and symmetry makes the column sums zero too. So the dimension is \(\binom42=6\).` },
  { t:"mcq", q:R`Let \(W_1=\{x\in\R^5:x_1+x_2+x_3=0\}\) and \(W_2=\{x\in\R^5:x_3+x_4+x_5=0,\ x_1=x_5\}\). Then \(\dim(W_1\cap W_2)\) is`,
    o:[R`\(1\)`,R`\(3\)`,R`\(2\)`,R`\(4\)`], a:2,
    s:R`\(W_1\cap W_2\) is cut out by the three equations \((1,1,1,0,0)\), \((0,0,1,1,1)\), \((1,0,0,0,-1)\), which are independent. So \(\dim=5-3=2\).` },
  { t:"mcq", q:R`In \(P_3(\R)\), the dimension of \(\operatorname{span}\{(x-1)^3,\ (x-1)^2,\ x^3-1,\ x^3-3x^2+3x\}\) is`,
    o:[R`\(2\)`,R`\(3\)`,R`\(4\)`,R`\(1\)`], a:2,
    s:R`Write everything in powers of \(t=x-1\): \(x^3-1=t^3+3t^2+3t\) and \(x^3-3x^2+3x=t^3+1\). The span contains \(t^3,t^2\), hence \(t\) (from the third) and \(1\) (from the fourth). So it is all of \(P_3\): dimension \(4\).` },
  { t:"mcq", q:R`Let \(A\) be a real \(5\times4\) matrix of rank \(4\) and \(B\) a real \(4\times6\) matrix of rank \(3\). Then \(\operatorname{rank}(AB)\) is`,
    o:[R`\(4\)`,R`\(3\)`,R`\(2\)`,R`cannot be determined`], a:1,
    s:R`\(A\) has full column rank, so \(x\mapsto Ax\) is injective and \(\operatorname{rank}(AB)=\operatorname{rank}B=3\). (Sylvester also gives \(\operatorname{rank}AB\ge4+3-4=3\).)` },
  /* ---------- Section B: MSQ ---------- */
  { t:"msq", q:R`Let \(A\in M_n(\R)\) satisfy \(A^TA=I\). Which of the following are true?`,
    o:[R`\(\det A=\pm1\)`,R`\(A^{-1}=A^T\)`,R`\(A+I\) is invertible`,R`Every entry of \(A\) satisfies \(|a_{ij}|\le1\)`], a:[0,1,3],
    s:R`(A) True: \((\det A)^2=1\). (B) True: by definition. (C) False: \(A=-I\). (D) True: each column is a unit vector.` },
  { t:"msq", q:R`Let \(A,B\in M_n(\R)\). Which of the following are always true?`,
    o:[R`\(\det(A+B)=\det A+\det B\)`,R`\(\det(AB)=\det(BA)\)`,R`\(\det(-A)=(-1)^n\det A\)`,R`\(\det(A^TA)\ge0\)`], a:[1,2,3],
    s:R`(A) False: \(A=B=I_2\) gives \(4\ne2\). (B) True: both equal \(\det A\det B\). (C) True: \(\det(cA)=c^n\det A\). (D) True: it equals \((\det A)^2\).` },
  { t:"msq", q:R`Let \(A\in M_{m\times n}(\R)\) and \(B\in M_{n\times p}(\R)\). Which of the following are true?`,
    o:[R`\(\operatorname{rank}(AB)\le\operatorname{rank}A\)`,R`\(\operatorname{rank}(A^TA)=\operatorname{rank}A\)`,R`\(\operatorname{rank}(AB)\ge\operatorname{rank}A+\operatorname{rank}B-n\)`,R`If \(m=n=p\) then \(\operatorname{rank}(AB)=\operatorname{rank}(BA)\)`], a:[0,1,2],
    s:R`(A) True: the columns of \(AB\) lie in the column space of \(A\). (B) True: \(A^TAx=0\Rightarrow\|Ax\|^2=0\). (C) True: Sylvester's inequality. (D) False: \(A=E_{11},B=E_{12}\) give \(AB=E_{12}\ne0\) but \(BA=0\).` },
  { t:"msq", q:R`Let \(A\) be a real \(3\times4\) matrix. Which of the following are true?`,
    o:[R`\(Ax=0\) has a non-zero solution`,R`\(Ax=b\) has infinitely many solutions for every \(b\in\R^3\)`,R`If \(\operatorname{rank}A=3\), then \(Ax=b\) is solvable for every \(b\)`,R`\(Ax=b\) can have exactly one solution for some \(b\)`], a:[0,2],
    s:R`(A) True: \(4\) unknowns, rank \(\le3\). (B) False: if \(\operatorname{rank}A<3\) some \(b\) give no solution. (C) True: the column space is \(\R^3\). (D) False: a consistent system always has \(4-\operatorname{rank}A\ge1\) free variables.` },
  { t:"msq", q:R`Which of the following are subspaces of \(M_2(\R)\)?`,
    o:[R`\(\{A:A^2=0\}\)`,R`\(\{A:\operatorname{tr}A=0,\ a_{12}=a_{21}\}\)`,R`\(\{A:AN=NA\}\), where \(N=\begin{pmatrix}1&1\\0&1\end{pmatrix}\)`,R`\(\{A:\det A\ge0\}\)`], a:[1,2],
    s:R`(A) No: \(E_{12}\) and \(E_{21}\) square to \(0\) but \((E_{12}+E_{21})^2=I\). (B) Yes: two linear conditions. (C) Yes: \(AN=NA\) is linear in \(A\). (D) No: \(\operatorname{diag}(1,0)\) and \(\operatorname{diag}(0,-1)\) have \(\det=0\), but their sum has \(\det=-1\).` },
  { t:"msq", q:R`Let \(u=(1,i,0)\) and \(v=(i,-1,0)\) in \(\C^3\). Which of the following are true?`,
    o:[R`\(\{u,v\}\) is linearly dependent over \(\C\)`,R`\(\{u,v\}\) is linearly independent over \(\R\)`,R`\(\operatorname{span}_\C\{u,v\}\) has complex dimension \(1\)`,R`\(\operatorname{span}_\R\{u,v\}\) has real dimension \(1\)`], a:[0,1,2],
    s:R`\(v=iu\). (A) True. (B) True: \(au+bv=(a+bi)u=0\) with \(a,b\) real forces \(a=b=0\). (C) True. (D) False: the real span is \(2\)-dimensional.` },
  { t:"msq", q:R`Which of the following dimensions (over \(\R\)) are correct?`,
    o:[R`Real skew-symmetric \(4\times4\) matrices: \(6\)`,R`Real \(3\times3\) matrices of trace \(0\): \(8\)`,R`Real \(3\times3\) upper triangular matrices with zero diagonal: \(3\)`,R`Real symmetric \(3\times3\) matrices of trace \(0\): \(6\)`], a:[0,1,2],
    s:R`(A) \(\frac{4\cdot3}2=6\). (B) \(9-1=8\). (C) the entries \(a_{12},a_{13},a_{23}\): \(3\). (D) False: \(6-1=5\).` },
  { t:"msq", q:R`Which of the following are true?`,
    o:[R`\(GL_2(\F_3)\) has \(48\) elements`,R`\(x+y+z=0\) has \(25\) solutions in \(\F_5^3\)`,R`\(\F_2^3\) has exactly \(7\) one-dimensional subspaces`,R`\(\F_3^2\) has exactly \(3\) one-dimensional subspaces`], a:[0,1,2],
    s:R`(A) \((9-1)(9-3)=48\). (B) rank \(1\) in \(3\) unknowns: \(5^2\). (C) \(\frac{2^3-1}{2-1}=7\). (D) False: \(\frac{3^2-1}{3-1}=4\).` },
  { t:"msq", q:R`Let \(A,B\in M_n(\R)\) with \(n\ge3\). Which of the following are true?`,
    o:[R`If \(\operatorname{rank}A=n-1\) then \(\operatorname{rank}(\operatorname{adj}A)=1\)`,R`\(\operatorname{adj}(AB)=\operatorname{adj}B\,\operatorname{adj}A\)`,R`\(\operatorname{adj}(kA)=k^{n-1}\operatorname{adj}A\)`,R`If \(\operatorname{adj}A=0\) then \(A=0\)`], a:[0,1,2],
    s:R`(A) True: \(A\operatorname{adj}A=0\) gives \(\operatorname{rank}\operatorname{adj}A\le1\), and some \((n-1)\)-minor is non-zero. (B) True: standard (prove for invertible matrices, then by density). (C) True: each cofactor is an \((n-1)\)-minor. (D) False: any \(A\) of rank \(\le n-2\), e.g. \(E_{11}\).` },
  { t:"msq", q:R`Which of the following are true?`,
    o:[R`A real skew-symmetric matrix of odd order is singular`,R`The determinant of a Hermitian matrix is real`,R`The product of two real symmetric matrices is symmetric`,R`For an idempotent matrix \(A\), \(\operatorname{rank}A=\operatorname{tr}A\)`], a:[0,1,3],
    s:R`(A) True: \(\det A=\det(-A^T)=(-1)^n\det A\). (B) True: \(\det A^*=\overline{\det A}\). (C) False: \((AB)^T=BA\), which differs from \(AB\) in general. (D) True: the eigenvalues are \(0\) and \(1\), and \(A\) is diagonalizable.` }
];

/* ---------- Weekly Test 6 · Linear Algebra (7 Nov 2026) ---------- */
const Q6 = [
  /* ---------- Section A: MCQ ---------- */
  { t:"mcq", q:R`[CSIR NET Dec 2012] Let \(n\) be a positive integer and let \(M_n(\R)\) denote the space of all \(n\times n\) real matrices. If \(T:M_n(\R)\to M_n(\R)\) is a linear transformation such that \(T(A)=0\) whenever \(A\in M_n(\R)\) is symmetric or skew-symmetric, then the rank of \(T\) is`,
    o:[R`\(\frac{n(n+1)}{2}\)`,R`\(\frac{n(n-1)}{2}\)`,R`\(n\)`,R`\(0\)`], a:3,
    s:R`\(M_n(\R)=\mathrm{Sym}\oplus\mathrm{Skew}\), since \(A=\frac{A+A^T}2+\frac{A-A^T}2\). \(T\) vanishes on both summands, hence on their sum, so \(T=0\) and its rank is \(0\).` },
  { t:"mcq", q:R`Let \(W_1\) be the space of real \(3\times3\) upper triangular matrices and \(W_2\) the space of real \(3\times3\) symmetric matrices. Then \(\dim(W_1+W_2)\) is`,
    o:[R`\(6\)`,R`\(9\)`,R`\(8\)`,R`\(12\)`], a:1,
    s:R`\(\dim W_1=\dim W_2=6\) and \(W_1\cap W_2\) is the space of diagonal matrices, of dimension \(3\). So \(\dim(W_1+W_2)=6+6-3=9\): in fact \(W_1+W_2=M_3(\R)\).` },
  { t:"mcq", q:R`[GATE 2009] The dimension of the vector space \(V=\{A=(a_{ij})_{n\times n}: a_{ij}\in\C,\ a_{ij}=-\bar a_{ji}\}\) over the field \(\R\) is`,
    o:[R`\(n^2\)`,R`\(n^2-1\)`,R`\(n^2-n\)`,R`\(\frac{n^2}{2}\)`], a:0,
    s:R`\(V\) is the space of skew-Hermitian matrices. Each diagonal entry is purely imaginary (\(n\) real parameters); each of the \(\frac{n(n-1)}2\) entries above the diagonal is a free complex number (2 real parameters each) and fixes the entry below. Total \(n+n(n-1)=n^2\).` },
  { t:"mcq", q:R`Let \(W=\operatorname{span}\{(1,1,0,0,0),\ (0,1,1,0,0),\ (1,2,1,0,0),\ (0,0,0,1,1)\}\subseteq\R^5\). Then \(\dim(\R^5/W)\) is`,
    o:[R`\(1\)`,R`\(2\)`,R`\(3\)`,R`\(4\)`], a:1,
    s:R`The third vector is the sum of the first two, and the other three are independent, so \(\dim W=3\). Hence \(\dim(\R^5/W)=5-3=2\).` },
  { t:"mcq", q:R`The number of \(2\)-dimensional subspaces of \(\F_3^4\) is`,
    o:[R`\(130\)`,R`\(120\)`,R`\(260\)`,R`\(40\)`], a:0,
    s:R`Ordered pairs of independent vectors: \((3^4-1)(3^4-3)=80\cdot78\). Each plane has \((3^2-1)(3^2-3)=48\) such ordered bases. So the count is \(\frac{80\cdot78}{48}=130\).` },
  { t:"mcq", q:R`Let \(A\) be a real \(3\times3\) matrix with \(A^3=A\), \(\operatorname{tr}A=1\) and \(\operatorname{rank}A=3\). Then \(\det A\) is`,
    o:[R`\(1\)`,R`\(-1\)`,R`\(0\)`,R`not determined by the given data`], a:1,
    s:R`The minimal polynomial divides \(x^3-x=x(x-1)(x+1)\), so \(A\) is diagonalizable with eigenvalues in \(\{0,1,-1\}\). Rank \(3\) excludes \(0\). Three values \(\pm1\) with sum \(1\) must be \(1,1,-1\), so \(\det A=-1\).` },
  { t:"mcq", q:R`[CSIR NET June 2017] Let \(A\) be an \(n\times n\) self-adjoint matrix with eigenvalues \(\lambda_1,\dots,\lambda_n\). Let \(\|X\|_2=\sqrt{|x_1|^2+\dots+|x_n|^2}\) for \(X=(x_1,\dots,x_n)\in\C^n\). If \(p(A)=a_0I+a_1A+\dots+a_nA^n\), then \(\sup_{\|X\|_2=1}\|p(A)X\|_2\) is equal to`,
    o:[R`\(\max\{a_0+a_1\lambda_j+\dots+a_n\lambda_j^n:1\le j\le n\}\)`,R`\(\max\{|a_0+a_1\lambda_j+\dots+a_n\lambda_j^n|:1\le j\le n\}\)`,R`\(\min\{a_0+a_1\lambda_j+\dots+a_n\lambda_j^n:1\le j\le n\}\)`,R`\(\min\{|a_0+a_1\lambda_j+\dots+a_n\lambda_j^n|:1\le j\le n\}\)`], a:1,
    s:R`\(A=UDU^*\) with \(U\) unitary and \(D\) real diagonal, so \(p(A)=U\,p(D)\,U^*\) and \(\|p(A)X\|_2=\|p(D)U^*X\|_2\). As \(X\) runs over unit vectors so does \(U^*X\), and the sup of \(\|p(D)Y\|_2\) is \(\max_j|p(\lambda_j)|\) (take \(Y=e_j\)). The values \(p(\lambda_j)\) may be negative, so the modulus is needed.` },
  { t:"mcq", q:R`[CSIR NET Dec 2016] Let \(A\) be a \(n\times n\) non-singular matrix with real entries. Let \(B=A^T\) denote the transpose of \(A\). Which of the following matrices are positive definite?`,
    o:[R`\(A+B\)`,R`\(A^{-1}+B^{-1}\)`,R`\(AB\)`,R`\(ABA\)`], a:2,
    s:R`\(x^TAA^Tx=\|A^Tx\|^2\gt0\) for \(x\ne0\) since \(A^T\) is non-singular, and \(AA^T\) is symmetric. For the rotation \(A=\begin{pmatrix}0&1\\-1&0\end{pmatrix}\), \(A+A^T=0\) and \(A^{-1}+(A^T)^{-1}=0\). \(ABA=AA^TA\) need not even be symmetric.` },
  { t:"mcq", q:R`[GATE 2012] Let \(H\) be a Hilbert space and \(S^\perp\) denote the orthogonal complement of a set \(S\subseteq H\). Which of the following is INCORRECT?`,
    o:[R`For \(S_1,S_2\subseteq H\): \(S_1\subseteq S_2\Rightarrow S_1^\perp\subseteq S_2^\perp\)`,R`\(S\subseteq(S^\perp)^\perp\)`,R`\(\{0\}^\perp=H\)`,R`\(S^\perp\) is always closed`], a:0,
    s:R`Inclusion reverses: \(S_1\subseteq S_2\Rightarrow S_2^\perp\subseteq S_1^\perp\). In \(\R^2\), \(S_1=\{e_1\}\subseteq S_2=\{e_1,e_2\}\) but \(S_1^\perp=\operatorname{span}\{e_2\}\not\subseteq S_2^\perp=\{0\}\). (B), (C) are immediate and (D) holds since \(S^\perp=\bigcap_{s\in S}\ker\langle\cdot,s\rangle\) is an intersection of closed sets.` },
  { t:"mcq", q:R`[CSIR NET June 2016] Let \(A=\begin{bmatrix}1&0\\0&-1\end{bmatrix}\). Let \(f:\R^2\times\R^2\to\R\) be defined by \(f(v,w)=w^TAv\). Pick the correct statement from below:`,
    o:[R`There exists an eigenvector \(v\) of \(A\) such that \(Av\) is perpendicular to \(v\)`,R`The set \(\{v\in\R^2\mid f(v,v)=0\}\) is a nonzero subspace of \(\R^2\)`,R`If \(v,w\in\R^2\) are nonzero vectors such that \(f(v,v)=0=f(w,w)\), then \(v\) is a scalar multiple of \(w\)`,R`For every \(v\in\R^2\), there exists a nonzero \(w\in\R^2\) such that \(f(v,w)=0\)`], a:3,
    s:R`(D): \(f(v,w)=0\) is one linear equation in the two unknowns of \(w\), so it has a nonzero solution. (A): eigenvectors satisfy \(Av=\pm v\), never perpendicular to \(v\ne0\). (B): \(f(v,v)=x^2-y^2=0\) is the pair of lines \(y=\pm x\), not a subspace. (C): \(v=(1,1)\), \(w=(1,-1)\).` },
  /* ---------- Section B: MSQ ---------- */
  { t:"msq", q:R`Let \(W_1,W_2\) be subspaces of \(\R^7\) with \(\dim W_1=4\) and \(\dim W_2=5\). Which of the following are always true?`,
    o:[R`\(W_1\cap W_2\ne\{0\}\)`,R`\(W_1+W_2=\R^7\)`,R`\(\dim(W_1\cap W_2)\ge2\)`,R`\(\R^7=W_1\oplus W_2\) is possible`], a:[0,2],
    s:R`\(\dim(W_1\cap W_2)=4+5-\dim(W_1+W_2)\ge9-7=2\), giving (A) and (C). (B) fails if \(W_1\subseteq W_2\). (D) is impossible: a direct sum would have dimension \(9\gt7\).` },
  { t:"msq", q:R`Let \(V\) be a finite-dimensional real vector space and \(W\) a subspace. Which of the following are true?`,
    o:[R`\(\dim(V/W)=\dim V-\dim W\)`,R`If \(T:V\to U\) is linear and \(W\subseteq\ker T\), then \(\bar T(v+W)=T(v)\) is a well-defined linear map \(V/W\to U\)`,R`\(V/W\) is isomorphic to every complement \(W'\) of \(W\) (i.e. every \(W'\) with \(V=W\oplus W'\))`,R`\(V/W\) is a subspace of \(V\)`], a:[0,1,2],
    s:R`(A) The quotient map \(V\to V/W\) is onto with kernel \(W\). (B) If \(v-v'\in W\subseteq\ker T\) then \(Tv=Tv'\). (C) \(W'\to V/W,\ w'\mapsto w'+W\) is injective (\(W\cap W'=0\)) and onto (\(V=W+W'\)). (D) False: elements of \(V/W\) are cosets, not vectors of \(V\).` },
  { t:"msq", q:R`[CSIR NET Dec 2012] Let \(n\) be an integer, \(n\ge3\), and let \(u_1,u_2,\dots,u_n\) be \(n\) linearly independent elements in a vector space over \(\R\). Set \(u_0=0\) and \(u_{n+1}=u_1\). Define \(v_i=u_i+u_{i+1}\) and \(w_i=u_{i-1}+u_i\) for \(i=1,2,\dots,n\). Then`,
    o:[R`\(v_1,v_2,\dots,v_n\) are linearly independent, if \(n=2010\)`,R`\(v_1,v_2,\dots,v_n\) are linearly independent, if \(n=2011\)`,R`\(w_1,w_2,\dots,w_n\) are linearly independent, if \(n=2010\)`,R`\(w_1,w_2,\dots,w_n\) are linearly independent, if \(n=2011\)`], a:[1,2,3],
    s:R`The coordinate matrix of the \(v_i\) is \(I+P\) with \(P\) the cyclic shift, and \(\det(I+P)=1-(-1)^n\): \(0\) for even \(n\) (indeed \(v_1-v_2+v_3-\dots-v_n=0\)) and \(2\) for odd \(n\). Since \(u_0=0\), \(w_1=u_1\), \(w_i=u_{i-1}+u_i\): a triangular system, independent for every \(n\).` },
  { t:"msq", q:R`[CSIR NET June 2019] Let \(L(\R^n)\) be the space of \(\R\)-linear maps from \(\R^n\) to \(\R^n\). If \(\operatorname{Ker}(T)\) denotes the kernel (null space) of \(T\) then which of the following are true?`,
    o:[R`There exists \(T\in L(\R^5)\setminus\{0\}\) such that \(\operatorname{Range}(T)=\operatorname{Ker}(T)\)`,R`There does not exist \(T\in L(\R^5)\setminus\{0\}\) such that \(\operatorname{Range}(T)=\operatorname{Ker}(T)\)`,R`There exists \(T\in L(\R^6)\setminus\{0\}\) such that \(\operatorname{Range}(T)=\operatorname{Ker}(T)\)`,R`There does not exist \(T\in L(\R^6)\setminus\{0\}\) such that \(\operatorname{Range}(T)=\operatorname{Ker}(T)\)`], a:[1,2],
    s:R`If \(\operatorname{Range}T=\operatorname{Ker}T\) has dimension \(r\), rank–nullity gives \(n=2r\), so \(n=5\) is impossible. For \(n=6\), \(T=\begin{pmatrix}0&I_3\\0&0\end{pmatrix}\) has range \(=\) kernel \(=\operatorname{span}\{e_1,e_2,e_3\}\).` },
  { t:"msq", q:R`Let \(A\in M_4(\R)\) have minimal polynomial \(x^2(x-1)\). Which of the following are true?`,
    o:[R`\(A\) is diagonalizable`,R`\(\operatorname{rank}A\ge2\)`,R`\(A^3=A^2\)`,R`\(\operatorname{tr}A\in\{1,2\}\)`], a:[1,2,3],
    s:R`(A) False: the factor \(x^2\) is repeated. The Jordan form has a \(J_2(0)\) block, at least one block for \(1\), and \(1\times1\) blocks otherwise: \(J_2(0)\oplus[1]\oplus[0]\) or \(J_2(0)\oplus[1]\oplus[1]\). So rank \(\in\{2,3\}\) and trace \(\in\{1,2\}\). (C) The minimal polynomial divides \(x^3-x^2\).` },
  { t:"msq", q:R`[CSIR NET Dec 2016] Let \(A=\begin{pmatrix}1&1\\1&0\end{pmatrix}\) and let \(\alpha_n\) and \(\beta_n\) denote the two eigenvalues of \(A^n\) such that \(|\alpha_n|\ge|\beta_n|\). Then`,
    o:[R`\(\alpha_n\to\infty\) as \(n\to\infty\)`,R`\(\beta_n\to0\) as \(n\to\infty\)`,R`\(\beta_n\) is positive if \(n\) is even`,R`\(\beta_n\) is negative if \(n\) is odd`], a:[0,1,2,3],
    s:R`The eigenvalues of \(A\) are \(\varphi=\frac{1+\sqrt5}2\gt1\) and \(\psi=\frac{1-\sqrt5}2\in(-1,0)\). Those of \(A^n\) are \(\alpha_n=\varphi^n\to\infty\) and \(\beta_n=\psi^n\to0\), with the sign of \(\beta_n\) equal to \((-1)^n\).` },
  { t:"msq", q:R`[CSIR NET June 2018] Let \(A\) be a \((6\times6)\) matrix over \(\R\) with characteristic polynomial \(=(x-3)^2(x-2)^4\) and minimal polynomial \(=(x-3)(x-2)^2\). Then Jordan canonical form of \(A\) can be`,
    o:[R`\(\begin{pmatrix}3&0&0&0&0&0\\0&3&0&0&0&0\\0&0&2&1&0&0\\0&0&0&2&1&0\\0&0&0&0&2&1\\0&0&0&0&0&2\end{pmatrix}\)`,R`\(\begin{pmatrix}3&0&0&0&0&0\\0&3&0&0&0&0\\0&0&2&1&0&0\\0&0&0&2&0&0\\0&0&0&0&2&0\\0&0&0&0&0&2\end{pmatrix}\)`,R`\(\begin{pmatrix}3&0&0&0&0&0\\0&3&0&0&0&0\\0&0&2&1&0&0\\0&0&0&2&0&0\\0&0&0&0&2&1\\0&0&0&0&0&2\end{pmatrix}\)`,R`\(\begin{pmatrix}3&1&0&0&0&0\\0&3&0&0&0&0\\0&0&2&1&0&0\\0&0&0&2&0&0\\0&0&0&0&2&1\\0&0&0&0&0&2\end{pmatrix}\)`], a:[1,2],
    s:R`The exponent of \(x-3\) in the minimal polynomial is the size of the largest 3-block: \(1\), so two \(1\times1\) blocks for \(3\) (kills D). The largest 2-block has size \(2\), and the 2-blocks fill \(4\): \(2+1+1\) (B) or \(2+2\) (C). (A) has a \(4\times4\) block, giving \((x-2)^4\).` },
  { t:"msq", q:R`[CSIR NET June 2017] Let \(A=\begin{bmatrix}3&1&2\\1&2&3\\2&3&1\end{bmatrix}\) and \(Q(X)=X^tAX\) for \(X\in\R^3\). Then`,
    o:[R`\(A\) has exactly two positive eigenvalues`,R`all the eigenvalues of \(A\) are positive`,R`\(Q(X)\ge0\) for all \(X\in\R^3\)`,R`\(Q(X)\lt0\) for some \(X\in\R^3\)`], a:[0,3],
    s:R`Each row sums to \(6\), so \(6\) is an eigenvalue with eigenvector \((1,1,1)\). The other two have sum \(\operatorname{tr}A-6=0\) and product \(\det A/6=-18/6=-3\): they are \(\pm\sqrt3\). One negative eigenvalue gives a vector with \(Q\lt0\), e.g. \(Q(1,1,-2)=-9\).` },
  { t:"msq", q:R`[CSIR NET June 2019] Let \(\langle\,,\rangle:\R^n\times\R^n\to\R\) denote the standard inner product on \(\R^n\). For a non zero \(w\in\R^n\), define \(T_w:\R^n\to\R^n\) by \(T_w(v)=v-\frac{2\langle v,w\rangle}{\langle w,w\rangle}w\), for \(v\in\R^n\). Which of the following are true?`,
    o:[R`\(\det(T_w)=1\)`,R`\(\langle T_w(v_1),T_w(v_2)\rangle=\langle v_1,v_2\rangle\ \forall v_1,v_2\in\R^n\)`,R`\(T_w=T_w^{-1}\)`,R`\(T_{2w}=2T_w\)`], a:[1,2],
    s:R`\(T_w\) is the reflection in the hyperplane \(w^\perp\): \(T_ww=-w\) and \(T_w\) fixes \(w^\perp\). So it is orthogonal (B), \(T_w^2=I\) (C), and \(\det T_w=-1\) (A false). The formula is unchanged when \(w\) is scaled, so \(T_{2w}=T_w\ne2T_w\).` },
  { t:"msq", q:R`Let \(P\in M_n(\R)\), \(n\ge2\), satisfy \(P^2=P=P^T\) (an orthogonal projection) with \(P\ne0\) and \(P\ne I\). Which of the following are true?`,
    o:[R`\(\|Px\|\le\|x\|\) for all \(x\in\R^n\)`,R`\(I-P\) is also an orthogonal projection`,R`Every eigenvalue of \(P\) is \(0\) or \(1\)`,R`\(P\) is invertible`], a:[0,1,2],
    s:R`(A) \(x=Px+(I-P)x\) with \(\langle Px,(I-P)x\rangle=x^TP^T(I-P)x=x^T(P-P^2)x=0\), so \(\|x\|^2=\|Px\|^2+\|(I-P)x\|^2\). (B) \((I-P)^2=I-P=(I-P)^T\). (C) \(\lambda^2=\lambda\). (D) False: an invertible idempotent is \(I\).` }
];

const Q7 = [
  /* ---------- Section A: MCQ ---------- */
  { t:"mcq", q:R`[GATE 2007] Let \(A=\begin{bmatrix}3&0&0\\0&6&2\\0&2&6\end{bmatrix}\) and let \(\lambda_1\ge\lambda_2\ge\lambda_3\) be the eigenvalues of \(A\). The triple \((\lambda_1,\lambda_2,\lambda_3)\) equals`,
    o:[R`\((9,4,2)\)`,R`\((8,4,3)\)`,R`\((9,3,3)\)`,R`\((7,5,3)\)`], a:1,
    s:R`\(A=[3]\oplus\begin{pmatrix}6&2\\2&6\end{pmatrix}\). The \(2\times2\) block has eigenvalues \(6\pm2\), i.e. \(8\) and \(4\), with eigenvectors \((0,1,1)\) and \((0,1,-1)\); the remaining eigenvalue is \(3\) (eigenvector \(e_1\)). So \((\lambda_1,\lambda_2,\lambda_3)=(8,4,3)\).` },
  { t:"mcq", q:R`[GATE 2007] For \(A=\begin{bmatrix}3&0&0\\0&6&2\\0&2&6\end{bmatrix}\) with eigenvalues \(\lambda_1\ge\lambda_2\ge\lambda_3\) (as in Question 1), the matrix \(P\) such that \(P^tAP=\begin{bmatrix}\lambda_1&0&0\\0&\lambda_2&0\\0&0&\lambda_3\end{bmatrix}\) is`,
    o:[R`\(\begin{bmatrix}\frac1{\sqrt3}&0&\frac{-2}{\sqrt6}\\\frac1{\sqrt3}&\frac1{\sqrt2}&\frac1{\sqrt6}\\\frac1{\sqrt3}&-\frac1{\sqrt2}&\frac1{\sqrt6}\end{bmatrix}\)`,R`\(\begin{bmatrix}\frac1{\sqrt3}&\frac{-2}{\sqrt6}&0\\\frac1{\sqrt3}&\frac1{\sqrt6}&\frac1{\sqrt2}\\\frac1{\sqrt3}&\frac1{\sqrt6}&-\frac1{\sqrt2}\end{bmatrix}\)`,R`\(\begin{bmatrix}0&0&1\\\frac1{\sqrt2}&\frac1{\sqrt2}&0\\\frac1{\sqrt2}&-\frac1{\sqrt2}&0\end{bmatrix}\)`,R`\(\begin{bmatrix}0&1&0\\\frac1{\sqrt2}&0&\frac1{\sqrt2}\\\frac1{\sqrt2}&0&\frac1{\sqrt2}\end{bmatrix}\)`], a:2,
    s:R`The columns of \(P\) must be orthonormal eigenvectors for \(8,4,3\) in that order: \(\frac1{\sqrt2}(0,1,1)\), \(\frac1{\sqrt2}(0,1,-1)\), \(e_1\). That is option (C). Option (D) has two equal columns, so it is not orthogonal, and (A), (B) use \((1,1,1)\), which is not an eigenvector.` },
  { t:"mcq", q:R`[CSIR NET June 2013] A linear transformation \(T\) rotates each vector in \(\R^2\) clockwise through \(90^\circ\). The matrix \(T\) relative to the standard ordered basis \(\left(\begin{bmatrix}1\\0\end{bmatrix},\begin{bmatrix}0\\1\end{bmatrix}\right)\) is`,
    o:[R`\(\begin{bmatrix}0&-1\\-1&0\end{bmatrix}\)`,R`\(\begin{bmatrix}0&1\\-1&0\end{bmatrix}\)`,R`\(\begin{bmatrix}0&1\\1&0\end{bmatrix}\)`,R`\(\begin{bmatrix}0&-1\\1&0\end{bmatrix}\)`], a:1,
    s:R`Clockwise by \(90^\circ\): \(e_1\mapsto(0,-1)\), \(e_2\mapsto(1,0)\). These are the columns, giving (B). (D) is the anticlockwise rotation; (A) and (C) have determinant \(-1\), so they are reflections, not rotations.` },
  { t:"mcq", q:R`[CSIR NET Dec 2012] Let \(a,b,c\) be positive real numbers such that \(b^2+c^2\lt a\lt 1\). Consider the \(3\times3\) matrix \(A=\begin{bmatrix}1&b&c\\b&a&0\\c&0&1\end{bmatrix}\).`,
    o:[R`All the eigenvalues of \(A\) are negative real numbers.`,R`All the eigenvalues of \(A\) are positive real numbers.`,R`\(A\) can have a positive as well as a negative eigenvalue.`,R`Eigenvalues of \(A\) can be non-real complex numbers.`], a:1,
    s:R`\(A\) is real symmetric, so its eigenvalues are real (kills D). Leading principal minors: \(1\gt0\), \(a-b^2\gt0\), \(\det A=a-b^2-ac^2\gt a-b^2-c^2\gt0\) (using \(a\lt1\)). By Sylvester's criterion \(A\) is positive definite, so all eigenvalues are positive.` },
  { t:"mcq", q:R`[GATE 2015] Let \(T:\R^4\to\R^4\) be a linear map such that the null space of \(T\) is \(\{(x,y,z,w)\in\R^4: x+y+z+w=0\}\) and the rank of \((T-4I_4)\) is 3. If the minimal polynomial of \(T\) is \(x(x-4)^\alpha\), then \(\alpha\) is equal to`,
    o:[R`\(1\)`,R`\(2\)`,R`\(3\)`,R`\(4\)`], a:0,
    s:R`(Asked as a numerical-answer question in GATE.) \(\dim\ker T=3\), so \(0\) has three Jordan blocks, using at least 3 of the 4 dimensions. \(\operatorname{rank}(T-4I)=3\) makes \(4\) an eigenvalue, which needs the last dimension. Hence the Jordan form is \(\operatorname{diag}(0,0,0,4)\), \(T\) is diagonalizable and \(m_T=x(x-4)\): \(\alpha=1\).` },
  { t:"mcq", q:R`In \(\R^4\) with the standard inner product, let \(W=\operatorname{span}\{(1,1,0,0),(0,1,1,0)\}\). The distance from \(v=(1,2,3,4)\) to \(W\) is`,
    o:[R`\(\sqrt{10}\)`,R`\(4\)`,R`\(\sqrt{52/3}\)`,R`\(\sqrt{50/3}\)`], a:2,
    s:R`Gram–Schmidt: \(w_1=\frac1{\sqrt2}(1,1,0,0)\); \((0,1,1,0)-\frac12(1,1,0,0)=\frac12(-1,1,2,0)\), so \(w_2=\frac1{\sqrt6}(-1,1,2,0)\). \(\langle v,w_1\rangle^2=\frac92\), \(\langle v,w_2\rangle^2=\frac{49}6\). Distance\(^2=\|v\|^2-\frac92-\frac{49}6=30-\frac{76}6=\frac{52}3\). (Projection \(=\frac13(1,8,7,0)\).)` },
  { t:"mcq", q:R`On \(M_n(\R)\) take the inner product \(\langle A,B\rangle=\operatorname{tr}(A^TB)\). The dimension of the orthogonal complement of the subspace of upper triangular matrices is`,
    o:[R`\(\frac{n(n-1)}2\)`,R`\(\frac{n(n+1)}2\)`,R`\(n\)`,R`\(n^2-n\)`], a:0,
    s:R`\(\langle A,B\rangle=\sum_{i,j}a_{ij}b_{ij}\), so the matrix units \(E_{ij}\) are orthonormal. Upper triangular matrices are spanned by \(E_{ij}\), \(i\le j\); the complement is spanned by the remaining \(E_{ij}\), \(i\gt j\): the strictly lower triangular matrices, of dimension \(n^2-\frac{n(n+1)}2=\frac{n(n-1)}2\).` },
  { t:"mcq", q:R`The real quadratic form \(q(x,y,z)=x^2+4y^2+z^2+2axy+2yz\) is positive definite if and only if`,
    o:[R`\(|a|\lt2\)`,R`\(0\lt a\lt\sqrt3\)`,R`\(|a|\lt\sqrt3\)`,R`\(|a|\lt1\)`], a:2,
    s:R`Matrix \(\begin{pmatrix}1&a&0\\a&4&1\\0&1&1\end{pmatrix}\). Leading minors: \(1\), \(4-a^2\), and \(\det=1(4-1)-a(a-0)=3-a^2\). All positive iff \(a^2\lt3\) (which already gives \(a^2\lt4\)). So \(|a|\lt\sqrt3\); (A) fails at \(a=1.8\), (B) misses negative \(a\), (D) misses \(a=1.5\).` },
  { t:"mcq", q:R`Let \(N\) be a \(7\times7\) complex matrix with \(N^3=0\) and \(\operatorname{rank}N=4\). The number of possible Jordan canonical forms of \(N\) (up to the order of blocks) is`,
    o:[R`\(1\)`,R`\(3\)`,R`\(4\)`,R`\(2\)`], a:3,
    s:R`\(N\) is nilpotent; the number of Jordan blocks is \(\dim\ker N=7-4=3\), each of size \(\le3\) since \(N^3=0\). Partitions of \(7\) into exactly \(3\) parts, each \(\le3\): \(3+3+1\) and \(3+2+2\). So there are \(2\) forms (they differ in \(\operatorname{rank}N^2\): \(2\) and \(1\)).` },
  { t:"mcq", q:R`Let \(A\in M_3(\C)\) have Jordan form \(J_3(2)\) (a single \(3\times3\) Jordan block with eigenvalue \(2\)). The minimal polynomial of \(A^2\) is`,
    o:[R`\(x-4\)`,R`\((x-4)^2\)`,R`\((x-4)^2(x-2)\)`,R`\((x-4)^3\)`], a:3,
    s:R`Write \(A=2I+N\), \(N^2\ne0=N^3\). Then \(A^2-4I=4N+N^2=N(4I+N)\), and \(4I+N\) is invertible and commutes with \(N\). So \((A^2-4I)^k=N^k(4I+N)^k\) is \(0\) exactly for \(k\ge3\): the minimal polynomial is \((x-4)^3\) (\(A^2\) is again a single Jordan block).` },
  /* ---------- Section B: MSQ ---------- */
  { t:"msq", q:R`[CSIR NET Dec 2014] Let \(A=\begin{pmatrix}x&y\\-y&x\end{pmatrix}\), where \(x,y\in\R\) such that \(x^2+y^2=1\). Then we must have:`,
    o:[R`For any \(n\ge1\), \(A^n=\begin{pmatrix}\cos\theta&\sin\theta\\-\sin\theta&\cos\theta\end{pmatrix}\) where \(x=\cos(\theta/n)\), \(y=\sin(\theta/n)\)`,R`\(\operatorname{tr}(A)\ne0\)`,R`\(A^t=A^{-1}\)`,R`\(A\) is similar to a diagonal matrix over \(\C\)`], a:[0,2,3],
    s:R`Put \(x=\cos\varphi\), \(y=\sin\varphi\): \(A\) is a rotation matrix and \(A^n\) is the rotation by \(n\varphi\); with \(\theta=n\varphi\) this is (A). (C) \(A^tA=(x^2+y^2)I=I\). (D) \(A\) is orthogonal, hence normal, so unitarily diagonalizable (eigenvalues \(x\pm iy\)). (B) fails for \(x=0\), \(y=1\).` },
  { t:"msq", q:R`[CSIR NET Dec 2012] Let \(A=(a_{ij})\) be an \(n\times n\) complex matrix and let \(A^*\) denote the conjugate transpose of \(A\). Which of the following statements are necessarily true?`,
    o:[R`If \(A\) is invertible, then \(\operatorname{tr}(A^*A)\ne0\), i.e., the trace of \(A^*A\) is nonzero.`,R`If \(\operatorname{tr}(A^*A)\ne0\), then \(A\) is invertible.`,R`If \(|\operatorname{tr}(A^*A)|\lt n^2\), then \(|a_{ij}|\lt1\) for some \(i,j\).`,R`If \(\operatorname{tr}(A^*A)=0\), then \(A\) is the zero matrix.`], a:[0,2,3],
    s:R`\(\operatorname{tr}(A^*A)=\sum_{i,j}|a_{ij}|^2\) (the squared Frobenius norm). It is \(0\) only for \(A=0\), giving (D) and (A). If every \(|a_{ij}|\ge1\), the sum is \(\ge n^2\), giving (C). \(A=E_{11}\) has trace \(1\) but is singular, killing (B).` },
  { t:"msq", q:R`[CSIR NET Dec 2012] Let \(n\) be an integer \(\ge2\) and let \(M_n(\R)\) denote the vector space of \(n\times n\) real matrices. Let \(B\in M_n(\R)\) be an orthogonal matrix and let \(B^t\) denote the transpose of \(B\). Consider \(W_B=\{B^tAB: A\in M_n(\R)\}\). Which of the following are necessarily true?`,
    o:[R`\(W_B\) is a subspace of \(M_n(\R)\) and \(\dim W_B\le\operatorname{rank}(B)\).`,R`\(W_B\) is a subspace of \(M_n(\R)\) and \(\dim W_B=\operatorname{rank}(B)\operatorname{rank}(B^t)\).`,R`\(W_B=M_n(\R)\).`,R`\(W_B\) is not a subspace of \(M_n(\R)\).`], a:[1,2],
    s:R`\(A\mapsto B^tAB\) is linear with inverse \(X\mapsto BXB^t\) (as \(B^t=B^{-1}\)). So \(W_B\) is the image of a bijection: \(W_B=M_n(\R)\), of dimension \(n^2=\operatorname{rank}B\cdot\operatorname{rank}B^t\), which exceeds \(\operatorname{rank}B=n\).` },
  { t:"msq", q:R`[CSIR NET Dec 2013] For an \(n\times n\) real matrix \(A\), \(\lambda\in\R\) and a nonzero vector \(v\in\R^n\) suppose that \((A-\lambda I)^kv=0\) for some positive integer \(k\). Let \(I\) be the \(n\times n\) identity matrix. Then which of the following is/are always true?`,
    o:[R`\((A-\lambda I)^{k+r}v=0\) for all positive integers \(r\).`,R`\((A-\lambda I)^{k-1}v=0\).`,R`\((A-\lambda I)\) is not injective.`,R`\(\lambda\) is an eigenvalue of \(A\).`], a:[0,2,3],
    s:R`(A) is clear. Let \(j\ge1\) be least with \((A-\lambda I)^jv=0\); then \(w=(A-\lambda I)^{j-1}v\ne0\) and \((A-\lambda I)w=0\), so \(w\) is an eigenvector for \(\lambda\): (C), (D). (B) fails for \(A=J_2(0)\), \(\lambda=0\), \(v=e_2\), \(k=2\): \(Av=e_1\ne0\).` },
  { t:"msq", q:R`[CSIR NET June 2013] Let \(A\) be a complex \(3\times3\) matrix with \(A^3=-I\). Which of the following statements are correct?`,
    o:[R`\(A\) has three distinct eigenvalues`,R`\(A\) is diagonalizable over \(\C\)`,R`\(A\) is triangularizable over \(\C\)`,R`\(A\) is non-singular`], a:[1,2,3],
    s:R`\(m_A\) divides \(x^3+1=(x+1)(x^2-x+1)\), which has three distinct roots, so \(A\) is diagonalizable (B), hence triangularizable (C) (every complex matrix is, anyway). \((\det A)^3=-1\ne0\) gives (D). \(A=-I\) kills (A).` },
  { t:"msq", q:R`[CSIR NET June 2015] Let \(A=\begin{pmatrix}a&b&c\\0&a&d\\0&0&a\end{pmatrix}\) be a \(3\times3\) matrix where \(a,b,c,d\) are integers. Then, we must have:`,
    o:[R`If \(a\ne0\), there is a polynomial \(p\in\mathbb Q[x]\) such that \(p(A)\) is the inverse of \(A\).`,R`For each polynomial \(q\in\mathbb Z[x]\), the matrix \(q(A)=\begin{pmatrix}q(a)&q(b)&q(c)\\0&q(a)&q(d)\\0&0&q(a)\end{pmatrix}\).`,R`If \(A^n=0\) for some positive integer \(n\), then \(A^3=0\).`,R`\(A\) commutes with every matrix of the form \(\begin{pmatrix}a'&0&c'\\0&a'&0\\0&0&a'\end{pmatrix}\).`], a:[0,2,3],
    s:R`(A) Cayley–Hamilton: \((A-aI)^3=0\) expands to \(A\,g(A)=a^3I\) with \(g\in\mathbb Z[x]\), so \(A^{-1}=a^{-3}g(A)\). (C) A nilpotent \(3\times3\) matrix has index \(\le3\). (D) The matrix is \(a'I+c'E_{13}\), and \(AE_{13}=E_{13}A=aE_{13}\). (B) fails for \(q=x^2\), \(a=b=d=1\), \(c=0\): the \((1,3)\) entry of \(A^2\) is \(2ac+bd=1\), not \(q(0)=0\).` },
  { t:"msq", q:R`Let \(u_1,\dots,u_n\) be a basis of a real inner product space and let \(v_1,\dots,v_n\) be the orthonormal basis produced from it by the Gram–Schmidt process. Which of the following are true?`,
    o:[R`\(\operatorname{span}\{v_1,\dots,v_k\}=\operatorname{span}\{u_1,\dots,u_k\}\) for every \(k\)`,R`\(\langle u_k,v_k\rangle\gt0\) for every \(k\)`,R`If the \(u_i\) are already pairwise orthogonal, then \(v_k=u_k/\|u_k\|\) for every \(k\)`,R`\(v_n\) depends only on \(u_n\)`], a:[0,1,2],
    s:R`\(w_k=u_k-\sum_{i\lt k}\langle u_k,v_i\rangle v_i\), \(v_k=w_k/\|w_k\|\). (A) by induction. (B) \(\langle u_k,v_k\rangle=\langle w_k,v_k\rangle=\|w_k\|\gt0\). (C) all the subtracted terms vanish. (D) fails: in \(\R^2\), \(u_1=(1,1)\), \(u_2=(1,0)\) give \(v_2=\frac1{\sqrt2}(1,-1)\ne u_2\); \(v_n\) is the unit normal to \(\operatorname{span}\{u_1,\dots,u_{n-1}\}\) and depends on all the \(u_i\).` },
  { t:"msq", q:R`Consider the real quadratic form \(q(x,y,z,w)=xy+zw\) on \(\R^4\). Which of the following are true?`,
    o:[R`\(q\) has rank \(4\)`,R`\(q\) is indefinite`,R`\(q\) is equivalent over \(\R\) to \(x^2+y^2-z^2-w^2\)`,R`There is a \(3\)-dimensional subspace of \(\R^4\) on which \(q\) vanishes identically`], a:[0,1,2],
    s:R`\(xy=\frac14[(x+y)^2-(x-y)^2]\), similarly for \(zw\): the matrix has eigenvalues \(\pm\frac12\), each twice. So rank \(4\), signature \((2,2)\), indefinite, and by Sylvester's law equivalent to \(x^2+y^2-z^2-w^2\). (D) fails: \(q\) is positive definite on a \(2\)-dimensional subspace \(P\); a \(3\)-dimensional \(U\) meets \(P\) in a nonzero vector, where \(q\gt0\). (The maximal isotropic dimension is \(\min(2,2)=2\).)` },
  { t:"msq", q:R`Let \(A\in M_5(\C)\) have characteristic polynomial \(x^2(x-1)^3\), with \(\operatorname{rank}A=4\) and \(\operatorname{rank}(A-I)=3\). Which of the following are true?`,
    o:[R`\(A\) is diagonalizable`,R`The minimal polynomial of \(A\) is \(x^2(x-1)^2\)`,R`\(\operatorname{rank}(A-I)^2=2\)`,R`\(\dim\ker A^2=2\)`], a:[1,2,3],
    s:R`\(\dim\ker A=1\): one block \(J_2(0)\). \(\dim\ker(A-I)=2\): two blocks for \(1\) of total size \(3\), so \(J_2(1)\oplus J_1(1)\). Hence \(A\sim J_2(0)\oplus J_2(1)\oplus J_1(1)\): not diagonalizable; \(m_A=x^2(x-1)^2\); \(\dim\ker(A-I)^2=3\) so \(\operatorname{rank}(A-I)^2=2\); \(\dim\ker A^2=2\).` },
  { t:"msq", q:R`Let \(A\in M_n(\R)\) be invertible and write \(A=QR\) with \(Q\) orthogonal and \(R\) upper triangular with positive diagonal entries (the QR factorization given by Gram–Schmidt on the columns of \(A\)). Which of the following are true?`,
    o:[R`\(Q\) and \(R\) are uniquely determined by \(A\)`,R`\(|\det A|=r_{11}r_{22}\cdots r_{nn}\)`,R`\(A^TA=R^TR\)`,R`If \(A\) is symmetric, then \(R\) is diagonal`], a:[0,1,2],
    s:R`(A) If \(Q_1R_1=Q_2R_2\), then \(Q_2^TQ_1=R_2R_1^{-1}\) is orthogonal and upper triangular with positive diagonal, hence \(I\). (B) \(\det A=\det Q\det R=\pm\prod r_{ii}\). (C) \(A^TA=R^TQ^TQR=R^TR\). (D) fails: \(A=\begin{pmatrix}2&1\\1&2\end{pmatrix}\) gives \(r_{12}=\frac4{\sqrt5}\ne0\).` }
];

const Q8 = [
  /* ---------- Section A: MCQ ---------- */
  { t:"mcq", q:R`[CSIR NET Dec 2016] Let \(D_1=\det\begin{pmatrix}a&b&c\\x&y&z\\p&q&r\end{pmatrix}\) and \(D_2=\det\begin{pmatrix}-x&a&-p\\y&-b&q\\z&-c&r\end{pmatrix}\). Then`,
    o:[R`\(D_1=D_2\)`,R`\(D_1=2D_2\)`,R`\(D_1=-D_2\)`,R`\(2D_1=D_2\)`], a:2,
    s:R`Transpose \(D_2\), take \(-1\) out of the first column and the second row, then swap two rows: one sign change survives. (Checked by direct expansion: \(D_1+D_2=0\).)` },
  { t:"mcq", q:R`[CSIR NET Dec 2015] Let \(A\ne I_n\) be an \(n\times n\) matrix such that \(A^2=A\), where \(I_n\) is the identity matrix of order \(n\). Which of the following statements is FALSE?`,
    o:[R`\((I_n-A)^2=I_n-A\)`,R`\(\operatorname{Trace}(A)=\operatorname{Rank}(A)\)`,R`\(\operatorname{Rank}(A)+\operatorname{Rank}(I_n-A)=n\)`,R`The eigenvalues of \(A\) are each equal to 1`], a:3,
    s:R`An idempotent has eigenvalues 0 and 1; since \(A\ne I\), 0 occurs. (A), (B), (C) are standard facts for idempotents.` },
  { t:"mcq", q:R`Let \(A\in M_5(\R)\) have rank \(4\). Then \(\operatorname{rank}(\operatorname{adj}A)\) is`,
    o:[R`\(0\)`,R`\(1\)`,R`\(4\)`,R`\(5\)`], a:1,
    s:R`\(A\,\operatorname{adj}A=(\det A)I=0\), so the column space of \(\operatorname{adj}A\) lies in \(\ker A\), which has dimension \(1\): rank \(\le1\). Some \(4\times4\) minor of \(A\) is nonzero, so \(\operatorname{adj}A\ne0\). Hence rank \(1\).` },
  { t:"mcq", q:R`[CSIR NET Dec 2015] Let \(A\) be a real \(3\times4\) matrix of rank 2. Then the rank of \(A^tA\), where \(A^t\) denotes the transpose of \(A\), is`,
    o:[R`exactly 2`,R`exactly 3`,R`exactly 4`,R`at most 2 but not necessarily 2`], a:0,
    s:R`\(A^tAx=0\Rightarrow\|Ax\|^2=0\), so \(\ker A^tA=\ker A\) and \(\operatorname{rank}A^tA=\operatorname{rank}A\).` },
  { t:"mcq", q:R`For which value of \(\lambda\) does the system \(x+y+z=0\), \(x+2y+\lambda z=0\), \(x+4y+\lambda^2z=0\) have a non-trivial solution with \(\lambda\ne1\)?`,
    o:[R`\(\lambda=3\)`,R`\(\lambda=4\)`,R`\(\lambda=0\)`,R`\(\lambda=2\)`], a:3,
    s:R`A non-trivial solution exists iff \(\det\begin{pmatrix}1&1&1\\1&2&\lambda\\1&4&\lambda^2\end{pmatrix}=0\). Its transpose is the Vandermonde matrix in \(1,2,\lambda\), so the determinant is \((2-1)(\lambda-1)(\lambda-2)\). With \(\lambda\ne1\): \(\lambda=2\).` },
  { t:"mcq", q:R`[GATE 2016] Let \(\{x,y,z\}\) be a basis of \(\R^3\). Consider the statements P: \(\{x+y,\ y+z,\ x-z\}\) is a basis of \(\R^3\); Q: \(\{x+y+z,\ x+2y-z,\ x-3z\}\) is a basis of \(\R^3\). Which of the following holds?`,
    o:[R`both P and Q`,R`only P`,R`only Q`,R`neither P nor Q`], a:2,
    s:R`\((x+y)-(y+z)=x-z\), so P fails. For Q the coefficient matrix has determinant \(-6\ne0\).` },
  { t:"mcq", q:R`The dimension of the span of \(t^2+t+2,\ t^2+2t+5,\ 5t^2+3t+4,\ 2t^2+2t+4\) in \(P_2\) is`,
    o:[R`\(4\)`,R`\(3\)`,R`\(2\)`,R`\(1\)`], a:2,
    s:R`Coordinates in \(\{t^2,t,1\}\): \((1,1,2),(1,2,5),(5,3,4),(2,2,4)\). The fourth is twice the first; \((1,2,5)-(1,1,2)=(0,1,3)\) and \((5,3,4)-5(1,1,2)=(0,-2,-6)=-2(0,1,3)\). So the rank is \(2\).` },
  { t:"mcq", q:R`[CSIR NET Dec 2018] Let \(W_1=\{(u,v,w,x)\in\R^4: u+v+w=0,\ 2v+x=0,\ 2u+2w-x=0\}\) and \(W_2=\{(u,v,w,x)\in\R^4: u+w+x=0,\ u+w-2x=0,\ v-x=0\}\). Then which among the following is true?`,
    o:[R`\(\dim(W_1)=1\)`,R`\(\dim(W_2)=2\)`,R`\(\dim(W_1\cap W_2)=1\)`,R`\(\dim(W_1+W_2)=3\)`], a:2,
    s:R`\(W_1\): the third equation is \(2\times\)first \(-\) second, so \(\dim W_1=2\). \(W_2\): \(x=0=v\), \(w=-u\), so \(\dim W_2=1\), and \(W_2=\operatorname{span}\{(1,0,-1,0)\}\subset W_1\). Hence \(\dim(W_1\cap W_2)=1\), \(\dim(W_1+W_2)=2\).` },
  { t:"mcq", q:R`[CSIR NET Dec 2016] What is the number of non-singular \(3\times3\) matrices over \(\F_2\), the finite field with two elements?`,
    o:[R`168`,R`384`,R`\(2^3\)`,R`\(3^2\)`], a:0,
    s:R`\((8-1)(8-2)(8-4)=7\cdot6\cdot4=168\): choose independent columns one at a time.` },
  { t:"mcq", q:R`[GATE 2012] Let \(V=\C^2\) be the vector space over the field of complex numbers and \(B=\{(1,i),(i,1)\}\) be a given ordered basis of \(V\). Then for which of the following, \(B^*=\{f_1,f_2\}\) is a dual basis of \(B\) over \(\C\)?`,
    o:[R`\(f_1(z_1,z_2)=\tfrac12(z_1-iz_2),\ f_2(z_1,z_2)=\tfrac12(z_1+iz_2)\)`,R`\(f_1(z_1,z_2)=\tfrac12(z_1+iz_2),\ f_2(z_1,z_2)=\tfrac12(iz_1+z_2)\)`,R`\(f_1(z_1,z_2)=\tfrac12(z_1-iz_2),\ f_2(z_1,z_2)=\tfrac12(-iz_1+z_2)\)`,R`\(f_1(z_1,z_2)=\tfrac12(z_1+iz_2),\ f_2(z_1,z_2)=\tfrac12(-iz_1-z_2)\)`], a:2,
    s:R`Need \(f_i(v_j)=\delta_{ij}\) with \(v_1=(1,i),v_2=(i,1)\). For (C): \(f_1(v_1)=\tfrac12(1+1)=1\), \(f_1(v_2)=\tfrac12(i-i)=0\), \(f_2(v_1)=\tfrac12(-i+i)=0\), \(f_2(v_2)=\tfrac12(1+1)=1\). In (A), \(f_2(v_2)=i\).` },
  { t:"mcq", q:R`Let \(V,W,X\) be finite-dimensional vector spaces with \(\dim V=\dim X\), and let \(S:V\to W\), \(T:W\to X\) be linear with \(T\circ S\) injective. Then`,
    o:[R`\(S\) and \(T\) are surjective`,R`\(S\) is surjective and \(T\) is injective`,R`\(S\) and \(T\) are injective`,R`\(S\) is injective and \(T\) is surjective`], a:3,
    s:R`\(Sv=0\Rightarrow TSv=0\Rightarrow v=0\): \(S\) is injective. \(T\circ S:V\to X\) is injective between spaces of equal dimension, hence surjective, so \(T\) is surjective. Neither of the other properties is forced (take \(W\) larger than \(V\)).` },
  { t:"mcq", q:R`[CSIR NET June 2016] Given a \(n\times n\) matrix \(B\) define \(e^B\) by \(e^B=\sum_{j=0}^{\infty}\frac{B^j}{j!}\). Let \(p\) be the characteristic polynomial of \(B\). Then the matrix \(e^{p(B)}\) is`,
    o:[R`\(I_{n\times n}\)`,R`\(0_{n\times n}\)`,R`\(eI_{n\times n}\)`,R`\(\pi I_{n\times n}\)`], a:0,
    s:R`Cayley–Hamilton: \(p(B)=0\), so \(e^{p(B)}=e^{0}=I\).` },
  { t:"mcq", q:R`Let \(A\) be a \(3\times3\) real matrix with eigenvalues \(1,2,3\). The eigenvalues of \(\operatorname{adj}A\) are`,
    o:[R`\(1,2,3\)`,R`\(1,\frac12,\frac13\)`,R`\(6,3,2\)`,R`\(6,12,18\)`], a:2,
    s:R`\(\det A=6\ne0\) and \(\operatorname{adj}A=(\det A)A^{-1}\), whose eigenvalues are \(6/\lambda\): \(6,3,2\).` },
  { t:"mcq", q:R`Let \(A\) be a \(6\times6\) nilpotent matrix with \(\operatorname{rank}A=3\), \(\operatorname{rank}A^2=1\) and \(A^3=0\). The sizes of the Jordan blocks of \(A\) are`,
    o:[R`\(3,3\)`,R`\(3,2,1\)`,R`\(2,2,2\)`,R`\(4,1,1\)`], a:1,
    s:R`Number of blocks \(=6-\operatorname{rank}A=3\); blocks of size \(\ge2\): \(\operatorname{rank}A-\operatorname{rank}A^2=2\); size \(\ge3\): \(\operatorname{rank}A^2-\operatorname{rank}A^3=1\). So the sizes are \(3,2,1\).` },
  { t:"mcq", q:R`[GATE 2015] Let \(M\) be an invertible Hermitian matrix and let \(x,y\in\R\) be such that \(x^2\lt 4y\). Then`,
    o:[R`both \(M^2+xM+yI\) and \(M^2-xM+yI\) are singular`,R`\(M^2+xM+yI\) is singular but \(M^2-xM+yI\) is non-singular`,R`\(M^2+xM+yI\) is non-singular but \(M^2-xM+yI\) is singular`,R`both \(M^2+xM+yI\) and \(M^2-xM+yI\) are non-singular`], a:3,
    s:R`Eigenvalues \(\lambda\) of \(M\) are real, and \(\lambda^2\pm x\lambda+y\) has discriminant \(x^2-4y\lt0\), so it never vanishes.` },
  { t:"mcq", q:R`[GATE 2011] The application of Gram-Schmidt process of orthonormalization to \(u_1=(1,1,0),\ u_2=(1,0,0),\ u_3=(1,1,1)\) yields`,
    o:[R`\(\tfrac1{\sqrt2}(1,1,0),\ (1,0,0),\ (0,0,1)\)`,R`\(\tfrac1{\sqrt2}(1,1,0),\ \tfrac1{\sqrt2}(1,-1,0),\ \tfrac1{\sqrt2}(1,1,1)\)`,R`\((0,1,0),\ (1,0,0),\ (0,0,1)\)`,R`\(\tfrac1{\sqrt2}(1,1,0),\ \tfrac1{\sqrt2}(1,-1,0),\ (0,0,1)\)`], a:3,
    s:R`\(v_1=\tfrac1{\sqrt2}(1,1,0)\). \(u_2-\langle u_2,v_1\rangle v_1=(\tfrac12,-\tfrac12,0)\), normalised \(\tfrac1{\sqrt2}(1,-1,0)\). \(u_3-\sqrt2\,v_1-0\cdot v_2=(0,0,1)\).` },
  { t:"mcq", q:R`The possible set of eigenvalues of a \(4\times4\) real skew-symmetric orthogonal matrix is`,
    o:[R`\(\{\pm i\}\)`,R`\(\{\pm i,\pm1\}\)`,R`\(\{\pm1\}\)`,R`\(\{0,\pm i\}\)`], a:0,
    s:R`Skew-symmetric: eigenvalues are purely imaginary (or \(0\)). Orthogonal: they have modulus \(1\) (and \(0\) is impossible). So each eigenvalue is \(\pm i\); e.g. \(\begin{pmatrix}0&-1\\1&0\end{pmatrix}\oplus\begin{pmatrix}0&-1\\1&0\end{pmatrix}\).` },
  { t:"mcq", q:R`[CSIR NET Dec 2015] Consider the quadratic form \(Q(v)=v^tAv\), where \(A=\begin{pmatrix}1&0&0&0\\0&1&0&0\\0&0&0&1\\0&0&1&0\end{pmatrix}\), \(v=(x,y,z,w)\). Then`,
    o:[R`\(Q\) has rank 3`,R`\(xy+z^2=Q(Pv)\) for some invertible \(4\times4\) real matrix \(P\)`,R`\(xy+y^2+z^2=Q(Pv)\) for some invertible \(4\times4\) real matrix \(P\)`,R`\(x^2+y^2-zw=Q(Pv)\) for some invertible \(4\times4\) real matrix \(P\)`], a:3,
    s:R`\(Q=x^2+y^2+2zw\) has eigenvalues \(1,1,1,-1\): rank 4, signature \((3,1)\). Forms equal to \(Q(Pv)\) are exactly those of rank 4 and signature \((3,1)\). \(xy+z^2\) and \(xy+y^2+z^2\) omit \(w\) (rank \(\le3\)); \(x^2+y^2-zw\) has signature \((3,1)\).` },
  { t:"mcq", q:R`The quadratic form \(x^2+2y^2+3z^2+2xy\) is`,
    o:[R`indefinite`,R`negative definite`,R`positive definite`,R`positive semi-definite but singular`], a:2,
    s:R`\(x^2+2xy+2y^2+3z^2=(x+y)^2+y^2+3z^2\), which is \(\gt0\) unless \(x+y=y=z=0\), i.e. \(x=y=z=0\). Leading minors \(1,1,3\) are positive.` },
  { t:"mcq", q:R`[GATE 2008] Let \(T:\R^4\to\R^4\) be the linear map satisfying \(T(e_1)=e_2,\ T(e_2)=e_3,\ T(e_3)=0,\ T(e_4)=e_2\), where \(\{e_1,e_2,e_3,e_4\}\) is the standard basis of \(\R^4\). Then`,
    o:[R`\(T\) is idempotent`,R`\(T\) is invertible`,R`\(\operatorname{Rank}T=3\)`,R`\(T\) is nilpotent`], a:3,
    s:R`\(T^3\) kills every basis vector (\(e_1\to e_2\to e_3\to0\), \(e_4\to e_2\to e_3\to0\)), so \(T\) is nilpotent. The image is \(\operatorname{span}\{e_2,e_3\}\): rank 2, so not invertible; \(T^2e_1=e_3\ne Te_1\).` },
  /* ---------- Section B: MSQ ---------- */
  { t:"msq", q:R`[CSIR NET Dec 2016] If \(P\) and \(Q\) are invertible matrices such that \(PQ=-QP\), then we can conclude that`,
    o:[R`\(\operatorname{Tr}(P)=\operatorname{Tr}(Q)=0\)`,R`\(\operatorname{Tr}(P)=\operatorname{Tr}(Q)=1\)`,R`\(\operatorname{Tr}(P)=-\operatorname{Tr}(Q)\)`,R`\(\operatorname{Tr}(P)\ne\operatorname{Tr}(Q)\)`], a:[0, 2],
    s:R`\(P=-QPQ^{-1}\) gives \(\operatorname{tr}P=-\operatorname{tr}P\), so \(\operatorname{tr}P=0\); likewise \(\operatorname{tr}Q=0\).` },
  { t:"msq", q:R`Let \(A=uv^T\) where \(u,v\in\R^n\) are non-zero, \(n\ge2\). Which of the following are true?`,
    o:[R`\(\operatorname{rank}A=1\)`,R`\(A^2=(\operatorname{tr}A)A\)`,R`If \(v^Tu=0\) then \(A\) is nilpotent`,R`\(\det A\ne0\)`], a:[0, 1, 2],
    s:R`Every column of \(A\) is a multiple of \(u\) and \(A\ne0\): rank \(1\). \(A^2=u(v^Tu)v^T=(\operatorname{tr}A)A\) since \(\operatorname{tr}(uv^T)=v^Tu\). If \(v^Tu=0\) then \(A^2=0\). Rank \(1\lt n\) gives \(\det A=0\).` },
  { t:"msq", q:R`[CSIR NET Dec 2017] Let \(A\) be an \(m\times n\) matrix with rank \(r\). If the linear system \(AX=b\) has a solution for each \(b\in\R^m\), then`,
    o:[R`\(m=r\)`,R`the column space of \(A\) is a proper subspace of \(\R^m\)`,R`the null space of \(A\) is a non-trivial subspace of \(\R^n\) whenever \(m=n\)`,R`\(m\ge n\) implies \(m=n\)`], a:[0, 3],
    s:R`Solvable for every \(b\) means the column space is \(\R^m\), so \(r=m\le n\). If also \(m\ge n\), then \(m=n\) and \(A\) is invertible (so (C) fails).` },
  { t:"msq", q:R`Let \(A\in M_{3\times5}(\R)\) have rank \(3\). Which of the following are true?`,
    o:[R`\(Ax=b\) is solvable for every \(b\in\R^3\)`,R`The null space of \(A\) has dimension \(2\)`,R`\(A^Ty=c\) is solvable for every \(c\in\R^5\)`,R`\(A^Ty=0\) has only the solution \(y=0\)`], a:[0, 1, 3],
    s:R`Column space has dimension \(3\), so it is \(\R^3\) (A). Nullity \(=5-3=2\) (B). \(A^T:\R^3\to\R^5\) has rank \(3\lt5\), so it is not onto (C fails) but it is injective (D).` },
  { t:"msq", q:R`[CSIR NET Dec 2016] Let \(M_n\) denote the vector space of all \(n\times n\) real matrices. Among the following subsets of \(M_n\), decide which are linear subspaces.`,
    o:[R`\(V_1=\{A\in M_n: A\text{ is nonsingular}\}\)`,R`\(V_2=\{A\in M_n:\det(A)=0\}\)`,R`\(V_3=\{A\in M_n:\operatorname{trace}(A)=0\}\)`,R`\(V_4=\{BA: A\in M_n\}\), where \(B\) is some fixed matrix in \(M_n\)`], a:[2, 3],
    s:R`\(V_1\) misses 0; in \(V_2\), \(E_{11}+(I-E_{11})=I\). Trace is linear; \(V_4\) is the image of the linear map \(A\mapsto BA\).` },
  { t:"msq", q:R`Let \(V\) be the space of \(n\times n\) real matrices \(A\) with \(a_{ij}=-a_{ji}\) for all \(i,j\). Then`,
    o:[R`\(\dim V=n^2-n\)`,R`every \(A\in V\) has \(a_{ii}=0\)`,R`\(V\) consists of diagonal matrices`,R`\(\dim V=\frac{n^2-n}2\)`], a:[1, 3],
    s:R`\(a_{ii}=-a_{ii}\) forces \(a_{ii}=0\). A skew-symmetric matrix is fixed by its entries above the diagonal, which are free: \(\dim V=\frac{n(n-1)}2\). For \(n\ge2\), \(E_{12}-E_{21}\in V\) is not diagonal.` },
  { t:"msq", q:R`[CSIR NET Dec 2017] Let \(V\) be the vector space over \(\C\) of all polynomials in a variable \(X\) of degree at most 3. Let \(D:V\to V\) be the linear operator given by differentiation with respect to \(X\). Let \(A\) be the matrix of \(D\) with respect to some basis for \(V\). Which of the following are true?`,
    o:[R`\(A\) is a nilpotent matrix`,R`\(A\) is a diagonalizable matrix`,R`the rank of \(A\) is 2`,R`the Jordan canonical form of \(A\) is \(\begin{pmatrix}0&1&0&0\\0&0&1&0\\0&0&0&1\\0&0&0&0\end{pmatrix}\)`], a:[0, 3],
    s:R`\(D^4=0\) but \(D^3x^3=6\ne0\): nilpotent of index 4 = \(\dim V\), so a single \(4\times4\) Jordan block. Rank \(=\dim D(V)=\dim P_2=3\); a non-zero nilpotent is not diagonalizable.` },
  { t:"msq", q:R`[CSIR NET June 2017] For any \(n\times n\) matrix \(B\), let \(N(B)=\{X\in\R^n:BX=0\}\) be the null space of \(B\). Let \(A\) be a \(4\times4\) matrix with \(\dim(N(A-2I))=2\), \(\dim(N(A-4I))=1\) and \(\operatorname{rank}(A)=3\). Then`,
    o:[R`0, 2 and 4 are eigenvalues of \(A\)`,R`determinant\((A)=0\)`,R`\(A\) is not diagonalizable`,R`trace\((A)=8\)`], a:[0, 1, 3],
    s:R`Nullity of \(A\) is 1, so 0 is an eigenvalue. Geometric multiplicities \(1+2+1=4\), so \(A\sim\operatorname{diag}(0,2,2,4)\): \(\det A=0\), \(\operatorname{tr}A=8\), and \(A\) is diagonalizable.` },
  { t:"msq", q:R`Let \(A\) be \(3\times5\) and \(B\) be \(5\times3\) real matrices. Which of the following are true?`,
    o:[R`\(AB\) and \(BA\) have the same non-zero eigenvalues`,R`\(0\) is an eigenvalue of \(BA\)`,R`\(\operatorname{tr}(AB)=\operatorname{tr}(BA)\)`,R`\(\det(AB)=\det(BA)\)`], a:[0, 1, 2],
    s:R`\(\chi_{BA}(x)=x^2\chi_{AB}(x)\), giving (A) and (B) (also \(\operatorname{rank}BA\le3\lt5\)). (C) holds for any product. (D) fails: \(\det(BA)=0\) always, while \(A=[I_3\ 0]\), \(B=A^T\) give \(\det(AB)=1\).` },
  { t:"msq", q:R`Let \(A,B\in M_n(\C)\) be diagonalizable with \(AB=BA\). Which of the following are true?`,
    o:[R`\(A+B\) is diagonalizable`,R`\(AB\) is diagonalizable`,R`\(A\) and \(B\) have a common eigenvector`,R`\(A=B\)`], a:[0, 1, 2],
    s:R`Commuting diagonalizable matrices are simultaneously diagonalizable: \(P^{-1}AP\), \(P^{-1}BP\) are both diagonal. Then \(A+B\) and \(AB\) are diagonalized by the same \(P\), and every column of \(P\) is a common eigenvector. \(A=I\), \(B=2I\) kills (D).` },
  { t:"msq", q:R`[CSIR NET Dec 2017] For every \(4\times4\) real symmetric non-singular matrix \(A\), there exists a positive integer \(p\) such that`,
    o:[R`\(pI+A\) is positive definite`,R`\(A^p\) is positive definite`,R`\(A^{-p}\) is positive definite`,R`\(\exp(pA)-I\) is positive definite`], a:[0, 1, 2],
    s:R`Eigenvalues are real and non-zero. Take \(p\) large for (A) and \(p\) even for (B),(C). For (D), a negative eigenvalue \(\lambda\) gives \(e^{p\lambda}-1\lt0\), e.g. \(A=-I\).` },
  { t:"msq", q:R`[CSIR NET June 2015] Let \(u\) be a real \(n\times1\) vector satisfying \(u'u=1\), where \(u'\) is the transpose of \(u\). Define \(A=I-2uu'\) where \(I\) is the \(n^{th}\) order identity matrix. Which of the following statements are true?`,
    o:[R`\(A\) is singular`,R`\(A^2=A\)`,R`\(\operatorname{Trace}(A)=n-2\)`,R`\(A^2=I\)`], a:[2, 3],
    s:R`\(A\) is the Householder reflection in \(u^\perp\): \(A^2=I-4uu'+4u(u'u)u'=I\), so \(A\) is invertible and \(A^2=A\) fails. \(\operatorname{tr}A=n-2\,u'u=n-2\).` },
  { t:"msq", q:R`[CSIR NET June 2019] Consider a matrix \(A=(a_{ij})_{5\times5}\), \(1\le i,j\le5\) such that \(a_{ij}=\frac1{n_i+n_j+1}\), where \(n_i,n_j\in\mathbb N\). Then in which of the following cases \(A\) is a positive definite matrix?`,
    o:[R`\(n_i=i\) for all \(i=1,2,3,4,5\)`,R`\(n_1\lt n_2\lt\dots\lt n_5\)`,R`\(n_1=n_2=\dots=n_5\)`,R`\(n_1\gt n_2\gt\dots\gt n_5\)`], a:[0, 1, 3],
    s:R`\(a_{ij}=\int_0^1x^{n_i}x^{n_j}\,dx\), so \(v^tAv=\int_0^1\big(\sum v_ix^{n_i}\big)^2dx\ge0\), with equality only for \(v=0\) exactly when the \(n_i\) are distinct. Equal \(n_i\) give a rank-1 matrix.` },
  { t:"msq", q:R`Let \(A,B\) be \(n\times n\) positive definite matrices. Which of the following are positive definite?`,
    o:[R`\(A+B\)`,R`\(ABA^*\)`,R`\(A^2+I\)`,R`\(AB\)`], a:[0, 1, 2],
    s:R`\(x^*(A+B)x\gt0\). \(x^*ABA^*x=(A^*x)^*B(A^*x)\gt0\) since \(A^*x\ne0\). \(A^2+I\) is Hermitian with eigenvalues \(\lambda^2+1\gt0\). \(AB\) need not be Hermitian: \(A=\operatorname{diag}(1,2)\), \(B=\begin{pmatrix}2&1\\1&1\end{pmatrix}\) give a non-symmetric \(AB\).` },
  { t:"msq", q:R`[CSIR NET Dec 2015] Consider the matrices \(A=\begin{pmatrix}2&2&1\\0&2&-1\\0&0&3\end{pmatrix}\) and \(B=\begin{pmatrix}2&1&0\\0&2&0\\0&0&3\end{pmatrix}\). Then`,
    o:[R`\(A\) and \(B\) are similar over the field of rational numbers \(\mathbb Q\)`,R`\(A\) is diagonalizable over the field of rational numbers \(\mathbb Q\)`,R`\(B\) is the Jordan canonical form of \(A\)`,R`The minimal polynomial and the characteristic polynomial of \(A\) are the same`], a:[0, 2, 3],
    s:R`\(\chi_A=(x-2)^2(x-3)\) and \(\operatorname{rank}(A-2I)=2\), so the eigenvalue 2 has one block: \(J_A=J_2(2)\oplus(3)=B\). The eigenvalues are rational, so the similarity can be taken over \(\mathbb Q\). The minimal polynomial is \((x-2)^2(x-3)=\chi_A\), and \(A\) is not diagonalizable.` }
];

const Q9 = [
  { t:"mcq", q:R`Let \(a_n=\left(\frac{(2n)!}{n!\,n^n}\right)^{1/n}\). Then \(\lim_{n\to\infty}a_n\) equals`,
    o:[R`\(\frac4e\)`,R`\(\frac2e\)`,R`\(4\)`,R`\(\frac e4\)`], a:0,
    s:R`With \(b_n=\frac{(2n)!}{n!\,n^n}\), \(\frac{b_{n+1}}{b_n}=\frac{(2n+2)(2n+1)}{n+1}\cdot\frac{n^n}{(n+1)^{n+1}}=\frac{2(2n+1)}{n+1}\left(\frac n{n+1}\right)^n\to\frac4e\). If the ratio of consecutive terms has a limit, \(b_n^{1/n}\) has the same limit.` },
  { t:"mcq", q:R`Let \(x_n=\left(1+\frac{(-1)^n}n\right)^n\), \(n\ge2\). The set of all subsequential limits of \(\{x_n\}\) is`,
    o:[R`\(\{1\}\)`,R`\(\{e\}\)`,R`\(\{e,\ \frac1e\}\)`,R`\(\{\frac1e,\ 1\}\)`], a:2,
    s:R`Along even \(n\), \(x_n=(1+\frac1n)^n\to e\); along odd \(n\), \(x_n=(1-\frac1n)^n\to\frac1e\). Every subsequence has infinitely many even or infinitely many odd terms, so these are the only subsequential limits.` },
  { t:"mcq", q:R`The series \(\sum_{n=2}^\infty\frac{(-1)^n}{\sqrt n+(-1)^n}\)`,
    o:[R`converges absolutely`,R`converges conditionally`,R`diverges`,R`has terms that do not tend to \(0\)`], a:2,
    s:R`\(\frac{(-1)^n}{\sqrt n+(-1)^n}=\frac{(-1)^n\sqrt n}{n-1}-\frac1{n-1}\). The first series converges by the Leibniz test (\(\frac{\sqrt n}{n-1}\downarrow0\)); the second is harmonic and diverges. So the sum diverges (to \(-\infty\)), although the terms tend to \(0\). The Leibniz test does not apply because the absolute values are not monotone.` },
  { t:"mcq", q:R`The series \(\sum_{n=3}^\infty\frac1{(\log n)^{\log n}}\)`,
    o:[R`converges`,R`diverges, since \((\log n)^{\log n}\lt n^2\) for all \(n\ge3\)`,R`diverges, since its terms do not tend to \(0\)`,R`diverges by comparison with \(\sum\frac1{n\log n}\)`], a:0,
    s:R`\((\log n)^{\log n}=e^{\log n\cdot\log\log n}=n^{\log\log n}\). For \(n\gt e^{e^2}\), \(\log\log n\gt2\), so the term is below \(\frac1{n^2}\) and the series converges by comparison.` },
  { t:"mcq", q:R`Define \(d(x,y)=|\tan^{-1}x-\tan^{-1}y|\) for \(x,y\in\R\). Then`,
    o:[R`\(d\) is not a metric on \(\R\)`,R`\(d\) is a metric and \((\R,d)\) is complete`,R`\(d\) is a metric, \((\R,d)\) is not complete, and \(x_n=n\) is a Cauchy sequence in it`,R`\(d\) is a metric whose open sets differ from the usual open sets of \(\R\)`], a:2,
    s:R`\(\tan^{-1}\) is one-one, so \(d\) is a metric (the pull-back of the usual metric). \(d(n,m)=|\tan^{-1}n-\tan^{-1}m|\to0\), so \(\{n\}\) is Cauchy, but it has no limit in \(\R\). Since \(\tan^{-1}\) is a homeomorphism onto \((-\frac\pi2,\frac\pi2)\), the open sets are the usual ones: completeness is not a topological property.` },
  { t:"mcq", q:R`[GATE 2015] Let \(S=\{(x,\sin\frac1x):0\lt x\le1\}\) and \(T=S\cup\{(0,0)\}\). Under the usual metric on \(\R^2\),`,
    o:[R`\(S\) is closed but \(T\) is NOT closed`,R`\(T\) is closed but \(S\) is NOT closed`,R`both \(S\) and \(T\) are closed`,R`neither \(S\) nor \(T\) is closed`], a:3,
    s:R`For \(y\in[-1,1]\), \(x_k=\frac1{2k\pi+\sin^{-1}y}\to0\) and \(\sin\frac1{x_k}=y\), so every point of \(\{0\}\times[-1,1]\) is a limit point of \(S\). \(T\) still misses, e.g., \((0,\frac12)\).` },
  { t:"mcq", q:R`[CSIR NET June 2012] Let \(I=[0,1]\subset\R\). For \(x\in\R\), let \(\varphi(x)=\operatorname{dist}(x,I)=\inf\{|x-y|:y\in I\}\). Then`,
    o:[R`\(\varphi(x)\) is discontinuous somewhere on \(\R\).`,R`\(\varphi(x)\) is continuous on \(\R\) but not continuously differentiable exactly at \(x=0\).`,R`\(\varphi(x)\) is continuous on \(\R\) but not continuously differentiable exactly at \(x=0\) and at \(x=1\).`,R`\(\varphi(x)\) is differentiable on \(\R\).`], a:2,
    s:R`\(\varphi(x)=-x\) for \(x\lt0\), \(0\) on \([0,1]\), \(x-1\) for \(x\gt1\). It is 1-Lipschitz, and the one-sided derivatives differ at \(0\) (\(-1,0\)) and at \(1\) (\(0,1\)).` },
  { t:"mcq", q:R`[GATE 2012] Which of the following statements are TRUE?<br>P: The set \(\{x\in\R:|\cos x|\le\frac12\}\) is compact.<br>Q: The set \(\{x\in\R:\tan x\text{ is not differentiable}\}\) is complete.<br>R: The set \(\left\{x\in\R:\sum_{n=0}^\infty\frac{(-1)^nx^{2n+1}}{(2n+1)!}\text{ is convergent}\right\}\) is bounded.<br>S: The set \(\{x\in\R:f(x)=\cos x\text{ has a local maxima}\}\) is closed.`,
    o:[R`P and Q`,R`R and S`,R`Q and S`,R`P and S`], a:2,
    s:R`P is closed but unbounded. Q \(=\{\frac\pi2+k\pi\}\): points are \(\pi\) apart, so Cauchy sequences are eventually constant: complete. R is all of \(\R\). S \(=\{2k\pi\}\) has no limit points, so it is closed.` },
  { t:"mcq", q:R`[CSIR NET June 2015] Which of the following subsets of \(\R^n\) is compact (with respect to the usual topology of \(\R^n\))?`,
    o:[R`\(\{(x_1,\dots,x_n):|x_i|\lt1,\ 1\le i\le n\}\)`,R`\(\{(x_1,\dots,x_n):x_1+x_2+\cdots+x_n=0\}\)`,R`\(\{(x_1,\dots,x_n):x_i\ge0,\ 1\le i\le n\}\)`,R`\(\{(x_1,\dots,x_n):1\le x_i\le2^i,\ 1\le i\le n\}\)`], a:3,
    s:R`Heine–Borel: (D) is a closed bounded box. (A) is bounded but not closed; (B) and (C) are closed but unbounded.` },
  { t:"mcq", q:R`[GATE 2013] Which of the following subsets of \(\R^2\) is NOT compact?`,
    o:[R`\(\{(x,y)\in\R^2:-1\le x\le1,\ y=\sin x\}\)`,R`\(\{(x,y)\in\R^2:-1\le y\le1,\ y=x^8-x^3-1\}\)`,R`\(\{(x,y)\in\R^2:y=0,\ \sin(e^{-x})=0\}\)`,R`\(\{(x,y)\in\R^2:x\gt0,\ y=\sin(\frac1x)\}\cap\{(x,y)\in\R^2:x\gt0,\ y=\frac1x\}\)`], a:2,
    s:R`\(\sin(e^{-x})=0\iff x=-\ln(k\pi)\), \(k\ge1\): closed but unbounded. (A) is a continuous graph over \([-1,1]\); in (B) \(x^8-x^3\in[0,2]\) bounds \(x\); (D) is empty since \(\sin t=t\) has no root \(t\gt0\).` },
  { t:"msq", q:R`[CSIR NET June 2014] Let \(p_n(x)=a_nx^2+b_nx+c_n\) be a sequence of quadratic polynomials where \(a_n,b_n,c_n\in\R\) for all \(n\ge1\). Let \(\lambda_0,\lambda_1,\lambda_2\) be distinct real numbers such that \(\lim_{n\to\infty}p_n(\lambda_0)=A_0\), \(\lim_{n\to\infty}p_n(\lambda_1)=A_1\) and \(\lim_{n\to\infty}p_n(\lambda_2)=A_2\). Then`,
    o:[R`\(\lim_{n\to\infty}p_n(x)\) exists for all \(x\in\R\).`,R`\(\lim_{n\to\infty}p'_n(x)\) exists for all \(x\in\R\).`,R`\(\lim_{n\to\infty}p_n\left(\frac{\lambda_0+\lambda_1+\lambda_2}3\right)\) does not exist.`,R`\(\lim_{n\to\infty}p'_n\left(\frac{\lambda_0+\lambda_1+\lambda_2}3\right)\) does not exist.`], a:[0, 1],
    s:R`The Vandermonde matrix of \(\lambda_0,\lambda_1,\lambda_2\) is invertible, so \(a_n,b_n,c_n\) are fixed linear combinations of the convergent sequences \(p_n(\lambda_i)\) and converge. Hence \(p_n(x)\) and \(p'_n(x)=2a_nx+b_n\) converge for every \(x\).` },
  { t:"msq", q:R`Let \(a_n\gt0\) and suppose \(\sum_{n=1}^\infty a_n\) converges. Which of the following series must converge?`,
    o:[R`\(\sum a_n^2\)`,R`\(\sum\frac{\sqrt{a_n}}n\)`,R`\(\sum\sqrt{a_na_{n+1}}\)`,R`\(\sum na_n\)`], a:[0, 1, 2],
    s:R`\(a_n\to0\), so eventually \(a_n^2\le a_n\). \(\frac{\sqrt{a_n}}n\le\frac12\left(a_n+\frac1{n^2}\right)\) and \(\sqrt{a_na_{n+1}}\le\frac12(a_n+a_{n+1})\) (AM–GM). \(a_n=\frac1{n^2}\) makes \(\sum na_n\) harmonic.` },
  { t:"msq", q:R`Let \(\{x_n\}\) be a bounded sequence of real numbers with \(x_{n+1}\ge x_n-\frac1{n^2}\) for all \(n\ge1\). Which of the following are true?`,
    o:[R`\(\{x_n\}\) converges`,R`\(\{x_n\}\) need not converge`,R`\(\{x_n\}\) is a Cauchy sequence`,R`If instead \(x_{n+1}\ge x_n-\frac1n\) for all \(n\), then \(\{x_n\}\) must converge`], a:[0, 2],
    s:R`\(w_n=x_n+\sum_{k\lt n}\frac1{k^2}\) is increasing and bounded, so it converges, and so does \(x_n=w_n-\sum_{k\lt n}\frac1{k^2}\). A convergent real sequence is Cauchy. For (D), \(x_n=\sin(\log n)\) is bounded, \(|x_{n+1}-x_n|\le\log\frac{n+1}n\lt\frac1n\), yet it oscillates.` },
  { t:"msq", q:R`Suppose \(\sum_{n=1}^\infty a_n\) converges but \(\sum_{n=1}^\infty|a_n|\) diverges. Write \(a_n^+=\max(a_n,0)\). Which of the following are true?`,
    o:[R`\(\sum a_n^+\) diverges`,R`some rearrangement of \(\sum a_n\) converges to \(2026\)`,R`\(\sum a_n^2\) converges`,R`\(\sum\frac{a_n}n\) converges`], a:[0, 1, 3],
    s:R`If \(\sum a_n^+\) converged, so would \(\sum a_n^-=\sum(a_n^+-a_n)\), and then \(\sum|a_n|\). (B) is Riemann's rearrangement theorem. (C) fails for \(a_n=\frac{(-1)^n}{\sqrt n}\). (D): the partial sums of \(\sum a_n\) are bounded and \(\frac1n\downarrow0\), so Abel/Dirichlet gives convergence.` },
  { t:"msq", q:R`On \(\R\) define \(d(x,y)=\frac{|x-y|}{1+|x-y|}\). Which of the following are true?`,
    o:[R`\(d\) is a metric on \(\R\)`,R`\((\R,d)\) is a bounded metric space`,R`\((\R,d)\) is complete`,R`the open ball \(\{y:d(0,y)\lt1\}\) is all of \(\R\)`], a:[0, 1, 2, 3],
    s:R`\(t\mapsto\frac t{1+t}\) is increasing and subadditive, giving the triangle inequality. \(d\lt1\) always, so (B) and (D). For \(d\lt\frac12\), \(|x-y|\le2d(x,y)\), so \(d\)-Cauchy sequences are usual Cauchy sequences, they converge, and \(d\) has the same convergent sequences.` },
  { t:"msq", q:R`[CSIR NET June 2019] Which of the following open covers of the open interval \((0,1)\) admit a finite subcover?`,
    o:[R`\(\left\{\left(0,\frac12-\frac1{n+1}\right)\cup\left(\frac1n,1\right):n\in\mathbb N\right\}\)`,R`\(\left\{\left(\frac1n,1-\frac1{n+1}\right):n\in\mathbb N\right\}\)`,R`\(\left\{\left(\sin^2\left(\frac{n\pi}{100}\right),\cos^2\left(\frac{n\pi}{100}\right)\right):n\in\mathbb N\right\}\)`,R`\(\left\{\left(\frac12e^{-n},1-\frac1{(n+1)^2}\right):n\in\mathbb N\right\}\)`], a:[0, 2],
    s:R`(A): \(n=4\) alone gives \((0,\frac3{10})\cup(\frac14,1)=(0,1)\). (C): \(n=100\) gives \((0,1)\). (B) finitely many sets miss \((0,\frac1N]\); (D) finitely many miss points near \(1\). (Official key, Set B: 1,3.)` },
  { t:"msq", q:R`[CSIR NET June 2012] For \(x=(x_1,\dots,x_n)\) and \(y=(y_1,\dots,y_n)\) in \(\R^n\) let \(d_p(x,y)=\left(\sum_{i=1}^n|x_i-y_i|^p\right)^{1/p}\) for \(1\le p\lt\infty\), and \(d_\infty(x,y)=\max\{|x_j-y_j|:j=1,2,\dots,n\}\). Let \(B_p=\{x\in\R^n:d_p(x,0)\lt1\}\), \(1\le p\le\infty\). Which of the following are correct?`,
    o:[R`\(B_1\) is open in the \(d_\infty\)-metric.`,R`\(B_2\) is open in the \(d_\infty\)-metric.`,R`\(B_1\) is not open in the \(d_2\)-metric.`,R`\(B_2\) is not open in the \(d_2\)-metric.`], a:[0, 1],
    s:R`\(d_\infty\le d_2\le d_1\le n\,d_\infty\): the metrics are equivalent and have the same open sets, and each \(B_p\) is an open \(d_p\)-ball.` },
  { t:"msq", q:R`[CSIR NET Dec 2014] For a non-empty subset \(S\) and a point \(x\) in a connected metric space \((X,d)\), let \(d(x,S)=\inf\{d(x,y):y\in S\}\). Which of the following statements is/are correct?`,
    o:[R`If \(S\) is closed and \(d(x,S)\gt0\) then \(x\) is not an accumulation point of \(S\)`,R`If \(S\) is open and \(d(x,S)\gt0\) then \(x\) is not an accumulation point of \(S\)`,R`If \(S\) is closed and \(d(x,S)\gt0\) then \(S\) does not contain \(x\)`,R`If \(S\) is open and \(d(x,S)=0\) then \(x\in S\)`], a:[0, 1, 2],
    s:R`\(d(x,S)=0\iff x\in\overline S\). So \(d(x,S)\gt0\) rules out \(x\in S\) and \(x\) being an accumulation point, for any \(S\). (D): \(X=\R\), \(S=(0,1)\), \(x=0\).` },
  { t:"msq", q:R`[CSIR NET June 2014] For two subsets \(X\) and \(Y\) of \(\R\), let \(X+Y=\{x+y:x\in X,y\in Y\}\).`,
    o:[R`If \(X\) and \(Y\) are open sets then \(X+Y\) is open.`,R`If \(X\) and \(Y\) are closed sets then \(X+Y\) is closed.`,R`If \(X\) and \(Y\) are compact sets then \(X+Y\) is compact.`,R`If \(X\) is closed and \(Y\) is compact then \(X+Y\) is closed.`], a:[0, 2, 3],
    s:R`\(X+Y=\bigcup_{y}(X+y)\) is open. (C): continuous image of \(X\times Y\). (D): if \(x_n+y_n\to z\), take \(y_{n_k}\to y\in Y\); then \(x_{n_k}\to z-y\in X\). (B) fails for \(\Z+\sqrt2\,\Z\), which is countable and dense.` },
  { t:"msq", q:R`[CSIR NET Dec 2013] Let \((X,\|\cdot\|)\) be the normed linear space consisting of sequences \(a=\{a(n)\}_{n=1}^\infty\) such that the series \(\sum_{n=1}^\infty a(n)\) is absolutely convergent, with \(\|a\|=\sum_{n=1}^\infty|a(n)|\). Let \(e_k\) denote the sequence in \(X\) whose \(k\)-th term is 1 and other terms are 0's and let \(E=\{e_k\mid k\in\mathbb N\}\). Then`,
    o:[R`\(X\) is complete in the norm \(\|\cdot\|\).`,R`\(E\) is a bounded subset of \(X\).`,R`\(E\) is a closed subset of \(X\).`,R`\(E\) is a compact subset of \(X\).`], a:[0, 1, 2],
    s:R`\(\ell^1\) is complete. \(\|e_k\|=1\) and \(\|e_k-e_j\|=2\) for \(k\ne j\): \(E\) is bounded, has no limit points (so it is closed), and \(\{e_k\}\) has no Cauchy subsequence, so \(E\) is not compact.` }
];

const Q10 = [
  { t:"mcq", q:R`The value of \(\displaystyle\lim_{n\to\infty}n\left(e-\left(1+\frac1n\right)^n\right)\) is`,
    o:[R`\(0\)`,R`\(\frac e2\)`,R`\(e\)`,R`\(\frac12\)`], a:1,
    s:R`\(n\log(1+\frac1n)=1-\frac1{2n}+O(\frac1{n^2})\), so \((1+\frac1n)^n=e\cdot e^{-\frac1{2n}+O(1/n^2)}=e-\frac e{2n}+O(\frac1{n^2})\). Hence \(n\left(e-(1+\frac1n)^n\right)\to\frac e2\).` },
  { t:"mcq", q:R`Let \(x_1=1\) and \(x_{n+1}=x_n+\frac1{x_n}\) for \(n\ge1\). Then \(\displaystyle\lim_{n\to\infty}\frac{x_n}{\sqrt n}\)`,
    o:[R`is \(1\)`,R`is \(\sqrt2\)`,R`is \(2\)`,R`does not exist (the ratio tends to \(\infty\))`], a:1,
    s:R`\(x_{n+1}^2=x_n^2+2+\frac1{x_n^2}\), so \(x_n^2\ge2n-1\) and \(x_n\to\infty\). Then \(x_n^2=2n-1+\sum_{k\lt n}\frac1{x_k^2}\le2n+O(\log n)\), so \(\frac{x_n^2}n\to2\) and \(\frac{x_n}{\sqrt n}\to\sqrt2\).` },
  { t:"mcq", q:R`Which of the following series converges?`,
    o:[R`\(\sum_{n=1}^\infty\left(n^{1/n}-1\right)\)`,R`\(\sum_{n=1}^\infty\left(n^{1/n}-1\right)^2\)`,R`\(\sum_{n=1}^\infty\frac1{n^{1+1/n}}\)`,R`\(\sum_{n=1}^\infty\sin\frac1n\)`], a:1,
    s:R`\(n^{1/n}-1=e^{\log n/n}-1\ge\frac{\log n}n\), so (A) diverges, while \(n^{1/n}-1\le\frac{2\log n}n\) for large \(n\) gives \((n^{1/n}-1)^2\le\frac{4(\log n)^2}{n^2}\): (B) converges. In (C), \(n^{1/n}\to1\), so the terms are comparable to \(\frac1n\): diverges. In (D), \(\sin\frac1n\sim\frac1n\): diverges.` },
  { t:"mcq", q:R`The series \(\displaystyle\sum_{n=1}^\infty\left(1-\cos\frac1n\right)^p\) converges if and only if`,
    o:[R`\(p\gt1\)`,R`\(p\gt\frac12\)`,R`\(p\ge\frac12\)`,R`\(p\gt2\)`], a:1,
    s:R`\(1-\cos\frac1n=2\sin^2\frac1{2n}\sim\frac1{2n^2}\), so the terms are comparable to \(\frac1{2^pn^{2p}}\) (limit comparison, for every real \(p\)). The \(p\)-series \(\sum\frac1{n^{2p}}\) converges iff \(2p\gt1\).` },
  { t:"mcq", q:R`Let \(x_1=0\) and \(x_{n+1}=x_n^2+\frac14\) for \(n\ge1\). Then`,
    o:[R`\(\{x_n\}\) diverges to \(\infty\)`,R`\(\{x_n\}\) converges to \(\frac14\)`,R`\(\{x_n\}\) converges to \(\frac12\)`,R`\(\{x_n\}\) oscillates between two limit points`], a:2,
    s:R`If \(0\le x_n\le\frac12\) then \(x_{n+1}\le\frac14+\frac14=\frac12\), and \(x_{n+1}-x_n=(x_n-\frac12)^2\ge0\). So the sequence is increasing and bounded by \(\frac12\); its limit \(L\) satisfies \(L=L^2+\frac14\), i.e. \(L=\frac12\). (The convergence is slow: \(\frac12-x_n\) behaves like \(\frac1n\).)` },
  { t:"mcq", q:R`[CSIR NET Dec 2012] Let \(X\) be a metric space and \(A\subseteq X\) be a connected set with at least two distinct points. Then the number of distinct points in \(A\) is`,
    o:[R`2.`,R`more than 2, but finite.`,R`countably infinite.`,R`uncountable.`], a:3,
    s:R`Fix \(a\ne b\) in \(A\). The map \(x\mapsto d(a,x)\) is continuous, so \(\{d(a,x):x\in A\}\) is a connected subset of \(\R\) containing \(0\) and \(d(a,b)\gt0\). It therefore contains \([0,d(a,b)]\), which is uncountable, and \(A\) maps onto it.` },
  { t:"mcq", q:R`[CSIR NET June 2014] For a continuous function \(f:\R\to\R\), let \(Z(f)=\{x\in\R:f(x)=0\}\). Then \(Z(f)\) is always`,
    o:[R`compact`,R`open`,R`connected`,R`closed`], a:3,
    s:R`\(Z(f)=f^{-1}(\{0\})\) is the preimage of a closed set under a continuous map, so it is closed. \(f=\sin\) gives \(Z(f)=\pi\Z\): not compact, not open and not connected.` },
  { t:"mcq", q:R`[CSIR NET June 2014] Let \(A\subseteq\R^2\) and \(X=\R^2\setminus A\) be subsets with subspace topology inherited from the usual topology on \(\R^2\). Then`,
    o:[R`\(A\) is countable dense implies that \(X\) is totally disconnected.`,R`\(A\) is unbounded implies that \(X\) is compact.`,R`\(A\) is open implies that \(X\) is compact.`,R`\(A\) is countable implies that \(X\) is path-connected.`], a:3,
    s:R`Join two points \(p,q\) of \(X\) by two-segment paths bending at the points of a line perpendicular to \(pq\): uncountably many of these paths meet only at \(p\) and \(q\), and countably many points of \(A\) can block only countably many of them. So (D) holds, and (A) fails (e.g. \(A=\Q^2\)). (B) and (C) fail for \(A\) an open half-plane: \(X\) is a closed half-plane, which is unbounded.` },
  { t:"mcq", q:R`[CSIR NET June 2012] Let \(X=\{x\in[0,1]:x\ne\frac1n,\ n\in\mathbb N\}\) be given the subspace topology. Then`,
    o:[R`\(X\) is connected but not compact.`,R`\(X\) is neither compact nor connected.`,R`\(X\) is compact and connected.`,R`\(X\) is compact but not connected.`], a:1,
    s:R`The points \(\frac13+\frac1k\) lie in \(X\) for large \(k\) and converge to \(\frac13\notin X\), so \(X\) is not closed in \(\R\), hence not compact. Since \(\frac12\notin X\), the sets \(X\cap[0,\frac12)\) and \(X\cap(\frac12,1]\) are disjoint, non-empty and open in \(X\): \(X\) is not connected.` },
  { t:"mcq", q:R`[CSIR NET June 2013] In which of the following cases, there is no continuous function \(f\) from the set \(S\) onto the set \(T\)?`,
    o:[R`\(S=[0,1]\), \(T=\R\)`,R`\(S=(0,1)\), \(T=\R\)`,R`\(S=(0,1)\), \(T=(0,1]\)`,R`\(S=\R\), \(T=(0,1)\)`], a:0,
    s:R`A continuous image of the compact set \([0,1]\) is compact, so it cannot be \(\R\). The others have onto maps: \(\tan(\pi x-\frac\pi2)\) for (B), \(\sin(\pi x)\) for (C), \(\frac1{1+e^{-x}}\) for (D).` },
  { t:"msq", q:R`Let \(\{a_n\}\) be a decreasing sequence of non-negative real numbers. Which of the following are true?`,
    o:[R`If \(\sum a_n\) converges, then \(na_n\to0\).`,R`If \(na_n\to0\), then \(\sum a_n\) converges.`,R`\(\sum_{n=1}^\infty a_n\) converges if and only if \(\sum_{k=0}^\infty2^ka_{2^k}\) converges.`,R`If \(\sum a_n\) converges, then \(\sum a_n\log n\) converges.`], a:[0, 2],
    s:R`(A) \(\frac n2a_n\le a_{\lceil n/2\rceil}+\dots+a_n\to0\) (a Cauchy tail). (C) is Cauchy's condensation test. (B) fails for \(a_n=\frac1{n\log n}\) (\(n\ge2\)): \(na_n\to0\) but the series diverges by condensation. (D) fails for \(a_n=\frac1{n(\log n)^2}\): it is summable, but \(a_n\log n=\frac1{n\log n}\) is not.` },
  { t:"msq", q:R`Which of the following sequences are Cauchy sequences in \(\R\)?`,
    o:[R`\(x_n=\sum_{k=1}^n\frac1{k!}\)`,R`\(x_n=\sum_{k=1}^n\frac1k\)`,R`\(x_n=\sqrt n\)`,R`\(x_n=\sum_{k=1}^n\frac{(-1)^{k+1}}k\)`], a:[0, 3],
    s:R`(A) converges to \(e-1\) and (D) converges to \(\log2\) (Leibniz), so both are Cauchy. (B) and (C) are unbounded, so they are not Cauchy, even though \(x_{n+1}-x_n\to0\) in both: consecutive differences tending to \(0\) is not enough.` },
  { t:"msq", q:R`Consider the series \(\displaystyle\sum_{n=1}^\infty\frac{n!}{n^n}x^n\). For which of the following values of \(x\) does it converge?`,
    o:[R`\(x=2\)`,R`\(x=-2.7\)`,R`\(x=e\)`,R`\(x=-e\)`], a:[0, 1],
    s:R`The ratio of consecutive terms is \(\frac{|x|}{(1+\frac1n)^n}\to\frac{|x|}e\), so the series converges absolutely for \(|x|\lt e\), which covers \(2\) and \(-2.7\) (\(e=2.718\ldots\)). For \(|x|=e\), Stirling gives \(\frac{n!\,e^n}{n^n}\sim\sqrt{2\pi n}\to\infty\), so the terms do not tend to \(0\) and the series diverges at both \(x=e\) and \(x=-e\).` },
  { t:"msq", q:R`Which of the following series converge?`,
    o:[R`\(\sum_{n=1}^\infty\frac{\sin n}n\)`,R`\(\sum_{n=1}^\infty\frac{|\sin n|}n\)`,R`\(\sum_{n=1}^\infty\frac{\sin n}{\sqrt n}\)`,R`\(\sum_{n=1}^\infty\frac{\sin^2n}n\)`], a:[0, 2],
    s:R`The partial sums of \(\sin n\) are bounded (by \(\frac1{\sin\frac12}\)), and \(\frac1n,\frac1{\sqrt n}\) decrease to \(0\), so (A) and (C) converge by Dirichlet's test. \(\sin^2n=\frac{1-\cos2n}2\) and \(\sum\frac{\cos2n}n\) converges (Dirichlet again), so \(\sum\frac{\sin^2n}n\) diverges like \(\sum\frac1{2n}\). Since \(|\sin n|\ge\sin^2n\), (B) diverges too.` },
  { t:"msq", q:R`Let \(0\lt x_1\lt1\) and \(x_{n+1}=x_n(1-x_n)\) for \(n\ge1\). Which of the following are true?`,
    o:[R`\(x_n\to0\)`,R`\(nx_n\to1\)`,R`\(\sum x_n\) converges`,R`\(\sum x_n^2\) converges`], a:[0, 1, 3],
    s:R`\(0\lt x_{n+1}\lt x_n\), so \(x_n\) decreases to a limit \(L=L(1-L)\), i.e. \(L=0\). Then \(\frac1{x_{n+1}}-\frac1{x_n}=\frac1{1-x_n}\to1\), so by Cesàro \(\frac1{nx_n}\to1\). Hence \(x_n\sim\frac1n\): \(\sum x_n\) diverges and \(\sum x_n^2\) converges.` },
  { t:"msq", q:R`[CSIR NET June 2012] The space \(C[0,1]\) of continuous functions on \([0,1]\) is complete with respect to the norm`,
    o:[R`\(\|f\|_\infty:=\sup\{|f(x)|:x\in[0,1]\}\).`,R`\(\|f\|_1:=\int_0^1|f(x)|\,dx\).`,R`\(\|f\|_\infty^{0,1}:=\|f\|_\infty+|f(1)|+|f(0)|\).`,R`\(\|f\|_2=\sqrt{\int_0^1|f(x)|^2\,dx}\).`], a:[0, 2],
    s:R`A uniform limit of continuous functions is continuous, so (A) is complete. \(\|f\|_\infty\le\|f\|_\infty^{0,1}\le3\|f\|_\infty\), so (C) is an equivalent norm with the same Cauchy sequences and limits. The ramps \(f_k=\min(1,\max(0,k(x-\frac12)))\) are Cauchy in \(\|\cdot\|_1\) and \(\|\cdot\|_2\) but tend to a step function, so (B) and (D) are not complete.` },
  { t:"msq", q:R`[CSIR NET Dec 2014] Let \(A\) be a subset of \(\R\). Which of the following properties imply that \(A\) is compact?`,
    o:[R`Every continuous function \(f\) from \(A\) to \(\R\) is bounded`,R`Every sequence \(\{x_n\}\) in \(A\) has a convergent subsequence converging to a point in \(A\)`,R`There exists a continuous function from \(A\) onto \([0,1]\)`,R`There is no one-one and continuous function from \(A\) onto \((0,1)\)`], a:[0, 1],
    s:R`(A): if \(A\) is unbounded, \(f(x)=x\) is unbounded on it; if \(A\) misses a limit point \(c\), \(\frac1{x-c}\) is unbounded on it. So \(A\) is closed and bounded. (B) is sequential compactness. \(A=\R\) with \(\frac{1+\sin x}2\) kills (C). \(A=[0,1)\) kills (D): a continuous one-one map on an interval is monotone, so its image is a half-open interval, never \((0,1)\).` },
  { t:"msq", q:R`[CSIR NET June 2014] Which of the following are compact?`,
    o:[R`\(\{(x,y)\in\R^2:(x-1)^2+(y-2)^2=9\}\cup\{(x,y)\in\R^2:y=3\}\).`,R`\(\left\{\left(\frac1m,\frac1n\right)\in\R^2:m,n\in\Z\setminus\{0\}\right\}\cup\{(0,0)\}\cup\left\{\left(\frac1m,0\right):m\in\Z\setminus\{0\}\right\}\cup\left\{\left(0,\frac1n\right):n\in\Z\setminus\{0\}\right\}\).`,R`\(\{(x,y,z)\in\R^3:x^2+2y^2-3z^2=1\}\).`,R`\(\{(x,y,z)\in\R^3:|x|+2|y|+3|z|\le1\}\).`], a:[1, 3],
    s:R`(B) is bounded and contains all its limit points \((\frac1m,0)\), \((0,\frac1n)\), \((0,0)\). (D) is a closed ball of a norm. (A) contains the whole line \(y=3\), and (C) contains \((\sqrt{1+3z^2},0,z)\) for every \(z\): both are unbounded.` },
  { t:"msq", q:R`[CSIR NET Dec 2016] Let \(A\) be the following subset of \(\R^2\): \(A=\{(x,y):(x+1)^2+y^2\le1\}\cup\{(x,y):y=x\sin\frac1x,\ x\gt0\}\). Then`,
    o:[R`\(A\) is connected`,R`\(A\) is compact`,R`\(A\) is path connected`,R`\(A\) is bounded`], a:[0, 2],
    s:R`\(x\sin\frac1x\to0\) as \(x\to0^+\), and \((0,0)\) lies on the closed disc centred at \((-1,0)\). So a path runs along the curve into the disc: \(A\) is path connected, hence connected. The curve continues as \(x\to\infty\) (with \(y\to1\)), so \(A\) is unbounded and not compact.` },
  { t:"msq", q:R`[CSIR NET Dec 2015] Let \(S\subset\R^2\) be defined by \(S=\left\{\left(m+\frac1{4^{|p|}},\ n+\frac1{4^{|q|}}\right):m,n,p,q\in\Z\right\}\). Then,`,
    o:[R`\(S\) is discrete in \(\R^2\).`,R`The set of limit points of \(S\) is the set \(\{(m,n):m,n\in\Z\}\).`,R`\(S^c\) is connected but not path connected.`,R`\(S^c\) is path connected.`], a:[3],
    s:R`\(S\) is countable, so its complement is path connected (uncountably many internally disjoint two-segment paths join any two points, and countably many points block only countably many). With \(p=q=0\), \(\Z^2\subset S\), and \((m+4^{-|p|},n+4^{-|q|})\to(m,n)\), so \(S\) is not discrete. Points like \((m,n+4^{-|q|})\notin\Z^2\) are limit points too (let \(|p|\to\infty\)), so (B) fails. Only (D) is correct.` }
];

const Q11 = [
  { t:"mcq", q:R`[CSIR NET Dec 2013] Let \(f_n:[1,2]\to[0,1]\) be given by \(f_n(x)=(2-x)^n\) for all non-negative integers \(n\). Let \(f(x)=\lim_{n\to\infty}f_n(x)\) for \(1\le x\le2\). Then which of the following is true?`,
    o:[R`\(f\) is a continuous function on \([1,2]\).`,R`\(f_n\) converges uniformly to \(f\) on \([1,2]\) as \(n\to\infty\).`,R`\(\lim_{n\to\infty}\int_1^2f_n(x)\,dx=\int_1^2f(x)\,dx\).`,R`For any \(a\in(1,2)\) we have \(\lim_{n\to\infty}f_n'(a)\ne f'(a)\).`], a:2,
    s:R`\(f(1)=1\) and \(f(x)=0\) for \(1\lt x\le2\): discontinuous, so (A) fails and, by the uniform limit theorem, (B) fails. \(\int_1^2(2-x)^n\,dx=\frac1{n+1}\to0=\int_1^2f\). For \(a\in(1,2)\), \(f_n'(a)=-n(2-a)^{n-1}\to0=f'(a)\), so (D) fails.` },
  { t:"mcq", q:R`[CSIR NET June 2013] The power series \(\displaystyle\sum_{n=0}^\infty\frac{[2+(-1)^n]^n}{3^n}x^n\) converges`,
    o:[R`only for \(x=0\)`,R`for all \(x\in\R\)`,R`only for \(-1\lt x\lt1\)`,R`only for \(-1\lt x\le1\)`], a:2,
    s:R`\(|a_n|^{1/n}\) is \(1\) for even \(n\) and \(\frac13\) for odd \(n\), so \(\limsup|a_n|^{1/n}=1\) and \(R=1\). At \(x=\pm1\) the even terms equal \(1\), so the terms do not tend to \(0\) and the series diverges at both end points.` },
  { t:"mcq", q:R`[GATE 2007] It is given that \(\sum_{n=0}^\infty a_nz^n\) converges at \(z=3+4i\). Then the radius of convergence of the power series \(\sum_{n=0}^\infty a_nz^n\) is`,
    o:[R`\(\le5\)`,R`\(\ge5\)`,R`\(\lt5\)`,R`\(\gt5\)`], a:1,
    s:R`If a power series converges at \(z_0\), it converges absolutely for \(|z|\lt|z_0|\) (Abel's lemma). Hence \(R\ge|3+4i|=5\). It can equal 5 (e.g. \(a_n=\frac1{n^2 5^n}\)) or exceed 5 (\(a_n=\frac1{n!}\)), so neither (C) nor (D) is forced.` },
  { t:"mcq", q:R`[GATE 2007] For a positive real number \(p\), let \(\{f_n:n=1,2,\ldots\}\) be a sequence of functions defined on \([0,1]\) by \(f_n(x)=n^{p+1}x\) if \(0\le x\le\frac1n\) and \(f_n(x)=\frac1{x^p}\) if \(\frac1n\lt x\le1\). Let \(f(x)=\lim_{n\to\infty}f_n(x)\), \(x\in[0,1]\). Then, on \([0,1]\),`,
    o:[R`\(f\) is Riemann integrable`,R`the improper integral \(\int_0^1f(x)\,dx\) converges for \(p\ge1\)`,R`the improper integral \(\int_0^1f(x)\,dx\) converges for \(p\lt1\)`,R`\(f_n\) converges uniformly`], a:2,
    s:R`\(f_n(0)=0\), and for fixed \(x\gt0\), \(f_n(x)=x^{-p}\) once \(\frac1n\lt x\). So \(f(0)=0\), \(f(x)=x^{-p}\) on \((0,1]\): unbounded, hence not Riemann integrable and not a uniform limit of the bounded \(f_n\). \(\int_0^1x^{-p}dx\) converges exactly when \(p\lt1\).` },
  { t:"mcq", q:R`\(\displaystyle\lim_{n\to\infty}\int_0^1\frac{n\,x^n}{1+x}\,dx\) equals`,
    o:[R`\(0\)`,R`\(\frac12\)`,R`\(1\)`,R`\(\log2\)`], a:1,
    s:R`Integrate by parts: \(\int_0^1\frac{nx^n}{1+x}dx=\frac n{n+1}\left[\frac12+\int_0^1\frac{x^{n+1}}{(1+x)^2}dx\right]\), and the last integral is at most \(\frac1{n+2}\). So the limit is \(g(1)=\frac12\) for \(g(x)=\frac1{1+x}\). The integrands converge to 0 pointwise on \([0,1)\), yet the integrals do not tend to 0: the mass piles up at \(x=1\).` },
  { t:"mcq", q:R`Consider \(\displaystyle\sum_{n=1}^\infty\frac{x^2}{(1+x^2)^n}\) for \(x\in\R\). Then the series`,
    o:[R`converges uniformly on \(\R\)`,R`converges pointwise on \(\R\) to a continuous function`,R`converges pointwise on \(\R\), but not uniformly`,R`diverges for some \(x\in\R\)`], a:2,
    s:R`For \(x\ne0\) it is geometric with ratio \(\frac1{1+x^2}\lt1\): the sum is \(\frac{x^2}{1+x^2}\cdot\frac{1}{1-\frac1{1+x^2}}=1\). At \(x=0\) every term is \(0\). The limit (1 off 0, 0 at 0) is discontinuous while every partial sum is continuous, so the convergence is not uniform.` },
  { t:"mcq", q:R`\(\displaystyle\lim_{x\to0}\frac{\sin x-x+\frac{x^3}6}{x^5}\) equals`,
    o:[R`\(\frac1{120}\)`,R`\(-\frac1{120}\)`,R`\(\frac16\)`,R`\(0\)`], a:0,
    s:R`Taylor: \(\sin x=x-\frac{x^3}6+\frac{x^5}{120}-\cdots\), so the numerator is \(\frac{x^5}{120}+O(x^7)\).` },
  { t:"mcq", q:R`Let \(f(x)=\frac x2+x^2\sin\frac1x\) for \(x\ne0\) and \(f(0)=0\). Then`,
    o:[R`\(f\) is increasing on some interval \((-\delta,\delta)\)`,R`\(f'(0)=\frac12\), but \(f\) is not monotone on any interval \((-\delta,\delta)\)`,R`\(f\) is not differentiable at \(0\)`,R`\(f'\) is continuous at \(0\)`], a:1,
    s:R`\(f'(0)=\lim_{h\to0}\left(\frac12+h\sin\frac1h\right)=\frac12\). For \(x\ne0\), \(f'(x)=\frac12+2x\sin\frac1x-\cos\frac1x\); at \(x=\frac1{2k\pi}\) this is \(-\frac12\lt0\), at points arbitrarily close to 0. So \(f\) decreases somewhere in every \((-\delta,\delta)\), and \(f'\) is discontinuous at 0. Trap: \(f'(c)\gt0\) at a single point does not make \(f\) increasing near \(c\).` },
  { t:"mcq", q:R`Let \(f(x,y)=\frac{xy}{\sqrt{x^2+y^2}}\) for \((x,y)\ne(0,0)\) and \(f(0,0)=0\). At \((0,0)\),`,
    o:[R`\(f\) is not continuous`,R`both partial derivatives exist, but \(f\) is not differentiable`,R`\(f\) is differentiable`,R`\(f_x(0,0)\) does not exist`], a:1,
    s:R`\(|f|\le\frac12\sqrt{x^2+y^2}\), so \(f\) is continuous. \(f(x,0)=f(0,y)=0\), so \(f_x(0,0)=f_y(0,0)=0\). Differentiability would need \(\frac{f(h,k)}{\sqrt{h^2+k^2}}\to0\), but along \(h=k\) this ratio is \(\frac12\).` },
  { t:"mcq", q:R`Let \(f_n(x)=\frac x{1+nx^2}\), \(x\in\R\). Then`,
    o:[R`\(\{f_n\}\) does not converge uniformly on \(\R\)`,R`\(f_n\to0\) uniformly on \(\R\) and \(f_n'(x)\to0\) for every \(x\)`,R`\(f_n\to0\) uniformly on \(\R\), but \(\lim_{n\to\infty}f_n'(0)=1\)`,R`\(f_n'(x)\to1\) for every \(x\in\R\)`], a:2,
    s:R`\(\sup_\R|f_n|=f_n(\frac1{\sqrt n})=\frac1{2\sqrt n}\to0\). \(f_n'(x)=\frac{1-nx^2}{(1+nx^2)^2}\): it tends to 0 for \(x\ne0\) but \(f_n'(0)=1\) for all \(n\). So the limit of the derivatives is not the derivative of the limit at 0, even though \(f_n\) converges uniformly.` },
  { t:"msq", q:R`[CSIR NET June 2014] Define \(f:\R^2\to\R^2\) by \(f(x,y)=(x+2y+y^2+|xy|,\ 2x+y+x^2+|xy|)\) for \((x,y)\in\R^2\). Then`,
    o:[R`\(f\) is discontinuous at \((0,0)\).`,R`\(f\) is continuous at \((0,0)\) but not differentiable at \((0,0)\).`,R`\(f\) is differentiable at \((0,0)\).`,R`\(f\) is differentiable at \((0,0)\) and the derivative \(Df(0,0)\) is invertible.`], a:[2,3],
    s:R`The nonlinear parts satisfy \(|y^2+|xy||,\ |x^2+|xy||\le\frac32(x^2+y^2)=o(\sqrt{x^2+y^2})\). So \(f\) is differentiable at \((0,0)\) with \(Df(0,0)=\begin{pmatrix}1&2\\2&1\end{pmatrix}\), whose determinant is \(-3\ne0\).` },
  { t:"msq", q:R`[CSIR NET June 2014] Let \(\varphi:\R^2\to\C\) be the map \(\varphi(x,y)=z\), where \(z=x+iy\). Let \(f:\C\to\C\) be the function \(f(z)=z^2\) and \(F=\varphi^{-1}f\varphi\). Which of the following are correct?`,
    o:[R`The linear transformation \(T(x,y)=2\begin{pmatrix}x&-y\\y&x\end{pmatrix}\) represents the derivative of \(F\) at \((x,y)\).`,R`The linear transformation \(T(x,y)=2\begin{pmatrix}x&y\\y&x\end{pmatrix}\) represents the derivative of \(F\) at \((x,y)\).`,R`The linear transformation \(T(z)=2z\) represents the derivative of \(f\) at \(z\in\C\).`,R`The linear transformation \(T(z)=2z\) represents the derivative of \(f\) only at \(0\).`], a:[0,2],
    s:R`\(F(x,y)=(x^2-y^2,\ 2xy)\), with Jacobian \(\begin{pmatrix}2x&-2y\\2y&2x\end{pmatrix}=2\begin{pmatrix}x&-y\\y&x\end{pmatrix}\), the matrix of multiplication by \(2z\). Since \(f'(z)=2z\) everywhere, (C) holds at every \(z\), not only at 0. (B) has the wrong sign pattern (not of Cauchy-Riemann form).` },
  { t:"msq", q:R`[CSIR NET Dec 2013] Let \(f:\R^2\to\R^2\) be given by \(f(x,y)=(x+y,\ xy)\). Then`,
    o:[R`\(f\) is not differentiable at the point \((0,0)\).`,R`The derivative of \(f\) is invertible except on the set \(\{(x,y)\in\R^2\mid x=y\}\).`,R`The inverse image of each point in \(\R^2\) under \(f\) has at most two elements.`,R`\(f\) is surjective.`], a:[1,2],
    s:R`\(f\) is polynomial, so differentiable everywhere, with \(\det Df=\det\begin{pmatrix}1&1\\y&x\end{pmatrix}=x-y\). If \(f(x,y)=(s,p)\), then \(x,y\) are the roots of \(t^2-st+p\): at most two ordered pairs. \((0,1)\) is not attained, since \(t^2+1\) has no real root.` },
  { t:"msq", q:R`Let \(f_n(x)=nx\,e^{-nx}\) for \(x\in[0,\infty)\). Which of the following are true?`,
    o:[R`\(f_n\to0\) pointwise on \([0,\infty)\)`,R`\(f_n\to0\) uniformly on \([0,\infty)\)`,R`\(f_n\to0\) uniformly on \([1,\infty)\)`,R`\(\lim_{n\to\infty}\int_0^\infty f_n(x)\,dx=1\)`], a:[0,2],
    s:R`\(f_n(0)=0\) and \(f_n(x)\to0\) for \(x\gt0\). \(\max f_n=f_n(\frac1n)=\frac1e\), so not uniform on \([0,\infty)\). On \([1,\infty)\), \(f_n\) is decreasing for \(n\ge1\), so \(\sup=ne^{-n}\to0\). \(\int_0^\infty nxe^{-nx}dx=\frac1n\to0\).` },
  { t:"msq", q:R`Let \(f(x)=\displaystyle\sum_{n=1}^\infty\frac{\sin(nx)}{n^3}\), \(x\in\R\). Which of the following are true?`,
    o:[R`The series converges uniformly on \(\R\).`,R`\(f\) is differentiable on \(\R\) and \(f'(x)=\sum_{n=1}^\infty\frac{\cos(nx)}{n^2}\).`,R`\(f'(0)=\frac{\pi^2}6\).`,R`\(f'(0)=\sum_{n=1}^\infty\frac1{n^3}\).`], a:[0,1,2],
    s:R`M-test with \(\frac1{n^3}\). The derived series \(\sum\frac{\cos nx}{n^2}\) converges uniformly (M-test with \(\frac1{n^2}\)), so term-by-term differentiation is valid. Then \(f'(0)=\sum\frac1{n^2}=\frac{\pi^2}6\), not \(\zeta(3)\).` },
  { t:"msq", q:R`Let \(f:[0,2]\to\R\) be differentiable with \(f(0)=0\), \(f(1)=2\), \(f(2)=2\). Which of the following are necessarily true?`,
    o:[R`\(f'(c)=2\) for some \(c\in(0,1)\)`,R`\(f'(c)=0\) for some \(c\in(1,2)\)`,R`\(f'(c)=1\) for some \(c\in(0,2)\)`,R`\(f'(c)=3\) for some \(c\in(0,2)\)`], a:[0,1,2],
    s:R`(A) MVT on \([0,1]\); (B) Rolle on \([1,2]\); (C) Darboux: \(f'\) takes the values 2 and 0, hence also 1. (D) fails for \(f(x)=2x\) on \([0,1]\), \(f(x)=2+2(x-1)(2-x)\) on \([1,2]\): it is differentiable (both pieces have slope 2 at 1) and \(f'\le2\) everywhere.` },
  { t:"msq", q:R`Let \(f(x,y)=(x^2+y^2)\sin\dfrac1{\sqrt{x^2+y^2}}\) for \((x,y)\ne(0,0)\) and \(f(0,0)=0\). Which of the following are true?`,
    o:[R`\(f\) is differentiable at \((0,0)\)`,R`\(f_x\) is continuous at \((0,0)\)`,R`\(f_x(0,0)=0\)`,R`\(f\) is continuously differentiable on \(\R^2\)`], a:[0,2],
    s:R`\(|f(h,k)|\le h^2+k^2=o(\sqrt{h^2+k^2})\), so \(f\) is differentiable at 0 with zero derivative. For \(r=\sqrt{x^2+y^2}\ne0\), \(f_x=2x\sin\frac1r-\frac xr\cos\frac1r\); along \(y=0\), \(x\gt0\) the second term is \(-\cos\frac1x\), which has no limit. So \(f\) is differentiable but not \(C^1\): continuity of partials is sufficient, not necessary.` },
  { t:"msq", q:R`Consider \(\displaystyle\sum_{n=1}^\infty\frac{x^n}n\). Which of the following are true?`,
    o:[R`It converges uniformly on \([-\frac12,\frac12]\).`,R`It converges uniformly on \((-1,1)\).`,R`Its sum is \(-\log(1-x)\) for \(-1\lt x\lt1\).`,R`It converges at \(x=-1\).`], a:[0,2,3],
    s:R`(A) M-test with \(\frac1{n2^n}\). (B) fails: the sum \(-\log(1-x)\) is unbounded on \((-1,1)\) while each partial sum is bounded there. (C) integrate \(\sum x^{n-1}=\frac1{1-x}\) term by term. (D) alternating harmonic series.` },
  { t:"msq", q:R`Consider the equation \(x^3-3x+1=0\). Which of the following are true?`,
    o:[R`It has three distinct real roots.`,R`It has exactly one root in \((0,1)\).`,R`It has a root in \((1,2)\).`,R`It has a root in \((-1,0)\).`], a:[0,1,2],
    s:R`\(p(-2)=-1\), \(p(-1)=3\), \(p(0)=1\), \(p(1)=-1\), \(p(2)=3\): sign changes in \((-2,-1)\), \((0,1)\), \((1,2)\), so three real roots (about \(-1.88,\ 0.35,\ 1.53\)). \(p'=3(x^2-1)\lt0\) on \((-1,1)\), so \(p\) decreases from 3 to \(-1\) there: one root in \((0,1)\) and none in \((-1,0)\) since \(p\gt1\) on \((-1,0)\).` },
  { t:"msq", q:R`Let \(f:(0,\infty)\to\R\) be twice differentiable. Which of the following are necessarily true?`,
    o:[R`If \(f(x)\to0\) as \(x\to\infty\) and \(f''\) is bounded, then \(f'(x)\to0\).`,R`If \(f(x)\to0\) as \(x\to\infty\), then \(f'(x)\to0\).`,R`If \(f'(x)\to0\) as \(x\to\infty\), then \(\lim_{x\to\infty}f(x)\) exists.`,R`If \(f(x)\to L\in\R\) and \(\lim_{x\to\infty}f'(x)\) exists, then \(f'(x)\to0\).`], a:[0,3],
    s:R`(A) Taylor: \(f(x+h)=f(x)+hf'(x)+\frac{h^2}2f''(\xi)\), so \(|f'(x)|\le\frac{|f(x+h)-f(x)|}h+\frac{Mh}2\); let \(x\to\infty\), then \(h\to0\). (B) fails for \(\frac{\sin(x^2)}x\). (C) fails for \(\log x\). (D) if \(f'\to c\ne0\), MVT gives \(|f(x+1)-f(x)|\to|c|\ne0\), contradicting \(f\to L\).` },
];

const WEEKLY = [{
  id:"wt1-algebra", title:"Weekly Test 1 · Abstract Algebra", sid:"alg", date:"10 Oct 2026",
  syllabus:"Sets, Relations & Functions · Groups · Subgroups · Normal Subgroups · Cyclic Groups",
  minutes:45, mcq:{ plus:2, minus:2/3 }, msq:{ plus:2 },
  note:R`\(\Z_n\): additive cyclic group of order \(n\); \(U(n)\): group of units modulo \(n\); \(\F_q\): field with \(q\) elements.`,
  qs:Q
},{
  id:"wt2-algebra", title:"Weekly Test 2 · Abstract Algebra", sid:"alg", date:"17 Oct 2026",
  syllabus:"Classes of 12–16 Oct: Quotient Groups · Homomorphisms & Permutation Groups · Dihedral, Q8 & Sylow · Rings · Ideals & Quotient Rings",
  minutes:60, mcq:{ plus:2, minus:2/3 }, msq:{ plus:2 },
  note:R`\(\Z_n\): integers mod \(n\); \(D_n\): dihedral group of order \(2n\); \(Q_8\): quaternion group; \(\F_q\): field with \(q\) elements. Ring homomorphisms need not send \(1\) to \(1\) unless stated.`,
  qs:Q2
},{
  id:"wt3-group-theory", title:"Weekly Test 3 · Group Theory", sid:"alg", date:"20 Oct 2026",
  syllabus:"CSIR NET syllabus: Groups · Subgroups · Normal & Quotient Groups · Homomorphisms · Cyclic Groups · Permutation Groups · Cayley's Theorem · Class Equation · Sylow Theorems",
  minutes:60, mcq:{ plus:2, minus:2/3 }, msq:{ plus:2 },
  note:R`\(\Z_n\): integers mod \(n\); \(U(n)\): group of units modulo \(n\); \(D_n\): dihedral group of order \(2n\); \(Q_8\): quaternion group; \(Z(G)\): centre of \(G\).`,
  qs:Q3
},{
  id:"wt4-rings-fields", title:"Weekly Test 4 · Rings and Field Theory", sid:"alg", date:"24 Oct 2026",
  syllabus:"CSIR NET syllabus: Rings · Ideals · Prime & Maximal Ideals · Quotient Rings · Ring Homomorphisms · ID, PID, UFD, Euclidean Domains · Polynomial Rings & Irreducibility · Fields, Finite Fields, Field Extensions",
  minutes:60, mcq:{ plus:2, minus:2/3 }, msq:{ plus:2 },
  note:R`Questions are framed on CSIR NET and GATE previous-year patterns. \(\Z_n\): integers mod \(n\); \(\F_q\): field with \(q\) elements; \(\Z[i]\): Gaussian integers; \(N(a+b\sqrt d)=a^2-db^2\). Rings are commutative with \(1\) unless stated.`,
  qs:Q4
},{
  id:"wt5-linear-algebra", title:"Weekly Test 5 · Linear Algebra", sid:"lin", date:"1 Nov 2026",
  syllabus:"Classes of 26–30 Oct: Matrix Theory I–III (special matrices, determinants, adjoint, rank, systems of linear equations) · Vector Spaces I–II (subspaces, span, linear independence, basis and dimension)",
  minutes:60, mcq:{ plus:2, minus:2/3 }, msq:{ plus:2 },
  note:R`Questions are framed on CSIR NET and GATE previous-year patterns. \(\F_q\): field with \(q\) elements; \(P_n\): real polynomials of degree \(\le n\); \(E_{ij}\): matrix unit; \(\operatorname{adj}A\): adjoint (adjugate) of \(A\).`,
  qs:Q5
},{
  id:"wt6-linear-algebra", title:"Weekly Test 6 · Linear Algebra", sid:"lin", date:"7 Nov 2026",
  syllabus:"Classes of 29 Oct – 5 Nov: Vector Spaces III–V (sums, direct sums, quotient spaces, counting over finite fields, bases and dimension) · Diagonalization and the Minimal Polynomial · Inner Product Spaces I–II",
  minutes:60, mcq:{ plus:2, minus:2/3 }, msq:{ plus:2 },
  note:R`12 of the 20 questions are actual CSIR NET / GATE previous-year questions (source in brackets). \(\F_q\): field with \(q\) elements; \(V/W\): quotient space; \(S^\perp\): orthogonal complement; \(J_k(\lambda)\): Jordan block.`,
  qs:Q6
},{
  id:"wt7-linear-algebra", title:"Weekly Test 7 · Linear Algebra", sid:"lin", date:"14 Nov 2026",
  syllabus:"Classes of 6–11 Nov: Orthogonality and Gram–Schmidt (orthonormal bases, orthogonal complements and projections, orthogonal matrices, QR) · Bilinear and Quadratic Forms (definiteness, signature, congruence) · Jordan Canonical Form",
  minutes:60, mcq:{ plus:2, minus:2/3 }, msq:{ plus:2 },
  note:R`11 of the 20 questions are actual CSIR NET / GATE previous-year questions (source in brackets). \(J_k(\lambda)\): Jordan block; \(E_{ij}\): matrix unit; \(\langle A,B\rangle=\operatorname{tr}(A^TB)\): trace inner product.`,
  qs:Q7
},{
  id:"ft1-linear-algebra", title:"Full Test 1 · Linear Algebra", sid:"lin", date:"14 Nov 2026",
  syllabus:"Whole Linear Algebra course (Days 1–11): matrices, determinants and rank · systems of linear equations · vector spaces, sums, quotients and bases · linear maps · eigenvalues and the minimal polynomial · diagonalization · inner products and orthogonality · bilinear and quadratic forms · Jordan canonical form",
  minutes:105, mcq:{ plus:2, minus:2/3 }, msq:{ plus:2 },
  note:R`21 of the 35 questions (60%) are actual CSIR NET / GATE previous-year questions (source in brackets); the other 14 (40%) are standard questions from the Ramanujan Class Linear Algebra book. \(\F_q\): field with \(q\) elements; \(P_n\): real polynomials of degree \(\le n\); \(\operatorname{adj}A\): adjugate; \(J_k(\lambda)\): Jordan block.`,
  qs:Q8
},{
  id:"wt8-real-analysis", title:"Weekly Test 8 · Real Analysis", sid:"ana", date:"21 Nov 2026", opens:"2026-11-21T13:00:00Z", opensLabel:"Saturday 21 Nov, 6:30 PM",
  syllabus:"Classes of 16–20 Nov: Sequences of Real Numbers · Problems on Sequences · Series of Real Numbers · Problems on Series · Metric Spaces",
  minutes:60, mcq:{ plus:2, minus:2/3 }, msq:{ plus:2 },
  note:R`11 of the 20 questions are actual CSIR NET / GATE previous-year questions (source in brackets). \(\R^n\) carries the usual metric unless stated; \(\ell^1\): absolutely summable sequences.`,
  qs:Q9
},{
  id:"wt9-real-analysis", title:"Weekly Test 9 · Real Analysis", sid:"ana", date:"28 Nov 2026",
  syllabus:"Classes of 23–27 Nov: Sequences of Real Numbers · Series of Real Numbers · Metric Spaces (completeness, compactness, connectedness)",
  minutes:60, mcq:{ plus:2, minus:2/3 }, msq:{ plus:2 },
  note:R`10 of the 20 questions are actual CSIR NET previous-year questions (source in brackets). \(\R^n\) carries the usual metric unless stated; \(C[0,1]\): continuous real functions on \([0,1]\).`,
  qs:Q10
}, {
  id:"wt10-real-analysis", title:"Weekly Test 10 · Real Analysis", sid:"ana", date:"5 Dec 2026",
  syllabus:"Classes of 30 Nov–2 Dec: Differentiable Functions · Problems on Differentiability (MVT, roots, fixed points, Taylor) · Sequences and Series of Functions",
  minutes:60, mcq:{ plus:2, minus:2/3 }, msq:{ plus:2 },
  note:R`7 of the 20 questions are actual CSIR NET / GATE previous-year questions (source in brackets); the rest are exam-pattern questions. \(\R^n\) carries the usual metric unless stated.`,
  qs:Q11
}];
const KEYS=["A","B","C","D"];
const base=()=>WEEKLY.find(t=>t.id===W.test)||WEEKLY[WEEKLY.length-1];
const T=()=>{ const b=base(); return W.qs&&W.qsFor===b.id?{ ...b, qs:W.qs }:b; };
const maxOf=t=>t.qs.reduce((s,q)=>s+(q.t==="msq"?t.msq.plus:t.mcq.plus),0);
const nA=t=>t.qs.filter(q=>q.t!=="msq").length;
const fmt=sec=>{ sec=Math.max(0,Math.round(sec)); const h=Math.floor(sec/3600), m=Math.floor(sec%3600/60), s=sec%60; return (h?h+":":"")+String(m).padStart(2,"0")+":"+String(s).padStart(2,"0"); };
const fs2=n=>String(Math.round(n*100)/100);
const W={ test:null, phase:"start", ans:[], mk:[], cur:0, start:0, end:0, confirming:false, msg:"", tab:"test", rows:null, unsub:null, rowsFor:null };
let tick=null;
const uid=()=>{ try{ const u=app.auth&&app.auth.current(); return u?u.uid:null; }catch(e){ return null; } };
const saveKey=()=>"rc-wt-"+(app.session&&app.session.u)+"-"+T().id;

function answered(k){ const a=W.ans[k]; return T().qs[k].t==="msq"?a.length>0:a!==null; }
function status(k){ const q=T().qs[k], a=W.ans[k]; if(!answered(k)) return "skip"; return (q.t==="msq"?sameSet(a,q.a):a===q.a)?"ok":"bad"; }
function marks(k){ const t=T(), st=status(k), msq=t.qs[k].t==="msq"; return st==="ok"?(msq?t.msq.plus:t.mcq.plus):st==="bad"?(msq?0:-t.mcq.minus):0; }
function grade(){ let c=0,w=0,A=0,B=0; T().qs.forEach((q,k)=>{ const st=status(k); if(st==="ok")c++; if(st==="bad")w++; if(q.t==="msq")B+=marks(k); else A+=marks(k); }); return { correct:c, wrong:w, skipped:T().qs.length-c-w, secA:A, secB:B, score:A+B }; }
const notOpen=t=>!!t.opens&&Date.now()<Date.parse(t.opens)&&!(app.session&&app.session.admin);
const remaining=()=>T().minutes*60-(Date.now()-W.start)/1000;

function listen(){
  const t=T(); if(W.rowsFor===t.id||!app.db) return;
  if(W.unsub) try{ W.unsub(); }catch(e){}
  W.rows=null; W.rowsFor=t.id;
  W.unsub=app.db.collection("results/"+t.id+"/entries").limit(500).onSnapshot(s=>{
    W.rows=s.docs.map(d=>({ id:d.id, ...d.data() })).sort((a,b)=>(b.score-a.score)||(a.timeSec-b.timeSec));
    if(ui.view==="weekly"&&(W.tab==="rank"||W.phase!=="test")) draw();
  },()=>{ W.rows=W.rows||[]; if(ui.view==="weekly") draw(); });
}

function vWeekly(){
  if(!W.test){
    W.test=WEEKLY[WEEKLY.length-1].id;
    const saved=store.get(saveKey(),null);
    if(saved&&saved.start&&Date.now()-saved.start<T().minutes*60000){ Object.assign(W,{ phase:"test", ans:saved.ans, mk:saved.mk, start:saved.start, cur:saved.cur||0, qs:saved.ord?shuffleQs(base().qs,saved.ord):null, qsFor:base().id }); startTick(); }
  }
  listen();
  return `<div id="wk" style="display:flex;flex-direction:column;gap:18px">${body()}</div>`;
}
function body(){
  const t=T();
  const tabs=`<div class="wk-tabs" role="tablist">
    <button role="tab" data-wtab="test" aria-selected="${W.tab==="test"}">Test</button>
    <button role="tab" data-wtab="rank" aria-selected="${W.tab==="rank"}">Rank list</button></div>`;
  const pick=WEEKLY.length>1&&W.phase!=="test"?`<div class="parts" style="margin-top:10px">${WEEKLY.map((x,i)=>`<button class="btn ${x.id===t.id?"primary":"ghost"} sm" data-wtest="${x.id}">${esc(x.title.split(" · ")[0])}</button>`).join("")}</div>`:"";
  const head=`<div class="wk-head"><div><p class="eyebrow" style="color:var(--gold-ink)">Ramanujan Class, Namakkal · ${esc(t.date)}</p><h2 style="font-family:var(--f-display);font-weight:400;margin:4px 0 0">${esc(t.title)}</h2>${pick}</div>${W.phase==="test"?"":tabs}</div>`;
  if(W.tab==="rank"&&W.phase!=="test") return head+rankHTML();
  return head+(W.phase==="start"?startHTML():W.phase==="test"?testHTML():resultHTML());
}
function startHTML(){
  const t=T(), a=nA(t), b=t.qs.length-a, mine=W.rows&&W.rows.find(r=>r.id===uid());
  return `<div class="wk-grid2">
    <div class="panel">
      <h3 style="margin:0 0 4px">${esc(t.syllabus)}</h3>
      <ul class="wk-facts"><li><b>${t.qs.length}</b><span>Questions</span></li><li><b>${t.minutes} min</b><span>Time</span></li><li><b>${maxOf(t)}</b><span>Maximum marks</span></li></ul>
      <div class="wk-sec"><b>Section A · MCQ · Q1–Q${a}</b><span>Exactly one option is correct. +${t.mcq.plus} each, −${fs2(t.mcq.minus)} for a wrong answer.</span></div>
      <div class="wk-sec"><b>Section B · MSQ · Q${a+1}–Q${a+b}</b><span>One or more options are correct. +${t.msq.plus} only for the exact set of correct options. No negative marks.</span></div>
      <p class="hint mjx" style="margin-top:12px">${t.note}</p>
    </div>
    <div class="panel" style="display:flex;flex-direction:column;gap:12px;justify-content:center">
      <p style="margin:0">Taking the test as <b>${esc(app.session.name)}</b>.</p>
      <p class="hint" style="margin:0">${app.session.admin?"Teacher preview: your score is not added to the rank list.":mine?`Your best so far: <b>${fs2(mine.score)} / ${maxOf(t)}</b>. Only your best attempt counts.`:"Your score goes on the batch rank list. Only your best attempt counts."}</p>
      <p class="hint" style="margin:0">The timer keeps running if you leave this page, so finish in one sitting.</p>
      ${notOpen(t)?`<button class="btn primary" disabled>Opens ${esc(t.opensLabel||new Date(t.opens).toLocaleString())}</button><p class="hint" style="margin:0">The test can be started from then on.</p>`:`${t.opens&&app.session.admin&&Date.now()<Date.parse(t.opens)?`<p class="hint" style="margin:0">Students can start it from ${esc(t.opensLabel||t.opens)}.</p>`:""}<button class="btn primary" data-wgo="begin">Start test</button>`}
    </div></div>`;
}
function palBtn(k){ return `<button data-wq="${k}" class="${answered(k)?"ans":""} ${W.mk[k]?"mk":""} ${k===W.cur?"cur":""}" aria-label="Question ${k+1}">${k+1}</button>`; }
function testHTML(){
  const t=T(), i=W.cur, q=t.qs[i], msq=q.t==="msq", a=nA(t);
  const sel=k=>msq?W.ans[i].includes(k):W.ans[i]===k;
  const done=t.qs.filter((_,k)=>answered(k)).length;
  return `<div class="wk-test">
    <div class="panel">
      <div class="wk-qmeta"><span class="hint">Section ${msq?"B":"A"} · Question ${i+1} of ${t.qs.length}</span><b class="wk-mtimer" id="wkTimer2">${fmt(remaining())}</b><span class="pill ${msq?"gold":"blue"}">${msq?"MSQ · select all that apply":"MCQ · one correct"}</span></div>
      <p class="wk-q mjx">${q.q}</p>
      <p class="hint">${msq?`+${t.msq.plus} only for the exact set · no negative marks`:`+${t.mcq.plus} if correct · −${fs2(t.mcq.minus)} if wrong`}</p>
      <div class="wk-opts ${q.t}">${q.o.map((o,k)=>`<button class="wk-opt" data-wk="${k}" aria-pressed="${sel(k)}"><span class="key">${KEYS[k]}</span><span class="val mjx">${o}</span></button>`).join("")}</div>
      <div class="wk-nav">
        <div><button class="btn ghost sm" data-wgo="clear" ${answered(i)?"":"disabled"}>Clear answer</button> <button class="btn ghost sm" data-wgo="mark">${W.mk[i]?"Unmark":"Mark for review"}</button></div>
        <div><button class="btn ghost" data-wgo="prev" ${i===0?"disabled":""}>Previous</button> <button class="btn primary" data-wgo="next">${i===t.qs.length-1?"Review &amp; submit":"Save &amp; next"}</button></div>
      </div>
    </div>
    <aside class="wk-side">
      <div class="panel"><div class="hint">Time left</div><div class="wk-timer" id="wkTimer">${fmt(remaining())}</div></div>
      <div class="panel">
        <div class="hint">Answer sheet · ${done}/${t.qs.length} answered</div>
        <div class="wk-pal-sec">Section A · MCQ</div><div class="wk-pal">${t.qs.slice(0,a).map((_,k)=>palBtn(k)).join("")}</div>
        <div class="wk-pal-sec">Section B · MSQ</div><div class="wk-pal">${t.qs.slice(a).map((_,k)=>palBtn(k+a)).join("")}</div>
      </div>
      ${W.confirming?`<div class="wk-confirm"><span>Submit now? ${t.qs.length-done} unanswered, ${W.mk.filter(Boolean).length} marked for review.</span><div><button class="btn primary sm" data-wgo="submit">Submit test</button> <button class="btn ghost sm" data-wgo="keep">Keep working</button></div></div>`
        :`<button class="btn ghost" data-wgo="confirm">Submit test</button>`}
    </aside></div>`;
}
function ansText(k,a){ const q=T().qs[k]; if(q.t==="msq") return a.length?a.map(x=>KEYS[x]).join(", "):"—"; return a===null?"—":KEYS[a]+". "+q.o[a]; }
function resultHTML(){
  const t=T(), g=grade(), secs=(W.end-W.start)/1000, a=nA(t);
  const maxA=a*t.mcq.plus, maxB=(t.qs.length-a)*t.msq.plus;
  return `<div class="panel">
    <div class="wk-score"><div><div class="hint">${esc(app.session.name)}</div><div class="wk-big">${fs2(g.score)}<small> / ${maxOf(t)}</small></div></div>
      <div class="wk-tally"><div><b style="color:var(--ok)">${g.correct}</b>Correct</div><div><b style="color:var(--bad)">${g.wrong}</b>Wrong</div><div><b>${g.skipped}</b>Skipped</div><div><b>${fmt(secs)}</b>Time taken</div></div></div>
    <div class="wk-split"><div>Section A (MCQ)<b>${fs2(g.secA)} / ${maxA}</b></div><div>Section B (MSQ)<b>${fs2(g.secB)} / ${maxB}</b></div></div>
    <p class="hint" id="wkMsg" style="margin-top:12px">${esc(W.msg)}</p>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px"><button class="btn primary" data-wtab="rank">See rank list</button><button class="btn ghost" data-wgo="again">Retake test</button></div>
  </div>
  <h3 style="font-family:var(--f-display);font-weight:400;margin:6px 0 0">Answers and solutions</h3>
  <div style="display:flex;flex-direction:column;gap:12px">${t.qs.map((q,k)=>{ const st=status(k), m=marks(k);
    return `<div class="wk-rv ${st}"><p class="mjx" style="margin:0"><b>Q${k+1}.</b> ${q.q}</p>
      <div class="wk-row"><span class="pill ${st==="ok"?"ok":st==="bad"?"bad":""}">${m>0?"+"+fs2(m):m<0?"−"+fs2(-m):"0"}</span>
      <span>Your answer: <span class="mjx">${ansText(k,W.ans[k])}</span></span>
      <span>Correct: <span class="mjx">${q.t==="msq"?q.a.map(x=>KEYS[x]).join(", "):KEYS[q.a]+". "+q.o[q.a]}</span></span></div>
      <p class="hint mjx" style="margin:8px 0 0">${q.s}</p></div>`; }).join("")}</div>`;
}
function rankHTML(){
  const t=T(), me=uid(); let b;
  if(W.rows===null) b=`<p class="hint" style="padding:24px;text-align:center">Loading the rank list…</p>`;
  else if(!W.rows.length) b=`<p class="hint" style="padding:24px;text-align:center"><b style="color:var(--ink)">No attempts yet.</b> The first student to submit will appear here, ranked by marks and then by time.</p>`;
  else b=`<div class="tblwrap"><table><thead><tr><th>Rank</th><th>Name</th><th style="text-align:right">Marks</th><th style="text-align:right">Sec A</th><th style="text-align:right">Sec B</th><th style="text-align:right">Time</th></tr></thead><tbody>
    ${W.rows.map((r,k)=>`<tr ${r.id===me?'style="background:var(--gold-soft)"':""}><td><b>${k+1}</b></td><td>${esc(r.name||"Student")}${r.id===me?' <span class="pill gold">you</span>':""}</td><td style="text-align:right">${fs2(r.score)}</td><td style="text-align:right">${fs2(r.secA||0)}</td><td style="text-align:right">${fs2(r.secB||0)}</td><td style="text-align:right">${fmt(r.timeSec)}</td></tr>`).join("")}</tbody></table></div>`;
  return `<div class="panel"><div class="panel-head"><h3>Rank list · ${esc(t.title)}</h3><span class="hint">${W.rows&&W.rows.length?W.rows.length+(W.rows.length===1?" student":" students")+" · best attempt each":"Ties broken by shorter time"}</span></div>${b}</div>
    ${W.phase==="start"?`<div><button class="btn ghost" data-wtab="test">Back to the test</button></div>`:""}`;
}

function draw(){ const el=$("#wk"); if(!el) return; el.innerHTML=body(); bind(el); typeset(el); }
function persist(){ if(W.phase==="test") store.set(saveKey(),{ start:W.start, ans:W.ans, mk:W.mk, cur:W.cur, ord:W.qs?qsOrder(W.qs):null }); }
function startTick(){ clearInterval(tick); tick=setInterval(()=>{
  if(W.phase!=="test"){ clearInterval(tick); return; }
  const r=remaining(); ["#wkTimer","#wkTimer2"].forEach(sel=>{ const el=$(sel); if(el){ el.textContent=fmt(r); el.classList.toggle("low",r<300); } });
  if(r<=0) submit();
},500); }
function begin(){
  const b=base(); W.qs=shuffleQs(b.qs); W.qsFor=b.id;
  const t=T(); Object.assign(W,{ phase:"test", ans:t.qs.map(q=>q.t==="msq"?[]:null), mk:t.qs.map(()=>false), cur:0, confirming:false, start:Date.now() });
  persist(); startTick(); draw(); window.scrollTo(0,0);
}
async function submit(){
  if(W.phase!=="test") return;
  clearInterval(tick);
  const t=T(); W.end=Math.min(Date.now(),W.start+t.minutes*60000); W.phase="result"; store.del(saveKey());
  W.msg=app.session.admin?"Teacher preview: not added to the rank list.":"Saving to the rank list…";
  if(ui.view==="weekly"){ draw(); window.scrollTo(0,0); }
  if(app.session.admin) return;
  const g=grade(), id=uid(); if(!id){ setMsg("You're signed out, so this score wasn't saved."); return; }
  const rec={ name:String(app.session.name||"Student").slice(0,60), score:Math.round(g.score*100)/100, secA:Math.round(g.secA*100)/100, secB:g.secB,
    correct:g.correct, wrong:g.wrong, timeSec:Math.round((W.end-W.start)/1000), at:new Date().toISOString() };
  try{
    const ref=app.db.doc("results/"+t.id+"/entries/"+id), prev=await ref.get(), p=prev.exists?prev.data():null;
    const attempts=(p&&p.attempts||0)+1;
    const better=!p||rec.score>p.score||(rec.score===p.score&&rec.timeSec<p.timeSec);
    if(better){ await ref.set({ ...rec, attempts }); setMsg(p?"New personal best, saved to the rank list.":"Saved to the rank list."); }
    else { await ref.set({ ...p, name:rec.name, attempts }); setMsg(`Your best of ${fs2(p.score)} stays on the rank list.`); }
  }catch(e){ setMsg("Couldn't reach the rank list just now. Your score above is still correct."); }
}
function setMsg(m){ W.msg=m; const el=$("#wkMsg"); if(el) el.textContent=m; }
function bind(el){
  el.querySelectorAll("[data-wtest]").forEach(b=>b.addEventListener("click",()=>{ if(W.test===b.dataset.wtest) return; Object.assign(W,{ test:b.dataset.wtest, phase:"start", qs:null, qsFor:null, msg:"" }); listen(); draw(); }));
  el.querySelectorAll("[data-wtab]").forEach(b=>b.addEventListener("click",()=>{ W.tab=b.dataset.wtab; draw(); }));
  el.querySelectorAll("[data-wq]").forEach(b=>b.addEventListener("click",()=>{ W.cur=+b.dataset.wq; persist(); draw(); }));
  el.querySelectorAll("[data-wk]").forEach(b=>b.addEventListener("click",()=>{
    const k=+b.dataset.wk, i=W.cur;
    if(T().qs[i].t==="msq"){ const a=W.ans[i]; W.ans[i]=a.includes(k)?a.filter(x=>x!==k):[...a,k].sort(); } else W.ans[i]=k;
    persist(); draw();
  }));
  el.querySelectorAll("[data-wgo]").forEach(b=>b.addEventListener("click",()=>{
    const a=b.dataset.wgo, i=W.cur, n=T().qs.length;
    if(a==="begin"){ if(notOpen(T())) return; return begin(); }
    if(a==="submit") return submit();
    if(a==="again"){ W.phase="start"; W.tab="test"; }
    if(a==="clear") W.ans[i]=T().qs[i].t==="msq"?[]:null;
    if(a==="mark") W.mk[i]=!W.mk[i];
    if(a==="prev") W.cur--;
    if(a==="next"){ if(i<n-1) W.cur++; else W.confirming=true; }
    if(a==="confirm") W.confirming=true;
    if(a==="keep") W.confirming=false;
    persist(); draw();
  }));
}
window.vWeekly=vWeekly;
window.bindWeekly=()=>{ const el=$("#wk"); if(el){ bind(el); typeset(el); } };
window.weeklyTests=()=>WEEKLY.map(t=>({ id:t.id, sid:t.sid, max:maxOf(t), title:t.title, short:t.title.split(" · ")[0].replace(/^Weekly Test /,"WT").replace(/^Full Test /,"FT") }));
window.weeklyTitle=()=>WEEKLY[WEEKLY.length-1].title;
window.weeklyFacts=()=>{ const t=WEEKLY[WEEKLY.length-1]; return `${t.qs.length} questions · ${t.minutes} minutes · ${maxOf(t)} marks · MCQ + MSQ · batch rank list`; };
})();
