# 🚀 ERC20 MultiSender Mobile App

Una aplicación móvil nativa construida con **React Native (Expo)** y **Wagmi** para realizar distribuciones masivas (Airdrops) de tokens ERC-20 en la Blockchain.

El objetivo es simplificar el proceso de enviar tokens a múltiples direcciones: en lugar de hacer 100 transacciones manuales, la app permite aprobar y distribuir todo en un solo flujo eficiente.

## 📸 Preview

![App Preview](https://via.placeholder.com/300x600?text=Upload+Your+Screenshot+Here)

## ✨ Características Principales

* **Batch Sending:** Envía tokens a múltiples direcciones en una sola transacción interactuando con un contrato `TSender`.
* **Smart UX:** Conversión automática de unidades (Tokens ↔ Wei) y persistencia de datos local (nunca pierdes tu borrador si cierras la app).
* **Wallet Integration:** Conexión nativa con wallets móviles (MetaMask, Rainbow) usando **Deep Linking**.
* **Safety First:** Visualización clara de los detalles de la transacción antes de confirmar.
* **Dark Mode:** UI moderna diseñada con Tailwind CSS.

## 🛠 Tech Stack

Este proyecto utiliza las herramientas más modernas del ecosistema Web3 (2025):

* **Frontend:** React Native (Expo SDK 50+), TypeScript.
* **Styling:** NativeWind (Tailwind CSS para móvil).
* **Blockchain Interaccion:** Wagmi v2 + Viem (Hooks reactivos y alto rendimiento).
* **Smart Contracts:** Solidity + Foundry (para el contrato de distribución).
* **Storage:** Async Storage (Persistencia local).

## 🚀 Cómo correr el proyecto

1.  **Clonar el repositorio:**
    ```bash
    git clone [https://github.com/tu-usuario/react-native-multisender.git](https://github.com/tu-usuario/react-native-multisender.git)
    cd react-native-multisender
    ```

2.  **Instalar dependencias:**
    ```bash
    npm install
    # o si usas bun (recomendado)
    bun install
    ```

3.  **Configurar entorno:**
    Asegúrate de tener un archivo `.env` o configurar tu `projectId` de WalletConnect en `App.tsx`.

4.  **Iniciar la App:**
    ```bash
    npx expo start
    ```
    Escanea el código QR con tu celular o corre el simulador (iOS/Android).

## 📝 Contratos

La lógica de distribución utiliza un contrato custom `TSender.sol`.
* **Address (Sepolia):** `0x...` (Pon aquí la dirección de tu contrato si quieres)

## ⚠️ Disclaimer

Este software es para propósitos educativos y de prueba. Asegúrate de auditar el código antes de usarlo en Mainnet con fondos reales.

---
Hecho con 🚀 por LuisEC10 :D