// SPDX-License-Identifier: MIT
pragma solidity ^0.8.17;

contract GlobalHazardQualitySeal {
    // 1️⃣ Roles
    address public authority;        // Único que puede registrar shipments
    address[] public shipyards;      // Nodos certificados que pueden certificar

    uint8 public requiredCertifications = 3;

    // 2️⃣ Estructura de shipment
    struct Shipment {
        bytes32 id;                  // ID del shipment
        string documentHash;         // Hash del documento
        uint8 certifications;        // Nº de certificaciones recibidas
        bool exists;                 // Si está registrado
        mapping(address => bool) certifiedBy; // Qué shipyard certificó
    }

    mapping(bytes32 => Shipment) private shipments;

    // 3️⃣ Modificadores
    modifier onlyAuthority() {
        require(msg.sender == authority, "Solo Authority puede ejecutar");
        _;
    }

    modifier onlyShipyard() {
        bool authorized = false;
        for (uint i = 0; i < shipyards.length; i++) {
            if (shipyards[i] == msg.sender) {
                authorized = true;
                break;
            }
        }
        require(authorized, "Solo shipyard autorizado");
        _;
    }

    // 4️⃣ Constructor
    constructor(address _authority, address[] memory _shipyards) {
        authority = _authority;
        require(
            _shipyards.length == requiredCertifications,
            "Deben ser 3 shipyards"
        );
        shipyards = _shipyards;
    }

    // 5️⃣ Registrar shipment
    function registerShipment(bytes32 shipmentId, string memory docHash)
        external
        onlyAuthority
    {
        require(!shipments[shipmentId].exists, "Shipment ya existe");

        Shipment storage s = shipments[shipmentId];
        s.id = shipmentId;
        s.documentHash = docHash;
        s.certifications = 0;
        s.exists = true;
    }

    // 6️⃣ Certificar shipment
    function certifyShipment(bytes32 shipmentId) external onlyShipyard {
        Shipment storage s = shipments[shipmentId];
        require(s.exists, "Shipment no encontrado");
        require(!s.certifiedBy[msg.sender], "Ya certificado por este shipyard");
        require(
            s.certifications < requiredCertifications,
            "Ya totalmente certificado"
        );

        s.certifiedBy[msg.sender] = true;
        s.certifications += 1;
    }

    // 7️⃣ Consultar shipment
    function getShipment(bytes32 shipmentId)
        external
        view
        returns (bytes32, string memory, uint8, bool)
    {
        Shipment storage s = shipments[shipmentId];
        return (s.id, s.documentHash, s.certifications, s.exists);
    }

    // 8️⃣ Comprobar si totalmente certificado
    function isFinalCertified(bytes32 shipmentId)
        external
        view
        returns (bool)
    {
        Shipment storage s = shipments[shipmentId];
        return s.certifications >= requiredCertifications;
    }
}
