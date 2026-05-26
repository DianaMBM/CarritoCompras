import React from 'react'
import './FiltroCategoria.css'

function FiltroCategoria({ categorias, categoriaSeleccionada, alCambiarCategoria }) {
  return (
    <div className="filtroCategorias">
      <button
        className={`filtroBoton ${categoriaSeleccionada === 'Todas' ? 'filtroBotonActivo' : ''}`}
        onClick={() => alCambiarCategoria('Todas')}
      >
        Todas
      </button>
      {categorias.map((categoria) => (
        <button
          key={categoria}
          className={`filtroBoton ${categoriaSeleccionada === categoria ? 'filtroBotonActivo' : ''}`}
          onClick={() => alCambiarCategoria(categoria)}
        >
          {categoria}
        </button>
      ))}
    </div>
  )
}

export default FiltroCategoria