import { ethers } from 'ethers';

// Mock ABI and address for demonstration. In a real scenario, this would be auto-generated.
export const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

export const contractABI = [
  "function createDelivery(uint _id, string memory _bloodGroup, string memory _destination) public",
  "function updateDeliveryStatus(uint _id, string memory _status) public",
  "function deliveries(uint256) public view returns (uint256 requestId, string bloodGroup, string destination, string status, address deliveryAgent)",
  "event DeliveryCreated(uint requestId, string bloodGroup, string destination, address agent)",
  "event DeliveryStatusUpdated(uint requestId, string status)"
];

export const getContract = async () => {
  if (typeof window.ethereum !== 'undefined') {
    try {
      await window.ethereum.request({ method: 'eth_requestAccounts' });
      // Use BrowserProvider for ethers v6
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      return new ethers.Contract(contractAddress, contractABI, signer);
    } catch (err) {
      console.error("User denied account access or error occurred");
      return null;
    }
  } else {
    console.error("Please install MetaMask!");
    return null;
  }
};
