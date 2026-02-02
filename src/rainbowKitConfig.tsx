"use client" // we want this file to be treated as a client component

import { getDefaultConfig } from "@rainbow-me/rainbowkit"
import { anvil, zksync, mainnet } from "viem/chains"

export default getDefaultConfig({
    appName:  "TSender",
    projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID!,
    chains: [anvil, zksync, mainnet],
    ssr: false
})