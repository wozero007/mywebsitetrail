export type LayoutMode = 'poetic' | 'prose';

export interface WritingItem {
  id: string;
  category: 'poetic' | 'stories' | 'mathematics';
  title: string;
  date: string;
  summary: string;
  content: string; // Plain text or LaTeX-embedded texts
  layoutMode: LayoutMode;
  solutions?: Array<{
    title: string;
    content: string; // The mathematical solution content
  }>;
}

export const WRITINGS_DATA: WritingItem[] = [
  // --- POETIC WRITINGS ---
  {
    id: "poem-symmetry",
    category: "poetic",
    title: "The Symmetry of Breath / ಉಸಿರಿನ ಸಮರೂಪತೆ",
    date: "2025-11-20",
    summary: "A bilingual poetic reflection on translation, quiet mornings, and the structural symmetry found in breathing.",
    layoutMode: "poetic",
    content: `ಒಂದು ಪ್ರಶಾಂತ ಮುಂಜಾನೆಯಲ್ಲಿ ಕಾಲುದಾರಿ ಹಿಡಿದು ನಡೆದಾಗ ಸಿಗುವ ಮೌನವೇ ಒಂದು ಕವನ...
The geometry of breathing lies in silent spaces,
A clean parabola tracing its path through the cold air.

ಸ್ಥಿರ ಬಿಂದುವಿನ ಸುತ್ತ ಸುತ್ತುವ ವೃತ್ತದಂತೆ,
ಒಂದೇ ಉಸಿರು ಕೊನೆಯಿಲ್ಲದ ಪೂರ್ಣತೆಯನ್ನು ಹುಡುಕುತ್ತದೆ.
We breathe in, expanding the boundaries of our own domain,
We breathe out, returning variables to the world's domain.

ಮೌನದ ಸಮೀಕರಣಕ್ಕೆ ಪದಗಳೇ ಪರಿಹಾರ,
ಶೂನ್ಯತೆಯ ಮಡಿಲಲ್ಲಿ ಹುಟ್ಟುವ ರೇಖೆಗಳ ಆಕಾರ.
The translation holds steady in Karnataka's light,
A perfect reflection across the coordinate axes of the mind.

No residue remains,
Only the balance of the equation,
And the symmetry of the breath.`
  },
  {
    id: "poem-convergent-series",
    category: "poetic",
    title: "Convergent Horizons",
    date: "2026-03-14",
    summary: "Reflections on mathematical summation as a metaphor for structural patience and shared destinies.",
    layoutMode: "poetic",
    content: `At the limit of the visible horizon,
The sequences of light begin to slow down.
Each step we take represents a term:
$a_1, a_2, a_3, \\dots$
Diminishing in size, yet persistent in direction.

We are bounded above by our dreams,
And bounded below by the heavy stones.
Yet the partial sums:
$$ S_N = \\sum_{n=1}^{N} a_n $$
Creep closer to a terminal coordinate,
Approaching an asymptote we can never physically cross.

Do not fear the slowing pace,
Nor the fractional increments.
For the sum is finite,
The series is Cauchy,
And our horizons converge.
We will arrive at the limit together.`
  },

  // --- STORIES ---
  {
    id: "story-kannada-gothic",
    category: "stories",
    title: "A Quiet Night in Heggodu",
    date: "2025-08-12",
    summary: "An evocative personal essay on the cultural climate of Heggodu, theatrical shadows, and rainfall in rural Karnataka.",
    layoutMode: "prose",
    content: `The monsoons of Western Ghats possess a distinct acoustic scale. In Heggodu, a small village renowned for its dramatic history and theatrical experiments, rain is not a weather event—it is a continuous percussion soundtrack that commands absolute compliance from all human activity. 

We had arrived late in the evening to trace some old manuscripts detailing traditional Yakshagana structures. In the theater compound, the shadows cast by simple sodium lamps were long, heavy, and geometry-defying. The stone steps leading down to the central library felt ancient, damp, and cold.

As we transcribed the rhythms of old Kannada verse, we realized how deeply mathematics was integrated into the rhythmic beats (tala) of the dance. It was not merely performance; it was structured algebra. Every stamp of the mud-smeared foot, every swipe of the metal sword followed a precise cyclical modulo system. When the performance reached its peak, the tempo doubled, yet the total measure of the circle remained perfectly congruent to zero modulo seven.

Outside, the rainfall intensified into a deep, monolithic low-frequency hum. Sitting on the veranda with hot tea, the smell of damp brick dust and wet eucalyptus leaves bound the night. We watched the water run down the tiled eaves, carving miniature, intricate fractal channels in the red soil of Sagar. It was a midnight coordinate system where ancient mythology, dramatic arts, and rural quiet converged into one singular, unforgettable coordinate.`
  },
  {
    id: "story-shadows-of-banach",
    category: "stories",
    title: "The Scholar from Sagar",
    date: "2026-01-05",
    summary: "A narrative tracing the solitary routine of a mathematics researcher exploring specialized geometries in South India.",
    layoutMode: "prose",
    content: `For six years, the old wooden desk near the north-facing casement window in the Department of Mathematics had been his coordinate origin. From Sagar to Bangalore, and then to this quiet fellowship room, the migration was marked mostly by books and changing drafts of manuscripts.

His research focused on Special Functions, in particular, the properties of generalized hypergeometrics and their convergence on unit discs. On hot afternoons when the chalk dust hung in the sunbeams, the blackboards would look like a medieval cartographer's parchment—stuffed with Jacobi polynomials, complex integrals, and contour maps.

He followed a strict schedule: breakfast at seven, black tea, and then three hours of raw, unprompted derivation. He was fond of saying that the beauty of mathematics is its sheer resistance to shortcuts. If you wish to understand a function, you must accompany it across its entire natural domain, through all its branch cuts and singularities. You cannot simply jump to the limit.

By evening, his colleagues would depart, leaving him with the soft hum of the ceiling fan. He would walk to the nearby lake, camera slung over his shoulder, seeking the perfect circle of a water lily or the parallel stripes of wooden piers. In his mind, these images were not distractions; they were visual translations of the very symbols he had spent all morning manipulating. A stone dropped in water was a Bessel function propagating radially; the twilight fog was a heat kernel smoothing out the rugged corners of the world.`
  },

  // --- MATHEMATICS ---
  {
    id: "math-special-functions",
    category: "mathematics",
    title: "Orthogonality and Singular integral Bounds of Jacobi Polynomials",
    date: "2026-04-10",
    summary: "A rigorous mathematical article derivation examining bounds for classical weights and orthogonal polynomials.",
    layoutMode: "prose",
    content: `In high-dimensional function approximation, classical Jacobi polynomials $P_n^{(\\alpha, \\beta)}(x)$ play a crucial and foundational role. We review their explicit Rodrigues formula on the domain $[-1, 1]$ with weight function $w(x) = (1-x)^\\alpha(1+x)^\\beta$:

$$ P_n^{(\\alpha, \\beta)}(x) = \\frac{(-1)^n}{2^n n!} (1-x)^{-\\alpha} (1+x)^{-\\beta} \\frac{d^n}{dx^n} \\left\\{ (1-x)^{\\alpha+n} (1+x)^{\\beta+n} \\right\\} $$

For $\\alpha, \\beta > -1$, these polynomials satisfy the elegant orthogonality relation:

$$ \\int_{-1}^{1} P_n^{(\\alpha, \\beta)}(x) P_m^{(\\alpha, \\beta)}(x) w(x) dx = h_n^{(\\alpha, \\beta)} \\delta_{nm} $$

where the normalization constant is given explicitly by:

$$ h_n^{(\\alpha, \\beta)} = \\frac{2^{\\alpha+\\beta+1}}{2n+\\alpha+\\beta+1} \\frac{\\Gamma(n+\\alpha+1)\\Gamma(n+\\beta+1)}{n!\\Gamma(n+\\alpha+\\beta+1)} $$

### Proposed Problem: The Integral Singularity Bound
We are tasked with establishing a tight upper bound for the singular integral operator:

$$ I(\\lambda) = \\int_{-1}^{1} \\frac{P_n^{(\\alpha,\\beta)}(x)}{\\sqrt{1-x^2}} e^{-\\lambda x} dx $$

for large real parameters $\\lambda \\gg 1$. Understanding this bound allows us to establish the rapid decay rate of specialized fourier expansions in physical wave mechanics. Below we provide visual sub-content solution sheets for the complete proof derivation.`,
    solutions: [
      {
        title: "Solution Sheet 1: Asymptotic Formulation of the Jacobi Weight",
        content: `### Asymptotic Formulation Proof

To solve the integral:
$$ I(\\lambda) = \\int_{-1}^{1} \\frac{P_n^{(\\alpha,\\beta)}(x)}{\\sqrt{1-x^2}} e^{-\\lambda x} dx $$

We first apply a change of variables $x = \\cos(\\theta)$ for $\\theta \\in [0, \\pi]$. Note that $dx = -\\sin(\\theta) d\\theta$, and the denominator becomes $\\sqrt{1-x^2} = \\sin(\\theta)$. Substituting this yields:

$$ I(\\lambda) = \\int_{0}^{\\pi} P_n^{(\\alpha,\\beta)}(\\cos\\theta) e^{-\\lambda \\cos\\theta} d\\theta $$

Now we make use of Darboux's asymptotic formula for Jacobi Polynomials when $\\theta$ is outside the boundary zones:
$$ P_n^{(\\alpha,\\beta)}(\\cos\\theta) \\approx n^{-1/2} k(\\theta) \\cos\\left( N\\theta + \\gamma \\right) + \\mathcal{O}(n^{-3/2}) $$

where $N = n + \\frac{\\alpha+\\beta+1}{2}$. 
Substituting this approximation into the integral formulation reveals that the peak contribution occurs specifically at the boundary $\\theta = \\pi$ (since the exponent $-\\lambda \\cos\\theta$ becomes $+\\lambda$ when $\\theta = \\pi$). Hence, we isolate the singular neighborhood around $\\theta = \\pi$ using Laplace's asymptotic method. This yields the bounded decay rate of:

$$ |I(\\lambda)| \\le C n^{-1/2} \\lambda^{-1/2} e^{\\lambda} \\quad \\text{as } \\lambda \\to \\infty $$

This completes the first step of the bounding lemma.`
      },
      {
        title: "Solution Sheet 2: Stationary Phase Verification under Dirichlet Kernel",
        content: `### Stationary Phase Verification

For intermediate parameters where $\\lambda = i\\omega$ is purely imaginary, the integral becomes oscillatory:
$$ I_o(\\omega) = \\int_{-1}^{1} \\frac{P_n^{(\\alpha,\\beta)}(x)}{\\sqrt{1-x^2}} e^{-i\\omega x} dx $$

By applying the stationary phase theorem, the critical points of the phase function $\\phi(x) = -x$ are checked at the endpoints $x = \\pm 1$. The decay rate is determined by the order of the singularity of the amplitude at these boundaries.

Since the weight:
$$ A(x) = \\frac{1}{\\sqrt{1-x^2}} = (1-x)^{-1/2}(1+x)^{-1/2} $$
has integrable vertical singularities of order $-1/2$ at both bounds, the generalized Fourier-Erdelyi lemma guarantees that:

$$ I_o(\\omega) = \\mathcal{O}(\\omega^{-1/2}) \\quad \\text{as } \\omega \\to \\infty $$

The exponent $-1/2$ is sharp and cannot be improved due to the square-root singularity in the denominator.`
      }
    ]
  },
  {
    id: "math-linear-modeling",
    category: "mathematics",
    title: "Convergence Rates of Galerkin Expansions in Hilbert Space",
    date: "2026-05-02",
    summary: "An exploration of projection operators and error bounds in infinite-dimensional space.",
    layoutMode: "prose",
    content: `In computational physics, we seek projections of non-linear differential operations onto a finite-dimensional subspace $V_N \\subset \\mathcal{H}$ of an infinite-dimensional Hilbert Space. Let the boundary value equation be represented by:

$$ \\mathcal{L}u = f $$

where $\\mathcal{L}$ is a self-adjoint, coercive elliptic operator. The Galerkin approximation $u_N \\in V_N$ satisfies:

$$ a(u_N, v) = \\langle f, v \\rangle \\quad \\forall v \\in V_N $$

Our objective is to compute the precise rate of convergence of the projection error:

$$ \| u - u_N \|_{\\mathcal{H}} $$

as the subspace index $N \\to \\infty$. By Cea's Lemma, we have:

$$ \| u - u_N \|_{\\mathcal{H}} \\le \\frac{C_1}{C_2} \\inf_{v \\in V_N} \| u - v \|_{\\mathcal{H}} $$

We analyze the special case where $V_N$ is spanned by the eigenfunctions of $\\mathcal{L}$. See the attached solution sheet for the explicit bound derivation.`,
    solutions: [
      {
        title: "Solution Proof: Hilbert-Schmidt Projection Bounds",
        content: `### Projection Bounds Proof

Let the spectrum of $\\mathcal{L}$ be discrete, with positive eigenvalues:
$$ 0 < \\lambda_1 \\le \\lambda_2 \\le \\dots \\le \\lambda_n \\to \\infty $$
and corresponding orthonormal basis of eigenfunctions $\\{\\psi_n\\}_{n=1}^{\\infty}$. 

Any element $u \\in \\mathcal{H}$ can be expanded as:
$$ u = \\sum_{n=1}^{\\infty} c_n \\psi_n, \\quad \\text{where } c_n = \\langle u, \\psi_n \\rangle $$

The finite Galerkin projection is:
$$ u_N = \\sum_{n=1}^{N} c_n \\psi_n $$

The approximation error squared is:
$$ \| u - u_N \|_{\\mathcal{H}}^2 = \\sum_{n=N+1}^{\\infty} c_n^2 $$

For fields satisfying higher smoothness requirements $u \\in \\mathcal{D}(\\mathcal{L}^s)$, we have:
$$ \\sum_{n=1}^{\\infty} \\lambda_n^{2s} c_n^2 = \| \\mathcal{L}^s u \|_{\\mathcal{H}}^2 = M < \\infty $$

Thus:
$$ \\sum_{n=N+1}^{\\infty} c_n^2 = \\sum_{n=N+1}^{\\infty} \\lambda_n^{-2s} \\lambda_n^{2s} c_n^2 \\le \\lambda_{N+1}^{-2s} \\sum_{n=N+1}^{\\infty} \\lambda_n^{2s} c_n^2 \\le \\lambda_{N+1}^{-2s} M $$

Taking the square root proves the convergence inequality:
$$ \| u - u_N \|_{\\mathcal{H}} \\le M^{1/2} \\lambda_{N+1}^{-s} $$

This establishes that the convergence rate depends explicitly on the eigenvalue growth rate (typically Weyl's law, e.g. $\\lambda_n \\sim n^{2/d}$) and the smoothness parameter $s$.`
      }
    ]
  }
];
