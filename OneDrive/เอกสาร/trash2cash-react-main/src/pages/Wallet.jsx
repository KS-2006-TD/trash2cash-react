import React from 'react'

export default function Wallet(){
  return (
    <div className="container">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">My Wallet</h2>
          <p className="text-slate-500">Track your earnings and redemptions</p>
        </div>
        <div className="text-right">
          <div className="font-semibold">Available Balance</div>
          <div className="p-4 rounded-lg" style={{background:'linear-gradient(90deg,#ffb347,#ffd36f)'}}>0 points<br/><span className="text-sm text-slate-600">≈ $0.00 value</span></div>
        </div>
      </div>

      <div className="flex gap-4 mt-6">
        <div className="card flex-1">Total Earned<br/><div className="text-green-600 font-bold">+0</div></div>
        <div className="card flex-1">Total Redeemed<br/><div className="text-red-500 font-bold">0</div></div>
        <div className="card flex-1">Transactions<br/><div className="font-bold">0</div></div>
      </div>

      <div className="card mt-6">
        <div className="font-semibold">Transaction History</div>
        <div className="center-empty">No transactions yet</div>
      </div>

      <div className="card mt-4">
        <div className="font-semibold">All Submissions</div>
        <div className="center-empty">No submissions yet</div>
      </div>
    </div>
  )
}
