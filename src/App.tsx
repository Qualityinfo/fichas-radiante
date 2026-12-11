import React, { useState, useEffect } from 'react';
import { Character, RollResult } from './types/rpg';
import {
  getStoredCharacters,
  saveCharacter,
  deleteCharacter,
  duplicateCharacter,
  getActiveCharacterId,
  setActiveCharacterId,
  saveStoredCharacters,
} from './utils/storage';
import { Navbar } from './components/Navbar';
import { CharacterList } from './components/CharacterList';
import { CharacterSheet } from './components/CharacterSheet';
import { CharacterWizard } from './components/CharacterWizard';
import { CompendiumView } from './components/CompendiumView';
import { DiceDrawer } from './components/DiceDrawer';
import { ShopModal } from './components/ShopModal';
import { OfflineIndicator } from './components/OfflineIndicator';
import { Dices, Sparkles } from 'lucide-react';

export default function App() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [currentTab, setCurrentTab] = useState<'fichas' | 'ficha-ativa' | 'criador' | 'compendio' | 'dados'>('fichas');
  const [isEditingInWizard, setIsEditingInWizard] = useState(false);
  const [isDiceDrawerOpen, setIsDiceDrawerOpen] = useState(false);
  const [isShopOpen, setIsShopOpen] = useState(false);
  const [rollHistory, setRollHistory] = useState<RollResult[]>([]);
  const [lastRollToast, setLastRollToast] = useState<RollResult | null>(null);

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
    const updated = deleteCharacter(id);
    setCharacters(updated);
    if (activeId === id) {
      const nextId = updated.length > 0 ? updated[0].id : null;
      setActiveId(nextId);
      if (nextId) setActiveCharacterId(nextId);
      setCurrentTab('fichas');
    }
  };

  const handleDuplicateCharacter = (id: string) => {
    const copy = duplicateCharacter(id);
    if (copy) {
      const updated = getStoredCharacters();
      setCharacters(updated);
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
        } else {
          alert('Arquivo JSON inválido para ficha de personagem.');
        }
      } catch {
        alert('Erro ao processar arquivo JSON.');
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
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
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
      <main className="flex-1 pb-16">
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
            <div className="max-w-md mx-auto py-16 text-center space-y-4">
              <p className="text-neutral-400 text-sm">Nenhuma ficha ativa selecionada.</p>
              <button
                onClick={() => setCurrentTab('fichas')}
                className="px-4 py-2 bg-cyan-400 text-neutral-950 font-bold rounded-lg text-sm cursor-pointer"
              >
                Ver Lista de Fichas
              </button>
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
        className="fixed bottom-5 right-5 z-40 p-3.5 bg-neutral-900/90 hover:bg-neutral-800 text-cyan-300 rounded-full border border-cyan-500/40 shadow-xl backdrop-blur-md cursor-pointer transition-transform hover:scale-105 group"
        title="Abrir Rolador de Dados"
      >
        <Dices className="w-6 h-6 stroke-[2.2] group-hover:rotate-12 transition-transform" />
        {rollHistory.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-cyan-400 text-neutral-950 font-mono text-[10px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center border-2 border-neutral-950">
            {rollHistory.length > 99 ? '99+' : rollHistory.length}
          </span>
        )}
      </button>

      {/* Toast Notification of Last Roll */}
      {lastRollToast && !isDiceDrawerOpen && (
        <div
          onClick={() => setIsDiceDrawerOpen(true)}
          className={`fixed bottom-20 right-5 z-40 p-3.5 rounded-xl border shadow-2xl backdrop-blur-md cursor-pointer max-w-xs transition-all animate-bounce ${
            lastRollToast.critico
              ? 'bg-amber-950/90 border-amber-500 text-amber-200'
              : lastRollToast.desastre
              ? 'bg-rose-950/90 border-rose-500 text-rose-200'
              : 'bg-neutral-900/95 border-neutral-700 text-neutral-100'
          }`}
        >
          <div className="flex items-center justify-between gap-3 text-xs">
            <span className="font-semibold truncate">{lastRollToast.rotulo}</span>
            <span className="font-mono text-base font-bold tabular-nums">
              = {lastRollToast.total}
            </span>
          </div>
          {lastRollToast.detalheDano && (
            <div className="text-[11px] font-mono text-rose-400 pt-0.5">
              Dano: {lastRollToast.detalheDano.totalDano} ({lastRollToast.detalheDano.formulaDano})
            </div>
          )}
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-neutral-900 py-6 text-center text-xs text-neutral-500 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>Fichas de Hallownest · Inspirado em Hollow Knight & Silksong</span>
          <span className="text-neutral-600 font-mono text-[11px]">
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
