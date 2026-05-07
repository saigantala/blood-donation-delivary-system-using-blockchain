import { useState, useEffect } from 'react';
import { io } from 'socket.io-client';

const socket = io("http://localhost:5000");

export default function DeliveryAgentView() {
  const [tracking, setTracking] = useState(false);
  const [requestObj, setRequestObj] = useState(1);

  useEffect(() => {
    let watchId;
    if (tracking) {
      // Setup mock API for geolocation if not natively supported or testing
      watchId = navigator.geolocation.watchPosition((position) => {
        const { latitude, longitude } = position.coords;
        socket.emit("sendLocation", { requestId: requestObj, latitude, longitude });
      }, (err) => {
          console.error("Geolocation Error: ", err);
      }, {
          enableHighAccuracy: true,
          timeout: 5000,
          maximumAge: 0
      });
    }
    return () => {
      if (watchId) navigator.geolocation.clearWatch(watchId);
    };
  }, [tracking, requestObj]);

  const toggleTracking = () => {
    setTracking(!tracking);
  };

  return (
    <div className="dashboard glass">
      <h2>Agent Dashboard</h2>
      <p style={{marginBottom: '20px'}}>Delivery ID: {requestObj}</p>
      <button className="btn" onClick={toggleTracking}>
        {tracking ? "Stop Live Tracking" : "Start Live Tracking"}
      </button>
      {tracking && <div style={{marginTop: '20px', color: '#10b981', fontWeight: 'bold'}}>📡 Live GPS Tracking Active...</div>}
    </div>
  );
}
