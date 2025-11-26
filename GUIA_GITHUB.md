# 📦 Guía de Publicación en GitHub

Esta guía te ayudará a subir el Mapa MTB Arauco V15 a GitHub y publicarlo con GitHub Pages.

## 🚀 Pasos para Subir a GitHub

### 1. Crear Repositorio en GitHub

1. Ve a [github.com](https://github.com) e inicia sesión
2. Click en el botón **"New"** (Nuevo repositorio)
3. Configura tu repositorio:
   - **Repository name**: `mapa-mtb-arauco` (o el nombre que prefieras)
   - **Description**: "Mapa interactivo de senderos MTB en la región de Arauco, Chile"
   - **Public** o **Private** (recomendado: Public para usar GitHub Pages gratis)
   - ✅ Marca "Add a README file"
   - Licencia: Opcional (MIT, Apache, etc.)
4. Click en **"Create repository"**

### 2. Subir los Archivos

#### Opción A: Desde la Web (Para archivos individuales)

1. En tu repositorio, click en **"Add file"** → **"Upload files"**
2. Arrastra todos los archivos y carpetas del proyecto
3. Escribe un mensaje de commit: `"Versión inicial V15"`
4. Click en **"Commit changes"**

#### Opción B: Usando Git (Recomendado)

```bash
# 1. Inicializa Git en tu carpeta local
cd MAPA_ARAUCO_V15
git init

# 2. Agrega todos los archivos
git add .

# 3. Haz el primer commit
git commit -m "Versión inicial V15 - Mapa MTB Arauco"

# 4. Conecta con tu repositorio de GitHub
git remote add origin https://github.com/TU-USUARIO/mapa-mtb-arauco.git

# 5. Sube los archivos
git branch -M main
git push -u origin main
```

### 3. Activar GitHub Pages

1. En tu repositorio, ve a **Settings** (Configuración)
2. En el menú lateral, click en **"Pages"**
3. En **"Source"**, selecciona:
   - Branch: `main`
   - Folder: `/ (root)`
4. Click en **"Save"**
5. Espera 1-2 minutos y refresca la página
6. Verás el mensaje: **"Your site is published at https://tu-usuario.github.io/mapa-mtb-arauco/"**

## 🌐 URL de tu Mapa

Tu mapa estará disponible en:
```
https://TU-USUARIO.github.io/mapa-mtb-arauco/
```

Por ejemplo:
```
https://pablogravitas.github.io/mapa-mtb-arauco/
```

## 📝 Actualizar el Mapa

Cuando quieras actualizar el mapa:

```bash
# 1. Haz los cambios necesarios en los archivos

# 2. Agrega los cambios
git add .

# 3. Crea un commit con descripción
git commit -m "Mejora X: descripción de los cambios"

# 4. Sube los cambios
git push origin main
```

Los cambios se reflejarán automáticamente en tu sitio en 1-2 minutos.

## 🔧 Estructura Recomendada del Repositorio

```
mapa-mtb-arauco/
├── .gitignore           # Archivos a ignorar
├── README.md            # Descripción del proyecto
├── GUIA_GITHUB.md       # Esta guía
├── index.html           # Punto de entrada
├── css/
│   └── styles.css
├── js/
│   └── app.js
├── data/
│   └── trails.js
├── gpx/
│   └── *.gpx
├── kmz/
│   └── *.kmz
└── rutas.geojson
```

## 📋 Archivo .gitignore Recomendado

Crea un archivo `.gitignore` en la raíz con este contenido:

```
# Sistema operativo
.DS_Store
Thumbs.db

# Editores
.vscode/
.idea/
*.swp
*.swo

# Temporal
*.tmp
*.bak
*~

# Logs
*.log
npm-debug.log*
```

## 🎨 Personalizar el README de GitHub

El archivo `README.md` que se muestra en GitHub debe incluir:

```markdown
# 🚵 Mapa MTB Arauco V15

> Mapa interactivo de senderos de Mountain Bike en la región de Arauco, Chile

![Preview del Mapa](screenshot.png)

## 🌐 Ver Mapa en Vivo

👉 **[Abrir Mapa Interactivo](https://tu-usuario.github.io/mapa-mtb-arauco/)**

## ✨ Características

- 14 senderos de MTB (345.7 km totales)
- Rutas XC y DH con información detallada
- Descarga de archivos GPX y KMZ
- Visualización interactiva con MapLibre
- Responsive para móviles y tablets

## 📊 Rutas Incluidas

- **9 rutas XC** (Cross Country)
- **5 rutas DH** (Downhill)

[Ver lista completa de rutas →](README.md)

## 🚀 Tecnologías

- MapLibre GL JS
- Vanilla JavaScript
- OpenStreetMap
- JSZip

## 📄 Licencia

Datos de OpenStreetMap bajo ODbL
```

## 🖼️ Agregar Screenshot

Para mejorar la presentación:

1. Toma un screenshot de tu mapa
2. Guárdalo como `screenshot.png` en la raíz
3. Agrégalo al repositorio:
```bash
git add screenshot.png
git commit -m "Agregar screenshot del mapa"
git push
```

## 🔒 Configuración de Seguridad

### Para Repositorios Públicos

Si tu repositorio es público:
- ✅ Los archivos KMZ/GPX son accesibles
- ✅ El mapa funciona correctamente
- ✅ GitHub Pages es gratis

### Para Repositorios Privados

Si tu repositorio es privado:
- ⚠️ Necesitas GitHub Pro para GitHub Pages
- ⚠️ O hacer el repositorio público

## 🌟 Mejores Prácticas

1. **Commits Descriptivos**
   ```bash
   ✅ git commit -m "Agregar ruta XC Los Álamos"
   ❌ git commit -m "update"
   ```

2. **Branches para Desarrollo**
   ```bash
   # Crear branch para nueva funcionalidad
   git checkout -b feature/nueva-ruta
   
   # Hacer cambios y commit
   git add .
   git commit -m "Agregar nueva ruta"
   
   # Merge a main
   git checkout main
   git merge feature/nueva-ruta
   git push
   ```

3. **Tags para Versiones**
   ```bash
   # Crear tag para versión
   git tag -a v15 -m "Versión 15 con mejoras de UI"
   git push origin v15
   ```

## 🆘 Solución de Problemas

### El mapa no carga en GitHub Pages

1. Verifica que `index.html` esté en la raíz
2. Revisa que todas las rutas sean relativas
3. Espera 2-3 minutos después de subir cambios
4. Limpia la caché del navegador (Ctrl+Shift+R)

### Los archivos KMZ/GPX no descargan

1. Verifica que los archivos existan en `/kmz` y `/gpx`
2. Asegúrate de que las rutas en `trails.js` sean correctas
3. Verifica la consola del navegador (F12) por errores

### Errores de CORS

Si ves errores de CORS:
1. Asegúrate de usar GitHub Pages (no abrir archivo local)
2. Verifica que todas las rutas sean relativas, no absolutas

## 📚 Recursos Adicionales

- [Documentación GitHub Pages](https://docs.github.com/es/pages)
- [Guía Git básica](https://git-scm.com/book/es/v2)
- [Markdown Guide](https://www.markdownguide.org/)

## ✅ Checklist Pre-Publicación

Antes de publicar, verifica:

- [ ] Todos los archivos KMZ/GPX están incluidos
- [ ] `index.html` está en la raíz del proyecto
- [ ] Las rutas en `trails.js` son correctas
- [ ] El `README.md` está actualizado
- [ ] Screenshot agregado (opcional)
- [ ] `.gitignore` configurado
- [ ] Primer commit realizado
- [ ] Repository creado en GitHub
- [ ] Archivos subidos correctamente
- [ ] GitHub Pages activado
- [ ] Sitio web funcional

## 🎉 ¡Listo!

Una vez completados estos pasos, tu mapa estará disponible públicamente en:
```
https://tu-usuario.github.io/mapa-mtb-arauco/
```

Comparte este enlace con la comunidad MTB de Arauco! 🚵‍♂️🚵‍♀️

---

**Última actualización**: Noviembre 2024  
**Versión**: V15
