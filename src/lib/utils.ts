export function formatTHB(n:number){ return new Intl.NumberFormat('th-TH',{style:'currency',currency:'THB',maximumFractionDigits:0}).format(n||0); }
export function startOfTodayEpoch(){ const d=new Date(); d.setHours(0,0,0,0); return d.getTime(); }
export function nextQueueNo(prefix='A'){ const d=new Date(); d.setHours(0,0,0,0); const key='noodle-queue';
  let data:{date:number;count:number}={date:d.getTime(),count:0}; try{data=JSON.parse(localStorage.getItem(key)||'')}catch{}
  if(data.date!==d.getTime()) data={date:d.getTime(),count:0}; data.count+=1; localStorage.setItem(key, JSON.stringify(data));
  return prefix+String(data.count).padStart(3,'0'); }