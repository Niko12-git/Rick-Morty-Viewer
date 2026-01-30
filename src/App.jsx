import { useState, useEffect } from 'react'
import './App.css'
import Loading from './components/Loading'
import Filters from './components/Filters'

const API_URL = 'https://rickandmortyapi.com/api/character'

function App() {
  const [characters, setCharacters] = useState([])
  const [filteredCharacters, setFilteredCharacters] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [votes, setVotes] = useState({})
  const [filters, setFilters] = useState({
    name: '',
    status: '',
    species: ''
  })

  // Cargar personajes
  useEffect(() => {
    fetchCharacters()
  }, [])

  // Cargar votos del localStorage
  useEffect(() => {
    const savedVotes = localStorage.getItem('rickMortyVotes')
    if (savedVotes) {
      setVotes(JSON.parse(savedVotes))
    }
  }, [])

  // Guardar votos en localStorage
  useEffect(() => {
    if (Object.keys(votes).length > 0) {
      localStorage.setItem('rickMortyVotes', JSON.stringify(votes))
    }
  }, [votes])

  // Aplicar filtros
  useEffect(() => {
    let filtered = characters

    if (filters.name) {
      filtered = filtered.filter(char => 
        char.name.toLowerCase().includes(filters.name.toLowerCase())
      )
    }

    if (filters.status) {
      filtered = filtered.filter(char => 
        char.status.toLowerCase() === filters.status.toLowerCase()
      )
    }

    if (filters.species) {
      filtered = filtered.filter(char => 
        char.species.toLowerCase().includes(filters.species.toLowerCase())
      )
    }

    setFilteredCharacters(filtered)
  }, [filters, characters])

  const fetchCharacters = async () => {
    try {
      setLoading(true)
      const response = await fetch(`${API_URL}?page=1`)
      const data = await response.json()
      setCharacters(data.results)
      setFilteredCharacters(data.results)
    // eslint-disable-next-line no-unused-vars
    } catch (_err) {
      setError('Error al cargar personajes')
    } finally {
      setLoading(false)
    }
  }

  const handleVote = (characterId, voteType) => {
    setVotes(prevVotes => {
      const currentVotes = prevVotes[characterId] || { likes: 0, dislikes: 0 }
      
      return {
        ...prevVotes,
        [characterId]: {
          likes: voteType === 'like' ? currentVotes.likes + 1 : currentVotes.likes,
          dislikes: voteType === 'dislike' ? currentVotes.dislikes + 1 : currentVotes.dislikes
        }
      }
    })
  }

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value
    }))
  }

  const resetFilters = () => {
    setFilters({
      name: '',
      status: '',
      species: ''
    })
  }

  if (loading) return <Loading />

  if (error) {
    return (
      <div className="error-container">
        <div className="error-content">
          <h1>⚠️ Error</h1>
          <p>{error}</p>
          <button onClick={fetchCharacters} className="retry-button">
            Reintentar
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1 className="logo-text">
            <span className="rick">RICK</span>
            <span className="and">&</span>
            <span className="morty">MORTY</span>
          </h1>
          <p className="subtitle">Character Viewer & Voting System</p>
        </div>
      </header>

      <Filters 
        filters={filters}
        onFilterChange={handleFilterChange}
        onReset={resetFilters}
        characterCount={filteredCharacters.length}
      />

      <main className="main-content">
        {filteredCharacters.length === 0 ? (
          <div className="no-results">
            <div className="no-results-content">
              <span className="no-results-icon">🔍</span>
              <h2>No se encontraron personajes</h2>
              <p>Intenta ajustar los filtros</p>
              <button onClick={resetFilters} className="reset-button">
                Limpiar filtros
              </button>
            </div>
          </div>
        ) : (
          <div className="character-grid">
            {filteredCharacters.map((char) => {
              const charVotes = votes[char.id] || { likes: 0, dislikes: 0 }
              const score = charVotes.likes - charVotes.dislikes

              return (
                <div key={char.id} className="character-card">
                  <img src={char.image} alt={char.name} />
                  <h2>{char.name}</h2>
                  <p>Estado: {char.status}</p>
                  <p>Especie: {char.species}</p>
                  
                  <div className="votes-section">
                    <div className="score">
                      Puntaje: <span className={score > 0 ? 'positive' : score < 0 ? 'negative' : 'neutral'}>
                        {score > 0 ? '+' : ''}{score}
                      </span>
                    </div>
                    
                    <div className="vote-buttons">
                      <button 
                        className="like-btn"
                        onClick={() => handleVote(char.id, 'like')}
                      >
                        👍 Like ({charVotes.likes})
                      </button>
                      <button 
                        className="dislike-btn"
                        onClick={() => handleVote(char.id, 'dislike')}
                      >
                        👎 Dislike ({charVotes.dislikes})
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </main>
    </div>
  )
}

export default App