import React from 'react'
import './ElementoCarrito.css'

function ElementoCarrito({ elemento, alSubirCantidad, alBajarCantidad, alQuitarProducto }) {
  const formatearPrecio = (precio) =>
    precio.toLocaleString('es-GT', { style: 'currency', currency: 'GTQ' })

  return (
    <div className="elementoCarrito">
      <div className="elementoCarritoInfo">
        <p className="elementoCarritoNombre">{elemento.nombre}</p>
        <p className="elementoCarritoCategoria">{elemento.categoria}</p>
        <div className="elementoCarritoControles">
          <button
            className="elementoCarritoBtnCantidad"
            onClick={() => alBajarCantidad(elemento.id)}
          >
            -
          </button>
          <span className="elementoCarritoCantidad">{elemento.cantidad}</span>
          <button
            className="elementoCarritoBtnCantidad"
            onClick={() => alSubirCantidad(elemento.id)}
          >
            +
          </button>
        </div>
      </div>
      <div className="elementoCarritoDerecha">
        <span className="elementoCarritoSubtotal">
          {formatearPrecio(elemento.precio * elemento.cantidad)}
        </span>
        <button
          className="elementoCarritoBtnQuitar"
          onClick={() => alQuitarProducto(elemento.id)}
        >
          x
        </button>
      </div>
    </div>
  )
}

export default ElementoCarrito