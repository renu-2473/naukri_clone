import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function JobDetails() {
  const { id } = useParams()
  const [job, setJob] = useState(null)
  const [msg, setMsg] = useState('')
  const token = localStorage.getItem('token')

  useEffect(() => {
    fetch('/api/jobs/' + id, { headers: { Authorization: `Bearer ${token}` }})
      .then(r => r.json()).then(setJob)
  }, [id])

  const apply = async () => {
    setMsg('')
    const res = await fetch(`/api/applications/${id}/apply`, { method: 'POST', headers: { Authorization: `Bearer ${token}` }})
    const data = await res.json()
    if (!res.ok) setMsg(data.error || 'Failed to apply')
    else setMsg('Application submitted ✅')
  }

  const save = async () => {
    setMsg('')
    const res = await fetch(`/api/saved/${id}/save`, { method: 'POST', headers: { Authorization: `Bearer ${token}` }})
    const data = await res.json()
    if (!res.ok) setMsg(data.error || 'Failed to save')
    else setMsg('Saved ✅')
  }

  if (!job) return <div>Loading...</div>

  return (
    <div className="card">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold">{job.title}</h1>
          <div className="text-gray-600">{job.company} • {job.location}</div>
        </div>
        <div className="flex gap-2">
          <button onClick={save} className="btn bg-gray-800 hover:bg-black">Save</button>
          <button onClick={apply} className="btn">Apply</button>
        </div>
      </div>
      {msg && <div className="mt-2 text-sm">{msg}</div>}
      <hr className="my-4" />
      <h2 className="font-semibold mb-1">Description</h2>
      <p className="whitespace-pre-wrap">{job.description}</p>
      <h2 className="font-semibold mt-4 mb-1">Skills</h2>
      <div>{job.skills_required}</div>
    </div>
  )
}
