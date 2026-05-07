import { Routes, Route, Link } from 'react-router-dom';
import LandingView from './components/LandingView';
import CreateDeliveryView from './components/CreateDeliveryView';
import DeliveryAgentView from './components/DeliveryAgentView';
import ClientTrackerView from './components/ClientTrackerView';

function App() {
  return (
    <div className="app-container">
      <nav className="glass" style={{display: 'flex', flexWrap: 'wrap', gap: '15px'}}>
        <div className="brand" style={{flex: '1 1 100%'}}>🩸 Smart Blood Delivery</div>
        <div className="nav-links" style={{display: 'flex', gap: '20px'}}>
          <Link to="/">Home</Link>
          <Link to="/create">1. Create Request</Link>
          <Link to="/agent">2. Agent Broadcast</Link>
          <Link to="/track">3. Client Tracking</Link>
        </div>
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<LandingView />} />
          <Route path="/create" element={<CreateDeliveryView />} />
          <Route path="/agent" element={<DeliveryAgentView />} />
          <Route path="/track" element={<ClientTrackerView />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
