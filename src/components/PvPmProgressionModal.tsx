import React from 'react';
import { Character } from '../types/rpg';
import { SYSTEM_CLASSES } from '../data/classes';
import { SYSTEM_RACES } from '../data/races';
import { SYSTEM_ORIGINS } from '../data/origins';
import {
  calculateDerivedStats,
  getPvPmProgressionTable,
} from '../utils/calculations';
import {
  Heart,
  Sparkles,
  TrendingUp,
  X,
  Shield,
  Award,
  BookOpen,
  CheckCircle2,
  RefreshCw,
  Info,
} from 'lucide-react';

interface PvPmProgressionModalProps {
  isOpen: boolean;
  onClose: () => void;
  character: Character;
  onOpenLevelUp: (targetLvl?: number) => void;
  onSyncPvPm: () => void;
}

export const PvPmProgressionModal: React.FC<PvPmProgressionModalProps> = ({
  isOpen,
  onClose,
  character,
  onOpenLevelUp,
  onSyncPvPm,
}) => {
  if (!isOpen) return null;

  const cls = SYSTEM_CLASSES.find((c) => c.id === character.classeId);
  const race = SYSTEM_RACES.find((r) => r.id === character.racaId);
  const origin = SYSTEM_ORIGINS.find((o) => o.id === character.origemId);
  const stats = calculateDerivedStats(character);
  const progressionTable = getPvPmProgressionTable(character, 20);

  const isPvOutOfSync = character.pvMax !== stats.pvSugerido;
  const isPmOutOfSync = character.pmMax !== stats.pmSugerido;
  const hasDivergence = isPvOutOfSync || isPmOutOfSync;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-neutral-900 border border-neutral-700/80 rounded-2xl shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Glow accent line */}
        <div className="h-1 bg-gradient-to-r from-rose-500 via-amber-400 to-cyan-400" />

        {/* Modal Header */}
        <div className="p-6 border-b border-neutral-800 flex items-start justify-between bg-neutral-950/50">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-br from-rose-500/20 to-cyan-500/20 border border-neutral-700 rounded-xl text-neutral-100 shadow-inner">
              <TrendingUp className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400">
                  Sistema de Desenvolvimento
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-neutral-800 text-neutral-300 font-mono">
                  {cls?.nome || 'Classe'} · Nv. {character.nivel}
                </span>
              </div>
              <h2 className="font-cinzel text-xl sm:text-2xl font-bold text-neutral-100">
                Desenvolvimento de PV (Vida) & PM (Alma)
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Quick Summary Banner */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* PV Card */}
            <div className="p-4 rounded-xl bg-neutral-950/80 border border-rose-900/50 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-rose-950/60 text-rose-400 border border-rose-800/40">
                    <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-rose-400 uppercase tracking-wider">
                      Pontos de Vida (PV)
                    </h3>
                    <p className="text-[11px] text-neutral-400">
                      Resistência física e integridade da carapaça
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="font-mono text-xl font-black text-rose-300 tabular-nums">
                    {character.pvMax} PV
                  </span>
                  <span className="block text-[10px] font-mono text-neutral-400">
                    +{cls?.pvPorNivel ?? 6} por nível
                  </span>
                </div>
              </div>

              {/* Detailed Math Breakdown */}
              <div className="p-3 rounded-lg bg-neutral-900/90 border border-neutral-800 space-y-1.5 text-xs">
                <span className="text-[10px] uppercase font-bold text-neutral-400 block tracking-wider">
                  Cálculo Oficial da Ficha:
                </span>
                <div className="space-y-1 font-mono text-[11px]">
                  <div className="flex justify-between text-neutral-300">
                    <span>Base inicial da classe ({cls?.nome}):</span>
                    <span className="font-bold">{cls?.pvInicial ?? 14} PV</span>
                  </div>
                  <div className="flex justify-between text-neutral-300">
                    <span>Modificador de Constituição:</span>
                    <span className="font-bold">
                      {stats.atributos.constituicao >= 0
                        ? `+${stats.atributos.constituicao}`
                        : stats.atributos.constituicao} PV
                    </span>
                  </div>
                  <div className="flex justify-between text-neutral-300">
                    <span>
                      Ganhos de Nível ({Math.max(0, character.nivel - 1)} nvs extras × {cls?.pvPorNivel ?? 6}):
                    </span>
                    <span className="font-bold text-rose-400">
                      +{Math.max(0, character.nivel - 1) * (cls?.pvPorNivel ?? 6)} PV
                    </span>
                  </div>
                  {stats.pvPmDetails.originPvBonus > 0 && (
                    <div className="flex justify-between text-emerald-400">
                      <span>Bônus de Origem ({origin?.nome}):</span>
                      <span className="font-bold">+{stats.pvPmDetails.originPvBonus} PV</span>
                    </div>
                  )}
                  <div className="pt-1 border-t border-neutral-800 flex justify-between font-bold text-rose-300">
                    <span>Total Sugerido pela Regra:</span>
                    <span>{stats.pvSugerido} PV</span>
                  </div>
                </div>
              </div>
            </div>

            {/* PM Card */}
            <div className="p-4 rounded-xl bg-neutral-950/80 border border-cyan-900/50 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-cyan-950/60 text-cyan-400 border border-cyan-800/40">
                    <Sparkles className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
                      Pontos de Alma / Mana (PM)
                    </h3>
                    <p className="text-[11px] text-neutral-400">
                      Canalização mágica e feitiços arcanos
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="font-mono text-xl font-black text-cyan-300 tabular-nums">
                    {character.pmMax} PM
                  </span>
                  <span className="block text-[10px] font-mono text-neutral-400">
                    +{cls?.pmPorNivel ?? 3} por nível
                  </span>
                </div>
              </div>

              {/* Detailed Math Breakdown */}
              <div className="p-3 rounded-lg bg-neutral-900/90 border border-neutral-800 space-y-1.5 text-xs">
                <span className="text-[10px] uppercase font-bold text-neutral-400 block tracking-wider">
                  Cálculo Oficial da Ficha:
                </span>
                <div className="space-y-1 font-mono text-[11px]">
                  <div className="flex justify-between text-neutral-300">
                    <span>Base inicial da classe ({cls?.nome}):</span>
                    <span className="font-bold">{cls?.pmInicial ?? 6} PM</span>
                  </div>
                  <div className="flex justify-between text-neutral-300">
                    <span>
                      Ganhos de Nível ({Math.max(0, character.nivel - 1)} nvs extras × {cls?.pmPorNivel ?? 3}):
                    </span>
                    <span className="font-bold text-cyan-400">
                      +{Math.max(0, character.nivel - 1) * (cls?.pmPorNivel ?? 3)} PM
                    </span>
                  </div>
                  {stats.pvPmDetails.racePmBonus > 0 && (
                    <div className="flex justify-between text-emerald-400">
                      <span>Bônus de Raça ({race?.nome}):</span>
                      <span className="font-bold">+{stats.pvPmDetails.racePmBonus} PM</span>
                    </div>
                  )}
                  <div className="pt-1 border-t border-neutral-800 flex justify-between font-bold text-cyan-300">
                    <span>Total Sugerido pela Regra:</span>
                    <span>{stats.pmSugerido} PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sync Alert if divergence exists */}
          {hasDivergence && (
            <div className="p-3.5 rounded-xl bg-amber-950/40 border border-amber-500/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2.5 text-amber-200">
                <Info className="w-5 h-5 text-amber-400 shrink-0" />
                <span>
                  O PV ou PM atual da ficha ({character.pvMax} PV / {character.pmMax} PM) está diferente do padrão calculado para o Nível {character.nivel} ({stats.pvSugerido} PV / {stats.pmSugerido} PM).
                </span>
              </div>
              <button
                type="button"
                onClick={onSyncPvPm}
                className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer shrink-0 transition-colors shadow-sm"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Sincronizar com Regra</span>
              </button>
            </div>
          )}

          {/* Progression Table 1 to 20 */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="text-xs font-bold text-neutral-200 uppercase tracking-wider flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-amber-400" />
                <span>Tabela Completa de Desenvolvimento por Nível (1 ao 20)</span>
              </h3>
              <span className="text-[11px] text-neutral-400">
                Classe atual: <strong className="text-cyan-400">{cls?.nome}</strong> ({cls?.perfilPvPm})
              </span>
            </div>

            <div className="rounded-xl border border-neutral-800 overflow-hidden bg-neutral-950/60">
              <div className="overflow-x-auto max-h-80">
                <table className="w-full text-left text-xs">
                  <thead className="bg-neutral-900 text-neutral-400 font-mono text-[11px] uppercase tracking-wider sticky top-0 z-10 border-b border-neutral-800">
                    <tr>
                      <th className="py-2.5 px-3">Nível</th>
                      <th className="py-2.5 px-3 text-rose-400">PV Máximo</th>
                      <th className="py-2.5 px-3 text-cyan-400">PM Máximo</th>
                      <th className="py-2.5 px-3 text-amber-400">Perícias Classe (T20)</th>
                      <th className="py-2.5 px-3 text-indigo-400">Capacidade Grimório</th>
                      <th className="py-2.5 px-3">Destaque de Nível</th>
                      <th className="py-2.5 px-3 text-right">Ação</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-800/60 font-mono">
                    {progressionTable.map((step) => {
                      const isCurrent = step.isCurrent;
                      return (
                        <tr
                          key={step.nivel}
                          className={`transition-colors ${
                            isCurrent
                              ? 'bg-amber-500/15 border-y-2 border-amber-500/60 font-semibold'
                              : 'hover:bg-neutral-900/60'
                          }`}
                        >
                          {/* Level */}
                          <td className="py-2.5 px-3 whitespace-nowrap">
                            <div className="flex items-center gap-2">
                              <span className={`font-bold ${isCurrent ? 'text-amber-300 text-sm' : 'text-neutral-300'}`}>
                                Nv. {step.nivel}
                              </span>
                              {isCurrent && (
                                <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-500 text-neutral-950 font-bold uppercase tracking-wider">
                                  Atual
                                </span>
                              )}
                            </div>
                          </td>

                          {/* PV */}
                          <td className="py-2.5 px-3 whitespace-nowrap">
                            <span className="text-rose-300 font-bold">{step.pv} PV</span>
                            {step.nivel > 1 && (
                              <span className="text-[10px] text-neutral-500 ml-1">
                                (+{step.deltaPv})
                              </span>
                            )}
                          </td>

                          {/* PM */}
                          <td className="py-2.5 px-3 whitespace-nowrap">
                            <span className="text-cyan-300 font-bold">{step.pm} PM</span>
                            {step.nivel > 1 && (
                              <span className="text-[10px] text-neutral-500 ml-1">
                                (+{step.deltaPm})
                              </span>
                            )}
                          </td>

                          {/* Class Skill Points */}
                          <td className="py-2.5 px-3 whitespace-nowrap text-amber-300">
                            {step.pontosPericiaClasse} pontos
                          </td>

                          {/* Class Abilities slots */}
                          <td className="py-2.5 px-3 whitespace-nowrap text-indigo-300">
                            Até {step.limiteHabilidadesClasse} hab.
                          </td>

                          {/* Milestones */}
                          <td className="py-2.5 px-3 whitespace-nowrap text-neutral-300 font-sans text-[11px]">
                            {step.marco ? (
                              <span
                                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                  step.marco.includes('Ponto de Perícia')
                                    ? 'bg-amber-950/80 text-amber-300 border border-amber-800'
                                    : 'bg-neutral-800 text-neutral-300 border border-neutral-700'
                                }`}
                              >
                                {step.marco}
                              </span>
                            ) : (
                              <span className="text-neutral-600">—</span>
                            )}
                          </td>

                          {/* Action Button */}
                          <td className="py-2.5 px-3 text-right whitespace-nowrap">
                            {step.nivel !== character.nivel && (
                              <button
                                type="button"
                                onClick={() => {
                                  onClose();
                                  onOpenLevelUp(step.nivel);
                                }}
                                className="px-2 py-1 bg-neutral-800 hover:bg-amber-500 hover:text-neutral-950 text-neutral-300 text-[10px] font-bold rounded transition-colors cursor-pointer"
                              >
                                {step.nivel > character.nivel ? `Subir p/ ${step.nivel}` : `Ir p/ ${step.nivel}`}
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-6 border-t border-neutral-800 bg-neutral-950/50 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-neutral-400">
            Regra T20: Cada nível concede progressão de PV e PM fixa pela classe.
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-750 text-neutral-300 text-xs font-semibold transition-colors cursor-pointer"
            >
              Fechar
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenLevelUp(Math.min(20, character.nivel + 1));
              }}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-neutral-950 font-bold text-xs shadow-md shadow-amber-950/40 flex items-center gap-1.5 transition-all hover:scale-105 cursor-pointer border border-amber-300/40"
            >
              <TrendingUp className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Upar para Nível {Math.min(20, character.nivel + 1)}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
