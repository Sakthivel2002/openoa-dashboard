import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

import { turbines } from "../data/turbines";
import { greenIcon, yellowIcon, redIcon } from "../utils/markerIcons";

const getIcon = (status) => {
    switch (status) {
        case "ONLINE":
            return greenIcon;
        case "WARNING":
            return yellowIcon;
        case "MAINTENANCE":
            return redIcon;
        default:
            return greenIcon;
    }
};

export default function GeoMap() {
    return (
        <div>
            <h3 className="text-lg font-semibold mb-2">
                Sector Geographic View
            </h3>

            <MapContainer
                center={[13.08, 80.27]}
                zoom={11}
                className="h-[250px] rounded-xl"
            >
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

                {turbines.map((t) => (
                    <Marker
                        key={t.id}
                        position={t.position}
                        icon={getIcon(t.status)}
                    >
                        <Popup>
                            <div className="text-sm">
                                <div className="font-semibold">{t.id}</div>
                                <div>Status: {t.status}</div>
                                <div>Power: {t.gen}</div>
                                <div>Temp: {t.temp}</div>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
}
