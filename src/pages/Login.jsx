import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const nav = useNavigate()
  return (
    <div className="min-h-[80vh] flex items-center">
      <div className="mx-auto max-w-md w-full card text-center">
        <h1 className="text-2xl font-bold">Welcome to Trash2Cash</h1>
        <p className="text-sm text-slate-500">Sign in to continue</p>
        <div className="mt-6">
          <button onClick={()=>nav('/dashboard')} className="bg-white border px-4 py-2 rounded-lg w-full">Continue with Google</button>
        </div>
        <div className="my-4 text-slate-400">OR</div>
        <form onSubmit={(e)=>{e.preventDefault(); nav('/dashboard')}}>
          <input required placeholder="you@example.com" className="w-full border rounded-lg p-3 mb-3" />
          <input required placeholder="Password" type="password" className="w-full border rounded-lg p-3 mb-3" />
          <button className="bg-green-600 text-white rounded-lg py-3 w-full">Sign in</button>
        </form>
      </div>
    </div>
  )
}
