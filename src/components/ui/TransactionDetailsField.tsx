import React from "react";

interface TokenDetailsBoxProps {
  tokenName: string;
  amountWei: string;
  amountToken: string;
  symbol?: string;
}

export default function TokenDetailsBox({
  tokenName,
  amountWei,
  amountToken,
  symbol = "ETH",
}: TokenDetailsBoxProps) {
  return (
    // 1. Añadimos 'mb-6' para separar del botón de abajo
    // 2. Cambiamos a colores oscuros (bg-slate-800, border-slate-700)
    <div className="w-full relative overflow-hidden bg-slate-800 border border-slate-700 p-5 rounded-xl shadow-lg mb-6">

      {/* Decoración de fondo sutil (Círculo azul oscuro en la esquina) */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-bl-full -mr-4 -mt-4 pointer-events-none" />

      <div className="relative z-10 flex flex-col gap-4">
        {/* Header: Token Name */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">
            Transaction Details
          </span>
          {/* Texto blanco para el título */}
          <span className="font-bold text-white text-lg">{tokenName}</span>
        </div>

        {/* Divider oscuro */}
        <div className="h-px w-full bg-slate-700" />

        {/* Details Grid */}
        <div className="grid grid-cols-1 gap-3">
          {/* Row 1: Amount Tokens (El dato importante, más grande) */}
          <div className="flex flex-col">
            <span className="text-xs text-slate-400 font-medium mb-1">
              Amount ({symbol})
            </span>
            <span className="font-mono text-blue-300 font-bold text-2xl truncate">
              {amountToken}
            </span>
          </div>

          {/* Row 2: Amount Wei (Dato técnico, más pequeño y discreto) */}
          <div className="flex flex-col">
            <span className="text-xs text-slate-500">Amount (Wei)</span>
            <span className="font-mono text-slate-500 text-xs break-all bg-slate-900/50 p-2 rounded border border-slate-700/50">
              {amountWei}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}