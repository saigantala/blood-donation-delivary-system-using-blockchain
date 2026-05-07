import { useState } from 'react';
import axios from 'axios';
import { getContract } from '../utils/contract';
import { QRCodeSVG } from 'qrcode.react';

export default function CreateDeliveryView() {
  const [formData, setFormData] = useState({ id: '', bloodGroup: 'O+', destination: '' });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');
  const [txHash, setTxHash] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus('Initiating Blockchain Transaction...');

    try {
      // 1. Send Blockchain Transaction
      const contract = await getContract();
      if (!contract) throw new Error("MetaMask not connected");
      
      const tx = await contract.createDelivery(
        parseInt(formData.id), 
        formData.bloodGroup, 
        formData.destination
      );
      
      setStatus('Waiting for block confirmation...');
      await tx.wait(); // Wait for mining

      // 2. Save Initial State to Database
      setStatus('Syncing to Backend...');
      await axios.post('http://localhost:5000/api/delivery', {
        requestId: parseInt(formData.id),
        latitude: 0,
        longitude: 0,
        status: "Pending"
      });

      setStatus('✅ Delivery Created Successfully!');
      setTxHash(tx.hash);
    } catch (err) {
      console.error(err);
      setStatus(`❌ Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard glass">
      <h2>Create Emergency Request</h2>
      <p>Store delivery details permanently on the Ethereum blockchain.</p>
      
      <form onSubmit={handleSubmit} style={{display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px'}}>
        <input 
          type="number" 
          placeholder="Request ID (e.g. 1)" 
          value={formData.id} 
          onChange={(e) => setFormData({...formData, id: e.target.value})} 
          required 
          style={{padding: '12px', borderRadius: '8px', border: 'none', background: 'rgba(255,255,255,0.1)', color: 'white'}}
        />
        
        <select 
          value={formData.bloodGroup} 
          onChange={(e) => setFormData({...formData, bloodGroup: e.target.value})}
          style={{padding: '12px', borderRadius: '8px', border: 'none', background: 'rgba(255,255,255,0.1)', color: 'white'}}
        >
          <option value="O+" style={{background: '#1e1b4b'}}>O+</option>
          <option value="O-" style={{background: '#1e1b4b'}}>O-</option>
          <option value="A+" style={{background: '#1e1b4b'}}>A+</option>
          <option value="A-" style={{background: '#1e1b4b'}}>A-</option>
          <option value="B+" style={{background: '#1e1b4b'}}>B+</option>
          <option value="AB+" style={{background: '#1e1b4b'}}>AB+</option>
        </select>

        <input 
          type="text" 
          placeholder="Destination Hospital / Address" 
          value={formData.destination} 
          onChange={(e) => setFormData({...formData, destination: e.target.value})} 
          required 
          style={{padding: '12px', borderRadius: '8px', border: 'none', background: 'rgba(255,255,255,0.1)', color: 'white'}}
        />

        <button type="submit" className="btn" disabled={loading} style={{opacity: loading ? 0.7 : 1}}>
          {loading ? 'Processing...' : 'Create Blockchain Record'}
        </button>
      </form>

      {status && <div style={{marginTop: '20px', padding: '15px', borderRadius: '8px', background: 'rgba(0,0,0,0.2)'}}>{status}</div>}
      
      {txHash && (
        <div style={{marginTop: '30px', padding: '20px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', textAlign: 'center'}}>
          <h3 style={{color: '#10b981'}}>Print Blockchain Verification Code</h3>
          <p style={{fontSize: '0.9rem', color: '#94a3b8', marginBottom: '15px'}}>Attach this QR to the Blood Packet. Hospitals can scan it to verify authenticity and Immutable ID.</p>
          <div style={{background: 'white', padding: '15px', display: 'inline-block', borderRadius: '8px'}}>
            <QRCodeSVG value={`https://sepolia.etherscan.io/tx/${txHash}`} size={150} level="H" />
          </div>
          <p style={{fontSize: '0.8rem', color: '#cbd5e1', marginTop: '10px', wordBreak: 'break-all'}}>Tx: {txHash}</p>
        </div>
      )}
    </div>
  );
}
