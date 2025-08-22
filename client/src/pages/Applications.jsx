import React, { useEffect, useState } from 'react'

export default function Applications() {
  const [apps, setApps] = useState([])
  const token = localStorage.getItem('token')

  useEffect(() => {
    fetch('/api/applications/me', { headers: { Authorization: `Bearer ${token}` }})
      .then(r=>r.json()).then(setApps)
  }, [])

  return (
    <div className="grid gap-3">
      {apps.map(a => (
        <div key={a.id} className="card">
          <div className="flex justify-between">
            <div>
              <div className="font-semibold">{a.title}</div>
              <div className="text-sm text-gray-600">{a.company} • {a.location}</div>
            </div>
            <div className="text-sm">{a.status}</div>
          </div>
        </div>
      ))}
      {apps.length === 0 && <div>No applications yet.</div>}
    </div>
  )
}
