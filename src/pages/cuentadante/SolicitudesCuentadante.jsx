import React, { useState } from 'react'

const solicitudesData = [
  { codigo: 'SOL-001', bien: 'Computador Lenovo', solicitante: 'Pedro Ruiz', fecha_salida: '2025-02-20', fecha_regreso: '2025-02-25', estado: 'Pendiente cuentadante', motivo: 'Reunión con directivos', destino: 'Sede principal' },
  { codigo: 'SOL-002', bien: 'Silla ergonómica', solicitante: 'María Gómez', fecha_salida: '2025-02-21', fecha_regreso: '2025-02-23', estado: 'Aprobada', motivo: 'Conferencia externa', destino: 'Auditorio central' },
  { codigo: 'SOL-003', bien: 'Proyector Epson', solicitante: 'Carlos Rodríguez', fecha_salida: '2025-02-22', fecha_regreso: '2025-02-28', estado: 'Rechazada', motivo: 'No disponible', destino: 'Sala de capacitación' }
]

export default function SolicitudesCuentadante() {
  const [solicitudes, setSolicitudes] = useState(solicitudesData)
  const [filtro, setFiltro] = useState('Pendiente cuentadante')
  const [modalDetalle, setModalDetalle] = useState(null)
  const [modalDecision, setModalDecision] = useState(null)
  const [motivoRechazo, setMotivoRechazo] = useState('')
  const [mostrarMotivo, setMostrarMotivo] = useState(false)

  const solicitudesFiltradas = solicitudes.filter(s => {
    if (filtro === 'Procesadas') {
      return s.estado === 'Aprobada' || s.estado === 'Rechazada'
    }
    return s.estado === 'Pendiente cuentadante'
  })

  const aprobarSolicitud = () => {
    if (!modalDecision) return
    setSolicitudes(solicitudes.map(s =>
      s.codigo === modalDecision.codigo ? { ...s, estado: 'Pendiente administrador' } : s
    ))
    alert(`Solicitud ${modalDecision.codigo} aprobada y enviada al administrador.`)
    setModalDecision(null)
    setMostrarMotivo(false)
    setMotivoRechazo('')
  }

  const rechazarSolicitud = () => {
    if (!mostrarMotivo) {
      setMostrarMotivo(true)
      return
    }
    if (motivoRechazo.trim() === '') {
      alert('Por favor ingrese el motivo del rechazo.')
      return
    }
    setSolicitudes(solicitudes.map(s =>
      s.codigo === modalDecision.codigo ? { ...s, estado: 'Rechazada' } : s
    ))
    alert(`Solicitud ${modalDecision.codigo} rechazada.`)
    setModalDecision(null)
    setMostrarMotivo(false)
    setMotivoRechazo('')
  }

  return (
    <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-lg p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Solicitudes Pendientes</h1>
        <select value={filtro} onChange={(e) => setFiltro(e.target.value)} className="rounded-lg border-gray-300 shadow-sm focus:ring-sena-primary focus:border-sena-primary">
          <option value="Pendiente cuentadante">Pendientes</option>
          <option value="Procesadas">Procesadas</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-sena-primary text-white">
            <tr>
              <th className="px-4 py-2">Código</th>
              <th className="px-4 py-2">Bien</th>
              <th className="px-4 py-2">Solicitante</th>
              <th className="px-4 py-2">Fecha salida</th>
              <th className="px-4 py-2">Fecha regreso</th>
              <th className="px-4 py-2 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {solicitudesFiltradas.map(s => (
              <tr key={s.codigo} className="hover:bg-gray-50">
                <td className="px-4 py-2">{s.codigo}</td>
                <td className="px-4 py-2">{s.bien}</td>
                <td className="px-4 py-2">{s.solicitante}</td>
                <td className="px-4 py-2">{s.fecha_salida}</td>
                <td className="px-4 py-2">{s.fecha_regreso}</td>
                <td className="px-4 py-2 text-center space-x-2">
                  <button onClick={() => setModalDetalle(s)} className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-xs">Ver</button>
                  {s.estado === 'Pendiente cuentadante' && (
                    <button onClick={() => setModalDecision(s)} className="px-2 py-1 bg-sena-primary text-white rounded hover:bg-sena-secondary text-xs">Decidir</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modalDetalle && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg p-6">
            <h3 className="text-xl font-bold mb-4">Detalle de Solicitud</h3>
            <div className="space-y-2 text-gray-700">
              <p><strong>Código:</strong> {modalDetalle.codigo}</p>
              <p><strong>Bien:</strong> {modalDetalle.bien}</p>
              <p><strong>Solicitante:</strong> {modalDetalle.solicitante}</p>
              <p><strong>Destino:</strong> {modalDetalle.destino}</p>
              <p><strong>Motivo:</strong> {modalDetalle.motivo}</p>
              <p><strong>Fecha de salida:</strong> {modalDetalle.fecha_salida}</p>
              <p><strong>Fecha de regreso:</strong> {modalDetalle.fecha_regreso}</p>
              <p><strong>Estado actual:</strong> {modalDetalle.estado}</p>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => setModalDetalle(null)} className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400">Cerrar</button>
            </div>
          </div>
        </div>
      )}

      {modalDecision && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
            <h3 className="text-xl font-bold mb-4">Tomar decisión</h3>
            <p className="text-gray-700 mb-4">¿Deseas aprobar o rechazar esta solicitud?</p>
            {mostrarMotivo && (
              <textarea
                value={motivoRechazo}
                onChange={(e) => setMotivoRechazo(e.target.value)}
                placeholder="Motivo del rechazo (opcional)"
                rows="2"
                className="w-full rounded-lg border-gray-300 shadow-sm focus:ring-red-500 focus:border-red-500 mb-4"
              />
            )}
            <div className="flex justify-end gap-3">
              <button onClick={() => { setModalDecision(null); setMostrarMotivo(false); setMotivoRechazo('') }} className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400">Cancelar</button>
              <button onClick={aprobarSolicitud} className="px-4 py-2 bg-sena-primary text-white rounded-lg hover:bg-sena-secondary">Aprobar</button>
              <button onClick={rechazarSolicitud} className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">Rechazar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
