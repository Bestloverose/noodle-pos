import React, { useEffect, useMemo, useState } from 'react'
import './styles.css'
import type { DineMode, ItemInput, CartItem, SavedOrder } from './lib/types'
import { calcUnitPrice } from './lib/pricing'
import { formatTHB, nextQueueNo } from './lib/utils'
import { printTicket } from './lib/print'
import { LocalAdapter } from './lib/adapters'
import { ImageBanner } from './components/ImageBanner'
import { NoodleTiles, ProteinTiles, BrothTiles } from './components/MenuTiles'
import { ToppingsPicker } from './components/ToppingsPicker'
import { Cart } from './components/Cart'

const adapter = new LocalAdapter()

export default function App(){
  const [mode, setMode] = useState<DineMode | null>(null)
  const [form, setForm] = useState<ItemInput>({ qty:1, toppings:[], note:'' })
  const [cart, setCart] = useState<CartItem[]>([])
  const [todayTotal, setTodayTotal] = useState(0)
  const [todayCount, setTodayCount] = useState(0)
  const [closing, setClosing] = useState(false)
  const [lastQueue, setLastQueue] = useState<string | undefined>(undefined)
  const [paymentMethod, setPaymentMethod] = useState<'cash'|'qr'|null>(null)
  const [paymentStatus, setPaymentStatus] = useState<'paid'|'unpaid'>('unpaid')
  const [showQR, setShowQR] = useState(false)

  const unitPrice = useMemo(()=>calcUnitPrice(form),[form])
  const canAdd = !!form.noodle && !!form.protein && !!form.broth && (form.qty||0) > 0
  const grandTotal = useMemo(()=>cart.reduce((s,c)=>s+c.lineTotal,0),[cart])

  async function refreshToday(){
    const orders = await adapter.listTodayOrders()
    setTodayTotal(orders.reduce((s,o)=>s+(o.grandTotal||0),0))
    setTodayCount(orders.length)
  }
  useEffect(()=>{ refreshToday() }, [])

  useEffect(()=>{
    if(mode==='dine-in'){ setPaymentMethod('cash'); setPaymentStatus('unpaid'); }
    else if(mode==='take-away'){ setPaymentMethod('qr'); setPaymentStatus('unpaid'); }
    else { setPaymentMethod(null); setPaymentStatus('unpaid'); }
  }, [mode])

  function resetForm(){ setForm({ qty:1, toppings:[], note:'' }) }
  function addToCart(){
    if(!canAdd) return
    const lineTotal = unitPrice * (form.qty||0)
    const item: CartItem = { id:crypto.randomUUID(), unitPrice, lineTotal, createdAt:Date.now(), ...form }
    setCart(p=>[item, ...p]); resetForm()
  }
  function removeItem(id:string){ setCart(p=>p.filter(i=>i.id!==id)) }

  async function closeBillAndSave(){
    if(closing) return
    if(!mode || !cart.length) return
    if(mode==='take-away' && paymentMethod==='qr' && paymentStatus!=='paid'){ alert('สั่งกลับบ้านแบบ QR: โปรดยืนยันการชำระก่อนปิดบิล'); return; }
    setClosing(true)
    try{
      const queueNo = mode==='take-away' ? nextQueueNo('A') : undefined
      const order: Omit<SavedOrder,'id'> = { createdAt:Date.now(), items:cart, grandTotal, mode, queueNo }
      await adapter.saveOrder(order)
      setLastQueue(queueNo)
      setCart([])
      setPaymentStatus('unpaid')
      await refreshToday()
      alert(queueNo ? `สั่งซื้อสำเร็จ — คิว ${queueNo} — ยอด ${formatTHB(grandTotal)}` : `บันทึกออเดอร์แล้ว — ยอด ${formatTHB(grandTotal)}`)
      setMode(null) // กลับหน้าแรก
    } catch(e){
      console.error(e); alert('เกิดข้อผิดพลาดในการบันทึกออเดอร์')
    } finally {
      setClosing(false)
    }
  }

  return (<div style={{minHeight:'100vh',background:'linear-gradient(180deg,#fff,#f5f6fb 45%,#eef2f7)'}}>
    <ImageBanner/>
    <div className="container">
      <div className="grid md-2">
        <div className="card">
          <div className="h1">🍜 ระบบสั่งก๋วยเตี๋ยว</div>
          <div className="muted">ยอดขายวันนี้: <b>{formatTHB(todayTotal)}</b> • {todayCount} ออเดอร์</div>

          {mode && (
            <div className="mt-2" style={{display:'flex', gap:8, flexWrap:'wrap'}}>
              <button className="btn" onClick={()=>{ setMode(null); setCart([]); }}>
                ← กลับหน้าแรก
              </button>
            </div>
          )}

          {!mode ? (
            <div className="mt-4 grid" style={{gridTemplateColumns:'1fr 1fr', gap:12}}>
              <button className="btn btn-primary" onClick={()=>setMode('dine-in')}>ทานที่ร้าน</button>
              <button className="btn" onClick={()=>setMode('take-away')}>สั่งกลับบ้าน</button>
            </div>
          ) : (
            <>
              <div className="mt-4 grid">
                <NoodleTiles value={form.noodle} onChange={(v)=>setForm(f=>({...f,noodle:v}))}/>
                <div className="mt-4"><ProteinTiles value={form.protein} onChange={(v)=>setForm(f=>({...f,protein:v}))}/></div>
                <div className="mt-4"><BrothTiles value={form.broth} onChange={(v)=>setForm(f=>({...f,broth:v}))}/></div>
                <div className="mt-4"><ToppingsPicker values={form.toppings} onToggle={(id)=>setForm(f=>({...f,toppings:f.toppings.includes(id)?f.toppings.filter(x=>x!==id):[...f.toppings,id]}))}/></div>
              </div>

              <div className="mt-4 grid" style={{gridTemplateColumns:'1fr 1fr', gap:12}}>
                <div>
                  <div className="muted" style={{fontSize:12}}>จำนวน</div>
                  <div style={{display:'flex',gap:8}}>
                    <button className="btn" onClick={()=>setForm(f=>({...f, qty: Math.max(1,(f.qty||1)-1)}))}>-</button>
                    <input className="input" style={{width:64,textAlign:'center',fontWeight:700}} value={form.qty} onChange={(e)=>setForm(f=>({...f, qty: Math.max(1, Number(e.target.value)||1)}))}/>
                    <button className="btn" onClick={()=>setForm(f=>({...f, qty: (f.qty||1)+1}))}>+</button>
                  </div>
                </div>
                <div style={{textAlign:'right'}}>
                  <div className="muted" style={{fontSize:12}}>ราคา/ชาม</div>
                  <div style={{fontWeight:800,fontSize:20}}>{formatTHB(unitPrice||0)}</div>
                </div>
              </div>

              <div className="mt-2">
                <div className="muted" style={{fontSize:12}}>หมายเหตุ</div>
                <textarea value={form.note} onChange={(e)=>setForm(f=>({...f, note:e.target.value}))}/>
              </div>

              <div className="mt-4" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                <div><b>รวมรายการนี้:</b> {formatTHB(unitPrice * (form.qty||0))}</div>
                <button className="btn btn-primary" onClick={addToCart} disabled={!canAdd}>เพิ่มลงรายการ</button>
              </div>

              <div className="mt-4 card" style={{borderStyle:'dashed'}}>
                <div className="title">การชำระเงิน</div>
                <div style={{display:'flex', gap:8, marginTop:8}}>
                  <button className={'btn '+(paymentMethod==='qr'?'btn-primary':'')} onClick={()=>{ setPaymentMethod('qr'); }}>สแกน QR</button>
                  <button className={'btn '+(paymentMethod==='cash'?'btn-primary':'')} onClick={()=>{ setPaymentMethod('cash'); }}>เงินสด</button>
                </div>
                <div className="mt-2">สถานะ: <b>{paymentStatus==='paid'?'ชำระแล้ว':'ยังไม่ชำระ'}</b></div>
                {paymentMethod==='qr' && (
                  <div className="mt-2" style={{display:'flex', gap:8}}>
                    <button className="btn" onClick={()=> setShowQR(true)}>เปิด QR ร้าน</button>
                    <button className="btn" onClick={()=> setPaymentStatus('paid')}>ฉันชำระเงินแล้ว</button>
                  </div>
                )}
                {paymentMethod==='cash' && (
                  <div className="mt-2" style={{display:'flex', gap:8}}>
                    <button className="btn" onClick={()=> setPaymentStatus('paid')}>ทำเครื่องหมายว่าชำระแล้ว</button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        <div className="card">
          <div className="h1">รายการสั่งซื้อ</div>
          <div className="mt-2"><Cart items={cart} onRemove={(id)=>removeItem(id)}/></div>
          <div className="mt-4 footer">
            <div className="muted">ยอดรวมออเดอร์นี้: <b>{formatTHB(grandTotal)}</b></div>
            <div style={{display:'flex',gap:8}}>
              <button className="btn" onClick={()=>setCart([])} disabled={!cart.length}>ล้างรายการ</button>
              <button className="btn" onClick={()=>printTicket(mode||'dine-in', cart, grandTotal, lastQueue)} disabled={!cart.length}>พิมพ์บิล</button>
              <button className="btn btn-primary" onClick={closeBillAndSave} disabled={!cart.length || !mode || closing}>ปิดบิลและบันทึก</button>
            </div>
          </div>
          {lastQueue && <div className="mt-2 toast">คิวล่าสุด: <b>{lastQueue}</b></div>}
        </div>
      </div>
    </div>

    {showQR && (
      <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,.5)',display:'flex',alignItems:'center',justifyContent:'center',padding:16}}>
        <div style={{background:'#fff',border:'1px solid #e5e7eb',borderRadius:12,boxShadow:'0 20px 40px rgba(0,0,0,.2)',maxWidth:520,width:'100%'}}>
          <div style={{padding:12,borderBottom:'1px solid #eee',fontWeight:700}}>สแกนชำระเงิน (QR ร้าน)</div>
          <div style={{padding:16, maxHeight:'70vh', overflow:'auto'}}>
            <img src="/images/qr.png" alt="QR ร้าน" style={{width:'100%',height:'auto',display:'block',borderRadius:8}}/>
            <div className="muted" style={{marginTop:8}}>ยอดที่ต้องชำระ: <b>{formatTHB(grandTotal)}</b></div>
          </div>
          <div style={{padding:12,borderTop:'1px solid #eee',display:'flex',justifyContent:'flex-end',gap:8}}>
            <div style={{marginRight:'auto'}}>ยอดที่ต้องชำระ: <b>{formatTHB(grandTotal)}</b></div>
            <button className="btn" onClick={()=> setShowQR(false)}>ปิด</button>
            <button className="btn btn-primary" onClick={()=>{ setPaymentStatus('paid'); setShowQR(false); alert('ชำระเงินสำเร็จ — ยอด '+String(formatTHB(grandTotal))); }}>ฉันชำระเงินแล้ว</button>
          </div>
        </div>
      </div>
    )}
  </div>)
}