# 🚵 Mapa Interactivo MTB Arauco V15

Mapa interactivo de senderos de Mountain Bike en la región de Arauco, Chile, con visualización de rutas de Cross Country (XC) y Downhill (DH).

## 🎯 Mejoras V15

### 🔧 Optimizaciones Implementadas

1. **Panel Lateral Optimizado**
   - Reducido 15% en ancho (de 420px a 357px)
   - Mayor espacio para visualización del mapa
   - Mejor aprovechamiento del espacio en pantalla

2. **Leyenda Mejorada**
   - Fondo blanco para mejor contraste
   - Líneas XC representadas en color AZUL (#3b82f6)
   - Líneas DH representadas en color NEGRO (#18181b)
   - Texto oscuro para óptima legibilidad

3. **Sistema de Descarga Funcional**
   - Botón "Descargar Sendero" completamente operativo
   - Menú dropdown con opciones GPX y KMZ
   - Descarga directa de archivos
   - Validación de disponibilidad de formatos

## 📁 Estructura del Proyecto

```
MAPA_ARAUCO_V15/
├── index.html              # Página principal
├── css/
│   └── styles.css          # Estilos mejorados V15
├── js/
│   └── app.js              # Lógica de la aplicación
├── data/
│   └── trails.js           # Datos de los senderos
├── gpx/                    # Archivos GPX de las rutas
│   ├── lefu-bike-xc-azul.gpx
│   ├── fundo-manco-negro.gpx
│   └── ...
├── kmz/                    # Archivos KMZ de las rutas
│   ├── LEFU BIKE_XC_LEBU- LEFU XC_ AZUL.kmz
│   ├── FUNDO MANCO_DH_CORONEL_FUNDO MANCO_NEGRO .kmz
│   └── ...
└── rutas.geojson          # GeoJSON de todas las rutas
```

## 🚀 Características

### Mapa Interactivo
- **Visualización de 14 senderos** (345.7 km totales)
- **Zoom adaptativo** según nivel de detalle
- **Puntos de referencia** marcados con pins
- **Colores diferenciados** por dificultad:
  - 🟢 Verde: Fácil
  - 🔵 Azul: Intermedio
  - ⚫ Negro: Difícil

### Panel de Control
- **Lista completa** de rutas disponibles
- **Información detallada** de cada sendero:
  - Distancia en kilómetros
  - Desnivel positivo y negativo
  - Tipo de ruta (XC o DH)
  - Nivel de dificultad
- **Búsqueda visual** con scroll suave
- **Minimizable** para dispositivos móviles

### Descarga de Rutas
- **Formato KMZ**: Compatible con Google Earth
- **Formato GPX**: Compatible con dispositivos GPS y apps de navegación
- **Dropdown intuitivo** con opciones claras
- **Validación automática** de disponibilidad

### Funciones Avanzadas
- **Modo enfoque**: Visualiza solo la ruta seleccionada
- **Geolocalización**: Encuentra tu posición actual
- **Popups informativos**: Click en senderos para más detalles
- **Responsive**: Adaptado para móviles, tablets y desktop

## 🛠️ Tecnologías Utilizadas

- **MapLibre GL JS v4**: Motor de mapas open source
- **OpenStreetMap**: Capa base del mapa
- **JSZip**: Procesamiento de archivos KMZ
- **Vanilla JavaScript**: Sin dependencias adicionales
- **CSS3**: Estilos modernos con variables y animaciones

## 📊 Rutas Incluidas

### Cross Country (XC) - 9 rutas
1. CICLISMO ZONA 7 - Cauquenes (115 km)
2. MAULEN RIDERS - Gorbea (30 km)
3. LANPU BIKE - Arauco (36 km)
4. MTB LOS ALAMOS - Los Álamos (50 km)
5. LEFU BIKE - Lebu (28 km)
6. PUTU BIKE - Constitución (45 km)
7. MTB 3 PEDALES - Mafil (18 km)
8. FLOW FACTORY - Osorno (10.5 km)
9. Ruta adicional

### Downhill (DH) - 5 rutas
1. DH antigua P1 2022 (2.5 km)
2. DH Series (3.8 km)
3. FUNDO MANCO (2.2 km)
4. SKILL BIKE - Dichato (3.5 km)
5. PUMONES (1.8 km)

## 🌐 Cómo Usar

### Opción 1: Uso Local
1. Descarga el proyecto completo
2. Abre `index.html` en tu navegador
3. ¡Listo! El mapa funciona completamente offline

### Opción 2: Servidor Web
1. Sube los archivos a tu servidor web
2. Accede a través de tu dominio
3. Comparte el enlace con otros usuarios

### Opción 3: GitHub Pages
1. Sube el repositorio a GitHub
2. Activa GitHub Pages en Settings
3. Tu mapa estará disponible en: `https://tu-usuario.github.io/nombre-repo`

## 📱 Compatibilidad

- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Mobile: iOS Safari, Chrome Android
- ✅ Tablets y dispositivos touch

## 🎨 Personalización

### Colores del Mapa
Edita las variables CSS en `css/styles.css`:

```css
:root {
  --color-accent: #00e5a0;        /* Color principal */
  --color-xc-legend: #3b82f6;     /* XC en leyenda */
  --color-dh-legend: #18181b;     /* DH en leyenda */
  --color-azul: #3b82f6;          /* Dificultad intermedia */
  --color-negro: #18181b;         /* Dificultad difícil */
  --color-verde: #22c55e;         /* Dificultad fácil */
}
```

### Agregar Nuevas Rutas
Edita `data/trails.js`:

```javascript
{
  id: 'nuevo-sendero',
  name: 'Nombre del Sendero',
  club: 'Nombre del Club',
  type: 'XC', // o 'DH'
  difficulty: 'azul', // 'verde', 'azul', 'negro'
  location: 'Ciudad',
  region: 'Región',
  distanceKm: 25.5,
  ascent: 450,
  descent: 450,
  kmz: 'kmz/archivo.kmz',
  gpx: 'gpx/archivo.gpx'
}
```

## 🔄 Historial de Versiones

### V15 (Actual)
- Panel lateral 15% más delgado (357px)
- Leyenda con fondo blanco
- Colores XC azul y DH negro en leyenda
- Sistema de descarga optimizado y funcional
- Dropdown GPX/KMZ operativo

### V14 (Anterior)
- Fix botón descargar sendero
- Mobile: minimizar panel al clickear tarjeta
- Mejoras UX mobile

## 🤝 Contribuciones

Para agregar nuevas rutas o reportar problemas:
1. Contacta al administrador del proyecto
2. Provee los archivos KMZ/GPX de la ruta
3. Incluye información completa del sendero

## 📄 Licencia

Este proyecto utiliza datos de OpenStreetMap bajo ODbL y herramientas open source.

## 👤 Autor

**Pablo** - Gravitas Marketing Solutions  
Especialista en marketing deportivo y desarrollo web

---

## 📞 Soporte

Para consultas técnicas o agregar nuevas rutas, contacta al administrador del proyecto.

**Versión**: 15  
**Última actualización**: Noviembre 2024  
**Estado**: ✅ Producción
