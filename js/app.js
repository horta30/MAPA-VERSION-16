// ============================================================================
// MAPA MTB ARAUCO V15 - APLICACIÓN PRINCIPAL
// ============================================================================
// Mejoras V15:
// - Panel lateral 15% más delgado
// - Leyenda con fondo blanco y colores XC azul / DH negro
// - Botón "DESCARGAR SENDERO" optimizado con dropdown GPX/KMZ funcional
// ============================================================================

// ============================================================================
// ESTADO GLOBAL
// ============================================================================

let map;
let trailsGeoJSON = null;
let selectedTrailId = null;
let showOnlySelected = false;
let allTrailFeatures = [];

// ============================================================================
// MAPEO DE DIFICULTAD A LABELS
// ============================================================================

const DIFFICULTY_LABELS = {
  'verde': 'FÁCIL',
  'azul': 'INTERMEDIO',
  'negro': 'DIFÍCIL'
};

// ============================================================================
// INICIALIZACIÓN
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
  initMap();
  setupEventListeners();
});

function initMap() {
  map = new maplibregl.Map({
    container: 'map',
    style: {
      version: 8,
      sources: {
        osm: {
          type: 'raster',
          tiles: [
            'https://a.tile.openstreetmap.org/{z}/{x}/{y}.png',
            'https://b.tile.openstreetmap.org/{z}/{x}/{y}.png',
            'https://c.tile.openstreetmap.org/{z}/{x}/{y}.png'
          ],
          tileSize: 256,
          attribution: '© OpenStreetMap contributors'
        }
      },
      layers: [
        {
          id: 'osm-base',
          type: 'raster',
          source: 'osm',
          minzoom: 0,
          maxzoom: 22
        }
      ]
    },
    center: [-73.3, -37.5],
    zoom: 8,
    maxZoom: 18,
    minZoom: 5,
    attributionControl: true
  });

  map.addControl(
    new maplibregl.NavigationControl({
      showCompass: true,
      showZoom: true,
      visualizePitch: true
    }), 
    'top-right'
  );
  
  map.addControl(
    new maplibregl.ScaleControl({
      maxWidth: 100,
      unit: 'metric'
    }), 
    'bottom-right'
  );

  map.addControl(
    new maplibregl.GeolocateControl({
      positionOptions: {
        enableHighAccuracy: true
      },
      trackUserLocation: true,
      showUserHeading: true
    }),
    'top-right'
  );

  map.on('load', async () => {
    await loadKMZData();
    addTrailLayers();
    renderRutasList();
    updateHeaderStats();
    setupMapInteractions();
  });
}

// ============================================================================
// CARGA Y PROCESAMIENTO DE DATOS
// ============================================================================

async function loadKMZData() {
  try {
    const loadPromises = TRAILS.map(async (trail) => {
      try {
        const response = await fetch(trail.kmz);
        if (!response.ok) {
          console.warn(`No se pudo cargar KMZ para ${trail.name}`);
          return null;
        }

        const blob = await response.blob();
        const zip = await JSZip.loadAsync(blob);
        
        const kmlFile = Object.keys(zip.files).find(name => 
          name.toLowerCase().endsWith('.kml')
        );
        
        if (!kmlFile) {
          console.warn(`No se encontró KML en ${trail.kmz}`);
          return null;
        }

        const kmlText = await zip.files[kmlFile].async('string');
        const parser = new DOMParser();
        const kmlDoc = parser.parseFromString(kmlText, 'text/xml');
        
        const features = extractAllGeometries(kmlDoc, trail);
        
        return features;
      } catch (error) {
        console.error(`Error procesando ${trail.name}:`, error);
        return null;
      }
    });

    const results = await Promise.all(loadPromises);
    allTrailFeatures = results.flat().filter(f => f !== null);

    trailsGeoJSON = {
      type: 'FeatureCollection',
      features: allTrailFeatures
    };

    map.addSource('trails', {
      type: 'geojson',
      data: trailsGeoJSON
    });

    console.log(`✅ Cargadas ${allTrailFeatures.length} features de ${TRAILS.length} rutas`);
  } catch (error) {
    console.error('❌ Error fatal cargando rutas:', error);
    const el = document.getElementById('ruta-count');
    if (el) el.textContent = 'Error cargando rutas';
  }
}

