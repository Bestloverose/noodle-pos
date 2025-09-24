import React from 'react'

export function ImageBanner(){
  return (
    <div style={{height:220, position:'relative', borderRadius:16, overflow:'hidden', background:'#111'}}>
      <img
        src="/images/hero.jpg"
        alt="ร้านก๋วยเตี๋ยว"
        style={{position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover', opacity:.85}}
        onError={(e:any)=>{ e.currentTarget.style.opacity = '0' }}
      />
      {/* ชั้นทับสำหรับทำให้ตัวหนังสืออ่านง่าย + จัดกลาง */}
      <div
        style={{
          position:'absolute',
          inset:0,
          display:'flex',
          alignItems:'center',        // จัดแนวแกนตั้ง -> กลาง
          justifyContent:'center',    // จัดแนวแกนนอน -> กลาง
          padding:16,
          background:'linear-gradient(180deg,rgba(0,0,0,.25),rgba(0,0,0,.35))'
        }}
      >
        <div
          style={{
            color:'#fff',
            fontWeight:900,
            fontSize:'clamp(28px, 4.5vw, 40px)',  // โตขึ้นนิด + responsive
            letterSpacing:'.5px',
            textAlign:'center',
            textShadow:'0 2px 8px rgba(0,0,0,.45)'
          }}
        >
          Noodle House
        </div>
      </div>
    </div>
  )
}
