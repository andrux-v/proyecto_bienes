import { useState } from 'react'

const solicitudesData = [
  { codigo:'SOL-001', fecha_salida:'2025-09-25', fecha_regreso:'2025-09-28', grupos:[
    { cuentadante:'Carlos Rodríguez', estado_cuentadante:'Aprobada', observacion_cuentadante:'', admin:'Pedro Salazar', estado_admin:'Aprobada', observacion_admin:'', bienes:['Portátil Lenovo','Portátil Dell']},
    { cuentadante:'María Gómez', estado_cuentadante:'Rechazada', observacion_cuentadante:'Silla dañada', admin:'Ana Torres', estado_admin:'No aplica', observacion_admin:'', bienes:['Silla','Escritorio']}
  ]},
  { codigo:'SOL-002', fecha_salida:'2025-09-26', fecha_regreso:'2025-09-29', grupos:[
    { cuentadante:'Luis Fernández', estado_cuentadante:'Aprobada', observacion_cuentadante:'', admin:'Julio Martínez', estado_admin:'Rechazada', observacion_admin:'Proyector fuera de servicio', bienes:['Proyector Epson','iPad Pro']},
    { cuentadante:'Sofía Herrera', estado_cuentadante:'Pendiente', observacion_cuentadante:'', admin:'Carlos Ruiz', estado_admin:'Pendiente', observacion_admin:'', bienes:['Microscopio','Centrífuga']}
  ]},
  { codigo:'SOL-003', fecha_salida:'2025-09-27', fecha_regreso:'2025-09-30', grupos:[
    { cuentadante:'María Gómez', estado_cuentadante:'Aprobada', observacion_cuentadante:'', admin:'Pedro Salazar', estado_admin:'Aprobada', observacion_admin:'', bienes:['Escáner Canon']},
    { cuentadante:'Carlos Rodríguez', estado_cuentadante:'Aprobada', observacion_cuentadante:'', admin:'Ana Torres', estado_admin:'Rechazada', observacion_admin:'Monitor roto', bienes:['Monitor LG']},
  ]}
]