function extractAllGeometries(kmlDoc, trail) {
  const features = [];
  
  const placemarks = kmlDoc.getElementsByTagName('Placemark');
  
  for (let i = 0; i < placemarks.length; i++) {
    const placemark = placemarks[i];
    
    const lineStrings = placemark.getElementsByTagName('LineString');
    for (let j = 0; j < lineStrings.length; j++) {
      const coordinates = extractCoordinates(lineStrings[j]);
      if (coordinates.length > 0) {
        features.push(createFeature(trail, coordinates, 'LineString'));
      }
    }
    
    const multiGeometries = placemark.getElementsByTagName('MultiGeometry');
    for (let j = 0; j < multiGeometries.length; j++) {
      const subLineStrings = multiGeometries[j].getElementsByTagName('LineString');
      const allCoords = [];
      for (let k = 0; k < subLineStrings.length; k++) {
        const coords = extractCoordinates(subLineStrings[k]);
        if (coords.length > 0) {
          allCoords.push(coords);
        }
      }
      if (allCoords.length > 0) {
        features.push(createFeature(trail, allCoords, 'MultiLineString'));
      }
    }
  }
  
  if (features.length === 0) {
    const coordsText = kmlDoc.getElementsByTagName('coordinates')[0];
    if (coordsText) {
      const coordinates = parseCoordinatesText(coordsText.textContent);
      if (coordinates.length > 0) {
        features.push(createFeature(trail, coordinates, 'LineString'));
      }
    }
  }
  
  return features;
}

function extractCoordinates(lineString) {
  const coordsElement = lineString.getElementsByTagName('coordinates')[0];
  if (!coordsElement) return [];
  return parseCoordinatesText(coordsElement.textContent);
}

function parseCoordinatesText(text) {
  return text.trim()
    .split(/\s+/)
    .map(coord => {
      const parts = coord.split(',').map(Number);
      if (parts.length >= 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
        return parts.length === 3 ? parts : [parts[0], parts[1], 0];
      }
      return null;
    })
    .filter(coord => coord !== null);
}

function createFeature(trail, coordinates, geometryType) {
  return {
    type: 'Feature',
    geometry: {
      type: geometryType,
      coordinates: coordinates
    },
    properties: {
      id: trail.id,
      nombre: trail.name,
      type: trail.type,
      disciplina: trail.type,
      club: trail.club,
      dificultad: trail.difficulty,
      distancia_km: trail.distanceKm,
      desnivel_positivo: trail.ascent,
      desnivel_negativo: trail.descent,
      ubicacion: trail.location,
      region: trail.region || '',
      kmz: trail.kmz,
      gpx: trail.gpx
    }
  };
}

// ============================================================================
// CAPAS DEL MAPA
// ============================================================================

function addTrailLayers() {
  if (!trailsGeoJSON || !map.getSource('trails')) return;

  if (!map.getLayer('trails-line')) {
    map.addLayer({
      id: 'trails-line',
      type: 'line',
      source: 'trails',
      paint: {
        'line-width': [
          'interpolate',
          ['linear'],
          ['zoom'],
          8, 2,
          12, 3,
          16, 4
        ],
        'line-color': [
          'case',
          ['==', ['get', 'dificultad'], 'negro'],
          '#18181b',
          ['==', ['get', 'dificultad'], 'azul'],
          '#3b82f6',
          '#22c55e'
        ],
        'line-opacity': 0.8
      },
      layout: {
        'line-cap': 'round',
        'line-join': 'round'
      }
    });
  }

  if (!map.getLayer('trails-selected')) {
    map.addLayer({
      id: 'trails-selected',
      type: 'line',
      source: 'trails',
      paint: {
        'line-width': [
          'interpolate',
          ['linear'],
          ['zoom'],
          8, 4,
          12, 5,
          16, 6
        ],
        'line-color': '#00e5a0',
        'line-opacity': 0
      },
      layout: {
        'line-cap': 'round',
        'line-join': 'round'
      },
      filter: ['==', ['get', 'id'], '']
    });
  }

  if (!map.getLayer('trails-pins-halo')) {
    const pinData = createPinPoints(TRAILS);
    
    map.addSource('trail-pins', {
      type: 'geojson',
      data: pinData
    });

    map.addLayer({
      id: 'trails-pins-halo',
      type: 'circle',
      source: 'trail-pins',
      paint: {
        'circle-radius': [
          'interpolate',
          ['linear'],
          ['zoom'],
          8, 6,
          12, 8,
          16, 10
        ],
        'circle-color': '#00e5a0',
        'circle-opacity': 0.3,
        'circle-blur': 0.5
      }
    });

    map.addLayer({
      id: 'trails-pins',
      type: 'circle',
      source: 'trail-pins',
      paint: {
        'circle-radius': [
          'interpolate',
          ['linear'],
          ['zoom'],
          8, 4,
          12, 5,
          16, 6
        ],
        'circle-color': '#00e5a0',
        'circle-stroke-width': 2,
        'circle-stroke-color': '#ffffff'
      }
    });
  }
}

