import React from 'react'

export default function Submit(){
  return (
    <div className="container">
      <h1 className="text-2xl font-bold">Submit Waste Collection ✨</h1>
      <p className="text-slate-500">Upload a photo and earn rewards for your environmental contribution</p>
      <div className="card mt-4">
        <div className="font-semibold">Collection Details</div>
        <form onSubmit={(e)=>{e.preventDefault(); alert('Submitted (demo)')}} className="mt-4">
          <div>
            <label className="text-sm text-slate-500">Photo of Collected Waste *</label>
            <div className="card mt-2 border-dashed border-2 border-slate-100 text-center py-8">Click to upload or take photo<br/><span className="text-sm text-slate-400">PNG, JPG up to 10MB</span></div>
          </div>
          <div className="mt-4">
            <label className="text-sm text-slate-500">Collection Location *</label>
            <input className="w-full border rounded-lg p-3 mt-2" placeholder="Enter location or use GPS" />
          </div>
          <div className="flex gap-4 mt-4">
            <div className="flex-1">
              <label className="text-sm text-slate-500">Waste Type *</label>
              <select className="w-full border rounded-lg p-3 mt-2"><option>Mixed Plastic</option><option>PET</option><option>HDPE</option></select>
            </div>
            <div style={{width:160}}>
              <label className="text-sm text-slate-500">Estimated Weight (kg) *</label>
              <input className="w-full border rounded-lg p-3 mt-2" placeholder="e.g., 2.5" />
            </div>
          </div>
          <div className="mt-4">
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg">Submit for Verification</button>
          </div>
        </form>
      </div>

      <div className="card mt-4" style={{background:'linear-gradient(90deg,#0ab97b,#16c88f)',color:'white'}}>
        <div className="font-semibold">📷 Photo Tips for Best Results</div>
        <ul className="mt-2 space-y-1">
          <li>Clear Visibility — make sure waste is visible</li>
          <li>Good Lighting — take photos in daylight</li>
          <li>Show Container — include collection bag or container</li>
          <li>Be Honest — accurate weight estimates</li>
        </ul>
      </div>
    </div>
  )
}
