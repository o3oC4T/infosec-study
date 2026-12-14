// Escape the text before marking up recognized notation from the course.
export function plain(value) {
  return value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
}
export function notation(value) {
  return plain(value)
    .replace(/\^dₚ/gu,'<sup>d<sub>p</sub></sup>')
    .replace(/\^d_q/gu,'<sup>d<sub>q</sub></sup>')
    .replace(/dₚ/gu,'d<sub>p</sub>')
    .replace(/d_q/gu,'d<sub>q</sub>')
    .replace(/\^\(d mod \(([pq])−1\)\)/gu,'<sup>d mod ($1−1)</sup>')
    .replace(/\^(ed|\(p−1\)|\(n−1\))/gu,'<sup>$1</sup>')
    .replace(/\^([γδ]|u[₁₂]|φ\(n\)|\(−γ\))/gu,'<sup>$1</sup>')
    .replace(/_\{π\(i\)\}/gu,'<sub>π(i)</sub>');
}
export function equation(formula) {
  return '<div class="equation">'+notation(formula)+'</div>';
}
