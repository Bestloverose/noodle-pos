import React from 'react'
export function ImageBanner(){ return (<div style={{height:200,position:'relative',borderRadius:16,overflow:'hidden',background:'#111'}}>
  <img src="/images/hero.jpg" alt="ร้านก๋วยเตี๋ยว" style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',opacity:.85}} onError={(e:any)=>{e.currentTarget.style.opacity=0}}/>
  <div style={{position:'absolute',inset:0,display:'flex',alignItems:'flex-end',padding:16,background:'linear-gradient(90deg,rgba(0,0,0,.55),transparent)'}}>
    <div style={{color:'#fff',fontWeight:800,fontSize:22}}>Noodle House</div>
  </div>
</div>) }