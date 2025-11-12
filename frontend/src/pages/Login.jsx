import React, { useState } from 'react'
import { loginUser } from '../services/api'

export default function Login() {
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState(null)
  const [ok, setOk] = useState(null)

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    setError(null); setOk(null)
    if (!form.username.trim()) { setError('Username is required.'); return }
    if (!form.password) { setError('Password is required.'); return }
    try {
      const data = await loginUser(form)
      localStorage.setItem('access', data.access)
      localStorage.setItem('refresh', data.refresh)
      setOk('Logged in successfully.')
    } catch (err) {
      const msg = err?.response?.data ? JSON.stringify(err.response.data) : err.message
      setError(msg)
    }
  }

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={onSubmit} noValidate>
        <label>
          Username
          <input name="username" value={form.username} onChange={onChange} placeholder="your username" />
        </label>
        <label>
          Password
          <input type="password" name="password" value={form.password} onChange={onChange} placeholder="******" />
        </label>
        {error && <p className="error">Error: {error}</p>}
        {ok && <p className="ok">{ok}</p>}
        <button type="submit">Login</button>
      </form>
    </div>
  )
}
