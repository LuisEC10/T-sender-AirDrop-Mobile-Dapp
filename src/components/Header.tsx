import { ConnectButton } from "@rainbow-me/rainbowkit";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";

export default function Header() {
  return (
    <header className="flex w-full items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800">
      {/* Sección Izquierda: Título y GitHub */}
      <div className="flex items-center gap-4">
        {/* Si decides agregar un logo en el futuro, usarías <Image /> aquí */}

        <h1 className="text-2xl font-bold tracking-tighter">
          tsender
        </h1>

        <a
          href="https://github.com/LuisEC10/T-sender-AirDrop-Mobile-Dapp" // Reemplaza con tu link real
          target="_blank"
          rel="noopener noreferrer"
          className="text-2xl hover:text-gray-500 transition-colors"
          aria-label="GitHub Repo"
        >
          <FaGithub />
        </a>
      </div>

      {/* Sección Derecha: Botón de Conexión */}
      <div>
        <ConnectButton />
      </div>
    </header>
  );
}