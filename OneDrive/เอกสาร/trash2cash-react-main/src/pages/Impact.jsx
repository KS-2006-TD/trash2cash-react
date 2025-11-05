import React from 'react'

export default function Impact(){
  return (
    <div className="container max-w-7xl">
      <h2 className="text-2xl font-bold">🌎 Global Impact Dashboard</h2>
      <p className="text-slate-500">Measurable environmental change through community action</p>

      <div className="grid grid-cols-4 gap-4 mt-4">
        <div className="card">Plastic Collected<br/><div className="font-bold text-xl">0.0 kg</div></div>
        <div className="card">CO₂ Emissions Saved<br/><div className="font-bold text-xl">0.0 kg</div></div>
        <div className="card">Active Contributors<br/><div className="font-bold text-xl">0 users</div></div>
        <div className="card">Verified Collections<br/><div className="font-bold text-xl">0 submissions</div></div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-6">
        <div className="card">Collection Trend (demo)</div>
        <div className="card">Waste Type Distribution</div>
      </div>

      <div className="card mt-6" style={{background:'linear-gradient(90deg,#0aa16f,#21c388)',color:'white',textAlign:'center'}}>Together, We're Making a Difference! Every piece of plastic collected brings us closer to a cleaner planet.</div>
    </div>
  )
}
