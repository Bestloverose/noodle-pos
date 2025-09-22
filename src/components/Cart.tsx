import React from 'react'
import type { CartItem } from '../lib/types'
import { formatTHB } from '../lib/utils'

export function Cart({ items, onRemove }: { items: CartItem[]; onRemove: (id: string) => void }) {
  if (!items.length) return <div className="muted" style={{ textAlign: 'center' }}>ยังไม่มีรายการ</div>;
  return (
    <div className="card" style={{ padding: 0 }}>
      {items.map(i => (
        <div key={i.id} style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', gap: 8, padding: 12, borderBottom: '1px solid #eee' }}>
          <div>
            <div><b>×{i.qty}</b> • {i.noodle} / {i.protein} / {i.broth}</div>
            {i.toppings?.length ? <div className="muted" style={{ fontSize: 12 }}>{i.toppings.join(', ')}</div> : null}
            {i.note ? <div className="muted" style={{ fontSize: 12 }}>หมายเหตุ: {i.note}</div> : null}
          </div>
          <div style={{ fontWeight: 700, alignSelf: 'center' }}>{formatTHB(i.lineTotal)}</div>
          <div style={{ textAlign: 'right' }}>
            <button className="btn" onClick={() => onRemove(i.id)}>ลบ</button>
          </div>
        </div>
      ))}
    </div>
  )
}
