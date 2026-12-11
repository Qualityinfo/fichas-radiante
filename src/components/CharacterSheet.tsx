import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Character, RollResult, Equipment, AttributeKey, Attributes } from '../types/rpg';
import { SYSTEM_RACES } from '../data/races';
import { SYSTEM_ORIGINS } from '../data/origins';
import { SYSTEM_CLASSES } from '../data/classes';
import { SYSTEM_SKILLS, SYSTEM_CONDITIONS } from '../data/skills';
import { ALL_SYSTEM_EQUIPMENT, ItemEquipamento } from '../data/equipment';
import { SYSTEM_DEITIES, ALL_DEVOTION_GIFTS } from '../data/devotions';
import {
  calculateDerivedStats,
  calculateClassSkillPointsAvailable,
  getPvPmProgressionTable,
} from '../utils/calculations';
import { rollDice, soundFX } from '../utils/dice';
import { exportCharacterAsJson } from '../utils/storage';
import { ShopModal } from './ShopModal';
import { LevelUpModal } from './LevelUpModal';
import { PvPmProgressionModal } from './PvPmProgressionModal';
import {
  Heart,
  Sparkles,
  Shield,
  Wind,
  Coins,
  Dices,
  Plus,
  Minus,
  Trash2,
  Edit3,
  Download,
  Moon,
  Sun,
  Flame,
  Check,
  Zap,
  Info,
  Layers,
  Award,
  Search,
  ShoppingBag,
  Lock,
  BookOpen,
  TrendingUp,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  Sliders,
  X,
  ArrowUp,
} from 'lucide-react';

interface CharacterSheetProps {
  character: Character;
  onUpdateCharacter: (char: Character) => void;
  onNewRoll: (roll: RollResult) => void;
  onEditInWizard: () => void;
  onOpenDiceDrawer: () => void;
}

