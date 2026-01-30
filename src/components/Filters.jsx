import './Filters.css'

const Filters = ({ filters, onFilterChange, onReset, characterCount }) => {
  return (
    <div className="filters-section">
      <div className="filters-container">
        <div className="filters-header">
          <h2 className="filters-title">
            <span className="filter-icon">🔍</span>
            Filtros
          </h2>
          <button onClick={onReset} className="clear-filters-btn">
            Limpiar filtros
          </button>
        </div>
        
        <div className="filters-grid">
          {/* Filtro por nombre */}
          <div className="filter-item">
            <label htmlFor="name-filter" className="filter-label">
              Nombre
            </label>
            <input
              id="name-filter"
              type="text"
              value={filters.name}
              onChange={(e) => onFilterChange('name', e.target.value)}
              placeholder="Buscar por nombre..."
              className="filter-input"
            />
          </div>
          
          {/* Filtro por estado */}
          <div className="filter-item">
            <label htmlFor="status-filter" className="filter-label">
              Estado
            </label>
            <select
              id="status-filter"
              value={filters.status}
              onChange={(e) => onFilterChange('status', e.target.value)}
              className="filter-select"
            >
              <option value="">Todos</option>
              <option value="alive">Vivo</option>
              <option value="dead">Muerto</option>
              <option value="unknown">Desconocido</option>
            </select>
          </div>
          
          {/* Filtro por especie */}
          <div className="filter-item">
            <label htmlFor="species-filter" className="filter-label">
              Especie
            </label>
            <input
              id="species-filter"
              type="text"
              value={filters.species}
              onChange={(e) => onFilterChange('species', e.target.value)}
              placeholder="Ej: Human, Alien..."
              className="filter-input"
            />
          </div>
        </div>
        
        <div className="results-count">
          Mostrando <span className="count-number">{characterCount}</span> personaje{characterCount !== 1 ? 's' : ''}
        </div>
      </div>
    </div>
  )
}

export default Filters