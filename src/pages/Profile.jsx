import React from 'react'

export default function Profile(){
  return (
    <div className="container">
      <div className="card" style={{background:'linear-gradient(90deg,#0aa16f,#21c388)',color:'white',display:'flex',alignItems:'center',gap:16}}>
        <div className="profile-circle" style={{width:80,height:80,fontSize:28}}>K</div>
        <div>
          <div className="font-bold text-lg">Kiran sai Panguluri</div>
          <div className="text-sm text-white/80">kiransaipanguluri@gmail.com • Joined 11/2/2025</div>
        </div>
        <div className="ml-auto"><button className="bg-white text-green-600 px-3 py-2 rounded-lg">Download Certificate</button></div>
      </div>

      <div className="grid grid-cols-4 gap-4 mt-4">
        <div className="card">Wallet Balance<br/><div className="font-bold">0 pts</div></div>
        <div className="card">Plastic Collected<br/><div className="font-bold">0 kg</div></div>
        <div className="card">CO₂ Saved<br/><div className="font-bold">0 kg</div></div>
        <div className="card">Verified Collections<br/><div className="font-bold">0</div></div>
      </div>

      <div className="card mt-4">
        <div className="font-semibold">Achievements & Badges</div>
        <div className="grid grid-cols-3 gap-3 mt-3">
          <div className="p-4 border rounded-lg text-slate-500">First Step<br/><div className="text-sm">Made your first collection</div></div>
          <div className="p-4 border rounded-lg text-slate-500">Dedicated Collector<br/><div className="text-sm">10 verified collections</div></div>
          <div className="p-4 border rounded-lg text-slate-500">Eco Warrior<br/><div className="text-sm">Collected 50kg of plastic</div></div>
        </div>
      </div>

      <div className="card mt-4">
        <div className="font-semibold">Next Milestones</div>
        <div className="text-sm text-slate-500 mt-2">Plastic Collection Goal — 0 / 100 kg</div>
      </div>
    </div>
  )
}