export const CharacterSheet: React.FC<CharacterSheetProps> = ({
  character,
  onUpdateCharacter,
  onNewRoll,
  onEditInWizard,
  onOpenDiceDrawer,
}) => {
  const [activeTab, setActiveTab] = useState<'combate' | 'habilidades' | 'pericias' | 'inventario' | 'biografia'>('combate');
  const [damageInput, setDamageInput] = useState<string>('');
  const [healInput, setHealInput] = useState<string>('');
  const [showAddAbilityModal, setShowAddAbilityModal] = useState(false);
  const [showAddItemModal, setShowAddItemModal] = useState(false);
  const [newItemName, setNewItemName] = useState('');
  const [newItemType, setNewItemType] = useState<Equipment['tipo']>('Arma');
  const [newItemDamage, setNewItemDamage] = useState('1d6');
  const [newItemDefesa, setNewItemDefesa] = useState(1);
  const [newItemDesc, setNewItemDesc] = useState('');
  const [periciaFilter, setPericiaFilter] = useState<'todas' | 'classe' | 'treinadas'>('todas');
  const [itemModalTab, setItemModalTab] = useState<'catalogo' | 'custom'>('catalogo');
  const [itemCatalogSearch, setItemCatalogSearch] = useState('');
  const [itemCatalogCategory, setItemCatalogCategory] = useState<'todos' | 'armas' | 'armaduras' | 'escudos' | 'itens'>('todos');
  const [isShopOpen, setIsShopOpen] = useState(false);
  const [showClassAbilitiesModal, setShowClassAbilitiesModal] = useState(false);
  const [showLevelUpModal, setShowLevelUpModal] = useState(false);
  const [levelUpTarget, setLevelUpTarget] = useState<number>((character.nivel || 1) + 1);
  const [showProgressionModal, setShowProgressionModal] = useState(false);
  const [showProgressionTableInSheet, setShowProgressionTableInSheet] = useState(false);
  const [levelUpToast, setLevelUpToast] = useState<string | null>(null);
  const [showRacialBioModal, setShowRacialBioModal] = useState(false);
  const [showAdjustAttributesModal, setShowAdjustAttributesModal] = useState(false);
  const [tempBaseAttrs, setTempBaseAttrs] = useState<Attributes>({ ...character.atributosBase });
  const [showStickyHud, setShowStickyHud] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowStickyHud(!entry.isIntersecting);
      },
      { rootMargin: '-80px 0px 0px 0px', threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const race = SYSTEM_RACES.find((r) => r.id === character.racaId);
  const origin = SYSTEM_ORIGINS.find((o) => o.id === character.origemId);
  const cls = SYSTEM_CLASSES.find((c) => c.id === character.classeId);
  const stats = calculateDerivedStats(character);

  // Helper to quickly mutate character
  const updateChar = (patch: Partial<Character>) => {
    onUpdateCharacter({
      ...character,
      ...patch,
      atualizadoEm: Date.now(),
    });
  };

  const handleSaveAdjustedAttributes = (newAttrs: Attributes) => {
    const updatedCharTemp: Character = {
      ...character,
      atributosBase: newAttrs,
    };
    const newStats = calculateDerivedStats(updatedCharTemp);
    updateChar({
      atributosBase: newAttrs,
      pvMax: newStats.pvSugerido,
      pvAtual: Math.min(newStats.pvSugerido, character.pvAtual),
      pmMax: newStats.pmSugerido,
      pmAtual: Math.min(newStats.pmSugerido, character.pmAtual),
    });
    setShowAdjustAttributesModal(false);
  };

  const handleConfirmLevelUp = (
    newLevel: number,
    healToMax: boolean,
    newClassAbilitiesIds: string[] = [],
    attributeIncreases: Partial<Record<AttributeKey, number>> = {},
    newDevotionGiftsIds: string[] = []
  ) => {
    // 1. Atualizar atributos base com os pontos ganhos
    const updatedBaseAttrs = { ...character.atributosBase };
    (Object.keys(attributeIncreases) as AttributeKey[]).forEach((key) => {
      const inc = attributeIncreases[key] || 0;
      if (inc > 0) {
        updatedBaseAttrs[key] = (updatedBaseAttrs[key] || 0) + inc;
      }
    });

    // 2. Unificar habilidades aprendidas (classe + dádivas de divindade)
    const updatedHabilidadesIds = Array.from(
      new Set([
        ...character.habilidadesIds,
        ...newClassAbilitiesIds,
        ...newDevotionGiftsIds,
      ])
    );

    // 3. Atualizar configuração de Devoção se novas dádivas forem desbloqueadas (nível 10/20)
    let updatedDevocao = character.devocao;
    if (updatedDevocao && newDevotionGiftsIds.length > 0) {
      updatedDevocao = {
        ...updatedDevocao,
        dadivasEscolhidasIds: Array.from(
          new Set([...updatedDevocao.dadivasEscolhidasIds, ...newDevotionGiftsIds])
        ),
      };
    }

    // 4. Calcular estatísticas derivadas com os novos atributos e nível
    const updatedCharTemp: Character = {
      ...character,
      nivel: newLevel,
      atributosBase: updatedBaseAttrs,
      habilidadesIds: updatedHabilidadesIds,
      devocao: updatedDevocao,
    };
    const newStats = calculateDerivedStats(updatedCharTemp);
    const newPvMax = newStats.pvSugerido;
    const newPmMax = newStats.pmSugerido;

    const pvGain = newPvMax - character.pvMax;
    const pmGain = newPmMax - character.pmMax;

    let newPvAtual = character.pvAtual;
    let newPmAtual = character.pmAtual;

    if (healToMax) {
      newPvAtual = newPvMax;
      newPmAtual = newPmMax;
    } else {
      newPvAtual = Math.max(0, Math.min(newPvMax, character.pvAtual + Math.max(0, pvGain)));
      newPmAtual = Math.max(0, Math.min(newPmMax, character.pmAtual + Math.max(0, pmGain)));
    }

    const diffLevel = newLevel - (character.nivel || 1);
    const geoGain = Math.max(0, diffLevel * 30);
    const newGeo = (character.geo || 0) + geoGain;

    updateChar({
      nivel: newLevel,
      atributosBase: updatedBaseAttrs,
      pvMax: newPvMax,
      pvAtual: newPvAtual,
      pmMax: newPmMax,
      pmAtual: newPmAtual,
      habilidadesIds: updatedHabilidadesIds,
      devocao: updatedDevocao,
      geo: newGeo,
    });

    soundFX.playSoulChime();
    setShowLevelUpModal(false);

    const bonusSummaryParts: string[] = [];
    if (pvGain > 0) bonusSummaryParts.push(`+${pvGain} PV`);
    if (pmGain > 0) bonusSummaryParts.push(`+${pmGain} PM`);
    if (geoGain > 0) bonusSummaryParts.push(`+${geoGain} Geo`);
    if (newClassAbilitiesIds.length > 0) bonusSummaryParts.push(`${newClassAbilitiesIds.length} nova habilidade`);
    const totalAttrPts = Object.values(attributeIncreases).reduce((a, b) => a + (b || 0), 0);
    if (totalAttrPts > 0) bonusSummaryParts.push(`+${totalAttrPts} atributo(s)`);
    if (newDevotionGiftsIds.length > 0) bonusSummaryParts.push(`+${newDevotionGiftsIds.length} dádiva divina`);

    setLevelUpToast(
      `${character.nome} ascendeu ao Nível ${newLevel}! (${bonusSummaryParts.join(', ')})`
    );
    setTimeout(() => {
      setLevelUpToast(null);
    }, 6000);
  };

  const handleSyncPvPmWithRules = () => {
    updateChar({
      pvMax: stats.pvSugerido,
      pmMax: stats.pmSugerido,
      pvAtual: Math.min(stats.pvSugerido, character.pvAtual),
      pmAtual: Math.min(stats.pmSugerido, character.pmAtual),
    });
    soundFX.playSoulChime();
    setLevelUpToast(`PV e PM sincronizados com o cálculo oficial do Nível ${character.nivel}!`);
    setTimeout(() => {
      setLevelUpToast(null);
    }, 4000);
  };

  // Health controls
  const handleApplyDamage = () => {
    const dmg = parseInt(damageInput, 10);
    if (isNaN(dmg) || dmg <= 0) return;

    let remainingDmg = dmg;
    let newSangue = character.pvSangueVital;
    let newPv = character.pvAtual;

    if (newSangue > 0) {
      if (newSangue >= remainingDmg) {
        newSangue -= remainingDmg;
        remainingDmg = 0;
      } else {
        remainingDmg -= newSangue;
        newSangue = 0;
      }
    }

    newPv = Math.max(0, newPv - remainingDmg);
    updateChar({ pvAtual: newPv, pvSangueVital: newSangue });
    setDamageInput('');
  };

  const handleApplyHeal = () => {
    const heal = parseInt(healInput, 10);
    if (isNaN(heal) || heal <= 0) return;
    const newPv = Math.min(character.pvMax, character.pvAtual + heal);
    updateChar({ pvAtual: newPv });
    setHealInput('');
  };

  // Short and Long Rests
  const handleShortRest = () => {
    // Regenera metade do PV e metade do PM
    const healedPv = Math.min(character.pvMax, character.pvAtual + Math.ceil(character.pvMax / 2));
    const healedPm = Math.min(character.pmMax, character.pmAtual + Math.ceil(character.pmMax / 2));
    updateChar({ pvAtual: healedPv, pmAtual: healedPm });
    soundFX.playSoulChime();
  };

  const handleLongRest = () => {
    // Descanso Pleno no Banco de Hallownest
    updateChar({
      pvAtual: character.pvMax,
      pmAtual: character.pmMax,
      recursoClasseAtual: 5,
    });
    soundFX.playSoulChime();
  };

  // Dice roll helper for attributes and skills
  const handleRollAttribute = (attrKey: keyof typeof stats.atributos, label: string) => {
    const mod = stats.atributos[attrKey] ?? 0;
    const formula = `1d20 ${mod >= 0 ? `+ ${mod}` : `- ${Math.abs(mod)}`}`;
    const result = rollDice(formula, `Teste de ${label}`, character.nome, mod);
    onNewRoll(result);
  };

  const handleRollSkill = (skillId: string, skillName: string, attrKey: AttributeKey) => {
    const sk = character.pericias[skillId] || { treinada: false, bonus: 0 };
    const attrMod = stats.atributos[attrKey] ?? 0;
    const trainingBonus = sk.treinada ? 2 : 0;
    const classBonus = Math.min(5, Math.max(0, character.pontosPericiaClasse?.[skillId] ?? sk.pontosClasse ?? 0));
    const totalMod = attrMod + trainingBonus + classBonus + (sk.bonus || 0);
    const formula = `1d20 ${totalMod >= 0 ? `+ ${totalMod}` : `- ${Math.abs(totalMod)}`}`;
    const result = rollDice(formula, `Perícia: ${skillName}`, character.nome, totalMod);
    onNewRoll(result);
  };

  const handleRollAttack = (nome: string, formulaDano: string, modAtributo = stats.atributos.forca) => {
    const hasForcaInquebravel = character.equipamentos.some(
      (e) => e.equipado && (e.id === 'charm-forca-inquebravel' || e.nome.toLowerCase().includes('força inquebrável') || e.nome.toLowerCase().includes('forca inquebravel'))
    );
    const modAcerto = modAtributo;
    const formulaAcerto = `1d20 ${modAcerto >= 0 ? `+ ${modAcerto}` : `- ${Math.abs(modAcerto)}`}`;
    const result = rollDice(
      formulaAcerto,
      `Ataque: ${nome}${hasForcaInquebravel ? ' [Força Inquebrável: Dano 2×]' : ''}`,
      character.nome,
      modAcerto,
      'normal',
      formulaDano,
      modAtributo,
      hasForcaInquebravel ? 2 : 1
    );
    onNewRoll(result);
  };

  const handleUseAbility = (hab: { nome: string; custoPM: number; testeAcerto?: string; danoEfeito?: string }) => {
    if (hab.custoPM > 0) {
      if (character.pmAtual < hab.custoPM) {
        alert(`Alma/PM insuficiente! Você tem ${character.pmAtual} PM e a habilidade custa ${hab.custoPM} PM.`);
        return;
      }
      updateChar({ pmAtual: character.pmAtual - hab.custoPM });
      soundFX.playSoulChime();
    }

    const hasPedraXama = character.equipamentos.some(
      (e) => e.equipado && (e.id === 'charm-pedra-xama' || (e.nome.toLowerCase().includes('pedra') && e.nome.toLowerCase().includes('xam')))
    );

    if (hab.danoEfeito && hab.danoEfeito.match(/\d+d\d+/i)) {
      const result = rollDice(
        `1d20 + ${stats.atributos.inteligencia || stats.atributos.sabedoria || stats.atributos.forca}`,
        `Conjuração: ${hab.nome}${hasPedraXama ? ' [Pedra de Xamã: Dano 2×]' : ''}`,
        character.nome,
        stats.atributos.inteligencia || stats.atributos.sabedoria || stats.atributos.forca,
        'normal',
        hab.danoEfeito,
        0,
        hasPedraXama ? 2 : 1
      );
      onNewRoll(result);
    } else {
      const result = rollDice(
        `1d20 + ${stats.atributos.sabedoria || stats.atributos.inteligencia || 0}`,
        `Ativação: ${hab.nome}`,
        character.nome,
        stats.atributos.sabedoria || stats.atributos.inteligencia || 0
      );
      onNewRoll(result);
    }
  };

  // Conditions toggle
  const toggleCondition = (condId: string) => {
    const exists = character.condicoes.includes(condId);
    if (exists) {
      updateChar({ condicoes: character.condicoes.filter((c) => c !== condId) });
    } else {
      updateChar({ condicoes: [...character.condicoes, condId] });
    }
  };

  // Add Item
  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;

    const newItem: Equipment = {
      id: `item-${Date.now()}`,
      nome: newItemName,
      tipo: newItemType,
      dano: newItemType === 'Arma' ? newItemDamage : undefined,
      defesa: newItemType === 'Armadura' ? newItemDefesa : undefined,
      descricao: newItemDesc,
      equipado: true,
    };

    updateChar({ equipamentos: [...character.equipamentos, newItem] });
    setNewItemName('');
    setNewItemDesc('');
    setShowAddItemModal(false);
  };

  const handleAddFromCatalog = (item: ItemEquipamento) => {
    let tipoFormatado: Equipment['tipo'] = 'Item';
    if (item.tipo === 'Arma') tipoFormatado = 'Arma';
    else if (item.tipo === 'Armadura' || item.tipo === 'Escudo') tipoFormatado = 'Armadura';
    else if (item.tipo === 'Amuleto') tipoFormatado = 'Amuleto';

    const detalhes = [
      item.caracteristica ? item.caracteristica : '',
      item.descricao ? item.descricao : '',
      item.precoGeo !== undefined ? `Preço: ${item.precoGeo} Geo` : '',
    ].filter(Boolean).join('. ');

    const newItem: Equipment = {
      id: `item-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      nome: item.nome,
      tipo: tipoFormatado,
      dano: 'dano' in item ? (item as any).dano : undefined,
      defesa: 'defesa' in item ? (item as any).defesa : undefined,
      descricao: detalhes,
      equipado: true,
    };

    updateChar({ equipamentos: [...character.equipamentos, newItem] });
    setShowAddItemModal(false);
  };

  // Unify unlocked abilities from IDs (including Devotion gifts)
  const allKnownAbilities = [
    ...(origin?.habilidades || []),
    ...(cls?.habilidades || []),
    ...ALL_DEVOTION_GIFTS,
  ].filter((h) => character.habilidadesIds.includes(h.id));

  // Capacity calculations
  const maxClassAbilities = cls?.id === 'xama'
    ? Math.min(45, Math.max(3, character.nivel * 2))
    : Math.min(20, Math.max(1, character.nivel));

  const knownClassAbilities = (cls?.habilidades || []).filter((h) =>
    character.habilidadesIds.includes(h.id)
  );

  const maxClassSkillPoints = calculateClassSkillPointsAvailable(
    character.nivel,
    cls?.pontosPericiaIniciais || 5
  );
  const totalClassSkillPointsUsed = Object.values(character.pontosPericiaClasse || {}).reduce(
    (a, b) => a + (b || 0),
    0
  );
  const remainingClassSkillPoints = Math.max(0, maxClassSkillPoints - totalClassSkillPointsUsed);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Sticky Quick Vitals Bar (appears when scrolling past the main header) */}
      <AnimatePresence>
        {showStickyHud && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
            className="sticky top-[116px] md:top-[68px] z-30 hk-glass border border-sky-400/25 rounded-2xl px-3.5 py-2.5 shadow-2xl shadow-black/60"
          >
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              {/* Identity */}
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-cinzel font-bold text-sm text-slate-100 truncate max-w-[140px] sm:max-w-[200px]">
                  {character.nome}
                </span>
                <span className="text-[10px] font-mono font-bold text-sky-300 bg-sky-950/70 border border-sky-500/30 px-1.5 py-0.5 rounded-md shrink-0">
                  Nv.{character.nivel}
                </span>
              </div>

              {/* Compact PV / PM / Defesa controls */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs">
                {/* PV */}
                <div className="flex items-center gap-1.5 bg-slate-900/90 border border-rose-500/25 rounded-xl px-2 py-1">
                  <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 shrink-0" />
                  <button
                    type="button"
                    onClick={() => updateChar({ pvAtual: Math.max(0, character.pvAtual - 1) })}
                    className="w-5 h-5 rounded bg-rose-950/70 hover:bg-rose-900 text-rose-200 font-mono font-bold cursor-pointer flex items-center justify-center"
                    title="Remover 1 PV"
                  >
                    -
                  </button>
                  <span className="font-mono font-bold text-rose-200 tabular-nums min-w-[46px] text-center">
                    {character.pvAtual}/{character.pvMax}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateChar({ pvAtual: Math.min(character.pvMax, character.pvAtual + 1) })}
                    className="w-5 h-5 rounded bg-emerald-950/70 hover:bg-emerald-900 text-emerald-200 font-mono font-bold cursor-pointer flex items-center justify-center"
                    title="Recuperar 1 PV"
                  >
                    +
                  </button>
                </div>

                {/* PM */}
                <div className="flex items-center gap-1.5 bg-slate-900/90 border border-sky-500/25 rounded-xl px-2 py-1">
                  <Sparkles className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <button
                    type="button"
                    onClick={() => updateChar({ pmAtual: Math.max(0, character.pmAtual - 1) })}
                    className="w-5 h-5 rounded bg-sky-950/70 hover:bg-sky-900 text-sky-200 font-mono font-bold cursor-pointer flex items-center justify-center"
                    title="Gastar 1 PM"
                  >
                    -
                  </button>
                  <span className="font-mono font-bold text-sky-200 tabular-nums min-w-[42px] text-center">
                    {character.pmAtual}/{character.pmMax}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateChar({ pmAtual: Math.min(character.pmMax, character.pmAtual + 1) })}
                    className="w-5 h-5 rounded bg-sky-950/70 hover:bg-sky-900 text-sky-200 font-mono font-bold cursor-pointer flex items-center justify-center"
                    title="Recuperar 1 PM"
                  >
                    +
                  </button>
                </div>

                {/* Defesa */}
                <div className="hidden sm:flex items-center gap-1.5 bg-slate-900/90 border border-amber-500/25 rounded-xl px-2.5 py-1">
                  <Shield className="w-3.5 h-3.5 text-amber-400" />
                  <span className="text-[10px] uppercase text-slate-400 font-semibold">Def</span>
                  <span className="font-mono font-bold text-amber-300 tabular-nums">{stats.defesa}</span>
                </div>

                {/* Quick actions */}
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={onOpenDiceDrawer}
                    className="p-1.5 rounded-lg bg-sky-950/70 hover:bg-sky-900/80 text-sky-300 border border-sky-500/30 cursor-pointer transition-colors"
                    title="Abrir Mesa de Dados"
                  >
                    <Dices className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700/70 cursor-pointer transition-colors"
                    title="Voltar ao topo da ficha"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Banner / Persona Header */}
      <div ref={headerRef} className="p-5 sm:p-6 rounded-3xl hk-panel space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          {/* Avatar and names */}
          <div className="flex items-start gap-4">
            <div className="flex flex-col items-center gap-1.5 shrink-0">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-neutral-950 border-2 border-neutral-700/80 shadow-md">
                {character.avatarUrl ? (
                  <img
                    src={character.avatarUrl}
                    alt={character.nome}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-neutral-600">
                    <Shield className="w-10 h-10" />
                  </div>
                )}
                <div className="absolute bottom-0 inset-x-0 bg-neutral-950/90 text-cyan-300 text-center py-0.5 text-xs font-mono font-bold border-t border-neutral-800">
                  Nv. {character.nivel}
                </div>
              </div>

              {/* Botão de Upar Nível direto no Avatar */}
              <button
                type="button"
                onClick={() => {
                  setLevelUpTarget(Math.min(20, (character.nivel || 1) + 1));
                  setShowLevelUpModal(true);
                }}
                className="w-full py-1 px-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-neutral-950 font-extrabold text-[11px] rounded-lg shadow-md shadow-amber-950/40 flex items-center justify-center gap-1 transition-all hover:scale-105 cursor-pointer border border-amber-300/40"
                title="Subir de nível o personagem (+PV, +PM, Perícias e Habilidades)"
              >
                <TrendingUp className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Upar Nível</span>
              </button>
            </div>

            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="font-cinzel text-2xl sm:text-3xl font-extrabold text-neutral-100 tracking-tight truncate">
                  {character.nome}
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-300">
                <span className="font-semibold text-cyan-400">{cls?.nome || 'Classe Desconhecida'}</span>
                <span aria-hidden="true" className="text-neutral-600">·</span>
                <button
                  type="button"
                  onClick={() => setShowRacialBioModal(true)}
                  className="inline-flex items-center gap-1.5 hover:text-cyan-300 text-neutral-200 transition-colors cursor-pointer group"
                  title="Ver todas as habilidades biológicas, armas naturais e fisiologia da raça"
                >
                  <span className="group-hover:underline underline-offset-2 font-medium">{race?.nome || 'Raça Desconhecida'}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800 font-mono flex items-center gap-0.5">
                    🧬 Biologia
                  </span>
                </button>
                <span aria-hidden="true" className="text-neutral-600">·</span>
                <span className="text-amber-400/90">{origin?.nome || 'Origem Desconhecida'}</span>
              </div>

              {character.jogador && (
                <div className="text-xs text-neutral-500">
                  Jogador: <span className="text-neutral-400">{character.jogador}</span>
                </div>
              )}

              {character.conceito && (
                <p className="text-xs text-neutral-400 italic line-clamp-1 max-w-xl">
                  "{character.conceito}"
                </p>
              )}
            </div>
          </div>

          {/* Quick Actions & Geo Counter */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Botão de Upar Nível em destaque nas Ações Rápidas */}
            <button
              type="button"
              onClick={() => {
                setLevelUpTarget(Math.min(20, (character.nivel || 1) + 1));
                setShowLevelUpModal(true);
              }}
              title="Subir de Nível: aumenta PV, PM e capacidades do personagem"
              className="px-3.5 py-1.5 bg-gradient-to-r from-amber-500/25 via-amber-500/15 to-cyan-500/20 hover:from-amber-500/35 hover:to-cyan-500/30 text-amber-300 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer border border-amber-500/50 shadow-sm hover:scale-105"
            >
              <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
              <span>Subir de Nível ({character.nivel} ➔ {Math.min(20, (character.nivel || 1) + 1)})</span>
            </button>

            {/* Geo Counter */}
            <div className="flex items-center gap-2 px-3 py-1.5 bg-neutral-950 rounded-xl border border-neutral-800">
              <Coins className="w-4 h-4 text-amber-400 shrink-0" />
              <div className="flex items-center gap-1.5 font-mono">
                <button
                  onClick={() => updateChar({ geo: Math.max(0, character.geo - 10) })}
                  className="text-xs text-neutral-400 hover:text-neutral-200 cursor-pointer px-1"
                >
                  -
                </button>
                <span className="text-sm font-bold text-amber-300 tabular-nums">
                  {character.geo}
                </span>
                <span className="text-[10px] text-neutral-500 uppercase">Geo</span>
                <button
                  onClick={() => updateChar({ geo: character.geo + 10 })}
                  className="text-xs text-neutral-400 hover:text-neutral-200 cursor-pointer px-1"
                >
                  +
                </button>
              </div>
            </div>

            {/* Rest Buttons (Banco de Hallownest) */}
            <button
              onClick={handleShortRest}
              title="Descanso Curto: Recupera 50% de PV e PM"
              className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-750 text-neutral-200 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer border border-neutral-700/60"
            >
              <Sun className="w-3.5 h-3.5 text-amber-400" />
              <span>Descanso Curto</span>
            </button>

            <button
              onClick={handleLongRest}
              title="Descanso Longo: Recupera 100% de PV, PM e recursos no Banco"
              className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-750 text-neutral-200 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer border border-neutral-700/60"
            >
              <Moon className="w-3.5 h-3.5 text-cyan-400" />
              <span>Descanso Pleno (Banco)</span>
            </button>

            <button
              onClick={() => setIsShopOpen(true)}
              title="Abrir Loja de Sly para comprar ou vender armas, armaduras e amuletos com Geo"
              className="px-3 py-1.5 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer border border-amber-500/40 shadow-sm"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-amber-400" />
              <span>Loja de Sly</span>
            </button>

            <button
              onClick={onEditInWizard}
              className="p-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-lg transition-colors cursor-pointer"
              title="Editar ficha completa"
            >
              <Edit3 className="w-4 h-4" />
            </button>

            <button
              onClick={() => exportCharacterAsJson(character)}
              className="p-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-lg transition-colors cursor-pointer"
              title="Exportar JSON"
            >
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Level Up / Sync Notification Toast */}
        {levelUpToast && (
          <div className="p-3 bg-gradient-to-r from-amber-500/20 via-cyan-500/20 to-amber-500/20 border border-amber-400/50 rounded-xl text-amber-200 text-xs font-semibold flex items-center justify-between shadow-lg animate-in fade-in duration-200">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{levelUpToast}</span>
            </div>
            <button
              onClick={() => setLevelUpToast(null)}
              className="text-neutral-400 hover:text-neutral-200 text-xs cursor-pointer ml-2"
            >
              ✕
            </button>
          </div>
        )}

        {/* DEVOÇÃO BANNER */}
        {character.devocao && (
          <div className="p-4 rounded-xl bg-neutral-950/90 border border-amber-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 shadow-md">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xl">
                  {SYSTEM_DEITIES.find((d) => d.id === character.devocao?.divindadeId)?.simbolo || '✨'}
                </span>
                <span className="font-cinzel font-bold text-amber-300 text-sm sm:text-base">
                  Devoção: {character.devocao.divindadeNome}
                </span>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 font-mono">
                  Dogma Ativo
                </span>
              </div>
              <p className="text-xs text-neutral-300 italic max-w-2xl leading-relaxed">
                {character.devocao.dogma}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {ALL_DEVOTION_GIFTS.filter((g) => character.devocao?.dadivasEscolhidasIds.includes(g.id)).map((dadiva) => (
                <button
                  key={dadiva.id}
                  onClick={() => handleUseAbility(dadiva)}
                  className="px-3 py-1.5 bg-amber-950/80 hover:bg-amber-900 text-amber-200 border border-amber-500/40 rounded-lg text-xs flex items-center gap-1.5 cursor-pointer transition-colors"
                  title={dadiva.descricao}
                >
                  <Zap className="w-3 h-3 text-amber-400" />
                  <span className="font-semibold">{dadiva.nome}</span>
                  <span className="text-[10px] text-amber-400/80 font-mono">
                    ({dadiva.custoPM > 0 ? `${dadiva.custoPM} PM` : 'Passiva'})
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* HUD VITALS BAR: PV, PM, DEFESA, RECURSO DE CLASSE */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-3 border-t border-slate-800/80">
          {/* PV (Vida) */}
          <div className="p-4 rounded-2xl bg-[#070b15]/85 border border-slate-800/90 space-y-2.5 shadow-inner">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                  <span>Pontos de Vida</span>
                </span>
                <div className="flex items-center gap-1.5 text-[10px] text-slate-400 mt-0.5 font-mono">
                  <span className="text-rose-400/90 font-bold">+{cls?.pvPorNivel ?? 6} PV/nv</span>
                  <span>·</span>
                  <button
                    type="button"
                    onClick={() => setShowProgressionModal(true)}
                    className="text-sky-400 hover:text-sky-300 underline underline-offset-2 flex items-center gap-0.5 cursor-pointer font-sans"
                    title="Ver cálculo e tabela de desenvolvimento de PV e PM"
                  >
                    <TrendingUp className="w-3 h-3" />
                    <span>Desenvolvimento</span>
                  </button>
                </div>
              </div>

              <span className="font-mono text-sm font-bold text-slate-100 tabular-nums text-right">
                {character.pvAtual} / {character.pvMax}
                {character.pvSangueVital > 0 && (
                  <span className="text-sky-400 text-xs ml-1 font-bold">
                    (+{character.pvSangueVital} Vital)
                  </span>
                )}
              </span>
            </div>

            {/* Health Bar */}
            <div className="w-full h-2.5 bg-slate-800/90 rounded-full overflow-hidden flex border border-slate-700/40">
              <div
                className="bg-gradient-to-r from-rose-600 to-rose-400 h-full transition-all duration-300"
                style={{ width: `${Math.min(100, (character.pvAtual / Math.max(1, character.pvMax)) * 100)}%` }}
              />
              {character.pvSangueVital > 0 && (
                <div
                  className="bg-sky-400 h-full transition-all duration-300"
                  style={{ width: `${Math.min(50, (character.pvSangueVital / Math.max(1, character.pvMax)) * 100)}%` }}
                />
              )}
            </div>

            {/* Quick PV adjustments */}
            <div className="flex items-center justify-between gap-1 text-[11px] pt-1">
              <div className="flex items-center gap-1">
                <button
                  onClick={() => updateChar({ pvAtual: Math.max(0, character.pvAtual - 1) })}
                  className="px-1.5 py-0.5 rounded bg-rose-950/40 text-rose-300 hover:bg-rose-900/60 font-mono font-bold cursor-pointer"
                >
                  -1
                </button>
                <button
                  onClick={() => updateChar({ pvAtual: Math.max(0, character.pvAtual - 5) })}
                  className="px-1.5 py-0.5 rounded bg-rose-950/40 text-rose-300 hover:bg-rose-900/60 font-mono font-bold cursor-pointer"
                >
                  -5
                </button>
              </div>

              <div className="flex items-center gap-1">
                <input
                  type="number"
                  placeholder="Dano"
                  value={damageInput}
                  onChange={(e) => setDamageInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleApplyDamage()}
                  className="w-12 bg-neutral-900 border border-neutral-800 text-[11px] px-1 py-0.5 rounded text-center text-rose-300 focus:outline-none"
                />
                <button
                  onClick={handleApplyDamage}
                  className="px-1.5 py-0.5 bg-rose-900 hover:bg-rose-800 text-rose-100 rounded text-[10px] font-bold cursor-pointer"
                >
                  Golpe
                </button>
              </div>

              <div className="flex items-center gap-1">
                <input
                  type="number"
                  placeholder="Cura"
                  value={healInput}
                  onChange={(e) => setHealInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleApplyHeal()}
                  className="w-12 bg-neutral-900 border border-neutral-800 text-[11px] px-1 py-0.5 rounded text-center text-emerald-300 focus:outline-none"
                />
                <button
                  onClick={handleApplyHeal}
                  className="px-1.5 py-0.5 bg-emerald-900 hover:bg-emerald-800 text-emerald-100 rounded text-[10px] font-bold cursor-pointer"
                >
                  Foco
                </button>
              </div>
            </div>
          </div>

          {/* PM (Alma / Mana) */}
          <div className="p-4 rounded-2xl bg-[#070b15]/85 border border-slate-800/90 space-y-2.5 shadow-inner">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-sky-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-sky-400" />
                  <span>Alma / PM</span>
                </span>
                <div className="flex items-center gap-1.5 text-[10px] text-slate-400 mt-0.5 font-mono">
                  <span className="text-sky-400/90 font-bold">+{cls?.pmPorNivel ?? 3} PM/nv</span>
                  <span>·</span>
                  <button
                    type="button"
                    onClick={() => setShowProgressionModal(true)}
                    className="text-sky-400 hover:text-sky-300 underline underline-offset-2 flex items-center gap-0.5 cursor-pointer font-sans"
                    title="Ver cálculo e tabela de desenvolvimento de PV e PM"
                  >
                    <TrendingUp className="w-3 h-3" />
                    <span>Desenvolvimento</span>
                  </button>
                </div>
              </div>

              <span className="font-mono text-sm font-bold text-sky-300 tabular-nums text-right">
                {character.pmAtual} / {character.pmMax}
              </span>
            </div>

            {/* Soul Vessel Gauge */}
            <div className="w-full h-2.5 bg-slate-800/90 rounded-full overflow-hidden border border-slate-700/40">
              <div
                className="bg-gradient-to-r from-sky-500 to-cyan-300 h-full transition-all duration-300 shadow-sm shadow-sky-400/60"
                style={{ width: `${Math.min(100, (character.pmAtual / Math.max(1, character.pmMax)) * 100)}%` }}
              />
            </div>

            {/* Quick PM adjustments */}
            <div className="flex items-center justify-between gap-1 text-[11px] pt-1">
              <div className="flex items-center gap-1">
                <button
                  onClick={() => updateChar({ pmAtual: Math.max(0, character.pmAtual - 1) })}
                  className="px-2 py-0.5 rounded bg-cyan-950/50 text-cyan-300 hover:bg-cyan-900/60 font-mono font-bold cursor-pointer"
                >
                  -1
                </button>
                <button
                  onClick={() => updateChar({ pmAtual: Math.max(0, character.pmAtual - 3) })}
                  className="px-2 py-0.5 rounded bg-cyan-950/50 text-cyan-300 hover:bg-cyan-900/60 font-mono font-bold cursor-pointer"
                >
                  -3
                </button>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => updateChar({ pmAtual: Math.min(character.pmMax, character.pmAtual + 1) })}
                  className="px-2 py-0.5 rounded bg-cyan-950/50 text-cyan-300 hover:bg-cyan-900/60 font-mono font-bold cursor-pointer"
                >
                  +1
                </button>
                <button
                  onClick={() => updateChar({ pmAtual: Math.min(character.pmMax, character.pmAtual + 3) })}
                  className="px-2 py-0.5 rounded bg-cyan-950/50 text-cyan-300 hover:bg-cyan-900/60 font-mono font-bold cursor-pointer"
                >
                  +3
                </button>
                <button
                  onClick={() => updateChar({ pmAtual: character.pmMax })}
                  className="px-2 py-0.5 rounded bg-slate-800 text-slate-200 hover:bg-slate-700 text-[10px] font-medium cursor-pointer"
                >
                  Max
                </button>
              </div>
            </div>
          </div>

          {/* Recurso Exclusivo de Classe (Ímpeto, Maestria, Ritmo, Pétalas, etc.) */}
          <div className="p-3.5 rounded-xl bg-neutral-950/80 border border-neutral-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-amber-400" />
                <span className="truncate max-w-[140px]">
                  {cls?.mecanicaExclusiva.nome || 'Recurso'}
                </span>
              </span>
              <span className="font-mono text-sm font-bold text-amber-300 tabular-nums">
                {character.recursoClasseAtual || 0} / 5
              </span>
            </div>

            <div className="flex items-center gap-1.5 pt-1">
              {[1, 2, 3, 4, 5].map((idx) => {
                const filled = (character.recursoClasseAtual || 0) >= idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => updateChar({ recursoClasseAtual: filled ? idx - 1 : idx })}
                    className={`flex-1 h-3 rounded-sm transition-all cursor-pointer ${
                      filled
                        ? 'bg-amber-400 shadow-sm shadow-amber-500/50'
                        : 'bg-neutral-800 hover:bg-neutral-700'
                    }`}
                  />
                );
              })}
            </div>

            <div className="text-[10px] text-neutral-400 truncate">
              {cls?.mecanicaExclusiva.nome}: clique nas barras para alterar
            </div>
          </div>

          {/* Defesa e Deslocamento */}
          <div className="p-3.5 rounded-xl bg-neutral-950/80 border border-neutral-800 grid grid-cols-2 gap-2 text-center">
            <div className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 flex flex-col justify-center">
              <span className="text-[10px] font-bold text-neutral-400 uppercase flex items-center justify-center gap-1">
                <Shield className="w-3 h-3 text-amber-400" />
                Defesa
              </span>
              <span className="font-mono text-lg font-bold text-amber-300 tabular-nums">
                {stats.defesa}
              </span>
              <span className="text-[9px] text-neutral-500">
                10+DES({stats.atributos.destreza})+Bônus
              </span>
            </div>

            <div className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 flex flex-col justify-center">
              <span className="text-[10px] font-bold text-neutral-400 uppercase flex items-center justify-center gap-1">
                <Wind className="w-3 h-3 text-cyan-400" />
                Desloc.
              </span>
              <span className="font-mono text-lg font-bold text-neutral-200 tabular-nums">
                {stats.deslocamento}m
              </span>
              <span className="text-[9px] text-neutral-500">Base da carapaça</span>
            </div>
          </div>
        </div>

        {/* COMBAT CONDITIONS STRIP (Status de Combate) */}
        <div className="pt-2 border-t border-neutral-800/60">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs">
            <span className="text-neutral-500 text-[11px] font-semibold uppercase tracking-wider shrink-0">
              Condições:
            </span>
            {SYSTEM_CONDITIONS.map((cond) => {
              const active = character.condicoes.includes(cond.id);
              return (
                <button
                  key={cond.id}
                  onClick={() => toggleCondition(cond.id)}
                  title={cond.descricao}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all whitespace-nowrap cursor-pointer border ${
                    active
                      ? 'bg-rose-950 text-rose-200 border-rose-600/60 shadow-sm'
                      : 'bg-neutral-950/60 text-neutral-400 border-neutral-800 hover:text-neutral-200 hover:border-neutral-700'
                  }`}
                >
                  {cond.nome}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Tabs Navigation */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar p-1.5 bg-[#0a1020]/90 rounded-2xl border border-slate-800/80 text-sm font-medium shadow-md">
        {[
          { id: 'combate', label: 'Combate & Atributos', icon: Shield },
          { id: 'habilidades', label: `Habilidades & Grimório (${allKnownAbilities.length})`, icon: Sparkles },
          { id: 'pericias', label: 'Perícias (12)', icon: Award },
          { id: 'inventario', label: `Equipamento (${character.equipamentos.length})`, icon: Layers },
          { id: 'biografia', label: 'História & Notas', icon: Edit3 },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id as any)}
            className={`px-3.5 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap shrink-0 ${
              activeTab === id
                ? 'bg-sky-950/85 text-sky-100 font-semibold border border-sky-400/40 shadow-sm shadow-sky-950/60'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent'
            }`}
          >
            <Icon className={`w-4 h-4 ${activeTab === id ? 'text-sky-300' : 'text-sky-400/70'}`} />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: COMBATE & ATRIBUTOS */}
      {activeTab === 'combate' && (
        <div className="space-y-6">
          {/* Header de Atributos com botão de Ajustar Atributos (Permite até -2) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-neutral-950/70 p-3.5 rounded-xl border border-neutral-800">
            <div>
              <h2 className="font-cinzel text-base font-bold text-neutral-100 flex items-center gap-2">
                <span>Atributos Principais dos Insetos</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-neutral-800 text-neutral-300 font-normal border border-neutral-700">
                  Permite retirar até -2 pontos
                </span>
              </h2>
              <p className="text-xs text-neutral-400">
                Valores efetivos considerando Base, bônus de {race?.nome || 'Raça'} e modificadores de {origin?.nome || 'Origem'}.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setTempBaseAttrs({ ...character.atributosBase });
                setShowAdjustAttributesModal(true);
              }}
              className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-cyan-300 text-xs font-semibold rounded-lg border border-neutral-700 hover:border-cyan-500/50 transition-colors flex items-center gap-1.5 cursor-pointer self-start sm:self-auto shadow-sm"
              title="Ajustar os atributos base (permite diminuir até -2 e aumentar livremente)"
            >
              <Sliders className="w-3.5 h-3.5 text-cyan-400" />
              <span>Ajustar Atributos (Até -2)</span>
            </button>
          </div>

          {/* Attributes Grid (6 core attributes with 1-click test button) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {(
              [
                { key: 'forca' as const, label: 'Força', short: 'FOR', desc: 'Atletismo & Luta' },
                { key: 'constituicao' as const, label: 'Constituição', short: 'CON', desc: 'Fortitude & Resistência' },
                { key: 'destreza' as const, label: 'Destreza', short: 'DES', desc: 'Acrobacia, Pontaria & Esquiva' },
                { key: 'inteligencia' as const, label: 'Inteligência', short: 'INT', desc: 'Investigação & Medicina' },
                { key: 'sabedoria' as const, label: 'Sabedoria', short: 'SAB', desc: 'Percepção & Ocultismo' },
                { key: 'carisma' as const, label: 'Carisma', short: 'CAR', desc: 'Atuação & Domesticação' },
              ]
            ).map(({ key, label, short, desc }) => {
              const val = stats.atributos[key] || 0;
              const baseVal = character.atributosBase[key] || 0;
              return (
                <div
                  key={key}
                  className="p-3.5 rounded-xl border border-neutral-800 bg-neutral-900/60 flex flex-col items-center justify-between text-center space-y-2 group hover:border-cyan-500/50 transition-colors"
                >
                  <div>
                    <span className="text-xs font-bold text-neutral-200 tracking-wider block">
                      {label}
                    </span>
                    <span className="text-[10px] text-neutral-500 block truncate">
                      {desc}
                    </span>
                  </div>

                  <div>
                    <div className="font-mono text-3xl font-extrabold text-neutral-100 tabular-nums">
                      {val >= 0 ? `+${val}` : val}
                    </div>
                    <div className="text-[10px] font-mono text-neutral-500">
                      Base: {baseVal >= 0 ? `+${baseVal}` : baseVal}
                    </div>
                  </div>

                  <button
                    onClick={() => handleRollAttribute(key, label)}
                    className="w-full py-1.5 px-2 bg-neutral-950 hover:bg-cyan-500 hover:text-neutral-950 text-cyan-300 border border-neutral-800 hover:border-cyan-400 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                  >
                    <Dices className="w-3.5 h-3.5" />
                    <span>Rolar {short}</span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* SEÇÃO DEDICADA: DESENVOLVIMENTO DE PV & PM (PROGRESSÃO POR NÍVEL) */}
          <div className="p-5 rounded-2xl border border-neutral-800 bg-neutral-900/80 shadow-md space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-800 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-gradient-to-br from-rose-500/20 via-amber-500/20 to-cyan-500/20 border border-neutral-700 text-amber-400">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-cinzel text-lg font-bold text-neutral-100 flex items-center gap-2">
                    <span>Desenvolvimento de PV & PM</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-neutral-800 text-neutral-300 font-normal">
                      Classe: {cls?.nome} · Nv. {character.nivel}
                    </span>
                  </h2>
                  <p className="text-xs text-neutral-400">
                    Entenda como a vida máxima e a alma máxima crescem a cada nível e acompanhe sua escala até o Nível 20.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setLevelUpTarget(Math.min(20, (character.nivel || 1) + 1));
                    setShowLevelUpModal(true);
                  }}
                  className="px-3 py-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-neutral-950 font-bold text-xs rounded-lg shadow-sm flex items-center gap-1.5 transition-all cursor-pointer border border-amber-300/40"
                >
                  <TrendingUp className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Subir de Nível</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowProgressionTableInSheet(!showProgressionTableInSheet)}
                  className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer border border-neutral-700/60"
                >
                  <span>{showProgressionTableInSheet ? 'Ocultar Tabela 1-20' : 'Ver Tabela 1-20'}</span>
                  {showProgressionTableInSheet ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Formula Breakdown Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* PV Breakdown Card */}
              <div className="p-4 rounded-xl bg-neutral-950/80 border border-rose-900/40 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                    <span>Fórmula de Pontos de Vida (PV)</span>
                  </span>
                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-rose-950/80 text-rose-300 border border-rose-800">
                    +{cls?.pvPorNivel ?? 6} PV/nível
                  </span>
                </div>

                <div className="p-3 rounded-lg bg-neutral-900 border border-neutral-800 space-y-1.5 text-xs font-mono">
                  <div className="flex justify-between text-neutral-300">
                    <span>Base Inicial ({cls?.nome}):</span>
                    <span className="font-bold text-neutral-100">{cls?.pvInicial ?? 14} PV</span>
                  </div>
                  <div className="flex justify-between text-neutral-300">
                    <span>Constituição:</span>
                    <span className="font-bold text-neutral-100">
                      {stats.atributos.constituicao >= 0 ? `+${stats.atributos.constituicao}` : stats.atributos.constituicao} PV
                    </span>
                  </div>
                  <div className="flex justify-between text-neutral-300">
                    <span>Ganhos por Nível ({Math.max(0, character.nivel - 1)} extras × {cls?.pvPorNivel ?? 6}):</span>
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
                  <div className="pt-1.5 border-t border-neutral-800 flex justify-between font-bold text-sm">
                    <span className="text-neutral-400">Total Oficial Sugerido:</span>
                    <span className="text-rose-300">{stats.pvSugerido} PV</span>
                  </div>
                </div>

                {character.pvMax !== stats.pvSugerido && (
                  <div className="flex items-center justify-between text-[11px] text-amber-300 bg-amber-950/40 p-2 rounded border border-amber-500/30">
                    <span>Ficha atual: {character.pvMax} PV (Divergência)</span>
                    <button
                      type="button"
                      onClick={handleSyncPvPmWithRules}
                      className="px-2 py-0.5 rounded bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold transition-colors cursor-pointer"
                    >
                      Sincronizar ({stats.pvSugerido} PV)
                    </button>
                  </div>
                )}
              </div>

              {/* PM Breakdown Card */}
              <div className="p-4 rounded-xl bg-neutral-950/80 border border-cyan-900/40 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Fórmula de Pontos de Alma (PM)</span>
                  </span>
                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-cyan-950/80 text-cyan-300 border border-cyan-800">
                    +{cls?.pmPorNivel ?? 3} PM/nível
                  </span>
                </div>

                <div className="p-3 rounded-lg bg-neutral-900 border border-neutral-800 space-y-1.5 text-xs font-mono">
                  <div className="flex justify-between text-neutral-300">
                    <span>Base Inicial ({cls?.nome}):</span>
                    <span className="font-bold text-neutral-100">{cls?.pmInicial ?? 6} PM</span>
                  </div>
                  <div className="flex justify-between text-neutral-300">
                    <span>Ganhos por Nível ({Math.max(0, character.nivel - 1)} extras × {cls?.pmPorNivel ?? 3}):</span>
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
                  <div className="pt-1.5 border-t border-neutral-800 flex justify-between font-bold text-sm">
                    <span className="text-neutral-400">Total Oficial Sugerido:</span>
                    <span className="text-cyan-300">{stats.pmSugerido} PM</span>
                  </div>
                </div>

                {character.pmMax !== stats.pmSugerido && (
                  <div className="flex items-center justify-between text-[11px] text-amber-300 bg-amber-950/40 p-2 rounded border border-amber-500/30">
                    <span>Ficha atual: {character.pmMax} PM (Divergência)</span>
                    <button
                      type="button"
                      onClick={handleSyncPvPmWithRules}
                      className="px-2 py-0.5 rounded bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold transition-colors cursor-pointer"
                    >
                      Sincronizar ({stats.pmSugerido} PM)
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* In-Sheet Progression Table (Collapsible) */}
            {showProgressionTableInSheet && (
              <div className="pt-3 border-t border-neutral-800 space-y-2">
                <div className="flex items-center justify-between text-xs text-neutral-400">
                  <span className="font-semibold text-neutral-300">Progressão Completa do Nível 1 ao 20:</span>
                  <span>O nível destacado indica seu patamar atual.</span>
                </div>

                <div className="rounded-xl border border-neutral-800 overflow-hidden bg-neutral-950/70">
                  <div className="overflow-x-auto max-h-72">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-neutral-900 text-neutral-400 font-mono text-[11px] uppercase tracking-wider sticky top-0 z-10 border-b border-neutral-800">
                        <tr>
                          <th className="py-2 px-3">Nível</th>
                          <th className="py-2 px-3 text-rose-400">PV Máximo</th>
                          <th className="py-2 px-3 text-cyan-400">PM Máximo</th>
                          <th className="py-2 px-3 text-amber-400">Perícias Classe</th>
                          <th className="py-2 px-3 text-indigo-400">Slots Magia/Hab</th>
                          <th className="py-2 px-3">Marco</th>
                          <th className="py-2 px-3 text-right">Evolução</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-800/60 font-mono">
                        {getPvPmProgressionTable(character, 20).map((step) => {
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
                              <td className="py-2 px-3 whitespace-nowrap">
                                <div className="flex items-center gap-1.5">
                                  <span className={`font-bold ${isCurrent ? 'text-amber-300' : 'text-neutral-300'}`}>
                                    Nv. {step.nivel}
                                  </span>
                                  {isCurrent && (
                                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-500 text-neutral-950 font-bold uppercase">
                                      Atual
                                    </span>
                                  )}
                                </div>
                              </td>
                              <td className="py-2 px-3 whitespace-nowrap text-rose-300 font-bold">
                                {step.pv} PV {step.nivel > 1 && <span className="text-[10px] text-neutral-500 font-normal">(+{step.deltaPv})</span>}
                              </td>
                              <td className="py-2 px-3 whitespace-nowrap text-cyan-300 font-bold">
                                {step.pm} PM {step.nivel > 1 && <span className="text-[10px] text-neutral-500 font-normal">(+{step.deltaPm})</span>}
                              </td>
                              <td className="py-2 px-3 whitespace-nowrap text-amber-300">
                                {step.pontosPericiaClasse} pts
                              </td>
                              <td className="py-2 px-3 whitespace-nowrap text-indigo-300">
                                {step.limiteHabilidadesClasse} habs
                              </td>
                              <td className="py-2 px-3 whitespace-nowrap font-sans text-[11px] text-neutral-300">
                                {step.marco ? (
                                  <span
                                    className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold ${
                                      step.marco.includes('Ponto de Perícia')
                                        ? 'bg-amber-950/80 text-amber-300 border border-amber-800'
                                        : 'bg-neutral-800 text-neutral-300'
                                    }`}
                                  >
                                    {step.marco}
                                  </span>
                                ) : (
                                  <span className="text-neutral-600">—</span>
                                )}
                              </td>
                              <td className="py-2 px-3 text-right whitespace-nowrap">
                                {step.nivel !== character.nivel && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setLevelUpTarget(step.nivel);
                                      setShowLevelUpModal(true);
                                    }}
                                    className="px-2 py-0.5 bg-neutral-800 hover:bg-amber-500 hover:text-neutral-950 text-neutral-300 text-[10px] font-bold rounded transition-colors cursor-pointer"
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
            )}
          </div>

          {/* Attacks and Weapons */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-cinzel text-lg font-bold text-neutral-200">
                Ataques com Ferrão & Armas Biológicas
              </h2>
              <button
                onClick={() => setShowAddItemModal(true)}
                className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Adicionar Arma</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Biological weapon from Race */}
              {race?.armasBiologicas.map((armaBio, idx) => (
                <div
                  key={`bio-${idx}`}
                  className="p-4 rounded-xl border border-cyan-800/40 bg-neutral-900/70 space-y-3"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] uppercase font-bold text-cyan-400 bg-cyan-950/80 px-1.5 py-0.5 rounded border border-cyan-800/40">
                          Biológica
                        </span>
                        <h3 className="font-cinzel font-bold text-neutral-100 text-base">
                          {armaBio.nome}
                        </h3>
                      </div>
                      <p className="text-xs text-neutral-400 mt-1">{armaBio.descricao}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-neutral-800/60 text-xs">
                    <span className="font-mono text-rose-300 font-bold">
                      Dano: {armaBio.dano || '1d6'}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          handleRollAttack(
                            armaBio.nome,
                            armaBio.dano || '1d6',
                            stats.atributos.forca
                          )
                        }
                        className="px-3 py-1.5 bg-cyan-500/20 hover:bg-cyan-500 hover:text-neutral-950 text-cyan-300 font-semibold rounded-md border border-cyan-500/40 transition-colors flex items-center gap-1 cursor-pointer"
                      >
                        <Dices className="w-3.5 h-3.5" />
                        <span>Ataque + Dano</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Equipped Weapons */}
              {character.equipamentos
                .filter((eq) => eq.tipo === 'Arma')
                .map((eq) => (
                  <div
                    key={eq.id}
                    className="p-4 rounded-xl border border-neutral-800 bg-neutral-900/60 space-y-3"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] uppercase font-bold text-neutral-400 bg-neutral-950 px-1.5 py-0.5 rounded border border-neutral-800">
                            Arma
                          </span>
                          <h3 className="font-cinzel font-bold text-neutral-100 text-base">
                            {eq.nome}
                          </h3>
                        </div>
                        {eq.descricao && (
                          <p className="text-xs text-neutral-400 mt-1">{eq.descricao}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-neutral-800/60 text-xs">
                      <span className="font-mono text-rose-300 font-bold">
                        Dano: {eq.dano || '1d8'} + FOR({stats.atributos.forca})
                      </span>

                      <button
                        onClick={() =>
                          handleRollAttack(eq.nome, eq.dano || '1d8', stats.atributos.forca)
                        }
                        className="px-3 py-1.5 bg-neutral-800 hover:bg-cyan-500 hover:text-neutral-950 text-cyan-300 font-semibold rounded-md border border-neutral-700 transition-colors flex items-center gap-1 cursor-pointer"
                      >
                        <Dices className="w-3.5 h-3.5" />
                        <span>Golpear (1d20+FOR)</span>
                      </button>
                    </div>
                  </div>
                ))}
            </div>

            {/* Biological Traits card in Combat tab */}
            {race && race.habilidadesRaciais && race.habilidadesRaciais.length > 0 && (
              <div className="p-4 rounded-xl border border-cyan-800/40 bg-neutral-900/60 space-y-3">
                <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase font-bold text-cyan-400 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-800/40">
                      Fisiologia Racial
                    </span>
                    <h3 className="font-cinzel font-bold text-neutral-100 text-sm">
                      Habilidades Biológicas de {race.nome}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowRacialBioModal(true)}
                    className="text-xs text-cyan-400 hover:text-cyan-300 underline underline-offset-2 flex items-center gap-1 cursor-pointer font-sans"
                  >
                    <span>Ver Dossiê Completo</span>
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {race.habilidadesRaciais.map((hab, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-neutral-950/70 border border-neutral-800/80 text-xs space-y-1">
                      <div className="font-bold text-cyan-200 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                        <span>{hab.nome}</span>
                      </div>
                      <p className="text-neutral-400 leading-relaxed text-[11px]">
                        {hab.descricao}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: HABILIDADES & GRIMÓRIO */}
      {activeTab === 'habilidades' && (
        <div className="space-y-6">
          {/* SEÇÃO DEDICADA: HABILIDADES BIOLÓGICAS DA RAÇA */}
          {race && (
            <div className="p-5 rounded-2xl border border-cyan-800/60 bg-gradient-to-br from-cyan-950/30 via-neutral-900/80 to-neutral-950 shadow-lg space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-cyan-800/40 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-cyan-950 border border-cyan-700/60 text-cyan-300">
                    <Shield className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800">
                        Fisiologia Inata
                      </span>
                      <span className="text-xs font-mono text-neutral-400">{race.foco}</span>
                    </div>
                    <h3 className="font-cinzel text-lg font-bold text-neutral-100 mt-0.5">
                      Habilidades Biológicas & Anatomia de {race.nome}
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowRacialBioModal(true)}
                  className="px-3 py-1.5 bg-cyan-500/20 hover:bg-cyan-500 hover:text-neutral-950 text-cyan-300 border border-cyan-500/40 rounded-lg text-xs font-semibold transition-all cursor-pointer self-start sm:self-auto flex items-center gap-1.5"
                >
                  <span>Ver Dossiê da Raça</span>
                </button>
              </div>

              {/* Racial Biological Traits */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {race.habilidadesRaciais.map((habBio, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-xl border border-neutral-800 bg-neutral-900/70 hover:border-cyan-700/50 transition-colors space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-cinzel font-bold text-cyan-200 text-sm flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-cyan-400" />
                        {habBio.nome}
                      </span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-950/80 border border-cyan-800/50 text-cyan-300">
                        Biológica
                      </span>
                    </div>
                    <p className="text-xs text-neutral-300 leading-relaxed">
                      {habBio.descricao}
                    </p>
                  </div>
                ))}

                {/* Biological Weapons */}
                {race.armasBiologicas.map((arma, i) => (
                  <div
                    key={`weapon-${i}`}
                    className="p-3.5 rounded-xl border border-rose-900/40 bg-neutral-900/70 hover:border-rose-700/50 transition-colors space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-cinzel font-bold text-rose-200 text-sm flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-rose-400" />
                        {arma.nome}
                      </span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-rose-950/80 border border-rose-800/50 text-rose-300">
                        Arma Biológica
                      </span>
                    </div>
                    <p className="text-xs text-neutral-300 leading-relaxed">
                      {arma.descricao}
                    </p>
                    <div className="flex items-center justify-between pt-1 border-t border-neutral-800/60 text-[11px] font-mono">
                      <span className="text-rose-300 font-bold">Dano: {arma.dano}</span>
                      <span className="text-neutral-400">{arma.acerto}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Structural / Variations notes if any */}
              {(race.ajusteEstrutural || (race.variacoes && race.variacoes.length > 0)) && (
                <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800/80 text-xs text-neutral-400 space-y-1">
                  {race.ajusteEstrutural && (
                    <p>
                      <strong className="text-neutral-300 font-semibold">Ajuste Estrutural: </strong>
                      {race.ajusteEstrutural}
                    </p>
                  )}
                  {race.variacoes && race.variacoes.length > 0 && (
                    <div>
                      <strong className="text-neutral-300 font-semibold">Variações Raciais: </strong>
                      {race.variacoes.map((v) => `${v.nome} (${v.descricao})`).join(' · ')}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Grimório de Feitiços e Técnicas */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-cinzel text-lg font-bold text-neutral-200">
                Grimório de Feitiços e Técnicas
              </h2>
              <p className="text-xs text-neutral-400">
                Habilidades de {origin?.nome}, {cls?.nome} {character.devocao ? `e Dádivas de ${character.devocao.divindadeNome}` : ''}. Clique em "Usar" para gastar PM!
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border ${
                knownClassAbilities.length >= maxClassAbilities
                  ? 'bg-emerald-950/60 text-emerald-300 border-emerald-800'
                  : 'bg-amber-950/60 text-amber-300 border-amber-800'
              }`}>
                {knownClassAbilities.length} / {maxClassAbilities} de {cls?.nome} (Nv. {character.nivel})
              </span>

              <button
                onClick={() => setShowClassAbilitiesModal(true)}
                className="px-3 py-1.5 bg-cyan-400 hover:bg-cyan-300 text-neutral-950 text-xs font-bold rounded-lg transition-colors flex items-center gap-1 cursor-pointer shadow-sm"
              >
                <Sparkles className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Gerenciar Habilidades de Classe</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {allKnownAbilities.map((hab) => (
              <div
                key={hab.id}
                className="p-4 rounded-xl border border-neutral-800 bg-neutral-900/50 hover:bg-neutral-900/80 transition-colors flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-cinzel font-bold text-neutral-100 text-base">
                        {hab.nome}
                      </h3>
                      <div className="text-[11px] text-cyan-400 font-medium mt-0.5 flex flex-wrap items-center gap-1.5">
                        <span>
                          {hab.origemOuClasse} · {hab.tipoAcao}
                          {hab.circulo && ` (${hab.circulo}º Círculo)`}
                        </span>
                        {hab.condicaoAplicada && (
                          <span className="px-1.5 py-0.2 rounded bg-rose-950/80 text-rose-300 border border-rose-800/60 font-semibold flex items-center gap-1 font-mono text-[10px]">
                            <Flame className="w-2.5 h-2.5 text-rose-400" />
                            <span>{hab.condicaoAplicada}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    <span className="font-mono text-xs font-bold text-cyan-300 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-800/40 shrink-0">
                      {hab.custoPM} PM
                    </span>
                  </div>

                  <p className="text-xs text-neutral-300 leading-relaxed mt-2">
                    {hab.descricao}
                  </p>
                </div>

                <div className="pt-2 border-t border-neutral-800/60 flex items-center justify-between text-xs">
                  <div className="text-[11px] font-mono text-neutral-400">
                    {hab.danoEfeito && (
                      <span className="text-rose-300">{hab.danoEfeito}</span>
                    )}
                  </div>

                  <button
                    onClick={() => handleUseAbility(hab)}
                    className="px-3 py-1.5 bg-cyan-950 hover:bg-cyan-400 hover:text-neutral-950 text-cyan-300 font-semibold rounded-md border border-cyan-800/60 transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>Usar ({hab.custoPM} PM)</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: PERÍCIAS VINCULADAS AOS 6 ATRIBUTOS */}
      {activeTab === 'pericias' && (() => {
        const ATTR_SECTIONS: { attrKey: AttributeKey; label: string; short: string; badgeColor: string }[] = [
          { attrKey: 'forca', label: 'Força', short: 'FOR', badgeColor: 'text-amber-400 bg-amber-950/40 border-amber-800/50' },
          { attrKey: 'constituicao', label: 'Constituição', short: 'CON', badgeColor: 'text-emerald-400 bg-emerald-950/40 border-emerald-800/50' },
          { attrKey: 'destreza', label: 'Destreza', short: 'DES', badgeColor: 'text-cyan-400 bg-cyan-950/40 border-cyan-800/50' },
          { attrKey: 'inteligencia', label: 'Inteligência', short: 'INT', badgeColor: 'text-blue-400 bg-blue-950/40 border-blue-800/50' },
          { attrKey: 'sabedoria', label: 'Sabedoria', short: 'SAB', badgeColor: 'text-purple-400 bg-purple-950/40 border-purple-800/50' },
          { attrKey: 'carisma', label: 'Carisma', short: 'CAR', badgeColor: 'text-rose-400 bg-rose-950/40 border-rose-800/50' },
        ];

        const classCoreSkills = cls?.periciasPrincipais || [];
        const hasAllClassTrained = classCoreSkills.length > 0 && classCoreSkills.every((skId) => character.pericias[skId]?.treinada);

        const handleTrainAllClassSkills = () => {
          const updated = { ...character.pericias };
          classCoreSkills.forEach((skId) => {
            updated[skId] = { ...(updated[skId] || { bonus: 0 }), treinada: true };
          });
          updateChar({ pericias: updated });
        };

        return (
          <div className="space-y-6">
            {/* Header & Filter Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-cinzel text-lg font-bold text-neutral-200">
                  Perícias de Exploração e Combate ({SYSTEM_SKILLS.length})
                </h2>
                <p className="text-xs text-neutral-400">
                  Clique na perícia para rolar <strong>1d20 + Modificador</strong> direto na mesa.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {classCoreSkills.length > 0 && !hasAllClassTrained && (
                  <button
                    type="button"
                    onClick={handleTrainAllClassSkills}
                    className="px-3 py-1.5 bg-cyan-500 hover:bg-cyan-400 text-neutral-950 text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                  >
                    <Award className="w-3.5 h-3.5" />
                    <span>Treinar 5 de {cls?.nome}</span>
                  </button>
                )}

                <div className="flex items-center gap-1 bg-neutral-950 p-1 rounded-lg border border-neutral-800 text-xs">
                  <button
                    type="button"
                    onClick={() => setPericiaFilter('todas')}
                    className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                      periciaFilter === 'todas'
                        ? 'bg-neutral-800 text-neutral-100 font-bold'
                        : 'text-neutral-400 hover:text-neutral-200'
                    }`}
                  >
                    Todas ({SYSTEM_SKILLS.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setPericiaFilter('classe')}
                    className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                      periciaFilter === 'classe'
                        ? 'bg-cyan-500 text-neutral-950 font-bold'
                        : 'text-cyan-400 hover:text-cyan-300'
                    }`}
                  >
                    Classe ({classCoreSkills.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setPericiaFilter('treinadas')}
                    className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                      periciaFilter === 'treinadas'
                        ? 'bg-neutral-800 text-emerald-300 font-bold'
                        : 'text-neutral-400 hover:text-neutral-200'
                    }`}
                  >
                    Treinadas ({Object.values(character.pericias).filter((p) => p.treinada).length})
                  </button>
                </div>
              </div>
            </div>

            {/* Architecture Banner: Atributo != Perícia != Bônus */}
            <div className="p-3.5 rounded-xl bg-neutral-950/80 border border-neutral-800 text-xs space-y-1 text-neutral-300">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-amber-300">
                  <Info className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Regra Oficial: Perícias Treinadas da Classe ({cls?.nome})</span>
                </div>
                <span className={`px-2 py-0.5 rounded font-mono text-[11px] font-bold border ${
                  remainingClassSkillPoints === 0
                    ? 'bg-emerald-950 text-emerald-300 border-emerald-800'
                    : 'bg-amber-950 text-amber-300 border-amber-800'
                }`}>
                  {totalClassSkillPointsUsed} / {maxClassSkillPoints} Pontos de Classe Alocados (máx +5)
                </span>
              </div>
              <p className="text-[11px] text-neutral-400 leading-relaxed">
                Cada classe recebe escolhas entre as perícias permitidas (+1 ponto cada, máx. +5 por perícia).
                Bônus = <strong>Atributo base + Pontos da Classe (0 a +5) + Treino (+2)</strong>. Use os botões <strong>+</strong> e <strong>-</strong> nas perícias de classe para alocar seus pontos.
              </p>
            </div>

            {/* Grouped Skills by Attribute */}
            <div className="space-y-6">
              {ATTR_SECTIONS.map(({ attrKey, label, short, badgeColor }) => {
                let skillsInGroup = SYSTEM_SKILLS.filter((s) => s.atributoChave === attrKey);

                if (periciaFilter === 'classe') {
                  skillsInGroup = skillsInGroup.filter((s) => classCoreSkills.includes(s.id));
                } else if (periciaFilter === 'treinadas') {
                  skillsInGroup = skillsInGroup.filter((s) => character.pericias[s.id]?.treinada);
                }

                if (skillsInGroup.length === 0) return null;

                const attrVal = stats.atributos[attrKey] || 0;

                return (
                  <div key={attrKey} className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded border ${badgeColor}`}>
                        {label} ({short} {attrVal >= 0 ? `+${attrVal}` : attrVal})
                      </span>
                      <span className="text-[11px] text-neutral-500">
                        {skillsInGroup.length} perícia{skillsInGroup.length > 1 ? 's' : ''}
                      </span>
                      <div className="h-px bg-neutral-800/80 flex-1" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {skillsInGroup.map((sk) => {
                        const current = character.pericias[sk.id] || { treinada: false, bonus: 0 };
                        const isCore = classCoreSkills.includes(sk.id) || (cls?.periciasDisponiveis || []).includes(sk.id);
                        const trainingBonus = current.treinada ? 2 : 0;
                        const classPoints = Math.min(5, Math.max(0, character.pontosPericiaClasse?.[sk.id] ?? current.pontosClasse ?? 0));
                        const total = attrVal + trainingBonus + classPoints + (current.bonus || 0);

                        return (
                          <div
                            key={sk.id}
                            className={`p-3 rounded-xl border flex items-center justify-between gap-3 transition-colors ${
                              current.treinada || classPoints > 0
                                ? 'bg-neutral-900/90 border-cyan-500/40 shadow-sm'
                                : 'bg-neutral-950/60 border-neutral-800 hover:border-neutral-700'
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <button
                                type="button"
                                onClick={() => {
                                  const updated = {
                                    ...character.pericias,
                                    [sk.id]: {
                                      ...current,
                                      treinada: !current.treinada,
                                    },
                                  };
                                  updateChar({ pericias: updated });
                                }}
                                className={`w-4 h-4 rounded flex items-center justify-center border cursor-pointer shrink-0 transition-colors ${
                                  current.treinada
                                    ? 'bg-cyan-500 border-cyan-400 text-neutral-950'
                                    : 'border-neutral-700 bg-neutral-900 hover:border-neutral-500'
                                }`}
                                title={current.treinada ? 'Treinada (+2) · Clique para desmarcar' : 'Não treinada · Clique para treinar (+2)'}
                              >
                                {current.treinada && <Check className="w-3 h-3 stroke-[3]" />}
                              </button>

                              <div className="min-w-0">
                                <div className="text-xs font-semibold text-neutral-200 flex items-center gap-1.5 truncate">
                                  <span className="truncate">{sk.nome}</span>
                                  {isCore && (
                                    <span
                                      title={`Perícia da lista de ${cls?.nome}`}
                                      className="text-[9px] px-1 py-0.2 rounded bg-cyan-950 text-cyan-300 border border-cyan-800/60 font-mono shrink-0"
                                    >
                                      Classe
                                    </span>
                                  )}
                                </div>
                                <div className="text-[10px] text-neutral-500 mt-0.5 truncate">
                                  {attrVal} ({short}) {current.treinada ? '+ 2 (Treino)' : ''}
                                  {classPoints > 0 ? ` + ${classPoints} (Classe)` : ''}
                                  {current.bonus ? ` + ${current.bonus} (Bônus)` : ''}
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              {/* Class Skill Points Adjuster */}
                              {(cls?.periciasDisponiveis || []).includes(sk.id) && (
                                <div className="flex items-center gap-0.5 bg-neutral-950 px-1.5 py-0.5 rounded border border-neutral-800 text-[10px]">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const next = Math.max(0, classPoints - 1);
                                      const updated = { ...(character.pontosPericiaClasse || {}), [sk.id]: next };
                                      if (next === 0) delete updated[sk.id];
                                      updateChar({ pontosPericiaClasse: updated });
                                    }}
                                    disabled={classPoints <= 0}
                                    title="Remover 1 ponto de classe desta perícia"
                                    className="w-4 h-4 rounded bg-neutral-800 hover:bg-neutral-700 disabled:opacity-20 text-neutral-300 font-bold flex items-center justify-center cursor-pointer"
                                  >
                                    -
                                  </button>
                                  <span className="font-mono text-cyan-300 font-bold px-1">
                                    +{classPoints}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (remainingClassSkillPoints > 0 && classPoints < 5) {
                                        const next = classPoints + 1;
                                        const updated = { ...(character.pontosPericiaClasse || {}), [sk.id]: next };
                                        updateChar({ pontosPericiaClasse: updated });
                                      }
                                    }}
                                    disabled={remainingClassSkillPoints <= 0 || classPoints >= 5}
                                    title="Adicionar +1 ponto de classe (máx +5)"
                                    className="w-4 h-4 rounded bg-neutral-800 hover:bg-cyan-500 hover:text-neutral-950 disabled:opacity-20 text-cyan-300 font-bold flex items-center justify-center cursor-pointer"
                                  >
                                    +
                                  </button>
                                </div>
                              )}

                              <button
                                onClick={() => handleRollSkill(sk.id, sk.nome, sk.atributoChave)}
                                className="px-2.5 py-1 rounded-md bg-neutral-900 hover:bg-cyan-500 hover:text-neutral-950 text-neutral-200 font-mono text-xs font-bold border border-neutral-800 hover:border-cyan-400 transition-colors flex items-center gap-1 cursor-pointer shrink-0"
                              >
                                <Dices className="w-3 h-3 text-cyan-400" />
                                <span>{total >= 0 ? `+${total}` : total}</span>
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })()}

      {/* TAB 4: INVENTÁRIO & AMULETOS */}
      {activeTab === 'inventario' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-cinzel text-lg font-bold text-neutral-200">
                Bolsa de Viagem, Amuletos & Equipamentos
              </h2>
              <p className="text-xs text-neutral-400">
                Amuletos encaixados, armaduras de carapaça e relíquias. Carteira: <strong className="text-amber-300 font-mono">{character.geo} Geos</strong>.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsShopOpen(true)}
                className="px-3.5 py-1.5 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold rounded-lg text-xs transition-colors flex items-center gap-1.5 cursor-pointer shadow-md"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Armazém de Sly / Comprar</span>
              </button>

              <button
                onClick={() => setShowAddItemModal(true)}
                className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Item Personalizado</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {character.equipamentos.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-xl border border-neutral-800 bg-neutral-900/60 space-y-2 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-bold text-neutral-400 bg-neutral-950 px-2 py-0.5 rounded border border-neutral-800">
                      {item.tipo}
                    </span>
                    <button
                      onClick={() =>
                        updateChar({
                          equipamentos: character.equipamentos.filter((e) => e.id !== item.id),
                        })
                      }
                      className="text-neutral-500 hover:text-rose-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <h3 className="font-cinzel font-bold text-neutral-100 text-sm mt-2">
                    {item.nome}
                  </h3>
                  {item.descricao && (
                    <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                      {item.descricao}
                    </p>
                  )}
                </div>

                <div className="pt-2 border-t border-neutral-800/60 flex items-center justify-between text-xs font-mono">
                  {item.dano && <span className="text-rose-300">Dano: {item.dano}</span>}
                  {item.defesa && <span className="text-amber-300">Defesa: +{item.defesa}</span>}
                  {item.encaixesAmuleto && (
                    <span className="text-cyan-300">{item.encaixesAmuleto} Encaixe(s)</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: HISTÓRIA & NOTAS */}
      {activeTab === 'biografia' && (
        <div className="space-y-6">
          <div className="p-5 rounded-xl border border-neutral-800 bg-neutral-900/50 space-y-4">
            <h2 className="font-cinzel text-lg font-bold text-neutral-200">
              História e Origem do Receptáculo
            </h2>
            <textarea
              rows={4}
              value={character.historia || ''}
              onChange={(e) => updateChar({ historia: e.target.value })}
              placeholder="Escreva a origem do seu personagem, eventos do Abismo ou missões em Pharloom..."
              className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 text-xs text-neutral-200 leading-relaxed focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="p-5 rounded-xl border border-neutral-800 bg-neutral-900/50 space-y-4">
            <h2 className="font-cinzel text-lg font-bold text-neutral-200">
              Anotações de Campanha & Juramentos
            </h2>
            <textarea
              rows={6}
              value={character.anotacoes || ''}
              onChange={(e) => updateChar({ anotacoes: e.target.value })}
              placeholder="Anotações de NPCs, pistas sobre o Rei Pálido, dívidas de Geo, itens em baús..."
              className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 text-xs text-neutral-200 leading-relaxed focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>
      )}

      {/* MODAL: ADICIONAR ITEM */}
      {showAddItemModal && (
        <div className="fixed inset-0 bg-neutral-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-neutral-900 border border-neutral-800 rounded-2xl p-6 space-y-4 shadow-2xl max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
              <div>
                <h3 className="font-cinzel text-lg font-bold text-neutral-100">
                  Adicionar Equipamento ao Inventário
                </h3>
                <p className="text-xs text-neutral-400">
                  Selecione um item do arsenal oficial ou crie um artefato customizado.
                </p>
              </div>
              <button
                onClick={() => setShowAddItemModal(false)}
                className="text-neutral-400 hover:text-neutral-200 cursor-pointer text-sm"
              >
                ✕
              </button>
            </div>

            {/* Modal Tabs */}
            <div className="flex items-center gap-2 p-1 bg-neutral-950 rounded-lg border border-neutral-800 text-xs">
              <button
                type="button"
                onClick={() => setItemModalTab('catalogo')}
                className={`flex-1 py-1.5 rounded-md font-semibold transition-colors cursor-pointer ${
                  itemModalTab === 'catalogo'
                    ? 'bg-cyan-950 border border-cyan-800/60 text-cyan-200'
                    : 'text-neutral-400 hover:text-neutral-200'
                }`}
              >
                Catálogo Oficial do Arsenal ({ALL_SYSTEM_EQUIPMENT.length}+ Itens)
              </button>
              <button
                type="button"
                onClick={() => setItemModalTab('custom')}
                className={`flex-1 py-1.5 rounded-md font-semibold transition-colors cursor-pointer ${
                  itemModalTab === 'custom'
                    ? 'bg-neutral-800 text-neutral-200 border border-neutral-700'
                    : 'text-neutral-400 hover:text-neutral-200'
                }`}
              >
                Criar Item Personalizado
              </button>
            </div>

            {itemModalTab === 'catalogo' ? (
              <div className="flex-1 flex flex-col space-y-3 min-h-0">
                {/* Search & Category Filter */}
                <div className="space-y-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
                    <input
                      type="text"
                      placeholder="Pesquisar por nome, dano (ex: 2d6), propriedade ou alcance..."
                      value={itemCatalogSearch}
                      onChange={(e) => setItemCatalogSearch(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg pl-9 pr-3 py-2 text-xs text-neutral-200 placeholder:text-neutral-500 focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[11px] scrollbar-none">
                    {[
                      { id: 'todos', label: 'Todos os Itens' },
                      { id: 'armas', label: 'Armas (9 Categorias)' },
                      { id: 'armaduras', label: 'Armaduras' },
                      { id: 'escudos', label: 'Escudos' },
                      { id: 'itens', label: 'Exploração & Ferramentas' },
                    ].map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setItemCatalogCategory(c.id as any)}
                        className={`px-2.5 py-1 rounded-md whitespace-nowrap font-medium transition-colors cursor-pointer border ${
                          itemCatalogCategory === c.id
                            ? 'bg-cyan-950 border-cyan-700 text-cyan-200'
                            : 'bg-neutral-950 border-neutral-800 text-neutral-400 hover:text-neutral-200'
                        }`}
                      >
                        {c.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Catalog List */}
                <div className="flex-1 overflow-y-auto space-y-2 pr-1">
                  {ALL_SYSTEM_EQUIPMENT.filter((item) => {
                    if (itemCatalogCategory === 'armas' && item.tipo !== 'Arma') return false;
                    if (itemCatalogCategory === 'armaduras' && item.tipo !== 'Armadura') return false;
                    if (itemCatalogCategory === 'escudos' && item.tipo !== 'Escudo') return false;
                    if (itemCatalogCategory === 'itens' && item.tipo !== 'Item') return false;

                    if (itemCatalogSearch) {
                      const q = itemCatalogSearch.toLowerCase();
                      const match =
                        item.nome.toLowerCase().includes(q) ||
                        (item.descricao && item.descricao.toLowerCase().includes(q)) ||
                        ('dano' in item && (item as any).dano.toLowerCase().includes(q)) ||
                        ('categoriaArma' in item && (item as any).categoriaArma.toLowerCase().includes(q)) ||
                        ('caracteristica' in item && (item as any).caracteristica.toLowerCase().includes(q));
                      if (!match) return false;
                    }
                    return true;
                  }).map((item) => {
                    const isWeapon = item.tipo === 'Arma';
                    const isArmor = item.tipo === 'Armadura' || item.tipo === 'Escudo';
                    return (
                      <div
                        key={item.id}
                        className="p-3 rounded-xl border border-neutral-800 bg-neutral-950/70 hover:border-neutral-700 transition-colors flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="space-y-1 min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-bold text-neutral-100 font-cinzel text-sm">
                              {item.nome}
                            </span>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-300">
                              {'categoriaArma' in item ? (item as any).categoriaArma : item.tipo}
                            </span>
                            {item.precoGeo !== undefined && (
                              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-950/60 text-amber-300 border border-amber-800/40">
                                {item.precoGeo} Geo
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-3 text-[11px] font-mono">
                            {isWeapon && 'dano' in item && (
                              <span className="text-rose-400 font-bold">
                                Dano: {(item as any).dano}
                              </span>
                            )}
                            {isWeapon && 'alcance' in item && (
                              <span className="text-neutral-400">
                                Alcance: {(item as any).alcance}
                              </span>
                            )}
                            {isArmor && 'defesa' in item && (
                              <span className="text-cyan-400 font-bold">
                                Defesa: +{(item as any).defesa}
                              </span>
                            )}
                            {item.caracteristica && (
                              <span className="text-amber-300/80">
                                {item.caracteristica}
                              </span>
                            )}
                          </div>

                          <p className="text-neutral-400 text-[11px] line-clamp-2 leading-relaxed">
                            {item.descricao}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleAddFromCatalog(item)}
                          className="px-3 py-1.5 bg-cyan-400 hover:bg-cyan-300 text-neutral-950 font-bold rounded-lg text-xs shrink-0 cursor-pointer transition-colors shadow-sm"
                        >
                          Equipar
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <form onSubmit={handleAddItem} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-neutral-300 mb-1">Nome do Item</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Ferrão de Canalização, Amuleto de Pedra..."
                    value={newItemName}
                    onChange={(e) => setNewItemName(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 px-3 py-2 rounded-lg text-neutral-100 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-neutral-300 mb-1">Tipo de Item</label>
                  <select
                    value={newItemType}
                    onChange={(e) => setNewItemType(e.target.value as any)}
                    className="w-full bg-neutral-950 border border-neutral-800 px-3 py-2 rounded-lg text-neutral-100 focus:outline-none focus:border-cyan-500"
                  >
                    <option value="Arma">Arma (Ferrão / Lâmina / Arco)</option>
                    <option value="Armadura">Armadura (Carapaça / Placa)</option>
                    <option value="Amuleto">Amuleto</option>
                    <option value="Item">Item Geral / Consumível</option>
                  </select>
                </div>

                {newItemType === 'Arma' && (
                  <div>
                    <label className="block font-semibold text-neutral-300 mb-1">Fórmula de Dano</label>
                    <input
                      type="text"
                      placeholder="Ex: 1d8, 2d6, 1d10"
                      value={newItemDamage}
                      onChange={(e) => setNewItemDamage(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 px-3 py-2 rounded-lg text-neutral-100 font-mono focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                )}

                {newItemType === 'Armadura' && (
                  <div>
                    <label className="block font-semibold text-neutral-300 mb-1">Bônus de Defesa</label>
                    <input
                      type="number"
                      value={newItemDefesa}
                      onChange={(e) => setNewItemDefesa(parseInt(e.target.value) || 0)}
                      className="w-full bg-neutral-950 border border-neutral-800 px-3 py-2 rounded-lg text-neutral-100 font-mono focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                )}

                <div>
                  <label className="block font-semibold text-neutral-300 mb-1">Descrição e Efeitos</label>
                  <textarea
                    rows={2}
                    placeholder="Propriedades especiais do equipamento..."
                    value={newItemDesc}
                    onChange={(e) => setNewItemDesc(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 px-3 py-2 rounded-lg text-neutral-100 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-neutral-800">
                  <button
                    type="button"
                    onClick={() => setShowAddItemModal(false)}
                    className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 font-semibold rounded-lg cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-cyan-400 hover:bg-cyan-300 text-neutral-950 font-bold rounded-lg cursor-pointer"
                  >
                    Adicionar
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* MODAL: GERENCIAR HABILIDADES DE CLASSE CONFORME NÍVEL */}
      {showClassAbilitiesModal && cls && (
        <div className="fixed inset-0 bg-neutral-950/85 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-5">
          <div className="w-full max-w-3xl bg-neutral-900 border border-neutral-800 rounded-2xl p-5 sm:p-6 space-y-4 shadow-2xl max-h-[88vh] flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
              <div>
                <h3 className="font-cinzel text-lg font-bold text-neutral-100 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  <span>Habilidades de Classe — {cls.nome} (Nv. {character.nivel})</span>
                </h3>
                <p className="text-xs text-neutral-400 mt-0.5">
                  Capacidade: <strong>{knownClassAbilities.length} de {maxClassAbilities}</strong> habilidades selecionadas para o nível atual.
                </p>
              </div>
              <button
                onClick={() => setShowClassAbilitiesModal(false)}
                className="text-neutral-400 hover:text-neutral-200 text-sm p-1 rounded-lg hover:bg-neutral-800 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800 text-xs text-neutral-400">
              {cls.id === 'xama' ? (
                <span>
                  O Xamã ganha 2 a 3 habilidades por nível e desbloqueia círculos progressivos:
                  <strong> 1º Círculo</strong> (Nv. 1), <strong>2º Círculo</strong> (Nv. 5), <strong>3º Círculo</strong> (Nv. 9), <strong>4º Círculo</strong> (Nv. 13) e <strong>5º Círculo</strong> (Nv. 17).
                </span>
              ) : (
                <span>
                  Cada nível alcançado desbloqueia <strong>1 nova habilidade de classe</strong> (até o máximo de 20 no nível 20).
                </span>
              )}
            </div>

            <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
              {cls.habilidades.map((hab) => {
                const isSelected = character.habilidadesIds.includes(hab.id);
                let isLocked = false;
                let lockMsg = '';
                if (cls.id === 'xama' && hab.circulo) {
                  if (hab.circulo === 2 && character.nivel < 5) {
                    isLocked = true;
                    lockMsg = '🔒 Requer Nível 5 (2º Círculo: Alma)';
                  } else if (hab.circulo === 3 && character.nivel < 9) {
                    isLocked = true;
                    lockMsg = '🔒 Requer Nível 9 (3º Círculo: Sonhos)';
                  } else if (hab.circulo === 4 && character.nivel < 13) {
                    isLocked = true;
                    lockMsg = '🔒 Requer Nível 13 (4º Círculo: Pesadelos)';
                  } else if (hab.circulo === 5 && character.nivel < 17) {
                    isLocked = true;
                    lockMsg = '🔒 Requer Nível 17 (5º Círculo: Vazio)';
                  }
                }

                const canToggle = isSelected || knownClassAbilities.length < maxClassAbilities;

                return (
                  <div
                    key={hab.id}
                    onClick={() => {
                      if (isLocked) return;
                      if (isSelected) {
                        updateChar({
                          habilidadesIds: character.habilidadesIds.filter((id) => id !== hab.id),
                        });
                      } else if (knownClassAbilities.length < maxClassAbilities) {
                        updateChar({
                          habilidadesIds: [...character.habilidadesIds, hab.id],
                        });
                      }
                    }}
                    className={`p-3.5 rounded-xl border flex flex-col justify-between gap-2 transition-all ${
                      isLocked
                        ? 'opacity-40 border-neutral-800 bg-neutral-950 cursor-not-allowed'
                        : isSelected
                        ? 'border-cyan-500 bg-cyan-950/40 text-neutral-100 shadow-sm cursor-pointer'
                        : canToggle
                        ? 'border-neutral-800 bg-neutral-950 hover:border-neutral-700 text-neutral-400 cursor-pointer'
                        : 'border-neutral-800 bg-neutral-950 opacity-50 cursor-not-allowed text-neutral-500'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-4 h-4 rounded flex items-center justify-center border ${
                            isSelected
                              ? 'bg-cyan-500 border-cyan-400 text-neutral-950'
                              : 'border-neutral-700 bg-neutral-900'
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span className="font-semibold text-xs text-neutral-100">{hab.nome}</span>
                      </div>

                      <div className="flex items-center gap-2 font-mono text-[11px]">
                        {hab.circulo && (
                          <span className="px-1.5 py-0.5 rounded bg-purple-950/70 text-purple-300 border border-purple-800">
                            {hab.circulo}º Círculo
                          </span>
                        )}
                        <span className="text-cyan-400 font-bold">{hab.custoPM} PM</span>
                      </div>
                    </div>

                    <p className="text-xs text-neutral-300 leading-relaxed pl-6">{hab.descricao}</p>

                    {isLocked ? (
                      <div className="pl-6 text-[11px] text-rose-400 font-semibold flex items-center gap-1">
                        <Lock className="w-3 h-3" />
                        <span>{lockMsg}</span>
                      </div>
                    ) : hab.danoEfeito ? (
                      <div className="pl-6 font-mono text-[11px] text-rose-300">
                        {hab.danoEfeito}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-neutral-800 flex items-center justify-between">
              <span className="text-xs text-neutral-400 font-mono">
                {knownClassAbilities.length} de {maxClassAbilities} selecionadas
              </span>
              <button
                onClick={() => setShowClassAbilitiesModal(false)}
                className="px-5 py-2 bg-cyan-400 hover:bg-cyan-300 text-neutral-950 font-bold rounded-lg text-xs cursor-pointer"
              >
                Concluir Seleção
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: LOJA DE EQUIPAMENTOS DE SLY */}
      <ShopModal
        isOpen={isShopOpen}
        onClose={() => setIsShopOpen(false)}
        character={character}
        onUpdateCharacter={onUpdateCharacter}
      />

      {/* MODAL: SUBIR DE NÍVEL (LEVEL UP) */}
      <LevelUpModal
        isOpen={showLevelUpModal}
        onClose={() => setShowLevelUpModal(false)}
        character={character}
        onConfirmLevelUp={handleConfirmLevelUp}
      />

      {/* MODAL: DESENVOLVIMENTO DETALHADO DE PV E PM */}
      <PvPmProgressionModal
        isOpen={showProgressionModal}
        onClose={() => setShowProgressionModal(false)}
        character={character}
        onOpenLevelUp={(targetLvl) => {
          setLevelUpTarget(targetLvl ?? Math.min(20, (character.nivel || 1) + 1));
          setShowLevelUpModal(true);
        }}
        onSyncPvPm={handleSyncPvPmWithRules}
      />

      {/* MODAL: DOSSIÊ BIOLÓGICO DA RAÇA */}
      {showRacialBioModal && race && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-neutral-950/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-neutral-900 border border-neutral-700/80 rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden my-4">
            {/* Modal Header */}
            <div className="p-5 bg-neutral-950/90 border-b border-neutral-800 flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-950 border border-cyan-700/60 flex items-center justify-center text-cyan-300 shadow-md">
                  <Shield className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800">
                      Fisiologia & Biologia
                    </span>
                  </div>
                  <h2 className="font-cinzel text-xl font-bold text-neutral-100 mt-0.5">
                    {race.nome}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowRacialBioModal(false)}
                className="p-1.5 text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-6 space-y-5 overflow-y-auto max-h-[75vh]">
              {/* Concept & Focus */}
              <div className="p-3.5 rounded-xl bg-neutral-950 border border-neutral-800 space-y-1.5">
                <div className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                  Foco: {race.foco}
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  {race.descricao}
                </p>
              </div>

              {/* Racial Attribute Modifiers */}
              <div>
                <h3 className="font-cinzel text-sm font-bold text-neutral-200 mb-2 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-cyan-400" />
                  <span>Modificadores Raciais de Atributo</span>
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                  {Object.entries(race.atributos).map(([key, val]) => (
                    <div
                      key={key}
                      className={`p-2.5 rounded-lg border font-mono text-center flex items-center justify-between ${
                        (val ?? 0) > 0
                          ? 'bg-emerald-950/40 border-emerald-800/60 text-emerald-300'
                          : 'bg-rose-950/40 border-rose-800/60 text-rose-300'
                      }`}
                    >
                      <span className="capitalize text-neutral-300 font-sans">{key}:</span>
                      <span className="font-bold font-mono">{(val ?? 0) > 0 ? `+${val}` : val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Biological Traits */}
              <div>
                <h3 className="font-cinzel text-sm font-bold text-neutral-200 mb-2 flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-cyan-400" />
                  <span>Habilidades Biológicas Inatas ({race.habilidadesRaciais.length})</span>
                </h3>
                <div className="space-y-2.5">
                  {race.habilidadesRaciais.map((hab, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl border border-neutral-800 bg-neutral-950/80 space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-cinzel font-bold text-cyan-300 text-sm">
                          {hab.nome}
                        </span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800/50">
                          Biológica
                        </span>
                      </div>
                      <p className="text-xs text-neutral-300 leading-relaxed">
                        {hab.descricao}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Biological Weapons */}
              {race.armasBiologicas && race.armasBiologicas.length > 0 && (
                <div>
                  <h3 className="font-cinzel text-sm font-bold text-neutral-200 mb-2 flex items-center gap-1.5">
                    <Shield className="w-4 h-4 text-rose-400" />
                    <span>Armas Biológicas e Apêndices ({race.armasBiologicas.length})</span>
                  </h3>
                  <div className="space-y-2.5">
                    {race.armasBiologicas.map((arma, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl border border-rose-900/40 bg-neutral-950/80 space-y-1.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-cinzel font-bold text-rose-200 text-sm">
                            {arma.nome}
                          </span>
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-800/50">
                            Arma Natural
                          </span>
                        </div>
                        <p className="text-xs text-neutral-300 leading-relaxed">
                          {arma.descricao}
                        </p>
                        <div className="flex items-center justify-between pt-2 border-t border-neutral-800 text-xs font-mono">
                          <span className="text-rose-300 font-bold">Dano: {arma.dano}</span>
                          <span className="text-neutral-400">Teste: {arma.acerto}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Structural adjustments and variations */}
              {(race.ajusteEstrutural || (race.variacoes && race.variacoes.length > 0)) && (
                <div className="p-3.5 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2 text-xs">
                  {race.ajusteEstrutural && (
                    <div>
                      <strong className="text-neutral-200">Ajuste Estrutural: </strong>
                      <span className="text-neutral-400">{race.ajusteEstrutural}</span>
                    </div>
                  )}
                  {race.variacoes && race.variacoes.length > 0 && (
                    <div>
                      <strong className="text-neutral-200">Variações da Espécie: </strong>
                      <div className="space-y-1 mt-1">
                        {race.variacoes.map((v, i) => (
                          <div key={i} className="pl-2 border-l border-cyan-800 text-neutral-300">
                            <strong>{v.nome}:</strong> {v.descricao}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-neutral-950 border-t border-neutral-800 flex justify-end">
              <button
                type="button"
                onClick={() => setShowRacialBioModal(false)}
                className="px-5 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 rounded-lg text-xs font-bold transition-colors cursor-pointer"
              >
                Fechar Dossiê
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: AJUSTAR ATRIBUTOS BASE (PERMITE ATÉ -2) */}
      {showAdjustAttributesModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-neutral-950/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-neutral-900 border border-neutral-700/80 rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden my-4">
            {/* Modal Header */}
            <div className="p-5 bg-neutral-950/90 border-b border-neutral-800 flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-950/70 border border-amber-500/50 flex items-center justify-center text-amber-300 shadow-md">
                  <Sliders className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40">
                      Regra de Customização
                    </span>
                  </div>
                  <h2 className="font-cinzel text-xl font-bold text-neutral-100 mt-0.5">
                    Ajustar Atributos Base
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowAdjustAttributesModal(false)}
                className="p-1.5 text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-6 space-y-5 overflow-y-auto max-h-[75vh]">
              {/* Explication callout */}
              <div className="p-3.5 rounded-xl bg-amber-950/30 border border-amber-500/40 text-xs text-amber-200/90 space-y-1">
                <div className="font-bold flex items-center gap-1.5 text-amber-300">
                  <Info className="w-4 h-4 shrink-0" />
                  <span>Permissão de Retirada de até -2 Pontos</span>
                </div>
                <p className="leading-relaxed text-neutral-300">
                  Conforme a regra do sistema, o jogador pode retirar até <strong>-2 pontos</strong> em qualquer atributo base (reduzindo até o limite de <strong>-2</strong>) para equilibrar a ficha, representar fraquezas biológicas marcantes ou compensar pontos extras em outros atributos.
                </p>
              </div>

              {/* Attributes Adjusters Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(
                  [
                    { key: 'forca' as const, label: 'Força (FOR)', desc: 'Luta e Atletismo' },
                    { key: 'constituicao' as const, label: 'Constituição (CON)', desc: 'Fortitude e PV Máximo' },
                    { key: 'destreza' as const, label: 'Destreza (DES)', desc: 'Defesa, Pontaria e Esquiva' },
                    { key: 'inteligencia' as const, label: 'Inteligência (INT)', desc: 'Investigação e Ofício' },
                    { key: 'sabedoria' as const, label: 'Sabedoria (SAB)', desc: 'Percepção e Vontade' },
                    { key: 'carisma' as const, label: 'Carisma (CAR)', desc: 'Atuação e Domesticação' },
                  ]
                ).map(({ key, label, desc }) => {
                  const baseVal = tempBaseAttrs[key] || 0;
                  const raceBonus = race?.atributos[key] || 0;

                  // Compute preview effective attribute
                  const previewChar: Character = {
                    ...character,
                    atributosBase: tempBaseAttrs,
                  };
                  const previewStats = calculateDerivedStats(previewChar);
                  const effectiveVal = previewStats.atributos[key] || 0;

                  return (
                    <div
                      key={key}
                      className="p-3.5 rounded-xl border border-neutral-800 bg-neutral-950 flex flex-col justify-between space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-xs font-bold text-neutral-200 block">{label}</span>
                          <span className="text-[10px] text-neutral-500 block">{desc}</span>
                        </div>
                        <div className="text-right">
                          <span className="font-mono text-sm font-bold text-cyan-300">
                            Efetivo: {effectiveVal >= 0 ? `+${effectiveVal}` : effectiveVal}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between bg-neutral-900 px-3 py-1.5 rounded-lg border border-neutral-800">
                        <button
                          type="button"
                          disabled={baseVal <= -2}
                          onClick={() =>
                            setTempBaseAttrs((prev) => ({
                              ...prev,
                              [key]: Math.max(-2, (prev[key] || 0) - 1),
                            }))
                          }
                          className="w-8 h-8 rounded bg-neutral-800 hover:bg-neutral-700 disabled:opacity-30 disabled:hover:bg-neutral-800 text-neutral-200 font-bold flex items-center justify-center cursor-pointer transition-colors text-base"
                          title={baseVal <= -2 ? 'Limite mínimo de -2 atingido' : 'Diminuir 1 ponto'}
                        >
                          <Minus className="w-4 h-4" />
                        </button>

                        <div className="text-center font-mono">
                          <span className={`text-xl font-black ${
                            baseVal < 0 ? 'text-rose-400' : baseVal > 0 ? 'text-amber-300' : 'text-neutral-100'
                          }`}>
                            {baseVal >= 0 ? `+${baseVal}` : baseVal}
                          </span>
                          <div className="text-[10px] text-neutral-500">
                            Base {baseVal <= -2 ? '(Mínimo -2)' : ''}
                          </div>
                        </div>

                        <button
                          type="button"
                          disabled={baseVal >= 10}
                          onClick={() =>
                            setTempBaseAttrs((prev) => ({
                              ...prev,
                              [key]: (prev[key] || 0) + 1,
                            }))
                          }
                          className="w-8 h-8 rounded bg-neutral-800 hover:bg-neutral-700 disabled:opacity-30 disabled:hover:bg-neutral-800 text-neutral-200 font-bold flex items-center justify-center cursor-pointer transition-colors text-base"
                          title="Aumentar 1 ponto"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="text-[10px] text-neutral-400 font-mono text-center">
                        Base: {baseVal >= 0 ? `+${baseVal}` : baseVal} · Raça: {raceBonus >= 0 ? `+${raceBonus}` : raceBonus}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Preview of impact on derived stats */}
              {(() => {
                const previewChar: Character = {
                  ...character,
                  atributosBase: tempBaseAttrs,
                };
                const previewStats = calculateDerivedStats(previewChar);
                return (
                  <div className="p-3.5 rounded-xl bg-neutral-950 border border-neutral-800 space-y-2">
                    <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider block">
                      Impacto Instantâneo nas Estatísticas Derivadas
                    </span>
                    <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
                      <div className="p-2 rounded bg-neutral-900 border border-neutral-800">
                        <span className="text-[10px] text-neutral-500 block">PV Máximo</span>
                        <span className="font-bold text-rose-300 text-sm">{previewStats.pvSugerido}</span>
                      </div>
                      <div className="p-2 rounded bg-neutral-900 border border-neutral-800">
                        <span className="text-[10px] text-neutral-500 block">PM Máximo</span>
                        <span className="font-bold text-cyan-300 text-sm">{previewStats.pmSugerido}</span>
                      </div>
                      <div className="p-2 rounded bg-neutral-900 border border-neutral-800">
                        <span className="text-[10px] text-neutral-500 block">Defesa</span>
                        <span className="font-bold text-amber-300 text-sm">{previewStats.defesa}</span>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-neutral-950 border-t border-neutral-800 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  setTempBaseAttrs({ ...character.atributosBase });
                  setShowAdjustAttributesModal(false);
                }}
                className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-lg text-xs font-semibold cursor-pointer"
              >
                Cancelar
              </button>

              <button
                type="button"
                onClick={() => handleSaveAdjustedAttributes(tempBaseAttrs)}
                className="px-5 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-neutral-950 font-bold rounded-lg text-xs shadow-md shadow-amber-950/40 cursor-pointer"
              >
                Salvar Atributos
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
