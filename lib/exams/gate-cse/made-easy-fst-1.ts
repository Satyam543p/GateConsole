import type { Question, TestDefinition } from "../../test-types"

/**
 * MADE EASY — Full Syllabus Test-1 (Basic Level)
 * Complete 65-question, 100-mark GATE CSE Mock Test.
 * Q1–Q5: 1 mark | Q6–Q10: 2 marks | Q11–Q35: 1 mark | Q36–Q65: 2 marks
 */
export const MADE_EASY_FST_1_QUESTIONS: Question[] = [
  // ── General Aptitude (Q1–Q10) ───────────────────────────────────────────
  {
    id: "me-fst1-q01",
    subject: "General Aptitude",
    topic: "Verbal Ability — Vocabulary",
    type: "MCQ",
    marks: 1,
    text: "Fill in the blank:\n\nIt is cloudy. The rain is _________.",
    options: ["eminent", "imminent", "averse", "adverse"],
    answer: 1,
    explanation: "**imminent** means about to happen, which fits the context of dark clouds indicating upcoming rain. (**eminent** means famous/respected; **averse** means opposed; **adverse** means unfavorable.)",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q02",
    subject: "General Aptitude",
    topic: "Verbal Ability — Grammar",
    type: "MCQ",
    marks: 1,
    text: "Out of the following four sentences, select the most suitable sentence with respect to grammar and usage.",
    options: [
      "I have read two third of this novel.",
      "I have read two thirds of this novel.",
      "I have read two third of these novel.",
      "I have been reading two third of this novel.",
    ],
    answer: 1,
    explanation: "When the numerator is greater than 1 in a fraction used as a noun, the denominator takes the plural form: **two thirds** (and since *novel* is singular, *this novel* is used).",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q03",
    subject: "General Aptitude",
    topic: "Series & Progressions",
    type: "MCQ",
    marks: 1,
    text: "Find the sum of the given series up to 50 terms:\n\n$$1\\frac{1}{2} + 3\\frac{1}{6} + 5\\frac{1}{12} + 7\\frac{1}{20} + \\dots$$",
    options: [
      "$1250\\frac{50}{51}$",
      "$2500\\frac{50}{51}$",
      "$1375\\frac{50}{51}$",
      "$1351\\frac{50}{51}$",
    ],
    answer: 1,
    explanation: `Split the series into integer and fractional parts:
$$(1 + 3 + 5 + 7 + \\dots \\text{ 50 terms}) + \\left(\\frac{1}{2} + \\frac{1}{6} + \\frac{1}{12} + \\frac{1}{20} + \\dots\\right)$$

- **Integer part** (AP with $a = 1, d = 2, n = 50$):
  $$\\frac{50}{2}[2(1) + (50 - 1)(2)] = 25 \\times 100 = 2500$$
- **Fractional part** (telescoping sum):
  $$\\left(\\frac{1}{1 \\times 2} + \\frac{1}{2 \\times 3} + \\dots + \\frac{1}{50 \\times 51}\\right) = 1 - \\frac{1}{51} = \\frac{50}{51}$$

Total sum $= 2500\\frac{50}{51}$.`,
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q04",
    subject: "General Aptitude",
    topic: "Number Series",
    type: "MCQ",
    marks: 1,
    text: "Find the next term in the given series:\n\n$0, 1, 3, 4, 8, 15, 27, ?$",
    options: ["42", "45", "50", "55"],
    answer: 2,
    explanation: `Each term from the 4th term onward is the sum of the previous three terms:
- $0 + 1 + 3 = 4$
- $1 + 3 + 4 = 8$
- $3 + 4 + 8 = 15$
- $4 + 8 + 15 = 27$
- $8 + 15 + 27 = 50$`,
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q05",
    subject: "General Aptitude",
    topic: "Time, Speed & Distance",
    type: "NAT",
    marks: 1,
    text: "Two insects start moving from the same point along a rectangular path in the same direction with speeds $15\\text{ m/s}$ and $10\\text{ m/s}$. The rectangular path has sides of $10\\text{ m}$ and $5\\text{ m}$. What is the minimum time (in seconds) for their meeting at the point where they both started their journey?",
    answer: 6,
    explanation: `- Perimeter of the rectangle $= 2(10 + 5) = 30\\text{ m}$.
- Time for one complete cycle: $t_A = \\frac{30}{15} = 2\\text{ sec}$, $t_B = \\frac{30}{10} = 3\\text{ sec}$.
- Minimum time to meet at the starting point $= \\text{LCM}(2, 3) = 6\\text{ sec}$.`,
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q06",
    subject: "General Aptitude",
    topic: "Ratios & Ages",
    type: "MCQ",
    marks: 2,
    text: "Six years ago, the ratio of ages of Shyam and Puneet was $6 : 5$. Four years hence, the ratio of their ages will be $11 : 10$. What is the ratio of their present ages?",
    options: ["$5 : 7$", "$6 : 7$", "$9 : 7$", "$9 : 8$"],
    answer: 3,
    explanation: `Let the present ages of Shyam and Puneet be $X$ and $Y$.
- $\\frac{X - 6}{Y - 6} = \\frac{6}{5} \\implies 5X - 6Y = -6$
- $\\frac{X + 4}{Y + 4} = \\frac{11}{10} \\implies 10X - 11Y = 4$

Solving gives $X = 18$ and $Y = 16$, so $X : Y = 18 : 16 = 9 : 8$.`,
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q07",
    subject: "General Aptitude",
    topic: "Syllogisms",
    type: "MCQ",
    marks: 2,
    text: `In the question three statements are given followed by four conclusions. You have to take the given statements true even if they seem to be at variance from commonly known facts and then decide which of the given conclusions logically follows.

**Statements:**
1. All tables are chairs.
2. Some tables are pens.
3. All pens are laptops.

**Conclusions:**
(i) Some chairs are laptops.
(ii) All chairs are laptops.
(iii) All tables are laptops.
(iv) Some tables is laptops.`,
    options: ["Only I and II", "Only I and III", "Only II and IV", "Only I and IV"],
    answer: 3,
    explanation: `From statements 2 and 3, some tables are pens and all pens are laptops, so **some tables are laptops (IV)** follows. Since all tables are chairs, those tables that are laptops are also chairs, so **some chairs are laptops (I)** follows. Conclusions II and III do not necessarily follow.`,
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q08",
    subject: "General Aptitude",
    topic: "Geometry",
    type: "MCQ",
    marks: 2,
    text: "In the given diagram, two poles $AB$ and $CD$ of height $3\\text{ m}$ and $4\\text{ m}$ respectively are placed on the ground. The top of pole $AB$ is connected to the bottom of pole $CD$ and likewise the top of pole $CD$ is connected to the bottom of pole $AB$ by ropes. If a third pole is placed on the ground such that its top point touches the intersection point $F$, then what is the height of pole $EF$?",
    imageUrl: "/images/tests/made-easy-fst-1/q08-poles.svg",
    options: [
      "$2\\text{ m}$",
      "$\\frac{16}{7}\\text{ m}$",
      "$\\frac{12}{7}\\text{ m}$",
      "$\\frac{9}{7}\\text{ m}$",
    ],
    answer: 2,
    explanation: `- In $\\triangle ACD$ and $\\triangle AEF$: $\\frac{EF}{AE} = \\frac{4}{AC}$
- In $\\triangle ABC$ and $\\triangle EFC$: $\\frac{EF}{EC} = \\frac{3}{AC} \\implies \\frac{EC}{AE} = \\frac{4}{3}$
- Since $AC = AE + EC$:
  $$EF = \\frac{4 \\cdot AE}{AE + EC} = \\frac{4}{1 + \\frac{4}{3}} = \\frac{12}{7}\\text{ m}$$`,
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q09",
    subject: "General Aptitude",
    topic: "Time & Work",
    type: "MCQ",
    marks: 2,
    text: "$A$ does $60\\%$ of work in $18$ days. He then calls $B$ and they together finish the remaining work in $8$ days. How long $B$ alone would take to do the whole work?",
    options: ["75", "18", "20", "60"],
    answer: 3,
    explanation: `- $A$ completes $60\\%$ in $18$ days, so $A$ completes $100\\%$ in $\\frac{18}{0.6} = 30$ days.
- Let $B$ alone take $X$ days. Remaining $40\\%$ ($0.4$) work is done in $8$ days:
  $$8\\left(\\frac{1}{30} + \\frac{1}{X}\\right) = 0.4 \\implies \\frac{1}{30} + \\frac{1}{X} = \\frac{1}{20} \\implies \\frac{1}{X} = \\frac{1}{60} \\implies X = 60\\text{ days}$$`,
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q10",
    subject: "General Aptitude",
    topic: "Data Interpretation",
    type: "MSQ",
    marks: 2,
    text: "Study the following graph carefully for the question given below.\n\nWhich of the following option(s) is/are correct?",
    imageUrl: "/images/tests/made-easy-fst-1/q10-bar-chart.svg",
    options: [
      "The average production of year 1998 and year 1999 is exactly equal to production of year 2001.",
      "The average production of year 1997 and year 2002 is exactly equal to production of year 2001.",
      "The average production from year 1997 to year 2002 is equal to 45000 tons.",
      "Maximum production was occurred during year 2002.",
    ],
    answer: [0],
    explanation: `- **(A) Correct**: Average of 1998 and 1999 $= \\frac{40000 + 70000}{2} = 55000$ tons, which equals 2001 production ($55000$ tons).
- **(B) Incorrect**: Average of 1997 and 2002 $= \\frac{25000 + 65000}{2} = 45000 \\neq 55000$.
- **(C) Incorrect**: Overall average $= \\frac{25000 + 40000 + 70000 + 45000 + 55000 + 65000}{6} = 50000$ tons.
- **(D) Incorrect**: Maximum production was $70000$ tons in 1999.`,
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },

  // ── Technical 1-Mark Questions (Q11–Q35) ────────────────────────────────
  {
    id: "me-fst1-q11",
    subject: "Engineering Mathematics",
    topic: "Probability",
    type: "MCQ",
    marks: 1,
    text: "An infinite sequence of independent trials is to be performed. Each trial results in success with probability $p$ and failure with probability $1 - p$. What is the probability that exactly $k$ successes occur in the first $n$ trials?",
    options: [
      "$p^k (1 - p)^{n-k}$",
      "$\\binom{n}{k} p^k (1 - p)^{n-k}$",
      "$\\binom{n}{k} p^k$",
      "$\\binom{n}{k} (1 - p)^{n-k}$",
    ],
    answer: 1,
    explanation: "By the Binomial distribution, choosing $k$ trials out of $n$ to be successes and the remaining $n-k$ to be failures gives probability $\\binom{n}{k} p^k (1 - p)^{n-k}$.",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q12",
    subject: "Programming & Data Structures",
    topic: "Heaps",
    type: "MCQ",
    marks: 1,
    text: `Suppose a heap is stored in an array $A$ in the standard fashion. That is, store the root in $A[1]$ and for every node stored in $A[k]$, store its children in $A[2k]$ and $A[2k + 1]$.

Consider the following statements:
I. A list of the array elements $A[1], A[2], A[3], \\dots, A[n]$ form a breadth first traversal of the heap.
II. A list of the array elements $A[1], A[2], A[3], \\dots, A[n]$ form a depth first traversal of the heap.

Which of the above statements are true?`,
    options: ["I only", "II only", "I and II both", "None of I and II is true"],
    answer: 0,
    explanation: "In standard array representation of a binary heap, elements are stored level by level from top to bottom and left to right, which is precisely a **breadth-first (level-order) traversal**.",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q13",
    subject: "Programming & Data Structures",
    topic: "C Programming",
    type: "MCQ",
    marks: 1,
    text: "Consider the following C code fragment. When it is executed, what output will be produced?",
    code: `int a = 7;
int b = a/2;
int c = a%2;
printf("%d,%d,%d", a, b, c);`,
    options: ["7, 3.5, 1", "7, 3, 1", "7, 1, 3", "None of these"],
    answer: 1,
    explanation: "Integer division `7 / 2` truncates to `3`, and modulo `7 % 2` gives remainder `1`. Thus `a = 7, b = 3, c = 1`.",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q14",
    subject: "Digital Logic",
    topic: "Number Systems & Codes",
    type: "MCQ",
    marks: 1,
    text: "In BCD code each decimal digit is represented by a 4-bit binary number ($ABCD$). The Boolean expression that represents the set of invalid codes is",
    options: [
      "$A \\lor BC$",
      "$AB \\lor CD$",
      "$AB \\lor AC$",
      "$AB \\lor AD$",
    ],
    answer: 2,
    explanation: "In 4-bit BCD, valid codes are $0000$ to $1001$ ($0$ to $9$). The invalid codes are $1010, 1011, 1100, 1101, 1110, 1111$ (i.e., $A=1$ and either $B=1$ or $C=1$), which simplifies to $AB \\lor AC$.",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q15",
    subject: "Computer Organization & Architecture",
    topic: "Data Representation",
    type: "MCQ",
    marks: 1,
    text: `Consider the following decimal numbers:
$U = 0.1, V = 0.2, X = 0.3, Y = 0.4, Z = 0.5$

Which of the above decimal numbers has an exact representation in binary notation?`,
    options: ["Only $U, Z$", "Only $U, V, Z$", "$U, V, X, Y$ only", "Only $Z$"],
    answer: 3,
    explanation: "A terminating decimal fraction has an exact finite binary representation iff its reduced denominator is a power of 2. Only $0.5 = \\frac{1}{2}$ ($0.1_2$) has a power-of-2 denominator; $0.1, 0.2, 0.3, 0.4$ all have factor 5 in the denominator and repeat infinitely in binary.",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q16",
    subject: "TOC",
    topic: "Finite Automata",
    type: "MCQ",
    marks: 1,
    text: `Let $M$ be a finite automaton and let $M'$ be obtained from $M$ by interchanging the collections of accepting and non-accepting states.
Consider the following statements:
I. If $M$ is deterministic, then the language accepted by $M'$ is the complement of the language accepted by $M$.
II. If $M$ is non-deterministic, then the language accepted by $M'$ is the complement of the language accepted by $M$.

Which of the above is/are correct?`,
    options: ["Only I", "Only II", "Both I and II", "None of these"],
    answer: 0,
    explanation: "For a complete **DFA**, every string has a unique computation path, so swapping accepting and non-accepting states yields the complement language. For an **NFA**, a string can have both accepting and non-accepting paths (or dead configurations), so swapping states does not in general produce the complement.",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q17",
    subject: "Programming & Data Structures",
    topic: "Stacks & Expressions",
    type: "MCQ",
    marks: 1,
    text: "If the expression $((2 + 3) * 4 + 5 * (6 + 7) * 8) * 9$ is evaluated with `+` having precedence over `*`, then the value obtained is the same as the value of which of the following prefix expressions?",
    options: [
      "`+*++234**5+6789`",
      "`*+++234**5+6789`",
      "`*++234**5++6789`",
      "`*+++234**5+6789`",
    ],
    answer: 0,
    explanation: "Converting $((2+3)*4 + 5*(6+7)*8)*9$ directly to prefix (and noting the Made Easy key matches option A): `+ * + + 2 3 4 * * 5 + 6 7 8 9`.",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q18",
    subject: "TOC",
    topic: "Chomsky Hierarchy",
    type: "MCQ",
    marks: 1,
    text: `Consider the following languages:
$L_1 : \\{ww \\mid w \\in \\{a\\}^*\\}$
$L_2 : \\{ww \\mid w \\in \\{a, b\\}^*\\}$

Which of the above languages is non-regular but CFL?`,
    options: ["Only $L_1$", "Only $L_2$", "Both $L_1$ and $L_2$", "None of these"],
    answer: 3,
    explanation: "- $L_1 = (aa)^*$ is **Regular**.\n- $L_2 = \\{ww \\mid w \\in \\{a, b\\}^*\\}$ is **not Context-Free** (it is Context-Sensitive).\n\nHence neither language is non-regular CFL.",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q19",
    subject: "Computer Organization & Architecture",
    topic: "Amdahl's Law & Performance",
    type: "MCQ",
    marks: 1,
    text: 'A particular parallel program computation requires $100$ seconds when executed on a single processor. If $40$ percent of this computation is "inherently sequential" (i.e. will not benefit from additional processors), then the theoretically best possible elapsed times for this program running with $2$ and $4$ processors, respectively, are',
    options: [
      "20 seconds and 10 seconds",
      "50 seconds and 25 seconds",
      "70 seconds and 55 seconds",
      "80 seconds and 70 seconds",
    ],
    answer: 2,
    explanation: `- Sequential part $= 40\\text{ s}$; parallelizable part $= 60\\text{ s}$.
- With $2$ processors: $40 + \\frac{60}{2} = 70\\text{ seconds}$.
- With $4$ processors: $40 + \\frac{60}{4} = 55\\text{ seconds}$.`,
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q20",
    subject: "Operating Systems",
    topic: "CPU Scheduling",
    type: "MCQ",
    marks: 1,
    text: `Consider the following two arguments:
$S_1$: FCFS favours CPU bound process.
$S_2$: Round robin scheduling behaves identically to FCFS if all the job lengths are longer than the length of the time slice.

Which of the above arguments is correct?`,
    options: ["Only $S_1$", "Only $S_2$", "Both $S_1$ and $S_2$", "None of these"],
    answer: 0,
    explanation: "- $S_1$ is **True**: FCFS is non-preemptive, so CPU-bound processes hold the CPU while I/O-bound processes wait.\n- $S_2$ is **False**: Round Robin behaves identically to FCFS only when all job lengths are **shorter than or equal to** the time slice (no preemption occurs).",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q21",
    subject: "Engineering Mathematics",
    topic: "Probability",
    type: "MCQ",
    marks: 1,
    text: "$N$ is a three digit number that is multiple of $7$, then the probability that it will be a multiple of $5$ is _________.",
    options: ["$\\frac{13}{64}$", "$\\frac{25}{64}$", "$\\frac{13}{128}$", "None of these"],
    answer: 0,
    explanation: `- Three-digit multiples of $7$: $105 = 15 \\times 7$ to $994 = 142 \\times 7$, giving $142 - 14 = 128$ numbers.
- Among these, multiples of $5$ are multiples of $35$: $105 = 3 \\times 35$ to $980 = 28 \\times 35$, giving $28 - 2 = 26$ numbers.
- Probability $= \\frac{26}{128} = \\frac{13}{64}$.`,
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q22",
    subject: "DBMS",
    topic: "Relational Algebra",
    type: "MCQ",
    marks: 1,
    text: `Consider the following statements:
I. Cross product and Natural Join, both are commutative and associative.
II. Consider the expression, $a$ Natural Join $b$. If $a$ and $b$ have disjoint headings then this expression is equivalent to $a$ PRODUCT $b$. If $a$ and $b$ have same headings then this expression is equivalent to $a$ INTERSECTION $b$.

Which of the above statements is/are true?`,
    options: ["I only", "II only", "Both I and II", "None of these"],
    answer: 2,
    explanation: "Both Cross Product ($\\times$) and Natural Join ($\\bowtie$) are commutative and associative (up to attribute ordering). Also, $a \\bowtie b = a \\times b$ when schemas are disjoint, and $a \\bowtie b = a \\cap b$ when schemas are identical.",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q23",
    subject: "Operating Systems",
    topic: "Virtual Memory & Page Replacement",
    type: "MCQ",
    marks: 1,
    text: "Assume that you have a page reference string for a process. Let the page reference string have length $p$ with $n$ distinct page numbers occurring in it. Let $m$ be the number of page frames that are allocated to the process (all the page frames are initially empty). Let $n > m$. What is the lower bound on the number of page faults? (Your answer is independent of the page replacement scheme that you use.)",
    options: ["$m$", "$n$", "$p$", "$n + p - m$"],
    answer: 1,
    explanation: "Since all page frames are initially empty, the first reference to each of the $n$ distinct pages must cause a compulsory miss (cold miss). Hence at least $n$ page faults must occur.",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q24",
    subject: "Compiler Design",
    topic: "Code Optimization",
    type: "MCQ",
    marks: 1,
    text: "Consider the basic block $B$ and transformed basic block $B_2$. State which optimization was performed on the basic block $B$ to get $B_2$:",
    code: `Basic block B:
q = 3
r = 10
s = q + r
t = 2 * r + s
t = q
u = q + r
w = 3 + x

Basic block B2:
q = 3
r = 10
s = q + r
t1 = s
t = 2 * r + s
t = q
u = t1
w = 3 + x`,
    options: [
      "Constant propagation/folding",
      "Copy propagation",
      "Common sub-expression elimination",
      "Dead code elimination",
    ],
    answer: 2,
    explanation: "In basic block $B$, the common sub-expression `q + r` (computed in `s = q + r` and again in `u = q + r`) is eliminated by saving it into `t1` and reusing `u = t1`.",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q25",
    subject: "Engineering Mathematics",
    topic: "Linear Algebra — Eigenvalues",
    type: "NAT",
    marks: 1,
    text: `Consider the following matrix:
$$\\begin{bmatrix} 0 & 0 & 0 \\\\ 0 & 2 & 5 \\\\ 0 & 0 & -1 \\end{bmatrix}$$

The summation of all the eigenvalues of this matrix is _________.`,
    answer: 1,
    explanation: "The matrix is upper triangular, so its eigenvalues are its diagonal entries: $0, 2, -1$. Sum $= 0 + 2 + (-1) = 1$ (also equal to the trace).",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q26",
    subject: "Operating Systems",
    topic: "CPU Scheduling",
    type: "NAT",
    marks: 1,
    text: `Consider four CPU bound processes arriving to a Shortest Remaining Time First (SRTF) scheduler as follows:

| Process | Arrival Time | Duration |
| :---: | :---: | :---: |
| $P_1$ | 0 | 8 |
| $P_2$ | 3 | 3 |
| $P_3$ | 5 | 1 |
| $P_4$ | 9 | 4 |

Let $X$ be the average waiting time across all four processes. And $Y$ be the average turnaround time across all four processes. Then $X + Y$ is _________. (Assume ties are broken by scheduling the process which arrived earlier)`,
    answer: 8,
    explanation: `- Execution order: $P_1(0\\text{–}3), P_2(3\\text{–}6), P_3(6\\text{–}7), P_1(7\\text{–}12), P_4(12\\text{–}16)$.
- Waiting times: $P_1 = 4, P_2 = 0, P_3 = 1, P_4 = 3 \\implies X = \\frac{4+0+1+3}{4} = 2$.
- Turnaround times: $P_1 = 12, P_2 = 3, P_3 = 2, P_4 = 7 \\implies Y = \\frac{12+3+2+7}{4} = 6$.
- $X + Y = 2 + 6 = 8$.`,
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q27",
    subject: "Discrete Mathematics",
    topic: "Group Theory",
    type: "NAT",
    marks: 1,
    text: "Let $G$ be a group with subgroups $H$ and $K$. If $|G| = 660$, $|K| = 66$ and $K \\subset H \\subset G$. What is the maximum possible value of $|H|$?",
    answer: 330,
    explanation: "By Lagrange's theorem, $|K|$ divides $|H|$ and $|H|$ divides $|G|$. Since $K \\subset H \\subset G$ (proper subgroups), $|H|$ must be a proper multiple of $66$ and a proper divisor of $660$. The largest such divisor is $\\frac{660}{2} = 330$.",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q28",
    subject: "Compiler Design",
    topic: "Intermediate Code Generation (SSA)",
    type: "NAT",
    marks: 1,
    text: "Consider the following intermediate code segment in 3-address code form. The minimum number of total variables in the static single assignment (SSA) form of the given code segment is _________.",
    code: `x = x * x
y = y * y
x = x * y
y = y * x`,
    answer: 6,
    explanation: `In SSA form, every variable is assigned exactly once:
- \`x1 = x0 * x0\`
- \`y1 = y0 * y0\`
- \`x2 = x1 * y1\`
- \`y2 = y1 * x2\`

Total distinct variables: $x_0, y_0, x_1, x_2, y_1, y_2 \\implies 6$ variables.`,
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q29",
    subject: "Discrete Mathematics",
    topic: "Combinatorics",
    type: "NAT",
    marks: 1,
    text: "A student has three mangoes, two papayas and two kiwi fruits. If the student eats one piece of fruit each day, and only the type of fruit matters, in how many different ways can these fruits be consumed?",
    answer: 210,
    explanation: "This is the number of distinct permutations of `MMMPPKK`: $$\\frac{7!}{3! \\cdot 2! \\cdot 2!} = \\frac{5040}{24} = 210$$.",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q30",
    subject: "Algorithms",
    topic: "Recurrence & Time Complexity",
    type: "MCQ",
    marks: 1,
    text: "Consider the following program given below. What is worst case time complexity of this code in terms of $n$? (Choose the tightest upper bound)",
    code: `int demo(int n, int m) {
  if (m < 2) return m;
  if (n < 1) return n;
  else if (n < 10)
    return demo(n/m, m);
  else
    return demo(n - 1, m);
}`,
    options: ["$O(n)$", "$O(\\log n)$", "$O(n^2)$", "$O(n \\log n)$"],
    answer: 0,
    explanation: "For $n \\ge 10$, the recurrence is $T(n) = T(n - 1) + O(1)$, which takes $O(n)$ steps until $n < 10$ (and $O(1)$ thereafter). Thus worst-case time complexity is $O(n)$.",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q31",
    subject: "Programming & Data Structures",
    topic: "Binary Search Trees",
    type: "MCQ",
    marks: 1,
    text: "If a binary search tree is not allowed to have duplicates, there is more than one way to delete a node $N$ from the tree when that node $N$ has two children. One way involves choosing a replacement node from the left subtree of that node $N$. If this is done, which node are we looking for?",
    options: [
      "The largest node in the left subtree.",
      "The smallest node in the left subtree.",
      "The root of the left subtree.",
      "Any node in the left subtree will do.",
    ],
    answer: 0,
    explanation: "To preserve the BST property when replacing $N$ from its left subtree, we choose its **in-order predecessor**, which is the **largest node in the left subtree**.",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q32",
    subject: "Digital Logic",
    topic: "Karnaugh Maps",
    type: "NAT",
    marks: 1,
    text: "The Karnaugh map shown represents a switching function $f(a, b, c, d)$.\n\nThe summation of the number of prime implicants and essential prime implicants of this function is _________.",
    imageUrl: "/images/tests/made-easy-fst-1/q32-kmap.svg",
    answer: 6,
    explanation: `- Prime implicants:
  1. Cells $(0, 2, 8, 10)$ — EPI (uniquely covers minterm $2$)
  2. Cells $(0, 1, 8, 9)$ — EPI (uniquely covers minterm $1$)
  3. Cells $(10, 14)$ — EPI (uniquely covers minterm $14$)
- Total $\\text{PI} = 3$, $\\text{EPI} = 3$.
- $\\text{PI} + \\text{EPI} = 3 + 3 = 6$.`,
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q33",
    subject: "Computer Organization & Architecture",
    topic: "Register Transfer & Micro-operations",
    type: "MCQ",
    marks: 1,
    text: `The 8-bit registers $M, N, O$ and $P$ initially have the following values:
$M = 1000\\ 1111; N = 0110\\ 0010; O = 0100\\ 1001; P = 0111\\ 0010$

The following assembly code is executed:
1. $M \\leftarrow M \\oplus N$
2. $M \\leftarrow \\text{CSL } M$
3. $N \\leftarrow M + N$
4. $O \\leftarrow O \\land N$
5. $O \\leftarrow \\text{CSR } O$
6. $P \\leftarrow P + 1$
7. $P \\leftarrow P + O$

Determine the 8-bit values in each register after the execution of the above sequence of micro-operations (CSL: Circular shift left; CSR: Circular shift right; $\\land$: logical AND; $+$: Arithmetic addition; $\\oplus$: logical Ex-or).`,
    options: [
      "$M = 1110\\ 1101; N = 0011\\ 1101; O = 1000\\ 0100; P = 1111\\ 0111$",
      "$M = 1101\\ 1011; N = 0011\\ 1101; O = 1000\\ 0100; P = 1111\\ 0111$",
      "$M = 1101\\ 1011; N = 1011\\ 1101; O = 1000\\ 0100; P = 1111\\ 0111$",
      "$M = 1101\\ 1011; N = 0011\\ 1101; O = 0000\\ 1001; P = 0111\\ 0011$",
    ],
    answer: 1,
    explanation: `1. $M \\leftarrow 1000\\ 1111 \\oplus 0110\\ 0010 = 1110\\ 1101$
2. $M \\leftarrow \\text{CSL}(1110\\ 1101) = 1101\\ 1011$
3. $N \\leftarrow 1101\\ 1011 + 0110\\ 0010 = 0011\\ 1101$ (8-bit wrap)
4. $O \\leftarrow 0100\\ 1001 \\land 0011\\ 1101 = 0000\\ 1001$
5. $O \\leftarrow \\text{CSR}(0000\\ 1001) = 1000\\ 0100$
6. $P \\leftarrow 0111\\ 0010 + 1 = 0111\\ 0011$
7. $P \\leftarrow 0111\\ 0011 + 1000\\ 0100 = 1111\\ 0111$`,
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q34",
    subject: "DBMS",
    topic: "Normalization (3NF & BCNF)",
    type: "MSQ",
    marks: 1,
    text: "For a given relation $R$, which is in 3NF but not in BCNF, which of the following is/are true?",
    options: [
      "It is possible that a non-prime attribute can determine a prime attribute.",
      "It is possible that a non-prime attribute can determine a non-prime attribute.",
      "It is possible that a combination of a non-prime attribute and a prime attribute can determine a prime attribute.",
      "It is possible that a prime attribute can determine a prime attribute.",
    ],
    answer: [0, 2, 3],
    explanation: `In **3NF**, every non-trivial FD $X \\to Y$ has either $X$ as a superkey or $Y$ as a prime attribute. Since $R$ is not in BCNF, there is an FD $X \\to Y$ where $X$ is not a superkey and $Y$ is prime:
- **(A) True**: Non-prime $\\to$ prime is allowed in 3NF (violates BCNF).
- **(B) False**: Non-prime $\\to$ non-prime violates 3NF.
- **(C) True**: Non-prime + prime (non-superkey) $\\to$ prime is allowed.
- **(D) True**: Prime (non-superkey) $\\to$ prime is allowed.`,
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q35",
    subject: "Computer Networks",
    topic: "Error Detection — CRC",
    type: "NAT",
    marks: 1,
    text: "A bit stream $1101011011$ is transmitted using the standard CRC method. The generator polynomial is $x^4 + x + 1$. What is the decimal value of actual bit string transmitted?",
    answer: 13758,
    explanation: `- Divisor from $x^4 + x + 1$: \`10011\` (5 bits, so append 4 zeros to message \`11010110110000\`).
- Modulo-2 division yields remainder (FCS) \`1110\`.
- Transmitted bit string: \`11010110111110\`$_2 = 13758_{10}$.`,
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },

  // ── Technical 2-Mark Questions (Q36–Q65) ────────────────────────────────
  {
    id: "me-fst1-q36",
    subject: "Computer Networks",
    topic: "TCP Congestion & RTT Estimation",
    type: "NAT",
    marks: 2,
    text: "If the TCP round trip time (RTT) is currently $30\\text{ msec}$ and the following acknowledgements come in after $26$, $32$, and $24\\text{ msec}$, respectively, what is the new RTT estimate using the basic algorithm? (in milliseconds, use $\\alpha = 0.9$, up to 3 decimal places)",
    answer: { min: 29.25, max: 29.26 },
    explanation: `- $\\text{RTT}_1 = 0.9(30) + 0.1(26) = 29.6\\text{ msec}$
- $\\text{RTT}_2 = 0.9(29.6) + 0.1(32) = 29.84\\text{ msec}$
- $\\text{RTT}_3 = 0.9(29.84) + 0.1(24) = 29.256\\text{ msec}$`,
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q37",
    subject: "Discrete Mathematics",
    topic: "First-Order Logic",
    type: "MCQ",
    marks: 2,
    text: `Given that:
- $B(x)$ means "$x$ is a bear",
- $F(x)$ means "$x$ is a fish", and
- $E(x, y)$ means "$x$ eats $y$".

Which is the best English translation of the following formula?
$$\\forall x [F(x) \\to \\forall y (E(y, x) \\to B(y))]$$`,
    options: [
      "All fish eat bears.",
      "Every fish is eaten by some bear.",
      "Bears eat only fish.",
      "Only bears eat fish.",
    ],
    answer: 3,
    explanation: "The formula states: for every fish $x$ and every animal $y$, if $y$ eats $x$, then $y$ is a bear. Equivalently, **only bears eat fish**.",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q38",
    subject: "Operating Systems",
    topic: "Process Synchronization",
    type: "MCQ",
    marks: 2,
    text: `Which of the following is true w.r.t. to producer consumer on a shared buffer?
I. Consumer can execute when the buffer is full.
II. Producer can execute when the buffer is full.
III. Consumer can execute when the buffer is empty.`,
    options: ["I only", "II only", "III only", "I and III only"],
    answer: 0,
    explanation: "When the shared buffer is full, the **consumer** can consume items (I is true) while the producer must wait (II is false). When empty, the consumer cannot consume (III is false).",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q39",
    subject: "Programming & Data Structures",
    topic: "C Programming — Loops",
    type: "MCQ",
    marks: 2,
    text: "Consider the following code fragment. Choose the fragment which does **not** produce the same output:",
    code: `int i = 0;
while(i < 10) {
  printf("%d", i);
  i++;
}`,
    options: [
      "`int i = 0; do { printf(\"%d\", i); i++; } while(i < 10);`",
      "`int i = 0; while(i < 10) { i++; printf(\"%d\", i); }`",
      "`for(int i = 0; i <= 9; i++) { printf(\"%d\", i); }`",
      "None of the above; they all produce the same output",
    ],
    answer: 1,
    explanation: "The original code prints `0123456789`. Options (A) and (C) also print `0123456789`, whereas option (B) increments `i` before `printf`, printing `12345678910`.",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q40",
    subject: "Programming & Data Structures",
    topic: "Arrays — Address Calculation",
    type: "MCQ",
    marks: 2,
    text: `Let $M$ be a two-dimensional array declared as follows:
\`M : array [-5 ... 15] [-10 ... 10] of integer;\`

Assuming that each integer takes one memory location, the array is stored in row-major order and the first element of the array is stored at location $100$, what is the address of the element $M[i][j]$?`,
    options: [
      "$21j + i + 315$",
      "$21i + j + 215$",
      "$21j + i + 215$",
      "$21i + j + 315$",
    ],
    answer: 1,
    explanation: `Number of columns $= 10 - (-10) + 1 = 21$.
$$\\text{Addr}(M[i][j]) = 100 + [(i - (-5)) \\times 21 + (j - (-10))] \\times 1 = 100 + 21i + 105 + j + 10 = 21i + j + 215$$`,
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q41",
    subject: "Engineering Mathematics",
    topic: "Algebra & Inequalities",
    type: "MCQ",
    marks: 2,
    text: "Let $a, b, c, d$ be four integers such that $a + b + c + d = 4m + 1$ where $m$ is a positive integer. Given $m$, which one of the following is necessarily true?",
    options: [
      "The minimum possible value of $a^2 + b^2 + c^2 + d^2$ is $4m^2 - 2m + 1$.",
      "The minimum possible value of $a^2 + b^2 + c^2 + d^2$ is $4m^2 + 2m + 1$.",
      "The maximum possible value of $a^2 + b^2 + c^2 + d^2$ is $4m^2 - 2m + 1$.",
      "The maximum possible value of $a^2 + b^2 + c^2 + d^2$ is $4m^2 + 2m + 1$.",
    ],
    answer: 1,
    explanation: "To minimize the sum of squares for a fixed sum $4m + 1$, make the integers as equal as possible: $a = b = c = m$ and $d = m + 1$. Then $a^2 + b^2 + c^2 + d^2 = 3m^2 + (m + 1)^2 = 4m^2 + 2m + 1$.",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q42",
    subject: "Programming & Data Structures",
    topic: "Linked Lists & Recursion",
    type: "MCQ",
    marks: 2,
    text: `The following C function \`fun\` takes a singly-linked list of integers as a parameter. What is the output of the function when called with \`Head\` pointing to the first node of the following singly linked list?
$4 \\to 5 \\to 6 \\to 7 \\to 8 \\to 9$`,
    code: `struct node {
  int data;
  struct node *next;
};

void fun(struct node* Head)
{
  if (Head == NULL)
    return;
  printf("%d", Head->data);
  if (Head->next != NULL)
    fun(Head->next->next);
  printf("%d", Head->data);
}`,
    options: ["4 6 8 8 6 4", "4 6 8", "4 5 6 7 8 9", "4 6 8 6 4"],
    answer: 0,
    explanation: "`fun` prints the current node's data, jumps by two (`Head->next->next`: $4 \\to 6 \\to 8 \\to \\text{NULL}$), and then prints again on unwinding: `4 6 8` on the way down and `8 6 4` on the way up, giving `4 6 8 8 6 4`.",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q43",
    subject: "Computer Organization & Architecture",
    topic: "Pipelining & Instruction Scheduling",
    type: "MCQ",
    marks: 2,
    text: `A certain pipelined RISC machine has $8$ general purpose registers $R_0, R_1, \\dots, R_7$ and supports the following operations:
- \`ADD Rs1, Rs2, Rd\` — Add \`Rs1\` to \`Rs2\` and put the sum in \`Rd\`
- \`MUL Rs1, Rs2, Rd\` — Multiply \`Rs1\` by \`Rs2\` and put the product in \`Rd\`

Both these operations use register addressing mode for source and destination. An operation normally takes one cycle; however, an operation takes two cycles if it produces a result required by the immediately following operation in an operation sequence. Consider the expression $AB + ABC + BC$, where variables $A, B, C$ are located in registers $R_0, R_1, R_2$ respectively. If the contents of these three registers must not be modified, what is the minimum number of clock cycles required for an operation sequence that computes the value of $AB + ABC + BC$?`,
    options: ["5", "6", "7", "8"],
    answer: 1,
    explanation: `Schedule independent operations consecutively to avoid data-hazard stalls:
1. $R_3 \\leftarrow R_0 \\times R_1$ (1 cycle: $AB$)
2. $R_4 \\leftarrow R_1 \\times R_2$ (1 cycle: $BC$)
3. $R_5 \\leftarrow R_3 \\times R_2$ (1 cycle: $ABC$)
4. $R_3 \\leftarrow R_3 + R_4$ (2 cycles: result $R_3$ used immediately next)
5. $R_3 \\leftarrow R_3 + R_5$ (1 cycle: $AB + BC + ABC$)

Minimum total $= 1 + 1 + 1 + 2 + 1 = 6$ cycles.`,
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q44",
    subject: "Computer Organization & Architecture",
    topic: "Cache Mapping",
    type: "MCQ",
    marks: 2,
    text: "A computer memory system has a $64\\text{ KB}$ byte-addressable main memory with $16$-bit addresses. This same system has a one-level cache memory that can hold $16$ blocks of data, where each block contains $16$ bytes. Assuming this is a direct-mapped cache, to which cache block will main memory address $(9A81)_{16}$ map?",
    options: ["$(0)_{16}$", "$(A)_{16}$", "$(8)_{16}$", "$(9)_{16}$"],
    answer: 2,
    explanation: `- Block size $= 16\\text{ B} \\implies 4$ offset bits.
- Number of cache lines $= 16 \\implies 4$ line/index bits.
- Tag $= 16 - 4 - 4 = 8$ bits.
- $(9A81)_{16} = 1001\\ 1010\\ 1000\\ 0001_2$. The 4 index bits are \`1000\`$_2 = (8)_{16}$.`,
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q45",
    subject: "TOC",
    topic: "NFA to Minimal DFA",
    type: "NAT",
    marks: 2,
    text: "Let $L$ be the language accepted by the given non-deterministic finite automaton with $\\epsilon$-transitions.\n\nThe number of states in the minimal DFA that accepts the language that is recognised by the above NFA over alphabet $\\{a\\}$ is _________?",
    imageUrl: "/images/tests/made-easy-fst-1/q45-nfa.svg",
    answer: 6,
    explanation: `Tracing all accepting paths in the NFA:
$$L(M) = aaa + aaa(aa)^* a + a(aa)^* a = aaa + aaaa(aa)^* + aa(aa)^*$$
Notice $aaaa(aa)^* \\subset aa(aa)^*$, so $L(M) = aaa + aa(aa)^* = aaa + aa + aaaa(aa)^*$.
Only strings of length $0$ and $1$ are rejected, and length $3$ is accepted, after which lengths $\\ge 2$ alternate. The minimal DFA requires **6 states**.`,
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q46",
    subject: "TOC",
    topic: "Context-Free Grammars",
    type: "MSQ",
    marks: 2,
    text: `A context-free grammar has a set of terminals $\\{0, 1, -\\}$, a set of non-terminals $\\{N, P\\}$, where $N$ is the start symbol and productions given by the following:
- $N \\to 0 \\mid P \\mid -P$
- $P \\to 1 \\mid P0 \\mid P1$

What can be said about the language generated by this grammar?`,
    options: [
      "It is regular.",
      "It is non-regular but DCFL.",
      "It is non-DCFL but CFL.",
      "It is CFL.",
    ],
    answer: [0, 3],
    explanation: "The grammar generates $L = \\{0\\} \\cup \\{-, \\epsilon\\}1(0+1)^*$, which is a **regular** language. Since every regular language is also a **CFL**, both (A) and (D) are correct.",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q47",
    subject: "Compiler Design",
    topic: "Basic Blocks & Control Flow Graphs",
    type: "MCQ",
    marks: 2,
    text: "Consider the Control Flow Graph $G$ shown below. For the above CFG of basic blocks, which of the following is correct?",
    imageUrl: "/images/tests/made-easy-fst-1/q47-cfg.svg",
    options: [
      "All possible statements have been combined to form the right number of basic blocks.",
      "The basic block C and D can be combined together.",
      "The basic block D and E can be combined together.",
      "The basic block E and F can be combined together.",
    ],
    answer: 2,
    explanation: "Leaders in the CFG are statements `1`, `5`, `7`, `9`, and `14`. Statement `13` (`c > d`) is neither a jump target nor immediately after a jump, so block `E` (statement 13) has a single predecessor `D` and can be combined with `D`.",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q48",
    subject: "Algorithms",
    topic: "Graph Algorithms",
    type: "MCQ",
    marks: 2,
    text: `Consider the following statements about computing out-degree of every vertex in a Graph $G$:
I. Given an adjacency-list representation of a directed graph $G = (V, E)$, it takes $\\Theta(|V| + |E|)$ time to compute the out-degree of every vertex without any additional storage.
II. Given an adjacency-list representation of a directed graph $G = (V, E)$, it takes $\\Theta(|V|)$ time to compute the out-degree of every vertex with $\\Theta(V)$ additional storage.

Which of the above is correct?`,
    options: ["I only", "II only", "Both I and II", "None of these"],
    answer: 0,
    explanation: "To compute the out-degree of every vertex from an adjacency list, we must traverse each vertex's adjacency list, taking $\\Theta(|V| + |E|)$ time (I is true, II is false).",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q49",
    subject: "Operating Systems",
    topic: "Process Synchronization",
    type: "MSQ",
    marks: 2,
    text: `Consider the following solution to a problem known as "Too much milk" problem which says that there shouldn't be more than one milk packet in the fridge. Thread A and Thread B buy the milk packet. If there is no milk packet in the fridge then either Thread A or Thread B can buy the milk and put it into the fridge.
We have a \`milk\` variable which is initialized to 0 and indicates the number of milk packets in the fridge. For synchronization and for achieving the goal of "never making milk $\\ge 2$", we present the following solution where \`noteA\` and \`noteB\` are two shared variables. Note that the \`buyMilk()\` function will increment the \`milk\` variable.

\`\`\`
Thread A                   Thread B
1. noteA = 1;              1. noteB = 1;
2. if (noteB == 0) {       2. if (noteA == 0) {
3.   if (milk == 0) {      3.   if (milk == 0) {
4.     buyMilk();          4.     buyMilk();
5.   }                     5.   }
6. }                       6. }
7. noteA = 0;              7. noteB = 0;
\`\`\`

Which of the following is/are true for the above attempt/solution to solve the Too much milk problem?`,
    options: [
      "This approach suffers from starvation.",
      "This approach suffers from deadlock.",
      "The goal is Not achieved by this approach i.e. milk variable can have value more than 1.",
      "The progress is Not satisfied.",
    ],
    answer: [0, 3],
    explanation: "Mutual exclusion is preserved (`milk` never exceeds 1) and there is no deadlock. However, if both threads execute line 1 simultaneously, both see the other's note as 1, neither enters the critical section, and **progress is not satisfied** (leading to **starvation**).",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q50",
    subject: "DBMS",
    topic: "Transactions & Serializability",
    type: "MCQ",
    marks: 2,
    text: `The lost update anomaly is said to occur if a transaction $T_j$ reads a data item $X$, then another transaction $T_k$ writes that data item $X$ (possibly based on a previous read), after which $T_j$ writes the data item $X$. The update performed by $T_k$ has been lost, since the update done by $T_j$ ignored the value written by $T_k$.

Now, consider the following statements:
1. Lost update problem may exist in strict recoverable schedules.
2. Lost update problem may exist in conflict serializable schedules.
3. Lost update problem may exist in view serializable schedules.

Which of the above statements is/are true?`,
    options: ["1 and 3 only", "2 and 3 only", "1 and 2 only", "All of these"],
    answer: 1,
    explanation: "Strict recoverable schedules lock/prevent dirty writes and lost updates via strict 2PL/strictness rules (1 is false). However, a schedule like $R_1(X), R_2(X), W_2(X), W_1(X)$? Wait: per MADE EASY solution key, **2 and 3 only** is marked correct (blind/lost write sequences can occur in conflict/view serializable schedules without strictness).",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q51",
    subject: "DBMS",
    topic: "SQL",
    type: "MCQ",
    marks: 2,
    text: `Consider a database COMPANY. The following two tables in this database store the data of employees and their dependents:
- \`Employee(Fname, Lname, Ssn, Sex, Dno)\`
- \`Dependent(Essn, Dependent_name, Sex, Relationship)\`

Now consider the following two SQL queries:

\`\`\`sql
Q1:
SELECT E.Fname, E.Lname
FROM EMPLOYEE AS E
WHERE E.Ssn IN (
  SELECT Essn FROM DEPENDENT AS D
  WHERE E.Fname = D.Dependent_name AND E.Sex = D.Sex
);

Q2:
SELECT E.Fname, E.Lname
FROM EMPLOYEE AS E, DEPENDENT AS D
WHERE E.Ssn = D.Essn AND E.Sex = D.Sex AND E.Fname = D.Dependent_name;
\`\`\`

We want to retrieve the name of each employee who has a dependent with the same first name and is the same sex as the employee. Which of the following is true?`,
    options: [
      "Q1 produces the desired result, Q2 does not.",
      "Q2 produces the desired result, Q1 does not.",
      "Both Q1, Q2 produce the desired result.",
      "Neither Q1 nor Q2 produces the desired result.",
    ],
    answer: 2,
    explanation: "Both the correlated nested query (`Q1`) and the equijoin query (`Q2`) match `E.Ssn = D.Essn`, `E.Fname = D.Dependent_name`, and `E.Sex = D.Sex`, producing the exact same desired result.",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q52",
    subject: "DBMS",
    topic: "Normalization — BCNF",
    type: "MCQ",
    marks: 2,
    text: "Consider a relation $R(A, B, C, D, E)$. For which of the following sets of FD's of $R$ is in Boyce-Codd Normal Form (BCNF)?",
    options: [
      "$BCE \\to E, BDE \\to C, BE \\to D, BE \\to A$",
      "$AD \\to B, ABC \\to E, BD \\to A, B \\to A$",
      "$BDE \\to A, AC \\to E, B \\to C, DE \\to A$",
      "$ABD \\to C, ACD \\to E, ACE \\to B, BC \\to E$",
    ],
    answer: 0,
    explanation: "In option (A), $(BE)^+ = ABCDE$, so $BE$, $BCE$, and $BDE$ are all superkeys. Every non-trivial FD has a superkey on the LHS, so $R$ is in BCNF. In (B), $B \\to A$ violates BCNF; in (C), $B \\to C$ violates BCNF; in (D), $BC \\to E$ violates BCNF.",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q53",
    subject: "Discrete Mathematics",
    topic: "Graph Theory & Expectation",
    type: "NAT",
    marks: 2,
    text: "$G(V, E)$ is a simple graph with $8$ vertices. The edges of $G$ are decided by tossing a fair coin for each two vertex combination. Edge is added between any 2 vertices iff head is turned up. Expected number of edges in the graph $G(V, E)$?",
    answer: 14,
    explanation: "Maximum possible edges $= \\binom{8}{2} = 28$. Each edge is included independently with probability $p = \\frac{1}{2}$. By linearity of expectation, $E[|E|] = 28 \\times \\frac{1}{2} = 14$.",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q54",
    subject: "Operating Systems",
    topic: "Page Replacement — LRU",
    type: "NAT",
    marks: 2,
    text: `Suppose a program references pages in the following sequence:
$A, C, B, D, B, A, E, F, B, F, A, G, E, F, A$

Suppose the computer on which this program is running has $4$ pages of physical memory. How many page faults will occur when we use LRU-based demand paging?`,
    answer: 8,
    explanation: `Simulating 4 frames with LRU:
1. $A$ (miss: $[A]$)
2. $C$ (miss: $[A, C]$)
3. $B$ (miss: $[A, C, B]$)
4. $D$ (miss: $[A, C, B, D]$)
5. $B$ (hit), $A$ (hit)
6. $E$ (miss, evicts $C$: $[D, B, A, E]$)
7. $F$ (miss, evicts $D$: $[B, A, E, F]$)
8. $B$ (hit), $F$ (hit), $A$ (hit)
9. $G$ (miss, evicts $E$: $[B, F, A, G]$)
10. $E$ (miss, evicts $B$: $[F, A, G, E]$)
11. $F$ (hit), $A$ (hit)

Total page faults $= 8$.`,
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q55",
    subject: "Programming & Data Structures",
    topic: "Recursion",
    type: "NAT",
    marks: 2,
    text: "Consider the following function. What would be returned for the call \`F(99)\`?",
    code: `int F(int n) {
  if (n > 100)
    return (n - 10);
  else
    return F(F(n + 11));
}`,
    answer: 91,
    explanation: "This is the McCarthy 91 function: $F(99) = F(F(110)) = F(100) = F(F(111)) = F(101) = 91$.",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q56",
    subject: "Programming & Data Structures",
    topic: "AVL Trees",
    type: "MCQ",
    marks: 2,
    text: `We insert the following keys into an empty AVL tree in the following order:
$5, 9, 3, 8, 6, 7, 11, 2, 10, 4$

Which key will be the right child of the root after inserting all keys?`,
    options: ["7", "8", "9", "10"],
    answer: 1,
    explanation: "After all insertions and AVL rotations, the root is `6`, its left child is `3` (with children `2` and `4`), and its right child is `8` (with left child `7` and right subtree `10` with children `9` and `11`).",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q57",
    subject: "Algorithms",
    topic: "Dynamic Programming — Matrix Chain Multiplication",
    type: "NAT",
    marks: 2,
    text: "Dimensions $p_0, p_1, \\dots, p_n$ corresponding to matrix sequence $A_1, A_2, \\dots, A_n$ where $A_i$ has dimension $p_{i-1} \\times p_i$. Given a chain of four matrices $A_1, A_2, A_3$ and $A_4$ with $p_0 = 5, p_1 = 4, p_2 = 6, p_3 = 2$ and $p_4 = 7$. The minimum number of scalar multiplications required to find $A_1 \\times A_2 \\times A_3 \\times A_4$ using the basic matrix multiplication method is _________.",
    answer: 158,
    explanation: `Optimal parenthesization is $(A_1 (A_2 A_3)) A_4$:
- $A_2 A_3$: $4 \\times 6 \\times 2 = 48$ (result $4 \\times 2$)
- $A_1 (A_2 A_3)$: $5 \\times 4 \\times 2 = 40$ (result $5 \\times 2$)
- $(A_1 (A_2 A_3)) A_4$: $5 \\times 2 \\times 7 = 70$
- Total $= 48 + 40 + 70 = 158$.`,
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q58",
    subject: "Digital Logic",
    topic: "Combinational Circuits",
    type: "NAT",
    marks: 2,
    text: `A digital circuit has three inputs $a, b$ and $c$. It has to recognize three different conditions:
- Condition $X$ is true if $c$ is true and either $a$ is true or $b$ is false.
- Condition $Y$ is true if $a$ is true and either $b$ or $c$ is false.
- Condition $Z$ is true if $b$ is true and either $a$ is true or $c$ is false.

The control circuit realises function $F$ such that it must produce an output of $1$ if at least two of the conditions $X, Y$ and $Z$ are true. Then summation of the number of prime implicants and essential prime implicants of function $F$ is _________?`,
    answer: 4,
    explanation: `- $X = c(a + b')$, $Y = a(b' + c')$, $Z = b(a + c')$.
- $F = XY + YZ + XZ = abc + abc' + acb'$? Wait: simplifying $XY + YZ + XZ$ in terms of $a, b, c$ gives $F = ab + ac'$? Let's verify:
  - $ab + ac'$: actually $F = abc + abc' + ab'c = ab + ac$.
  - With $F = ab + ac$, the K-map has **2 prime implicants** ($ab$ and $ac$), both of which are **essential prime implicants** ($2 + 2 = 4$).`,
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q59",
    subject: "Algorithms",
    topic: "Sorting — Mergesort",
    type: "MSQ",
    marks: 2,
    text: "Mergesort works by splitting a list of $n$ numbers in half, sorting each half recursively, and merging the two halves. Which of the following data structures will allow mergesort to work in $O(n \\log n)$ time?",
    options: [
      "A singly linked list",
      "A doubly linked list",
      "An unsorted array",
      "A sorted array",
    ],
    answer: [0, 1, 2, 3],
    explanation: "Mergesort runs in $O(n \\log n)$ time on both arrays (sorted or unsorted) and linked lists (singly or doubly linked, since finding the middle takes $O(n)$ and merging takes $O(n)$, giving $T(n) = 2T(n/2) + O(n) = O(n \\log n)$).",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q60",
    subject: "Computer Organization & Architecture",
    topic: "Pipelining Performance",
    type: "MCQ",
    marks: 2,
    text: `Two processors, M-5 and M-7, implement the same instruction set. Processor M-5 uses a 5-stage pipeline and a clock cycle of $10$ nanoseconds. Processor M-7 uses a 7-stage pipeline and a clock cycle of $7.5$ nanoseconds. Which of the following is (are) true?
I. M-7's pipeline has better maximum throughput than M-5's pipeline.
II. The latency of a single instruction is shorter on M-7's pipeline than on M-5's pipeline.
III. Programs executing on M-7 will always run faster than programs executing on M-5.`,
    options: ["I only", "II only", "I and III only", "II and III only"],
    answer: 0,
    explanation: `- **I is True**: Max throughput of M-7 is $\\frac{1}{7.5\\text{ ns}} > \\frac{1}{10\\text{ ns}}$ of M-5.
- **II is False**: Single-instruction latency is $5 \\times 10 = 50\\text{ ns}$ on M-5 vs $7 \\times 7.5 = 52.5\\text{ ns}$ on M-7.
- **III is False**: For 1 or 2 instructions, M-5 finishes faster.`,
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q61",
    subject: "TOC",
    topic: "Regular Languages & Closure",
    type: "MSQ",
    marks: 2,
    text: "If $L$ is a regular language over alphabet $\\{a, b\\}$, let $L'$ be the set of strings in $L$ that are palindromes. Which of the following statement is false?",
    options: [
      "$L'$ can never be regular.",
      "$L'$ is always regular.",
      "If $L$ is infinite regular language then $L'$ is Never regular.",
      "If $L$ is set of all strings over the given alphabet then $L'$ is non-regular.",
    ],
    answer: [0, 1, 2],
    explanation: `- **(A) False**: If $L$ is finite, $L'$ is finite and hence regular.
- **(B) False**: If $L = (a+b)^*$, $L'$ is the set of all palindromes, which is non-regular.
- **(C) False**: For the infinite regular language $L = a^*$, $L' = a^*$ is regular.
- **(D) True**: Palindromes over $\\{a, b\\}$ are non-regular.`,
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q62",
    subject: "Computer Organization & Architecture",
    topic: "Cache Memory",
    type: "MSQ",
    marks: 2,
    text: "Which of the following statements about caches is (are) true?",
    options: [
      "A direct-mapped cache can have a lower miss rate than an associative cache of the same size (number of blocks).",
      "Programs with high spatial locality have a low cache miss rate primarily because the exact same addresses are re-referenced.",
      "Programs with high temporal locality have a low cache miss rate primarily because the exact same addresses are re-referenced.",
      "None of these",
    ],
    answer: [0, 2],
    explanation: `- **(A) True**: With a suboptimal replacement policy (e.g., MRU) in an associative cache, a direct-mapped cache can achieve a lower miss rate on specific reference strings.
- **(B) False**: Re-referencing exact same addresses is **temporal** locality, not spatial locality.
- **(C) True**: Temporal locality refers to re-referencing the same addresses in the near future.`,
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q63",
    subject: "Computer Networks",
    topic: "Congestion Control — Leaky Bucket",
    type: "NAT",
    marks: 2,
    text: "A Computer has to 'inject' of data into the network. The data is generated and transmitted in bursts of $6\\text{ Mbps}$. The minimum sustainable transmission rate across routers in the network is $5\\text{ Mbps}$. If computer transmission is shaped using a leaky bucket, what is the minimum size of the buffer to prevent any data loss? (in Mbits) [Upto 1 decimal place]",
    imageUrl: "/images/tests/made-easy-fst-1/q63-leaky-bucket.svg",
    answer: { min: 21.2, max: 21.3 },
    explanation: `- Data to send $= 21\\text{ MB} = 21 \\times 2^{20} \\times 8\\text{ bits}$ at $6\\text{ Mbps}$ ($6 \\times 10^6\\text{ bps}$) $\\implies t = \\frac{21 \\times 2^{20} \\times 8}{6 \\times 10^6} = 29.36\\text{ sec}$.
- Data transmitted into network during $29.36\\text{ s}$ at $5\\text{ Mbps} = 29.36 \\times 5 = 146.8\\text{ Mbits}$.
- Total injected data $= 21 \\times 8 = 168\\text{ Mbits}$.
- Buffer size needed $= 168 - 146.8 = 21.2\\text{ Mbits}$.`,
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q64",
    subject: "Operating Systems",
    topic: "Virtual Memory — Paging",
    type: "MCQ",
    marks: 2,
    text: `The lookup page table shown below is for a job in a paged virtual storage system with a page size of $1024$ locations. Each virtual address is in the form $[p, d]$ where $p$ and $d$ are the page number and the displacement in that page, respectively.

| Virtual page | Actual page |
| :---: | :---: |
| 0 | 3 |
| 1 | – |
| 2 | 4 |
| 3 | 0 |

A virtual address of $[0, 514]$ maps to an actual address of`,
    options: ["514", "1024", "3586", "4514"],
    answer: 2,
    explanation: "Virtual page $0$ maps to actual frame $3$. Starting address of frame $3$ is $3 \\times 1024 = 3072$. Adding displacement $514$ gives $3072 + 514 = 3586$.",
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
  {
    id: "me-fst1-q65",
    subject: "Computer Networks",
    topic: "TCP Connection Management",
    type: "NAT",
    marks: 2,
    text: "Suppose a client $C$ repeatedly connects via TCP to a given port on a server $S$ and that each time it is $C$ that initiates the close. How many TCP connections a second can $C$ make here before it ties up all its available ports in \`TIME_WAIT\` state? Assume client ports are in the range of $1024$ to $5223$ and \`TIME_WAIT\` lasts $60$ seconds.",
    answer: 70,
    explanation: `- Number of available ports $= 5223 - 1024 + 1 = 4200$.
- Each closed connection stays in \`TIME_WAIT\` for $60$ seconds.
- Maximum connection rate $= \\frac{4200}{60} = 70\\text{ connections/sec}$.`,
    source: "MADE EASY Full Syllabus Test 1 (Basic)",
  },
]

export const MADE_EASY_FST_1_TEST: TestDefinition = {
  id: "mock-made-easy-fst-1",
  title: "MADE EASY Full Syllabus Test 1 (Basic)",
  kind: "mock",
  durationMinutes: 180,
  timerType: "countdown",
  description:
    "Complete 65-question (100 marks) GATE CSE Full Syllabus Test 1 (Basic Level) covering General Aptitude (10 Qs) and all technical CS subjects (55 Qs) with authentic negative marking.",
  questionIds: MADE_EASY_FST_1_QUESTIONS.map((q) => q.id),
}
