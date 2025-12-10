import React from 'react';
import { Shield } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#001B2E] py-12 border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#007BFF]/20 flex items-center justify-center">
              <Shield className="w-5 h-5 text-[#007BFF]" />
            </div>
            <span className="text-white font-bold text-lg" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Documento
            </span>
          </div>

          <div className="flex gap-8 text-sm text-white/50">
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-white transition-colors">Documentação API</a>
            <a href="#" className="hover:text-white transition-colors">Status</a>
          </div>

          <p className="text-sm text-white/40">
            © {new Date().getFullYear()} Documento. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}