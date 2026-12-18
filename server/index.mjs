import http from 'node:http'

const PORT = process.env.PORT || 8787
const users = new Map()
const trips = [
  { id: 't1', from: 'Kazanchis', to: 'Bole Airport', when: 'Today', priceEtb: 320, type: 'Comfort', status: 'Completed' },
]

function json(res, code, body) {
  res.writeHead(code, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' })
  res.end(JSON.stringify(body))
}

const server = http.createServer((req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    })
    return res.end()
  }
  if (req.url === '/health') return json(res, 200, { ok: true })
  if (req.url === '/trips' && req.method === 'GET') return json(res, 200, { trips })
  if (req.url === '/auth/signin' && req.method === 'POST') {
    return json(res, 200, { token: 'demo', user: { name: 'Selam Bekele', phone: '+251911000000', tripsCount: 128, rating: 4.98 } })
  }
  json(res, 404, { error: 'Not found' })
})

server.listen(PORT, () => console.log(`Joy Ride API http://127.0.0.1:${PORT}`))
