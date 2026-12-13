// Keep old answers together with the exact questions and rubrics they were written for.
const selected=new URLSearchParams(globalThis.location?.search).get('term');
export const midterm=selected==='mid';
export const previous=selected==='previous';
export const current=!midterm&&!previous;
export const termName=midterm?'중간':previous?'이전 기말':'기말';
export const termId=midterm?'mid':previous?'end':'end-2';
export const legacyStudy='infosec-study-semester-v1';
export const legacyFinal='infosec-semester-final-progress-v2';
export const encryptedFinal='infosec-semester-final-progress-v1';
export function hasEarlierAnswers(finalOnly=false){
 if(!current)return false;
 try{
  return (finalOnly?[legacyFinal,encryptedFinal]:[legacyStudy,legacyFinal,encryptedFinal])
    .some(key=>{const value=localStorage.getItem(key);return value&&value!=='null';});
 }catch{return false;}
}
