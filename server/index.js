const express = require('express')
const cors = require('cors')
const { evaluatePassword } = require('./validator')

const app = express()
app.use(cors())
app.use(express.json())

app.post('/api/validate', (req, res) => {
  const { password } = req.body || {}
  if (typeof password !== 'string') {
    return res.status(400).json({ error: 'password is required in body' })
  }
  const result = evaluatePassword(password)
  res.json(result)
})

const port = process.env.PORT || 3000
app.listen(port, () => console.log(`Server running on http://localhost:${port}`))
