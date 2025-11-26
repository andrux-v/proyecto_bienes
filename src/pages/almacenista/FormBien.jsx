import React, { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'

export default function FormBien() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const codigoBien = searchParams.get('codigo')
  
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    codigo: '',
    serial: '',
    nombre_corto: '',
    descripcion: '',
    marca: '',
    categoria: '',
    sede: '',
    ambiente: '',
    fecha_compra: '',
    costo: '',
    vida_util: '',
    fecha_fin: ''
  })

  useEffect(() => {
    if (codigoBien) {
      setFormData({
        codigo: codigoBien,
        nombre_corto: "Computador Lenovo",
        descripcion: "Computador portátil de 8GB RAM y 256GB SSD",
        serial: "SN-LNV-12345",
        marca: "Lenovo",
        categoria: "Tecnología",
        sede: "Sede Norte",
        ambiente: "Oficina 302",
        fecha_compra: "2025-02-15",
        costo: "2500000",
        vida_util: "5",
        fecha_fin: "2030-02-15"
      })
    }
  }, [codigoBien])

  useEffect(() => {
    if (formData.fecha_compra && formData.vida_util) {
      const fecha = new Date(formData.fecha_compra)
      fecha.setFullYear(fecha.getFullYear() + parseInt(formData.vida_util))
      setFormData(prev => ({ ...prev, fecha_fin: fecha.toISOString().split('T')[0] }))
    }
  }, [formData.fecha_compra, formData.vida_util])

  const validateStep = (step) => {
    const steps = {
      1: ['codigo', 'nombre_corto', 'descripcion'],
      2: ['marca', 'categoria', 'sede'],
      3: ['fecha_compra', 'costo', 'vida_util']
    }
    
    const fields = steps[step] || []
    for (const field of fields) {
      if (!formData[field]?.trim()) {
        alert('Por favor, complete todos los campos obligatorios antes de continuar.')
        return false
      }
    }
    return true
  }

  const nextPrev = (n) => {
    if (n === 1 && !validateStep(currentStep)) return
    
    const newStep = currentStep + n
    if (newStep > 4) {
      guardarBien()
      return
    }
    setCurrentStep(newStep)
  }

  const guardarBien = () => {
    alert('Bien guardado correctamente')
    navigate('/almacenista/gestion-bienes')
  }

  const steps = [
    { num: 1, title: '1. Datos básicos' },
    { num: 2, title: '2. Clasificación' },
    { num: 3, title: '3. Compra' },
    { num: 4, title: '4. Adjuntos' }
  ]

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-gray-800">{codigoBien ? 'Editar bien' : 'Registrar nuevo bien'}</h2>
        <p className="text-gray-500 mt-2">Completa la información en los siguientes pasos</p>
      </div>

      <div className="flex justify-between mb-8">
        {steps.map(step => (
          <div
            key={step.num}
            className={`w-1/4 text-center rounded-lg py-2 ${currentStep === step.num ? 'bg-sena-primary text-white' : 'bg-gray-300 text-gray-600'}`}
          >
            {step.title}
          </div>
        ))}
      </div>

      <form className="space-y-8">
        {currentStep === 1 && (
          <div>
            <h3 className="text-xl font-semibold text-gray-700 mb-4">Datos básicos</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">Código / Placa *</label>
                <input type="text" value={formData.codigo} onChange={(e) => setFormData({...formData, codigo: e.target.value.toUpperCase()})} placeholder="SENA-2025-0001" className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:ring-sena-primary focus:border-sena-primary uppercase" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Serial</label>
                <input type="text" value={formData.serial} onChange={(e) => setFormData({...formData, serial: e.target.value})} placeholder="SN-XYZ-12345" className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:ring-sena-primary focus:border-sena-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Nombre corto *</label>
                <input type="text" value={formData.nombre_corto} onChange={(e) => setFormData({...formData, nombre_corto: e.target.value})} placeholder="Computador portátil" className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:ring-sena-primary focus:border-sena-primary" required />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Descripción detallada *</label>
                <textarea value={formData.descripcion} onChange={(e) => setFormData({...formData, descripcion: e.target.value})} rows="4" placeholder="Ingrese una descripción detallada del bien..." className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:ring-sena-primary focus:border-sena-primary" required></textarea>
              </div>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div>
            <h3 className="text-xl font-semibold text-gray-700 mb-4">Clasificación y ubicación</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">Marca *</label>
                <select value={formData.marca} onChange={(e) => setFormData({...formData, marca: e.target.value})} required className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:ring-sena-primary focus:border-sena-primary">
                  <option value="">Seleccione una marca</option>
                  <option value="Lenovo">Lenovo</option>
                  <option value="HP">HP</option>
                  <option value="Dell">Dell</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Categoría *</label>
                <select value={formData.categoria} onChange={(e) => setFormData({...formData, categoria: e.target.value})} required className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:ring-sena-primary focus:border-sena-primary">
                  <option value="">Seleccione una categoría</option>
                  <option value="Tecnología">Tecnología</option>
                  <option value="Mobiliario">Mobiliario</option>
                  <option value="Electrodoméstico">Electrodoméstico</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Sede inicial *</label>
                <select value={formData.sede} onChange={(e) => setFormData({...formData, sede: e.target.value})} required className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:ring-sena-primary focus:border-sena-primary">
                  <option value="">Seleccione una sede</option>
                  <option value="Sede Norte">Sede Norte</option>
                  <option value="Sede Sur">Sede Sur</option>
                  <option value="Sede Principal">Sede Principal</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Ambiente inicial</label>
                <input type="text" value={formData.ambiente} onChange={(e) => setFormData({...formData, ambiente: e.target.value})} placeholder="Oficina 302" className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:ring-sena-primary focus:border-sena-primary" />
              </div>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div>
            <h3 className="text-xl font-semibold text-gray-700 mb-4">Información de compra y depreciación</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">Fecha de compra *</label>
                <input type="date" value={formData.fecha_compra} onChange={(e) => setFormData({...formData, fecha_compra: e.target.value})} className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:ring-sena-primary focus:border-sena-primary" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Costo (sin IVA) *</label>
                <input type="number" value={formData.costo} onChange={(e) => setFormData({...formData, costo: e.target.value})} step="0.01" placeholder="2500000" className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:ring-sena-primary focus:border-sena-primary" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Vida útil (años) *</label>
                <input type="number" value={formData.vida_util} onChange={(e) => setFormData({...formData, vida_util: e.target.value})} min="1" max="20" placeholder="5" className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:ring-sena-primary focus:border-sena-primary" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Fecha fin vida útil</label>
                <input type="date" value={formData.fecha_fin} readOnly className="mt-1 block w-full bg-gray-100 rounded-lg border-gray-300 shadow-sm" />
              </div>
            </div>
          </div>
        )}

        {currentStep === 4 && (
          <div>
            <h3 className="text-xl font-semibold text-gray-700 mb-4">Archivos adjuntos</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">Factura o soporte</label>
                <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-green-50 file:text-sena-secondary hover:file:bg-green-100" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Fotografía del bien</label>
                <input type="file" accept=".jpg,.jpeg,.png" className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-green-50 file:text-sena-secondary hover:file:bg-green-100" />
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-between items-center pt-4">
          {currentStep > 1 && (
            <button type="button" onClick={() => nextPrev(-1)} className="bg-gray-300 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-400 transition">
              ← Atrás
            </button>
          )}
          <button type="button" onClick={() => nextPrev(1)} className="bg-sena-primary text-white px-6 py-2 rounded-lg hover:bg-sena-secondary transition ml-auto">
            {currentStep === 4 ? 'Guardar Bien' : 'Siguiente →'}
          </button>
        </div>
      </form>
    </div>
  )
}
