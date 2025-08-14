import React, { useEffect, useState } from 'react'
import Protected from '../../components/Protected'
import { api } from '../../api'

export default function Users(){
  const [query, setQuery] = useState({ page:1, pageSize:20, sortBy:'name', sortOrder:'asc' })
  const [list, setList] = useState({ data:[], total:0 })
  const [form, setForm] = useState({ name:'', email:'', address:'', password:'', role:'USER' })
  const [err, setErr] = useState(''); const [msg, setMsg] = useState('')

  const load = ()=> api.adminListUsers(query).then(setList)
  useEffect(()=>{ load() }, [JSON.stringify(query)])

  const changeForm = (k,v)=> setForm(s=>({...s,[k]:v}))
  const create = async (e)=>{
    e.preventDefault(); setErr(''); setMsg('')
    try { await api.adminCreateUser(form); setMsg('User created'); load() } catch (e){ setErr(e.message) }
  }

  const setQ = (k,v)=> setQuery(s=>({...s,[k]:v}))

  return (
    <Protected role="ADMIN">
      <div className="card">
        <h2>Users</h2>
        <div className="grid">
          <div className="card">
            <h3>Create User</h3>
            <form className="form" onSubmit={create}>
              <input placeholder="Full Name (20-60)" value={form.name} onChange={e=>changeForm('name', e.target.value)} />
              <input placeholder="Email" value={form.email} onChange={e=>changeForm('email', e.target.value)} />
              <input placeholder="Address" value={form.address} onChange={e=>changeForm('address', e.target.value)} />
              <input placeholder="Password" type="password" value={form.password} onChange={e=>changeForm('password', e.target.value)} />
              <select value={form.role} onChange={e=>changeForm('role', e.target.value)}>
                <option>USER</option>
                <option>OWNER</option>
                <option>ADMIN</option>
              </select>
              <button className="btn">Create</button>
            </form>
            {msg && <div className="success">{msg}</div>}
            {err && <div className="error">{err}</div>}
          </div>
          <div className="card" style={{ maxWidth: '100%', overflow: 'hidden' }}>
            <h3>List</h3>
            <div style={{display:'flex', gap:8, flexWrap:'wrap'}}>
              <input placeholder="Name" onChange={e=>setQ('name', e.target.value)} />
              <input placeholder="Email" onChange={e=>setQ('email', e.target.value)} />
              <input placeholder="Address" onChange={e=>setQ('address', e.target.value)} />
              <select onChange={e=>setQ('role', e.target.value)}>
                <option value="">Any role</option>
                <option>USER</option>
                <option>OWNER</option>
                <option>ADMIN</option>
              </select>
              <select onChange={e=>setQ('sortBy', e.target.value)} defaultValue="name">
                <option value="name">Sort: Name</option>
                <option value="email">Email</option>
                <option value="address">Address</option>
                <option value="role">Role</option>
              </select>
              <select onChange={e=>setQ('sortOrder', e.target.value)} defaultValue="asc">
                <option value="asc">ASC</option>
                <option value="desc">DESC</option>
              </select>
            </div>
            <div style={{overflowX: 'auto', marginTop: 8}}>
              <table style={{minWidth: 600}}>
                <thead>
                  <tr><th>Name</th><th>Email</th><th>Address</th><th>Role</th><th>Rating (if owner)</th></tr>
                </thead>
                <tbody>
                  {list.data.map(u => (
                    <tr key={u.id}>
                      <td>{u.name}</td><td>{u.email}</td><td>{u.address}</td><td>{u.role}</td><td>{u.rating ?? '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={{marginTop:8}}>Total: {list.total}</div>
          </div>
        </div>
      </div>
    </Protected>
  )
}
