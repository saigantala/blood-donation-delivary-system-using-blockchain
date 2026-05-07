# Blockchain-Based Smart Blood Donation and Live Delivery Tracking System
> Decentralized Blood Supply Chain and Emergency Delivery Network

This project integrates three distinct capabilities to ensure life-saving blood reaches patients transparently and securely:
1. **Ethereum Smart Contracts** - Immutable logs of delivery paths and milestones.
2. **Socket.IO + MongoDB Backend** - Real-time continuous coordinate tracking to prevent excessive blockchain gas fees.
3. **React + Google Maps Frontend** - Live interactive dashboard for hospitals and clients to track the delivery truck in real-time.

## Features
- **Create Blockchain Delivery:** Stores blood packets data strictly on-chain to prevent record alteration.
- **QR Code Verification:** Prints the Etherscan Transaction signature right on the screen to label the shipment.
- **Agent Dashboard:** Drivers can broadcast their GPS route using Web APIs.
- **Client Live Maps:** Visualized GPS movement via `@react-google-maps/api`.

---

## Getting Started

### 1. Smart Contracts
Start up your local Hardhat Blockchain to run tests and observe transactions:
```bash
cd contracts
npx hardhat node
```
To deploy:
```bash
npx hardhat compile
node scripts/deploy.js
```
*(Remember to copy the resulting Contract Address to `client/src/utils/contract.js`)*

### 2. Backend Server
Ensure MongoDB is running locally or provide a connection URI.
```bash
cd server
npm start
```
*(Server attaches Socket.IO on Port 5000)*

### 3. Frontend App
Run the Vite DApp locally.
```bash
cd client
npm run dev
```
*(Starts on localhost:5173)*

### Demonstration Flow:
1. Navigate to `http://localhost:5173/create` and **Create a Delivery Request**. You will receive a QR Code.
2. Navigate to `http://localhost:5173/agent` simulating the driver in a new window. Click **Start Live Tracking**.
3. Navigate to `http://localhost:5173/` simulating the client/hospital. Watch the interactive map update in real-time as the driver moves.
