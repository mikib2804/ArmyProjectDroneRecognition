import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

function App() {
  return (
    <MapContainer center={[31.5, 35]} zoom={8} style={{ height: '100vh', width: '100%' }}maxZoom={17} minZoom={7}>
      <TileLayer
      // http://localhost:8000/zzz/clients
        url="http://localhost:8000/zzz/clients/mapData/{z}/{x}/{y}.png" // Adjust the URL to match your server endpoint
        // attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      <Marker position={[31.5, 35]}>
        <Popup>
          A pretty CSS3 popup. <br /> Easily customizable.
        </Popup>
      </Marker>
    </MapContainer>
  );
}

export default App;
