export default function LandingView() {
  return (
    <div style={{ textAlign: 'center', marginTop: '60px' }}>
      <h1 style={{
        fontSize: '3.5rem',
        fontWeight: 'bold',
        background: 'linear-gradient(to right, #f87171, #f43f5e, #fbbf24)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        marginBottom: '20px'
      }}>
        Decentralized Blood Supply Chain<br/>& Emergency Delivery Network
      </h1>
      <p style={{
        fontSize: '1.2rem',
        color: '#94a3b8',
        maxWidth: '700px',
        margin: '0 auto',
        lineHeight: '1.6'
      }}>
        The ultimate final-year project bridging Web3 immutability with Web2 live tracking.
        Create immutable records on the blockchain, and securely track live GPS transport via WebSockets.
      </p>

      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '20px',
        marginTop: '50px'
      }}>
        <div className="glass" style={{ padding: '30px', width: '250px' }}>
          <h3 style={{color: '#f87171', fontSize: '1.5rem'}}>1. Immutable Logging</h3>
          <p style={{color: '#cbd5e1', fontSize: '0.9rem'}}>Smart Contracts prevent delivery manipulation.</p>
        </div>
        <div className="glass" style={{ padding: '30px', width: '250px' }}>
          <h3 style={{color: '#38bdf8', fontSize: '1.5rem'}}>2. Real-Time Maps</h3>
          <p style={{color: '#cbd5e1', fontSize: '0.9rem'}}>Track blood packets live over WebSockets.</p>
        </div>
      </div>
    </div>
  );
}
