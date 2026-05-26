import React from 'react'
import './ResumenCarrito.css'

const TASA_IVA = 0.12

function ResumenCarrito({ carrito, alVaciarCarrito }) {
  const formatearPrecio = (valor) =>
    valor.toLocaleString('es-GT', { style: 'currency', currency: 'GTQ' })

  const subtotal = carrito.reduce(
    (acumulado, elemento) => acumulado + elemento.precio * elemento.cantidad,
    0
  )
  const iva = subtotal * TASA_IVA
  const total = subtotal + iva
  const totalArticulos = carrito.reduce(
    (acumulado, elemento) => acumulado + elemento.cantidad,
    0
  )

  return (
    <div className="resumenCarrito">
      <div className="resumenCarritoFila">
        <span>Subtotal ({totalArticulos} art.)</span>
        <span>{formatearPrecio(subtotal)}</span>
      </div>
      <div className="resumenCarritoFila">
        <span>IVA (12%)</span>
        <span>{formatearPrecio(iva)}</span>
      </div>
      <div className="resumenCarritoTotal">
        <span>Total</span>
        <span>{formatearPrecio(total)}</span>
      </div>
      <button className="resumenCarritoBtnPagar">
        Finalizar compra
      </button>
      <button className="resumenCarritoBtnVaciar" onClick={alVaciarCarrito}>
        Vaciar carrito
      </button>
    </div>
  )
}

export default ResumenCarrito