import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Protected from '../../components/Protected'
import { api } from '../../api'

export default function Admin(){
  const [data, setData] = useState(null)
  useEffect(()=>{ api.adminDashboard().then(setData).catch(console.error) },[])
  return (
    <Protected role="ADMIN">
      <div className="card">
        <h2>Admin Dashboard</h2>
        {data && (
          <div className="grid">
            <div className="card"><h3>Total Users</h3><div style={{fontSize:32}}>{data.totalUsers}</div></div>
            <div className="card"><h3>Total Stores</h3><div style={{fontSize:32}}>{data.totalStores}</div></div>
            <div className="card"><h3>Total Ratings</h3><div style={{fontSize:32}}>{data.totalRatings}</div></div>
          </div>
        )}
        <div style={{display:'flex', gap:12, marginTop:12}}>
          <Link className="btn" to="/admin/users">Manage Users</Link>
          <Link className="btn secondary" to="/admin/stores">Manage Stores</Link>
        </div>
      </div>
    </Protected>
  )
}
