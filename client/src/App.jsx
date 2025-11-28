import React, { useState, useEffect } from 'react'
import { evaluatePassword } from './validator'

export default function App() {
  const [pw, setPw] = useState('')
  const [result, setResult] = useState(evaluatePassword(''))

  useEffect(() => {
    setResult(evaluatePassword(pw))
  }, [pw])

  const colorFor = (score) => {
    if (score >= 85) return '#157A3B'
    if (score >= 70) return '#0B79D0'
    if (score >= 50) return '#F59E0B'
    if (score >= 30) return '#F97316'
    return '#DC2626'
  }

  return (
    <div className="wrap">
      <h1>Password Validator</h1>
      <div className="card">
        <label>Type a password</label>
        <input
          value={pw}
          onChange={(e) => setPw(e.target.value)}
          placeholder="Enter password"
          type="password"
        />

        <div className="meter">
          <div
            className="meter-fill"
            style={{ width: `${result.score}%`, background: colorFor(result.score) }}
          />
        </div>
        <div className="row">
          <strong>{result.label}</strong>
          <span>{result.score}%</span>
        </div>

        <details>
          <summary>Details</summary>
          <pre>{JSON.stringify(result.details, null, 2)}</pre>
        </details>
      </div>
      <footer>
        <small>Client-side evaluation. Server API available at <code>/api/validate</code>.</small>
      </footer>
    </div>
  )
}
