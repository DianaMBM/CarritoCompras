import React, { useState, useEffect } from 'react'
import Encabezado from './componentes/Encabezado/Encabezado'
import CatalogoProductos from './componentes/CatalogoProductos/CatalogoProductos'
import PopupCarrito from './componentes/PopupCarrito/PopupCarrito'
import listadoProductos from './datos/productos'
import './App.css'

const LLAVE_STORAGE = 'ferreteria_carrito'

function App() {

  const [carrito, setCarrito] = useState(() => {
    try {
      const guardado = localStorage.getItem(LLAVE_STORAGE)
      return guardado ? JSON.parse(guardado) : []
    } catch {
      return []
    }
  })

  const [carritoAbierto, setCarritoAbierto] = useState(false)
  const [textoBusqueda, setTextoBusqueda] = useState('')
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('Todas')

  useEffect(() => {
    localStorage.setItem(LLAVE_STORAGE, JSON.stringify(carrito))
  }, [carrito])

  const categorias = [...new Set(listadoProductos.map((p) => p.categoria))]

  const productosFiltrados = listadoProductos.filter((producto) => {
    const coincideNombre =
      producto.nombre.toLowerCase().includes(textoBusqueda.toLowerCase()) ||
      producto.descripcion.toLowerCase().includes(textoBusqueda.toLowerCase())
    const coincideCategoria =
      categoriaSeleccionada === 'Todas' || producto.categoria === categoriaSeleccionada
    return coincideNombre && coincideCategoria
  })

  const agregarAlCarrito = (producto) => {
    setCarrito((actual) => {
      const yaExiste = actual.find((e) => e.id === producto.id)
      if (yaExiste) {
        return actual.map((e) =>
          e.id === producto.id ? { ...e, cantidad: e.cantidad + 1 } : e
        )
      }
      return [...actual, { ...producto, cantidad: 1 }]
    })
  }

  const subirCantidad = (id) => {
    setCarrito((actual) =>
      actual.map((e) => (e.id === id ? { ...e, cantidad: e.cantidad + 1 } : e))
    )
  }

  const bajarCantidad = (id) => {
    setCarrito((actual) => {
      const elemento = actual.find((e) => e.id === id)
      if (elemento.cantidad === 1) {
        return actual.filter((e) => e.id !== id)
      }
      return actual.map((e) =>
        e.id === id ? { ...e, cantidad: e.cantidad - 1 } : e
      )
    })
  }

  const quitarDelCarrito = (id) => {
    setCarrito((actual) => actual.filter((e) => e.id !== id))
  }

  const vaciarCarrito = () => {
    setCarrito([])
  }

  const totalArticulos = carrito.reduce((total, e) => total + e.cantidad, 0)

  return (
    <div className="contenedorApp">
      <Encabezado
        cantidadArticulos={totalArticulos}
        alAbrirCarrito={() => setCarritoAbierto(true)}
      />
      <main className="seccionPrincipal">
        <CatalogoProductos
          productos={productosFiltrados}
          categorias={categorias}
          textoBusqueda={textoBusqueda}
          categoriaSeleccionada={categoriaSeleccionada}
          alCambiarBusqueda={setTextoBusqueda}
          alCambiarCategoria={setCategoriaSeleccionada}
          alAgregarAlCarrito={agregarAlCarrito}
        />
      </main>
      <PopupCarrito
        carrito={carrito}
        estaAbierto={carritoAbierto}
        alCerrar={() => setCarritoAbierto(false)}
        alSubirCantidad={subirCantidad}
        alBajarCantidad={bajarCantidad}
        alQuitarProducto={quitarDelCarrito}
        alVaciarCarrito={vaciarCarrito}
      />
    </div>
  )
}

export default App