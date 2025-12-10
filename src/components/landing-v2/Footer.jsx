import React from 'react';

export default function Footer() {
  return (
    <footer 
      className="relative py-10 px-6 border-t" 
      style={{ 
        zIndex: 20, 
        position: 'relative',
        backgroundColor: '#FFFFFF',
        borderColor: '#E2E8F0'
      }}
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Layout: Logo/Nome | Links | Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-6 md:gap-8">
          
          {/* Bloco da Esquerda: Logo + Nome */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <img 
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692cf32ab431d388588822ce/b8d57881f_WhatsApp_Image_2025-08-18_at_233936-removebg-preview.png"
              alt="Documento no Brasil"
              className="h-12 flex-shrink-0"
            />
            <div>
              <span 
                className="font-bold text-lg block" 
                style={{ 
                  fontFamily: 'Montserrat, sans-serif',
                  color: '#4A5568'
                }}
              >
                Documento no Brasil
              </span>
              <p 
                className="text-xs mt-0.5" 
                style={{ 
                  fontFamily: 'Inter, sans-serif',
                  color: '#4A5568'
                }}
              >
                Serviço privado para documentos
              </p>
            </div>
          </div>

          {/* Bloco do Meio: Links */}
          <div className="flex flex-wrap justify-center md:justify-center gap-6 text-sm flex-shrink-0">
            <a 
              href="#" 
              className="transition-colors duration-200"
              style={{ 
                fontFamily: 'Inter, sans-serif',
                color: '#4A5568'
              }}
              onMouseEnter={(e) => e.target.style.color = '#2B6CB0'}
              onMouseLeave={(e) => e.target.style.color = '#4A5568'}
            >
              Termos de Uso
            </a>
            <a 
              href="#" 
              className="transition-colors duration-200"
              style={{ 
                fontFamily: 'Inter, sans-serif',
                color: '#4A5568'
              }}
              onMouseEnter={(e) => e.target.style.color = '#2B6CB0'}
              onMouseLeave={(e) => e.target.style.color = '#4A5568'}
            >
              Privacidade
            </a>
            <a 
              href="#" 
              className="transition-colors duration-200"
              style={{ 
                fontFamily: 'Inter, sans-serif',
                color: '#4A5568'
              }}
              onMouseEnter={(e) => e.target.style.color = '#2B6CB0'}
              onMouseLeave={(e) => e.target.style.color = '#4A5568'}
            >
              Ajuda
            </a>
            <a 
              href="#" 
              className="transition-colors duration-200"
              style={{ 
                fontFamily: 'Inter, sans-serif',
                color: '#4A5568'
              }}
              onMouseEnter={(e) => e.target.style.color = '#2B6CB0'}
              onMouseLeave={(e) => e.target.style.color = '#4A5568'}
            >
              Contato
            </a>
          </div>

          {/* Bloco da Direita: Copyright */}
          <div className="flex-shrink-0 text-center md:text-right">
            <p 
              className="text-sm" 
              style={{ 
                fontFamily: 'Inter, sans-serif',
                color: '#4A5568'
              }}
            >
              © {new Date().getFullYear()} Todos os direitos reservados. Dilemma Soluções Ltda - 15.580.742/0001-00 - Brasil
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
