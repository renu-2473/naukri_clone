import React, { useEffect, useState } from 'react'

export default function Dashboard() {
  const [health, setHealth] = useState(null)

  useEffect(() => {
    fetch('/api/health').then(r=>r.json()).then(setHealth).catch(()=>setHealth({ok:false}))
  }, [])

  return (
    <div className="grid md:grid-cols-3 gap-4">
      <div className="card md:col-span-2">
        <h2 className="text-xl font-bold mb-2">Quick Actions</h2>
        <div className="flex gap-2">
          <a href="/search" className="btn">Search Jobs</a>
          <a href="/profile" className="btn bg-gray-800 hover:bg-black">Update Profile</a>
        </div>
      </div>
      <div className="card">
        <h2 className="text-xl font-bold mb-2">System</h2>
        <div className="text-sm">API health: {health?.ok ? '✅ OK' : '❌ Down'}</div>
      </div>
    </div>
  )
}
