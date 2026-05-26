import React from 'react'
import './Encabezado.css'

function Encabezado({ cantidadArticulos, alAbrirCarrito }) {
  return (
    <header className="cabecera">
      <span className="cabeceraLogo">Ferreteria</span>
      <button className="cabeceraBotonCarrito" onClick={alAbrirCarrito}>
        Carrito
        <span className="cabeceraContador">{cantidadArticulos}</span>
      </button>
    </header>
  )
}

export default Encabezado