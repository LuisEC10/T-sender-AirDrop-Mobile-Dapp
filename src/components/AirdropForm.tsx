"use client";

import { useEffect, useMemo, useState } from "react";
import InputField from "./ui/InputField";
import { chainsToTSender, tsenderAbi, erc20Abi } from "@/constants";
import { useChainId, useConfig, useAccount, useWriteContract } from "wagmi";
import { readContract, waitForTransactionReceipt } from "@wagmi/core";
import { calculateTotal } from "../utils/calculateTotal/calculateTotal";
import TransactionLoader from "./ui/TransactionLoader";
import TokenDetailsBox from "./ui/TransactionDetailsField";

export default function AirdropForm() {
  const [tokenAddress, setTokenAddress] = useState("");
  const [recipients, setRecipients] = useState("");
  const [amounts, setAmount] = useState("");
  const chainId = useChainId();
  const config = useConfig();
  const account = useAccount();
  const total: number = useMemo(() => calculateTotal(amounts), [amounts]);
  const { data: hash, writeContractAsync } = useWriteContract();
  const [loadingState, setLoadingState] = useState({
    isLoading: false,
    message: "",
  });

  // to keep inputs
  useEffect(() => {
    const savedTokenAddress = localStorage.getItem("tokenAddress");
    const savedRecipients = localStorage.getItem("recipients");
    const savedAmounts = localStorage.getItem("amounts");

    if (savedTokenAddress) setTokenAddress(savedTokenAddress);
    if (savedRecipients) setRecipients(savedRecipients);
    if (savedAmounts) setAmount(savedAmounts);
  }, []);

  useEffect(() => {
    localStorage.setItem("tokenAddress", tokenAddress);
    localStorage.setItem("recipients", recipients);
    localStorage.setItem("amounts", amounts);
  }, [tokenAddress, recipients, amounts]);

  async function getApprovedAmount(
    tsenderAddress: string | null,
  ): Promise<number> {
    if (!tsenderAddress) {
      alert("No address found, please use a supported chain");
      return 0;
    }
    // read from the chain to see if we have enough tokens
    // -> leer para ver si hay suficientes fondos
    const response = await readContract(config, {
      abi: erc20Abi,
      address: tokenAddress as `0x${string}`, // to ensure it starts with 0x
      functionName: "allowance",
      args: [account.address, tsenderAddress as `0x${string}`],
    });

    return response as number;
  }

  async function handleSubmit() {
    setLoadingState({
      isLoading: true,
      message: "Verificando permisos...",
    });
    try {
      const tSenderAddress = chainsToTSender[chainId].tsender;
      // 1a. Si se aprueba, ir al paso 2
      const approvedAmount = await getApprovedAmount(tSenderAddress);
      if (approvedAmount < total) {
        setLoadingState({
          isLoading: true,
          message: "1/2 Esperando aprobación de tokens...",
        });
        // if (approvedAmount < totalAmount)
        // 1b. Aprobar nuestro tsender contract para enviar tokens
        const approvalHash = await writeContractAsync({
          abi: erc20Abi,
          address: tokenAddress as `0x${string}`,
          functionName: "approve",
          args: [tSenderAddress as `0x${string}`, BigInt(total)],
        });

        const approvalReceipt = await waitForTransactionReceipt(config, {
          hash: approvalHash,
        });

        console.log("Approval mined:", approvalReceipt);

        // 3. Esperar a la transacción a ser mined (minado)
        setLoadingState({
          isLoading: true,
          message: "2/2 Por favor confirma el Airdrop...",
        });
        const airdropHash = await writeContractAsync({
          abi: tsenderAbi,
          address: tSenderAddress as `0x${string}`,
          functionName: "airdropERC20",
          args: [
            tokenAddress,
            recipients
              .split(/[,\n]+/)
              .map((addr) => addr.trim())
              .filter((addr) => addr !== ""),
            amounts
              .split(/[,\n]+/)
              .map((amt) => amt.trim())
              .filter((amt) => amt !== ""),
            BigInt(total),
          ],
        });
        alert("¡Éxito! Todos los tokens fueron enviados.");
        setLoadingState({ isLoading: false, message: "" });
      } else {
        // 2. Llamar a la función airdrop en nuestro contrato tsender
        // 3. Esperar a la transacción a ser mined (minado)
        setLoadingState({
          isLoading: true,
          message: "Esperando aprobación de tokens...",
        });
        await writeContractAsync({
          abi: tsenderAbi,
          address: tSenderAddress as `0x${string}`,
          functionName: "airdropERC20",
          args: [
            tokenAddress,
            recipients
              .split(/[,\n]+/)
              .map((addr) => addr.trim())
              .filter((addr) => addr !== ""),
            amounts
              .split(/[,\n]+/)
              .map((amt) => amt.trim())
              .filter((amt) => amt !== ""),
            BigInt(total),
          ],
        });
        alert("¡Éxito! Todos los tokens fueron enviados.");
        setLoadingState({ isLoading: false, message: "" });
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoadingState({ isLoading: false, message: "" });
    }
  }

  return (
    <div>
      <InputField
        label="Token Address"
        placeholder="0x"
        value={tokenAddress}
        onChange={(e) => setTokenAddress(e.target.value)}
      ></InputField>

      <InputField
        label="Recipients"
        placeholder="0x12323234,0x213124"
        value={recipients}
        onChange={(e) => setRecipients(e.target.value)}
        large={true}
      ></InputField>

      <InputField
        label="Amount (wei)"
        placeholder="100"
        value={amounts}
        onChange={(e) => setAmount(e.target.value)}
        large={true}
      ></InputField>

      <TokenDetailsBox
        tokenName={"ETH"}
        amountToken={(total / 1e18).toString()}
        amountWei={total.toString()}
        symbol="MCT"
      />

      <button
        onClick={handleSubmit}
        className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
      >
        Send Tokens
      </button>
      <TransactionLoader
        isLoading={loadingState.isLoading}
        message={loadingState.message}
      />
    </div>
  );
}
