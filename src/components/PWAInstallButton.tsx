import React, { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { Download, Share, PlusSquare, CheckCircle2, X, Smartphone, Monitor } from 'lucide-react';

interface PWAInstallButtonProps {
  className?: string;
  variant?: 'navbar' | 'compact' | 'full';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  className = '',
  variant = 'navbar',
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);

  // If already running inside standalone installed PWA, hide install prompt
  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const outcome = await install();
      if (!outcome) {
        // If dismissed or failed, allow opening manual guide if they want
      }
    } else {
      setShowGuideModal(true);
    }
  };

  return (
    <>
      <button
        onClick={handleClick}
        title="Instalar Fichas de Hallownest como aplicativo"
        aria-label="Instalar aplicativo"
        className={`group relative flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-all duration-200 cursor-pointer border ${
          isInstallable
            ? 'bg-cyan-950/70 hover:bg-cyan-900/80 text-cyan-300 border-cyan-500/50 hover:border-cyan-400 shadow-sm shadow-cyan-950/40'
            : 'bg-neutral-900/80 hover:bg-neutral-800 text-neutral-300 border-neutral-700/70 hover:border-neutral-600'
        } ${className}`}
      >
        <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-400 transition-transform group-hover:-translate-y-0.5" />
        <span className="font-sans font-semibold tracking-wide">
          {variant === 'compact' ? 'App' : 'Instalar App'}
        </span>
        {isInstallable && (
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
        )}
      </button>

      {/* Manual / Platform Installation Guide Modal */}
      {showGuideModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in"
          onClick={() => setShowGuideModal(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-neutral-900 border border-neutral-700/80 p-6 shadow-2xl relative text-neutral-100"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowGuideModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800 transition"
              aria-label="Fechar"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-cyan-950/80 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shadow-md">
                <Download className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-cinzel font-bold text-neutral-100">
                  Instalar como Aplicativo
                </h3>
                <p className="text-xs text-neutral-400 font-sans">
                  Fichas de Hallownest (PWA Offline)
                </p>
              </div>
            </div>

            <p className="text-sm text-neutral-300 mb-4 leading-relaxed font-sans">
              Instale o app diretamente no seu celular ou computador para acessar rapidamente em tela cheia e usar mesmo sem conexão à internet.
            </p>

            {isIOS ? (
              <div className="space-y-3 bg-neutral-950/70 border border-neutral-800 rounded-xl p-4 text-xs font-sans">
                <div className="font-semibold text-cyan-300 flex items-center gap-2 text-sm">
                  <Smartphone className="w-4 h-4 text-cyan-400" />
                  Instruções para iPhone / iPad (Safari)
                </div>
                <div className="flex items-start gap-2.5 text-neutral-300">
                  <div className="p-1 rounded bg-neutral-800 border border-neutral-700 shrink-0">
                    <Share className="w-4 h-4 text-cyan-400" />
                  </div>
                  <span>
                    1. Toque no botão <strong>Compartilhar</strong> na barra do Safari (ícone com quadrado e seta para cima).
                  </span>
                </div>
                <div className="flex items-start gap-2.5 text-neutral-300">
                  <div className="p-1 rounded bg-neutral-800 border border-neutral-700 shrink-0">
                    <PlusSquare className="w-4 h-4 text-cyan-400" />
                  </div>
                  <span>
                    2. Role para baixo e selecione <strong>Adicionar à Tela de Início</strong>.
                  </span>
                </div>
                <div className="flex items-start gap-2.5 text-neutral-300">
                  <div className="p-1 rounded bg-neutral-800 border border-neutral-700 shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  </div>
                  <span>
                    3. Toque em <strong>Adicionar</strong> no canto superior direito.
                  </span>
                </div>
              </div>
            ) : (
              <div className="space-y-3 bg-neutral-950/70 border border-neutral-800 rounded-xl p-4 text-xs font-sans">
                <div className="font-semibold text-cyan-300 flex items-center gap-2 text-sm">
                  <Monitor className="w-4 h-4 text-cyan-400" />
                  Instruções de Instalação (Chrome, Edge ou Android)
                </div>
                <div className="space-y-2 text-neutral-300">
                  <p>
                    • <strong>Computador (Chrome / Edge / Brave):</strong> Clique no ícone de instalação <Download className="inline w-3.5 h-3.5 text-cyan-400" /> localizado na barra de endereço do navegador ou abra o menu (<strong>⋮</strong>) e clique em <em>&quot;Instalar Fichas de Hallownest...&quot;</em>.
                  </p>
                  <p>
                    • <strong>Android (Chrome / Samsung Internet):</strong> Toque no menu de três pontos (<strong>⋮</strong>) e selecione <em>&quot;Instalar aplicativo&quot;</em> ou <em>&quot;Adicionar à tela inicial&quot;</em>.
                  </p>
                </div>
              </div>
            )}

            <div className="mt-5 flex justify-end">
              <button
                onClick={() => setShowGuideModal(false)}
                className="w-full sm:w-auto px-4 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-xs font-semibold text-neutral-200 transition"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
