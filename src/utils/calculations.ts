import { Attributes, Character, AttributeKey } from '../types/rpg';
import { SYSTEM_RACES } from '../data/races';
import { SYSTEM_ORIGINS } from '../data/origins';
import { SYSTEM_CLASSES } from '../data/classes';

export function calculateEffectiveAttributes(char: Character): Attributes {
  const race = SYSTEM_RACES.find((r) => r.id === char.racaId);
  const origin = SYSTEM_ORIGINS.find((o) => o.id === char.origemId);

  const finalAttrs: Attributes = {
    forca: char.atributosBase.forca || 0,
    constituicao: char.atributosBase.constituicao || 0,
    destreza: char.atributosBase.destreza || 0,
    inteligencia: char.atributosBase.inteligencia || 0,
    sabedoria: char.atributosBase.sabedoria ?? (char.atributosBase.presenca || 0),
    carisma: char.atributosBase.carisma || 0,
  };

  // Aplicar bônus raciais
  if (race) {
    if (race.atributos.forca) finalAttrs.forca += race.atributos.forca;
    if (race.atributos.constituicao) finalAttrs.constituicao += race.atributos.constituicao;
    if (race.atributos.destreza) finalAttrs.destreza += race.atributos.destreza;
    if (race.atributos.inteligencia) finalAttrs.inteligencia += race.atributos.inteligencia;
    if (race.atributos.sabedoria) finalAttrs.sabedoria += race.atributos.sabedoria;
    if (race.atributos.carisma) finalAttrs.carisma += race.atributos.carisma;
  }

  // Aplicar buffs e nerfs de origem
  if (origin) {
    origin.buffs.forEach((b) => {
      if (b.modificadores) {
        if (b.modificadores.forca) finalAttrs.forca += b.modificadores.forca;
        if (b.modificadores.constituicao) finalAttrs.constituicao += b.modificadores.constituicao;
        if (b.modificadores.destreza) finalAttrs.destreza += b.modificadores.destreza;
        if (b.modificadores.inteligencia) finalAttrs.inteligencia += b.modificadores.inteligencia;
        if (b.modificadores.sabedoria) finalAttrs.sabedoria += b.modificadores.sabedoria;
        if (b.modificadores.carisma) finalAttrs.carisma += b.modificadores.carisma;
      }
    });

    if (origin.nerf.modificadores) {
      if (origin.nerf.modificadores.forca) finalAttrs.forca += origin.nerf.modificadores.forca;
      if (origin.nerf.modificadores.constituicao) finalAttrs.constituicao += origin.nerf.modificadores.constituicao;
      if (origin.nerf.modificadores.destreza) finalAttrs.destreza += origin.nerf.modificadores.destreza;
      if (origin.nerf.modificadores.inteligencia) finalAttrs.inteligencia += origin.nerf.modificadores.inteligencia;
      if (origin.nerf.modificadores.sabedoria) finalAttrs.sabedoria += origin.nerf.modificadores.sabedoria;
      if (origin.nerf.modificadores.carisma) finalAttrs.carisma += origin.nerf.modificadores.carisma;
    } else if (
      origin.nerf.nome.includes('Corpo de Artista') ||
      origin.nerf.nome.includes('Fragilidade Cênica') ||
      origin.nerf.descricao.includes('-2 Força')
    ) {
      finalAttrs.forca -= 2;
    }
  }

  return finalAttrs;
}

