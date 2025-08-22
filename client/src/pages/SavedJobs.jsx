import React, { useEffect, useState } from 'react'

export default function SavedJobs() {
  const [items, setItems] = useState([])
  const token = localStorage.getItem('token')

  useEffect(() => {
    fetch('/api/saved/me', { headers: { Authorization: `Bearer ${token}` }})
      .then(r=>r.json()).then(setItems)
  }, [])

  return (
    <div className="grid gap-3">
      {items.map(s => (
        <a href={`/jobs/${s.job_id}`} key={s.id} className="card block">
          <div className="font-semibold">{s.title}</div>
          <div className="text-sm text-gray-600">{s.company} • {s.location}</div>
        </a>
      ))}
      {items.length === 0 && <div>No saved jobs yet.</div>}
    </div>
  )
}
