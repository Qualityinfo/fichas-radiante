import React, { useState } from 'react';
import { Character } from '../types/rpg';
import { SYSTEM_RACES } from '../data/races';
import { SYSTEM_ORIGINS } from '../data/origins';
import { SYSTEM_CLASSES } from '../data/classes';
import { calculateEffectiveAttributes, calculateDerivedStats } from '../utils/calculations';
import { exportCharacterAsJson } from '../utils/storage';
import { Plus, Upload, Copy, Trash2, ArrowUpRight, Heart, Sparkles, Shield, Search } from 'lucide-react';

interface CharacterListProps {
  characters: Character[];
  onSelectCharacter: (id: string) => void;
  onDuplicateCharacter: (id: string) => void;
  onDeleteCharacter: (id: string) => void;
  onImportCharacter: (file: File) => void;
  onNewCharacter: () => void;
}

export const CharacterList: React.FC<CharacterListProps> = ({
  characters,
  onSelectCharacter,
  onDuplicateCharacter,
  onDeleteCharacter,
  onImportCharacter,
  onNewCharacter,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = characters.filter((c) => {
    const s = searchTerm.toLowerCase();
    const race = SYSTEM_RACES.find((r) => r.id === c.racaId)?.nome.toLowerCase() || '';
    const origin = SYSTEM_ORIGINS.find((o) => o.id === c.origemId)?.nome.toLowerCase() || '';
    const cls = SYSTEM_CLASSES.find((cl) => cl.id === c.classeId)?.nome.toLowerCase() || '';
    return (
      c.nome.toLowerCase().includes(s) ||
      c.jogador.toLowerCase().includes(s) ||
      race.includes(s) ||
      origin.includes(s) ||
      cls.includes(s)
    );
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImportCharacter(file);
      e.target.value = '';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Hero Banner Area */}
      <div className="relative rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-900 shadow-xl">
        <div className="absolute inset-0">
          <img
            src="/src/assets/images/hk_rpg_hero_banner_1790186551205.jpg"
            alt="Reino de Hallownest e Pharloom"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/80 to-transparent" />
        </div>

        <div className="relative p-6 sm:p-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-cyan-400 uppercase">
            <span>Sistema RPG Hollow Knight & Silksong</span>
            <span aria-hidden="true">·</span>
            <span>Versão Fichas de Nimb</span>
          </div>

          <h1 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-100 tracking-tight leading-tight">
            Forje seu Receptáculo nas Profundezas
          </h1>

          <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
            Gerencie personagens completos com cálculo automático de atributos, 18 raças biológicas, 13 origens ancestrais, 8 divindades maiores com devoção e todos os 10 movesets com mais de 200 habilidades e magias fiéis ao sistema.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={onNewCharacter}
              className="px-5 py-2.5 bg-cyan-400 hover:bg-cyan-300 text-neutral-950 font-bold rounded-lg transition-colors flex items-center gap-2 cursor-pointer shadow-md shadow-cyan-950/30"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>Criar Nova Ficha</span>
            </button>

            <label className="px-4 py-2.5 bg-neutral-800/80 hover:bg-neutral-800 text-neutral-200 font-medium rounded-lg border border-neutral-700/60 transition-colors flex items-center gap-2 cursor-pointer">
              <Upload className="w-4 h-4 text-neutral-400" />
              <span>Importar JSON</span>
              <input
                type="file"
                accept=".json"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>
      </div>

      {/* Control bar: search and character counter */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <h2 className="font-cinzel text-xl font-bold text-neutral-200">
            Fichas Criadas
          </h2>
          <span className="text-xs font-medium text-neutral-400 bg-neutral-900 border border-neutral-800 px-2.5 py-0.5 rounded-md tabular-nums">
            {characters.length} {characters.length === 1 ? 'personagem' : 'personagens'}
          </span>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
          <input
            type="text"
            placeholder="Buscar por nome, classe, raça..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-neutral-900 border border-neutral-800 text-neutral-200 pl-9 pr-4 py-2 rounded-lg text-sm placeholder:text-neutral-500 focus:outline-none focus:border-cyan-500/60"
          />
        </div>
      </div>

      {/* Character Cards Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-neutral-800 p-12 text-center space-y-3 bg-neutral-900/30">
          <p className="text-neutral-400 text-sm">Nenhum personagem encontrado com este filtro.</p>
          <button
            onClick={onNewCharacter}
            className="text-cyan-400 text-sm hover:underline cursor-pointer inline-flex items-center gap-1"
          >
            <Plus className="w-4 h-4" />
            <span>Criar novo personagem agora</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((char) => {
            const race = SYSTEM_RACES.find((r) => r.id === char.racaId);
            const origin = SYSTEM_ORIGINS.find((o) => o.id === char.origemId);
            const cls = SYSTEM_CLASSES.find((c) => c.id === char.classeId);
            const effectiveAttrs = calculateEffectiveAttributes(char);
            const stats = calculateDerivedStats(char);

            return (
              <div
                key={char.id}
                className="group rounded-xl border border-neutral-800/90 bg-neutral-900/70 hover:bg-neutral-900 transition-all duration-200 overflow-hidden flex flex-col justify-between hover:border-neutral-700 shadow-md"
              >
                {/* Header card */}
                <div>
                  <div className="p-5 pb-4 flex items-start gap-4">
                    {/* Avatar */}
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-neutral-800 border border-neutral-700 shrink-0">
                      {char.avatarUrl ? (
                        <img
                          src={char.avatarUrl}
                          alt={char.nome}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-neutral-500">
                          <Shield className="w-8 h-8" />
                        </div>
                      )}
                      <div className="absolute bottom-0 right-0 bg-neutral-950/90 text-cyan-300 px-1.5 py-0.5 text-[10px] font-bold font-mono border-tl border-neutral-800">
                        Nv.{char.nivel}
                      </div>
                    </div>

                    {/* Basic details */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-cinzel text-lg font-bold text-neutral-100 truncate group-hover:text-cyan-300 transition-colors">
                        {char.nome}
                      </h3>
                      <div className="flex items-center gap-1.5 text-xs text-neutral-400 truncate mt-0.5">
                        <span>{cls?.nome || 'Sem Classe'}</span>
                        <span aria-hidden="true">·</span>
                        <span>{race?.nome || 'Sem Raça'}</span>
                      </div>
                      <div className="text-xs text-neutral-500 truncate mt-0.5">
                        {origin?.nome || 'Sem Origem'}
                      </div>
                    </div>
                  </div>

                  {/* Concept quote */}
                  {char.conceito && (
                    <div className="px-5 pb-3">
                      <p className="text-xs text-neutral-400 italic line-clamp-2 bg-neutral-950/40 p-2 rounded border border-neutral-800/50">
                        "{char.conceito}"
                      </p>
                    </div>
                  )}

                  {/* Vitals summary: PV, PM, Defesa */}
                  <div className="px-5 py-3 border-t border-neutral-800/60 bg-neutral-950/30 grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="flex flex-col items-center">
                      <span className="text-[10px] text-neutral-500 uppercase flex items-center gap-1">
                        <Heart className="w-3 h-3 text-rose-500" />
                        <span>Vida (PV)</span>
                      </span>
                      <span className="font-mono font-bold text-rose-300 text-sm tabular-nums">
                        {char.pvAtual}/{char.pvMax}
                        {char.pvSangueVital > 0 && (
                          <span className="text-cyan-400 text-xs ml-1">+{char.pvSangueVital}</span>
                        )}
                      </span>
                    </div>

                    <div className="flex flex-col items-center">
                      <span className="text-[10px] text-neutral-500 uppercase flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-cyan-400" />
                        <span>Alma (PM)</span>
                      </span>
                      <span className="font-mono font-bold text-cyan-300 text-sm tabular-nums">
                        {char.pmAtual}/{char.pmMax}
                      </span>
                    </div>

                    <div className="flex flex-col items-center">
                      <span className="text-[10px] text-neutral-500 uppercase flex items-center gap-1">
                        <Shield className="w-3 h-3 text-amber-400" />
                        <span>Defesa</span>
                      </span>
                      <span className="font-mono font-bold text-amber-300 text-sm tabular-nums">
                        {stats.defesa}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card actions */}
                <div className="p-3 border-t border-neutral-800/80 bg-neutral-950/60 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onDuplicateCharacter(char.id)}
                      title="Duplicar personagem"
                      className="p-1.5 text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800 rounded transition-colors cursor-pointer"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => exportCharacterAsJson(char)}
                      title="Exportar como JSON"
                      className="p-1.5 text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800 rounded transition-colors cursor-pointer"
                    >
                      <Upload className="w-4 h-4 rotate-180" />
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Deseja realmente excluir "${char.nome}"?`)) {
                          onDeleteCharacter(char.id);
                        }
                      }}
                      title="Excluir ficha"
                      className="p-1.5 text-neutral-400 hover:text-rose-400 hover:bg-rose-950/30 rounded transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    onClick={() => onSelectCharacter(char.id)}
                    className="px-3.5 py-1.5 bg-neutral-800 hover:bg-cyan-500 hover:text-neutral-950 text-neutral-200 text-xs font-semibold rounded-md transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Abrir Ficha</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
