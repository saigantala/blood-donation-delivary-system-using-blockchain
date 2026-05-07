import { expect } from "chai";
import hre from "hardhat";

describe("BloodDelivery", function () {
  it("Should create a delivery and update its status", async function () {
    const Contract = await hre.ethers.getContractFactory("BloodDelivery");
    const contract = await Contract.deploy();

    // Create Delivery
    await contract.createDelivery(1, "O+", "City Hospital");
    
    // Verify State
    const delivery = await contract.deliveries(1);
    expect(delivery.status).to.equal("Pending");
    expect(delivery.bloodGroup).to.equal("O+");

    // Update Status
    await contract.updateDeliveryStatus(1, "In Transit");
    const updated = await contract.deliveries(1);
    expect(updated.status).to.equal("In Transit");
  });
});