function createPinPoints(trails) {
  const features = trails.map(trail => {
    const firstFeature = allTrailFeatures.find(f => f.properties.id === trail.id);
    if (!firstFeature) return null;

    let coord;
    const geom = firstFeature.geometry;
    if (geom.type === 'LineString') {
      coord = geom.coordinates[0];
    } else if (geom.type === 'MultiLineString') {
      coord = geom.coordinates[0][0];
    } else {
      return null;
    }

    return {
      type: 'Feature',
      geometry: {
        type: 'Point',
        coordinates: [coord[0], coord[1]]
      },
      properties: {
        id: trail.id,
        nombre: trail.name,
        type: trail.type,
        disciplina: trail.type,
        club: trail.club,
        dificultad: trail.difficulty,
        distancia_km: trail.distanceKm,
        desnivel_positivo: trail.ascent,
        desnivel_negativo: trail.descent,
        ubicacion: trail.location
      }
    };
  }).filter(f => f !== null);

  return {
    type: 'FeatureCollection',
    features: features
  };
}

// ============================================================================
// RENDERIZADO DE LA LISTA DE RUTAS
// ============================================================================

function renderRutasList() {
  const list = document.getElementById('rutas-list');
  if (!list) return;

  list.innerHTML = '';

  TRAILS.forEach(trail => {
    const card = createRutaCard(trail);
    list.appendChild(card);
  });
}

function minimizePanelOnMobile() {
  if (window.innerWidth <= 768) {
    const panel = document.getElementById('panel');
    if (panel && !panel.classList.contains('minimized')) {
      panel.classList.add('minimized');
      
      const panelToggle = document.getElementById('panel-toggle');
      if (panelToggle) {
        panelToggle.setAttribute('aria-expanded', 'false');
      }
    }
  }
}

function createRutaCard(trail) {
  const card = document.createElement('div');
  card.className = 'ruta-card';
  card.dataset.id = trail.id;

  const difficultyLabel = DIFFICULTY_LABELS[trail.difficulty] || trail.difficulty.toUpperCase();
  const desnivelText = formatDesnivelMejorado(trail.ascent, trail.descent);
  
  const hasGPX = trail.gpx && trail.gpx !== '';

  card.innerHTML = `
    <div class="ruta-header">
      <h3>${escapeHtml(trail.name)} / ${trail.type}</h3>
    </div>
    
    <div class="ruta-info">
      <div class="ruta-info-row">
        <span class="info-value">${trail.distanceKm.toFixed(2)} km - ${desnivelText} / ${difficultyLabel}</span>
      </div>
      <div class="ruta-info-row">
        <span class="info-label">${escapeHtml(trail.club)} · ${escapeHtml(trail.location)}</span>
      </div>
    </div>
    
    <div class="ruta-footer">
      <button class="btn-download-main" data-trail-id="${trail.id}">
        Descargar Sendero
      </button>
      <div class="download-dropdown" data-dropdown-id="${trail.id}">
        <button class="download-option" data-format="kmz" data-file="${trail.kmz}" data-name="${escapeHtml(trail.name)}" data-id="${trail.id}">
          Descargar KMZ
        </button>
        <button 
          class="download-option ${hasGPX ? '' : 'disabled'}" 
          data-format="gpx" 
          data-file="${trail.gpx || ''}"
          data-name="${escapeHtml(trail.name)}"
          data-id="${trail.id}"
          ${hasGPX ? '' : 'disabled'}
        >
          ${hasGPX ? 'Descargar GPX' : 'GPX Próximamente'}
        </button>
      </div>
    </div>
  `;

  // Click en tarjeta -> seleccionar y minimizar mobile
  card.addEventListener('click', (e) => {
    if (e.target.closest('.ruta-footer')) {
      return;
    }
    selectTrail(trail.id);
    centerOnTrail(trail.id);
    minimizePanelOnMobile();
  });

  // Botón principal -> toggle dropdown
  const mainBtn = card.querySelector('.btn-download-main');
  const dropdown = card.querySelector('.download-dropdown');
  
  mainBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    
    // Cerrar otros dropdowns
    document.querySelectorAll('.download-dropdown').forEach(dd => {
      if (dd !== dropdown) {
        dd.classList.remove('active');
      }
    });
    
    dropdown.classList.toggle('active');
  });

  // Opciones de descarga
  card.querySelectorAll('.download-option').forEach(option => {
    option.addEventListener('click', (e) => {
      e.stopPropagation();
      
      if (option.classList.contains('disabled')) {
        return;
      }
      
      const format = option.dataset.format;
      const file = option.dataset.file;
      const name = option.dataset.name;
      const id = option.dataset.id;
      
      if (file) {
        downloadFile(file, `${name}_${id}.${format}`);
        dropdown.classList.remove('active');
      }
    });
  });

  return card;
}

