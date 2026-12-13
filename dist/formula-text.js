// Only trusted lesson notation is formatted. Treat text and inequalities as text first.
export function plain(value) {
  return value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
}
export function equation(formula) {
  const typeset=plain(formula)
    .replace(/\^([γδ]|u[₁₂]|φ\(n\)|\(−γ\))/gu,'<sup>$1</sup>')
    .replace(/_\{π\(i\)\}/gu,'<sub>π(i)</sub>');
  return '<div class="equation">'+typeset+'</div>';
}
