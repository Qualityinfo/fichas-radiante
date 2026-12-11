import React, { useState } from 'react';
import { Character } from '../types/rpg';
import { SYSTEM_RACES } from '../data/races';
import { SYSTEM_ORIGINS } from '../data/origins';
import { SYSTEM_CLASSES } from '../data/classes';
import { calculateDerivedStats } from '../utils/calculations';
import { exportCharacterAsJson } from '../utils/storage';
import { Plus, Upload, Copy, Trash2, ArrowUpRight, Heart, Sparkles, Shield, Search, X } from 'lucide-react';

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
      {/* Atmospheric Hallownest Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden border border-slate-700/50 bg-[#0b1120] shadow-2xl shadow-black/60">
        <div className="absolute inset-0">
          <img
            src="/images/hero-banner.jpg"
            alt="Reino de Hallownest e Pharloom"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-35 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#060911] via-[#060911]/88 to-[#060911]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060911]/90 via-transparent to-sky-500/5" />
        </div>

        <div className="relative p-6 sm:p-10 lg:p-12 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-950/70 border border-sky-400/30 text-[11px] font-semibold tracking-wider text-sky-300 uppercase">
            <Sparkles className="w-3 h-3 text-sky-400" />
            <span>Sistema RPG Hollow Knight & Silksong</span>
          </div>

          <h1 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-50 tracking-tight leading-[1.15] hk-text-soul">
            Forje seu Receptáculo nas Profundezas
          </h1>

          <p className="text-slate-300/90 text-sm sm:text-base leading-relaxed">
            Gerencie personagens completos com cálculo automático de atributos, 17 raças biológicas, 18 origens ancestrais, 7 divindades com devoção e todos os 10 movesets fiéis ao sistema.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={onNewCharacter}
              className="px-5 py-2.5 bg-gradient-to-r from-sky-300 to-cyan-400 hover:from-sky-200 hover:to-cyan-300 text-slate-950 font-bold rounded-xl transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-sky-950/50 hover:scale-[1.02]"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              <span>Criar Nova Ficha</span>
            </button>

            <label className="px-4 py-2.5 bg-slate-900/80 hover:bg-slate-800/90 text-slate-200 font-medium rounded-xl border border-slate-700/70 hover:border-slate-600 transition-all flex items-center gap-2 cursor-pointer backdrop-blur-sm">
              <Upload className="w-4 h-4 text-sky-400/80" />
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
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-1">
        <div className="flex items-center gap-3">
          <h2 className="font-cinzel text-xl sm:text-2xl font-bold text-slate-100 tracking-wide">
            Fichas Criadas
          </h2>
          <span className="text-xs font-mono font-semibold text-sky-300 bg-sky-950/60 border border-sky-500/30 px-2.5 py-0.5 rounded-full tabular-nums">
            {characters.length} {characters.length === 1 ? 'personagem' : 'personagens'}
          </span>
        </div>

        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Buscar por nome, classe, raça..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#0c1324]/90 border border-slate-800 text-slate-100 pl-10 pr-9 py-2.5 rounded-xl text-sm placeholder:text-slate-500 focus:outline-none focus:border-sky-400/60 focus:ring-1 focus:ring-sky-400/20 transition-all"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-200 cursor-pointer"
              aria-label="Limpar busca"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Character Cards Grid */}
      {filtered.length === 0 ? (
        <div className="hk-panel rounded-2xl border-dashed p-12 text-center space-y-3">
          <p className="text-slate-400 text-sm">Nenhum personagem encontrado com este filtro.</p>
          <button
            onClick={onNewCharacter}
            className="text-sky-400 text-sm font-semibold hover:text-sky-300 cursor-pointer inline-flex items-center gap-1.5"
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
            const cls = SYSTEM_CLASSES.find((cl) => cl.id === char.classeId);
            const stats = calculateDerivedStats(char);
            const pvPct = Math.min(100, Math.max(0, (char.pvAtual / Math.max(1, char.pvMax)) * 100));
            const pmPct = Math.min(100, Math.max(0, (char.pmAtual / Math.max(1, char.pmMax)) * 100));

            return (
              <div
                key={char.id}
                className="group hk-card rounded-2xl overflow-hidden flex flex-col justify-between hover:-translate-y-0.5"
              >
                {/* Clickable Main Body */}
                <div
                  onClick={() => onSelectCharacter(char.id)}
                  className="cursor-pointer flex-1 flex flex-col justify-between"
                >
                  <div>
                    <div className="p-5 pb-4 flex items-start gap-4">
                      {/* Avatar */}
                      <div className="relative w-16 h-16 rounded-2xl overflow-hidden bg-slate-900 border border-slate-700/80 group-hover:border-sky-400/50 transition-colors shrink-0 shadow-md">
                        {char.avatarUrl ? (
                          <img
                            src={char.avatarUrl}
                            alt={char.nome}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-slate-600">
                            <Shield className="w-8 h-8" />
                          </div>
                        )}
                        <div className="absolute bottom-0 right-0 bg-[#060911]/95 text-sky-300 px-1.5 py-0.5 text-[10px] font-bold font-mono border-t border-l border-slate-700/80 rounded-tl-md">
                          Nv.{char.nivel}
                        </div>
                      </div>

                      {/* Basic details */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-cinzel text-lg font-bold text-slate-100 truncate group-hover:text-sky-200 transition-colors">
                          {char.nome}
                        </h3>
                        <div className="flex items-center gap-1.5 text-xs text-slate-300/90 truncate mt-0.5">
                          <span className="text-sky-400/90 font-medium">{cls?.nome || 'Sem Classe'}</span>
                          <span aria-hidden="true" className="text-slate-600">·</span>
                          <span className="truncate">{race?.nome || 'Sem Raça'}</span>
                        </div>
                        <div className="text-xs text-slate-500 truncate mt-0.5">
                          {origin?.nome || 'Sem Origem'}
                        </div>
                      </div>
                    </div>

                    {/* Concept quote */}
                    {char.conceito && (
                      <div className="px-5 pb-3.5">
                        <p className="text-xs text-slate-400 italic line-clamp-2 bg-[#060911]/55 px-3 py-2 rounded-xl border border-slate-800/70">
                          "{char.conceito}"
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Vitals summary with mini bars */}
                  <div className="px-5 py-3.5 border-t border-slate-800/70 bg-[#070b15]/55 grid grid-cols-3 gap-3 text-center text-xs">
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider flex items-center gap-1">
                        <Heart className="w-3 h-3 text-rose-500" />
                        <span>Vida</span>
                      </span>
                      <span className="font-mono font-bold text-rose-300 text-sm tabular-nums">
                        {char.pvAtual}/{char.pvMax}
                        {char.pvSangueVital > 0 && (
                          <span className="text-sky-400 text-xs ml-0.5">+{char.pvSangueVital}</span>
                        )}
                      </span>
                      <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-rose-600 to-rose-400 rounded-full transition-all duration-300"
                          style={{ width: `${pvPct}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex flex-col items-center gap-1">
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-sky-400" />
                        <span>Alma</span>
                      </span>
                      <span className="font-mono font-bold text-sky-300 text-sm tabular-nums">
                        {char.pmAtual}/{char.pmMax}
                      </span>
                      <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-sky-500 to-cyan-300 rounded-full transition-all duration-300"
                          style={{ width: `${pmPct}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex flex-col items-center justify-center gap-1">
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider flex items-center gap-1">
                        <Shield className="w-3 h-3 text-amber-400" />
                        <span>Defesa</span>
                      </span>
                      <span className="font-mono font-bold text-amber-300 text-sm tabular-nums">
                        {stats.defesa}
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono">CA</span>
                    </div>
                  </div>
                </div>

                {/* Card actions */}
                <div className="px-4 py-3 border-t border-slate-800/80 bg-[#060911]/80 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onDuplicateCharacter(char.id)}
                      title="Duplicar personagem"
                      className="p-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 rounded-lg transition-colors cursor-pointer"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => exportCharacterAsJson(char)}
                      title="Exportar como JSON"
                      className="p-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 rounded-lg transition-colors cursor-pointer"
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
                      className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-950/40 rounded-lg transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    onClick={() => onSelectCharacter(char.id)}
                    className="px-3.5 py-1.5 bg-slate-800/90 hover:bg-sky-400 hover:text-slate-950 text-slate-200 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer border border-slate-700/60 hover:border-sky-300"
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
