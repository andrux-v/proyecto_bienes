import React, { useState } from 'react'

const bienesData = [
  { codigo: "SENA-2025-001", nombre: "Computador Lenovo", categoria: "Tecnología", cuentadante: "Juan Pérez", estado: "Activo", fecha: "2025-02-10" },
  { codigo: "SENA-2025-002", nombre: "Silla Ergonómica", categoria: "Mobiliario", cuentadante: "María Gómez", estado: "Activo", fecha: "2025-02-12" },
  { codigo: "SENA-2025-003", nombre: "Proyector Epson", categoria: "Tecnología", cuentadante: "Carlos Rodríguez", estado: "En Mantenimiento", fecha: "2025-02-15" },
  { codigo: "SENA-2025-004", nombre: "Nevera LG", categoria: "Electrodoméstico", cuentadante: "Juan Pérez", estado: "Inactivo", fecha: "2025-02-18" }
]

export default function ReportesAlmacenista() {
  const [bienes] = useState(bienesData)
  const [filtros, setFiltros] = useState({
    categoria: '',
    estado: '',
    cuentadante: '',
    fecha: ''
  })

  const bienesFiltrados = bienes.filter(b => {
    return (
      (filtros.categoria === "" || b.categoria === filtros.categoria) &&
      (filtros.estado === "" || b.estado === filtros.estado) &&
      (filtros.cuentadante === "" || b.cuentadante === filtros.cuentadante) &&
      (filtros.fecha === "" || b.fecha === filtros.fecha)
    )
  })

  const totalBienes = bienes.length
  const bienesActivos = bienes.filter(b => b.estado === "Activo").length
  const asignacionesActivas = bienes.filter(b => b.estado === "Activo" || b.estado === "En Mantenimiento").length
  const categoriasRegistradas = new Set(bienes.map(b => b.categoria)).size

  const aplicarFiltros = () => {
    // Los filtros se aplican automáticamente con el estado
  }

  return (
    <div className="max-w-7xl mx-auto py-10 px-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Reportes de Inventario</h1>
        <div className="space-x-3">
          <button onClick={() => alert('Función para exportar a Excel')} className="bg-sena-primary text-white px-4 py-2 rounded-lg hover:bg-sena-secondary">
            📊 Exportar Excel
          </button>
          <button onClick={() => alert('Función para exportar a PDF')} className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">
            📄 Exportar PDF
          </button>
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-gray-50 p-4 rounded-lg shadow mb-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-3">Filtros</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Categoría</label>
            <select value={filtros.categoria} onChange={(e) => setFiltros({...filtros, categoria: e.target.value})} className="w-full rounded-lg border-gray-300 shadow-sm focus:ring-sena-primary focus:border-sena-primary">
              <option value="">Todas</option>
              <option value="Tecnología">Tecnología</option>
              <option value="Mobiliario">Mobiliario</option>
              <option value="Electrodoméstico">Electrodoméstico</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Estado</label>
            <select value={filtros.estado} onChange={(e) => setFiltros({...filtros, estado: e.target.value})} className="w-full rounded-lg border-gray-300 shadow-sm focus:ring-sena-primary focus:border-sena-primary">
              <option value="">Todos</option>
              <option value="Activo">Activo</option>
              <option value="Inactivo">Inactivo</option>
              <option value="En Mantenimiento">En Mantenimiento</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Cuentadante</label>
            <select value={filtros.cuentadante} onChange={(e) => setFiltros({...filtros, cuentadante: e.target.value})} className="w-full rounded-lg border-gray-300 shadow-sm focus:ring-sena-primary focus:border-sena-primary">
              <option value="">Todos</option>
              <option value="Juan Pérez">Juan Pérez</option>
              <option value="María Gómez">María Gómez</option>
              <option value="Carlos Rodríguez">Carlos Rodríguez</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Rango de fechas</label>
            <input type="date" value={filtros.fecha} onChange={(e) => setFiltros({...filtros, fecha: e.target.value})} className="w-full rounded-lg border-gray-300 shadow-sm focus:ring-sena-primary focus:border-sena-primary" />
          </div>
        </div>
        <div className="flex justify-end mt-4">
          <button onClick={aplicarFiltros} className="bg-sena-primary text-white px-4 py-2 rounded-lg hover:bg-sena-secondary">
            Aplicar Filtros
          </button>
        </div>
      </div>

      {/* Tarjetas de resumen */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-green-100 p-4 rounded-xl shadow">
          <h3 className="text-sm text-gray-600">Total Bienes</h3>
          <p className="text-2xl font-bold text-gray-800">{totalBienes}</p>
        </div>
        <div className="bg-blue-100 p-4 rounded-xl shadow">
          <h3 className="text-sm text-gray-600">Bienes Activos</h3>
          <p className="text-2xl font-bold text-gray-800">{bienesActivos}</p>
        </div>
        <div className="bg-yellow-100 p-4 rounded-xl shadow">
          <h3 className="text-sm text-gray-600">Asignaciones Activas</h3>
          <p className="text-2xl font-bold text-gray-800">{asignacionesActivas}</p>
        </div>
        <div className="bg-purple-100 p-4 rounded-xl shadow">
          <h3 className="text-sm text-gray-600">Categorías Registradas</h3>
          <p className="text-2xl font-bold text-gray-800">{categoriasRegistradas}</p>
        </div>
      </div>

      {/* Tabla detallada */}
      <div className="overflow-x-auto bg-gray-50 rounded-lg shadow">
        <table className="min-w-full text-sm">
          <thead className="bg-sena-primary text-white">
            <tr>
              <th className="px-4 py-2 text-left">Código</th>
              <th className="px-4 py-2 text-left">Bien</th>
              <th className="px-4 py-2 text-left">Categoría</th>
              <th className="px-4 py-2 text-left">Cuentadante</th>
              <th className="px-4 py-2 text-center">Estado</th>
              <th className="px-4 py-2 text-center">Fecha Asignación</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {bienesFiltrados.map(bien => (
              <tr key={bien.codigo} className="hover:bg-gray-50">
                <td className="px-4 py-2">{bien.codigo}</td>
                <td className="px-4 py-2">{bien.nombre}</td>
                <td className="px-4 py-2">{bien.categoria}</td>
                <td className="px-4 py-2">{bien.cuentadante}</td>
                <td className="px-4 py-2 text-center">{bien.estado}</td>
                <td className="px-4 py-2 text-center">{bien.fecha}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
