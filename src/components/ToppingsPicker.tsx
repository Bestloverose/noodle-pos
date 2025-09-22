import React from 'react'
import { TOPPINGS } from '../data/menu'

export function ToppingsPicker({ values, onToggle }:{ values:string[]; onToggle:(id:string)=>void }){
  return (
    <div>
      <div className="title">เพิ่มพิเศษ</div>
      <div className="tiles">
        {TOPPINGS.map(t => {
          const active = values.includes(t.id);
          return (
            <button key={t.id} type="button" className={'tile '+(active?'active':'')} onClick={()=>onToggle(t.id)}>
              <div className="body">
                <div className="title">{t.label}</div>
                <div className="muted">+{t.price}</div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
