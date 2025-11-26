import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Dashboard from './components/Dashboard'
import SolicitudesAdmin from './pages/administrador/SolicitudesAdmin'
import Asignaciones from './pages/almacenista/Asignaciones'
import FormBien from './pages/almacenista/FormBien'
import GestionBienes from './pages/almacenista/GestionBienes'
import MarcasCategorias from './pages/almacenista/MarcasCategorias'
import ReportesAlmacenista from './pages/almacenista/ReportesAlmacenista'
import BienesAsignados from './pages/cuentadante/BienesAsignados'
import SolicitudesCuentadante from './pages/cuentadante/SolicitudesCuentadante'
import CrearSolicitud from './pages/solicitante/CrearSolicitud'
import MisSolicitudes from './pages/solicitante/MisSolicitudes'
import Movimientos from './pages/vigilante/Movimientos'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />}>
          <Route index element={<div className="text-center mt-20"><h1 className="text-3xl font-bold text-gray-800">Bienvenido al Sistema de Préstamos SENA</h1><p className="text-gray-600 mt-4">Selecciona una opción del menú lateral</p></div>} />
          <Route path="administrador/solicitudes" element={<SolicitudesAdmin />} />
          <Route path="almacenista/asignaciones" element={<Asignaciones />} />
          <Route path="almacenista/form-bien" element={<FormBien />} />
          <Route path="almacenista/gestion-bienes" element={<GestionBienes />} />
          <Route path="almacenista/marcas-categorias" element={<MarcasCategorias />} />
          <Route path="almacenista/reportes" element={<ReportesAlmacenista />} />
          <Route path="cuentadante/bienes-asignados" element={<BienesAsignados />} />
          <Route path="cuentadante/solicitudes" element={<SolicitudesCuentadante />} />
          <Route path="solicitante/crear" element={<CrearSolicitud />} />
          <Route path="solicitante/mis-solicitudes" element={<MisSolicitudes />} />
          <Route path="vigilante/movimientos" element={<Movimientos />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
