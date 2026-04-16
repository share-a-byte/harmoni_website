"use client";

import { useState } from "react";
import { QueueListIcon } from "@heroicons/react/24/outline";
import JoinBetaModal from "./JoinBetaModal";

export default function Navbar() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <nav className="absolute top-0 left-0 z-50 w-full bg-transparent">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 text-black">
          <div className="flex items-center space-x-6">
            <img src="/logo.png" width="150" alt="Logo" />
          </div>

          <div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 rounded-full bg-white/90 px-5 py-2.5 text-sm font-medium text-black transition-all hover:bg-white hover:scale-105 hover:shadow-lg focus:outline-none"
            >
              <QueueListIcon width={18} />
              Join Beta
            </button>
          </div>
        </div>
      </nav>

      <JoinBetaModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  );
}
