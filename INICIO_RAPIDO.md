# 🚀 INICIO RÁPIDO - Mapa MTB Arauco V15

## ⚡ Empezar en 3 Pasos

### 1️⃣ Descomprimir
```
Descomprime MAPA_ARAUCO_V15_FINAL.zip en tu computador
```

### 2️⃣ Abrir
```
Haz doble clic en index.html
```

### 3️⃣ ¡Listo!
```
El mapa se abrirá en tu navegador por defecto
```

---

## 📱 Uso Básico

### Navegar por el Mapa
- 🖱️ **Click y arrastrar**: Mover el mapa
- 🔍 **Scroll**: Hacer zoom in/out
- 📍 **Click en ruta**: Ver información detallada
- 🎯 **Click en tarjeta**: Centrar ruta en el mapa

### Descargar Rutas
1. Busca la ruta que te interesa en el panel izquierdo
2. Click en el botón verde **"DESCARGAR SENDERO"**
3. Elige formato:
   - **GPX**: Para GPS, Garmin, Strava, Komoot, etc.
   - **KMZ**: Para Google Earth

### Modo Enfoque
- Click en una ruta para seleccionarla
- Aparecerá botón **"🔍 Ver solo esta ruta"** abajo a la derecha
- Click para ver solo esa ruta aislada
- Click de nuevo para volver al mapa completo

---

## 🌐 Publicar en Internet

### Opción Fácil: GitHub Pages (GRATIS)

Sigue estos pasos simples:

1. **Crear cuenta en GitHub** (si no tienes)
   - Ve a [github.com](https://github.com)
   - Click en "Sign up" (Registrarse)

2. **Crear nuevo repositorio**
   - Click en "New" (Nuevo)
   - Nombre: `mapa-mtb-arauco`
   - Público
   - Click "Create repository"

3. **Subir archivos**
   - Click "uploading an existing file"
   - Arrastra TODOS los archivos de la carpeta descomprimida
   - Click "Commit changes"

4. **Activar GitHub Pages**
   - Ve a Settings → Pages
   - Source: `main` branch, `/ (root)`
   - Click "Save"

5. **¡Listo!**
   Tu mapa estará en:
   ```
   https://tu-usuario.github.io/mapa-mtb-arauco/
   ```

📚 **Guía detallada**: Ver archivo `GUIA_GITHUB.md`

---

## ✅ Verificación Rápida

### Checklist de Funcionamiento

Después de abrir el mapa, verifica:

- [ ] El mapa carga correctamente
- [ ] Ves 14 tarjetas de rutas en el panel izquierdo
- [ ] La sección "REFERENCIA" tiene fondo blanco
- [ ] Las líneas XC aparecen en azul
- [ ] Las líneas DH aparecen en negro
- [ ] Puedes hacer zoom y mover el mapa
- [ ] Al hacer click en una ruta, se centra en el mapa
- [ ] El botón "DESCARGAR SENDERO" abre un menú con opciones
- [ ] Puedes descargar archivos KMZ
- [ ] Los archivos GPX disponibles se pueden descargar

---

## 🎯 Novedades V15

### ✨ Lo Nuevo
1. **Panel más delgado**: 15% menos ancho = más espacio para el mapa
2. **Leyenda mejorada**: Fondo blanco con colores diferenciados
3. **Descargas funcionales**: Sistema dropdown optimizado
4. **Mejor UX**: Animaciones suaves y feedback visual

### 🎨 Mejoras Visuales
- Leyenda con fondo blanco para mejor contraste
- Colores XC (azul) y DH (negro) diferenciados
- Botón de descarga verde llamativo
- Dropdown elegante con animaciones

---

## 📞 Soporte

### ❓ Problemas Comunes

**El mapa no carga**
- Asegúrate de tener conexión a internet (usa mapas online)
- Intenta con otro navegador (Chrome, Firefox, Safari, Edge)
- Limpia la caché del navegador (Ctrl + Shift + Del)

**No puedo descargar archivos**
- Verifica que el navegador no esté bloqueando descargas
- Revisa la carpeta de descargas de tu computador
- Algunos archivos GPX pueden no estar disponibles todavía

**El panel cubre mucho el mapa en móvil**
- Click en el título "Rutas MTB" para minimizar el panel
- Rota el teléfono a horizontal para más espacio
- El panel se minimiza automáticamente al seleccionar una ruta

---

## 📂 Estructura de Archivos

```
MAPA_ARAUCO_V15/
│
├── 📄 index.html          ← Abre este archivo
├── 📖 README.md           ← Documentación completa
├── 📖 GUIA_GITHUB.md      ← Guía para publicar online
├── 📖 INICIO_RAPIDO.md    ← Este archivo
├── 📖 MEJORAS_V15.md      ← Detalles técnicos
│
├── 📁 css/
│   └── styles.css         ← Estilos del mapa
│
├── 📁 js/
│   └── app.js             ← Funcionalidad del mapa
│
├── 📁 data/
│   └── trails.js          ← Datos de las rutas
│
├── 📁 gpx/                ← Archivos para GPS (14 rutas)
│   ├── lefu-bike-xc-azul.gpx
│   ├── fundo-manco-negro.gpx
│   └── ...
│
├── 📁 kmz/                ← Archivos para Google Earth (14 rutas)
│   ├── LEFU BIKE_XC_LEBU- LEFU XC_ AZUL.kmz
│   ├── FUNDO MANCO_DH_CORONEL_FUNDO MANCO_NEGRO .kmz
│   └── ...
│
└── 📊 rutas.geojson       ← Datos geográficos
```

---

## 🎓 Recursos de Aprendizaje

### Para personalizar el mapa:
- **Colores**: Edita `css/styles.css` (variables CSS al inicio)
- **Rutas**: Edita `data/trails.js` (añade o modifica rutas)
- **Estilo**: Modifica clases CSS según necesites

### Documentación útil:
- [MapLibre GL JS](https://maplibre.org/maplibre-gl-js-docs/api/)
- [OpenStreetMap](https://www.openstreetmap.org/)
- [Formato GPX](https://www.topografix.com/gpx.asp)
- [Formato KMZ](https://developers.google.com/kml/documentation/kmzarchives)

---

## 💡 Tips Profesionales

1. **Compartir tu ubicación**: Usa el botón de geolocalización (🎯) en el mapa
2. **Búsqueda rápida**: Scroll por el panel para encontrar rutas por región
3. **Vista limpia**: Minimiza el panel para enfocarte en el mapa
4. **Modo enfoque**: Perfecto para planificar una ruta específica
5. **Backup**: Guarda los archivos GPX/KMZ en tu teléfono antes de salir

---

## 🚴‍♂️ ¡Disfruta los Senderos!

Ya tienes todo listo para:
- ✅ Explorar 14 rutas MTB en la región de Arauco
- ✅ Descargar tracks para tu GPS
- ✅ Planificar tus próximas aventuras
- ✅ Compartir el mapa con tu comunidad

---

**Versión**: 15  
**Última actualización**: Noviembre 2024  
**Desarrollado por**: Pablo - Gravitas Marketing Solutions

**🌟 ¡Buen pedaleo! 🚵‍♂️🚵‍♀️**
