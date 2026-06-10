# Google Maps API Playground

A React + TypeScript playground for comparing and experimenting with **Google Maps** and **Leaflet** (OpenStreetMap) map libraries side-by-side.

## Features

- Toggle between **Google Maps** (via `@vis.gl/react-google-maps`) and **Leaflet** (via `react-leaflet`) map renderers
- Mock POI markers with marker clustering (Leaflet) and custom markers (Google Maps)
- Context menu to add new markers on right-click
- Custom center and zoom controls
- All based in **Hong Kong** with sample locations (Tsim Sha Tsui, Tai Kok Tsui, North Point, etc.)

## Getting Started

1. Clone the repo and install dependencies:

```bash
npm install
```

2. Copy the environment sample file and add your Google Maps API key:

```bash
cp .env.sample .env
```

3. Get an API key from [Google Cloud Console](https://developers.google.com/maps/documentation/javascript/get-api-key) and add it to `.env`:

```
VITE_GOOGLE_MAP_API_KEY=your_api_key_here
```

4. Start the dev server:

```bash
npm run dev
```

## Available Scripts

| Command           | Description                     |
| ----------------- | ------------------------------- |
| `npm run dev`     | Start Vite dev server           |
| `npm run build`   | Type-check and build for production |
| `npm run lint`    | Run ESLint                      |
| `npm run preview` | Preview production build        |

## Tech Stack

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [@vis.gl/react-google-maps](https://visgl.github.io/react-google-maps/) – Google Maps React wrapper
- [react-leaflet](https://react-leaflet.js.org/) – Leaflet React wrapper
- [react-leaflet-cluster](https://www.npmjs.com/package/react-leaflet-cluster) – Marker clustering for Leaflet

## Project Structure

```
src/
├── App.tsx                      # Root component with map toggle
├── GoogleMap/                   # Google Maps implementation
│   ├── GoogleMap.tsx
│   ├── PoiMarkers.tsx
│   ├── MarkerWithInfoWindow.tsx
│   ├── CustomZoomControl.tsx
│   ├── CustomCenterControl.tsx
│   └── ContextMenu.tsx
├── Leaflet/                     # Leaflet implementation
│   ├── Leaflet.tsx
│   ├── PoiMarkers.tsx
│   ├── CustomCenterControl.tsx
│   └── ContextMenu.tsx
├── mockData.ts                  # Shared mock locations and config
├── main.tsx
└── index.css
```