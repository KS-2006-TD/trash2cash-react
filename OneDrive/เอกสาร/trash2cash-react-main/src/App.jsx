import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Submit from './pages/Submit'
import Wallet from './pages/Wallet'
import Leaderboard from './pages/Leaderboard'
import Impact from './pages/Impact'
import Profile from './pages/Profile'
import RoleSelect from './pages/RoleSelect'
import RedeemRewards from './pages/RedeemRewards' // ✅ Added this import

function Header() {
  return (
    <header className="header">
      <div className="flex items-center gap-3">
        <div className="logo">T2C</div>
        <div>
          <div className="font-bold">Trash2Cash</div>
          <div className="text-sm text-slate-500">Clean Earth, Earn Rewards</div>
        </div>
      </div>

      {/* ✅ Navbar Links */}
      <nav className="ml-6 flex gap-4 text-slate-600">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/submit">Submit</Link>
        <Link to="/wallet">Wallet</Link>
        <Link to="/leaderboard">Leaderboard</Link>
        <Link to="/impact">Impact</Link>
        <Link to="/redeem">Redeem Rewards</Link> {/* ✅ Added Redeem Rewards link */}
      </nav>

      <div className="ml-auto flex items-center gap-3">
        <div className="px-3 py-1 rounded-full bg-yellow-300 text-slate-800 font-semibold">0 pts</div>
        <div className="profile-circle">B</div>
      </div>
    </header>
  )
}

export default function App() {
  return (
    <>
      <Routes>
        {/* ✅ Start at Role Selection Page */}
        <Route path="/" element={<RoleSelect />} />

        {/* ✅ Main pages (after selecting role) */}
        <Route
          path="/dashboard"
          element={
            <>
              <Header />
              <Dashboard />
            </>
          }
        />
        <Route
          path="/submit"
          element={
            <>
              <Header />
              <Submit />
            </>
          }
        />
        <Route
          path="/wallet"
          element={
            <>
              <Header />
              <Wallet />
            </>
          }
        />
        <Route
          path="/leaderboard"
          element={
            <>
              <Header />
              <Leaderboard />
            </>
          }
        />
        <Route
          path="/impact"
          element={
            <>
              <Header />
              <Impact />
            </>
          }
        />
        <Route
          path="/profile"
          element={
            <>
              <Header />
              <Profile />
            </>
          }
        />
        {/* ✅ Redeem Rewards Page Route */}
        <Route
          path="/redeem"
          element={
            <>
              <Header />
              <RedeemRewards />
            </>
          }
        />
      </Routes>
    </>
  )
}
