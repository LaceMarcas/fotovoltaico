# Webinar Landing Page - Sistemas Fotovoltaicos

Landing page optimizada y segura para webinar sobre sistemas fotovoltaicos, desarrollada con Next.js 15, React 19 y las mejores prácticas de desarrollo web moderno.

## 🚀 Características Principales

### Seguridad y Rendimiento
- ✅ **Configuración estricta**: ESLint y TypeScript sin errores ignorados
- ✅ **Optimización de imágenes**: WebP y AVIF habilitados
- ✅ **Headers de seguridad**: Protección contra ataques comunes
- ✅ **Compilación optimizada**: Código de producción limpio
- ✅ **Bundle análisis**: Configuración para monitoreo de rendimiento

### Tecnologías Modernas
- **Next.js 15** - Framework React más avanzado
- **React 19** - Última versión con mejoras de rendimiento
- **TypeScript 5.7** - Tipado estático avanzado
- **Tailwind CSS 4** - Estilos modernos y responsivos
- **Radix UI** - Componentes accesibles de alta calidad

### Optimizaciones Implementadas
- 📱 **Responsive Design** - Compatible con todos los dispositivos
- 🎨 **Tema moderno** - Diseño profesional con gradientes y animaciones
- ⚡ **Carga optimizada** - Imágenes y fuentes pre-cargadas
- 🔍 **SEO avanzado** - Meta tags y estructura de datos optimizada
- 📊 **Analytics integrado** - Google Analytics y Vercel Analytics

## 🛠️ Instalación y Desarrollo

### Prerrequisitos
- **Node.js** >= 18.17.0
- **npm** >= 9.0.0 o **pnpm** >= 9.0.0

### Instalación

```bash
# Navegar al directorio del proyecto
cd Repositorio

# Instalar dependencias
npm install
# o
pnpm install

# Desarrollo local
npm run dev
# o
pnpm dev

# Compilación para producción
npm run build
# o
pnpm build

# Vista previa de producción
npm run preview
# o
pnpm preview
```

### Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Servidor de desarrollo en http://localhost:3000
npm run build        # Compilación para producción
npm run start        # Servidor de producción
npm run preview      # Vista previa después del build

# Calidad de código
npm run lint         # Ejecutar ESLint
npm run lint:fix     # Corregir problemas de ESLint automáticamente
npm run type-check   # Verificar tipos TypeScript

