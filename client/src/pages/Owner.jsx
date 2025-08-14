import React, { useEffect, useState } from 'react'
import Protected from '../components/Protected'
import { api } from '../api'

export default function Owner(){
  const [data, setData] = useState({ data:[], average:0 })
  useEffect(()=>{ api.ownerRatings().then(setData) },[])
  return (
    <Protected role="OWNER">
      <div className="card">
        <h2>My Store Ratings</h2>
        <div className="card">Average: {data.average?.toFixed?.(2)}</div>
        <table>
          <thead><tr><th>User</th><th>Rating</th></tr></thead>
          <tbody>
            {data.data.map(r => <tr key={r.id}><td>{r.userName}</td><td>{r.value}</td></tr>)}
          </tbody>
        </table>
      </div>
    </Protected>
  )
}
