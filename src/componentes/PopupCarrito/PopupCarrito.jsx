import React from 'react'
import ElementoCarrito from '../ElementoCarrito/ElementoCarrito'
import ResumenCarrito from '../ResumenCarrito/ResumenCarrito'
import './PopupCarrito.css'

function PopupCarrito({
  carrito,
  estaAbierto,
  alCerrar,
  alSubirCantidad,
  alBajarCantidad,
  alQuitarProducto,
  alVaciarCarrito,
}) {
  return (
    <>
      {estaAbierto && (
        <div className="popupFondo" onClick={alCerrar} />
      )}

      <aside className={`popupCarrito ${estaAbierto ? 'popupCarritoAbierto' : ''}`}>
        <div className="popupCarritoCabecera">
          <h2 className="popupCarritoTitulo">Carrito</h2>
          <div className="popupCarritoBotones">
            
            <button className="popupCarritoBtnCerrar" onClick={alCerrar}>
              x
            </button>
          </div>
        </div>

        <div className="popupCarritoLista">
          {carrito.length === 0 ? (
            <div className="popupCarritoVacio">
              <p className="popupCarritoVacioTexto">El carrito esta vacio</p>
              <p className="popupCarritoVacioSub">Agrega productos del catalogo</p>
            </div>
          ) : (
            carrito.map((elemento) => (
              <ElementoCarrito
                key={elemento.id}
                elemento={elemento}
                alSubirCantidad={alSubirCantidad}
                alBajarCantidad={alBajarCantidad}
                alQuitarProducto={alQuitarProducto}
              />
            ))
          )}
        </div>

        {carrito.length > 0 && (
          <ResumenCarrito
            carrito={carrito}
            alVaciarCarrito={alVaciarCarrito}
          />
        )}
      </aside>
    </>
  )
}

export default PopupCarrito