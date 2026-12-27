import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { FiHome, FiSearch, FiMapPin, FiX, FiDroplet, FiZap, FiTool, FiGrid } from 'react-icons/fi'
import { LuPaintRoller, LuSparkles } from 'react-icons/lu'
import { FaStar } from 'react-icons/fa'
import './style.css'

const icons = {
  Plumbing: FiDroplet,
  Cleaning: LuSparkles,
  Electrical: FiZap,
  Carpentry: FiTool,
  Painting: LuPaintRoller
}

function ProviderCard({ provider }) {
  const { name, category, city, service, price, rating } = provider
  const Icon = icons[category] || FiTool

  return (
    <article>
      <div className="row">
        <span className={'icon ' + category}><Icon /></span>
        <div>
          <h2>{name}</h2>
          <small>{category}</small>
        </div>
        <span className="rating"><FaStar /> {rating}</span>
      </div>
      <p>{service}</p>
      <footer>
        <span><FiMapPin /> {city}</span>
        <span>From <strong>₹{price.toLocaleString('en-IN')}</strong></span>
      </footer>
    </article>
  )
}

function App() {
  const [providers, setProviders] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    fetch('/api/providers')
      .then(response => {
        if (!response.ok) throw new Error('Could not load providers')
        return response.json()
      })
      .then(data => {
        setProviders(data)
        setStatus('ready')
      })
      .catch(() => setStatus('error'))
  }, [])

  const query = search.trim().toLowerCase()
  const results = providers.filter(provider => {
    const matchesCategory = category === 'All' || provider.category === category
    const fields = [provider.name, provider.city, provider.service, provider.category]
    return matchesCategory && fields.some(field => field.toLowerCase().includes(query))
  })

  function clearFilters() {
    setSearch('')
    setCategory('All')
  }

  return (
    <main>
      <header><FiHome /> LocalList</header>
      <section className="banner">
        <h1>Service providers</h1>
        <p>Find the right person for a job at home.</p>
        <div className="search">
          <FiSearch />
          <input aria-label="Search providers" placeholder="Search by name, service or city"
            value={search} onChange={event => setSearch(event.target.value)} />
          {search && <button aria-label="Clear search" onClick={() => setSearch('')}><FiX /></button>}
        </div>
      </section>

      <div className="filters" role="group" aria-label="Category">
        {['All', ...Object.keys(icons)].map(item => {
          const Icon = icons[item] || FiGrid
          return (
            <button key={item} aria-pressed={item === category} onClick={() => setCategory(item)}>
              <Icon /> {item}
            </button>
          )
        })}
      </div>

      <div role="status">
        {status === 'loading' && <p>Loading providers…</p>}
        {status === 'error' && <p>Couldn’t load providers. <button onClick={() => location.reload()}>Try again</button></p>}
        {status === 'ready' && (
          <div className="count">
            {results.length} {results.length === 1 ? 'provider' : 'providers'}
            {(search || category !== 'All') && <button onClick={clearFilters}>Clear filters</button>}
          </div>
        )}
      </div>
      {status === 'ready' && !results.length && <p>No matches. Try a different city or service.</p>}
      <div className="cards">
        {results.map(provider => <ProviderCard key={provider.id} provider={provider} />)}
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)

