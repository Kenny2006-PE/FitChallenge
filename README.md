# 🏆 FitChallenge

Dashboard interactivo de competencias deportivas gamificadas. Una aplicación web tipo Duolingo para el fitness, donde entras directamente a entrenar, ver tu progreso y competir.

## ✨ Características Principales

- **Dashboard en Tiempo Real**: Ve tu progreso, retos activos y estadísticas al instante
- **Retos Activos**: Inicia o continúa tus desafíos deportivos directamente desde la pantalla principal
- **Progreso Semanal**: Visualiza tu actividad diaria con gráficos interactivos
- **Ranking en Vivo**: Compite con los mejores atletas y ve tu posición actual
- **Estadísticas Rápidas**: Puntos, calorías, racha de días y más en un vistazo
- **Interfaz Tipo App**: No es una landing page, es una aplicación funcional lista para usar

## 🚀 Tecnologías Utilizadas

- **Next.js 14** - Framework de React con App Router
- **TypeScript** - Tipado estático para mayor confiabilidad
- **Tailwind CSS** - Estilos utilitarios para diseño rápido y consistente
- **Framer Motion** - Animaciones fluidas y profesionales
- **Lucide React** - Iconos modernos y optimizados

## 📦 Instalación

1. Clona o descarga el proyecto

2. Instala las dependencias:
```bash
npm install
```

3. Ejecuta el servidor de desarrollo:
```bash
npm run dev
```

4. Abre [http://localhost:3000](http://localhost:3000) en tu navegador

## 🏗️ Estructura del Proyecto

```
fitchallenge/
├── app/
│   ├── globals.css          # Estilos globales
│   ├── layout.tsx           # Layout principal
│   └── page.tsx             # Dashboard principal
├── components/
│   ├── Dashboard.tsx        # Contenedor principal del dashboard
│   ├── Sidebar.tsx          # Navegación lateral
│   ├── TopBar.tsx           # Barra superior con búsqueda y notificaciones
│   ├── QuickStats.tsx       # Estadísticas rápidas (4 tarjetas)
│   ├── ActiveChallenges.tsx # Retos en curso del usuario
│   ├── WeeklyProgress.tsx   # Gráfico de progreso semanal
│   └── LiveRanking.tsx      # Ranking en tiempo real
├── public/                  # Archivos estáticos
├── package.json             # Dependencias del proyecto
└── tailwind.config.ts       # Configuración de Tailwind
```

## 🎨 Componentes Principales

### Dashboard
Contenedor principal que organiza todos los widgets y secciones de la aplicación

### Sidebar
Navegación lateral con menú de opciones (Inicio, Mis Retos, Progreso, Logros, Perfil, Configuración)
- Responsive con overlay en móviles
- Información del usuario en la parte inferior

### TopBar
Barra superior con:
- Botón de menú para móvil
- Búsqueda de retos y atletas
- Contador de racha de días
- Notificaciones

### QuickStats
4 tarjetas con métricas clave:
- Puntos totales
- Retos activos
- Calorías del día
- Posición en ranking

### ActiveChallenges
Lista de retos en los que el usuario está participando actualmente:
- Barras de progreso visuales
- Tiempo restante
- Botón para unirse a nuevos retos

### WeeklyProgress
Gráfico de barras mostrando:
- Actividad diaria de la semana
- Calorías quemadas por día
- Días completados marcados
- Estadísticas resumidas (total, promedio, racha)

### LiveRanking
Ranking en tiempo real con:
- Top 5 atletas
- Indicadores de tendencia (subiendo/bajando)
- Posición del usuario destacada
- Puntos de cada participante

## 🎯 Scripts Disponibles

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Compilar para producción
npm run start    # Servidor de producción
npm run lint     # Verificar código
```

## 🌈 Personalización

### Colores
Los colores se pueden modificar en `tailwind.config.ts`:
- `primary`: Azul principal de la marca
- `secondary`: Morado secundario
- `success`: Verde para estados positivos
- `warning`: Naranja para advertencias

### Contenido
Todo el contenido está en los componentes y se puede modificar fácilmente para adaptarlo a tus necesidades.

## 📱 Responsive Design

La aplicación está completamente optimizada para:
- 📱 Móviles (< 640px)
- 📱 Tablets (640px - 1024px)
- 💻 Desktop (> 1024px)

## 🎭 Animaciones

Incluye animaciones suaves usando Framer Motion y clases de Tailwind:
- Float animations para elementos decorativos
- Hover effects en tarjetas y botones
- Scroll-triggered animations
- Transiciones de color en navbar

## 📄 Licencia

Este es un proyecto de demostración/maqueta para FitChallenge.

## 🤝 Contribuciones

Este es un proyecto frontend de demostración. Siéntete libre de usarlo como base para tu proyecto.

---

**Desarrollado con ❤️ para FitChallenge**
