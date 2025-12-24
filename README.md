# Certificación de Mercancías Peligrosas en Blockchain

Este proyecto es una prueba de concepto que demuestra cómo certificar envíos de mercancías peligrosas utilizando un contrato inteligente 
de Ethereum y una red local configurada con Hardhat. El modelo se centra en la colaboración entre una Autoridad y varios Astilleros para 
emitir un sello global de calidad para mercancías peligrosas. [web:322]

## Tecnologías utilizadas

- **Hardhat**: Entorno de desarrollo para Ethereum que permite compilar, desplegar, testear y depurar contratos inteligentes. [web:322]
- **Solidity**: Lenguaje de programación usado para implementar el contrato inteligente principal.
- **Node.js / npm**: Entorno de ejecución y gestor de paquetes para ejecutar Hardhat y los scripts. [web:317]
- **Git y GitHub**: Control de versiones y alojamiento del repositorio. [web:320]

## Estructura del proyecto

Estructura del repositorio:

global-hazard-seal/
├── contracts/
│ └── GlobalHazardQualitySeal.sol
├── scripts/
│ ├── deploy.js
│ ├── register.js
│ └── certify.js
|  └── getShipment.js
├── hardhat.config.js
└── package.json


- `contracts/GlobalHazardQualitySeal.sol`  
  Contrato inteligente principal que almacena los envíos de mercancías peligrosas, registra las certificaciones y gestiona la emisión del 
sello global de calidad.
- `scripts/deploy.js`  
  Script para desplegar el contrato `GlobalHazardQualitySeal` en la red local de Hardhat.
- `scripts/register.js`  
  Script para registrar un nuevo envío de mercancías peligrosas en el contrato (rol de Autoridad).
- `scripts/certify.js`  
  Script para añadir certificaciones a un envío existente desde distintos Astilleros.
- `hardhat.config.js`  
  Archivo de configuración de Hardhat (versión de Solidity, redes, rutas, etc.). [web:322]
- `package.json`  
  Definición del proyecto Node.js, dependencias y scripts de npm. [web:317]

## Descripción del contrato inteligente

El contrato `GlobalHazardQualitySeal.sol` es el núcleo del sistema:

- Almacena información de envíos peligrosos, incluyendo:
  - Identificador único del envío.
  - Descripción de la mercancía peligrosa.
  - Metadatos relevantes (origen, destino, fechas, etc.).
- Gestiona roles y permisos:
  - **Autoridad**: Registra nuevos envíos y define las reglas de certificación.
  - **Astilleros**: Entidades autorizadas para certificar los envíos.
- Implementa el flujo de certificación:
  - La Autoridad registra un envío.
  - Varios Astilleros certifican ese envío.
  - Cuando se alcanza el número requerido de certificaciones, el contrato marca el envío con un sello global de calidad.
- Expone funciones de lectura para:
  - Consultar los datos de un envío concreto.
  - Verificar si un envío ha obtenido el sello final.


## Puesta en marcha

Instalar dependencias:


Si Hardhat no está instalado como dependencia de desarrollo:

npm install --save-dev hardhat

Inicia una red Ethereum en memoria.Proporciona varias cuentas con fondos que pueden usarse como Autoridad y Astilleros

npx hardhat node

Desplegar el contrato
npx hardhat run scripts/deploy.js --network localhost

Registrar una mercnacia (Autoridad)
npx hardhat run scripts/register.js --network localhost

Certificar un mercancia (Astilleros)
npx hardhat run scripts/certify.js --network localhost

Verificar una mercancia (Autoridad/ Astilleros)
npx hardhat run scripts/getShipment.js --network localhost