export default function MisSolicitudes() {
  const [busqueda, setBusqueda] = useState('')
  const [paginaActual, setPaginaActual] = useState(1)
  const [modalDetalle, setModalDetalle] = useState(null)
  const elementosPorPagina = 5

  const obtenerEstadoGeneral = (grupos) => {
    if (grupos.length === 1) {
      const g = grupos[0]
      if (g.estado_admin === 'Aprobada') return 'Aprobada'
      if (g.estado_admin === 'Rechazada') return 'Rechazada'
      if (g.estado_admin === 'Pendiente') return 'Pendiente'
      if (g.estado_cuentadante === 'Rechazada') return 'Rechazada'
      if (g.estado_cuentadante === 'Pendiente') return 'Pendiente'
    }

    const todasAprobadas = grupos.every(g => g.estado_cuentadante === 'Aprobada' && g.estado_admin === 'Aprobada')
    if (todasAprobadas) return 'Aprobada'

    const hayAlgunaAprobadaCompleta = grupos.some(g => g.estado_cuentadante === 'Aprobada' && g.estado_admin === 'Aprobada')
    if (hayAlgunaAprobadaCompleta) return 'Aprobación parcial'

    const hayAlgunaPendiente = grupos.some(g => g.estado_cuentadante === 'Pendiente' || g.estado_admin === 'Pendiente')
    if (hayAlgunaPendiente) return 'Pendiente'

    return 'Rechazada'
  }

  const obtenerColorEstado = (estado) => {
    switch(estado){
      case 'Pendiente': return 'bg-yellow-100 text-yellow-800'
      case 'Aprobada': return 'bg-green-50 text-sena-secondary'
      case 'Rechazada': return 'bg-red-100 text-red-800'
      case 'Aprobación parcial': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const datosFiltrados = solicitudesData.filter(s =>
    s.codigo.toLowerCase().includes(busqueda.toLowerCase()) ||
    s.grupos.some(g => g.cuentadante.toLowerCase().includes(busqueda.toLowerCase()))
  )

  const totalPaginas = Math.ceil(datosFiltrados.length / elementosPorPagina)
  const inicio = (paginaActual - 1) * elementosPorPagina
  const solicitudesActuales = datosFiltrados.slice(inicio, inicio + elementosPorPagina)

  return (
    <div className="flex-1 flex flex-col max-w-7xl mx-auto w-full p-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <h1 className="text-2xl font-bold text-gray-800">Mis Solicitudes</h1>
        <div className="flex gap-2 flex-wrap items-center">
          <div className="relative w-full md:w-auto">
            <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">🔍</span>
            <input
              type="text"
              value={busqueda}
              onChange={(e) => { setBusqueda(e.target.value); setPaginaActual(1) }}
              placeholder="Buscar por código o cuentadante..."
              className="pl-10 pr-4 py-2 rounded-lg border border-gray-300 shadow-sm focus:ring-2 focus:ring-sena-primary focus:border-sena-primary w-full md:w-80"
            />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto border border-gray-200 rounded-lg">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-sena-primary text-white sticky top-0">
            <tr>
              <th className="px-4 py-3">Código</th>
              <th className="px-4 py-3">Cuentadantes</th>
              <th className="px-4 py-3">N° Bienes</th>
              <th className="px-4 py-3">Fecha Salida</th>
              <th className="px-4 py-3">Fecha Regreso</th>
              <th className="px-4 py-3">Estado General</th>
              <th className="px-4 py-3 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {solicitudesActuales.map(s => {
              const cuentadantes = s.grupos.map(g => g.cuentadante).join(', ')
              const numeroBienes = s.grupos.reduce((sum, g) => sum + g.bienes.length, 0)
              const estadoGeneral = obtenerEstadoGeneral(s.grupos)
              const colorEstado = obtenerColorEstado(estadoGeneral)

              return (
                <tr key={s.codigo} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{s.codigo}</td>
                  <td className="px-4 py-3">{cuentadantes}</td>
                  <td className="px-4 py-3">{numeroBienes}</td>
                  <td className="px-4 py-3">{s.fecha_salida}</td>
                  <td className="px-4 py-3">{s.fecha_regreso}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${colorEstado}`}>{estadoGeneral}</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button onClick={() => setModalDetalle(s)} className="px-3 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600">
                      Ver Detalle
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="flex justify-between items-center mt-3">
        <button onClick={() => setPaginaActual(Math.max(1, paginaActual - 1))} className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400">
          Anterior
        </button>
        <span className="text-gray-700 font-medium">Página {paginaActual} de {totalPaginas}</span>
        <button onClick={() => setPaginaActual(Math.min(totalPaginas, paginaActual + 1))} className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400">
          Siguiente
        </button>
      </div>

      {modalDetalle && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="bg-white border-b-2 border-sena-primary pb-2 px-6 py-4 flex justify-between items-center sticky top-0 z-10">
              <h2 className="text-2xl font-bold text-sena-primary flex items-center">
                <span className="mr-2"></span>
                Detalles de la Solicitud: {modalDetalle.codigo}
              </h2>
              <button onClick={() => setModalDetalle(null)} className="text-gray-500 hover:text-gray-700 text-2xl">✖</button>
            </div>

            <div className="p-6">
              {/* Información General de la Solicitud - BLOQUE FIJO */}
              <div className="bg-gray-50 border-l-4 border-sena-primary p-6 rounded-r-lg mb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-xs font-bold text-gray-500 uppercase mb-1">Uso o Motivo</h3>
                    <p className="text-gray-800 text-base">Desarrollo de software y capacitación</p>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold text-gray-500 uppercase mb-1">Destino</h3>
                    <p className="text-gray-800 text-base">Laboratorio de Sistemas - Bloque C</p>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold text-gray-500 uppercase mb-1">Fecha Salida</h3>
                    <p className="text-gray-800 text-base">{modalDetalle.fecha_salida}</p>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold text-gray-500 uppercase mb-1">Fecha Regreso</h3>
                    <p className="text-gray-800 text-base">{modalDetalle.fecha_regreso}</p>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold text-gray-500 uppercase mb-1">Nombre Solicitante</h3>
                    <p className="text-gray-800 text-base">Sofía Herrera</p>
                    </div>
                </div>
              </div>

              {/* Tablas de Bienes por Cuentadante */}
              {modalDetalle.grupos.map((g, idx) => (
                <div key={idx} className="mb-6">
                  {/* Título del Cuentadante */}
                  <div className="bg-sena-primary text-white px-4 py-2 rounded-t-lg">
                    <h3 className="font-bold text-lg">Cuentadante: {g.cuentadante}</h3>
                  </div>

                  {/* Tabla de Bienes */}
                  <div className="overflow-x-auto mb-4 border border-gray-300 rounded-b-lg">
                    <table className="min-w-full bg-white">
                      <thead className="bg-white border-b-2 border-gray-300">
                        <tr>
                          <th className="px-4 py-3 text-left font-semibold text-gray-700 border-r border-gray-300">Objeto</th>
                          <th className="px-4 py-3 text-left font-semibold text-gray-700 border-r border-gray-300">Marca</th>
                          <th className="px-4 py-3 text-left font-semibold text-gray-700 border-r border-gray-300">Modelo</th>
                          <th className="px-4 py-3 text-left font-semibold text-gray-700">Placa</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {g.bienes.map((bien, i) => (
                          <tr key={i} className="hover:bg-gray-50">
                            <td className="px-4 py-3 text-gray-700 border-r border-gray-200">{bien}</td>
                            <td className="px-4 py-3 text-gray-600 border-r border-gray-200">HP</td>
                            <td className="px-4 py-3 text-gray-600 border-r border-gray-200">ProBook 450</td>
                            <td className="px-4 py-3 text-gray-700 font-semibold">LAP-2024-{156 + idx * 10 + i}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Estados de Aprobación */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="bg-white p-4 rounded-lg border-2 border-gray-200">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-semibold text-gray-700">Estado Cuentadante</span>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${obtenerColorEstado(g.estado_cuentadante)}`}>
                          {g.estado_cuentadante}
                        </span>
                      </div>
                      {g.estado_cuentadante === 'Rechazada' && g.observacion_cuentadante && (
                        <div className="mt-2 bg-yellow-50 border-l-4 border-yellow-400 p-2 text-sm text-gray-700">
                          <strong>Motivo:</strong> {g.observacion_cuentadante}
                        </div>
                      )}
                    </div>

                    <div className="bg-white p-4 rounded-lg border-2 border-gray-200">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-semibold text-gray-700">Estado Administrador</span>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${obtenerColorEstado(g.estado_admin)}`}>
                          {g.estado_admin}
                        </span>
                      </div>
                      {g.estado_admin === 'Rechazada' && g.observacion_admin && (
                        <div className="mt-2 bg-yellow-50 border-l-4 border-yellow-400 p-2 text-sm text-gray-700">
                          <strong>Motivo:</strong> {g.observacion_admin}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer con botón Cerrar */}
            <div className="bg-gray-50 px-6 py-4 flex justify-end border-t border-gray-200 sticky bottom-0">
              <button 
                onClick={() => setModalDetalle(null)} 
                className="bg-gray-600 text-white px-8 py-2 rounded-lg hover:bg-gray-700 transition font-semibold"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
