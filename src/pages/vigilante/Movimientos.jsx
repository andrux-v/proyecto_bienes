import React, { useState } from 'react'

const movimientosData = [
  { codigo: 'SOL-010', bien: 'Computador Lenovo', solicitante: 'Pedro Ruiz', salida_prog: '2025-09-20 10:00', regreso_prog: '2025-09-22 18:00', estado: 'Pendiente salida' },
  { codigo: 'SOL-011', bien: 'Proyector Epson', solicitante: 'María Gómez', salida_prog: '2025-09-21 09:00', regreso_prog: '2025-09-22 17:00', estado: 'En uso' },
  { codigo: 'SOL-012', bien: 'Silla ergonómica', solicitante: 'Carlos Rodríguez', salida_prog: '2025-09-18 08:00', regreso_prog: '2025-09-19 18:00', estado: 'Devuelto' }
]

export default function Movimientos() {
  const [movimientos, setMovimientos] = useState(movimientosData)
  const [filtro, setFiltro] = useState('Pendiente salida')

  const movimientosFiltrados = movimientos.filter(m => m.estado === filtro)

  const registrarSalida = (codigo) => {
    const fechaActual = new Date().toLocaleString('es-CO')
    setMovimientos(movimientos.map(m =>
      m.codigo === codigo ? { ...m, estado: 'En uso', fecha_salida_real: fechaActual } : m
    ))
    alert(`Salida registrada automáticamente a las ${fechaActual} para ${codigo}`)
  }

  const registrarEntrada = (codigo) => {
    const fechaActual = new Date().toLocaleString('es-CO')
    setMovimientos(movimientos.map(m =>
      m.codigo === codigo ? { ...m, estado: 'Devuelto', fecha_regreso_real: fechaActual } : m
    ))
    alert(`Regreso registrado automáticamente a las ${fechaActual} para ${codigo}`)
  }

  return (
    <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-lg p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Control de Entradas y Salidas</h1>
        <select value={filtro} onChange={(e) => setFiltro(e.target.value)} className="rounded-lg border-gray-300 shadow-sm focus:ring-sena-primary focus:border-sena-primary">
          <option value="Pendiente salida">Pendientes de salida</option>
          <option value="En uso">En uso</option>
          <option value="Devuelto">Devueltos</option>
        </select>
      </div>

      <div className="overflow-x-auto bg-gray-50 rounded-lg shadow">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-sena-primary text-white">
            <tr>
              <th className="px-4 py-2">Código</th>
              <th className="px-4 py-2">Bien</th>
              <th className="px-4 py-2">Solicitante</th>
              <th className="px-4 py-2">Salida Programada</th>
              <th className="px-4 py-2">Regreso Programado</th>
              <th className="px-4 py-2">Estado</th>
              <th className="px-4 py-2 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {movimientosFiltrados.map(m => {
              let estadoColor = ''
              switch (m.estado) {
                case 'Pendiente salida': estadoColor = 'bg-yellow-100 text-yellow-800'; break
                case 'En uso': estadoColor = 'bg-blue-100 text-blue-800'; break
                case 'Devuelto': estadoColor = 'bg-green-50 text-sena-secondary'; break
              }

              return (
                <tr key={m.codigo} className="hover:bg-gray-50">
                  <td className="px-4 py-2">{m.codigo}</td>
                  <td className="px-4 py-2">{m.bien}</td>
                  <td className="px-4 py-2">{m.solicitante}</td>
                  <td className="px-4 py-2">{m.salida_prog}</td>
                  <td className="px-4 py-2">{m.regreso_prog}</td>
                  <td className="px-4 py-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${estadoColor}`}>{m.estado}</span>
                  </td>
                  <td className="px-4 py-2 text-center">
                    {m.estado === 'Pendiente salida' && (
                      <button onClick={() => registrarSalida(m.codigo)} className="px-3 py-1 bg-yellow-600 text-white rounded hover:bg-yellow-700 text-xs">
                        Registrar salida
                      </button>
                    )}
                    {m.estado === 'En uso' && (
                      <button onClick={() => registrarEntrada(m.codigo)} className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-xs">
                        Registrar regreso
                      </button>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
