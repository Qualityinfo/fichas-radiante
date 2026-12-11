import React, { useState } from 'react';
import { Character, Attributes, AttributeKey, DevotionConfig } from '../types/rpg';
import { SYSTEM_RACES } from '../data/races';
import { SYSTEM_ORIGINS } from '../data/origins';
import { SYSTEM_CLASSES } from '../data/classes';
import { SYSTEM_SKILLS } from '../data/skills';
import { SYSTEM_DEITIES } from '../data/devotions';
import { calculateDerivedStats } from '../utils/calculations';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Sparkles,
  Shield,
  User,
  Heart,
  Swords,
  Award,
  Zap,
  Lock,
  BookOpen,
  Info,
  HelpCircle,
  Coins,
  Search,
  X
} from 'lucide-react';

interface CharacterWizardProps {
  initialCharacter?: Character | null;
  onSave: (char: Character) => void;
  onCancel: () => void;
}

const DEFAULT_AVATARS = [
  { label: 'Cavaleiro com Ferrão', url: '/images/kaelen-portrait.jpg' },
  { label: 'Tecelã de Seda', url: '/images/vesper-portrait.jpg' },
  { label: 'Xamã do Abismo', url: '/images/noxus-portrait.jpg' },
];

export const CharacterWizard: React.FC<CharacterWizardProps> = ({
  initialCharacter,
  onSave,
  onCancel,
}) => {
  const [step, setStep] = useState<number>(1);
  const [raceSearch, setRaceSearch] = useState('');
  const [originSearch, setOriginSearch] = useState('');
  const [abilitySearch, setAbilitySearch] = useState('');

  // Form State
  const [nome, setNome] = useState(initialCharacter?.nome || '');
  const [jogador, setJogador] = useState(initialCharacter?.jogador || '');
  const [conceito, setConceito] = useState(initialCharacter?.conceito || '');
  const [nivel, setNivel] = useState<number>(initialCharacter?.nivel || 1);
  const [avatarUrl, setAvatarUrl] = useState(
    initialCharacter?.avatarUrl || DEFAULT_AVATARS[0].url
  );

  const [racaId, setRacaId] = useState(initialCharacter?.racaId || 'besouro-rigido');
  const [origemId, setOrigemId] = useState(initialCharacter?.origemId || 'receptaculo-rei-palido');
  const [classeId, setClasseId] = useState(initialCharacter?.classeId || 'cavaleiro');

  // Devoção
  const [devocaoDivindadeId, setDevocaoDivindadeId] = useState<string | null>(
    initialCharacter?.devocao?.divindadeId || null
  );
  const [devocaoDadivasIds, setDevocaoDadivasIds] = useState<string[]>(
    initialCharacter?.devocao?.dadivasEscolhidasIds || []
  );

  // Atributos Base (7 pontos livres)
  const [atributosBase, setAtributosBase] = useState<Attributes>(
    initialCharacter?.atributosBase || {
      forca: 1,
      constituicao: 2,
      destreza: 2,
      inteligencia: 0,
      sabedoria: 1,
      carisma: 1,
    }
  );

  // Pontos de Perícia da Classe (distribuição de +1 por ponto, máx +5 por perícia)
  const [pontosPericiaClasse, setPontosPericiaClasse] = useState<Record<string, number>>(
    initialCharacter?.pontosPericiaClasse || {}
  );

  // Perícias gerais
  const [pericias, setPericias] = useState<Record<string, { treinada: boolean; bonus: number; pontosClasse?: number }>>(
    initialCharacter?.pericias || {}
  );

  // Selected Class Abilities IDs
  const [selectedClassAbilitiesIds, setSelectedClassAbilitiesIds] = useState<string[]>(() => {
    if (initialCharacter?.habilidadesIds) {
      const cls = SYSTEM_CLASSES.find((c) => c.id === (initialCharacter.classeId || 'cavaleiro'));
      const clsAbilityIds = cls?.habilidades.map((h) => h.id) || [];
      return initialCharacter.habilidadesIds.filter((id) => clsAbilityIds.includes(id));
    }
    // Default level 1: 1 ability for normal, 3 for xama
    const cls = SYSTEM_CLASSES.find((c) => c.id === 'cavaleiro');
    return cls?.habilidades.slice(0, 1).map((h) => h.id) || [];
  });

  const selectedRace = SYSTEM_RACES.find((r) => r.id === racaId) || SYSTEM_RACES[0];
  const selectedOrigin = SYSTEM_ORIGINS.find((o) => o.id === origemId) || SYSTEM_ORIGINS[0];
  const selectedClass = SYSTEM_CLASSES.find((c) => c.id === classeId) || SYSTEM_CLASSES[0];
  const selectedDeity = SYSTEM_DEITIES.find((d) => d.id === devocaoDivindadeId) || null;

  // Max class abilities allowed based on level
  const maxClassAbilities = selectedClass.id === 'xama'
    ? Math.min(45, Math.max(3, nivel * 2))
    : Math.min(20, Math.max(1, nivel));

  // Temporary object to preview stats
  const tempChar: Character = {
    id: initialCharacter?.id || 'temp',
    nome: nome || 'Sem Nome',
    jogador,
    racaId,
    origemId,
    classeId,
    nivel,
    avatarUrl,
    conceito,
    atributosBase,
    pvMax: initialCharacter?.pvMax || 20,
    pvAtual: initialCharacter?.pvAtual || 20,
    pvSangueVital: 0,
    pmMax: initialCharacter?.pmMax || 10,
    pmAtual: initialCharacter?.pmAtual || 10,
    recursoClasseAtual: 3,
    defesaBonus: initialCharacter?.defesaBonus || 0,
    deslocamentoBase: 9,
    deslocamentoBonus: 0,
    pericias,
    pontosPericiaClasse,
    habilidadesIds: initialCharacter?.habilidadesIds || [],
    condicoes: initialCharacter?.condicoes || [],
    equipamentos: initialCharacter?.equipamentos || [],
    geo: initialCharacter?.geo || 100,
    anotacoes: initialCharacter?.anotacoes || '',
    historia: initialCharacter?.historia || '',
    criadoEm: initialCharacter?.criadoEm || Date.now(),
    atualizadoEm: Date.now(),
  };

  const effectiveStats = calculateDerivedStats(tempChar);

  // When class changes, adjust default class abilities and reset skill points if needed
  const handleSelectClass = (newClassId: string) => {
    setClasseId(newClassId);
    const cls = SYSTEM_CLASSES.find((c) => c.id === newClassId);
    if (!cls) return;

    // Reset class abilities for new class
    const defaultCount = newClassId === 'xama' ? 3 : Math.min(20, Math.max(1, nivel));
    setSelectedClassAbilitiesIds(cls.habilidades.slice(0, defaultCount).map((h) => h.id));

    // Reset class skill points
    setPontosPericiaClasse({});
  };

  const handleFinish = () => {
    // Collect origin abilities
    const originAbilities = selectedOrigin.habilidades.map((h) => h.id);

    // Merge origin abilities + selected class abilities + devotion gifts
    const mergedHabilidades = Array.from(
      new Set([
        ...(initialCharacter?.habilidadesIds || []),
        ...originAbilities,
        ...selectedClassAbilitiesIds,
        ...devocaoDadivasIds,
      ])
    );

    // Configure Devotion
    let devocaoConfig: DevotionConfig | undefined = undefined;
    if (selectedDeity && devocaoDadivasIds.length > 0) {
      devocaoConfig = {
        divindadeId: selectedDeity.id,
        divindadeNome: selectedDeity.nome,
        dogma: `${selectedDeity.dogmaNome}: "${selectedDeity.dogmaCitacao}" — ${selectedDeity.dogmaDescricao}`,
        dadivasEscolhidasIds: devocaoDadivasIds,
      };
    }

    const defaultWeapons = [
      {
        id: `weap-${Date.now()}`,
        nome: 'Ferrão de Ferro Antigo',
        tipo: 'Arma' as const,
        dano: '1d8',
        descricao: 'Ferrão forjado em Hallownest.',
        equipado: true,
      }
    ];

    const newChar: Character = {
      ...tempChar,
      id: initialCharacter?.id || `char-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      pvMax: initialCharacter?.pvMax ? initialCharacter.pvMax : effectiveStats.pvSugerido,
      pvAtual: initialCharacter?.pvAtual ? initialCharacter.pvAtual : effectiveStats.pvSugerido,
      pmMax: initialCharacter?.pmMax ? initialCharacter.pmMax : effectiveStats.pmSugerido,
      pmAtual: initialCharacter?.pmAtual ? initialCharacter.pmAtual : effectiveStats.pmSugerido,
      deslocamentoBase: effectiveStats.deslocamento,
      devocao: devocaoConfig,
      pontosPericiaClasse,
      habilidadesIds: mergedHabilidades,
      equipamentos: initialCharacter?.equipamentos && initialCharacter.equipamentos.length > 0
        ? initialCharacter.equipamentos
        : defaultWeapons,
      criadoEm: initialCharacter?.criadoEm || Date.now(),
      atualizadoEm: Date.now(),
    };

    onSave(newChar);
  };

  // Toggle class ability selection
  const handleToggleClassAbility = (abilityId: string) => {
    if (selectedClassAbilitiesIds.includes(abilityId)) {
      setSelectedClassAbilitiesIds(selectedClassAbilitiesIds.filter((id) => id !== abilityId));
    } else {
      if (selectedClassAbilitiesIds.length < maxClassAbilities) {
        setSelectedClassAbilitiesIds([...selectedClassAbilitiesIds, abilityId]);
      }
    }
  };

  // Toggle devotion gift selection (max 2)
  const handleToggleDevotionGift = (giftId: string) => {
    if (devocaoDadivasIds.includes(giftId)) {
      setDevocaoDadivasIds(devocaoDadivasIds.filter((id) => id !== giftId));
    } else {
      if (devocaoDadivasIds.length < 2) {
        setDevocaoDadivasIds([...devocaoDadivasIds, giftId]);
      }
    }
  };

  // Class skill points helper
  const classAllowedSkills = selectedClass.periciasDisponiveis || [];
  const maxClassPoints = selectedClass.pontosPericiaIniciais || 5;
  const totalClassPointsUsed = Object.values(pontosPericiaClasse).reduce((a, b) => a + (b || 0), 0);
  const remainingClassPoints = Math.max(0, maxClassPoints - totalClassPointsUsed);

  const handleAdjustClassSkillPoint = (skillId: string, delta: number) => {
    const currentPoints = pontosPericiaClasse[skillId] || 0;
    const nextPoints = currentPoints + delta;

    if (delta > 0) {
      if (remainingClassPoints <= 0 || nextPoints > 5) return;
    } else {
      if (nextPoints < 0) return;
    }

    const updated = { ...pontosPericiaClasse, [skillId]: nextPoints };
    if (nextPoints === 0) {
      delete updated[skillId];
    }
    setPontosPericiaClasse(updated);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Top Breadcrumb Header */}
      <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
        <div>
          <h1 className="font-cinzel text-xl sm:text-2xl font-bold text-neutral-100 tracking-wide flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            {initialCharacter ? 'Editar Inseto' : 'Criar Novo Personagem'}
          </h1>
          <p className="text-xs text-neutral-400 mt-1">
            Passo {step} de 7 · {
              step === 1 ? 'Identidade & Nível' :
              step === 2 ? 'Raça & Biologia' :
              step === 3 ? 'Origem & História' :
              step === 4 ? 'Classe & Habilidades' :
              step === 5 ? 'Devoção Divina (T20)' :
              step === 6 ? 'Atributos Base (7pts)' :
              'Perícias de Classe (+1 a +5)'
            }
          </p>
        </div>

        <button
          type="button"
          onClick={onCancel}
          className="text-xs text-neutral-400 hover:text-neutral-200 px-3 py-1.5 rounded-lg border border-neutral-800 hover:border-neutral-700 bg-neutral-900 transition-colors cursor-pointer"
        >
          Cancelar
        </button>
      </div>

      {/* Stepper Navigation bar (7 steps) */}
      <div className="space-y-2">
        <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800/80">
          <div
            className="h-full bg-gradient-to-r from-sky-500 to-cyan-300 transition-all duration-300 rounded-full"
            style={{ width: `${(step / 7) * 100}%` }}
          />
        </div>
        <div className="grid grid-cols-7 gap-1 bg-[#0a1020]/90 p-1.5 rounded-2xl border border-slate-800/80 text-center shadow-md">
          {[
            { num: 1, label: 'Identidade' },
            { num: 2, label: 'Raça' },
            { num: 3, label: 'Origem' },
            { num: 4, label: 'Classe' },
            { num: 5, label: 'Devoção' },
            { num: 6, label: 'Atributos' },
            { num: 7, label: 'Perícias' },
          ].map((s) => (
            <button
              key={s.num}
              type="button"
              onClick={() => setStep(s.num)}
              className={`py-2 px-1 rounded-xl text-[11px] sm:text-xs font-semibold transition-all cursor-pointer truncate ${
                step === s.num
                  ? 'bg-gradient-to-r from-sky-300 to-cyan-400 text-slate-950 shadow-md font-bold'
                  : s.num < step
                  ? 'text-sky-300/90 bg-sky-950/35 hover:bg-sky-950/60'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <span className="hidden sm:inline">{s.num}. </span>
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* STEP 1: CONCEITO, NÍVEL E IDENTIDADE */}
      {step === 1 && (
        <div className="space-y-4 p-6 rounded-xl border border-neutral-800 bg-neutral-900/50">
          <h2 className="font-cinzel text-lg font-bold text-neutral-200 flex items-center gap-2">
            <User className="w-4 h-4 text-cyan-400" />
            1. Identidade e Nível do Viajante
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1 sm:col-span-2">
              <label className="block text-xs font-semibold text-neutral-300">
                Nome do Personagem *
              </label>
              <input
                type="text"
                placeholder="Ex: Kaelen, o Silencioso"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 text-neutral-100 px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-neutral-300 flex items-center justify-between">
                <span>Nível Inicial *</span>
                <span className="text-cyan-400 font-mono font-bold">Nv. {nivel}</span>
              </label>
              <select
                value={nivel}
                onChange={(e) => setNivel(parseInt(e.target.value, 10))}
                className="w-full bg-neutral-950 border border-neutral-800 text-neutral-100 px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-cyan-500 font-mono"
              >
                {Array.from({ length: 20 }, (_, i) => i + 1).map((lvl) => (
                  <option key={lvl} value={lvl}>
                    Nível {lvl} {lvl === 1 ? '(Iniciante)' : lvl === 20 ? '(Lenda Máxima)' : ''}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-neutral-300">
                Nome do Jogador
              </label>
              <input
                type="text"
                placeholder="Seu nome ou apelido"
                value={jogador}
                onChange={(e) => setJogador(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 text-neutral-100 px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-semibold text-neutral-300">
                Conceito / Epíteto
              </label>
              <input
                type="text"
                placeholder="Ex: Duelista da Seda Errante"
                value={conceito}
                onChange={(e) => setConceito(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 text-neutral-100 px-3 py-2 rounded-lg text-sm focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          {/* Avatars */}
          <div className="space-y-2 pt-2">
            <label className="block text-xs font-semibold text-neutral-300">
              Retrato / Avatar
            </label>
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {DEFAULT_AVATARS.map((av, idx) => (
                <div
                  key={idx}
                  onClick={() => setAvatarUrl(av.url)}
                  className={`relative w-20 h-20 rounded-xl overflow-hidden cursor-pointer border-2 transition-all shrink-0 ${
                    avatarUrl === av.url
                      ? 'border-cyan-400 ring-2 ring-cyan-500/30 scale-105'
                      : 'border-neutral-800 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={av.url} alt={av.label} className="w-full h-full object-cover" />
                  <span className="absolute bottom-0 inset-x-0 bg-neutral-950/80 text-[9px] text-center text-neutral-200 py-0.5 truncate px-1">
                    {av.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* STEP 2: RAÇA */}
      {step === 2 && (
        <div className="space-y-4 p-5 sm:p-6 rounded-2xl hk-panel">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="font-cinzel text-lg font-bold text-slate-100 flex items-center gap-2">
              <Shield className="w-4 h-4 text-sky-400" />
              2. Raça e Biologia dos Ermos
            </h2>
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                placeholder="Buscar raça ou foco..."
                value={raceSearch}
                onChange={(e) => setRaceSearch(e.target.value)}
                className="w-full bg-[#070b15] border border-slate-800 text-slate-100 pl-8 pr-8 py-1.5 rounded-xl text-xs placeholder:text-slate-500 focus:outline-none focus:border-sky-400/60"
              />
              {raceSearch && (
                <button
                  type="button"
                  onClick={() => setRaceSearch('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-200 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[460px] overflow-y-auto pr-1">
            {SYSTEM_RACES.filter((r) => {
              const s = raceSearch.toLowerCase();
              return !s || r.nome.toLowerCase().includes(s) || r.foco.toLowerCase().includes(s) || r.descricao.toLowerCase().includes(s);
            }).map((r) => {
              const selected = r.id === racaId;
              return (
                <div
                  key={r.id}
                  onClick={() => setRacaId(r.id)}
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                    selected
                      ? 'border-cyan-500 bg-cyan-950/40 text-neutral-100 shadow-md'
                      : 'border-neutral-800 bg-neutral-950 hover:border-neutral-700 text-neutral-400'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-sm text-neutral-100">{r.nome}</h3>
                      {r.id === 'besouro-rigido' && (
                        <span className="text-[10px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded border border-amber-500/40 font-mono">
                          +3 Defesa
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-cyan-400/90 font-medium">{r.foco}</p>
                    <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed">
                      {r.descricao}
                    </p>
                  </div>

                  <div className="mt-2 pt-2 border-t border-neutral-800/60 flex items-center justify-between text-[11px] font-mono">
                    <span className="text-neutral-500">Atributos:</span>
                    <span className="text-amber-400 font-bold">
                      {Object.entries(r.atributos)
                        .map(([k, v]) => `${k.slice(0, 3).toUpperCase()} ${(v ?? 0) > 0 ? `+${v}` : v}`)
                        .join(', ')}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* STEP 3: ORIGEM */}
      {step === 3 && (
        <div className="space-y-4 p-5 sm:p-6 rounded-2xl hk-panel">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="font-cinzel text-lg font-bold text-slate-100 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-sky-400" />
              3. Origem e Passado em Hallownest
            </h2>
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                placeholder="Buscar origem ou buff..."
                value={originSearch}
                onChange={(e) => setOriginSearch(e.target.value)}
                className="w-full bg-[#070b15] border border-slate-800 text-slate-100 pl-8 pr-8 py-1.5 rounded-xl text-xs placeholder:text-slate-500 focus:outline-none focus:border-sky-400/60"
              />
              {originSearch && (
                <button
                  type="button"
                  onClick={() => setOriginSearch('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-200 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[460px] overflow-y-auto pr-1">
            {SYSTEM_ORIGINS.filter((o) => {
              const s = originSearch.toLowerCase();
              return (
                !s ||
                o.nome.toLowerCase().includes(s) ||
                o.descricao.toLowerCase().includes(s) ||
                o.buffs.some((b) => b.nome.toLowerCase().includes(s))
              );
            }).map((o) => {
              const selected = o.id === origemId;
              return (
                <div
                  key={o.id}
                  onClick={() => setOrigemId(o.id)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all space-y-2 ${
                    selected
                      ? 'border-cyan-500 bg-cyan-950/40 text-neutral-100 shadow-md'
                      : 'border-neutral-800 bg-neutral-950 hover:border-neutral-700 text-neutral-400'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-sm text-neutral-100">{o.nome}</h3>
                    {o.criador && (
                      <span className="text-[10px] text-neutral-500 font-mono">{o.criador}</span>
                    )}
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed">{o.descricao}</p>

                  <div className="pt-2 border-t border-neutral-800/60 grid grid-cols-2 gap-2 text-[11px]">
                    <div className="text-emerald-400">
                      <strong>Buffs:</strong> {o.buffs.map((b) => b.nome).join(', ')}
                    </div>
                    <div className="text-rose-400">
                      <strong>Nerf:</strong> {o.nerf.nome}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* STEP 4: CLASSE & HABILIDADES DE CLASSE CONFORME NÍVEL */}
      {step === 4 && (
        <div className="space-y-5 p-6 rounded-xl border border-neutral-800 bg-neutral-900/50">
          <div>
            <h2 className="font-cinzel text-lg font-bold text-neutral-200 flex items-center gap-2">
              <Swords className="w-4 h-4 text-cyan-400" />
              4. Classe & Habilidades de Nível (Nv. {nivel})
            </h2>
            <p className="text-xs text-neutral-400 mt-1">
              {selectedClass.id === 'xama'
                ? `O Xamã ganha 2 a 3 habilidades por nível e desbloqueia círculos progressivos (Nv. 1 Seda, Nv. 5 Alma, Nv. 9 Sonhos, Nv. 13 Pesadelos, Nv. 17 Vazio). Permitidas: até ${maxClassAbilities}.`
                : `No nível ${nivel}, a classe ${selectedClass.nome} permite escolher ${maxClassAbilities} habilidade(s) de classe (1 por nível ganho).`}
            </p>
          </div>

          {/* Class Picker Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {SYSTEM_CLASSES.map((c) => {
              const selected = c.id === classeId;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => handleSelectClass(c.id)}
                  className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    selected
                      ? 'border-cyan-500 bg-cyan-950/60 text-cyan-200 shadow-sm'
                      : 'border-neutral-800 bg-neutral-950 text-neutral-400 hover:border-neutral-700'
                  }`}
                >
                  <div className="font-bold text-xs truncate text-neutral-100">{c.nome}</div>
                  <div className="text-[10px] text-cyan-400/80 truncate mt-0.5">{c.funcao}</div>
                </button>
              );
            })}
          </div>

          {/* Selected Class Highlight */}
          <div className="p-3.5 rounded-xl bg-neutral-950 border border-neutral-800 space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-cyan-300 font-cinzel">
                {selectedClass.nome} · {selectedClass.identidade}
              </span>
              <span className="text-xs text-amber-400 font-mono">
                {selectedClass.mecanicaExclusiva.nome}
              </span>
            </div>
            <p className="text-xs text-neutral-400">{selectedClass.mecanicaExclusiva.descricao}</p>
          </div>

          {/* Class Abilities Selector according to Level */}
          <div className="space-y-3 pt-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-xs text-slate-200">
                  Habilidades Aprendidas para o Nível {nivel}:
                </span>
                <span className={`px-2 py-0.5 rounded-md text-xs font-mono font-bold ${
                  selectedClassAbilitiesIds.length === maxClassAbilities
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                    : 'bg-amber-950 text-amber-300 border border-amber-800'
                }`}>
                  {selectedClassAbilitiesIds.length} / {maxClassAbilities} Selecionadas
                </span>
              </div>

              <div className="relative w-full sm:w-56">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  placeholder="Filtrar habilidades..."
                  value={abilitySearch}
                  onChange={(e) => setAbilitySearch(e.target.value)}
                  className="w-full bg-[#070b15] border border-slate-800 text-slate-100 pl-8 pr-7 py-1.5 rounded-xl text-xs placeholder:text-slate-500 focus:outline-none focus:border-sky-400/60"
                />
                {abilitySearch && (
                  <button
                    type="button"
                    onClick={() => setAbilitySearch('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-200 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[380px] overflow-y-auto pr-1">
              {selectedClass.habilidades.filter((hab) => {
                const s = abilitySearch.toLowerCase();
                return !s || hab.nome.toLowerCase().includes(s) || hab.descricao.toLowerCase().includes(s) || hab.tipoAcao.toLowerCase().includes(s);
              }).map((hab) => {
                const isSelected = selectedClassAbilitiesIds.includes(hab.id);
                // Circle lock for Xamã
                let isLocked = false;
                let lockMsg = '';
                if (selectedClass.id === 'xama' && hab.circulo) {
                  if (hab.circulo === 2 && nivel < 5) {
                    isLocked = true;
                    lockMsg = '🔒 Requer Nível 5 (2º Círculo: Alma)';
                  } else if (hab.circulo === 3 && nivel < 9) {
                    isLocked = true;
                    lockMsg = '🔒 Requer Nível 9 (3º Círculo: Sonhos)';
                  } else if (hab.circulo === 4 && nivel < 13) {
                    isLocked = true;
                    lockMsg = '🔒 Requer Nível 13 (4º Círculo: Pesadelos)';
                  } else if (hab.circulo === 5 && nivel < 17) {
                    isLocked = true;
                    lockMsg = '🔒 Requer Nível 17 (5º Círculo: Vazio)';
                  }
                }

                return (
                  <div
                    key={hab.id}
                    onClick={() => {
                      if (!isLocked) handleToggleClassAbility(hab.id);
                    }}
                    className={`p-3.5 rounded-xl border text-left transition-all flex flex-col justify-between ${
                      isLocked
                        ? 'opacity-40 border-neutral-800 bg-neutral-950 cursor-not-allowed'
                        : isSelected
                        ? 'border-cyan-500 bg-cyan-950/40 text-neutral-100 shadow-sm cursor-pointer'
                        : 'border-neutral-800 bg-neutral-950 hover:border-neutral-700 text-neutral-400 cursor-pointer'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <div className={`w-4 h-4 rounded flex items-center justify-center border ${
                            isSelected ? 'bg-cyan-500 border-cyan-400 text-neutral-950' : 'border-neutral-700 bg-neutral-900'
                          }`}>
                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                          <span className="font-semibold text-xs text-neutral-100">{hab.nome}</span>
                        </div>

                        <span className="font-mono text-[11px] text-cyan-300 font-bold">
                          {hab.custoPM} PM
                        </span>
                      </div>

                      <div className="text-[10px] text-neutral-400 mt-1 flex items-center gap-2">
                        <span className="px-1.5 py-0.5 rounded bg-neutral-900 border border-neutral-800">
                          {hab.tipoAcao}
                        </span>
                        {hab.circulo && (
                          <span className="px-1.5 py-0.5 rounded bg-purple-950/60 text-purple-300 border border-purple-800">
                            {hab.circulo}º Círculo
                          </span>
                        )}
                        {hab.alcance && <span>Alcance: {hab.alcance}</span>}
                      </div>

                      <p className="text-xs text-neutral-300 mt-2 line-clamp-2 leading-relaxed">
                        {hab.descricao}
                      </p>
                    </div>

                    {isLocked && (
                      <div className="mt-2 text-[10px] text-rose-400 font-semibold flex items-center gap-1">
                        <Lock className="w-3 h-3" />
                        <span>{lockMsg}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* STEP 5: DEVOÇÃO DIVINA (T20 SYSTEM) */}
      {step === 5 && (
        <div className="space-y-5 p-6 rounded-xl border border-neutral-800 bg-neutral-900/50">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="font-cinzel text-lg font-bold text-neutral-200 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                5. Sistema de Devoção (Estilo Tormenta20)
              </h2>
              <span className="text-xs text-neutral-400 font-mono">1 Devoção Máx · 2 Dádivas</span>
            </div>
            <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
              O personagem pode ser devoto de <strong>uma divindade</strong> ou <strong>não possuir devoção</strong>.
              A divindade escolhida impõe um <strong>Dogma</strong> e concede acesso a 10 Dádivas Divinas, das quais o jogador escolhe <strong>exatamente 2</strong>. Personagens não devotos não sofrem penalidades.
            </p>
          </div>

          {/* Deity Selector Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <button
              type="button"
              onClick={() => {
                setDevocaoDivindadeId(null);
                setDevocaoDadivasIds([]);
              }}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                devocaoDivindadeId === null
                  ? 'border-cyan-500 bg-cyan-950/50 text-cyan-200 font-bold'
                  : 'border-neutral-800 bg-neutral-950 text-neutral-400 hover:border-neutral-700'
              }`}
            >
              <div className="text-xs font-bold text-neutral-200">Sem Devoção</div>
              <div className="text-[10px] text-neutral-500 mt-0.5">Livre de dogmas e votos</div>
            </button>

            {SYSTEM_DEITIES.map((deity) => {
              const selected = devocaoDivindadeId === deity.id;
              return (
                <button
                  key={deity.id}
                  type="button"
                  onClick={() => {
                    setDevocaoDivindadeId(deity.id);
                    setDevocaoDadivasIds([]);
                  }}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    selected
                      ? 'border-amber-500 bg-amber-950/40 text-amber-200 shadow-sm font-bold'
                      : 'border-neutral-800 bg-neutral-950 text-neutral-400 hover:border-neutral-700'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <span className="text-base">{deity.simbolo}</span>
                    <span className="text-xs font-bold text-neutral-100 truncate">{deity.nome}</span>
                  </div>
                  <div className="text-[10px] text-amber-400/80 truncate mt-0.5">{deity.titulo}</div>
                </button>
              );
            })}
          </div>

          {/* Selected Deity Details & Dogma */}
          {selectedDeity ? (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-neutral-950 border border-amber-500/40 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{selectedDeity.simbolo}</span>
                    <h3 className="font-cinzel font-bold text-neutral-100 text-base">
                      {selectedDeity.nome} — {selectedDeity.titulo}
                    </h3>
                  </div>
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30">
                    Dogma Ativo
                  </span>
                </div>

                <div className="p-3 rounded-lg bg-neutral-900 border border-neutral-800 space-y-1 text-xs">
                  <div className="font-bold text-amber-300">
                    DOGMA: {selectedDeity.dogmaNome}
                  </div>
                  <div className="italic text-neutral-300">
                    “{selectedDeity.dogmaCitacao}”
                  </div>
                  <p className="text-[11px] text-neutral-400 pt-1 leading-relaxed">
                    {selectedDeity.dogmaDescricao}
                  </p>
                </div>
              </div>

              {/* 10 Dádivas Divinas Grid - Choose 2 */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-xs text-neutral-200">
                    Escolha 2 Dádivas Divinas de {selectedDeity.nome}:
                  </span>
                  <span className={`px-2.5 py-0.5 rounded text-xs font-mono font-bold ${
                    devocaoDadivasIds.length === 2
                      ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                      : 'bg-amber-950 text-amber-300 border border-amber-800'
                  }`}>
                    {devocaoDadivasIds.length} / 2 Escolhidas
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[380px] overflow-y-auto pr-1">
                  {selectedDeity.dadivas.map((dadiva) => {
                    const isSelected = devocaoDadivasIds.includes(dadiva.id);
                    const canSelect = isSelected || devocaoDadivasIds.length < 2;

                    return (
                      <div
                        key={dadiva.id}
                        onClick={() => handleToggleDevotionGift(dadiva.id)}
                        className={`p-3.5 rounded-xl border text-left transition-all flex flex-col justify-between ${
                          isSelected
                            ? 'border-amber-400 bg-amber-950/40 text-neutral-100 shadow-sm cursor-pointer'
                            : canSelect
                            ? 'border-neutral-800 bg-neutral-950 hover:border-neutral-700 text-neutral-400 cursor-pointer'
                            : 'border-neutral-800 bg-neutral-950/50 opacity-40 cursor-not-allowed text-neutral-500'
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <div className={`w-4 h-4 rounded flex items-center justify-center border ${
                                isSelected ? 'bg-amber-400 border-amber-300 text-neutral-950' : 'border-neutral-700 bg-neutral-900'
                              }`}>
                                {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                              </div>
                              <span className="font-semibold text-xs text-neutral-100">{dadiva.nome}</span>
                            </div>

                            <span className="font-mono text-[11px] text-amber-300 font-bold">
                              {dadiva.custoPM > 0 ? `${dadiva.custoPM} PM` : 'Passiva'}
                            </span>
                          </div>

                          <div className="text-[10px] text-neutral-400 mt-1 flex items-center gap-2">
                            <span className="px-1.5 py-0.5 rounded bg-neutral-900 border border-neutral-800">
                              {dadiva.tipoAcao}
                            </span>
                            {dadiva.alcance && <span>Alcance: {dadiva.alcance}</span>}
                            {dadiva.area && <span>Área: {dadiva.area}</span>}
                          </div>

                          <p className="text-xs text-neutral-300 mt-2 leading-relaxed">
                            {dadiva.descricao}
                          </p>
                        </div>

                        {dadiva.danoEfeito && (
                          <div className="mt-2 pt-1.5 border-t border-neutral-800/60 font-mono text-[11px] text-rose-300">
                            {dadiva.danoEfeito}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 rounded-xl bg-neutral-950 border border-neutral-800 text-center space-y-2">
              <Shield className="w-8 h-8 mx-auto text-neutral-600" />
              <p className="text-xs text-neutral-400">
                Seu personagem optou por não ter Devoção a deuses ou Seres Superiores.
              </p>
              <p className="text-[11px] text-neutral-500">
                Ele não precisa seguir dogmas divinos e não sofre nenhuma penalidade.
              </p>
            </div>
          )}
        </div>
      )}

      {/* STEP 6: ATRIBUTOS BASE (7 PONTOS LIVRES) */}
      {step === 6 && (() => {
        const totalPontosDistribuidos = Object.values(atributosBase).reduce((acc: number, val: number | undefined) => acc + (val ?? 0), 0);
        const pontosRestantes = 7 - totalPontosDistribuidos;

        return (
          <div className="space-y-6 p-6 rounded-xl border border-neutral-800 bg-neutral-900/50">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="font-cinzel text-lg font-bold text-neutral-200">
                  6. Atributos Base dos Insetos (7 Pontos)
                </h2>
                <p className="text-xs text-neutral-400 mt-1">
                  Distribua seus <strong>7 pontos livres</strong> entre os 6 atributos principais. É permitido retirar até <strong>-2 pontos</strong> em atributos para obter pontos extras para investir em outros atributos.
                </p>
              </div>

              <div className="text-right">
                <span className={`px-3 py-1 rounded-full text-xs font-bold font-mono ${
                  pontosRestantes === 0
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                    : pontosRestantes > 0
                    ? 'bg-amber-950 text-amber-300 border border-amber-800'
                    : 'bg-rose-950 text-rose-300 border border-rose-800'
                }`}>
                  {pontosRestantes === 0
                    ? '✓ Pontos Equilibrados'
                    : pontosRestantes > 0
                    ? `${pontosRestantes} Pontos Restantes`
                    : `Excesso de ${Math.abs(pontosRestantes)} Pontos`}
                </span>
              </div>
            </div>

            {/* Attributes Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {(
                [
                  { key: 'forca' as const, label: 'Força (FOR)', desc: 'Luta e Atletismo' },
                  { key: 'constituicao' as const, label: 'Constituição (CON)', desc: 'Fortitude e PV' },
                  { key: 'destreza' as const, label: 'Destreza (DES)', desc: 'Pontaria, Reflexos, Esquiva' },
                  { key: 'inteligencia' as const, label: 'Inteligência (INT)', desc: 'Investigação e Ofício' },
                  { key: 'sabedoria' as const, label: 'Sabedoria (SAB)', desc: 'Percepção, Vontade e Ocultismo' },
                  { key: 'carisma' as const, label: 'Carisma (CAR)', desc: 'Domesticação e Performance' },
                ]
              ).map(({ key, label, desc }) => {
                const baseVal = atributosBase[key] || 0;
                const raceVal = selectedRace.atributos[key] || 0;
                const totalVal = effectiveStats.atributos[key] || 0;

                return (
                  <div
                    key={key}
                    className="p-3.5 rounded-xl border border-neutral-800 bg-neutral-950 space-y-2"
                  >
                    <div>
                      <span className="text-xs font-bold text-neutral-200 block truncate">{label}</span>
                      <span className="text-[10px] text-neutral-500 block truncate">{desc}</span>
                    </div>

                    <div className="flex items-center justify-between bg-neutral-900 px-3 py-1.5 rounded-lg border border-neutral-800">
                      <button
                        type="button"
                        onClick={() =>
                          setAtributosBase((prev) => ({
                            ...prev,
                            [key]: Math.max(-2, (prev[key] || 0) - 1),
                          }))
                        }
                        disabled={baseVal <= -2}
                        title={baseVal <= -2 ? 'Limite mínimo de -2 atingido' : 'Retirar 1 ponto (libera +1 ponto livre)'}
                        className="w-7 h-7 rounded bg-neutral-800 hover:bg-neutral-700 disabled:opacity-30 disabled:cursor-not-allowed text-neutral-300 font-bold cursor-pointer text-sm"
                      >
                        -
                      </button>

                      <div className="text-center font-mono">
                        <span className="text-lg font-bold text-neutral-100">{totalVal >= 0 ? `+${totalVal}` : totalVal}</span>
                        <div className="text-[9px] text-neutral-500">Base: {baseVal >= 0 ? `+${baseVal}` : baseVal}</div>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setAtributosBase((prev) => ({
                            ...prev,
                            [key]: (prev[key] || 0) + 1,
                          }))
                        }
                        disabled={pontosRestantes <= 0}
                        title={pontosRestantes <= 0 ? 'Sem pontos restantes' : 'Adicionar 1 ponto'}
                        className="w-7 h-7 rounded bg-neutral-800 hover:bg-cyan-500 hover:text-neutral-950 disabled:opacity-30 disabled:cursor-not-allowed text-cyan-300 font-bold cursor-pointer text-sm"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-[10px] text-neutral-500 flex justify-between pt-1 border-t border-neutral-800/60">
                      <span>Bônus Raça:</span>
                      <span className={raceVal > 0 ? 'text-emerald-400 font-mono font-bold' : raceVal < 0 ? 'text-rose-400 font-mono font-bold' : 'text-neutral-400 font-mono'}>
                        {raceVal > 0 ? `+${raceVal}` : raceVal}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick preview stats */}
            <div className="p-4 rounded-lg bg-neutral-950 border border-neutral-800 grid grid-cols-4 gap-2 text-center text-xs">
              <div>
                <span className="text-[10px] text-neutral-500 uppercase">PV Sugerido</span>
                <div className="font-mono font-bold text-rose-300 text-sm">{effectiveStats.pvSugerido}</div>
              </div>
              <div>
                <span className="text-[10px] text-neutral-500 uppercase">PM Sugerido</span>
                <div className="font-mono font-bold text-cyan-300 text-sm">{effectiveStats.pmSugerido}</div>
              </div>
              <div>
                <span className="text-[10px] text-neutral-500 uppercase">Defesa Base</span>
                <div className="font-mono font-bold text-amber-300 text-sm">{effectiveStats.defesa}</div>
              </div>
              <div>
                <span className="text-[10px] text-neutral-500 uppercase">Deslocamento</span>
                <div className="font-mono font-bold text-neutral-200 text-sm">{effectiveStats.deslocamento}m</div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* STEP 7: PERÍCIAS DE CLASSE (+1 PONTO CADA, MÁX +5) */}
      {step === 7 && (
        <div className="space-y-6 p-6 rounded-xl border border-neutral-800 bg-neutral-900/50">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="font-cinzel text-lg font-bold text-neutral-200 flex items-center gap-2">
                  <Award className="w-4 h-4 text-cyan-400" />
                  7. Perícias Treinadas da Classe ({selectedClass.nome})
                </h2>
                <p className="text-xs text-neutral-400 mt-1">
                  Distribua <strong>{maxClassPoints} pontos</strong> entre as perícias permitidas da sua classe.
                  Cada ponto confere <strong>+1 no teste</strong> (máx. <strong>+5</strong> por perícia).
                </p>
              </div>

              <div className="text-right">
                <span className={`px-3 py-1 rounded-full text-xs font-bold font-mono ${
                  remainingClassPoints === 0
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                    : 'bg-amber-950 text-amber-300 border border-amber-800'
                }`}>
                  {remainingClassPoints === 0
                    ? `✓ Todos os ${maxClassPoints} Pontos Alocados`
                    : `${remainingClassPoints} Pontos de Classe Disponíveis`}
                </span>
              </div>
            </div>

            {/* Architecture Banner */}
            <div className="p-3 rounded-lg bg-neutral-950 border border-neutral-800 text-xs text-neutral-400 mt-3 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-amber-300">
                <Info className="w-3.5 h-3.5 text-amber-400" />
                <span>Regra Oficial: Perícias de Classe</span>
              </div>
              <p className="text-[11px] leading-relaxed">
                Os pontos de classe são separados dos bônus de Atributos, Raça e Origem.
                Bônus Total da Perícia = <strong>Modificador de Atributo + Pontos de Classe (+1 a +5)</strong> + outros bônus de treinamento.
              </p>
            </div>
          </div>

          {/* Class Skills Allocation Grid */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-cyan-300 uppercase tracking-wider">
              Perícias Permitidas para {selectedClass.nome} ({classAllowedSkills.length} Opções)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {classAllowedSkills.map((skId) => {
                const skillDef = SYSTEM_SKILLS.find((s) => s.id === skId);
                const skillName = skillDef ? skillDef.nome : skId.charAt(0).toUpperCase() + skId.slice(1);
                const attrKey = skillDef?.atributoChave || 'forca';
                const attrMod = effectiveStats.atributos[attrKey] || 0;
                const pts = pontosPericiaClasse[skId] || 0;
                const totalMod = attrMod + pts;

                return (
                  <div
                    key={skId}
                    className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-all ${
                      pts > 0
                        ? 'border-cyan-500/80 bg-cyan-950/40 text-neutral-100 shadow-sm'
                        : 'border-neutral-800 bg-neutral-950 text-neutral-400 hover:border-neutral-700'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-xs text-neutral-100 truncate">
                          {skillName}
                        </span>
                        <span className="text-[9px] uppercase px-1.5 py-0.2 rounded bg-neutral-900 border border-neutral-800 text-neutral-400 font-mono">
                          {attrKey.slice(0, 3)}
                        </span>
                      </div>
                      <div className="text-[10px] text-neutral-500 mt-0.5">
                        Atributo ({attrMod >= 0 ? `+${attrMod}` : attrMod}) + Classe (+{pts}) = <strong>{totalMod >= 0 ? `+${totalMod}` : totalMod}</strong>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1 bg-neutral-900 px-2 py-1 rounded-lg border border-neutral-800">
                        <button
                          type="button"
                          onClick={() => handleAdjustClassSkillPoint(skId, -1)}
                          disabled={pts <= 0}
                          className="w-6 h-6 rounded bg-neutral-800 hover:bg-neutral-700 disabled:opacity-30 disabled:cursor-not-allowed text-neutral-200 text-xs font-bold cursor-pointer"
                        >
                          -
                        </button>
                        <span className="font-mono text-xs font-bold text-cyan-300 w-6 text-center">
                          +{pts}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleAdjustClassSkillPoint(skId, 1)}
                          disabled={remainingClassPoints <= 0 || pts >= 5}
                          className="w-6 h-6 rounded bg-neutral-800 hover:bg-cyan-500 hover:text-neutral-950 disabled:opacity-30 disabled:cursor-not-allowed text-cyan-300 text-xs font-bold cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      <div className="font-mono text-xs font-bold text-neutral-200 w-10 text-right">
                        {totalMod >= 0 ? `+${totalMod}` : totalMod}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Navigation Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-neutral-800">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(1, s - 1))}
          disabled={step === 1}
          className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 disabled:opacity-30 disabled:cursor-not-allowed text-neutral-300 text-xs font-medium rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Anterior</span>
        </button>

        {step < 7 ? (
          <button
            type="button"
            onClick={() => setStep((s) => Math.min(7, s + 1))}
            className="px-5 py-2 bg-cyan-400 hover:bg-cyan-300 text-neutral-950 text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <span>Próximo Passo</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleFinish}
            className="px-6 py-2 bg-emerald-400 hover:bg-emerald-300 text-neutral-950 text-xs font-bold rounded-lg transition-colors flex items-center gap-2 cursor-pointer shadow-md shadow-emerald-950/40"
          >
            <Check className="w-4 h-4 stroke-[2.5]" />
            <span>Salvar e Abrir Ficha</span>
          </button>
        )}
      </div>
    </div>
  );
};
