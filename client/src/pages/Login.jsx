import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { api } from '../api'

export default function Login({ setUser }){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const nav = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setErr('')
    try {
      const { token, user } = await api.login(email, password)
      localStorage.setItem('token', token)
      setUser(user)
      nav('/')
    } catch (e) {
      setErr(e.message)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'flex-start', // changed from center to flex-start
      justifyContent: 'center',
      paddingTop: '8vh' // add some top padding
    }}>
      <div className="card" style={{
        width: '100%',
        maxWidth: '350px',
        minWidth: '260px',
        padding: '2rem',
        boxSizing: 'border-box'
      }}>
        <h2>Login</h2>
        <form className="form" onSubmit={submit}>
          <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          <button className="btn">Login</button>
          {err && <div className="error">{err}</div>}
        </form>
        <p>New here? <Link to="/signup">Create an account</Link></p>
      </div>
    </div>
  )
}
