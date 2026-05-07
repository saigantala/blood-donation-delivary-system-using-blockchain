import hre from "hardhat";

async function main() {
  console.log("Deploying BloodDelivery contract to Ethereum...");

  const Contract = await hre.ethers.getContractFactory("BloodDelivery");
  const contract = await Contract.deploy();

  await contract.waitForDeployment();

  console.log("✅ BloodDelivery deployed successfully!");
  console.log("📍 Contract Address:", await contract.getAddress());
  console.log("\n⚠️ IMPORTANT: Copy the Contract Address above and place it in 'client/src/utils/contract.js' under 'contractAddress'.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
