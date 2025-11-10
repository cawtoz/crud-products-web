# CRUD Products - Web Frontend

Aplicación web para gestión de productos desarrollada con React, TypeScript y Vite.

## 🚀 Tecnologías

- **React 19** con **TypeScript**
- **Vite** - Build tool y dev server
- **Axios** - Cliente HTTP
- **CSS Modules** - Estilos encapsulados

## 📋 Requisitos Previos

- Node.js 18+ instalado
- npm o yarn
- **Backend API ejecutándose** en `http://localhost:3000`

## ⚙️ Configuración

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar variables de entorno

Crear un archivo `.env` en la raíz del proyecto:

```env
VITE_API_URL=http://localhost:3000/api
```

## 🎯 Ejecutar el Proyecto

### Modo Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### Modo Producción

```bash
npm run build
npm run preview
```

## ✨ Funcionalidades

- ✅ Listar productos en tabla interactiva
- ✅ Crear nuevos productos
- ✅ Eliminar productos con confirmación
- ✅ Validación de formularios
- ✅ Manejo de errores
- ✅ Interfaz responsive

## 🗂️ Estructura del Proyecto

```
crud-products-web/
├── src/
│   ├── api/
│   │   └── index.ts          # Cliente API
│   ├── components/
│   │   ├── product/
│   │   │   ├── ProductForm.tsx
│   │   │   └── ProductTableCrud.tsx
│   │   └── ui/               # Componentes reutilizables
│   ├── services/
│   │   └── productService.ts
│   ├── types/
│   │   └── Product.ts
│   ├── App.tsx
│   └── main.tsx
├── .env
├── package.json
└── vite.config.ts
```

## 🔗 Conexión con Backend

Asegúrate de que:
1. La API backend esté ejecutándose en `http://localhost:3000`
2. La base de datos PostgreSQL esté activa
3. Las variables de entorno estén configuradas correctamente

## 🎨 Componentes Principales

- **ProductTableCrud**: Tabla principal con operaciones CRUD
- **ProductForm**: Formulario para crear productos
- **Modal**: Componente modal reutilizable
- **ConfirmModal**: Modal de confirmación para eliminar

## 📱 Uso

1. La tabla muestra todos los productos
2. Click en "Nuevo Producto" para crear
3. Click en "Eliminar" para borrar (con confirmación)
