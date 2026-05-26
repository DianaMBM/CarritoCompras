import React, { useState } from 'react'
import './TarjetaProducto.css'

function TarjetaProducto({ producto, alAgregarAlCarrito }) {
  const [agregado, setAgregado] = useState(false)

  const manejarAgregar = () => {
    alAgregarAlCarrito(producto)
    setAgregado(true)
    setTimeout(() => setAgregado(false), 1500)
  }

  const formatearPrecio = (precio) =>
    precio.toLocaleString('es-GT', { style: 'currency', currency: 'GTQ' })

  return (
    <article className="tarjeta">
      <div className="tarjetaFoto">
        <img
          src={producto.imagen}
          alt={producto.nombre}
          className="tarjetaImagen"
          loading="lazy"
        />
      </div>
      <div className="tarjetaCuerpo">
        <span className="tarjetaCategoria">{producto.categoria}</span>
        <h3 className="tarjetaNombre">{producto.nombre}</h3>
        <p className="tarjetaDescripcion">{producto.descripcion}</p>
      </div>
      <div className="tarjetaPie">
        <span className="tarjetaPrecio">{formatearPrecio(producto.precio)}</span>
        <button
          className={`tarjetaBoton ${agregado ? 'tarjetaBotonAgregado' : ''}`}
          onClick={manejarAgregar}
        >
          {agregado ? 'Agregado' : '+ Agregar'}
        </button>
      </div>
    </article>
  )
}

export default TarjetaProducto