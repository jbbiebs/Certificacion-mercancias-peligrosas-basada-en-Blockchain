const hre = require("hardhat");

async function main() {
  // 1️⃣ Leer variables de entorno
  const contractAddress = process.env.CONTRACT_ADDRESS;
  const shipmentId = process.env.SHIPMENT_ID;

  if (!contractAddress || !shipmentId) {
    throw new Error(
      "Faltan variables de entorno. Define CONTRACT_ADDRESS y SHIPMENT_ID"
    );
  }

  // 2️⃣ Obtener contrato
  const contract = await hre.ethers.getContractAt(
    "GlobalHazardQualitySeal",
    contractAddress
  );

  // 3️⃣ Convertir shipmentId a bytes32
  const shipmentKey = hre.ethers.utils.formatBytes32String(shipmentId);

  // 4️⃣ Consultar shipment
  let shipment;
  try {
    shipment = await contract.getShipment(shipmentKey);
  } catch (err) {
    console.error("❌ Error al consultar shipment:", err.message);
    return;
  }

  // 5️⃣ Desestructurar valores y comprobar existencia
  const [idBytes, docHash, certifications, exists, certifiedBy] = shipment;

  if (!exists) {
    console.log(`❌ Shipment ${shipmentId} no registrado en el contrato.`);
    return;
  }

  // Convertir idBytes a string solo si existe
  const idString = hre.ethers.utils.parseBytes32String(idBytes);

  // 6️⃣ Mostrar resultados
  console.log("\n📦 Información de la mercancía:");
  console.log("ID:             ", idString);
  console.log("Doc Hash:       ", docHash);
  console.log("Registrada:     ", exists);
  console.log("Certificaciones:", certifications);
  console.log("Certificador:   ", certifiedBy);

  console.log("\n✅ Consulta completada correctamente");
}

main().catch((error) => {
  console.error("❌ Error:", error.message);
  process.exitCode = 1;
});
