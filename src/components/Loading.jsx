import './Loading.css'

const Loading = () => {
  return (
    <div className="loading-container">
      <div className="loading-content">
        <div className="portal-loader">
          <div className="portal-ring"></div>
          <div className="portal-ring"></div>
          <div className="portal-ring"></div>
          <div className="portal-center">🛸</div>
        </div>
        <h2 className="loading-text">Cargando personajes...</h2>
        <p className="loading-subtext">Atravesando el portal interdimensional</p>
      </div>
    </div>
  )
}

export default Loading