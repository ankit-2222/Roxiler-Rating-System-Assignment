import React, { useEffect, useState } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Login from './Login'
import Signup from './Signup'
import Admin from './admin/Admin'
import AdminUsers from './admin/Users'
import AdminStores from './admin/Stores'
import Stores from './Stores'
import Owner from './Owner'
import Profile from './Profile'
import { api } from '../api'

export default function App(){
  const [user, setUser] = useState(null);
  const nav = useNavigate();
  useEffect(() => { api.me().then(setUser).catch(()=>{}); }, []);
  return (
    <div>
      <Navbar user={user} setUser={setUser} />
      <div className="container">
        <Routes>
          <Route path="/" element={<div className="card"><h2>Welcome to Roxiler Ratings</h2><p>Rate your favorite stores 1-5 ⭐</p></div>} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/stores" element={<AdminStores />} />
          <Route path="/stores" element={<Stores />} />
          <Route path="/owner" element={<Owner />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
    </div>
  )
}
