import type { StyleSpecification } from "maplibre-gl";

// Custom MapLibre style built on OpenFreeMap's free "planet" vector tiles
// (OpenMapTiles schema, no API key required: tiles.openfreemap.org). Every
// paint color below is pulled straight from this site's own design tokens
// (app/globals.css) rather than a default basemap's blue ocean / green
// land, so the visitor map reads as part of the archive instead of a
// dropped-in Google Maps embed. Light mode only for now -- the map sits in
// one fixed section, not behind the site's dark-mode toggle logic.
export function buildMapStyle(): StyleSpecification {
  const ocean = "#f6f3f2"; // --background-alt
  const land = "#f3e5ab"; // --manila
  const landMuted = "#eaddaa"; // manila, slightly deeper for parks/landuse
  const border = "#d3c2c4"; // --border-strong
  const borderSubtle = "#e5e2e1"; // --border-subtle
  const label = "#4f4446"; // --foreground-muted
  const labelHalo = "#f6f3f2";
  const water = "#e9e2da"; // rivers/lakes, a shade between ocean and land

  return {
    version: 8,
    glyphs: "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",
    sources: {
      openfreemap: {
        type: "vector",
        url: "https://tiles.openfreemap.org/planet",
      },
    },
    layers: [
      // OpenMapTiles has no standalone "land" polygon layer -- landmass is
      // just whatever the background color is, with "water" drawn on top of
      // it for oceans/lakes. Background is the land tone here, water fills
      // in the ocean, the reverse of a typical blue-first basemap.
      { id: "background", type: "background", paint: { "background-color": land } },
      {
        id: "landcover",
        type: "fill",
        source: "openfreemap",
        "source-layer": "landcover",
        paint: { "fill-color": landMuted, "fill-opacity": 0.6 },
      },
      {
        id: "water",
        type: "fill",
        source: "openfreemap",
        "source-layer": "water",
        paint: { "fill-color": ocean },
      },
      {
        id: "waterway",
        type: "line",
        source: "openfreemap",
        "source-layer": "waterway",
        paint: { "line-color": water, "line-width": 0.6 },
      },
      {
        id: "boundary-country",
        type: "line",
        source: "openfreemap",
        "source-layer": "boundary",
        filter: ["==", ["get", "admin_level"], 2],
        paint: { "line-color": border, "line-width": 0.8 },
      },
      {
        id: "boundary-state",
        type: "line",
        source: "openfreemap",
        "source-layer": "boundary",
        filter: ["==", ["get", "admin_level"], 4],
        paint: { "line-color": borderSubtle, "line-width": 0.5, "line-dasharray": [2, 2] },
      },
      {
        id: "place-city",
        type: "symbol",
        source: "openfreemap",
        "source-layer": "place",
        filter: ["==", ["get", "class"], "city"],
        layout: {
          "text-field": ["get", "name"],
          "text-font": ["Noto Sans Regular"],
          "text-size": 11,
        },
        paint: {
          "text-color": label,
          "text-halo-color": labelHalo,
          "text-halo-width": 1.2,
        },
      },
      {
        id: "place-country",
        type: "symbol",
        source: "openfreemap",
        "source-layer": "place",
        filter: ["==", ["get", "class"], "country"],
        layout: {
          "text-field": ["get", "name"],
          "text-font": ["Noto Sans Regular"],
          "text-size": 12,
          "text-transform": "uppercase",
          "text-letter-spacing": 0.08,
        },
        paint: {
          "text-color": border,
          "text-halo-color": labelHalo,
          "text-halo-width": 1,
        },
      },
    ],
  };
}
