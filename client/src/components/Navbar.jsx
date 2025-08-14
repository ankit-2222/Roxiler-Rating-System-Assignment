import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Navbar({ user, setUser }) {
  const nav = useNavigate();
  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    nav('/login');
  }
  return (
    <nav>
      <Link to="/">Home</Link>
      {user?.role === 'ADMIN' && <Link to="/admin">Admin</Link>}
      {user?.role === 'OWNER' && <Link to="/owner">Owner</Link>}
      <Link to="/stores">Stores</Link>
      <Link to="/profile">Profile</Link>
      <div style={{flex:1}} />
      {!user ? <Link to="/login">Login</Link> : <button onClick={logout}>Logout</button>}
    </nav>
  )
}
