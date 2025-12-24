const hre = require("hardhat");
const { utils } = require("ethers");

async function main() {
  // ---------------------------
  // 1. Leer variables de entorno
  // ---------------------------
  const contractAddress = process.env.CONTRACT_ADDRESS;
  const shipmentId = process.env.SHIPMENT_ID;

  if (!contractAddress || !shipmentId) {
    console.log("ERROR: faltan variables de entorno.");
    console.log("Define: CONTRACT_ADDRESS, SHIPMENT_ID");
    console.log("Ejemplo:");
    console.log("export CONTRACT_ADDRESS=0x...");
    console.log("export SHIPMENT_ID=IMO-HAZ-0001");
    return;
  }

  // ---------------------------
  // 2. Obtener las cuentas de los shipyards
  // ---------------------------
  const [, shipyardA, shipyardB, shipyardC] = await hre.ethers.getSigners();

  // ---------------------------
  // 3. Conectar con el contrato
  // ---------------------------
  const contract = await hre.ethers.getContractAt(
    "GlobalHazardQualitySeal",
    contractAddress
  );

  // ---------------------------
  // 4. Convertir shipmentId a bytes32
  // ---------------------------
  const shipmentKey = utils.formatBytes32String(shipmentId);

  // ---------------------------
  // 5. Consultar estado actual del shipment
  // ---------------------------
  let id, documentHash, certifications, exists;
  try {
    [id, documentHash, certifications, exists] = await contract.getShipment(shipmentKey);
    console.log(`Shipment info: ${id}, hash: ${documentHash}, certifications: ${certifications}, exists: ${exists}`);
  } catch (err) {
    console.log(`Info de shipment ${shipmentId} no encontrada`);
    return;
  }

  // ---------------------------
  // 6. Revisar si ya está totalmente certificado
  // ---------------------------
  const requiredCertifications = 3;
  if (certifications >= requiredCertifications) {
    console.log(`Shipment ${id} ya está totalmente certificado (${certifications}/${requiredCertifications}).`);
    return;
  }

  // ---------------------------
  // 7. Certificar con cada shipyard
  // ---------------------------
  for (const shipyard of [shipyardA, shipyardB, shipyardC]) {
    if (certifications >= requiredCertifications) break;
    const contractAsShipyard = contract.connect(shipyard);
    try {
      const tx = await contractAsShipyard.certifyShipment(shipmentKey);
      await tx.wait();
      certifications += 1;
      console.log(`Certified by: ${shipyard.address} (${certifications}/${requiredCertifications})`);
    } catch (err) {
      console.log(`Error certificando con ${shipyard.address}: ${err.message}`);
    }
  }

  // ---------------------------
  // 8. Verificar si el shipment está finalizado
  // ---------------------------
  const final = await contract.isFinalCertified(shipmentKey);
  console.log("Final certified:", final);
}

main().catch(console.error);
