import React, { useState } from 'react'
import { registerUser } from '../services/api'

const emailOk = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)

export default function Register() {
  const [form, setForm] = useState({ full_name: '', email: '', username: '', password: '' })
  const [error, setError] = useState(null)
  const [ok, setOk] = useState(null)

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const validate = () => {
    if (!form.full_name.trim()) return 'Full name is required.'
    if (!form.username.trim()) return 'Username is required.'
    if (!emailOk(form.email)) return 'Enter a valid email.'
    if (form.password.length < 6) return 'Password must be at least 6 characters.'
    return null
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setError(null); setOk(null)
    const v = validate()
    if (v) { setError(v); return }
    try {
      await registerUser(form)
      setOk('Registered successfully. You can now log in.')
      setForm({ full_name: '', email: '', username: '', password: '' })
    } catch (err) {
      const msg = err?.response?.data ? JSON.stringify(err.response.data) : err.message
      setError(msg)
    }
  }

  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={onSubmit} noValidate>
        <label>
          Full name
          <input name="full_name" value={form.full_name} onChange={onChange} placeholder="Ada Lovelace" />
        </label>
        <label>
          Email
          <input name="email" value={form.email} onChange={onChange} placeholder="ada@example.com" />
        </label>
        <label>
          Username
          <input name="username" value={form.username} onChange={onChange} placeholder="ada" />
        </label>
        <label>
          Password
          <input type="password" name="password" value={form.password} onChange={onChange} placeholder="******" />
        </label>
        {error && <p className="error">Error: {error}</p>}
        {ok && <p className="ok">{ok}</p>}
        <button type="submit">Create account</button>
      </form>
    </div>
  )
}
