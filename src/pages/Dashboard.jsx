import React from 'react'
import { Link } from 'react-router-dom'

export default function Dashboard(){
  return (
    <div className="container">
      <div className="text-3xl font-bold">Welcome back, <span className="text-green-600">Kiran!</span> 👋</div>
      <p className="text-slate-500">Your impact is growing every day. Keep it up!</p>
      <div className="grid grid-cols-3 gap-4 mt-6">
        <div className="card kpi" style={{background:'linear-gradient(90deg,#ffd36f,#ffb347)'}}>Wallet Balance<br/><div className="text-2xl mt-2">0 points</div></div>
        <div className="card kpi" style={{background:'linear-gradient(90deg,#8df3bf,#22d48f)'}}>Plastic Collected<br/><div className="text-2xl mt-2">0 kg</div></div>
        <div className="card kpi" style={{background:'linear-gradient(90deg,#a7f0ff,#5cc8ff)'}}>CO₂ Saved<br/><div className="text-2xl mt-2">0 kg</div></div>
      </div>

      <div className="flex gap-4 mt-6">
        <div className="card flex-1">
          <div className="flex justify-between items-center"><div className="font-semibold">Recent Submissions</div><Link to="/submit" className="text-sm text-slate-500">View All ➜</Link></div>
          <div className="center-empty">
            <div>No submissions yet</div>
            <Link to="/submit" className="mt-3 bg-green-600 text-white px-4 py-2 rounded-lg">Submit Your First Waste</Link>
          </div>
        </div>
        <div className="card flex-1">
          <div className="font-semibold">Recent Transactions</div>
          <div className="center-empty">No transactions yet</div>
        </div>
      </div>
      <Link to="/submit" className="big-cta">Submit New Waste</Link>
    </div>
  )
}
