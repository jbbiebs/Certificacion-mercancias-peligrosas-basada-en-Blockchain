const hre = require("hardhat");

async function main() {
  // =========================
  // 1️⃣ Leer variables de entorno
  // =========================
  const contractAddress = process.env.CONTRACT_ADDRESS;
  const shipmentId = process.env.SHIPMENT_ID;
  const documentHash = process.env.DOCUMENT_HASH;

  if (!contractAddress || !shipmentId || !documentHash) {
    throw new Error(
      "Faltan variables de entorno. Define CONTRACT_ADDRESS, SHIPMENT_ID y DOCUMENT_HASH"
    );
  }

  // =========================
  // 2️⃣ Obtener signer Authority
  // =========================
  const [authority] = await hre.ethers.getSigners();

  // =========================
  // 3️⃣ Obtener contrato
  // =========================
  const contract = await hre.ethers.getContractAt(
    "GlobalHazardQualitySeal",
    contractAddress,
    authority
  );

  // =========================
  // 4️⃣ Convertir shipmentId a bytes32
  // =========================
  const shipmentIdBytes = hre.ethers.utils.formatBytes32String(shipmentId);

  // =========================
  // 5️⃣ Registrar shipment
  // =========================
  const tx = await contract.registerShipment(shipmentIdBytes, documentHash);
  await tx.wait();

  console.log(`✅ Shipment registrado: ${shipmentId}`);
  console.log(`   Doc Hash: ${documentHash}`);
  console.log(`   Registrado por Authority: ${authority.address}`);
}

main().catch((error) => {
  console.error("❌ Error al registrar shipment:", error.message);
  process.exitCode = 1;
});
