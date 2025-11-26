import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const bienesData = [
  { codigo: 'SENA-2025-001', nombre: 'Computador Lenovo', categoria: 'Tecnología', marca: 'Lenovo', estado: 'Activo' },
  { codigo: 'SENA-2025-002', nombre: 'Silla ergonómica', categoria: 'Mobiliario', marca: 'ErgoChair', estado: 'Activo' },
  { codigo: 'SENA-2025-003', nombre: 'Proyector Epson', categoria: 'Tecnología', marca: 'Epson', estado: 'En Mantenimiento' }
]

export default function GestionBienes() {
  const [bienes, setBienes] = useState(bienesData)
  const [busqueda, setBusqueda] = useState('')
  const [modalDetalle, setModalDetalle] = useState(null)
  const navigate = useNavigate()

  const bienesFiltrados = bienes.filter(b =>
    b.codigo.toLowerCase().includes(busqueda.toLowerCase()) ||
    b.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    b.categoria.toLowerCase().includes(busqueda.toLowerCase())
  )

  const verDetalle = (codigo) => {
    const bien = bienes.find(b => b.codigo === codigo)
    setModalDetalle(bien)
  }

  const eliminarBien = (codigo) => {
    if (confirm(`¿Estás seguro de que deseas eliminar el bien ${codigo}?`)) {
      setBienes(bienes.filter(b => b.codigo !== codigo))
      alert(`Bien con código ${codigo} eliminado con éxito.`)
    }
  }

  return (
    <div className="max-w-7xl mx-auto py-10 px-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Gestión de Bienes</h1>
        <button onClick={() => navigate('/almacenista/form-bien')} className="bg-sena-primary text-white px-4 py-2 rounded-lg hover:bg-sena-secondary flex items-center">
          ➕ <span className="ml-2">Nuevo Bien</span>
        </button>
      </div>

      <div className="mb-4">
        <input
          type="text"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Buscar bien por nombre, código o categoría..."
          className="w-full px-4 py-2 rounded-lg border border-gray-300 shadow-sm focus:ring-sena-primary focus:border-sena-primary"
        />
      </div>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-sena-primary text-white">
            <tr>
              <th className="px-6 py-3">Código</th>
              <th className="px-6 py-3">Nombre</th>
              <th className="px-6 py-3">Categoría</th>
              <th className="px-6 py-3">Marca</th>
              <th className="px-6 py-3">Estado</th>
              <th className="px-6 py-3 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {bienesFiltrados.map(b => {
              const estadoColor = b.estado === 'Activo' ? 'bg-green-50 text-sena-secondary' : 'bg-yellow-100 text-yellow-800'
              return (
                <tr key={b.codigo} className="hover:bg-gray-50">
                  <td className="px-6 py-4">{b.codigo}</td>
                  <td className="px-6 py-4">{b.nombre}</td>
                  <td className="px-6 py-4">{b.categoria}</td>
                  <td className="px-6 py-4">{b.marca}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs rounded-full ${estadoColor}`}>{b.estado}</span>
                  </td>
                  <td className="px-6 py-4 flex justify-center gap-2">
                    <button onClick={() => verDetalle(b.codigo)} className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-xs">Ver</button>
                    <button onClick={() => navigate(`/almacenista/form-bien?codigo=${b.codigo}`)} className="px-2 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 text-xs">Editar</button>
                    <button onClick={() => eliminarBien(b.codigo)} className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-xs">Eliminar</button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {modalDetalle && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-2/3 p-6">
            <h2 className="text-xl font-bold mb-4">Detalle del Bien</h2>
            <div className="space-y-2">
              <p><strong>Código:</strong> {modalDetalle.codigo}</p>
              <p><strong>Nombre:</strong> {modalDetalle.nombre}</p>
              <p><strong>Categoría:</strong> {modalDetalle.categoria}</p>
              <p><strong>Marca:</strong> {modalDetalle.marca}</p>
              <p><strong>Estado:</strong> {modalDetalle.estado}</p>
              <p><strong>Fecha de compra:</strong> 2025-02-15</p>
              <p><strong>Ubicación:</strong> Sede Norte - Oficina 302</p>
            </div>
            <div className="mt-6 flex justify-end">
              <button onClick={() => setModalDetalle(null)} className="bg-gray-300 px-4 py-2 rounded-lg hover:bg-gray-400">Cerrar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
