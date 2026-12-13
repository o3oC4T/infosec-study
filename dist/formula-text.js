// Only trusted lesson notation is formatted. Treat text and inequalities as text first.
export function plain(value) {
  return value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
}
export function equation(formula) {
  const typeset=plain(formula)
    .replace(/\^dₚ/gu,'<sup>d<sub>p</sub></sup>')
    .replace(/\^d_q/gu,'<sup>d<sub>q</sub></sup>')
    .replace(/d_q/gu,'d<sub>q</sub>')
    .replace(/\^(ed|\(p−1\)|\(n−1\))/gu,'<sup>$1</sup>')
    .replace(/\^([γδ]|u[₁₂]|φ\(n\)|\(−γ\))/gu,'<sup>$1</sup>')
    .replace(/_\{π\(i\)\}/gu,'<sub>π(i)</sub>');
  return '<div class="equation">'+typeset+'</div>';
}
