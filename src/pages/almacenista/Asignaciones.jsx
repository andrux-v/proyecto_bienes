import React, { useState } from 'react'

const asignacionesData = [
  { codigo: "SENA-2025-001", nombre: "Computador Lenovo", cuentadante: "Juan Pérez", fecha_inicio: "2025-02-10" },
  { codigo: "SENA-2025-002", nombre: "Silla ergonómica", cuentadante: "María Gómez", fecha_inicio: "2025-02-12" }
]

const historialData = {
  "SENA-2025-001": [
    { cuentadante: "Pedro Ruiz", fecha_inicio: "2024-01-01", fecha_fin: "2024-12-31" },
    { cuentadante: "Juan Pérez", fecha_inicio: "2025-02-10", fecha_fin: "" }
  ],
  "SENA-2025-002": [
    { cuentadante: "María Gómez", fecha_inicio: "2025-02-12", fecha_fin: "" }
  ]
}

export default function Asignaciones() {
  const [asignaciones, setAsignaciones] = useState(asignacionesData)
  const [historial, setHistorial] = useState(historialData)
  const [modalAsignar, setModalAsignar] = useState(false)
  const [modalHistorial, setModalHistorial] = useState(null)
  const [formData, setFormData] = useState({
    bien: '',
    cuentadante: '',
    fechaInicio: ''
  })

  const guardarAsignacion = (e) => {
    e.preventDefault()
    if (!formData.bien || !formData.cuentadante || !formData.fechaInicio) {
      alert('Por favor complete todos los campos.')
      return
    }

    const nuevaAsignacion = {
      codigo: formData.bien,
      nombre: formData.bien.split(' - ')[1] || 'Bien',
      cuentadante: formData.cuentadante,
      fecha_inicio: formData.fechaInicio
    }

    setAsignaciones([...asignaciones, nuevaAsignacion])

    if (!historial[formData.bien]) {
      setHistorial({ ...historial, [formData.bien]: [] })
    }
    setHistorial({
      ...historial,
      [formData.bien]: [...(historial[formData.bien] || []), { cuentadante: formData.cuentadante, fecha_inicio: formData.fechaInicio, fecha_fin: "" }]
    })

    setModalAsignar(false)
    setFormData({ bien: '', cuentadante: '', fechaInicio: '' })
    alert('Asignación creada con éxito.')
  }

  const finalizarAsignacion = (index) => {
    if (confirm('¿Finalizar esta asignación?')) {
      const asignacion = asignaciones[index]
      const registros = historial[asignacion.codigo]
      const registroActual = registros?.find(r => r.fecha_fin === "")
      
      if (registroActual) {
        registroActual.fecha_fin = new Date().toISOString().split('T')[0]
      }

      setAsignaciones(asignaciones.filter((_, i) => i !== index))
      alert('Asignación finalizada correctamente.')
    }
  }

  return (
    <div className="max-w-7xl mx-auto py-10 px-4">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Asignaciones de Bienes</h2>
          <p className="text-gray-500 mt-1">Administra qué bienes están asignados a cada cuentadante.</p>
        </div>
        <button onClick={() => setModalAsignar(true)} className="bg-sena-primary text-white px-4 py-2 rounded-lg hover:bg-sena-secondary flex items-center">
          ➕ <span className="ml-2">Nueva Asignación</span>
        </button>
      </div>

      <div className="overflow-x-auto bg-gray-50 rounded-lg shadow">
        <table className="min-w-full text-sm">
          <thead className="bg-sena-primary text-white">
            <tr>
              <th className="px-4 py-2 text-left">Código</th>
              <th className="px-4 py-2 text-left">Bien</th>
              <th className="px-4 py-2 text-left">Cuentadante</th>
              <th className="px-4 py-2 text-center">Fecha inicio</th>
              <th className="px-4 py-2 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {asignaciones.map((a, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-4 py-2">{a.codigo}</td>
                <td className="px-4 py-2">{a.nombre}</td>
                <td className="px-4 py-2">{a.cuentadante}</td>
                <td className="px-4 py-2 text-center">{a.fecha_inicio}</td>
                <td className="px-4 py-2 text-center space-x-2">
                  <button onClick={() => setModalHistorial(a.codigo)} className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-xs">Historial</button>
                  <button onClick={() => finalizarAsignacion(index)} className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-xs">Finalizar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalAsignar && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg p-6">
            <h3 className="text-xl font-bold mb-4">Asignar Bien</h3>
            <form onSubmit={guardarAsignacion} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Bien</label>
                <select value={formData.bien} onChange={(e) => setFormData({...formData, bien: e.target.value})} className="w-full rounded-lg border-gray-300 shadow-sm focus:ring-sena-primary focus:border-sena-primary" required>
                  <option value="">Seleccione un bien</option>
                  <option value="SENA-2025-001">SENA-2025-001 - Computador Lenovo</option>
                  <option value="SENA-2025-002">SENA-2025-002 - Silla ergonómica</option>
                  <option value="SENA-2025-003">SENA-2025-003 - Proyector Epson</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Cuentadante</label>
                <select value={formData.cuentadante} onChange={(e) => setFormData({...formData, cuentadante: e.target.value})} className="w-full rounded-lg border-gray-300 shadow-sm focus:ring-sena-primary focus:border-sena-primary" required>
                  <option value="">Seleccione un cuentadante</option>
                  <option value="Juan Pérez">Juan Pérez</option>
                  <option value="María Gómez">María Gómez</option>
                  <option value="Carlos Rodríguez">Carlos Rodríguez</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Fecha de inicio</label>
                <input type="date" value={formData.fechaInicio} onChange={(e) => setFormData({...formData, fechaInicio: e.target.value})} className="w-full rounded-lg border-gray-300 shadow-sm focus:ring-sena-primary focus:border-sena-primary" required />
              </div>
              <div className="flex justify-end gap-3 mt-4">
                <button type="button" onClick={() => setModalAsignar(false)} className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400">Cancelar</button>
                <button type="submit" className="px-4 py-2 bg-sena-primary text-white rounded-lg hover:bg-sena-secondary">Guardar</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modalHistorial && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl p-6">
            <h3 className="text-xl font-bold mb-4">Historial de Asignaciones</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="bg-sena-primary text-white">
                  <tr>
                    <th className="px-4 py-2 text-left">Cuentadante</th>
                    <th className="px-4 py-2 text-center">Fecha inicio</th>
                    <th className="px-4 py-2 text-center">Fecha fin</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {(historial[modalHistorial] || []).map((h, idx) => (
                    <tr key={idx}>
                      <td className="px-4 py-2">{h.cuentadante}</td>
                      <td className="px-4 py-2 text-center">{h.fecha_inicio}</td>
                      <td className="px-4 py-2 text-center">{h.fecha_fin || 'Actual'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex justify-end mt-4">
              <button onClick={() => setModalHistorial(null)} className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400">Cerrar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
