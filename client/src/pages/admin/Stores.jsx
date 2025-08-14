import React, { useEffect, useState } from 'react'
import Protected from '../../components/Protected'
import { api } from '../../api'

export default function StoresAdmin(){
  const [query, setQuery] = useState({ page:1, pageSize:20, sortBy:'name', sortOrder:'asc' })
  const [list, setList] = useState({ data:[], total:0 })
  const [form, setForm] = useState({ name:'', email:'', address:'', ownerId:'' })
  const [msg, setMsg] = useState(''); const [err, setErr] = useState('')

  const load = ()=> api.adminListStores(query).then(setList)
  useEffect(()=>{ load() }, [JSON.stringify(query)])

  const changeForm = (k,v)=> setForm(s=>({...s,[k]:v}))
  const create = async (e)=>{
    e.preventDefault(); setErr(''); setMsg('')
    try { await api.adminCreateStore({ ...form, ownerId: form.ownerId? Number(form.ownerId): undefined }); setMsg('Store created'); load() } catch (e){ setErr(e.message) }
  }

  const setQ = (k,v)=> setQuery(s=>({...s,[k]:v}))

  return (
    <Protected role="ADMIN">
      <div className="card">
        <h2>Stores</h2>
        <div className="grid">
          <div className="card">
            <h3>Create Store</h3>
            <form className="form" onSubmit={create}>
              <input placeholder="Store Name (20-60)" value={form.name} onChange={e=>changeForm('name', e.target.value)} />
              <input placeholder="Email" value={form.email} onChange={e=>changeForm('email', e.target.value)} />
              <input placeholder="Address" value={form.address} onChange={e=>changeForm('address', e.target.value)} />
              <input placeholder="Owner ID (optional)" value={form.ownerId} onChange={e=>changeForm('ownerId', e.target.value)} />
              <button className="btn">Create</button>
            </form>
            {msg && <div className="success">{msg}</div>}
            {err && <div className="error">{err}</div>}
          </div>
          <div className="card">
            <h3>List</h3>
            <div style={{display:'flex', gap:8, flexWrap:'wrap'}}>
              <input placeholder="Name" onChange={e=>setQ('name', e.target.value)} />
              <input placeholder="Email" onChange={e=>setQ('email', e.target.value)} />
              <input placeholder="Address" onChange={e=>setQ('address', e.target.value)} />
              <select onChange={e=>setQ('sortBy', e.target.value)} defaultValue="name">
                <option value="name">Sort: Name</option>
                <option value="email">Email</option>
                <option value="address">Address</option>
              </select>
              <select onChange={e=>setQ('sortOrder', e.target.value)} defaultValue="asc">
                <option value="asc">ASC</option>
                <option value="desc">DESC</option>
              </select>
            </div>
            <table>
              <thead>
                <tr><th>Name</th><th>Email</th><th>Address</th><th>Rating</th></tr>
              </thead>
              <tbody>
                {list.data.map(s => (
                  <tr key={s.id}>
                    <td>{s.name}</td><td>{s.email}</td><td>{s.address}</td><td>{s.rating?.toFixed?.(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{marginTop:8}}>Total: {list.total}</div>
          </div>
        </div>
      </div>
    </Protected>
  )
}
