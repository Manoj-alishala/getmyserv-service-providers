import { createServer } from 'node:http'
import providers from './providers.json' with { type: 'json' }

const server = createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8')

  if (req.url !== '/api/providers') {
    res.writeHead(404)
    return res.end(JSON.stringify({ error: 'Route not found' }))
  }

  if (req.method !== 'GET') {
    res.writeHead(405, { Allow: 'GET' })
    return res.end(JSON.stringify({ error: 'Use GET for this route' }))
  }

  res.end(JSON.stringify(providers))
})

server.listen(3000, '127.0.0.1', () => {
  console.log('API running at http://127.0.0.1:3000/api/providers')
})
