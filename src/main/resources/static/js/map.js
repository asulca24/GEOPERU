// Inicializar mapa en San Miguel
let map = L.map('map').setView([-12.074, -77.095], 14);

// Base OSM
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors'
}).addTo(map);

// ==============================
// Capa 1: Lotes catastrales (local)
// ==============================
fetch("data/lotes.json")
  .then(res => res.json())
  .then(data => {
    L.geoJSON(data, {
      style: {
        color: "blue",
        weight: 1,
        fillOpacity: 0.2
      },
      onEachFeature: (feature, layer) => {
        if (feature.properties) {
          layer.bindPopup(`<b>Lote:</b> ${feature.properties.lotecat || "N/A"}`);
        }
      }
    }).addTo(map);
  });

// ==============================
// Capa 2: Límites distritales (INEI - WMS ejemplo)
// ==============================
L.tileLayer.wms("https://geoservicios.inei.gob.pe/geoserver/ows?", {
  layers: "inei:limites_distritales",
  format: "image/png",
  transparent: true,
  attribution: "INEI"
}).addTo(map);

// ==============================
// Capa 3: Parques (MINAM - ejemplo WMS)
// ==============================
L.tileLayer.wms("https://geoservicios.minam.gob.pe/geoserver/ows?", {
  layers: "minam:areas_verdes",
  format: "image/png",
  transparent: true,
  attribution: "MINAM"
}).addTo(map);

// ==============================
// Capa 4: Imágenes satelitales (ESRI World Imagery)
// ==============================
let sat = L.tileLayer(
  "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", 
  { attribution: "Esri" }
);

// Control de capas
let baseMaps = {
  "OpenStreetMap": map,
  "Satélite": sat
};

let overlayMaps = {
  "Lotes Catastrales": "data/lotes.json",
  "Límites Distritales": "inei",
  "Parques": "minam"
};

L.control.layers(baseMaps, overlayMaps).addTo(map);
