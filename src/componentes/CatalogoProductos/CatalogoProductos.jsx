import React from 'react'
import TarjetaProducto from '../TarjetaProducto/TarjetaProducto'
import Buscador from '../Buscador/Buscador'
import FiltroCategoria from '../FiltroCategoria/FiltroCategoria'
import './CatalogoProductos.css'

function CatalogoProductos({
  productos,
  categorias,
  textoBusqueda,
  categoriaSeleccionada,
  alCambiarBusqueda,
  alCambiarCategoria,
  alAgregarAlCarrito,
}) {
  return (
    <section className="catalogo">
      <div className="catalogoEncabezado">
        <h2 className="catalogoTitulo">Catalogo de Productos</h2>
        <Buscador
          textoBusqueda={textoBusqueda}
          alCambiarBusqueda={alCambiarBusqueda}
        />
        <FiltroCategoria
          categorias={categorias}
          categoriaSeleccionada={categoriaSeleccionada}
          alCambiarCategoria={alCambiarCategoria}
        />
      </div>

      {productos.length === 0 ? (
        <div className="catalogoSinResultados">
          <p>No se encontraron productos.</p>
        </div>
      ) : (
        <div className="catalogoCuadricula">
          {productos.map((producto) => (
            <TarjetaProducto
              key={producto.id}
              producto={producto}
              alAgregarAlCarrito={alAgregarAlCarrito}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default CatalogoProductos