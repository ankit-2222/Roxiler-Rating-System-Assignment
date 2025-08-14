import React, { useEffect, useState } from 'react'
import Protected from '../components/Protected'
import { api } from '../api'

export default function Profile(){
  const [me, setMe] = useState(null)
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState(''); const [err, setErr] = useState('')

  useEffect(()=>{ api.me().then(setMe) },[])

  const submit = async (e)=>{
    e.preventDefault(); setErr(''); setMsg('')
    try { await api.changePassword(password); setMsg('Password updated') } catch(e){ setErr(e.message) }
  }

  return (
    <Protected role={['USER','ADMIN','OWNER']}>
      <div className="card">
        <h2>Profile</h2>
        {me && (
          <div className="grid">
            <div className="card">
              <div><b>Name:</b> {me.name}</div>
              <div><b>Email:</b> {me.email}</div>
              <div><b>Address:</b> {me.address}</div>
              <div><b>Role:</b> {me.role}</div>
            </div>
            <div className="card">
              <h3>Change Password</h3>
              <form className="form" onSubmit={submit}>
                <input placeholder="New password (8-16, 1 uppercase, 1 special)" value={password} type="password" onChange={e=>setPassword(e.target.value)} />
                <button className="btn">Update</button>
              </form>
              {msg && <div className="success">{msg}</div>}
              {err && <div className="error">{err}</div>}
            </div>
          </div>
        )}
      </div>
    </Protected>
  )
}
