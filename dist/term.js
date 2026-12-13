// A separate document per term keeps URLs, timers, and saved records independent.
export const midterm = new URLSearchParams(globalThis.location?.search).get('term') === 'mid';
export const termName = midterm ? '중간' : '기말';