// Cerrar dropdowns al click fuera
document.addEventListener('click', (e) => {
  if (!e.target.closest('.ruta-footer')) {
    document.querySelectorAll('.download-dropdown').forEach(dd => {
      dd.classList.remove('active');
    });
  }
});

// ============================================================================
// SELECCIÓN
// ============================================================================

function selectTrail(trailId) {
  selectedTrailId = trailId;

  document.querySelectorAll('.ruta-card').forEach(card => {
    card.classList.toggle('active', card.dataset.id === trailId);
  });

  if (map && map.getLayer('trails-selected')) {
    map.setFilter('trails-selected', ['==', ['get', 'id'], trailId]);
    map.setPaintProperty('trails-selected', 'line-opacity', 1);
  }

  if (showOnlySelected && map && map.getLayer('trails-line')) {
    map.setFilter('trails-line', ['==', ['get', 'id'], trailId]);
  }

  const card = document.querySelector(`.ruta-card[data-id="${trailId}"]`);
  if (card) {
    card.scrollIntoView({ 
      behavior: 'smooth', 
      block: 'nearest'
    });
  }

  updateFocusToggle();
}

function centerOnTrail(trailId) {
  if (!trailsGeoJSON || !map) return;

  const features = allTrailFeatures.filter(f => f.properties.id === trailId);
  if (features.length === 0) return;

  const bounds = new maplibregl.LngLatBounds();

  features.forEach(feature => {
    const geom = feature.geometry;
    if (geom.type === 'LineString') {
      geom.coordinates.forEach(coord => bounds.extend(coord));
    } else if (geom.type === 'MultiLineString') {
      geom.coordinates.forEach(segment => {
        segment.forEach(coord => bounds.extend(coord));
      });
    }
  });

  map.fitBounds(bounds, {
    padding: {
      top: 120,
      bottom: 120,
      left: 120,
      right: 120
    },
    duration: 1000,
    maxZoom: 14
  });
}

// ============================================================================
// FOCUS TOGGLE
// ============================================================================

function updateFocusToggle() {
  const btn = document.getElementById('focus-toggle');
  if (!btn) return;

  if (!selectedTrailId) {
    btn.classList.add('hidden');
    return;
  }

  btn.classList.remove('hidden');
  btn.innerHTML = showOnlySelected 
    ? '<span>←</span> Volver al mapa completo'
    : '<span>🔍</span> Ver solo esta ruta';
}

function toggleFocusMode() {
  if (!map || !map.getLayer('trails-line')) return;
  if (!selectedTrailId) return;

  if (showOnlySelected) {
    map.setFilter('trails-line', ['all']);
    map.setFilter('trails-pins', ['all']);
    map.setFilter('trails-pins-halo', ['all']);
    showOnlySelected = false;
  } else {
    map.setFilter('trails-line', ['==', ['get', 'id'], selectedTrailId]);
    map.setFilter('trails-pins', ['==', ['get', 'id'], selectedTrailId]);
    map.setFilter('trails-pins-halo', ['==', ['get', 'id'], selectedTrailId]);
    showOnlySelected = true;
  }

  updateFocusToggle();
}

