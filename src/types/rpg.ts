export type AttributeKey = 'forca' | 'constituicao' | 'destreza' | 'inteligencia' | 'sabedoria' | 'carisma';

export interface Attributes {
  forca: number;
  constituicao: number;
  destreza: number;
  inteligencia: number;
  sabedoria: number;
  carisma: number;
  presenca?: number; // Compatibilidade transitória
  [key: string]: number | undefined;
}

export type ActionType = 'Ação' | 'Reação' | 'Movimento' | 'Especial' | 'Preparação' | 'Passiva';

export interface Ability {
  id: string;
  nome: string;
  tipoAcao: ActionType;
  custoPM: number;
  custoRecurso?: string; // e.g. "1 Ímpeto", "1 Pétala", "2 Oportunidades"
  alcance?: string;
  area?: string;
  duracao?: string;
  testeAcerto?: string; // e.g. "1d20 + Luta"
  danoEfeito?: string; // e.g. "2d6 + Força"
  descricao: string;
  origemOuClasse: string;
  circulo?: number; // Para Xamã (1 a 5)
  tag?: string;
  fogoAmigo?: boolean;
  persistente?: boolean;
  condicaoAplicada?: string;
}

export interface BiologicalWeapon {
  nome: string;
  descricao: string;
  acerto?: string;
  dano?: string;
  custo?: string;
  efeito?: string;
}

export interface Race {
  id: string;
  nome: string;
  descricao: string;
  foco: string;
  atributos: Partial<Attributes>;
  armasBiologicas: BiologicalWeapon[];
  habilidadesRaciais: {
    nome: string;
    descricao: string;
  }[];
  variacoes?: {
    nome: string;
    descricao: string;
  }[];
  ajusteEstrutural?: string;
}

export interface Origin {
  id: string;
  nome: string;
  descricao: string;
  criador?: string;
  restricao?: string;
  buffs: {
    nome: string;
    descricao: string;
    modificadores?: Partial<Attributes>;
  }[];
  nerf: {
    nome: string;
    descricao: string;
    modificadores?: Partial<Attributes>;
  };
  habilidades: Ability[];
}

export interface RpgClass {
  id: string;
  nome: string;
  funcao: string;
  identidade: string;
  atributoCentral: string;
  periciasDisponiveis: string[]; // Perícias que a classe pode escolher
  pontosPericiaIniciais: number; // 5 ou 6 escolhas no nível 1 (+1 ponto cada, máx +5 por perícia)
  periciasPrincipais?: string[];
  pvInicial: number;
  pvPorNivel: number;
  pmInicial: number;
  pmPorNivel: number;
  perfilPvPm: string;
  mecanicaExclusiva: {
    nome: string;
    limite: number;
    descricao: string;
    rotulo: string;
  };
  habilidades: Ability[];
  poderesExclusivos?: {
    nome: string;
    descricao: string;
  }[];
  fraquezasNaturais?: string;
}

export interface Skill {
  id: string;
  nome: string;
  atributoChave: AttributeKey;
  treinada: boolean;
  outroBonus: number;
}

export type WeaponCategory =
  | 'Lâmina de Espada'
  | 'Lâmina Menor'
  | 'Lança'
  | 'Machado'
  | 'Impacto'
  | 'Corrente'
  | 'Projétil'
  | 'Exótica'
  | 'Arma Natural';

export type ArmorCategory = 'Leve' | 'Média' | 'Pesada' | 'Escudo';

export interface ItemEquipamento {
  id: string;
  nome: string;
  tipo: 'Arma' | 'Armadura' | 'Escudo' | 'Amuleto' | 'Ferramenta' | 'Consumível' | 'Item';
  categoriaArma?: WeaponCategory;
  categoriaArmadura?: ArmorCategory;
  dano?: string;
  alcance?: string;
  defesa?: number;
  penalidadeDeslocamento?: number;
  caracteristica?: string;
  propriedades?: string[];
  descricao?: string;
  faixaPreco?: 'Simples' | 'Comum' | 'Incomum' | 'Raro' | 'Muito raro' | 'Relíquia';
  precoGeo?: number;
  encaixesAmuleto?: number;
  equipado: boolean;
}

export type Equipment = ItemEquipamento;

export interface RollResult {
  id: string;
  timestamp: number;
  origem: string;
  rotulo: string;
  formula: string;
  dadoBase: number;
  dados: number[];
  modificador: number;
  total: number;
  critico: boolean;
  desastre: boolean;
  detalheDano?: {
    formulaDano: string;
    totalDano: number;
    rolagens: number[];
  };
}

export interface Condition {
  id: string;
  nome: string;
  descricao: string;
  ativa: boolean;
  icone: string;
}

export interface DevotionGift extends Ability {
  divindadeId: string;
}

export interface Deity {
  id: string;
  nome: string;
  titulo: string;
  dogmaNome: string;
  dogmaCitacao: string;
  dogmaDescricao: string;
  descricao: string;
  simbolo: string;
  corTema: string;
  dadivas: Ability[];
}

export interface DevotionConfig {
  divindadeId: string;
  divindadeNome: string;
  dogma: string;
  dadivasEscolhidasIds: string[]; // Exatamente 2 dádivas
}

export interface Character {
  id: string;
  nome: string;
  jogador: string;
  racaId: string;
  origemId: string;
  classeId: string;
  nivel: number;
  avatarUrl: string;
  conceito: string;
  
  // Atributos base (sem contar buffs de raça/origem)
  atributosBase: Attributes;
  
  // Pontos de vida e Mana
  pvMax: number;
  pvAtual: number;
  pvSangueVital: number; // Sangue vital temporário
  
  pmMax: number;
  pmAtual: number;
  
  // Recurso de classe (Ímpeto, Oportunidade, Preparação, Ritmo, Pétala, Maestria)
  recursoClasseAtual: number;
  
  // Defesa e Deslocamento adicionais
  defesaBonus: number;
  deslocamentoBase: number; // metros
  deslocamentoBonus: number;
  
  // Perícias
  pericias: Record<string, { treinada: boolean; bonus: number; pontosClasse?: number }>;
  pontosPericiaClasse?: Record<string, number>; // Pontos de classe alocados (0 a 5 por perícia)
  
  // Devoção a uma Divindade (Opcional - máx 1 divindade com 2 Dádivas Divinas)
  devocao?: DevotionConfig;

  // Habilidades aprendidas/selecionadas (IDs das habilidades)
  habilidadesIds: string[];
  
  // Condições ativas
  condicoes: string[];
  
  // Equipamentos e Amuletos
  equipamentos: ItemEquipamento[];
  
  // Moeda e anotações
  geo: number;
  anotacoes: string;
  historia: string;
  
  criadoEm: number;
  atualizadoEm: number;
}
