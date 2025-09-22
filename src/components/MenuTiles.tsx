import React from 'react'
import { BROTHS, NOODLES, PROTEINS } from '../data/menu'
function Tile({img,title,price,active,onClick}:{img?:string;title:string;price?:number;active?:boolean;onClick:()=>void}){
  return (<button type="button" className={'tile '+(active?'active':'')} onClick={onClick}>
    <div className="img">{img?<img src={img} alt={title} style={{width:'100%',height:'100%',objectFit:'cover'}}/>:null}</div>
    <div className="body"><div className="title">{title}</div>{typeof price!=='undefined' && <div className="muted">+{price}</div>}</div>
  </button>)
}
export function NoodleTiles({value,onChange}:{value?:string;onChange:(v:string)=>void}){
  return (<div><div className="title" style={{marginBottom:8}}>เลือกเส้น</div><div className="tiles">{NOODLES.map(n=>(<Tile key={n.id} img={n.img} title={n.label} price={n.price} active={value===n.id} onClick={()=>onChange(n.id)}/>))}</div></div>)
}
export function ProteinTiles({value,onChange}:{value?:string;onChange:(v:string)=>void}){
  return (<div><div className="title" style={{marginBottom:8}}>เลือกเนื้อ/หมู</div><div className="tiles">{PROTEINS.map(n=>(<Tile key={n.id} img={n.img} title={n.label} price={n.price} active={value===n.id} onClick={()=>onChange(n.id)}/>))}</div></div>)
}
export function BrothTiles({value,onChange}:{value?:string;onChange:(v:string)=>void}){
  return (<div><div className="title" style={{marginBottom:8}}>เลือกน้ำซุป</div><div className="tiles">{BROTHS.map(n=>(<Tile key={n.id} img={n.img} title={n.label} price={n.price||undefined} active={value===n.id} onClick={()=>onChange(n.id)}/>))}</div></div>)
}