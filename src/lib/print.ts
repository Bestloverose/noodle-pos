import { BROTHS, NOODLES, PROTEINS, TOPPINGS } from "../data/menu"; import type { CartItem, DineMode } from "./types"; import { formatTHB } from "./utils";
export function printTicket(mode:DineMode, cart:CartItem[], grandTotal:number, queueNo?:string){
  const w = window.open('', '_blank', 'width=420,height=640'); if(!w) return;
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>Receipt</title>
  <style>*{font-family:ui-monospace,Menlo,monospace}body{padding:16px}h1{font-size:18px;margin:0 0 8px}
  small{color:#666}hr{border:none;border-top:1px dashed #ccc;margin:8px 0}.row{margin:10px 0}.badge{display:inline-block;border:1px solid #ddd;border-radius:8px;padding:2px 8px;margin-right:6px}.tot{font-weight:700}</style></head><body>
  <h1>บิลสั่งอาหาร (${mode==='dine-in'?'ทานที่ร้าน':'สั่งกลับบ้าน'})</h1>
  ${queueNo ? `<div><b>หมายเลขคิว: ${queueNo}</b></div>` : ""}
  <small>${new Date().toLocaleString('th-TH')}</small><hr/>
  ${cart.map((i,idx)=>`<div class='row'>
    <div><b>#${cart.length-idx}</b> ×${i.qty} — ${formatTHB(i.lineTotal)}</div>
    <div>${NOODLES.find(n=>n.id===i.noodle)?.label} / ${PROTEINS.find(n=>n.id===i.protein)?.label} / ${BROTHS.find(n=>n.id===i.broth)?.label}</div>
    <div>${(i.toppings||[]).map(t=>`<span class='badge'>${TOPPINGS.find(x=>x.id===t)?.label}</span>`).join(' ')}</div>
    ${i.note?`<div>หมายเหตุ: ${i.note}</div>`:''}
  </div>`).join('')}
  <hr/><div class='tot'>ยอดรวม: ${formatTHB(grandTotal)}</div><script>window.print()</script></body></html>`;
  w.document.write(html); w.document.close();
}