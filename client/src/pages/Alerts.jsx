import React, { useEffect, useState } from 'react'

export default function Alerts() {
  const token = localStorage.getItem('token')
  const [alerts, setAlerts] = useState([])
  const [form, setForm] = useState({ keywords:'', location:'', frequency:'daily' })

  const load = async () => {
    const res = await fetch('/api/alerts/me', { headers: { Authorization: `Bearer ${token}` }})
    setAlerts(await res.json())
  }
  useEffect(() => { load() }, [])

  const create = async (e) => {
    e.preventDefault()
    await fetch('/api/alerts/create', {
      method:'POST',
      headers: { 'Content-Type':'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(form)
    })
    setForm({ keywords:'', location:'', frequency:'daily' })
    load()
  }

  return (
    <div className="grid md:grid-cols-2 gap-4">
      <form onSubmit={create} className="card">
        <h2 className="text-xl font-bold mb-2">Create Alert</h2>
        <input className="input mb-2" placeholder="Keywords" value={form.keywords} onChange={e=>setForm({...form, keywords:e.target.value})} />
        <input className="input mb-2" placeholder="Location" value={form.location} onChange={e=>setForm({...form, location:e.target.value})} />
        <select className="input mb-2" value={form.frequency} onChange={e=>setForm({...form, frequency:e.target.value})}>
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>
        <button className="btn w-fit">Save</button>
      </form>
      <div className="grid gap-2">
        {alerts.map(a => (
          <div key={a.id} className="card">
            <div className="font-semibold">{a.keywords || 'Any'} in {a.location || 'Anywhere'}</div>
            <div className="text-sm text-gray-600">Frequency: {a.frequency}</div>
          </div>
        ))}
        {alerts.length === 0 && <div className="card">No alerts yet.</div>}
      </div>
    </div>
  )
}
