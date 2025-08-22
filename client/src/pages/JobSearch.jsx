import React, { useEffect, useState } from 'react'

export default function JobSearch() {
  const [q, setQ] = useState('')
  const [location, setLocation] = useState('')
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(false)
  const token = localStorage.getItem('token')

  const search = async (e) => {
    e?.preventDefault()
    setLoading(true)
    const params = new URLSearchParams({ q, location })
    const res = await fetch('/api/jobs/search?' + params.toString(), {
      headers: { Authorization: `Bearer ${token}` }
    })
    const data = await res.json()
    setJobs(data)
    setLoading(false)
  }

  useEffect(() => { search() }, [])

  return (
    <div>
      <form onSubmit={search} className="card mb-4 grid md:grid-cols-4 gap-2">
        <input className="input" placeholder="Keywords (React, Node...)" value={q} onChange={e=>setQ(e.target.value)} />
        <input className="input" placeholder="Location" value={location} onChange={e=>setLocation(e.target.value)} />
        <button className="btn md:col-span-1">Search</button>
      </form>

      {loading && <div>Loading...</div>}
      <div className="grid gap-3">
        {jobs.map(j => (
          <a key={j.id} href={`/jobs/${j.id}`} className="card block hover:shadow-lg">
            <div className="flex justify-between">
              <div>
                <h3 className="text-lg font-bold">{j.title}</h3>
                <div className="text-sm text-gray-600">{j.company} • {j.location}</div>
              </div>
              <div className="text-sm text-gray-700">{j.job_type}</div>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}
