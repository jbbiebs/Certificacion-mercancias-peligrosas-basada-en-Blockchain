const hre = require("hardhat");
const { utils } = require("ethers");

async function main() {
  // Variables de entorno
  const contractAddress = process.env.CONTRACT_ADDRESS;
  const shipmentId = process.env.SHIPMENT_ID;

  if (!contractAddress || !shipmentId) {
    console.log("Faltan variables de entorno");
    return;
  }

  // Obtener cuentas
  const signers = await hre.ethers.getSigners();

  // ⚠️ Cuenta NO autorizada (index 4)
  const unauthorizedShipyard = signers[4];

  console.log("Intentando certificar desde cuenta NO autorizada:");
  console.log(unauthorizedShipyard.address);

  // Conectar al contrato
  const factory = await hre.ethers.getContractFactory("GlobalHazardQualitySeal");
  const contract = factory.attach(contractAddress);

  const shipmentKey = utils.keccak256(utils.toUtf8Bytes(shipmentId));

  // Intentar certificar
  try {
    const tx = await contract
      .connect(unauthorizedShipyard)
      .certifyShipment(shipmentKey);

    await tx.wait();
    console.log("❌ ERROR: certificación no debería haber sido posible");
  } catch (err) {
    console.log("✅ Certificación rechazada correctamente");
    console.log("Motivo:", err.message);
  }
}

main().catch(console.error);