export function calculateDerivedStats(char: Character) {
  const attrs = calculateEffectiveAttributes(char);
  const race = SYSTEM_RACES.find((r) => r.id === char.racaId);
  const origin = SYSTEM_ORIGINS.find((o) => o.id === char.origemId);
  const cls = SYSTEM_CLASSES.find((c) => c.id === char.classeId);

  // Defesa Base: 10 + Destreza + Bônus Raciais + Bônus Ficha + Armaduras/Escudos Equipados
  let defesa = 10 + attrs.destreza + (char.defesaBonus || 0);
  if (race?.id === 'besouro-rigido') {
    defesa += 3;
  } else if (race?.id === 'baldur') {
    defesa += 2;
  }

  // Bônus de Armaduras e Escudos Equipados
  const bonusDefesaEquipamentos = (char.equipamentos || []).reduce((acc, eq) => {
    if (eq.equipado && typeof eq.defesa === 'number') {
      return acc + eq.defesa;
    }
    return acc;
  }, 0);
  defesa += bonusDefesaEquipamentos;

  // Deslocamento: base 9m
  let deslocamento = char.deslocamentoBase || 9;
  if (race?.id === 'abelhas') {
    deslocamento = 8; // voo
  }
  if (
    origin?.nerf.nome.includes('Peso do Propósito') ||
    origin?.nerf.nome.includes('Corpo Enraizado') ||
    origin?.nerf.nome.includes('Inflexibilidade Vítrea') ||
    origin?.nerf.descricao.includes('-2m')
  ) {
    deslocamento -= 2;
  }
  if (
    origin?.nerf.nome.includes('Passo Senil') ||
    origin?.nerf.descricao.includes('-3m')
  ) {
    deslocamento -= 3;
  }
  if (origin?.buffs.some((b) => b.nome.includes('Passos do Mestre'))) {
    deslocamento += 2;
  }
  deslocamento += (char.deslocamentoBonus || 0);

  // PV Máximo Oficial baseado na Classe:
  // PV = PV_inicial + Constituição + ((Nível - 1) * PV_por_nível)
  const nivelExtra = Math.max(0, (char.nivel || 1) - 1);
  const basePvInicial = cls?.pvInicial ?? 14;
  const basePvPorNivel = cls?.pvPorNivel ?? 6;
  let originPvBonus = 0;
  let originPvBonusNome = '';
  if (origin?.id === 'experimento-sangue-vital') {
    originPvBonus = 4;
    originPvBonusNome = 'Experimento de Sangue Vital (+4 PV)';
  } else if (origin?.id === 'rito-greyroot') {
    originPvBonus = 5;
    originPvBonusNome = 'Rito de Greyroot (+5 PV)';
  }
  const pvCalculado = basePvInicial + (attrs.constituicao || 0) + (nivelExtra * basePvPorNivel) + originPvBonus;

  // PM Máximo Oficial baseado na Classe:
  // PM = PM_inicial + ((Nível - 1) * PM_por_nível)
  const basePmInicial = cls?.pmInicial ?? 6;
  const basePmPorNivel = cls?.pmPorNivel ?? 3;
  let racePmBonus = 0;
  let racePmBonusNome = '';
  if (race?.id === 'caracol') {
    racePmBonus = 4;
    racePmBonusNome = 'Caracol Xamânico (+4 PM)';
  }
  const pmCalculado = basePmInicial + (nivelExtra * basePmPorNivel) + racePmBonus;

  const conMod = attrs.constituicao || 0;
  const formulaPv = `${basePvInicial} (Base ${cls?.nome || 'Classe'}) + ${conMod >= 0 ? `+${conMod}` : conMod} (CON) + ${nivelExtra} × ${basePvPorNivel} (Níveis)${originPvBonus > 0 ? ` + ${originPvBonus} (${origin?.nome})` : ''} = ${Math.max(1, pvCalculado)} PV`;
  const formulaPm = `${basePmInicial} (Base ${cls?.nome || 'Classe'}) + ${nivelExtra} × ${basePmPorNivel} (Níveis)${racePmBonus > 0 ? ` + ${racePmBonus} (${race?.nome})` : ''} = ${Math.max(1, pmCalculado)} PM`;

  return {
    atributos: attrs,
    defesa,
    deslocamento,
    pvSugerido: Math.max(1, pvCalculado),
    pmSugerido: Math.max(1, pmCalculado),
    pvPmDetails: {
      basePvInicial,
      pvPorNivel: basePvPorNivel,
      constituicaoMod: conMod,
      originPvBonus,
      originPvBonusNome,
      totalPvCalculado: Math.max(1, pvCalculado),
      basePmInicial,
      pmPorNivel: basePmPorNivel,
      racePmBonus,
      racePmBonusNome,
      totalPmCalculado: Math.max(1, pmCalculado),
      nivel: char.nivel || 1,
      nivelExtra,
      formulaPv,
      formulaPm,
    },
  };
}

export interface PvPmProgressionDetails {
  basePvInicial: number;
  pvPorNivel: number;
  constituicaoMod: number;
  originPvBonus: number;
  originPvBonusNome?: string;
  totalPvCalculado: number;
  basePmInicial: number;
  pmPorNivel: number;
  racePmBonus: number;
  racePmBonusNome?: string;
  totalPmCalculado: number;
  nivel: number;
  nivelExtra: number;
  formulaPv: string;
  formulaPm: string;
}

export interface ProgressionStep {
  nivel: number;
  pv: number;
  pm: number;
  deltaPv: number;
  deltaPm: number;
  pontosPericiaClasse: number;
  limiteHabilidadesClasse: number;
  isCurrent: boolean;
  marco?: string;
}

