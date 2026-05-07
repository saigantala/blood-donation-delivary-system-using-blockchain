import { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';

const socket = io("http://localhost:5000");

const containerStyle = {
  width: '100%',
  height: '400px',
  borderRadius: '12px',
};

export default function ClientTrackerView() {
  const [location, setLocation] = useState({ lat: 0, lng: 0 });
  const [isLive, setIsLive] = useState(false);

  // We leave API Key empty to trigger development mode Maps view
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: "" 
  });

  useEffect(() => {
    socket.on("receiveLocation", (data) => {
      setLocation({ lat: data.latitude, lng: data.longitude });
      if (!isLive) setIsLive(true);
    });
    return () => { socket.off("receiveLocation"); };
  }, [isLive]);

  return (
    <div className="dashboard glass">
      <h2>Live Delivery Tracker</h2>
      <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '20px'}}>
        <span>Status: <span className="status-badge" style={{color: isLive ? '#10b981' : '#fca5a5', background: isLive ? 'rgba(16, 185, 129, 0.2)' : ''}}>
          {isLive ? 'In Transit 🚚' : 'Pending'}
        </span></span>
      </div>
      
      {isLoaded ? (
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={location.lat ? location : {lat: 40.7128, lng: -74.0060}}
          zoom={15}
        >
          {location.lat !== 0 && <Marker position={location} />}
        </GoogleMap>
      ) : <p>Loading Map...</p>}
    </div>
  );
}
