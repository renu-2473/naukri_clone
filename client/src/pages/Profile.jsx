import React, { useEffect, useState } from 'react'

export default function Profile() {
  const [form, setForm] = useState({ headline:'', location:'', resume_url:'', about_me:'' })
  const token = localStorage.getItem('token')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    fetch('/api/profile/me', { headers: { Authorization: `Bearer ${token}` }})
      .then(r=>r.json())
      .then(data => {
        if (data.profile) setForm({
          headline: data.profile.headline || '',
          location: data.profile.location || '',
          resume_url: data.profile.resume_url || '',
          about_me: data.profile.about_me || ''
        })
      })
  }, [])

  const save = async (e) => {
    e.preventDefault()
    const res = await fetch('/api/profile/me', {
      method:'POST',
      headers: { 'Content-Type':'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(form)
    })
    setSaved(res.ok)
  }

  return (
    <form onSubmit={save} className="card max-w-2xl">
      <h1 className="text-2xl font-bold mb-4">Profile</h1>
      <div className="grid gap-3">
        <div>
          <label className="label">Headline</label>
          <input className="input" value={form.headline} onChange={e=>setForm({...form, headline:e.target.value})} />
        </div>
        <div>
          <label className="label">Location</label>
          <input className="input" value={form.location} onChange={e=>setForm({...form, location:e.target.value})} />
        </div>
        <div>
          <label className="label">Resume URL</label>
          <input className="input" value={form.resume_url} onChange={e=>setForm({...form, resume_url:e.target.value})} />
        </div>
        <div>
          <label className="label">About</label>
          <textarea className="input" rows="4" value={form.about_me} onChange={e=>setForm({...form, about_me:e.target.value})} />
        </div>
        <button className="btn w-fit">Save</button>
        {saved && <div className="text-green-700 text-sm">Saved ✅</div>}
      </div>
    </form>
  )
}
