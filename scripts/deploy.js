const hre = require("hardhat");

async function main() {
  // 1. Obtener las cuentas de Hardhat
  const [deployer, shipyardA, shipyardB, shipyardC] = await hre.ethers.getSigners();
  console.log("Deploying contracts with account:", deployer.address);

  // 2. Factory del contrato
  const GlobalSealFactory = await hre.ethers.getContractFactory("GlobalHazardQualitySeal");

  // 3. Preparar array de shipyards
  const shipyards = [shipyardA.address, shipyardB.address, shipyardC.address];

  // 4. Deploy del contrato
  //    constructor(address _authority, address[] memory _shipyards)
  const contract = await GlobalSealFactory.deploy(
    deployer.address, // authority
    shipyards         // array de shipyards
  );

  await contract.deployed();

  console.log("GlobalHazardQualitySeal deployed to:", contract.address);
  console.log("Authority:", deployer.address);
  console.log("Shipyard A:", shipyardA.address);
  console.log("Shipyard B:", shipyardB.address);
  console.log("Shipyard C:", shipyardC.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
