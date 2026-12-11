import React from 'react';
import { Shield, Sparkles, BookOpen, Dices, Plus, User, Layers, ShoppingBag } from 'lucide-react';
import { PWAInstallButton } from './PWAInstallButton';

interface NavbarProps {
  currentTab: 'fichas' | 'ficha-ativa' | 'criador' | 'compendio' | 'dados';
  setCurrentTab: (tab: 'fichas' | 'ficha-ativa' | 'criador' | 'compendio' | 'dados') => void;
  activeCharacterName?: string;
  hasActiveCharacter: boolean;
  onNewCharacter: () => void;
  onOpenShop?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  activeCharacterName,
  hasActiveCharacter,
  onNewCharacter,
  onOpenShop,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-neutral-950/90 backdrop-blur-md border-b border-neutral-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Single text element wordmark */}
        <button
          onClick={() => setCurrentTab('fichas')}
          className="text-left group flex items-center gap-2.5 transition-opacity hover:opacity-90 cursor-pointer"
        >
          <div className="w-8 h-8 rounded-lg bg-cyan-950/80 border border-cyan-500/40 flex items-center justify-center text-cyan-300 shadow-sm shadow-cyan-950/50">
            <Shield className="w-4 h-4" />
          </div>
          <div>
            <span className="font-cinzel text-lg sm:text-xl font-bold tracking-tight text-neutral-100 flex items-center gap-1.5">
              Fichas de Hallownest
            </span>
          </div>
        </button>

        {/* Zone 2: 4-6 clean text navigation links */}
        <nav className="hidden md:flex items-center gap-1 text-sm font-medium text-neutral-400">
          <button
            onClick={() => setCurrentTab('fichas')}
            className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer flex items-center gap-1.5 ${
              currentTab === 'fichas'
                ? 'bg-neutral-800 text-neutral-100'
                : 'hover:text-neutral-200 hover:bg-neutral-900'
            }`}
          >
            <Layers className="w-4 h-4 text-neutral-400" />
            <span>Minhas Fichas</span>
          </button>

          {hasActiveCharacter && (
            <button
              onClick={() => setCurrentTab('ficha-ativa')}
              className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer flex items-center gap-1.5 max-w-[200px] truncate ${
                currentTab === 'ficha-ativa'
                  ? 'bg-cyan-950/60 text-cyan-300 border border-cyan-800/40'
                  : 'hover:text-neutral-200 hover:bg-neutral-900'
              }`}
            >
              <User className="w-4 h-4 text-cyan-400" />
              <span className="truncate">{activeCharacterName || 'Ficha Aberta'}</span>
            </button>
          )}

          <button
            onClick={() => setCurrentTab('compendio')}
            className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer flex items-center gap-1.5 ${
              currentTab === 'compendio'
                ? 'bg-neutral-800 text-neutral-100'
                : 'hover:text-neutral-200 hover:bg-neutral-900'
            }`}
          >
            <BookOpen className="w-4 h-4 text-amber-400/80" />
            <span>Compêndio</span>
          </button>

          {onOpenShop && (
            <button
              onClick={onOpenShop}
              className="px-3 py-1.5 rounded-md transition-colors cursor-pointer flex items-center gap-1.5 text-amber-400 hover:text-amber-300 hover:bg-amber-950/40 border border-amber-500/20"
            >
              <ShoppingBag className="w-4 h-4 text-amber-400" />
              <span>Loja de Sly</span>
            </button>
          )}

          <button
            onClick={() => setCurrentTab('dados')}
            className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer flex items-center gap-1.5 ${
              currentTab === 'dados'
                ? 'bg-neutral-800 text-neutral-100'
                : 'hover:text-neutral-200 hover:bg-neutral-900'
            }`}
          >
            <Dices className="w-4 h-4 text-cyan-400/80" />
            <span>Mesa de Dados</span>
          </button>
        </nav>

        {/* Zone 3: 1-2 primary actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <PWAInstallButton />
          <button
            onClick={onNewCharacter}
            className="px-3.5 py-2 text-xs sm:text-sm font-medium text-neutral-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors flex items-center gap-1.5 font-semibold shadow-sm cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span className="hidden sm:inline">Nova Ficha</span>
            <span className="sm:hidden">Criar</span>
          </button>
        </div>
      </div>

      {/* Mobile nav bar */}
      <div className="md:hidden flex items-center justify-around border-t border-neutral-800/60 bg-neutral-950/95 py-2 px-2 text-xs">
        <button
          onClick={() => setCurrentTab('fichas')}
          className={`flex flex-col items-center gap-1 py-1 px-2 rounded ${
            currentTab === 'fichas' ? 'text-cyan-400' : 'text-neutral-400'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Fichas</span>
        </button>
        {hasActiveCharacter && (
          <button
            onClick={() => setCurrentTab('ficha-ativa')}
            className={`flex flex-col items-center gap-1 py-1 px-2 rounded ${
              currentTab === 'ficha-ativa' ? 'text-cyan-400' : 'text-neutral-400'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Ficha Ativa</span>
          </button>
        )}
        <button
          onClick={() => setCurrentTab('compendio')}
          className={`flex flex-col items-center gap-1 py-1 px-2 rounded ${
            currentTab === 'compendio' ? 'text-amber-400' : 'text-neutral-400'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Compêndio</span>
        </button>
        <button
          onClick={() => setCurrentTab('dados')}
          className={`flex flex-col items-center gap-1 py-1 px-2 rounded ${
            currentTab === 'dados' ? 'text-cyan-400' : 'text-neutral-400'
          }`}
        >
          <Dices className="w-4 h-4" />
          <span>Dados</span>
        </button>
      </div>
    </header>
  );
};
