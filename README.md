# Sistema de Préstamo de Bienes - SENA

Aplicación React para la gestión de préstamos de bienes institucionales del SENA.

## 🚀 Características

- **Dashboard con múltiples roles**: Solicitante, Cuentadante, Administrador, Vigilante, Almacenista
- **Gestión de Solicitudes**: Crear, aprobar y rechazar solicitudes de préstamo
- **Gestión de Bienes**: CRUD completo de bienes institucionales
- **Control de Asignaciones**: Asignar bienes a cuentadantes
- **Reportes**: Visualización de estadísticas e inventario
- **Control de Movimientos**: Registro de entradas y salidas físicas

## 📋 Requisitos Previos

- Node.js (versión 16 o superior)
- npm o yarn

## 🔧 Instalación

1. Instalar las dependencias:
```bash
npm install
```

## 🏃 Ejecutar el Proyecto

Para iniciar el servidor de desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 📦 Compilar para Producción

```bash
npm run build
```

Los archivos compilados estarán en la carpeta `dist/`

## 🗂️ Estructura del Proyecto

```
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── components/
    │   └── Dashboard.jsx
    └── pages/
        ├── solicitante/
        │   ├── CrearSolicitud.jsx
        │   └── MisSolicitudes.jsx
        ├── cuentadante/
        │   ├── SolicitudesCuentadante.jsx
        │   └── BienesAsignados.jsx
        ├── administrador/
        │   └── SolicitudesAdmin.jsx
        ├── vigilante/
        │   └── Movimientos.jsx
        └── almacenista/
            ├── GestionBienes.jsx
            ├── FormBien.jsx
            ├── Asignaciones.jsx
            ├── MarcasCategorias.jsx
            └── ReportesAlmacenista.jsx
```

## 🎯 Módulos por Rol

### Solicitante
- Crear solicitudes de préstamo
- Ver estado de mis solicitudes

### Cuentadante
- Aprobar/rechazar solicitudes de bienes asignados
- Ver bienes bajo su responsabilidad

### Administrador
- Aprobar/rechazar solicitudes aprobadas por cuentadantes
- Gestión administrativa de préstamos

### Vigilante
- Registrar salidas físicas de bienes
- Registrar regresos de bienes

### Almacenista
- Gestión completa de bienes (CRUD)
- Asignación de bienes a cuentadantes
- Gestión de marcas y categorías
- Generación de reportes

## 🛠️ Tecnologías Utilizadas

- **React 18** - Biblioteca de UI
- **React Router DOM** - Enrutamiento
- **Vite** - Build tool y dev server
- **Tailwind CSS** - Estilos (vía CDN)

## 🎨 Diseño y Colores

### Colores Corporativos SENA
- **Color Primario**: `#39A900` (C:75% M:0% Y:100% K:0%)
- **Color Secundario**: `#007832` (C:88% M:27% Y:100% K:14%)
- **Proporción**: 80% blanco / 20% verde

### Tipografías
- **Principal**: Work Sans
- **Secundaria**: Calibri

## 📝 Notas

- Los datos son simulados y se almacenan en el estado local de cada componente
- Para producción, se debe integrar con un backend real
- Las funciones de exportación (Excel/PDF) están preparadas para integración futura

## 👥 Roles Disponibles

Puedes cambiar entre roles usando el selector en el sidebar:
- Solicitante
- Cuentadante
- Administrador
- Vigilante
- Almacenista
