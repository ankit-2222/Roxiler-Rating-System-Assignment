import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api'

export default function Signup(){
  const [form, setForm] = useState({ name:'', email:'', address:'', password:'' })
  const [msg, setMsg] = useState('')
  const [err, setErr] = useState('')

  const change = (k,v)=> setForm(s=>({...s,[k]:v}))
  const submit = async (e) => {
    e.preventDefault()
    setErr(''); setMsg('')
    try {
      await api.signup(form)
      setMsg('Signup successful. Please login.')
    } catch (e) { setErr(e.message) }
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'center',
      paddingTop: '8vh'
    }}>
      <div className="card" style={{
        width: '100%',
        maxWidth: '350px',
        minWidth: '260px',
        padding: '2rem',
        boxSizing: 'border-box'
      }}>
        <h2>Sign up</h2>
        <form className="form" onSubmit={submit}>
          <input placeholder="Full Name (20-60 chars)" value={form.name} onChange={e=>change('name', e.target.value)} />
          <input placeholder="Email" value={form.email} onChange={e=>change('email', e.target.value)} />
          <input placeholder="Address (≤400 chars)" value={form.address} onChange={e=>change('address', e.target.value)} />
          <input placeholder="Password (8-16, 1 uppercase, 1 special)" type="password" value={form.password} onChange={e=>change('password', e.target.value)} />
          <button className="btn">Create Account</button>
        </form>
        {msg && <div className="success">{msg}</div>}
        {err && <div className="error">{err}</div>}
        <p style={{ textAlign: 'center', marginTop: '1rem' }}>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  )
}
