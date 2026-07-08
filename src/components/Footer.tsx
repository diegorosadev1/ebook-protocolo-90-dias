import React from "react";
import { Instagram, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#ff0000] text-white py-10 relative border-t border-red-600">
      <div className="max-w-7xl mx-auto px-4 text-center space-y-6">
        {/* Social Icons */}
        <div className="flex justify-center items-center gap-4">
          <a 
            href="https://www.instagram.com/teambgfitness/" 
            target="_blank" 
            rel="noreferrer" 
            className="p-3 bg-black/20 hover:bg-black/40 text-white rounded-full transition-all duration-200 hover:scale-110 flex items-center justify-center"
            title="Instagram"
          >
            <Instagram className="w-5 h-5" />
          </a>
          <a 
            href="https://wa.me/5516992372668" 
            target="_blank" 
            rel="noreferrer" 
            className="p-3 bg-black/20 hover:bg-black/40 text-white rounded-full transition-all duration-200 hover:scale-110 flex items-center justify-center"
            title="WhatsApp"
          >
            <MessageCircle className="w-5 h-5" />
          </a>
        </div>

        <div className="text-[10px] text-white/90 max-w-md mx-auto leading-relaxed font-mono space-y-1">
          <p>© 2026 BG Consultoria Fitness • Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
