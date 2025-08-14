import React, { useEffect, useState } from 'react'
import { api } from '../api'
import Protected from '../components/Protected'
import RatingStars from '../components/RatingStars'

export default function Stores(){
  const [query, setQuery] = useState({ page:1, pageSize:20, sortBy:'name', sortOrder:'asc' })
  const [list, setList] = useState({ data:[], total:0 })
  const [err, setErr] = useState(''); const [msg, setMsg] = useState('')

  const load = ()=> api.stores(query).then(setList)
  useEffect(()=>{ load() }, [JSON.stringify(query)])

  const setQ = (k,v)=> setQuery(s=>({...s,[k]:v}))
  const rate = async (id, value)=>{
    setErr(''); setMsg('')
    try { await api.rate(id, value); setMsg('Saved'); load() } catch(e){ setErr(e.message) }
  }

  return (
    <Protected role={['USER','ADMIN','OWNER']}>
      <div className="card">
        <h2>All Stores</h2>
        <div style={{display:'flex', gap:8, flexWrap:'wrap'}}>
          <input placeholder="Search Name" onChange={e=>setQ('name', e.target.value)} />
          <input placeholder="Search Address" onChange={e=>setQ('address', e.target.value)} />
          <select onChange={e=>setQ('sortBy', e.target.value)} defaultValue="name">
            <option value="name">Sort: Name</option>
            <option value="address">Address</option>
          </select>
          <select onChange={e=>setQ('sortOrder', e.target.value)} defaultValue="asc">
            <option value="asc">ASC</option>
            <option value="desc">DESC</option>
          </select>
        </div>
        <table>
          <thead>
            <tr><th>Name</th><th>Address</th><th>Overall Rating</th><th>My Rating</th><th>Action</th></tr>
          </thead>
          <tbody>
            {list.data.map(s => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.address}</td>
                <td>{s.overallRating?.toFixed?.(2)}</td>
                <td><RatingStars value={s.myRating||0} onChange={(v)=>rate(s.id, v)} /></td>
                <td><button className="btn" onClick={()=>rate(s.id, (s.myRating||0)+1>5?5:(s.myRating||0)+1)}>+1 Star</button></td>
              </tr>
            ))}
          </tbody>
        </table>
        {msg && <div className="success">{msg}</div>}
        {err && <div className="error">{err}</div>}
        <div style={{marginTop:8}}>Total: {list.total}</div>
      </div>
    </Protected>
  )
}
