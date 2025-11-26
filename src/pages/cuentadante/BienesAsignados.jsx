import React, { useState } from 'react'

const bienesData = [
  { codigo: 'SENA-2025-001', nombre: 'Computador Lenovo', categoria: 'Tecnología', marca: 'Lenovo', fecha_asignacion: '2025-02-10', estado: 'Activo' },
  { codigo: 'SENA-2025-002', nombre: 'Silla ergonómica', categoria: 'Mobiliario', marca: 'ErgoChair', fecha_asignacion: '2025-02-12', estado: 'Activo' },
  { codigo: 'SENA-2025-003', nombre: 'Proyector Epson', categoria: 'Tecnología', marca: 'Epson', fecha_asignacion: '2025-02-15', estado: 'En Mantenimiento' }
]

const historialData = {
  'SENA-2025-001': [
    { cuentadante: 'Pedro Ruiz', inicio: '2024-01-01', fin: '2024-12-31' },
    { cuentadante: 'Juan Pérez', inicio: '2025-02-10', fin: '' }
  ],
  'SENA-2025-002': [
    { cuentadante: 'María Gómez', inicio: '2025-02-12', fin: '' }
  ],
  'SENA-2025-003': [
    { cuentadante: 'Carlos Rodríguez', inicio: '2025-02-15', fin: '' }
  ]
}

export default function BienesAsignados() {
  const [busqueda, setBusqueda] = useState('')
  const [modalDetalle, setModalDetalle] = useState(null)

  const bienesFiltrados = bienesData.filter(b =>
    b.codigo.toLowerCase().includes(busqueda.toLowerCase()) ||
    b.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    b.categoria.toLowerCase().includes(busqueda.toLowerCase())
  )

  const verDetalle = (bien) => {
    setModalDetalle(bien)
  }

  return (
    <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-lg p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Mis Bienes Asignados</h1>
        <div className="space-x-3">
          <button onClick={() => alert('Función para exportar a Excel')} className="bg-sena-primary text-white px-4 py-2 rounded-lg hover:bg-sena-secondary">📊 Excel</button>
          <button onClick={() => alert('Función para exportar a PDF')} className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">📄 PDF</button>
        </div>
      </div>

      <div className="mb-4">
        <input
          type="text"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Buscar por código, nombre o categoría..."
          className="w-full px-4 py-2 rounded-lg border border-gray-300 shadow-sm focus:ring-sena-primary focus:border-sena-primary"
        />
      </div>

      <div className="overflow-x-auto bg-gray-50 rounded-lg shadow">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-sena-primary text-white">
            <tr>
              <th className="px-4 py-2">Código</th>
              <th className="px-4 py-2">Nombre</th>
              <th className="px-4 py-2">Categoría</th>
              <th className="px-4 py-2">Marca</th>
              <th className="px-4 py-2">Fecha Asignación</th>
              <th className="px-4 py-2">Estado</th>
              <th className="px-4 py-2 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {bienesFiltrados.map(b => {
              const estadoColor = b.estado === 'Activo' ? 'bg-green-50 text-sena-secondary' : 'bg-yellow-100 text-yellow-800'
              return (
                <tr key={b.codigo} className="hover:bg-gray-50">
                  <td className="px-4 py-2">{b.codigo}</td>
                  <td className="px-4 py-2">{b.nombre}</td>
                  <td className="px-4 py-2">{b.categoria}</td>
                  <td className="px-4 py-2">{b.marca}</td>
                  <td className="px-4 py-2">{b.fecha_asignacion}</td>
                  <td className="px-4 py-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${estadoColor}`}>{b.estado}</span>
                  </td>
                  <td className="px-4 py-2 text-center">
                    <button onClick={() => verDetalle(b)} className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600">Ver</button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {modalDetalle && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl p-6">
            <h3 className="text-xl font-bold mb-4">Detalle del Bien</h3>
            <div className="space-y-2 text-gray-700">
              <p><strong>Código:</strong> {modalDetalle.codigo}</p>
              <p><strong>Nombre:</strong> {modalDetalle.nombre}</p>
              <p><strong>Categoría:</strong> {modalDetalle.categoria}</p>
              <p><strong>Marca:</strong> {modalDetalle.marca}</p>
              <p><strong>Fecha de Asignación:</strong> {modalDetalle.fecha_asignacion}</p>
              <p><strong>Estado:</strong> {modalDetalle.estado}</p>
            </div>

            <h4 className="text-lg font-semibold mt-6 mb-2">Historial de Asignaciones</h4>
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-200">
                  <tr>
                    <th className="px-4 py-2 text-left">Cuentadante</th>
                    <th className="px-4 py-2 text-center">Fecha inicio</th>
                    <th className="px-4 py-2 text-center">Fecha fin</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-300">
                  {(historialData[modalDetalle.codigo] || []).map((h, idx) => (
                    <tr key={idx}>
                      <td className="px-4 py-2">{h.cuentadante}</td>
                      <td className="px-4 py-2 text-center">{h.inicio}</td>
                      <td className="px-4 py-2 text-center">{h.fin || 'Actual'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-end mt-6">
              <button onClick={() => setModalDetalle(null)} className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400">Cerrar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
