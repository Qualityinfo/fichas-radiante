import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Character, RollResult } from './types/rpg';
import {
  getStoredCharacters,
  saveCharacter,
  deleteCharacter,
  duplicateCharacter,
  getActiveCharacterId,
  setActiveCharacterId,
} from './utils/storage';
import { Navbar } from './components/Navbar';
import { CharacterList } from './components/CharacterList';
import { CharacterSheet } from './components/CharacterSheet';
import { CharacterWizard } from './components/CharacterWizard';
import { CompendiumView } from './components/CompendiumView';
import { DiceDrawer } from './components/DiceDrawer';
import { ShopModal } from './components/ShopModal';
import { OfflineIndicator } from './components/OfflineIndicator';
import { Dices, Sparkles, AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

interface AppToast {
  id: number;
  type: 'success' | 'error' | 'info';
  message: string;
}

export default function App() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [currentTab, setCurrentTab] = useState<'fichas' | 'ficha-ativa' | 'criador' | 'compendio' | 'dados'>('fichas');
  const [isEditingInWizard, setIsEditingInWizard] = useState(false);
  const [isDiceDrawerOpen, setIsDiceDrawerOpen] = useState(false);
  const [isShopOpen, setIsShopOpen] = useState(false);
  const [rollHistory, setRollHistory] = useState<RollResult[]>([]);
  const [lastRollToast, setLastRollToast] = useState<RollResult | null>(null);
  const [appToast, setAppToast] = useState<AppToast | null>(null);

  const showAppToast = (message: string, type: AppToast['type'] = 'info') => {
    const id = Date.now();
    setAppToast({ id, type, message });
    setTimeout(() => {
      setAppToast((current) => (current?.id === id ? null : current));
    }, 4000);
  };

  // Load characters on mount
  useEffect(() => {
    const list = getStoredCharacters();
    setCharacters(list);
    const savedActiveId = getActiveCharacterId();
    if (savedActiveId && list.some((c) => c.id === savedActiveId)) {
      setActiveId(savedActiveId);
    } else if (list.length > 0) {
      setActiveId(list[0].id);
      setActiveCharacterId(list[0].id);
    }
  }, []);

  const activeCharacter = characters.find((c) => c.id === activeId) || null;

  const handleSelectCharacter = (id: string) => {
    setActiveId(id);
    setActiveCharacterId(id);
    setCurrentTab('ficha-ativa');
  };

  const handleSaveCharacter = (char: Character) => {
    const updated = saveCharacter(char);
    setCharacters(updated);
    setActiveId(char.id);
    setActiveCharacterId(char.id);
    setIsEditingInWizard(false);
    setCurrentTab('ficha-ativa');
  };

  const handleDeleteCharacter = (id: string) => {
    const target = characters.find((c) => c.id === id);
    const updated = deleteCharacter(id);
    setCharacters(updated);
    if (activeId === id) {
      const nextId = updated.length > 0 ? updated[0].id : null;
      setActiveId(nextId);
      if (nextId) setActiveCharacterId(nextId);
      setCurrentTab('fichas');
    }
    if (target) {
      showAppToast(`Ficha "${target.nome}" excluída.`, 'info');
    }
  };

  const handleDuplicateCharacter = (id: string) => {
    const copy = duplicateCharacter(id);
    if (copy) {
      const updated = getStoredCharacters();
      setCharacters(updated);
      showAppToast(`Ficha duplicada como "${copy.nome}".`, 'success');
    }
  };

  const handleImportCharacter = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target?.result as string);
        if (parsed && parsed.nome) {
          const importedChar: Character = {
            ...parsed,
            id: `char-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
            atualizadoEm: Date.now(),
          };
          const updated = saveCharacter(importedChar);
          setCharacters(updated);
          setActiveId(importedChar.id);
          setActiveCharacterId(importedChar.id);
          setCurrentTab('ficha-ativa');
          showAppToast(`Ficha "${importedChar.nome}" importada com sucesso!`, 'success');
        } else {
          showAppToast('Arquivo JSON inválido para ficha de personagem.', 'error');
        }
      } catch {
        showAppToast('Erro ao processar o arquivo JSON. Verifique o formato.', 'error');
      }
    };
    reader.readAsText(file);
  };

  const handleNewRoll = (roll: RollResult) => {
    setRollHistory((prev) => [roll, ...prev.slice(0, 49)]);
    setLastRollToast(roll);
    setTimeout(() => {
      setLastRollToast((current) => (current?.id === roll.id ? null : current));
    }, 4500);
  };

  return (
    <div className="min-h-screen text-slate-100 flex flex-col font-sans selection:bg-sky-400/30 selection:text-sky-100">
      {/* Top Navbar */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={(tab) => {
          if (tab === 'dados') {
            setIsDiceDrawerOpen(true);
          } else {
            setCurrentTab(tab);
          }
        }}
        activeCharacterName={activeCharacter?.nome}
        hasActiveCharacter={!!activeCharacter}
        onNewCharacter={() => {
          setIsEditingInWizard(false);
          setCurrentTab('criador');
        }}
        onOpenShop={() => setIsShopOpen(true)}
      />

      {/* Main Content View Switcher */}
      <main className="flex-1 pb-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentTab}-${isEditingInWizard ? 'edit' : 'view'}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
          >
            {currentTab === 'fichas' && (
              <CharacterList
                characters={characters}
                onSelectCharacter={handleSelectCharacter}
                onDuplicateCharacter={handleDuplicateCharacter}
                onDeleteCharacter={handleDeleteCharacter}
                onImportCharacter={handleImportCharacter}
                onNewCharacter={() => {
                  setIsEditingInWizard(false);
                  setCurrentTab('criador');
                }}
              />
            )}

            {currentTab === 'ficha-ativa' && (
              activeCharacter ? (
                isEditingInWizard ? (
                  <CharacterWizard
                    initialCharacter={activeCharacter}
                    onSave={handleSaveCharacter}
                    onCancel={() => setIsEditingInWizard(false)}
                  />
                ) : (
                  <CharacterSheet
                    character={activeCharacter}
                    onUpdateCharacter={(updated) => {
                      const list = saveCharacter(updated);
                      setCharacters(list);
                    }}
                    onNewRoll={handleNewRoll}
                    onEditInWizard={() => setIsEditingInWizard(true)}
                    onOpenDiceDrawer={() => setIsDiceDrawerOpen(true)}
                  />
                )
              ) : (
                <div className="max-w-md mx-auto py-20 px-4 text-center space-y-4">
                  <div className="hk-panel rounded-2xl p-8 space-y-4">
                    <p className="text-slate-400 text-sm">Nenhuma ficha ativa selecionada.</p>
                    <button
                      onClick={() => setCurrentTab('fichas')}
                      className="px-4 py-2.5 bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold rounded-xl text-sm cursor-pointer transition-colors hk-soul-glow"
                    >
                      Ver Lista de Fichas
                    </button>
                  </div>
                </div>
              )
            )}

            {currentTab === 'criador' && (
              <CharacterWizard
                initialCharacter={null}
                onSave={handleSaveCharacter}
                onCancel={() => setCurrentTab('fichas')}
              />
            )}

            {currentTab === 'compendio' && <CompendiumView />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Floating Dice Drawer */}
      <DiceDrawer
        isOpen={isDiceDrawerOpen}
        onClose={() => setIsDiceDrawerOpen(false)}
        rollHistory={rollHistory}
        onClearHistory={() => setRollHistory([])}
        onNewRoll={handleNewRoll}
      />

      {/* Floating Quick Dice Button (always accessible at table) */}
      <button
        onClick={() => setIsDiceDrawerOpen(!isDiceDrawerOpen)}
        className="fixed bottom-5 right-5 z-40 p-3.5 bg-[#0d1526]/95 hover:bg-[#142038] text-sky-300 rounded-2xl border border-sky-400/35 shadow-2xl backdrop-blur-md cursor-pointer transition-all duration-200 hover:scale-105 hover:border-sky-300/60 hk-soul-glow group"
        title="Abrir Rolador de Dados"
        aria-label="Abrir Rolador de Dados"
      >
        <Dices className="w-6 h-6 stroke-[2.2] group-hover:rotate-12 transition-transform" />
        {rollHistory.length > 0 && (
          <span className="absolute -top-1.5 -right-1.5 bg-sky-400 text-slate-950 font-mono text-[10px] font-extrabold min-w-[20px] h-5 px-1 rounded-full flex items-center justify-center border-2 border-[#060911] shadow-sm">
            {rollHistory.length > 99 ? '99+' : rollHistory.length}
          </span>
        )}
      </button>

      {/* App Feedback Toast (replaces alert() and gives gentle status updates) */}
      <AnimatePresence>
        {appToast && (
          <motion.div
            key={appToast.id}
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className={`fixed top-20 right-4 sm:right-6 z-50 max-w-sm px-4 py-3 rounded-xl border shadow-2xl backdrop-blur-md flex items-center gap-3 text-xs font-medium ${
              appToast.type === 'error'
                ? 'bg-rose-950/95 border-rose-500/50 text-rose-100'
                : appToast.type === 'success'
                ? 'bg-emerald-950/95 border-emerald-500/45 text-emerald-100'
                : 'bg-[#0e1729]/95 border-sky-500/40 text-slate-100'
            }`}
          >
            {appToast.type === 'error' ? (
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            ) : appToast.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            ) : (
              <Info className="w-4 h-4 text-sky-400 shrink-0" />
            )}
            <span className="flex-1 leading-snug">{appToast.message}</span>
            <button
              onClick={() => setAppToast(null)}
              className="text-slate-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Fechar aviso"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Elegant Roll Toast Notification */}
      <AnimatePresence>
        {lastRollToast && !isDiceDrawerOpen && (
          <motion.div
            key={lastRollToast.id}
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            onClick={() => setIsDiceDrawerOpen(true)}
            className={`fixed bottom-22 right-5 z-40 px-4 py-3 rounded-2xl border shadow-2xl backdrop-blur-xl cursor-pointer max-w-xs transition-colors ${
              lastRollToast.critico
                ? 'bg-amber-950/95 border-amber-400/70 text-amber-100 hk-geo-glow'
                : lastRollToast.desastre
                ? 'bg-rose-950/95 border-rose-500/70 text-rose-100'
                : 'bg-[#0e1729]/95 border-sky-400/40 text-slate-100 hk-soul-glow'
            }`}
          >
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  {lastRollToast.critico && <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                  <span className="text-xs font-semibold truncate block">{lastRollToast.rotulo}</span>
                </div>
                <span className="text-[10px] font-mono text-slate-400 block mt-0.5">
                  {lastRollToast.critico ? 'Crítico Natural!' : lastRollToast.desastre ? 'Desastre Natural!' : 'Toque para ver histórico'}
                </span>
              </div>
              <span className="font-mono text-xl font-extrabold tabular-nums shrink-0">
                {lastRollToast.total}
              </span>
            </div>
            {lastRollToast.detalheDano && (
              <div className="text-[11px] font-mono text-rose-300 pt-1.5 mt-1.5 border-t border-white/10 flex items-center justify-between">
                <span>Dano ({lastRollToast.detalheDano.formulaDano})</span>
                <span className="font-bold">{lastRollToast.detalheDano.totalDano}</span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="border-t border-slate-800/70 py-6 text-center text-xs text-slate-500 bg-[#050810]/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="font-cinzel text-slate-400 tracking-wide">
            Fichas de Hallownest · Inspirado em Hollow Knight & Silksong
          </span>
          <span className="text-slate-600 font-mono text-[11px]">
            17 Raças · 18 Origens · 10 Classes · Devoção a 7 Divindades · Grimório Completo
          </span>
        </div>
      </footer>

      {/* Global Shop Modal (Sly's Shop) */}
      <ShopModal
        isOpen={isShopOpen}
        onClose={() => setIsShopOpen(false)}
        character={activeCharacter}
        allCharacters={characters}
        onSelectCharacter={(char) => handleSelectCharacter(char.id)}
        onUpdateCharacter={handleSaveCharacter}
      />

      {/* Offline connectivity indicator */}
      <OfflineIndicator />
    </div>
  );
}
