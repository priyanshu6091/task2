function estimatePool(password) {
  let pool = 0
  if (/[a-z]/.test(password)) pool += 26
  if (/[A-Z]/.test(password)) pool += 26
  if (/[0-9]/.test(password)) pool += 10
  if (/[^A-Za-z0-9]/.test(password)) pool += 32
  return pool
}

function entropyBits(password) {
  const pool = estimatePool(password)
  if (!pool || password.length === 0) return 0
  return Math.log2(pool) * password.length
}

function evaluatePassword(password) {
  password = String(password || '')
  const length = password.length
  // base score from length (0-40)
  const lengthScore = Math.min(40, Math.max(0, (length / 16) * 40))

  // variety: lower, upper, digits, symbols (0-30)
  let varietyScore = 0
  const checks = [/[a-z]/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/]
  checks.forEach((re, i) => {
    if (re.test(password)) varietyScore += 7.5
  })

  // entropy-based bonus (0-20)
  const bits = entropyBits(password)
  const entropyScore = Math.min(20, Math.max(0, (bits / 60) * 20))

  // penalize common passwords and simple patterns
  const common = [
    '123456',
    'password',
    'qwerty',
    '111111',
    'letmein',
    'admin'
  ]
  let penalty = 0
  const lower = password.toLowerCase()
  if (common.includes(lower)) penalty += 40
  if (/^[a-z]+$/.test(password) && length < 8) penalty += 10
  if (/^(\d)+$/.test(password) && length < 8) penalty += 10

  let raw = lengthScore + varietyScore + entropyScore - penalty
  raw = Math.max(0, Math.min(100, raw))

  let label = 'Weak'
  if (raw >= 85) label = 'Excellent'
  else if (raw >= 70) label = 'Strong'
  else if (raw >= 50) label = 'Very Good'
  else if (raw >= 30) label = 'Good'
  else label = 'Weak'

  return {
    score: Math.round(raw),
    label,
    details: {
      length,
      lengthScore: Math.round(lengthScore),
      varietyScore: Math.round(varietyScore),
      entropyBits: Math.round(bits),
      entropyScore: Math.round(entropyScore),
      penalty
    }
  }
}

module.exports = { evaluatePassword }
