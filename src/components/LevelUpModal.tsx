import React, { useState, useMemo } from 'react';
import { Character, AttributeKey, Ability } from '../types/rpg';
import { SYSTEM_CLASSES } from '../data/classes';
import { SYSTEM_RACES } from '../data/races';
import { SYSTEM_ORIGINS } from '../data/origins';
import { SYSTEM_DEITIES } from '../data/devotions';
import {
  calculateDerivedStats,
  calculateClassSkillPointsAvailable,
} from '../utils/calculations';
import {
  TrendingUp,
  Heart,
  Sparkles,
  Award,
  BookOpen,
  Check,
  X,
  ChevronRight,
  Shield,
  Minus,
  Plus,
  Zap,
  Flame,
  Search,
  CheckCircle2,
  Info,
  Dices,
  Coins,
} from 'lucide-react';

interface LevelUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  character: Character;
  onConfirmLevelUp: (
    newLevel: number,
    healToMax: boolean,
    newClassAbilitiesIds: string[],
    attributeIncreases: Partial<Record<AttributeKey, number>>,
    newDevotionGiftsIds: string[]
  ) => void;
}

export const LevelUpModal: React.FC<LevelUpModalProps> = ({
  isOpen,
  onClose,
  character,
  onConfirmLevelUp,
}) => {
  const currentLevel = character.nivel || 1;
  const [targetLevel, setTargetLevel] = useState<number>(Math.min(20, currentLevel + 1));
  const [healToMax, setHealToMax] = useState<boolean>(true);

  // Choice mode for single level up: 'habilidade' | 'atributo'
  const [choiceType, setChoiceType] = useState<'habilidade' | 'atributo'>('habilidade');

  // Selected new class abilities IDs
  const [selectedClassAbilities, setSelectedClassAbilities] = useState<string[]>([]);

  // Selected attribute points allocation
  const [attributePoints, setAttributePoints] = useState<Record<AttributeKey, number>>({
    forca: 0,
    constituicao: 0,
    destreza: 0,
    inteligencia: 0,
    sabedoria: 0,
    carisma: 0,
  });

  // Selected new devotion gifts IDs (unlocked every 10 levels)
  const [selectedDevotionGifts, setSelectedDevotionGifts] = useState<string[]>([]);

  // Search filter for class abilities
  const [abilitySearch, setAbilitySearch] = useState<string>('');

  if (!isOpen) return null;

  const cls = SYSTEM_CLASSES.find((c) => c.id === character.classeId);
  const race = SYSTEM_RACES.find((r) => r.id === character.racaId);
  const origin = SYSTEM_ORIGINS.find((o) => o.id === character.origemId);
  const deity = SYSTEM_DEITIES.find((d) => d.id === character.devocao?.divindadeId);

  const deltaLevel = Math.max(0, targetLevel - currentLevel);

  // Available class abilities not yet known by character
  const availableClassAbilities = (cls?.habilidades || []).filter(
    (h) => !character.habilidadesIds.includes(h.id)
  );

  const filteredClassAbilities = availableClassAbilities.filter((h) => {
    const s = abilitySearch.toLowerCase();
    return (
      h.nome.toLowerCase().includes(s) ||
      h.descricao.toLowerCase().includes(s) ||
      (h.tipoAcao && h.tipoAcao.toLowerCase().includes(s)) ||
      (h.danoEfeito && h.danoEfeito.toLowerCase().includes(s))
    );
  });

  // Devotion gifts calculations:
  // Level 1-9: 2 gifts
  // Level 10-19: 3 gifts (+1 at level 10)
  // Level 20: 4 gifts (+1 at level 20)
  const currentMaxDevotionGifts = 2 + Math.floor(currentLevel / 10);
  const targetMaxDevotionGifts = 2 + Math.floor(targetLevel / 10);
  const alreadyChosenDevotionGifts = character.devocao?.dadivasEscolhidasIds || [];

  // Available deity gifts not yet in character devotion
  const availableDeityGifts = deity
    ? deity.dadivas.filter((g) => !alreadyChosenDevotionGifts.includes(g.id))
    : [];

  const neededDevotionGiftsCount = character.devocao
    ? Math.min(
        availableDeityGifts.length,
        Math.max(0, targetMaxDevotionGifts - alreadyChosenDevotionGifts.length)
      )
    : 0;

  // Total choices allocated by player (abilities + attribute points)
  const totalAttrPointsAllocated = Object.values(attributePoints).reduce((a, b) => a + (b || 0), 0);
  const totalChoicesAllocated = selectedClassAbilities.length + totalAttrPointsAllocated;
  const remainingChoices = Math.max(0, deltaLevel - totalChoicesAllocated);

  // Effective preview stats with attribute increases
  const previewBaseAttrs = { ...character.atributosBase };
  (Object.keys(attributePoints) as AttributeKey[]).forEach((key) => {
    previewBaseAttrs[key] = (previewBaseAttrs[key] || 0) + (attributePoints[key] || 0);
  });

  const previewChar: Character = {
    ...character,
    nivel: targetLevel,
    atributosBase: previewBaseAttrs,
  };
  const targetStats = calculateDerivedStats(previewChar);

  // Toggle selection of class ability
  const handleToggleClassAbility = (abilityId: string) => {
    if (selectedClassAbilities.includes(abilityId)) {
      setSelectedClassAbilities(selectedClassAbilities.filter((id) => id !== abilityId));
    } else {
      if (deltaLevel === 1) {
        // Single level: replace choice
        setSelectedClassAbilities([abilityId]);
        setAttributePoints({
          forca: 0,
          constituicao: 0,
          destreza: 0,
          inteligencia: 0,
          sabedoria: 0,
          carisma: 0,
        });
      } else {
        if (remainingChoices > 0) {
          setSelectedClassAbilities([...selectedClassAbilities, abilityId]);
        }
      }
    }
  };

  // Adjust attribute points
  const handleIncreaseAttribute = (attr: AttributeKey) => {
    if (deltaLevel === 1) {
      setSelectedClassAbilities([]);
      setAttributePoints({
        forca: attr === 'forca' ? 1 : 0,
        constituicao: attr === 'constituicao' ? 1 : 0,
        destreza: attr === 'destreza' ? 1 : 0,
        inteligencia: attr === 'inteligencia' ? 1 : 0,
        sabedoria: attr === 'sabedoria' ? 1 : 0,
        carisma: attr === 'carisma' ? 1 : 0,
      });
    } else {
      if (remainingChoices > 0) {
        setAttributePoints({
          ...attributePoints,
          [attr]: (attributePoints[attr] || 0) + 1,
        });
      }
    }
  };

  const handleDecreaseAttribute = (attr: AttributeKey) => {
    if ((attributePoints[attr] || 0) > 0) {
      setAttributePoints({
        ...attributePoints,
        [attr]: (attributePoints[attr] || 0) - 1,
      });
    }
  };

  // Toggle selection of devotion gifts
  const handleToggleDevotionGift = (giftId: string) => {
    if (selectedDevotionGifts.includes(giftId)) {
      setSelectedDevotionGifts(selectedDevotionGifts.filter((id) => id !== giftId));
    } else {
      if (selectedDevotionGifts.length < neededDevotionGiftsCount) {
        setSelectedDevotionGifts([...selectedDevotionGifts, giftId]);
      }
    }
  };

  // Validation before confirm
  const canConfirm =
    deltaLevel === 0 ||
    (totalChoicesAllocated === deltaLevel &&
      (neededDevotionGiftsCount === 0 || selectedDevotionGifts.length === neededDevotionGiftsCount));

  const handleConfirm = () => {
    onConfirmLevelUp(
      targetLevel,
      healToMax,
      selectedClassAbilities,
      attributePoints,
      selectedDevotionGifts
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-neutral-950/85 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-neutral-900 border border-neutral-700/80 rounded-2xl shadow-2xl overflow-hidden my-6 animate-in fade-in zoom-in-95 duration-200">
        {/* Glow accent line */}
        <div className="h-1 bg-gradient-to-r from-amber-500 via-cyan-400 to-amber-500" />

        {/* Modal Header */}
        <div className="p-5 sm:p-6 border-b border-neutral-800 flex items-start justify-between bg-neutral-950/60">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-br from-amber-500/20 to-cyan-500/20 border border-amber-500/40 rounded-xl text-amber-400 shadow-inner">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
                  Evolução do Receptáculo
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800 font-mono">
                  {cls?.nome || 'Classe'}
                </span>
              </div>
              <h2 className="font-cinzel text-xl sm:text-2xl font-bold text-neutral-100">
                Subir Nível: {character.nome}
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
        <div className="p-5 sm:p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Level Transition Selector */}
          <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="text-center">
                <span className="text-[10px] uppercase font-bold text-neutral-500 block">Nível Atual</span>
                <span className="font-mono text-2xl font-black text-neutral-300">Nv. {currentLevel}</span>
              </div>

              <ChevronRight className="w-6 h-6 text-amber-400 shrink-0" />

              <div className="text-center">
                <span className="text-[10px] uppercase font-bold text-amber-400 block">Novo Nível Alvo</span>
                <span className="font-mono text-3xl font-black text-amber-300">Nv. {targetLevel}</span>
              </div>
            </div>

            {/* Target level controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={targetLevel <= 1}
                onClick={() => {
                  const n = Math.max(1, targetLevel - 1);
                  setTargetLevel(n);
                  setSelectedClassAbilities([]);
                  setAttributePoints({
                    forca: 0,
                    constituicao: 0,
                    destreza: 0,
                    inteligencia: 0,
                    sabedoria: 0,
                    carisma: 0,
                  });
                  setSelectedDevotionGifts([]);
                }}
                className="p-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 disabled:opacity-40 disabled:hover:bg-neutral-800 text-neutral-300 transition-colors cursor-pointer"
                title="Diminuir nível"
              >
                <Minus className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  const n = Math.min(20, currentLevel + 1);
                  setTargetLevel(n);
                  setSelectedClassAbilities([]);
                  setAttributePoints({
                    forca: 0,
                    constituicao: 0,
                    destreza: 0,
                    inteligencia: 0,
                    sabedoria: 0,
                    carisma: 0,
                  });
                  setSelectedDevotionGifts([]);
                }}
                className="px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-xs font-bold font-mono transition-colors cursor-pointer"
              >
                +1 (Nv. {Math.min(20, currentLevel + 1)})
              </button>

              <button
                type="button"
                disabled={targetLevel >= 20}
                onClick={() => {
                  const n = Math.min(20, targetLevel + 1);
                  setTargetLevel(n);
                  setSelectedClassAbilities([]);
                  setAttributePoints({
                    forca: 0,
                    constituicao: 0,
                    destreza: 0,
                    inteligencia: 0,
                    sabedoria: 0,
                    carisma: 0,
                  });
                  setSelectedDevotionGifts([]);
                }}
                className="p-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 disabled:opacity-40 disabled:hover:bg-neutral-800 text-neutral-300 transition-colors cursor-pointer"
                title="Aumentar nível"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Automatic Gains Summary (PV, PM, Geo, Perícias, Slots) */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs">
            <div className="p-3 rounded-xl bg-neutral-950/70 border border-rose-900/40 space-y-1">
              <span className="text-[10px] uppercase font-bold text-rose-400 flex items-center gap-1">
                <Heart className="w-3 h-3 fill-rose-500 text-rose-500" />
                PV Máximo
              </span>
              <div className="font-mono text-base font-bold text-neutral-200">
                {character.pvMax} ➔ <span className="text-rose-300 text-lg">{targetStats.pvSugerido}</span>
              </div>
              <span className="text-[10px] text-rose-400 font-mono">
                +{targetStats.pvSugerido - character.pvMax} PV
              </span>
            </div>

            <div className="p-3 rounded-xl bg-neutral-950/70 border border-cyan-900/40 space-y-1">
              <span className="text-[10px] uppercase font-bold text-cyan-400 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-cyan-400" />
                PM Máximo
              </span>
              <div className="font-mono text-base font-bold text-neutral-200">
                {character.pmMax} ➔ <span className="text-cyan-300 text-lg">{targetStats.pmSugerido}</span>
              </div>
              <span className="text-[10px] text-cyan-400 font-mono">
                +{targetStats.pmSugerido - character.pmMax} PM
              </span>
            </div>

            <div className="p-3 rounded-xl bg-neutral-950/70 border border-amber-900/40 space-y-1">
              <span className="text-[10px] uppercase font-bold text-amber-400 flex items-center gap-1">
                <Coins className="w-3 h-3 text-amber-400" />
                Recompensa Geo
              </span>
              <div className="font-mono text-base font-bold text-amber-300">
                +{deltaLevel * 30} Geo
              </div>
              <span className="text-[10px] text-amber-400/80 font-mono">
                +30 Geo/nível
              </span>
            </div>

            <div className="p-3 rounded-xl bg-neutral-950/70 border border-amber-900/40 space-y-1">
              <span className="text-[10px] uppercase font-bold text-amber-400 flex items-center gap-1">
                <Award className="w-3 h-3 text-amber-400" />
                Perícias Classe
              </span>
              <div className="font-mono text-base font-bold text-neutral-200">
                {calculateClassSkillPointsAvailable(currentLevel, cls?.pontosPericiaIniciais || 5)} ➔{' '}
                <span className="text-amber-300 text-lg">
                  {calculateClassSkillPointsAvailable(targetLevel, cls?.pontosPericiaIniciais || 5)}
                </span>
              </div>
              <span className="text-[10px] text-neutral-400">
                {calculateClassSkillPointsAvailable(targetLevel, cls?.pontosPericiaIniciais || 5) >
                calculateClassSkillPointsAvailable(currentLevel, cls?.pontosPericiaIniciais || 5)
                  ? '⭐ Novo ponto!'
                  : 'Sem novo marco'}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-neutral-950/70 border border-indigo-900/40 space-y-1">
              <span className="text-[10px] uppercase font-bold text-indigo-400 flex items-center gap-1">
                <BookOpen className="w-3 h-3 text-indigo-400" />
                Grimório / Slots
              </span>
              <div className="font-mono text-base font-bold text-neutral-200">
                {cls?.id === 'xama'
                  ? Math.min(45, Math.max(3, targetLevel * 2))
                  : Math.min(20, Math.max(1, targetLevel))}{' '}
                espaços
              </div>
              <span className="text-[10px] text-neutral-400">Capacidade</span>
            </div>
          </div>

          {/* CORE RULE CHOICE: Nova Habilidade de Classe OU +1 Ponto de Atributo */}
          {deltaLevel > 0 && (
            <div className="p-4 sm:p-5 rounded-2xl bg-neutral-950 border border-amber-500/30 space-y-4 shadow-lg">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-800 pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
                      Decisão por Nível Upado
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-mono font-bold">
                      {remainingChoices === 0 ? '✓ Escolha Feita' : `Restam ${remainingChoices} escolha(s)`}
                    </span>
                  </div>
                  <h3 className="font-cinzel text-base sm:text-lg font-bold text-neutral-100 mt-0.5">
                    Habilidade de Classe OU Aumento de Atributo (+1)
                  </h3>
                  <p className="text-xs text-neutral-400">
                    A cada nível upado, o jogador pode decidir entre pegar uma nova habilidade de sua classe ou ganhar 1 ponto para aumentar atributos.
                  </p>
                </div>

                {/* Single level toggle tabs */}
                {deltaLevel === 1 && (
                  <div className="flex items-center p-1 bg-neutral-900 rounded-xl border border-neutral-800 self-start sm:self-auto shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setChoiceType('habilidade');
                        setAttributePoints({
                          forca: 0,
                          constituicao: 0,
                          destreza: 0,
                          inteligencia: 0,
                          sabedoria: 0,
                          carisma: 0,
                        });
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                        choiceType === 'habilidade'
                          ? 'bg-cyan-500 text-neutral-950 shadow-sm'
                          : 'text-neutral-400 hover:text-neutral-200'
                      }`}
                    >
                      <Zap className="w-3.5 h-3.5" />
                      <span>Nova Habilidade</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setChoiceType('atributo');
                        setSelectedClassAbilities([]);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                        choiceType === 'atributo'
                          ? 'bg-amber-500 text-neutral-950 shadow-sm'
                          : 'text-neutral-400 hover:text-neutral-200'
                      }`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>+1 Atributo</span>
                    </button>
                  </div>
                )}
              </div>

              {/* OPTION 1: CHOOSE NEW CLASS ABILITIES */}
              {(deltaLevel > 1 || choiceType === 'habilidade') && (
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-cyan-400" />
                      <span className="text-xs font-bold text-neutral-200 uppercase tracking-wider">
                        Habilidades Disponíveis de {cls?.nome || 'Classe'}
                      </span>
                      <span className="text-[11px] font-mono text-neutral-400">
                        ({selectedClassAbilities.length} selecionada(s))
                      </span>
                    </div>

                    <div className="relative w-full sm:w-64">
                      <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Buscar habilidade da classe..."
                        value={abilitySearch}
                        onChange={(e) => setAbilitySearch(e.target.value)}
                        className="w-full bg-neutral-900 border border-neutral-800 text-xs pl-8 pr-3 py-1.5 rounded-lg text-neutral-200 focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                  </div>

                  {availableClassAbilities.length === 0 ? (
                    <div className="p-4 rounded-xl bg-neutral-900/60 border border-neutral-800 text-center text-xs text-neutral-400">
                      Você já domina todas as habilidades do moveset desta classe! Selecione a opção de <strong>+1 Ponto de Atributo</strong>.
                    </div>
                  ) : filteredClassAbilities.length === 0 ? (
                    <div className="p-4 rounded-xl bg-neutral-900/60 border border-neutral-800 text-center text-xs text-neutral-400">
                      Nenhuma habilidade encontrada com o filtro atual.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-60 overflow-y-auto pr-1">
                      {filteredClassAbilities.map((hab) => {
                        const isSelected = selectedClassAbilities.includes(hab.id);
                        return (
                          <div
                            key={hab.id}
                            onClick={() => handleToggleClassAbility(hab.id)}
                            className={`p-3 rounded-xl border transition-all cursor-pointer flex flex-col justify-between space-y-1.5 ${
                              isSelected
                                ? 'bg-cyan-950/70 border-cyan-400 shadow-md shadow-cyan-950/40 ring-1 ring-cyan-400'
                                : 'bg-neutral-900/70 border-neutral-800 hover:border-neutral-700 hover:bg-neutral-900'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <div
                                  className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                                    isSelected
                                      ? 'bg-cyan-400 border-cyan-300 text-neutral-950'
                                      : 'border-neutral-700 bg-neutral-950'
                                  }`}
                                >
                                  {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                                </div>
                                <span className={`font-cinzel text-xs font-bold ${isSelected ? 'text-cyan-200' : 'text-neutral-200'}`}>
                                  {hab.nome}
                                </span>
                              </div>

                              <div className="flex items-center gap-1.5 font-mono text-[10px]">
                                <span className="px-1.5 py-0.5 rounded bg-neutral-950 border border-neutral-800 text-neutral-400">
                                  {hab.tipoAcao}
                                </span>
                                <span className="px-1.5 py-0.5 rounded bg-cyan-950 border border-cyan-800 text-cyan-300 font-bold">
                                  {hab.custoPM > 0 ? `${hab.custoPM} PM` : 'Passiva'}
                                </span>
                              </div>
                            </div>

                            <p className="text-[11px] text-neutral-300 line-clamp-2 leading-relaxed">
                              {hab.descricao}
                            </p>

                            {(hab.testeAcerto || hab.danoEfeito) && (
                              <div className="text-[10px] font-mono text-rose-300 pt-1 border-t border-neutral-800/60 truncate">
                                {hab.testeAcerto && `Acerto: ${hab.testeAcerto} `}
                                {hab.danoEfeito && `· Dano: ${hab.danoEfeito}`}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* OPTION 2: ALLOCATE ATTRIBUTE POINTS */}
              {(deltaLevel > 1 || choiceType === 'atributo') && (
                <div className="space-y-3 pt-2 border-t border-neutral-800/80">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Plus className="w-4 h-4 text-amber-400" />
                      <span className="text-xs font-bold text-neutral-200 uppercase tracking-wider">
                        Aumentar Atributos (+1 Ponto)
                      </span>
                      <span className="text-[11px] font-mono text-amber-400 font-bold">
                        ({totalAttrPointsAllocated} ponto(s) investido(s))
                      </span>
                    </div>

                    {deltaLevel > 1 && remainingChoices > 0 && (
                      <span className="text-[11px] text-neutral-400 font-mono">
                        Disponíveis para gastar: {remainingChoices}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                    {(
                      [
                        { key: 'forca' as const, label: 'Força', short: 'FOR', hint: 'Luta & Dano' },
                        { key: 'constituicao' as const, label: 'Constituição', short: 'CON', hint: '+1 PV Máximo' },
                        { key: 'destreza' as const, label: 'Destreza', short: 'DES', hint: '+1 Defesa' },
                        { key: 'inteligencia' as const, label: 'Inteligência', short: 'INT', hint: 'Investigação' },
                        { key: 'sabedoria' as const, label: 'Sabedoria', short: 'SAB', hint: 'Percepção/Mística' },
                        { key: 'carisma' as const, label: 'Carisma', short: 'CAR', hint: 'Atuação/Presença' },
                      ]
                    ).map(({ key, label, short, hint }) => {
                      const currentVal = character.atributosBase[key] || 0;
                      const added = attributePoints[key] || 0;
                      const isInvested = added > 0;

                      return (
                        <div
                          key={key}
                          className={`p-3 rounded-xl border text-center flex flex-col justify-between space-y-2 transition-all ${
                            isInvested
                              ? 'bg-amber-950/60 border-amber-400 shadow-md ring-1 ring-amber-400'
                              : 'bg-neutral-900 border-neutral-800'
                          }`}
                        >
                          <div>
                            <span className="text-[11px] font-bold text-neutral-200 block">{label}</span>
                            <span className="text-[9px] text-neutral-500 block truncate">{hint}</span>
                          </div>

                          <div className="font-mono text-2xl font-black text-neutral-100 tabular-nums">
                            {currentVal + added >= 0 ? `+${currentVal + added}` : currentVal + added}
                            {added > 0 && (
                              <span className="text-amber-400 text-xs ml-1 font-bold">
                                (+{added})
                              </span>
                            )}
                          </div>

                          <div className="flex items-center justify-center gap-1.5">
                            {deltaLevel > 1 && (
                              <button
                                type="button"
                                disabled={added <= 0}
                                onClick={() => handleDecreaseAttribute(key)}
                                className="w-6 h-6 rounded bg-neutral-800 hover:bg-neutral-700 disabled:opacity-30 disabled:hover:bg-neutral-800 text-neutral-300 flex items-center justify-center text-xs font-bold cursor-pointer"
                              >
                                -
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => handleIncreaseAttribute(key)}
                              className={`flex-1 py-1 px-2 rounded-lg text-xs font-bold font-mono transition-all cursor-pointer flex items-center justify-center gap-1 ${
                                isInvested
                                  ? 'bg-amber-500 text-neutral-950'
                                  : 'bg-neutral-800 hover:bg-amber-500 hover:text-neutral-950 text-neutral-200 border border-neutral-700'
                              }`}
                            >
                              <Plus className="w-3 h-3" />
                              <span>{isInvested ? '+1' : '+1'}</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* MILESTONE DEVOÇÃO A CADA 10 NÍVEIS (Nível 10 e Nível 20) */}
          {character.devocao && deity && neededDevotionGiftsCount > 0 && (
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-amber-950/40 via-neutral-950 to-neutral-950 border-2 border-amber-500/50 space-y-4 shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-amber-500/30 pb-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{deity.simbolo || '✨'}</span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-amber-500 text-neutral-950">
                        Marco Sagrado Nível {targetLevel >= 20 ? '20' : '10'}
                      </span>
                      <span className="text-xs font-mono text-amber-300 font-bold">
                        {character.devocao.divindadeNome}
                      </span>
                    </div>
                    <h3 className="font-cinzel text-lg font-bold text-amber-200 mt-0.5">
                      Nova Dádiva Divina Desbloqueada!
                    </h3>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs font-mono font-bold text-amber-300">
                    Escolha {neededDevotionGiftsCount} nova(s) dádiva(s)
                  </span>
                  <span className="block text-[10px] text-neutral-400">
                    Selecionadas: {selectedDevotionGifts.length} de {neededDevotionGiftsCount}
                  </span>
                </div>
              </div>

              <p className="text-xs text-neutral-300 leading-relaxed italic bg-amber-950/20 p-2.5 rounded-lg border border-amber-500/20">
                "{deity.dogmaCitacao}" — A cada 10 níveis, sua devoção aprofundada canaliza um novo milagre direto da divindade para o receptáculo.
              </p>

              {/* List of deity gifts */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-60 overflow-y-auto pr-1">
                {deity.dadivas.map((dadiva) => {
                  const alreadyOwned = alreadyChosenDevotionGifts.includes(dadiva.id);
                  const isSelected = selectedDevotionGifts.includes(dadiva.id);

                  return (
                    <div
                      key={dadiva.id}
                      onClick={() => !alreadyOwned && handleToggleDevotionGift(dadiva.id)}
                      className={`p-3 rounded-xl border transition-all flex flex-col justify-between space-y-1.5 ${
                        alreadyOwned
                          ? 'bg-neutral-950/50 border-neutral-800 opacity-60 cursor-not-allowed'
                          : isSelected
                          ? 'bg-amber-950/70 border-amber-400 shadow-md ring-1 ring-amber-400 cursor-pointer'
                          : 'bg-neutral-900/70 border-neutral-800 hover:border-amber-500/50 hover:bg-neutral-900 cursor-pointer'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                              alreadyOwned
                                ? 'bg-neutral-800 border-neutral-700 text-neutral-400'
                                : isSelected
                                ? 'bg-amber-400 border-amber-300 text-neutral-950'
                                : 'border-neutral-700 bg-neutral-950'
                            }`}
                          >
                            {(alreadyOwned || isSelected) && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                          <span
                            className={`font-cinzel text-xs font-bold ${
                              alreadyOwned ? 'text-neutral-400' : isSelected ? 'text-amber-200' : 'text-neutral-200'
                            }`}
                          >
                            {dadiva.nome}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5 font-mono text-[10px]">
                          {alreadyOwned ? (
                            <span className="px-1.5 py-0.5 rounded bg-neutral-800 text-neutral-400">
                              Já Adquirida
                            </span>
                          ) : (
                            <span className="px-1.5 py-0.5 rounded bg-amber-950 border border-amber-800 text-amber-300 font-bold">
                              {dadiva.custoPM > 0 ? `${dadiva.custoPM} PM` : 'Passiva'}
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="text-[11px] text-neutral-300 line-clamp-2 leading-relaxed">
                        {dadiva.descricao}
                      </p>

                      {(dadiva.testeAcerto || dadiva.danoEfeito) && (
                        <div className="text-[10px] font-mono text-amber-300/90 pt-1 border-t border-neutral-800/60 truncate">
                          {dadiva.testeAcerto && `Acerto: ${dadiva.testeAcerto} `}
                          {dadiva.danoEfeito && `· Dano: ${dadiva.danoEfeito}`}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Restoration Option */}
          <div className="p-4 rounded-xl bg-neutral-950/90 border border-neutral-800 space-y-2">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={healToMax}
                onChange={(e) => setHealToMax(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded text-amber-500 focus:ring-amber-500 bg-neutral-900 border-neutral-700 cursor-pointer"
              />
              <div>
                <span className="text-xs font-bold text-neutral-200 block">
                  Restaurar PV e PM atuais ao máximo com a evolução
                </span>
                <span className="text-[11px] text-neutral-400 block mt-0.5">
                  Se marcado, seus Pontos de Vida atuais serão restaurados para {targetStats.pvSugerido} e Alma/PM para {targetStats.pmSugerido}.
                </span>
              </div>
            </label>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-5 sm:p-6 border-t border-neutral-800 bg-neutral-950/60 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-neutral-400">
            {deltaLevel > 0 && remainingChoices > 0 ? (
              <span className="text-rose-400 font-semibold">
                ⚠️ Faça todas as {deltaLevel} escolha(s) (Habilidade de Classe ou Atributo) para confirmar.
              </span>
            ) : neededDevotionGiftsCount > 0 && selectedDevotionGifts.length < neededDevotionGiftsCount ? (
              <span className="text-amber-400 font-semibold">
                ✨ Selecione sua nova Dádiva Divina do marco de nível {targetLevel >= 20 ? '20' : '10'}.
              </span>
            ) : (
              <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                Tudo pronto para a ascensão!
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl bg-neutral-800 hover:bg-neutral-750 text-neutral-300 text-xs font-semibold transition-colors cursor-pointer"
            >
              Cancelar
            </button>

            <button
              type="button"
              disabled={!canConfirm}
              onClick={handleConfirm}
              className="flex-1 sm:flex-initial px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 disabled:opacity-40 disabled:hover:scale-100 disabled:cursor-not-allowed text-neutral-950 font-bold text-sm shadow-lg shadow-amber-950/40 flex items-center justify-center gap-2 transition-all hover:scale-105 cursor-pointer border border-amber-300/40"
            >
              <TrendingUp className="w-4 h-4 stroke-[2.5]" />
              <span>Confirmar Evolução para Nível {targetLevel}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
