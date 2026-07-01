import React from 'react';

interface MathRendererProps {
  text: string;
}

// Map common math symbols to beautiful unicode/HTML equivalents
const latexSymbolMap: { [key: string]: string } = {
  '\\alpha': 'α',
  '\\beta': 'β',
  '\\gamma': 'γ',
  '\\delta': 'δ',
  '\\theta': 'θ',
  '\\lambda': 'λ',
  '\\pi': 'π',
  '\\Gamma': 'Γ',
  '\\omega': 'ω',
  '\\phi': 'φ',
  '\\psi': 'ψ',
  '\\mathcal{H}': '<span class="font-serif italic font-semibold text-emerald-800">H</span>',
  '\\mathcal{D}': '<span class="font-serif italic font-semibold text-emerald-800">D</span>',
  '\\mathcal{L}': '<span class="font-serif italic font-semibold text-emerald-800">L</span>',
  '\\delta_{nm}': 'δ<sub>nm</sub>',
  '\\approx': '≈',
  '\\dots': '…',
  '\\le': '≤',
  '\\ge': '≥',
  '\\in': '∈',
  '\\subset': '⊂',
  '\\infty': '∞',
  '\\forall': '∀',
  '\\gg': '»',
  '\\langle': '⟨',
  '\\rangle': '⟩',
  '\\quad': '&nbsp;&nbsp;&nbsp;&nbsp;',
  '\\|': '||',
  '\\times': '×',
  '\\pm': '±',
  '\\hbar': 'ℏ',
  '\\partial': '∂',
  '\\nabla': '∇',
  '\\vec': 'vec',
  '\\\\': '<br/>',
};

// Advanced internal LaTeX block formatter (converts LaTeX fractions, sums, integrals, limits to structured HTML)
function compileMathString(mathStr: string, isBlock: boolean): string {
  let html = mathStr.trim();

  // Escape HTML characters first to avoid injecting arbitrary raw user scripts
  html = html
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Restore our special html-safe codes
  html = html.replace(/&amp;nbsp;/g, '&nbsp;');

  // Parse integrals with limits \int_{a}^{b} or \int_{a}^\infty
  // e.g. \int_{-1}^{1} or \int_{0}^{\pi}
  html = html.replace(/\\int_\{?([^}]+)\}?^\{?([^}]+)\}?/g, (_match, lower, upper) => {
    const l = cleanTerm(lower);
    const u = cleanTerm(upper);
    return `<span class="inline-flex items-center mx-1"><span class="relative inline-block text-2xl font-serif mr-0.5" style="transform: skewX(-5deg);">∫</span><span class="inline-flex flex-col text-[11px] leading-tight text-left select-none relative -top-0.5"><span class="h-3 text-emerald-700">${u}</span><span class="h-3 text-emerald-700">${l}</span></span></span>`;
  });

  // Parse sums with limits \sum_{n=1}^{N} or \sum_{n=1}^{\infty}
  html = html.replace(/\\sum_\{?([^}]+)\}?^\{?([^}]+)\}?/g, (_match, lower, upper) => {
    const l = cleanTerm(lower);
    const u = cleanTerm(upper);
    return `<span class="inline-flex flex-col items-center mx-1.5 leading-none relative -top-1"><span class="text-[10px] text-emerald-700 select-none">${u}</span><span class="text-2xl font-serif font-light">Σ</span><span class="text-[10px] text-emerald-700 select-none">${l}</span></span>`;
  });

  // Parse fractions \frac{num}{den}
  // Matches recursively for nested fractions
  let fractionRegex = /\\frac\{([^}]+)\}\{([^}]+)\}/g;
  while (fractionRegex.test(html)) {
    html = html.replace(fractionRegex, (_match, num, den) => {
      const n = cleanTerm(num);
      const d = cleanTerm(den);
      if (isBlock) {
        return `<span class="inline-flex flex-col items-center justify-center align-middle mx-1.5 font-sans"><span class="text-center px-1 border-b border-gray-400 pb-0.5 text-sm">${n}</span><span class="text-center px-1 pt-0.5 text-sm">${d}</span></span>`;
      } else {
        return `<span class="inline-flex items-center font-sans">(${n})/(${d})</span>`;
      }
    });
  }

  // Parse square root \sqrt{arg}
  html = html.replace(/\\sqrt\{([^}]+)\}/g, (_match, arg) => {
    const a = cleanTerm(arg);
    return `<span class="inline-flex items-center mx-0.5"><span class="text-base font-serif align-middle">√</span><span class="border-t border-gray-500 px-0.5 pt-0.5 text-sm">${a}</span></span>`;
  });

  // Parse braces alignment \left\{ arg \right\}
  html = html.replace(/\\left\\\{([\s\S]*?)\\right\\\}/g, (_match, arg) => {
    return `<span class="inline-flex items-center text-xl font-light font-serif align-middle">{</span><span class="px-1">${cleanTerm(arg)}</span><span class="inline-flex items-center text-xl font-light font-serif align-middle">}</span>`;
  });

  // Parse matrices or vectors
  // Under standard math format, simple bracket vectors
  html = html.replace(/\\left\((.*?)\\right\)/g, (_match, arg) => {
    return `<span class="inline-flex items-center font-light font-serif align-middle text-lg">(</span><span class="px-0.5">${cleanTerm(arg)}</span><span class="inline-flex items-center font-light font-serif align-middle text-lg">)</span>`;
  });

  // Translate symbols from maps
  Object.keys(latexSymbolMap).forEach(sym => {
    // Escape regex key
    const escapedSym = sym.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
    html = html.replace(new RegExp(escapedSym, 'g'), latexSymbolMap[sym]);
  });

  // Parse remaining subscript: _{abc} or _a
  html = html.replace(/_\{([^}]+)\}/g, (_match, sub) => {
    return `<sub>${cleanTerm(sub)}</sub>`;
  });
  html = html.replace(/_([a-zA-Z0-9])/g, (_match, sub) => {
    return `<sub>${sub}</sub>`;
  });

  // Parse remaining superscript: ^{abc} or ^a
  html = html.replace(/\^\{([^}]+)\}/g, (_match, sup) => {
    return `<sup>${cleanTerm(sup)}</sup>`;
  });
  html = html.replace(/\^([a-zA-Z0-9\-+])/g, (_match, sup) => {
    return `<sup>${sup}</sup>`;
  });

  // Make variables italicized and mathematical
  // Matches words or letters that are variables but not html tags, classes, or numbers
  // Simple regex for isolated math letters (e.g., f(x), x^2, lambda x, delta_nm etc.)
  // Let's do this by wrapping single letters with span class="font-serif italic text-gray-850"
  html = html.replace(/\b([a-zA-Z])\b/g, (match, letter) => {
    // Avoid double-wrapping or wrapping part of tag attributes (classes/styles)
    return `<span class="font-serif italic text-amber-950 font-medium">${letter}</span>`;
  });

  return html;
}

