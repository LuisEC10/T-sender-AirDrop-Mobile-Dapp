"use client"

import HomeContent from "@/components/ui/HomeContent";
import { useAccount } from "wagmi";

export default function Home() {
  const { isConnected } = useAccount();

  return (
    <div className="min-h-screen">
      <main className="p-4">
        {!isConnected ? (
          <p className="text-center text-white">
            Please connect your wallet to use the T-Sender Airdrop Dapp.
          </p>
        ) : (
          <div>
            <HomeContent />
          </div>
        )}
      </main>
    </div>
  );
}