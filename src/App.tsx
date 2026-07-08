/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { AnimatePresence } from "motion/react";
import SalesPage from "./components/SalesPage";
import CheckoutModal from "./components/CheckoutModal";
import Dashboard from "./components/Dashboard";
import { Eye, ShieldAlert, KeyRound } from "lucide-react";

export default function App() {
  const [hasUnlocked, setHasUnlocked] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const productPrice = 29.90;

  // Load unlocked state from local storage so session is preserved
  useEffect(() => {
    try {
      const unlocked = localStorage.getItem("bg_ebook_unlocked") === "true";
      if (unlocked) {
        setHasUnlocked(true);
      }
    } catch (e) {
      console.error("Local storage reading error on app load:", e);
    }
  }, []);

  const handleUnlockSuccess = () => {
    setHasUnlocked(true);
    localStorage.setItem("bg_ebook_unlocked", "true");
  };

  const handleLockReset = () => {
    setHasUnlocked(false);
    localStorage.removeItem("bg_ebook_unlocked");
  };

  return (
    <div className="min-h-screen bg-black text-white relative">
      {/* Simulation Reset floating pill: extremely helpful for testing and reviewing */}
      {hasUnlocked && (
        <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2">
          <button
            onClick={handleLockReset}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-red-600 hover:bg-red-500 text-white rounded-full text-[10px] font-mono font-bold uppercase tracking-wider transition shadow-lg shadow-red-600/30"
            title="Clique para trancar o eBook e ver a página de vendas novamente"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Trancar eBook (Ver Vendas)</span>
          </button>
        </div>
      )}

      {/* Main Switch router */}
      {hasUnlocked ? (
        <Dashboard />
      ) : (
        <SalesPage 
          onBuyClick={() => window.open("https://pay.hotmart.com/A106662279C?off=nchb90w2", "_blank")} 
          productPrice={productPrice}
        />
      )}

      {/* Interactive Checkout Modal overlay */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <CheckoutModal
            isOpen={isCheckoutOpen}
            onClose={() => setIsCheckoutOpen(false)}
            onSuccess={handleUnlockSuccess}
            productPrice={productPrice}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
