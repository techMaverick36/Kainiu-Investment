// components/MapView.tsx
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix for default marker icon path (especially for Vercel or webpack builds)
const redIcon = new L.Icon({
  iconUrl: "/pin.png",
  iconSize: [30, 40],
  iconAnchor: [15, 40],
  popupAnchor: [0, -40],
});

const MapView = () => {
  const position = [0.2917736575824363, 32.56732786521748];

  return (
    <div className="h-[400px] w-full">
      <MapContainer
        center={position}
        zoom={13}
        style={{ height: "85%", width: "100%" }}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={position} icon={redIcon}>
          <Popup>
            Kainiu Investments HQ
            <br /> Come visit us!
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};

export default MapView;
