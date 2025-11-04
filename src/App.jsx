import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Submit from './pages/Submit'
import Wallet from './pages/Wallet'
import Leaderboard from './pages/Leaderboard'
import Impact from './pages/Impact'
import Profile from './pages/Profile'
import Login from './pages/Login'

function Header(){
  return (
    <header className="header">
      <div className="flex items-center gap-3">
        <div className="logo">T2C</div>
        <div>
          <div className="font-bold">Trash2Cash</div>
          <div className="text-sm text-slate-500">Clean Earth, Earn Rewards</div>
        </div>
      </div>
      <nav className="ml-6 flex gap-4 text-slate-600">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/submit">Submit</Link>
        <Link to="/wallet">Wallet</Link>
        <Link to="/leaderboard">Leaderboard</Link>
        <Link to="/impact">Impact</Link>
      </nav>
      <div className="ml-auto flex items-center gap-3">
        <div className="px-3 py-1 rounded-full bg-yellow-300 text-slate-800 font-semibold">0 pts</div>
        <div className="profile-circle">K</div>
      </div>
    </header>
  )
}

export default function App(){
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Login/>} />
        <Route path="/dashboard" element={<Dashboard/>} />
        <Route path="/submit" element={<Submit/>} />
        <Route path="/wallet" element={<Wallet/>} />
        <Route path="/leaderboard" element={<Leaderboard/>} />
        <Route path="/impact" element={<Impact/>} />
        <Route path="/profile" element={<Profile/>} />
      </Routes>
    </>
  )
}