# Producción
npm run build        # Compilar aplicación
npm run start        # Iniciar servidor de producción
```

## 📁 Estructura del Proyecto

```
Repositorio/
├── src/
│   ├── app/                 # App Router de Next.js
│   │   ├── layout.tsx      # Layout raíz con configuración SEO
│   │   ├── page.tsx        # Página principal
│   │   └── globals.css     # Estilos globales optimizados
│   ├── components/         # Componentes reutilizables
│   │   ├── ui/            # Componentes base (Radix UI)
│   │   ├── header.tsx     # Header responsivo mejorado
│   │   ├── hero-section.tsx # Sección hero con animaciones
│   │   └── ...            # Otros componentes
│   ├── hooks/             # Hooks personalizados
│   ├── lib/               # Utilidades y configuraciones
│   ├── styles/            # Estilos adicionales
│   └── types/             # Definiciones de tipos
├── public/                # Recursos estáticos
├── next.config.mjs        # Configuración segura de Next.js
├── package.json           # Dependencias optimizadas
└── README.md             # Esta documentación
```

## 🔒 Configuración de Seguridad

### Headers de Seguridad Implementados
- **X-Frame-Options**: `DENY` - Previene ataques de clickjacking
- **X-Content-Type-Options**: `nosniff` - Previene ataques MIME
- **Referrer-Policy**: `strict-origin-when-cross-origin` - Control de referrers
- **Permissions-Policy**: Restringe acceso a cámara, micrófono y geolocalización

### Configuración Estricta
- ❌ **ESLint**: Errores no ignorados en build
- ❌ **TypeScript**: Errores de tipo no ignorados
- ✅ **Optimización de imágenes**: Habilitada para mejor rendimiento
- ✅ **Compresión**: Código de consola removido en producción

## 🎨 Características de Diseño

### Tema Visual
- **Colores modernos**: Basados en OKLCH para mejor percepción
- **Tipografía optimizada**: Montserrat para títulos, Open Sans para texto
- **Gradientes elegantes**: Transiciones suaves y profesionales
- **Animaciones sutiles**: Mejora la experiencia sin distracciones

### Componentes Destacados
- **Header inteligente**: Detecta scroll y cambia apariencia
- **Hero section mejorada**: Información del evento y elementos visuales
- **Navegación suave**: Scroll animado entre secciones
- **Diseño responsivo**: Optimizado para móvil, tablet y desktop

## 📊 SEO y Performance

### Optimizaciones SEO
- **Meta tags avanzados**: Títulos, descripciones y keywords optimizados
- **Open Graph**: Compartir correctamente en redes sociales
- **Twitter Cards**: Vista previa optimizada para Twitter
- **Schema markup**: Datos estructurados para eventos educativos
- **Sitemap**: Navegación clara para motores de búsqueda

### Performance
- **Core Web Vitals**: Optimizado para métricas de Google
- **Lighthouse Score**: Configurado para puntuaciones altas
- **Bundle optimization**: Código dividido y optimizado
- **Image optimization**: Carga progresiva y formatos modernos

## 🔧 Configuración de Desarrollo

### Variables de Entorno
Crear archivo `.env.local`:
```env
# Analytics
NEXT_PUBLIC_GA_ID=G-5TTGVXSF2W

# Configuración de producción
NODE_ENV=production
```

### Configuración de Producción
```bash
# Build optimizado
npm run build

# Servidor de producción
npm run start
```

## 🚀 Despliegue

### Plataformas Recomendadas
- **Vercel** (Recomendado) - Despliegue automático con optimizaciones
- **Netlify** - Alternativa con buen soporte para Next.js
- **Railway** - Para aplicaciones con backend

### Configuración de Vercel
```bash
# Instalar Vercel CLI
npm i -g vercel

# Desplegar
vercel --prod
```

## 📈 Monitoreo y Analytics

### Herramientas Integradas
- **Vercel Analytics** - Métricas de rendimiento automáticas
- **Google Analytics 4** - Seguimiento de usuarios y conversiones
- **Google Search Console** - Monitoreo de SEO

## 🤝 Contribución

### Guías de Desarrollo
1. **Calidad de código**: Ejecutar `npm run lint` antes de commits
2. **Tipos TypeScript**: Mantener tipado estricto
3. **Componentes**: Usar Radix UI para accesibilidad
4. **Estilos**: Seguir convenciones de Tailwind CSS
5. **Performance**: Optimizar imágenes y código

### Proceso de Desarrollo
```bash
# 1. Crear rama de feature
git checkout -b feature/nueva-funcionalidad

# 2. Desarrollar con calidad
npm run dev

# 3. Verificar calidad
npm run lint && npm run type-check

# 4. Commit con mensaje claro
git commit -m "feat: agregar nueva funcionalidad"

# 5. Push y crear PR
git push origin feature/nueva-funcionalidad
```

## 📝 Notas de la Versión

### Versión 1.0.0 - Características Iniciales
- ✅ Configuración segura y optimizada
- ✅ Diseño moderno y responsivo
- ✅ SEO avanzado implementado
- ✅ Performance optimizado
- ✅ Accesibilidad mejorada
- ✅ Documentación completa

## 📞 Soporte

Para soporte técnico o consultas sobre el proyecto:
- **Email**: soporte@lace-laboratorios.com
- **Web**: https://lace-laboratorios.com
- **Teléfono**: +52 (XXX) XXX-XXXX

---

**Desarrollado con ❤️ por LACE Laboratorios**
*Comprometidos con la excelencia en energía renovable y desarrollo web*