/**
 * Gera a tabela de progressão nível a nível (1 a 20) com PV, PM, Perícias e Slots de Habilidades.
 */
export function getPvPmProgressionTable(char: Character, maxLevel: number = 20): ProgressionStep[] {
  const attrs = calculateEffectiveAttributes(char);
  const race = SYSTEM_RACES.find((r) => r.id === char.racaId);
  const origin = SYSTEM_ORIGINS.find((o) => o.id === char.origemId);
  const cls = SYSTEM_CLASSES.find((c) => c.id === char.classeId);

  const basePvInicial = cls?.pvInicial ?? 14;
  const basePvPorNivel = cls?.pvPorNivel ?? 6;
  const basePmInicial = cls?.pmInicial ?? 6;
  const basePmPorNivel = cls?.pmPorNivel ?? 3;

  let originPvBonus = 0;
  if (origin?.id === 'experimento-sangue-vital') originPvBonus = 4;
  else if (origin?.id === 'rito-greyroot') originPvBonus = 5;

  let racePmBonus = 0;
  if (race?.id === 'caracol') racePmBonus = 4;

  const currentLevel = char.nivel || 1;
  const steps: ProgressionStep[] = [];

  for (let lvl = 1; lvl <= maxLevel; lvl++) {
    const extra = lvl - 1;
    const pv = Math.max(1, basePvInicial + (attrs.constituicao || 0) + (extra * basePvPorNivel) + originPvBonus);
    const pm = Math.max(1, basePmInicial + (extra * basePmPorNivel) + racePmBonus);
    const deltaPv = lvl === 1 ? (basePvInicial + (attrs.constituicao || 0) + originPvBonus) : basePvPorNivel;
    const deltaPm = lvl === 1 ? (basePmInicial + racePmBonus) : basePmPorNivel;
    const pontosPericiaClasse = calculateClassSkillPointsAvailable(lvl, cls?.pontosPericiaIniciais || 5);
    const limiteHabilidadesClasse = cls?.id === 'xama'
      ? Math.min(45, Math.max(3, lvl * 2))
      : Math.min(20, Math.max(1, lvl));

    let marco: string | undefined = undefined;
    if (lvl === 1) marco = 'Início de Jornada';
    else if (lvl === 5) marco = 'Marco: +1 Ponto de Perícia';
    else if (lvl === 9) marco = 'Marco: +1 Ponto de Perícia';
    else if (lvl === 13) marco = 'Marco: +1 Ponto de Perícia';
    else if (lvl === 17) marco = 'Marco: +1 Ponto de Perícia';
    else if (lvl === 10) marco = 'Grau de Mestre';
    else if (lvl === 20) marco = 'Ápice Lendário';

    steps.push({
      nivel: lvl,
      pv,
      pm,
      deltaPv,
      deltaPm,
      pontosPericiaClasse,
      limiteHabilidadesClasse,
      isCurrent: lvl === currentLevel,
      marco,
    });
  }

  return steps;
}

/**
 * Calcula a quantidade de pontos de perícia que a classe fornece no nível dado.
 * Nível 1: base da classe (5 ou 6 pontos).
 * A cada 4 níveis (níveis 5, 9, 13, 17): +1 ponto adicional.
 */
export function calculateClassSkillPointsAvailable(charNivel: number, basePoints: number = 5): number {
  const nivel = Math.max(1, charNivel || 1);
  return basePoints + Math.floor((nivel - 1) / 4);
}

/**
 * Retorna o desdobramento do bônus de uma perícia: Atributo + Pontos da Classe (máx +5) + Outros bônus.
 */
export function calculateEffectiveSkillBonus(
  char: Character,
  skillId: string,
  attrKey: AttributeKey
) {
  const attrs = calculateEffectiveAttributes(char);
  const attrMod = attrs[attrKey] || 0;
  
  // Pontos de classe (0 a 5)
  const rawClassPoints =
    char.pontosPericiaClasse?.[skillId] ??
    char.pericias[skillId]?.pontosClasse ??
    (char.pericias[skillId]?.treinada ? 2 : 0);
  const classPoints = Math.min(5, Math.max(0, rawClassPoints));
  
  const otherBonus = char.pericias[skillId]?.bonus || 0;
  const total = attrMod + classPoints + otherBonus;

  return {
    attrMod,
    classPoints,
    otherBonus,
    total,
  };
}
