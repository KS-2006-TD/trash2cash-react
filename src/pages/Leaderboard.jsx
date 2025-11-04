import React from 'react'

export default function Leaderboard(){
  return (
    <div className="container">
      <h2 className="text-2xl font-bold">🏆 Leaderboard</h2>
      <p className="text-slate-500">Top environmental champions</p>
      <div className="card mt-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="profile-circle w-14 h-14 flex items-center justify-center text-white">K</div>
          <div>
            <div className="font-semibold">Your Rank</div>
            <div className="text-slate-500">#-</div>
          </div>
        </div>
        <div className="font-semibold">Your Points<br/>0</div>
      </div>

      <div className="card mt-4 center-empty">No rankings yet. Be the first to contribute!</div>
    </div>
  )
}