// ============================================================================
// MAP INTERACTIONS
// ============================================================================

function setupMapInteractions() {
  if (!map) return;

  map.on('click', 'trails-line', (e) => {
    if (!e.features || !e.features.length) return;
    const props = e.features[0].properties;
    selectTrail(props.id);
    centerOnTrail(props.id);
    showPopup(e.lngLat, props);
    minimizePanelOnMobile();
  });

  map.on('click', 'trails-pins', (e) => {
    if (!e.features || !e.features.length) return;
    const props = e.features[0].properties;
    selectTrail(props.id);
    centerOnTrail(props.id);
    showPopup(e.lngLat, props);
    minimizePanelOnMobile();
  });

  map.on('mouseenter', 'trails-line', () => {
    map.getCanvas().style.cursor = 'pointer';
  });

  map.on('mouseleave', 'trails-line', () => {
    map.getCanvas().style.cursor = '';
  });

  map.on('mouseenter', 'trails-pins', () => {
    map.getCanvas().style.cursor = 'pointer';
  });

  map.on('mouseleave', 'trails-pins', () => {
    map.getCanvas().style.cursor = '';
  });
}

function showPopup(lngLat, props) {
  const desnivelText = formatDesnivelMejorado(props.desnivel_positivo, props.desnivel_negativo);
  const difficultyLabel = DIFFICULTY_LABELS[props.dificultad] || props.dificultad.toUpperCase();

  const html = `
    <div class="popup-content">
      <h3>${escapeHtml(props.nombre)}</h3>
      <div class="popup-meta">
        ${escapeHtml(props.club)} · ${escapeHtml(props.ubicacion)}
      </div>
      <div class="popup-tags">
        <span class="tag tag-${props.disciplina.toLowerCase()}">${props.disciplina}</span>
        <span class="tag tag-${props.dificultad}">${difficultyLabel}</span>
      </div>
      <div class="popup-stats">
        <div class="ruta-stat">
          <span class="stat-label">Distancia</span>
          <span class="stat-value">${props.distancia_km.toFixed(2)} km</span>
        </div>
        <div class="ruta-stat">
          <span class="stat-label">Desnivel</span>
          <span class="stat-value">${desnivelText}</span>
        </div>
      </div>
    </div>
  `;

  new maplibregl.Popup({
    closeButton: true,
    closeOnClick: true,
    maxWidth: '300px'
  })
    .setLngLat(lngLat)
    .setHTML(html)
    .addTo(map);
}

// ============================================================================
// LISTENERS
// ============================================================================

function setupEventListeners() {
  const panelToggle = document.getElementById('panel-toggle');
  if (panelToggle) {
    panelToggle.addEventListener('click', () => {
      const panel = document.getElementById('panel');
      if (!panel) return;
      
      const isMinimized = panel.classList.toggle('minimized');
      panelToggle.setAttribute('aria-expanded', !isMinimized);
    });
  }

  const focusToggle = document.getElementById('focus-toggle');
  if (focusToggle) {
    focusToggle.addEventListener('click', toggleFocusMode);
  }
}

// ============================================================================
// UTILS
// ============================================================================

function formatDesnivelMejorado(ascent, descent) {
  if ((!ascent || ascent === 0) && (!descent || descent === 0)) {
    return 'Por definir';
  }
  
  const ascentVal = ascent || 0;
  const descentVal = descent || 0;
  
  return `+${ascentVal}m / -${descentVal}m`;
}

function downloadFile(path, filename) {
  if (!path) {
    console.error('No path provided for download');
    return;
  }
  
  console.log(`📥 Downloading: ${filename} from ${path}`);
  
  const a = document.createElement('a');
  a.href = path;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => document.body.removeChild(a), 100);
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function updateHeaderStats() {
  const el = document.getElementById('ruta-count');
  if (!el) return;

  const stats = getTotalStats();
  el.textContent = `${stats.trails} senderos · ${stats.kilometers} km totales`;
}

function getTotalStats() {
  const totalKm = TRAILS.reduce((sum, trail) => sum + trail.distanceKm, 0);
  
  return {
    trails: TRAILS.length,
    kilometers: totalKm.toFixed(1)
  };
}
