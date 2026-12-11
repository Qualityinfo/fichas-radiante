import React, { useState } from 'react';
import { SYSTEM_RACES } from '../data/races';
import { SYSTEM_ORIGINS } from '../data/origins';
import { SYSTEM_CLASSES } from '../data/classes';
import { SYSTEM_SKILLS, SYSTEM_CONDITIONS } from '../data/skills';
import {
  SYSTEM_WEAPONS,
  SYSTEM_ARMORS,
  SYSTEM_SHIELDS,
  SYSTEM_ADVENTURE_GEAR,
  SYSTEM_CHARMS,
  SYSTEM_GEO_TIERS,
  ALL_SYSTEM_EQUIPMENT,
  WeaponDefinition,
  ArmorDefinition,
  ShieldDefinition,
  GearDefinition,
} from '../data/equipment';
import {
  Search,
  BookOpen,
  Sparkles,
  Shield,
  Swords,
  Feather,
  ChevronDown,
  ChevronUp,
  Zap,
  Filter,
  Award,
  Info,
  Coins,
  Package,
  Crosshair,
  Wrench,
  Heart,
  Flame,
  AlertTriangle,
  X,
} from 'lucide-react';
import { AttributeKey } from '../types/rpg';
import { SYSTEM_DEITIES } from '../data/devotions';

