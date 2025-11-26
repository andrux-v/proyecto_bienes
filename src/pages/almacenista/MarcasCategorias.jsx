import React, { useState } from 'react'

export default function MarcasCategorias() {
  const [marcas, setMarcas] = useState(["Lenovo", "HP", "Dell"])
  const [categorias, setCategorias] = useState(["Tecnología", "Mobiliario", "Electrodoméstico"])
  const [marcaInput, setMarcaInput] = useState('')
  const [categoriaInput, setCategoriaInput] = useState('')

  const agregarMarca = () => {
    if (marcaInput.trim() === '') return alert('El nombre de la marca no puede estar vacío.')
    setMarcas([...marcas, marcaInput.trim()])
    setMarcaInput('')
  }

  const editarMarca = (index) => {
    const nuevoNombre = prompt('Editar nombre de la marca:', marcas[index])
    if (nuevoNombre && nuevoNombre.trim() !== '') {
      const nuevasMarcas = [...marcas]
      nuevasMarcas[index] = nuevoNombre.trim()
      setMarcas(nuevasMarcas)
    }
  }

  const eliminarMarca = (index) => {
    if (confirm(`¿Eliminar la marca "${marcas[index]}"?`)) {
      setMarcas(marcas.filter((_, i) => i !== index))
    }
  }

  const agregarCategoria = () => {
    if (categoriaInput.trim() === '') return alert('El nombre de la categoría no puede estar vacío.')
    setCategorias([...categorias, categoriaInput.trim()])
    setCategoriaInput('')
  }

  const editarCategoria = (index) => {
    const nuevoNombre = prompt('Editar nombre de la categoría:', categorias[index])
    if (nuevoNombre && nuevoNombre.trim() !== '') {
      const nuevasCategorias = [...categorias]
      nuevasCategorias[index] = nuevoNombre.trim()
      setCategorias(nuevasCategorias)
    }
  }

  const eliminarCategoria = (index) => {
    if (confirm(`¿Eliminar la categoría "${categorias[index]}"?`)) {
      setCategorias(categorias.filter((_, i) => i !== index))
    }
  }

  return (
    <div className="max-w-7xl mx-auto py-10 px-4">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-gray-800">Gestión de Marcas y Categorías</h2>
        <p className="text-gray-500 mt-2">Administra la clasificación básica de los bienes.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Marcas */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Marcas</h3>
          <div className="mb-4 flex">
            <input
              type="text"
              value={marcaInput}
              onChange={(e) => setMarcaInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && agregarMarca()}
              placeholder="Nombre de la marca"
              className="flex-1 px-4 py-2 border rounded-l-lg focus:ring-sena-primary focus:border-sena-primary"
            />
            <button onClick={agregarMarca} className="bg-sena-primary text-white px-4 py-2 rounded-r-lg hover:bg-sena-secondary">
              Agregar
            </button>
          </div>
          <div className="bg-gray-50 rounded-lg shadow-sm overflow-hidden">
            <table className="min-w-full text-sm">
              <thead className="bg-sena-primary text-white">
                <tr>
                  <th className="px-4 py-2 text-left">Marca</th>
                  <th className="px-4 py-2 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {marcas.map((marca, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-4 py-2">{marca}</td>
                    <td className="px-4 py-2 text-center">
                      <button onClick={() => editarMarca(index)} className="text-yellow-500 hover:text-yellow-600 mr-2">✏️</button>
                      <button onClick={() => eliminarMarca(index)} className="text-red-500 hover:text-red-600">🗑️</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Categorías */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Categorías</h3>
          <div className="mb-4 flex">
            <input
              type="text"
              value={categoriaInput}
              onChange={(e) => setCategoriaInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && agregarCategoria()}
              placeholder="Nombre de la categoría"
              className="flex-1 px-4 py-2 border rounded-l-lg focus:ring-sena-primary focus:border-sena-primary"
            />
            <button onClick={agregarCategoria} className="bg-sena-primary text-white px-4 py-2 rounded-r-lg hover:bg-sena-secondary">
              Agregar
            </button>
          </div>
          <div className="bg-gray-50 rounded-lg shadow-sm overflow-hidden">
            <table className="min-w-full text-sm">
              <thead className="bg-sena-primary text-white">
                <tr>
                  <th className="px-4 py-2 text-left">Categoría</th>
                  <th className="px-4 py-2 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {categorias.map((categoria, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-4 py-2">{categoria}</td>
                    <td className="px-4 py-2 text-center">
                      <button onClick={() => editarCategoria(index)} className="text-yellow-500 hover:text-yellow-600 mr-2">✏️</button>
                      <button onClick={() => eliminarCategoria(index)} className="text-red-500 hover:text-red-600">🗑️</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
