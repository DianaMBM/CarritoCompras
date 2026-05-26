import React from 'react'
import './Buscador.css'

function Buscador({ textoBusqueda, alCambiarBusqueda }) {
  return (
    <div className="cajaBusqueda">
      <svg className="cajaBusquedaIcono" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
      <input
        type="text"
        className="cajaBusquedaInput"
        placeholder="Buscar"
        value={textoBusqueda}
        onChange={(e) => alCambiarBusqueda(e.target.value)}
      />
      {textoBusqueda && (
        <button
          className="cajaBusquedaLimpiar"
          onClick={() => alCambiarBusqueda('')}
        >
          x
        </button>
      )}
    </div>
  )
}

export default Buscador