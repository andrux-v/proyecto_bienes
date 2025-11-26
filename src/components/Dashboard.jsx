import React, { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'

const menuOptions = {
  solicitante: [
    { name: "Crear Solicitud", icon: "📝", path: "/solicitante/crear" },
    { name: "Mis Solicitudes", icon: "📋", path: "/solicitante/mis-solicitudes" }
  ],
  cuentadante: [
    { name: "Solicitudes Pendientes", icon: "📥", path: "/cuentadante/solicitudes" },
    { name: "Bienes Asignados", icon: "💼", path: "/cuentadante/bienes-asignados" }
  ],
  administrador: [
    { name: "Solicitudes Pendientes", icon: "📥", path: "/administrador/solicitudes" }
  ],
  vigilante: [
    { name: "Control Salidas/Regresos", icon: "➡️", path: "/vigilante/movimientos" }
  ],
  almacenista: [
    { name: "Gestión de Bienes", icon: "📦", path: "/almacenista/gestion-bienes" },
    { name: "Asignaciones", icon: "📌", path: "/almacenista/asignaciones" },
    { name: "Marcas y Categorías", icon: "🏷️", path: "/almacenista/marcas-categorias" },
    { name: "Reportes", icon: "📊", path: "/almacenista/reportes" }
  ]
}

export default function Dashboard() {
  const [role, setRole] = useState('solicitante')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const navigate = useNavigate()

  const handleRoleChange = (e) => {
    setRole(e.target.value)
    setSidebarOpen(false)
  }

  const handleMenuClick = (path) => {
    navigate(path)
    if (window.innerWidth < 1024) setSidebarOpen(false)
  }

  return (
    <div className="bg-white h-screen flex font-primary">
      <aside className={`fixed lg:relative top-0 left-0 h-screen w-64 bg-sena-secondary text-white flex flex-col transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-300 ease-in-out z-50 shadow-lg`}>
        <div className="p-4 text-center border-b border-sena-primary bg-sena-primary">
          <h2 className="text-2xl font-bold font-primary">Inventario SENA</h2>
          <p className="text-sm text-white/90 font-secondary">Sistema de Préstamos</p>
        </div>

        <div className="p-4 border-b border-sena-primary/30">
          <label className="block text-sm text-white/80 mb-1 font-secondary">Simular rol:</label>
          <select value={role} onChange={handleRoleChange} className="w-full text-gray-800 rounded-lg p-2 font-secondary focus:ring-2 focus:ring-sena-primary">
            <option value="solicitante">Solicitante</option>
            <option value="cuentadante">Cuentadante</option>
            <option value="administrador">Administrador</option>
            <option value="vigilante">Vigilante</option>
            <option value="almacenista">Almacenista</option>
          </select>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuOptions[role]?.map((option, index) => (
            <button
              key={index}
              onClick={() => handleMenuClick(option.path)}
              className="flex items-center w-full p-3 rounded-lg hover:bg-sena-primary transition text-left font-secondary"
            >
              <span className="text-lg mr-3">{option.icon}</span>
              {option.name}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-sena-primary/30">
          <button className="w-full bg-sena-primary hover:bg-sena-primary/90 py-2 rounded-lg flex items-center justify-center font-secondary transition">
            🚪 <span className="ml-2">Cerrar sesión</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col h-screen overflow-hidden bg-gray-50">
        <header className="lg:hidden flex items-center justify-between bg-sena-secondary text-white p-4 shadow-md">
          <h1 className="text-lg font-bold font-primary">Inventario SENA</h1>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-2xl">☰</button>
        </header>

        <main className="flex-1 overflow-auto bg-white">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