export const CompendiumView: React.FC = () => {
  const [activeSection, setActiveSection] = useState<'classes' | 'racas' | 'origens' | 'devocao' | 'arsenal' | 'habilidades' | 'regras'>('classes');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClassId, setSelectedClassId] = useState<string>('cavaleiro');
  const [selectedDeityId, setSelectedDeityId] = useState<string>('radiance');
  const [selectedCircle, setSelectedCircle] = useState<number | 'all'>('all');
  const [classSpellCircle, setClassSpellCircle] = useState<number | 'all'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [arsenalCategory, setArsenalCategory] = useState<string>('todas-armas');

  // Coleta todas as habilidades de classes, origens e dádivas de devoção para o Grimório Global
  const allAbilities = [
    ...SYSTEM_CLASSES.flatMap((c) => c.habilidades),
    ...SYSTEM_ORIGINS.flatMap((o) => o.habilidades),
    ...SYSTEM_DEITIES.flatMap((d) => d.dadivas),
  ];

  const filteredAbilities = allAbilities.filter((ab) => {
    const s = searchTerm.toLowerCase();
    const matchText = ab.nome.toLowerCase().includes(s) ||
      ab.descricao.toLowerCase().includes(s) ||
      ab.origemOuClasse.toLowerCase().includes(s) ||
      (ab.danoEfeito && ab.danoEfeito.toLowerCase().includes(s));
    
    if (selectedCircle !== 'all' && ab.circulo !== selectedCircle) {
      return false;
    }
    return matchText;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Top Header */}
      <div className="hk-panel rounded-3xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-400 uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Compêndio de Regras de Hallownest & Pharloom</span>
          </div>
          <h1 className="font-cinzel text-2xl sm:text-3xl font-bold text-slate-100 mt-1 hk-text-soul">
            Enciclopédia do Sistema
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Consulte todas as 17 Raças, 18 Origens, 10 Classes e mais de 240 habilidades e magias oficiais.
          </p>
        </div>

        {/* Section Navigation */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar p-1.5 bg-[#070b15]/90 rounded-2xl border border-slate-800/80 text-xs">
          <button
            onClick={() => setActiveSection('classes')}
            className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeSection === 'classes'
                ? 'bg-neutral-800 text-neutral-100 shadow-sm'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            <Swords className="w-3.5 h-3.5 text-rose-400" />
            <span>Classes</span>
          </button>
          <button
            onClick={() => setActiveSection('racas')}
            className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeSection === 'racas'
                ? 'bg-neutral-800 text-neutral-100 shadow-sm'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            <Shield className="w-3.5 h-3.5 text-cyan-400" />
            <span>Raças</span>
          </button>
          <button
            onClick={() => setActiveSection('origens')}
            className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeSection === 'origens'
                ? 'bg-neutral-800 text-neutral-100 shadow-sm'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Origens</span>
          </button>
          <button
            onClick={() => setActiveSection('devocao')}
            className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeSection === 'devocao'
                ? 'bg-amber-950/70 text-amber-300 border border-amber-500/40 shadow-sm'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Devoção (T20)</span>
          </button>
          <button
            onClick={() => setActiveSection('arsenal')}
            className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeSection === 'arsenal'
                ? 'bg-neutral-800 text-neutral-100 shadow-sm'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            <Crosshair className="w-3.5 h-3.5 text-cyan-400" />
            <span>Arsenal & Itens</span>
          </button>
          <button
            onClick={() => setActiveSection('habilidades')}
            className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeSection === 'habilidades'
                ? 'bg-neutral-800 text-neutral-100 shadow-sm'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            <Zap className="w-3.5 h-3.5 text-purple-400" />
            <span>Grimório</span>
          </button>
          <button
            onClick={() => setActiveSection('regras')}
            className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeSection === 'regras'
                ? 'bg-neutral-800 text-neutral-100 shadow-sm'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            <Feather className="w-3.5 h-3.5 text-emerald-400" />
            <span>Condições</span>
          </button>
        </div>
      </div>

      {/* SECTION: CLASSES */}
      {activeSection === 'classes' && (
        <div className="space-y-6">
          {/* Class Selectors Bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {SYSTEM_CLASSES.map((cls) => (
              <button
                key={cls.id}
                onClick={() => setSelectedClassId(cls.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors border ${
                  selectedClassId === cls.id
                    ? 'bg-cyan-950/70 border-cyan-500/60 text-cyan-200 shadow-sm'
                    : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-neutral-200 hover:bg-neutral-850'
                }`}
              >
                {cls.nome}
              </button>
            ))}
          </div>

          {/* Selected Class Showcase */}
          {(() => {
            const current = SYSTEM_CLASSES.find((c) => c.id === selectedClassId) || SYSTEM_CLASSES[0];
            return (
              <div className="space-y-6">
                <div className="p-6 rounded-xl border border-neutral-800 bg-neutral-900/60 space-y-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-neutral-800/80 pb-4">
                    <div>
                      <div className="text-xs text-cyan-400 font-semibold uppercase tracking-wider">
                        {current.funcao} · Atributo Central: {current.atributoCentral}
                      </div>
                      <h2 className="font-cinzel text-2xl font-bold text-neutral-100 mt-1">
                        {current.nome}
                      </h2>
                    </div>

                    <div className="p-3 bg-neutral-950/80 rounded-lg border border-neutral-800 text-xs max-w-md">
                      <div className="font-semibold text-neutral-200 flex items-center gap-1.5 text-amber-300">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Mecânica: {current.mecanicaExclusiva.nome}</span>
                      </div>
                      <p className="text-neutral-400 mt-1 leading-relaxed">
                        {current.mecanicaExclusiva.descricao}
                      </p>
                    </div>
                  </div>

                  <div className="text-xs text-neutral-300 bg-neutral-950/40 p-3 rounded border border-neutral-800/50">
                    <span className="font-semibold text-neutral-200">Identidade de Combate: </span>
                    <span className="font-mono text-cyan-300">{current.identidade}</span>
                  </div>

                  {/* Progressão Oficial de PV e PM */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 bg-neutral-950/80 rounded-xl border border-neutral-800 text-xs">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-rose-950/50 border border-rose-900/50 text-rose-400">
                        <Heart className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] text-neutral-500 uppercase tracking-wider block font-semibold">Vitalidade (PV)</span>
                        <div className="font-mono font-bold text-rose-300 text-sm">
                          {current.pvInicial} <span className="text-neutral-400 text-xs font-normal">+{current.pvPorNivel}/nível</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-cyan-950/50 border border-cyan-900/50 text-cyan-400">
                        <Zap className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] text-neutral-500 uppercase tracking-wider block font-semibold">Mana / Alma (PM)</span>
                        <div className="font-mono font-bold text-cyan-300 text-sm">
                          {current.pmInicial} <span className="text-neutral-400 text-xs font-normal">+{current.pmPorNivel}/nível</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-amber-950/50 border border-amber-900/50 text-amber-400">
                        <Flame className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] text-neutral-500 uppercase tracking-wider block font-semibold">Perfil PV / PM</span>
                        <div className="font-mono font-semibold text-amber-300 text-xs">
                          {current.perfilPvPm || 'Equilibrado'}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Regras de Perícias de Classe e Evolução de Habilidades */}
                  <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="font-bold text-xs text-neutral-200 flex items-center gap-2">
                        <Award className="w-4 h-4 text-cyan-400" />
                        <span>Perícias e Evolução de {current.nome}</span>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 font-bold">
                        {current.pontosPericiaIniciais} Escolhas de Perícia no Nível 1
                      </span>
                    </div>

                    <div className="text-xs text-neutral-300 space-y-2 leading-relaxed">
                      <p>
                        <strong>Perícias Permitidas da Classe:</strong> O jogador escolhe <strong>{current.pontosPericiaIniciais} perícias</strong> da lista e coloca <strong>+1 ponto em cada perícia escolhida</strong> (podendo chegar a no máximo <strong>+5</strong> em uma perícia). Os pontos de perícia de classe são separados de atributos, Raça e Origem.
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {current.periciasDisponiveis?.map((skId) => {
                          const skDef = SYSTEM_SKILLS.find((s) => s.id === skId);
                          return (
                            <div
                              key={skId}
                              className="px-2.5 py-1 rounded-lg bg-neutral-900 border border-cyan-800/40 text-xs flex items-center gap-1.5"
                            >
                              <span className="font-semibold text-cyan-300">{skDef ? skDef.nome : skId}</span>
                              <span className="text-[10px] text-neutral-400 font-mono">({skDef?.atributoChave.slice(0, 3).toUpperCase() || 'FOR'})</span>
                            </div>
                          );
                        })}
                      </div>

                      <div className="pt-2 border-t border-neutral-800/80">
                        {current.id === 'xama' ? (
                          <div className="space-y-1.5">
                            <span className="font-semibold text-purple-300">
                              Evolução Mística do Xamã:
                            </span>
                            <p className="text-[11px] text-neutral-400">
                              O Xamã ganha <strong>2 a 3 habilidades</strong> a cada 1 nível que upa. O acesso aos Círculos de Alma e Vazio é desbloqueado nos seguintes marcos:
                            </p>
                            <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 pt-1 text-[11px] font-mono">
                              <span className="p-1.5 rounded bg-purple-950/40 border border-purple-800 text-purple-300 text-center">1º Círculo: Nv. 1 (Seda)</span>
                              <span className="p-1.5 rounded bg-purple-950/40 border border-purple-800 text-purple-300 text-center">2º Círculo: Nv. 5 (Alma)</span>
                              <span className="p-1.5 rounded bg-purple-950/40 border border-purple-800 text-purple-300 text-center">3º Círculo: Nv. 9 (Sonhos)</span>
                              <span className="p-1.5 rounded bg-purple-950/40 border border-purple-800 text-purple-300 text-center">4º Círculo: Nv. 13 (Pesadelos)</span>
                              <span className="p-1.5 rounded bg-purple-950/40 border border-purple-800 text-purple-300 text-center">5º Círculo: Nv. 17 (Vazio)</span>
                            </div>
                          </div>
                        ) : (
                          <p className="text-[11px] text-neutral-400">
                            <strong>Evolução de Nível:</strong> Conforme evolui de nível, ganha <strong>1 habilidade de classe por ponto de nível</strong> (nível máximo 20, totalizando até 20 habilidades).
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {current.poderesExclusivos && (
                    <div className="pt-2 space-y-2">
                      <h4 className="text-xs font-bold text-neutral-300 uppercase tracking-wider">
                        Poderes Exclusivos
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
                        {current.poderesExclusivos.map((p, idx) => (
                          <div key={idx} className="p-2.5 rounded bg-neutral-950/60 border border-neutral-800 text-xs">
                            <span className="font-semibold text-cyan-300">{p.nome}</span>
                            <p className="text-neutral-400 mt-0.5">{p.descricao}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {current.fraquezasNaturais && (
                    <div className="text-xs text-neutral-400 bg-rose-950/20 border border-rose-900/30 p-2.5 rounded">
                      <span className="font-semibold text-rose-300">Fraquezas Naturais: </span>
                      {current.fraquezasNaturais}
                    </div>
                  )}
                </div>

                {/* Moveset list */}
                <div className="space-y-4">
                  {current.id === 'xama' && (
                    <div className="space-y-4">
                      {/* Painel de Regras Gerais do Grimório Revisado */}
                      <div className="p-5 rounded-2xl bg-purple-950/30 border border-purple-800/60 space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-purple-800/40 pb-3">
                          <div className="flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-purple-400" />
                            <h3 className="font-cinzel text-lg font-bold text-neutral-100">
                              Xamã — Grimório Revisado (Regras de Dano, Duração & Perigo)
                            </h3>
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono">
                            <span className="px-2 py-0.5 rounded bg-purple-900/60 border border-purple-700/60 text-purple-200">
                              CD: 10 + Sabedoria
                            </span>
                            <span className="px-2 py-0.5 rounded bg-cyan-900/60 border border-cyan-700/60 text-cyan-200">
                              Ataque: 1d20 + Sabedoria
                            </span>
                            <span className="px-2 py-0.5 rounded bg-rose-900/60 border border-rose-700/60 text-rose-200">
                              Fogo Amigo em Área
                            </span>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs text-neutral-300">
                          <div className="p-3 rounded-xl bg-neutral-950/80 border border-neutral-800 space-y-1">
                            <span className="font-bold text-cyan-300 flex items-center gap-1.5">
                              <Zap className="w-3.5 h-3.5" /> Dano & Bônus de Círculo
                            </span>
                            <p className="text-[11px] text-neutral-400 leading-relaxed">
                              Os bônus de atributo são somados uma única vez por magia. Círculos 1 e 2 mantêm dano moderado; Círculos 3, 4 e 5 possuem escalonamento colossal de alto impacto.
                            </p>
                          </div>

                          <div className="p-3 rounded-xl bg-neutral-950/80 border border-neutral-800 space-y-1">
                            <span className="font-bold text-rose-300 flex items-center gap-1.5">
                              <AlertTriangle className="w-3.5 h-3.5 text-rose-400" /> Fogo Amigo & Áreas
                            </span>
                            <p className="text-[11px] text-neutral-400 leading-relaxed">
                              A menos que a descrição diga o contrário, <strong>magias em área atingem todas as criaturas na região</strong>, incluindo aliados e o próprio Xamã. Entrar ou começar o turno na área provoca o dano indicado.
                            </p>
                          </div>

                          <div className="p-3 rounded-xl bg-neutral-950/80 border border-neutral-800 space-y-1 md:col-span-2 lg:col-span-1">
                            <span className="font-bold text-amber-300 flex items-center gap-1.5">
                              <Flame className="w-3.5 h-3.5 text-amber-400" /> Chamas do Pesadelo (Incendiado)
                            </span>
                            <p className="text-[11px] text-neutral-400 leading-relaxed">
                              Alvo sofre <strong>2d6 de dano de Pesadelo</strong> no início do próprio turno, durante 2 turnos. Não acumula dano; nova aplicação reinicia a duração. Gasta ação para teste contra CD para apagar. Ignora resistências mundanas a fogo.
                            </p>
                          </div>
                        </div>

                        {/* Tabela de Áreas Persistentes */}
                        <div className="pt-2 border-t border-purple-800/40 space-y-2">
                          <div className="text-xs font-bold font-cinzel text-purple-200 flex items-center justify-between">
                            <span>Resumo Oficial das Áreas Perigosas & Persistentes</span>
                            <span className="text-[10px] font-mono font-normal text-neutral-400">
                              Instantâneas vs Persistentes
                            </span>
                          </div>

                          <div className="overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-950">
                            <table className="w-full text-left text-xs border-collapse">
                              <thead>
                                <tr className="border-b border-neutral-800 bg-neutral-900/80 text-neutral-400 font-mono text-[10px]">
                                  <th className="py-2 px-3 font-semibold">Magia</th>
                                  <th className="py-2 px-3 font-semibold">Círculo</th>
                                  <th className="py-2 px-3 font-semibold">Área</th>
                                  <th className="py-2 px-3 font-semibold">Duração</th>
                                  <th className="py-2 px-3 font-semibold text-rose-300">Fogo Amigo</th>
                                  <th className="py-2 px-3 font-semibold text-amber-300">Dano Inicial</th>
                                  <th className="py-2 px-3 font-semibold text-purple-300">Dano & Efeito Persistente</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-neutral-800/60 font-mono text-[11px]">
                                <tr className="hover:bg-neutral-900/40">
                                  <td className="py-2 px-3 font-semibold text-neutral-100">Chuva de Seda</td>
                                  <td className="py-2 px-3 text-neutral-400">1º Círculo</td>
                                  <td className="py-2 px-3 text-cyan-300">Raio 3m</td>
                                  <td className="py-2 px-3 text-neutral-400">Instantânea</td>
                                  <td className="py-2 px-3 text-rose-400 font-bold">Sim</td>
                                  <td className="py-2 px-3 text-neutral-200">3d6 + SAB</td>
                                  <td className="py-2 px-3 text-neutral-500">— (Não persiste)</td>
                                </tr>
                                <tr className="hover:bg-neutral-900/40">
                                  <td className="py-2 px-3 font-semibold text-neutral-100">Explosão de Alma</td>
                                  <td className="py-2 px-3 text-neutral-400">2º Círculo</td>
                                  <td className="py-2 px-3 text-cyan-300">Raio 2m</td>
                                  <td className="py-2 px-3 text-neutral-400">Instantânea</td>
                                  <td className="py-2 px-3 text-rose-400 font-bold">Sim</td>
                                  <td className="py-2 px-3 text-neutral-200">4d6 + SAB</td>
                                  <td className="py-2 px-3 text-neutral-500">— (Não persiste)</td>
                                </tr>
                                <tr className="hover:bg-purple-950/20 bg-purple-950/10">
                                  <td className="py-2 px-3 font-semibold text-amber-300">Ruína Onírica</td>
                                  <td className="py-2 px-3 text-purple-300">4º Círculo</td>
                                  <td className="py-2 px-3 text-cyan-300">Raio 4m</td>
                                  <td className="py-2 px-3 text-amber-400 font-bold">2 turnos</td>
                                  <td className="py-2 px-3 text-rose-400 font-bold">Sim</td>
                                  <td className="py-2 px-3 text-rose-300">9d8 + SAB</td>
                                  <td className="py-2 px-3 text-amber-300">4d8 Pesadelo + Incendiado + Desequilibrado</td>
                                </tr>
                                <tr className="hover:bg-purple-950/20 bg-purple-950/10">
                                  <td className="py-2 px-3 font-semibold text-purple-200">Abismo Vivo</td>
                                  <td className="py-2 px-3 text-purple-300">5º Círculo</td>
                                  <td className="py-2 px-3 text-cyan-300">Raio 4m</td>
                                  <td className="py-2 px-3 text-purple-400 font-bold">3 turnos</td>
                                  <td className="py-2 px-3 text-rose-400 font-bold">Sim</td>
                                  <td className="py-2 px-3 text-rose-300">10d8 + SAB</td>
                                  <td className="py-2 px-3 text-purple-300">5d8 Vazio + -50% Movimento + Desequilibrado</td>
                                </tr>
                                <tr className="hover:bg-purple-950/20 bg-purple-950/10">
                                  <td className="py-2 px-3 font-semibold text-purple-200">Chuva do Abismo</td>
                                  <td className="py-2 px-3 text-purple-300">5º Círculo</td>
                                  <td className="py-2 px-3 text-cyan-300">Raio 5m</td>
                                  <td className="py-2 px-3 text-purple-400 font-bold">2 turnos</td>
                                  <td className="py-2 px-3 text-rose-400 font-bold">Sim</td>
                                  <td className="py-2 px-3 text-rose-300">12d8 + SAB</td>
                                  <td className="py-2 px-3 text-purple-300">6d8 Vazio persistente/turno</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>

                      {/* Seletor de Círculos de Alma do Xamã */}
                      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
                        <span className="text-neutral-400 text-[11px] font-mono mr-1">Filtrar Círculo:</span>
                        {[
                          { id: 'all', label: 'Todos os 5 Círculos (45)' },
                          { id: 1, label: '1º Círculo: Seda (10)' },
                          { id: 2, label: '2º Círculo: Alma (10)' },
                          { id: 3, label: '3º Círculo: Sonhos (8)' },
                          { id: 4, label: '4º Círculo: Pesadelos (7)' },
                          { id: 5, label: '5º Círculo: Vazio (10)' },
                        ].map((c) => (
                          <button
                            key={c.id}
                            onClick={() => setClassSpellCircle(c.id as number | 'all')}
                            className={`px-3 py-1.5 rounded-lg font-medium cursor-pointer transition-colors whitespace-nowrap border ${
                              classSpellCircle === c.id
                                ? 'bg-purple-900/70 border-purple-500 text-purple-200 shadow-sm'
                                : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-neutral-200'
                            }`}
                          >
                            {c.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <h3 className="font-cinzel text-lg font-bold text-neutral-200">
                      Moveset e Habilidades ({
                        current.id === 'xama' && classSpellCircle !== 'all'
                          ? current.habilidades.filter((h) => h.circulo === classSpellCircle).length
                          : current.habilidades.length
                      })
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {current.habilidades
                      .filter((hab) => {
                        if (current.id === 'xama' && classSpellCircle !== 'all') {
                          return hab.circulo === classSpellCircle;
                        }
                        return true;
                      })
                      .map((hab, idx) => (
                      <div
                        key={hab.id}
                        className="p-4 rounded-xl border border-neutral-800/80 bg-neutral-900/40 hover:bg-neutral-900/70 transition-colors space-y-2 flex flex-col justify-between"
                      >
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-mono text-neutral-500 font-bold">
                                  #{idx + 1}
                                </span>
                                <h4 className="font-cinzel font-bold text-neutral-100 text-sm">
                                  {hab.nome}
                                </h4>
                              </div>
                              <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-neutral-400 mt-1">
                                <span className="text-neutral-300 font-medium">{hab.tipoAcao}</span>
                                <span aria-hidden="true">·</span>
                                <span className="font-mono text-cyan-400">{hab.custoPM} PM</span>
                                {hab.custoRecurso && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="font-mono text-amber-300">{hab.custoRecurso}</span>
                                  </>
                                )}
                                {hab.alcance && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span>{hab.alcance}</span>
                                  </>
                                )}
                                {hab.area && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="text-purple-300">{hab.area}</span>
                                  </>
                                )}
                              </div>
                            </div>

                            <div className="flex flex-col items-end gap-1 shrink-0">
                              {hab.circulo && (
                                <span className="text-[10px] font-mono font-bold bg-purple-950/70 text-purple-300 border border-purple-800/40 px-2 py-0.5 rounded">
                                  {hab.circulo}º Círculo
                                </span>
                              )}
                              {hab.fogoAmigo && (
                                <span className="text-[9px] font-mono font-bold bg-rose-950/80 text-rose-300 border border-rose-800/50 px-1.5 py-0.2 rounded">
                                  Fogo Amigo: Sim
                                </span>
                              )}
                              {hab.persistente && (
                                <span className="text-[9px] font-mono font-bold bg-indigo-950/80 text-indigo-300 border border-indigo-800/50 px-1.5 py-0.2 rounded">
                                  Área Persistente
                                </span>
                              )}
                              {hab.condicaoAplicada === 'Incendiado' && (
                                <span className="text-[9px] font-mono font-bold bg-amber-950/90 text-amber-300 border border-amber-700/60 px-1.5 py-0.2 rounded flex items-center gap-0.5">
                                  <Flame className="w-2.5 h-2.5 text-amber-400" /> Incendiado
                                </span>
                              )}
                            </div>
                          </div>

                          <p className="text-xs text-neutral-300 leading-relaxed">
                            {hab.descricao}
                          </p>
                        </div>

                        {(hab.testeAcerto || hab.danoEfeito || hab.duracao) && (
                          <div className="pt-2 border-t border-neutral-800/60 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono">
                            {hab.duracao && (
                              <span className="text-neutral-400">
                                Duração: <strong className="text-neutral-200 font-medium">{hab.duracao}</strong>
                              </span>
                            )}
                            {hab.testeAcerto && (
                              <span className="text-neutral-400">
                                Acerto: <strong className="text-cyan-300 font-medium">{hab.testeAcerto}</strong>
                              </span>
                            )}
                            {hab.danoEfeito && (
                              <span className="text-neutral-400">
                                Dano/Efeito: <strong className="text-rose-300 font-medium">{hab.danoEfeito}</strong>
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* SECTION: RAÇAS */}
      {activeSection === 'racas' && (
        <div className="space-y-6">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Filtrar raça por nome, foco ou característica..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#0c1324]/90 border border-slate-800 text-slate-100 pl-10 pr-9 py-2.5 rounded-xl text-sm placeholder:text-slate-500 focus:outline-none focus:border-sky-400/60"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-200 cursor-pointer"
                aria-label="Limpar busca"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {SYSTEM_RACES.filter((r) =>
              r.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
              r.foco.toLowerCase().includes(searchTerm.toLowerCase()) ||
              r.descricao.toLowerCase().includes(searchTerm.toLowerCase())
            ).map((race) => (
              <div
                key={race.id}
                className="p-5 rounded-xl border border-neutral-800 bg-neutral-900/50 space-y-3.5 hover:border-neutral-700 transition-colors"
              >
                <div>
                  <h3 className="font-cinzel text-lg font-bold text-neutral-100 flex items-center justify-between">
                    <span>{race.nome}</span>
                  </h3>
                  <p className="text-xs text-cyan-400 font-medium mt-0.5">
                    Foco: {race.foco}
                  </p>
                </div>

                <p className="text-xs text-neutral-300 leading-relaxed">
                  {race.descricao}
                </p>

                {/* Modificadores de Atributo */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {Object.entries(race.atributos).map(([key, val]) => (
                    <span
                      key={key}
                      className={`text-xs font-mono px-2 py-0.5 rounded border ${
                        (val || 0) > 0
                          ? 'bg-cyan-950/40 text-cyan-300 border-cyan-800/40'
                          : 'bg-rose-950/40 text-rose-300 border-rose-800/40'
                      }`}
                    >
                      {key.toUpperCase()}: {(val || 0) > 0 ? `+${val}` : val}
                    </span>
                  ))}
                </div>

                {/* Armas Biológicas */}
                {race.armasBiologicas.length > 0 && (
                  <div className="space-y-1.5 pt-2 border-t border-neutral-800/60">
                    <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider">
                      Armas Biológicas
                    </span>
                    {race.armasBiologicas.map((arma, i) => (
                      <div key={i} className="p-2 rounded bg-neutral-950/60 border border-neutral-800 text-xs space-y-1">
                        <div className="font-semibold text-neutral-200">{arma.nome}</div>
                        <p className="text-neutral-400 text-[11px]">{arma.descricao}</p>
                        {(arma.acerto || arma.dano) && (
                          <div className="flex flex-wrap gap-2 text-[11px] font-mono text-neutral-400 pt-0.5">
                            {arma.acerto && <span className="text-cyan-300">Acerto: {arma.acerto}</span>}
                            {arma.dano && <span className="text-rose-300">Dano: {arma.dano}</span>}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Habilidades Raciais */}
                {race.habilidadesRaciais.length > 0 && (
                  <div className="space-y-1 pt-1 text-xs">
                    {race.habilidadesRaciais.map((hab, i) => (
                      <div key={i} className="text-neutral-300">
                        <strong className="text-neutral-200">{hab.nome}:</strong> {hab.descricao}
                      </div>
                    ))}
                  </div>
                )}

                {race.variacoes && (
                  <div className="space-y-1 pt-1 text-xs border-t border-neutral-800/50">
                    <span className="text-[11px] font-bold text-amber-400 uppercase">Variações:</span>
                    {race.variacoes.map((v, i) => (
                      <div key={i} className="text-neutral-400">
                        <strong className="text-neutral-300">{v.nome}:</strong> {v.descricao}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION: ORIGENS */}
      {activeSection === 'origens' && (
        <div className="space-y-6">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Filtrar origem por nome, criador, buff ou descrição..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#0c1324]/90 border border-slate-800 text-slate-100 pl-10 pr-9 py-2.5 rounded-xl text-sm placeholder:text-slate-500 focus:outline-none focus:border-sky-400/60"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-200 cursor-pointer"
                aria-label="Limpar busca"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {SYSTEM_ORIGINS.filter((o) => {
              const s = searchTerm.toLowerCase();
              return (
                !s ||
                o.nome.toLowerCase().includes(s) ||
                o.descricao.toLowerCase().includes(s) ||
                (o.criador && o.criador.toLowerCase().includes(s)) ||
                o.buffs.some((b) => b.nome.toLowerCase().includes(s))
              );
            }).map((origem) => (
              <div
                key={origem.id}
                className="p-5 rounded-xl border border-neutral-800 bg-neutral-900/50 space-y-4 hover:border-neutral-700 transition-colors"
              >
                <div>
                  <h3 className="font-cinzel text-lg font-bold text-neutral-100">
                    {origem.nome}
                  </h3>
                  {origem.criador && (
                    <span className="text-xs text-amber-400 font-medium">
                      Criador / Divindade: {origem.criador}
                    </span>
                  )}
                  {origem.restricao && (
                    <div className="text-xs text-rose-400 font-medium mt-0.5">
                      {origem.restricao}
                    </div>
                  )}
                </div>

                <p className="text-xs text-neutral-300 leading-relaxed">
                  {origem.descricao}
                </p>

                {/* 2 Buffs & 1 Nerf */}
                <div className="space-y-2 pt-1 border-t border-neutral-800/60">
                  <div className="text-xs space-y-1">
                    <span className="font-bold text-emerald-400 uppercase tracking-wider text-[11px]">
                      2 Buffs Iniciais:
                    </span>
                    {origem.buffs.map((b, i) => (
                      <div key={i} className="p-2 rounded bg-emerald-950/20 border border-emerald-900/30 text-neutral-300 text-xs">
                        <strong className="text-emerald-300">{b.nome}:</strong> {b.descricao}
                      </div>
                    ))}
                  </div>

                  <div className="text-xs space-y-1">
                    <span className="font-bold text-rose-400 uppercase tracking-wider text-[11px]">
                      1 Nerf Inicial:
                    </span>
                    <div className="p-2 rounded bg-rose-950/20 border border-rose-900/30 text-neutral-300 text-xs">
                      <strong className="text-rose-300">{origem.nerf.nome}:</strong> {origem.nerf.descricao}
                    </div>
                  </div>
                </div>

                {/* 5 Habilidades Iniciais Accordion */}
                <div className="pt-2 border-t border-neutral-800/60">
                  <button
                    onClick={() => setExpandedId(expandedId === origem.id ? null : origem.id)}
                    className="w-full flex items-center justify-between text-xs font-semibold text-neutral-300 hover:text-cyan-300 py-1 cursor-pointer"
                  >
                    <span>5 Habilidades Iniciais da Origem</span>
                    {expandedId === origem.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>

                  {expandedId === origem.id && (
                    <div className="space-y-2 pt-2">
                      {origem.habilidades.map((hab) => (
                        <div key={hab.id} className="p-2.5 rounded bg-neutral-950/80 border border-neutral-800/80 text-xs space-y-1">
                          <div className="flex items-center justify-between font-semibold text-neutral-200">
                            <span>{hab.nome}</span>
                            <span className="font-mono text-cyan-400">{hab.custoPM} PM</span>
                          </div>
                          <p className="text-neutral-400 text-[11px]">{hab.descricao}</p>
                          {(hab.testeAcerto || hab.danoEfeito) && (
                            <div className="text-[10px] font-mono text-neutral-500 pt-0.5">
                              {hab.testeAcerto && <span>Acerto: {hab.testeAcerto} · </span>}
                              {hab.danoEfeito && <span>Efeito: {hab.danoEfeito}</span>}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION: DEVOÇÃO E DIVINDADES (T20 SYSTEM) */}
      {activeSection === 'devocao' && (() => {
        const deity = SYSTEM_DEITIES.find((d) => d.id === selectedDeityId) || SYSTEM_DEITIES[0];

        return (
          <div className="space-y-6">
            {/* Header & Rules Explanation */}
            <div className="p-5 rounded-2xl bg-neutral-900/60 border border-neutral-800 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                    <Sparkles className="w-4 h-4" />
                    <span>Sistema de Devoção Divina · Inspirado em Tormenta20</span>
                  </div>
                  <h2 className="font-cinzel text-2xl font-bold text-neutral-100 mt-1">
                    Os Deuses de Hallownest & Pharloom
                  </h2>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-neutral-950 border border-neutral-800 text-xs font-mono text-neutral-400">
                  {SYSTEM_DEITIES.length} Divindades Oficiais · {SYSTEM_DEITIES.length * 10} Dádivas
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1 text-xs text-neutral-300">
                <div className="p-3 rounded-xl bg-neutral-950/80 border border-neutral-800/80 space-y-1">
                  <div className="font-bold text-amber-300">Regras de Devoção:</div>
                  <ul className="list-disc list-inside space-y-0.5 text-neutral-400 text-[11px]">
                    <li>Um personagem pode possuir <strong>apenas uma Devoção</strong> (ou nenhuma).</li>
                    <li>No momento da criação, o devoto escolhe <strong>somente 2 Dádivas Divinas</strong> da divindade.</li>
                    <li>As Dádivas são permanentes na ficha e funcionam como poderes concedidos.</li>
                  </ul>
                </div>

                <div className="p-3 rounded-xl bg-neutral-950/80 border border-neutral-800/80 space-y-1">
                  <div className="font-bold text-amber-300">Obrigações e Dogmas:</div>
                  <ul className="list-disc list-inside space-y-0.5 text-neutral-400 text-[11px]">
                    <li>Cada divindade possui um <strong>Dogma sagrado</strong> que deve ser seguido à risca.</li>
                    <li>Quebrar o dogma deliberadamente pode suspender os poderes divinos pelo Mestre.</li>
                    <li>Personagens <strong>não devotos</strong> não recebem Dádivas, mas não sofrem qualquer penalidade.</li>
                  </ul>
                </div>

                <div className="p-3 rounded-xl bg-rose-950/30 border border-rose-800/50 space-y-1">
                  <div className="font-bold text-rose-300 flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5 text-rose-400" />
                    <span>Chamas do Pesadelo & Combustão:</span>
                  </div>
                  <p className="text-neutral-300 text-[11px] leading-relaxed">
                    Todas as dádivas ofensivas do Coração do Pesadelo aplicam <strong>Incendiado</strong> (2d6+Atributo contínuo). Alvos que já ardem em chamas sofrem <strong>+2d8 a +3d8 de Dano Extra de Combustão</strong> imediato ao serem atingidos!
                  </p>
                </div>
              </div>
            </div>

            {/* Deity Selector Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
              {SYSTEM_DEITIES.map((d) => {
                const isSelected = d.id === deity.id;
                return (
                  <button
                    key={d.id}
                    onClick={() => setSelectedDeityId(d.id)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap cursor-pointer transition-all border flex items-center gap-2 ${
                      isSelected
                        ? 'border-amber-400 bg-amber-950/50 text-amber-200 shadow-md scale-102'
                        : 'border-neutral-800 bg-neutral-950 hover:border-neutral-700 text-neutral-400'
                    }`}
                  >
                    <span className="text-base">{d.simbolo}</span>
                    <div className="text-left">
                      <div className="font-bold text-neutral-100">{d.nome}</div>
                      <div className="text-[10px] text-neutral-500 font-normal truncate max-w-[120px]">
                        {d.titulo}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Deity Showcase */}
            <div className="space-y-6">
              <div className="p-6 rounded-2xl border border-neutral-800 bg-neutral-900/60 space-y-4">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-neutral-800 pb-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-3xl">{deity.simbolo}</span>
                      <div>
                        <div className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                          {deity.titulo}
                        </div>
                        <h3 className="font-cinzel text-2xl font-bold text-neutral-100">
                          {deity.nome}
                        </h3>
                      </div>
                    </div>
                    <p className="text-xs text-neutral-300 leading-relaxed max-w-3xl pt-2">
                      {deity.descricao}
                    </p>
                  </div>

                  <div className="p-4 bg-neutral-950 rounded-xl border border-amber-500/40 text-xs md:max-w-md shrink-0 space-y-1.5 shadow-inner">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-amber-300 font-cinzel uppercase tracking-wider text-[11px]">
                        Dogma: {deity.dogmaNome}
                      </span>
                      <span className="text-[9px] uppercase font-mono px-1.5 py-0.2 bg-amber-500/20 text-amber-300 rounded border border-amber-500/40">
                        Obrigatório
                      </span>
                    </div>
                    <div className="italic text-neutral-200 font-medium">
                      “{deity.dogmaCitacao}”
                    </div>
                    <p className="text-neutral-400 text-[11px] leading-relaxed pt-1 border-t border-neutral-800/80">
                      {deity.dogmaDescricao}
                    </p>
                  </div>
                </div>

                {/* 10 Dádivas Divinas Grid */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-cinzel text-base font-bold text-neutral-100 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-400" />
                      <span>10 Dádivas Divinas de {deity.nome}</span>
                    </h4>
                    <span className="text-xs text-neutral-400 font-mono">
                      O devoto escolhe 2 ao criar a ficha
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {deity.dadivas.map((dadiva, idx) => (
                      <div
                        key={dadiva.id}
                        className="p-4 rounded-xl border border-neutral-800 bg-neutral-950 flex flex-col justify-between space-y-2 hover:border-amber-500/40 transition-colors group"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-xs text-amber-400/80 font-bold">
                                  #{idx + 1}
                                </span>
                                <h5 className="font-semibold text-sm text-neutral-100 group-hover:text-amber-200 transition-colors">
                                  {dadiva.nome}
                                </h5>
                              </div>

                              <div className="flex items-center gap-2 text-[10px] text-neutral-400 mt-1">
                                <span className="px-1.5 py-0.5 rounded bg-neutral-900 border border-neutral-800 font-medium">
                                  {dadiva.tipoAcao}
                                </span>
                                {dadiva.condicaoAplicada && (
                                  <span className="px-1.5 py-0.5 rounded bg-rose-950/80 text-rose-300 border border-rose-800/60 font-semibold flex items-center gap-1 font-mono">
                                    <Flame className="w-2.5 h-2.5 text-rose-400" />
                                    <span>{dadiva.condicaoAplicada}</span>
                                  </span>
                                )}
                                {dadiva.alcance && <span>Alcance: {dadiva.alcance}</span>}
                                {dadiva.area && <span>Área: {dadiva.area}</span>}
                                {dadiva.duracao && <span>Duração: {dadiva.duracao}</span>}
                              </div>
                            </div>

                            <span className="font-mono text-xs font-bold text-amber-300 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-500/30 shrink-0">
                              {dadiva.custoPM > 0 ? `${dadiva.custoPM} PM` : 'Passiva'}
                            </span>
                          </div>

                          <p className="text-xs text-neutral-300 mt-2 leading-relaxed">
                            {dadiva.descricao}
                          </p>
                        </div>

                        {(dadiva.testeAcerto || dadiva.danoEfeito) && (
                          <div className="pt-2 border-t border-neutral-800/80 flex flex-wrap items-center justify-between text-xs font-mono">
                            {dadiva.testeAcerto && (
                              <span className="text-neutral-400">Acerto: {dadiva.testeAcerto}</span>
                            )}
                            {dadiva.danoEfeito && (
                              <span className="text-rose-300 font-semibold">{dadiva.danoEfeito}</span>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* SECTION: ARSENAL E EQUIPAMENTOS */}
      {activeSection === 'arsenal' && (() => {
        const weaponCategories = [
          { id: 'todas-armas', label: 'Todas as Armas (9 Categorias)' },
          { id: 'lamina-espada', label: 'Lâminas de Espada' },
          { id: 'lamina-menor', label: 'Lâminas Menores' },
          { id: 'lanca', label: 'Lanças e Ferrões' },
          { id: 'machado', label: 'Machados' },
          { id: 'impacto', label: 'Martelos e Maças' },
          { id: 'corrente', label: 'Correntes e Chicotes' },
          { id: 'projetil', label: 'Projéteis' },
          { id: 'exotica', label: 'Exóticas' },
          { id: 'arma-natural', label: 'Armas Naturais' },
          { id: 'armaduras', label: 'Armaduras' },
          { id: 'escudos', label: 'Escudos' },
          { id: 'itens', label: 'Exploração & Ferramentas' },
          { id: 'amuletos', label: 'Amuletos Lendários' },
          { id: 'propriedades', label: 'Propriedades de Armas' },
          { id: 'geo', label: 'Economia & Tabela Geo' },
        ];

        // Filter weapons based on category and search
        const s = searchTerm.toLowerCase();

        const matchText = (item: any) =>
          item.nome.toLowerCase().includes(s) ||
          (item.descricao && item.descricao.toLowerCase().includes(s)) ||
          (item.categoriaArma && item.categoriaArma.toLowerCase().includes(s)) ||
          (item.categoriaArmadura && item.categoriaArmadura.toLowerCase().includes(s)) ||
          (item.propriedades && item.propriedades.some((p: string) => p.toLowerCase().includes(s))) ||
          (item.caracteristica && item.caracteristica.toLowerCase().includes(s));

        const getCategoryName = (id: string) => {
          switch (id) {
            case 'lamina-espada': return 'Lâmina de Espada';
            case 'lamina-menor': return 'Lâmina Menor';
            case 'lanca': return 'Lança';
            case 'machado': return 'Machado';
            case 'impacto': return 'Impacto';
            case 'corrente': return 'Corrente';
            case 'projetil': return 'Projétil';
            case 'exotica': return 'Exótica';
            case 'arma-natural': return 'Arma Natural';
            default: return null;
          }
        };

        const targetCatName = getCategoryName(arsenalCategory);

        const displayedWeapons = SYSTEM_WEAPONS.filter((w) => {
          if (targetCatName && w.categoriaArma !== targetCatName) return false;
          if (s && !matchText(w)) return false;
          return true;
        });

        const displayedArmors = SYSTEM_ARMORS.filter((a) => {
          if (s && !matchText(a)) return false;
          return true;
        });

        const displayedShields = SYSTEM_SHIELDS.filter((sh) => {
          if (s && !matchText(sh)) return false;
          return true;
        });

        const displayedGear = SYSTEM_ADVENTURE_GEAR.filter((g) => {
          if (s && !matchText(g)) return false;
          return true;
        });

        const displayedCharms = SYSTEM_CHARMS.filter((c) => {
          if (s && !matchText(c)) return false;
          return true;
        });

        return (
          <div className="space-y-6">
            {/* Header intro */}
            <div className="p-6 rounded-2xl border border-neutral-800 bg-neutral-900/60 space-y-3">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-neutral-800/80 pb-3">
                <div>
                  <div className="text-xs text-cyan-400 font-semibold uppercase tracking-wider flex items-center gap-1.5">
                    <Crosshair className="w-3.5 h-3.5" />
                    <span>Sistema Oficial de Equipamento</span>
                  </div>
                  <h2 className="font-cinzel text-2xl font-bold text-neutral-100 mt-1">
                    Arsenal de Armas, Armaduras & Equipamentos
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-lg bg-amber-950/60 border border-amber-800/60 text-amber-300 font-mono text-xs flex items-center gap-1.5">
                    <Coins className="w-3.5 h-3.5" />
                    <span>Moeda: Geo Oficial</span>
                  </span>
                </div>
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed">
                O arsenal é um <strong>sistema próprio do RPG</strong>. As armas são classificadas por forma e funcionamento em <strong>9 categorias essenciais</strong>, não importando se são feitas de seda, quitina, metal, cristal ou vazio. As armaduras dividem-se em <strong>Leve</strong>, <strong>Média</strong>, <strong>Pesada</strong> e <strong>Escudos</strong> com penalidades balanceadas de deslocamento.
              </p>
            </div>

            {/* Sub-navigation categories */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
              {weaponCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setArsenalCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer border ${
                    arsenalCategory === cat.id
                      ? 'bg-cyan-950/70 border-cyan-500/60 text-cyan-200 shadow-sm'
                      : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-neutral-200 hover:bg-neutral-850'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
              <input
                type="text"
                placeholder="Pesquisar por nome, dano (ex: 2d6), alcance, propriedade (ex: Duas Mãos, Leve), preço..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-neutral-900/80 border border-neutral-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-neutral-200 placeholder:text-neutral-500 focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>

            {/* VIEW: WEAPONS (Categories 1-9) */}
            {['todas-armas', 'lamina-espada', 'lamina-menor', 'lanca', 'machado', 'impacto', 'corrente', 'projetil', 'exotica', 'arma-natural'].includes(arsenalCategory) && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-neutral-400">
                  <span>
                    Exibindo <strong>{displayedWeapons.length}</strong> arma(s) cadastrada(s)
                  </span>
                  <span className="font-mono text-cyan-400">
                    {targetCatName ? `Categoria: ${targetCatName}` : 'Todas as 9 Categorias'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {displayedWeapons.map((wpn) => (
                    <div
                      key={wpn.id}
                      className="p-4 rounded-xl border border-neutral-800 bg-neutral-900/60 flex flex-col justify-between space-y-3 hover:border-neutral-700 transition-colors"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-800/40 text-cyan-300 font-bold">
                            {wpn.categoriaArma}
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950/40 border border-amber-800/30 text-amber-300">
                            {wpn.precoGeo ? `${wpn.precoGeo} Geo` : 'Natural (0 Geo)'}
                          </span>
                        </div>

                        <div>
                          <h3 className="font-cinzel text-base font-bold text-neutral-100">
                            {wpn.nome}
                          </h3>
                          {wpn.caracteristica && (
                            <p className="text-xs text-amber-300/90 font-medium mt-0.5">
                              {wpn.caracteristica}
                            </p>
                          )}
                        </div>

                        <p className="text-neutral-400 text-xs leading-relaxed">
                          {wpn.descricao}
                        </p>
                      </div>

                      <div className="space-y-2 pt-2 border-t border-neutral-800/70">
                        <div className="flex items-center justify-between text-xs font-mono">
                          <span className="text-rose-400 font-bold flex items-center gap-1">
                            <Swords className="w-3.5 h-3.5" /> Dano: {wpn.dano}
                          </span>
                          <span className="text-neutral-400">
                            Alcance: <strong className="text-neutral-200">{wpn.alcance}</strong>
                          </span>
                        </div>

                        {wpn.propriedades && wpn.propriedades.length > 0 && (
                          <div className="flex flex-wrap gap-1">
                            {wpn.propriedades.map((prop, idx) => (
                              <span
                                key={idx}
                                className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-neutral-950 border border-neutral-800 text-neutral-300"
                              >
                                {prop}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* VIEW: ARMORS */}
            {arsenalCategory === 'armaduras' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-neutral-400">
                  <span>Exibindo <strong>{displayedArmors.length}</strong> armaduras divididas em Leve, Média e Pesada</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {displayedArmors.map((arm) => (
                    <div
                      key={arm.id}
                      className="p-4 rounded-xl border border-neutral-800 bg-neutral-900/60 flex flex-col justify-between space-y-3 hover:border-neutral-700 transition-colors"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded border font-bold ${
                            arm.categoriaArmadura === 'Leve'
                              ? 'bg-emerald-950/60 border-emerald-800/40 text-emerald-300'
                              : arm.categoriaArmadura === 'Média'
                              ? 'bg-amber-950/60 border-amber-800/40 text-amber-300'
                              : 'bg-rose-950/60 border-rose-800/40 text-rose-300'
                          }`}>
                            Armadura {arm.categoriaArmadura}
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950/40 border border-amber-800/30 text-amber-300">
                            {arm.precoGeo} Geo ({arm.faixaPreco})
                          </span>
                        </div>

                        <div>
                          <h3 className="font-cinzel text-base font-bold text-neutral-100">
                            {arm.nome}
                          </h3>
                          {arm.caracteristica && (
                            <p className="text-xs text-cyan-300/90 font-medium mt-0.5">
                              {arm.caracteristica}
                            </p>
                          )}
                        </div>

                        <p className="text-neutral-400 text-xs leading-relaxed">
                          {arm.descricao}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-neutral-800/70 flex items-center justify-between text-xs font-mono">
                        <span className="text-cyan-400 font-bold flex items-center gap-1">
                          <Shield className="w-3.5 h-3.5" /> Defesa: +{arm.defesa}
                        </span>
                        <span className="text-neutral-400">
                          Penalidade:{' '}
                          <strong className={arm.penalidadeDeslocamento > 0 ? 'text-rose-300' : 'text-emerald-300'}>
                            {arm.penalidadeDeslocamento > 0
                              ? `-${arm.penalidadeDeslocamento}m deslocamento`
                              : arm.penalidadeDeslocamento < 0
                              ? `+1m deslocamento`
                              : 'Nenhuma'}
                          </strong>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* VIEW: ESCUDOS */}
            {arsenalCategory === 'escudos' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-neutral-400">
                  <span>Exibindo <strong>{displayedShields.length}</strong> escudos de proteção de Hallownest</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {displayedShields.map((esc) => (
                    <div
                      key={esc.id}
                      className="p-4 rounded-xl border border-neutral-800 bg-neutral-900/60 flex flex-col justify-between space-y-3 hover:border-neutral-700 transition-colors"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-950/60 border border-blue-800/40 text-blue-300 font-bold">
                            Escudo
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950/40 border border-amber-800/30 text-amber-300">
                            {esc.precoGeo} Geo ({esc.faixaPreco})
                          </span>
                        </div>

                        <div>
                          <h3 className="font-cinzel text-base font-bold text-neutral-100">
                            {esc.nome}
                          </h3>
                          <p className="text-xs text-amber-300/90 font-medium mt-0.5">
                            {esc.caracteristica}
                          </p>
                        </div>

                        <p className="text-neutral-400 text-xs leading-relaxed">
                          {esc.descricao}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-neutral-800/70 flex items-center justify-between text-xs font-mono">
                        <span className="text-cyan-400 font-bold flex items-center gap-1">
                          <Shield className="w-3.5 h-3.5" /> Defesa: +{esc.defesa}
                        </span>
                        <span className="text-neutral-400">
                          Penalidade:{' '}
                          <strong className={esc.penalidadeDeslocamento > 0 ? 'text-rose-300' : 'text-emerald-300'}>
                            {esc.penalidadeDeslocamento > 0 ? `-${esc.penalidadeDeslocamento}m` : 'Nenhuma'}
                          </strong>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* VIEW: ITENS DE AVENTURA & FERRAMENTAS */}
            {arsenalCategory === 'itens' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-neutral-400">
                  <span>Exibindo <strong>{displayedGear.length}</strong> itens de exploração, ferramentas de ofício e sobrevivência</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {displayedGear.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl border border-neutral-800 bg-neutral-900/60 flex flex-col justify-between space-y-3 hover:border-neutral-700 transition-colors"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950/60 border border-purple-800/40 text-purple-300 font-bold">
                            {item.categoriaItem}
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950/40 border border-amber-800/30 text-amber-300">
                            {item.precoGeo} Geo
                          </span>
                        </div>

                        <h3 className="font-cinzel text-base font-bold text-neutral-100">
                          {item.nome}
                        </h3>

                        <p className="text-neutral-400 text-xs leading-relaxed">
                          {item.descricao}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-neutral-800/70 text-right">
                        <span className="text-[10px] font-mono text-neutral-500 uppercase">
                          Tipo: {item.tipo}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* VIEW: AMULETOS LENDÁRIOS */}
            {arsenalCategory === 'amuletos' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-neutral-400">
                  <span>Exibindo <strong>{displayedCharms.length}</strong> amuletos lendários de Hallownest</span>
                  <span className="text-amber-300 font-mono text-[11px]">Encaixes e Efeitos Especiais de Combate</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {displayedCharms.map((charm) => (
                    <div
                      key={charm.id}
                      className="p-4 rounded-xl border border-neutral-800 bg-neutral-900/60 flex flex-col justify-between space-y-3 hover:border-amber-500/50 transition-colors"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950/60 border border-purple-800/40 text-purple-300 font-bold flex items-center gap-1">
                            <Sparkles className="w-3 h-3 text-purple-400" />
                            {charm.encaixesAmuleto ? `${charm.encaixesAmuleto} Encaixe${charm.encaixesAmuleto > 1 ? 's' : ''}` : 'Amuleto'}
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950/40 border border-amber-800/30 text-amber-300">
                            {charm.precoGeo} Geo ({charm.faixaPreco})
                          </span>
                        </div>

                        <div>
                          <h3 className="font-cinzel text-base font-bold text-neutral-100 flex items-center justify-between">
                            <span>{charm.nome}</span>
                          </h3>
                          {charm.caracteristica && (
                            <p className="text-xs text-amber-300/90 font-medium mt-0.5">
                              {charm.caracteristica}
                            </p>
                          )}
                        </div>

                        <p className="text-neutral-400 text-xs leading-relaxed">
                          {charm.descricao}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-neutral-800/70 flex items-center justify-between text-[11px] font-mono">
                        <span className="text-cyan-400">Tipo: {charm.tipo}</span>
                        {(charm.id === 'charm-pedra-xama' || charm.id === 'charm-forca-inquebravel') && (
                          <span className="text-amber-300 font-bold bg-amber-950/80 px-2 py-0.5 rounded border border-amber-800/60">
                            DANO DOBRADO (2×)
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* VIEW: PROPRIEDADES DE ARMAS */}
            {arsenalCategory === 'propriedades' && (
              <div className="space-y-5">
                <div className="p-5 rounded-xl border border-neutral-800 bg-neutral-900/40 space-y-2">
                  <h3 className="font-cinzel text-xl font-bold text-neutral-100">
                    Propriedades Oficiais das Armas
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    Em vez de criar categorias fragmentadas, o sistema utiliza propriedades padronizadas. Assim, o jogador bate o olho: <strong>Montante — Lâmina de Espada — 2d6 — Pesada — Duas Mãos</strong> e entende tudo instantaneamente.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {[
                    { prop: 'Leve', desc: 'Pode ser empunhada com grande agilidade e combinada com outra arma na mão secundária sem penalidade excessiva.' },
                    { prop: 'Pesada', desc: 'Exige vigor e força física para ser brandida com eficácia máxima. Golpes geram inércia destrutiva massiva.' },
                    { prop: 'Duas Mãos', desc: 'A arma requer ambas as mãos do personagem para ser manejada em combate, impedindo o uso simultâneo de escudo.' },
                    { prop: 'Alcance', desc: 'Aumenta a distância de combate corpo a corpo (2m a 3m), permitindo atacar inimigos sem entrar na zona de perigo imediata.' },
                    { prop: 'Arremesso', desc: 'Pode ser lançada como ataque à distância utilizando a perícia de arremesso, mantendo seu dado de dano básico.' },
                    { prop: 'Recarga', desc: 'Exige uma ação ou movimento preparatório para encaixar novos virotes ou agulhas antes de poder disparar novamente.' },
                    { prop: 'Crítico Aprimorado', desc: 'Possui margem de ameaça de acerto crítico mais ampla (geralmente ameaça crítico em 19-20 no dado).' },
                    { prop: 'Perfurante', desc: 'Concentra o dano em um único ponto afiado, ignorando pontos específicos de carapaças e blindagens.' },
                    { prop: 'Cortante', desc: 'Lâminas afiadas que laceram e podem aplicar a condição de Sangramento em acertos bem-sucedidos.' },
                    { prop: 'Impacto', desc: 'Armas concussivas que esmagam blindagens duras e podem desequilibrar ou derrubar alvos pesados.' },
                  ].map((p) => (
                    <div key={p.prop} className="p-4 rounded-xl border border-neutral-800 bg-neutral-950/70 space-y-1.5">
                      <span className="font-bold text-sm text-cyan-300 font-cinzel">{p.prop}</span>
                      <p className="text-xs text-neutral-300 leading-relaxed">{p.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* VIEW: ECONOMIA E TABELA GEO */}
            {arsenalCategory === 'geo' && (
              <div className="space-y-5">
                <div className="p-5 rounded-xl border border-neutral-800 bg-neutral-900/40 space-y-2">
                  <div className="flex items-center gap-2">
                    <Coins className="w-5 h-5 text-amber-400" />
                    <h3 className="font-cinzel text-xl font-bold text-neutral-100">
                      Economia Oficial de Geo em Hallownest & Pharloom
                    </h3>
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    A moeda padrão é o <strong>Geo</strong>, fósseis polidos carregados em bolsas. Os preços seguem faixas balanceadas para mestres e jogadores equilibrarem recompensas de expedição e custos de compras.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {SYSTEM_GEO_TIERS.map((tier) => (
                    <div
                      key={tier.tier}
                      className="p-4 rounded-xl border border-neutral-800 bg-neutral-950/70 space-y-2"
                    >
                      <div className="flex items-center justify-between border-b border-neutral-800/80 pb-2">
                        <span className="font-cinzel font-bold text-neutral-100 text-sm">{tier.tier}</span>
                        <span className="font-mono text-xs px-2 py-0.5 rounded bg-amber-950/80 border border-amber-800/50 text-amber-300 font-bold">
                          {tier.faixa}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-400 leading-relaxed">
                        {tier.descricao}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })()}

      {/* SECTION: GRIMÓRIO GLOBAL */}
      {activeSection === 'habilidades' && (
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
              <input
                type="text"
                placeholder="Pesquisar qualquer feitiço ou habilidade por nome, dano ou efeito..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-800 text-neutral-200 pl-9 pr-4 py-2.5 rounded-lg text-sm placeholder:text-neutral-500 focus:outline-none focus:border-cyan-500"
              />
            </div>

            {/* Filter by Shaman Circle */}
            <div className="flex items-center gap-1 bg-neutral-900 border border-neutral-800 p-1 rounded-lg text-xs w-full sm:w-auto overflow-x-auto">
              <span className="text-neutral-500 px-2 flex items-center gap-1">
                <Filter className="w-3 h-3" /> Círculo:
              </span>
              {(['all', 1, 2, 3, 4, 5] as const).map((c) => (
                <button
                  key={c}
                  onClick={() => setSelectedCircle(c)}
                  className={`px-2.5 py-1 rounded font-medium cursor-pointer transition-colors ${
                    selectedCircle === c
                      ? 'bg-neutral-800 text-neutral-100 shadow-sm'
                      : 'text-neutral-400 hover:text-neutral-200'
                  }`}
                >
                  {c === 'all' ? 'Todos' : `${c}º`}
                </button>
              ))}
            </div>
          </div>

          <div className="text-xs text-neutral-500">
            Exibindo {filteredAbilities.length} habilidades catalogadas no sistema.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredAbilities.map((hab) => (
              <div
                key={hab.id}
                className="p-4 rounded-xl border border-neutral-800 bg-neutral-900/40 hover:bg-neutral-900/80 transition-colors flex flex-col justify-between space-y-2"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-cinzel font-bold text-neutral-100 text-sm">
                      {hab.nome}
                    </h4>
                    <span className="text-[10px] font-mono text-neutral-400 bg-neutral-950 px-2 py-0.5 rounded border border-neutral-800 shrink-0">
                      {hab.custoPM > 0 ? `${hab.custoPM} PM` : 'Passiva / 0 PM'}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-cyan-400 font-medium mt-0.5">
                    <span>{hab.origemOuClasse}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-neutral-300">{hab.tipoAcao}</span>
                    {hab.circulo && (
                      <span className="font-mono text-purple-300 font-bold">
                        ({hab.circulo}º Círculo)
                      </span>
                    )}
                    {hab.area && (
                      <span className="text-purple-300 font-mono">
                        [{hab.area}]
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {hab.fogoAmigo && (
                      <span className="text-[9px] font-mono font-bold bg-rose-950/80 text-rose-300 border border-rose-800/50 px-1.5 py-0.2 rounded">
                        Fogo Amigo: Sim
                      </span>
                    )}
                    {hab.persistente && (
                      <span className="text-[9px] font-mono font-bold bg-indigo-950/80 text-indigo-300 border border-indigo-800/50 px-1.5 py-0.2 rounded">
                        Área Persistente
                      </span>
                    )}
                    {hab.condicaoAplicada === 'Incendiado' && (
                      <span className="text-[9px] font-mono font-bold bg-amber-950/90 text-amber-300 border border-amber-700/60 px-1.5 py-0.2 rounded flex items-center gap-0.5">
                        <Flame className="w-2.5 h-2.5 text-amber-400" /> Incendiado
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-neutral-300 leading-relaxed mt-2">
                    {hab.descricao}
                  </p>
                </div>

                {(hab.testeAcerto || hab.danoEfeito || hab.duracao) && (
                  <div className="pt-2 border-t border-neutral-800/60 text-[11px] font-mono space-y-0.5">
                    {hab.duracao && (
                      <div className="text-neutral-400">
                        Duração: <span className="text-neutral-200">{hab.duracao}</span>
                      </div>
                    )}
                    {hab.testeAcerto && (
                      <div className="text-neutral-400">
                        Acerto: <span className="text-cyan-300 font-medium">{hab.testeAcerto}</span>
                      </div>
                    )}
                    {hab.danoEfeito && (
                      <div className="text-neutral-400">
                        Dano/Efeito: <span className="text-rose-300 font-medium">{hab.danoEfeito}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION: CONDIÇÕES & REGRAS BÁSICAS */}
      {activeSection === 'regras' && (
        <div className="space-y-6">
          <div className="p-5 rounded-xl border border-neutral-800 bg-neutral-900/40 space-y-3">
            <h3 className="font-cinzel text-xl font-bold text-neutral-100">
              Condições e Status de Combate
            </h3>
            <p className="text-xs text-neutral-400 leading-relaxed">
              O sistema utiliza condições táteis que representam vantagens e desvantagens de posicionamento durante os embates em Hallownest e Pharloom.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
              {SYSTEM_CONDITIONS.map((cond) => (
                <div key={cond.id} className="p-3.5 rounded-lg border border-neutral-800 bg-neutral-950/60 space-y-1">
                  <div className="font-semibold text-neutral-200 text-sm flex items-center justify-between">
                    <span>{cond.nome}</span>
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {cond.descricao}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Core system attributes summary */}
          <div className="p-5 rounded-xl border border-neutral-800 bg-neutral-900/40 space-y-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-cyan-950 border border-cyan-800/40 text-cyan-300 font-mono text-[11px] font-bold">
                  Regra Oficial
                </span>
                <h3 className="font-cinzel text-xl font-bold text-neutral-100">
                  Distribuição de Atributos (7 Pontos Livres)
                </h3>
              </div>
              <p className="text-xs text-neutral-300 mt-1.5 leading-relaxed">
                Na criação de personagens, a distribuição é de <strong>7 pontos livres</strong>. A escolha é do jogador para aumentar os atributos e gastar os pontos <strong>onde e como ele quiser</strong>. Os modificadores de raça e origem são somados diretamente a essa base.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                { nome: 'Força (FOR)', pericias: 'Atletismo, Luta', desc: 'Poderio muscular, vigor para manejar ferrões pesados e combate corpo a corpo.' },
                { nome: 'Constituição (CON)', pericias: 'Fortitude, Resistência', desc: 'Dureza da carapaça, determinação biológica, fôlego e pontos de vida máximos.' },
                { nome: 'Destreza (DES)', pericias: 'Acrobacia, Furtividade, Pontaria, Prestidigitação', desc: 'Agilidade, evasão, ataques à distância com disparos e movimentos silenciosos.' },
                { nome: 'Inteligência (INT)', pericias: 'Investigação, Medicina, Ofício, Tecnologia', desc: 'Raciocínio lógico, conhecimento de mecanismos antigos, alquimia e anatomia.' },
                { nome: 'Sabedoria (SAB)', pericias: 'Percepção, Sobrevivência, Intuição, Vontade, Ocultismo', desc: 'Sensibilidade aos sussurros de Hallownest, sexto sentido e canalização mística.' },
                { nome: 'Carisma (CAR)', pericias: 'Atuação, Diplomacia, Enganação, Intimidação, Domesticação', desc: 'Presença magnética, expressão artística, influência social e vínculo com feras.' },
              ].map((att) => (
                <div key={att.nome} className="p-3.5 rounded-lg border border-neutral-800/80 bg-neutral-950/60 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-cyan-300 uppercase tracking-wider">{att.nome}</span>
                  </div>
                  <div className="text-[10px] font-mono text-neutral-400">
                    Perícias: <span className="text-neutral-200">{att.pericias}</span>
                  </div>
                  <p className="text-neutral-400 text-[11px] leading-relaxed">{att.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* TABELA OFICIAL DE PV E PM POR CLASSE */}
          <div className="p-5 rounded-xl border border-neutral-800 bg-neutral-900/40 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-rose-950 border border-rose-800/40 text-rose-300 font-mono text-[11px] font-bold">
                    Vitalidade & Alma
                  </span>
                  <h3 className="font-cinzel text-xl font-bold text-neutral-100">
                    Tabela Oficial de PV e PM por Classe
                  </h3>
                </div>
                <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                  Valores base de vida e magia, taxa de ganho por nível e perfil de combate de cada classe.
                </p>
              </div>

              <div className="p-2.5 rounded-lg bg-neutral-950 border border-neutral-800 text-[11px] font-mono text-neutral-300 space-y-0.5">
                <div>PV = PV inicial + CON + ((Nível - 1) × PV por nível)</div>
                <div>PM = PM inicial + ((Nível - 1) × PM por nível)</div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-neutral-800 bg-neutral-950/70 text-neutral-400 font-mono text-[11px]">
                    <th className="py-2.5 px-3 font-semibold">Classe</th>
                    <th className="py-2.5 px-3 text-rose-300 font-semibold text-right">PV Inicial</th>
                    <th className="py-2.5 px-3 text-rose-400/80 font-semibold text-right">PV por Nível</th>
                    <th className="py-2.5 px-3 text-cyan-300 font-semibold text-right">PM Inicial</th>
                    <th className="py-2.5 px-3 text-cyan-400/80 font-semibold text-right">PM por Nível</th>
                    <th className="py-2.5 px-3 text-amber-300 font-semibold text-left">Perfil de Resistência</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800/50 font-mono">
                  {[
                    { classe: 'Defensor', pvIni: 18, pvNiv: '+8', pmIni: 4, pmNiv: '+2', perfil: '★★★★★ PV / ★ PM' },
                    { classe: 'Cavaleiro', pvIni: 16, pvNiv: '+7', pmIni: 5, pmNiv: '+2', perfil: '★★★★ PV / ★★ PM' },
                    { classe: 'Duelista', pvIni: 14, pvNiv: '+7', pmIni: 6, pmNiv: '+3', perfil: '★★★★ PV / ★★★ PM' },
                    { classe: 'Domador', pvIni: 13, pvNiv: '+6', pmIni: 8, pmNiv: '+3', perfil: '★★★ PV / ★★★★ PM' },
                    { classe: 'Lanceiro', pvIni: 13, pvNiv: '+6', pmIni: 6, pmNiv: '+3', perfil: '★★★ PV / ★★★ PM' },
                    { classe: 'Caçador', pvIni: 12, pvNiv: '+6', pmIni: 6, pmNiv: '+3', perfil: '★★★ PV / ★★★ PM' },
                    { classe: 'Ladino', pvIni: 10, pvNiv: '+5', pmIni: 7, pmNiv: '+3', perfil: '★★ PV / ★★★★ PM' },
                    { classe: 'Músico', pvIni: 11, pvNiv: '+5', pmIni: 10, pmNiv: '+4', perfil: '★★ PV / ★★★★★ PM' },
                    { classe: 'Clérigo', pvIni: 13, pvNiv: '+6', pmIni: 10, pmNiv: '+4', perfil: '★★★ PV / ★★★★★ PM' },
                    { classe: 'Xamã', pvIni: 9, pvNiv: '+4', pmIni: 14, pmNiv: '+5', perfil: '★ PV / ★★★★★ PM' },
                  ].map((row) => (
                    <tr key={row.classe} className="hover:bg-neutral-950/40 transition-colors">
                      <td className="py-2.5 px-3 font-cinzel font-bold text-neutral-100">{row.classe}</td>
                      <td className="py-2.5 px-3 text-right font-bold text-rose-300">{row.pvIni}</td>
                      <td className="py-2.5 px-3 text-right text-rose-400">{row.pvNiv}</td>
                      <td className="py-2.5 px-3 text-right font-bold text-cyan-300">{row.pmIni}</td>
                      <td className="py-2.5 px-3 text-right text-cyan-400">{row.pmNiv}</td>
                      <td className="py-2.5 px-3 text-left text-amber-300/90 text-[11px]">{row.perfil}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Regra de Arquitetura: Atributo != Perícia != Bônus */}
          <div className="p-4 rounded-xl border border-amber-800/40 bg-amber-950/20 text-xs space-y-2 text-neutral-300">
            <div className="flex items-center gap-2 font-bold text-amber-300 text-sm">
              <Info className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Princípio Fundamental: Atributo ≠ Perícia ≠ Bônus de Classe</span>
            </div>
            <p className="text-neutral-400 leading-relaxed text-[11px]">
              O sistema mantém os papéis estritamente separados:
            </p>
            <ul className="list-disc list-inside space-y-1 text-neutral-300 text-[11px]">
              <li><strong>Furtividade</strong> = Destreza + Treinamento (+2) + Bônus circunstanciais.</li>
              <li><strong>Ataque Corpo a Corpo</strong> = 1d20 + Luta (cujo atributo base é sempre <strong>Força</strong>).</li>
              <li><strong>Ataque à Distância</strong> = 1d20 + Pontaria (cujo atributo base é sempre <strong>Destreza</strong>).</li>
              <li>Habilidades de classe aplicam modificadores adicionais sem adulterar a perícia base (ex: <em>Ataque Furtivo</em> soma Destreza na rolagem de dano mantendo Luta vinculada à Força).</li>
            </ul>
          </div>

          {/* Perícias agrupadas por atributo */}
          <div className="p-5 rounded-xl border border-neutral-800 bg-neutral-900/40 space-y-4">
            <div>
              <h3 className="font-cinzel text-xl font-bold text-neutral-100">
                Tabela Oficial de Perícias por Atributo
              </h3>
              <p className="text-xs text-neutral-400 mt-1">
                Todas as 22 perícias do sistema organizadas sob seu respectivo atributo base.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-1">
              {(
                [
                  { attr: 'Força', sigla: 'FOR', skills: ['atletismo', 'luta'], color: 'border-amber-800/50 text-amber-300' },
                  { attr: 'Constituição', sigla: 'CON', skills: ['fortitude', 'resistencia'], color: 'border-emerald-800/50 text-emerald-300' },
                  { attr: 'Destreza', sigla: 'DES', skills: ['acrobacia', 'furtividade', 'pontaria', 'prestidigitacao'], color: 'border-cyan-800/50 text-cyan-300' },
                  { attr: 'Inteligência', sigla: 'INT', skills: ['investigacao', 'medicina', 'oficio', 'tecnologia'], color: 'border-blue-800/50 text-blue-300' },
                  { attr: 'Sabedoria', sigla: 'SAB', skills: ['percepcao', 'sobrevivencia', 'intuicao', 'vontade', 'ocultismo'], color: 'border-purple-800/50 text-purple-300' },
                  { attr: 'Carisma', sigla: 'CAR', skills: ['atuacao', 'diplomacia', 'enganacao', 'intimidacao', 'domesticacao'], color: 'border-rose-800/50 text-rose-300' },
                ] as const
              ).map(({ attr, sigla, skills, color }) => (
                <div key={attr} className={`p-4 rounded-xl border bg-neutral-950/70 space-y-3 ${color.split(' ')[0]}`}>
                  <div className="flex items-center justify-between border-b border-neutral-800/80 pb-2">
                    <span className="font-bold text-sm font-cinzel text-neutral-100">{attr}</span>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded border bg-neutral-900 ${color}`}>
                      {sigla}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {skills.map((skId) => {
                      const sk = SYSTEM_SKILLS.find((s) => s.id === skId);
                      if (!sk) return null;
                      return (
                        <div key={sk.id} className="text-xs space-y-0.5">
                          <div className="font-semibold text-neutral-200">{sk.nome}</div>
                          <div className="text-[11px] text-neutral-400 leading-snug">{sk.descricao}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