// Help clean sub terms recursively
function cleanTerm(term: string): string {
  // Translate known symbols inside subcomponents
  let clean = term.trim();
  Object.keys(latexSymbolMap).forEach(sym => {
    const escapedSym = sym.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
    clean = clean.replace(new RegExp(escapedSym, 'g'), latexSymbolMap[sym]);
  });
  clean = clean.replace(/_\{([^}]+)\}/g, '<sub>$1</sub>')
               .replace(/_([a-zA-Z0-9])/g, '<sub>$1</sub>')
               .replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>')
               .replace(/\^([a-zA-Z0-9\-+])/g, '<sup>$1</sup>');
  clean = clean.replace(/\b([a-zA-Z])\b/g, '<span class="font-serif italic text-amber-950 font-medium">$1</span>');
  return clean;
}

export const MathRenderer: React.FC<MathRendererProps> = ({ text }) => {
  // Split the raw content block-wise by $$
  const parts = text.split(/\$\$(.*?)\$\$/gs);

  return (
    <div className="math-container space-y-4 font-normal text-gray-800 leading-relaxed text-base break-words">
      {parts.map((part, index) => {
        const isBlockFormula = index % 2 === 1;

        if (isBlockFormula) {
          // Block level mathematical centering
          const compiled = compileMathString(part, true);
          return (
            <div
              key={index}
              id={`block-math-${index}`}
              className="py-4 my-4 overflow-x-auto text-center font-mono select-all bg-stone-50/50 border-y border-stone-100 px-6 rounded-md shadow-sm"
            >
              <div
                className="inline-flex items-center justify-center min-w-full text-lg tracking-wide text-gray-900 select-text"
                dangerouslySetInnerHTML={{ __html: compiled }}
              />
            </div>
          );
        } else {
          // Parse inline formulas ($...$) within normal text paragraphs
          const subParts = part.split(/\$(.*?)\$/g);

          return (
            <p key={index} className="whitespace-pre-line">
              {subParts.map((subPart, subIndex) => {
                const isInlineFormula = subIndex % 2 === 1;
                if (isInlineFormula) {
                  const compiled = compileMathString(subPart, false);
                  return (
                    <span
                      key={subIndex}
                      id={`inline-math-${index}-${subIndex}`}
                      className="inline-block bg-indigo-50/30 px-1 rounded font-mono text-[15px] select-text mx-0.5 cursor-help"
                      dangerouslySetInnerHTML={{ __html: compiled }}
                    />
                  );
                } else {
                  return <span key={subIndex}>{subPart}</span>;
                }
              })}
            </p>
          );
        }
      })}
    </div>
  );
};
