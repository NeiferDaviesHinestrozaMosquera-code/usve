# AutoElite - Plataforma de Vehículos Usados

Una plataforma moderna y avanzada para la compra y venta de vehículos usados, inspirada en anime.js con tecnología de vanguardia.

## 🚀 Características Principales

### 🎨 Diseño Moderno
- **Paleta de colores**: Blanco, Gris y Azul (#3b82f6, #1e40af, #60a5fa)
- **Efectos visuales**: Glass effect, gradientes, sombras suaves
- **Responsive**: Optimizado para móvil, tablet y desktop
- **Animaciones**: Transiciones suaves y micro-interacciones

### 🚗 Visualización 3D Avanzada
- **Modelos 3D realistas** con Three.js
- **Materiales físicos**: Metalness, roughness, clearcoat
- **Interactividad**: Control con mouse, rotación automática
- **Detalles**: Ventanas transparentes, ruedas con radios, luces funcionales
- **Efectos**: Partículas flotantes, iluminación dinámica

### 📅 Sistema de Citas
- **Agendamiento completo** para ver vehículos
- **Tipos de cita**: Visualización, prueba de manejo, inspección
- **Formulario avanzado** con validación
- **Confirmación visual** con animaciones

### 🌍 Internacionalización
- **3 idiomas**: Español, Inglés, Francés
- **Traducción completa** de toda la interfaz
- **Configuración con next-intl**

### 🎭 Animaciones Avanzadas
- **Anime.js**: Animaciones de entrada, contadores, elementos flotantes
- **Framer Motion**: Transiciones suaves, hover effects
- **Three.js**: Renderizado 3D y efectos de partículas

### 🔧 Panel de Administración
- **CRUD completo** para vehículos
- **Gestión de carrusel** principal
- **Administración de redes sociales**
- **Interfaz intuitiva** con tabs y modales
- **Integración Firebase** para persistencia

## 🛠 Tecnologías

### Frontend
- **Next.js 15** - Framework React con TypeScript
- **Three.js** - Renderizado 3D
- **Anime.js** - Animaciones avanzadas
- **Framer Motion** - Transiciones y micro-interacciones
- **Tailwind CSS** - Estilos utilitarios
- **Lucide React** - Iconos modernos

### Backend & Servicios
- **Firebase** - Base de datos y autenticación
- **next-intl** - Internacionalización
- **TypeScript** - Tipado estático

## 🚀 Instalación y Uso

### Prerrequisitos
- Node.js 18+ 
- npm o yarn

### Instalación
```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev
```

### URLs Disponibles
- **Página Principal**: http://localhost:3000
- **Panel Admin**: http://localhost:3000/admin

## 🔧 Configuración

### Variables de Entorno
Crear archivo `.env.local`:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

## 🎨 Paleta de Colores

```css
:root {
  --primary-color: #3b82f6;      /* Azul principal */
  --secondary-color: #1e40af;    /* Azul oscuro */
  --tertiary-color: #60a5fa;     /* Azul claro */
  --accent-color: #2563eb;       /* Azul acento */
  --surface-color: #ffffff;      /* Blanco superficie */
  --surface-secondary: #f8fafc;  /* Gris muy claro */
}
```

## 🌐 Internacionalización

### Idiomas Soportados
- **Español (es)** - Idioma por defecto
- **Inglés (en)** - English
- **Francés (fr)** - Français

## 🚀 Despliegue

### Vercel (Recomendado)
```bash
npm install -g vercel
vercel --prod
```

### Build para Producción
```bash
npm run build
npm start
```

---

**AutoElite** - Revolucionando la experiencia de compra y venta de vehículos usados con tecnología de vanguardia. 🚗✨
