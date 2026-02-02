import React from 'react';

// Props para controlar si se muestra y qué mensaje dice
interface TransactionLoaderProps {
  isLoading: boolean;
  message: string;
}

export default function TransactionLoader({ isLoading, message }: TransactionLoaderProps) {
  if (!isLoading) return null;

  return (
    // 1. El fondo oscuro (Overlay) que cubre toda la pantalla
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      
      {/* 2. La cajita blanca central */}
      <div className="bg-white rounded-2xl p-8 flex flex-col items-center shadow-2xl max-w-sm w-full mx-4 animate-bounce-slow">
        
        {/* 3. El Spinner (Círculo girando) */}
        <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
        
        <h3 className="text-xl font-bold text-gray-800 mb-2">Procesando</h3>
        
        {/* 5. Tu mensaje dinámico */}
        <p className="text-gray-500 text-center text-sm font-medium animate-pulse">
          {message}
        </p>
      </div>
    </div>
  );
}