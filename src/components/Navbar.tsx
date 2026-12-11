import React from 'react';
import { Shield, BookOpen, Dices, Plus, User, Layers, ShoppingBag } from 'lucide-react';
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
    <header className="sticky top-0 z-40 hk-glass border-b border-slate-800/80 shadow-lg shadow-black/30">
      {/* Subtle atmospheric Soul hairline */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-sky-400/35 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Brand Wordmark */}
        <button
          onClick={() => setCurrentTab('fichas')}
          className="text-left group flex items-center gap-2.5 transition-opacity hover:opacity-95 cursor-pointer shrink-0"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-950/90 to-slate-900 border border-sky-400/35 flex items-center justify-center text-sky-300 shadow-md shadow-sky-950/50 group-hover:border-sky-300/60 group-hover:shadow-sky-400/20 transition-all">
            <Shield className="w-4 h-4" />
          </div>
          <div className="leading-tight">
            <span className="font-cinzel text-base sm:text-xl font-bold tracking-wide text-slate-100 group-hover:text-sky-100 transition-colors hk-text-soul block">
              Fichas de Hallownest
            </span>
            <span className="hidden sm:block text-[10px] uppercase tracking-[0.18em] text-slate-500 font-medium">
              RPG Hollow Knight & Silksong
            </span>
          </div>
        </button>

        {/* Zone 2: Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1.5 text-sm font-medium text-slate-400 bg-slate-900/60 p-1 rounded-xl border border-slate-800/80">
          <button
            onClick={() => setCurrentTab('fichas')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
              currentTab === 'fichas'
                ? 'bg-slate-800/95 text-slate-100 shadow-sm border border-slate-700/70'
                : 'hover:text-slate-200 hover:bg-slate-800/40 border border-transparent'
            }`}
          >
            <Layers className="w-4 h-4 text-slate-400" />
            <span>Minhas Fichas</span>
          </button>

          {hasActiveCharacter && (
            <button
              onClick={() => setCurrentTab('ficha-ativa')}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 max-w-[200px] truncate ${
                currentTab === 'ficha-ativa'
                  ? 'bg-sky-950/80 text-sky-200 border border-sky-400/40 shadow-sm shadow-sky-950/50'
                  : 'hover:text-slate-200 hover:bg-slate-800/40 border border-transparent'
              }`}
            >
              <User className="w-4 h-4 text-sky-400 shrink-0" />
              <span className="truncate">{activeCharacterName || 'Ficha Aberta'}</span>
            </button>
          )}

          <button
            onClick={() => setCurrentTab('compendio')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
              currentTab === 'compendio'
                ? 'bg-slate-800/95 text-slate-100 shadow-sm border border-slate-700/70'
                : 'hover:text-slate-200 hover:bg-slate-800/40 border border-transparent'
            }`}
          >
            <BookOpen className="w-4 h-4 text-amber-400/85" />
            <span>Compêndio</span>
          </button>

          {onOpenShop && (
            <button
              onClick={onOpenShop}
              className="px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 text-amber-300 hover:text-amber-200 hover:bg-amber-950/50 border border-amber-500/25 hover:border-amber-400/45"
            >
              <ShoppingBag className="w-4 h-4 text-amber-400" />
              <span>Loja de Sly</span>
            </button>
          )}

          <button
            onClick={() => setCurrentTab('dados')}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
              currentTab === 'dados'
                ? 'bg-slate-800/95 text-slate-100 shadow-sm border border-slate-700/70'
                : 'hover:text-slate-200 hover:bg-slate-800/40 border border-transparent'
            }`}
          >
            <Dices className="w-4 h-4 text-sky-400/85" />
            <span>Dados</span>
          </button>
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <PWAInstallButton />
          <button
            onClick={onNewCharacter}
            className="px-3.5 py-2 text-xs sm:text-sm text-slate-950 bg-gradient-to-r from-sky-300 to-cyan-400 hover:from-sky-200 hover:to-cyan-300 rounded-xl transition-all flex items-center gap-1.5 font-bold shadow-md shadow-sky-950/50 hover:scale-[1.02] cursor-pointer whitespace-nowrap"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span className="hidden sm:inline">Nova Ficha</span>
            <span className="sm:hidden">Criar</span>
          </button>
        </div>
      </div>

      {/* Complete Mobile Navigation Bar (including Loja de Sly) */}
      <nav className="md:hidden flex items-center justify-around border-t border-slate-800/70 bg-[#070b15]/95 py-1.5 px-1.5 text-[11px]">
        <button
          onClick={() => setCurrentTab('fichas')}
          className={`flex flex-col items-center gap-0.5 py-1.5 px-2.5 rounded-xl transition-colors cursor-pointer ${
            currentTab === 'fichas'
              ? 'text-sky-300 bg-sky-950/60 font-semibold'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Fichas</span>
        </button>

        {hasActiveCharacter && (
          <button
            onClick={() => setCurrentTab('ficha-ativa')}
            className={`flex flex-col items-center gap-0.5 py-1.5 px-2.5 rounded-xl transition-colors cursor-pointer max-w-[84px] ${
              currentTab === 'ficha-ativa'
                ? 'text-sky-300 bg-sky-950/60 font-semibold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <User className="w-4 h-4" />
            <span className="truncate w-full text-center">Ficha</span>
          </button>
        )}

        <button
          onClick={() => setCurrentTab('compendio')}
          className={`flex flex-col items-center gap-0.5 py-1.5 px-2.5 rounded-xl transition-colors cursor-pointer ${
            currentTab === 'compendio'
              ? 'text-amber-300 bg-amber-950/50 font-semibold'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Compêndio</span>
        </button>

        {onOpenShop && (
          <button
            onClick={onOpenShop}
            className="flex flex-col items-center gap-0.5 py-1.5 px-2.5 rounded-xl transition-colors cursor-pointer text-amber-400/90 hover:text-amber-300 hover:bg-amber-950/40"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Loja</span>
          </button>
        )}

        <button
          onClick={() => setCurrentTab('dados')}
          className={`flex flex-col items-center gap-0.5 py-1.5 px-2.5 rounded-xl transition-colors cursor-pointer ${
            currentTab === 'dados'
              ? 'text-sky-300 bg-sky-950/60 font-semibold'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Dices className="w-4 h-4" />
          <span>Dados</span>
        </button>
      </nav>
    </header>
  );
};
