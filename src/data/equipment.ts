import { ItemEquipamento, WeaponCategory, ArmorCategory } from '../types/rpg';
export type { ItemEquipamento };

export interface WeaponDefinition extends ItemEquipamento {
  tipo: 'Arma';
  categoriaArma: WeaponCategory;
  dano: string;
  alcance: string;
  propriedades: string[];
  caracteristica?: string;
}

export interface ArmorDefinition extends ItemEquipamento {
  tipo: 'Armadura';
  categoriaArmadura: ArmorCategory;
  defesa: number;
  penalidadeDeslocamento: number;
  caracteristica?: string;
}

export interface ShieldDefinition extends ItemEquipamento {
  tipo: 'Escudo';
  categoriaArmadura: 'Escudo';
  defesa: number;
  penalidadeDeslocamento: number;
  caracteristica: string;
}

export interface GearDefinition extends ItemEquipamento {
  tipo: 'Ferramenta' | 'Consumível' | 'Item';
  categoriaItem: 'Exploração' | 'Ferramenta' | 'Sobrevivência' | 'Especial';
}

// 1. ARSENAL DE ARMAS DO SISTEMA
export const SYSTEM_WEAPONS: WeaponDefinition[] = [
  // 1. Lâminas de Espada
  {
    id: 'w-espada-curta',
    nome: 'Espada Curta',
    tipo: 'Arma',
    categoriaArma: 'Lâmina de Espada',
    dano: '1d8',
    alcance: '1m',
    propriedades: ['Leve'],
    caracteristica: 'Leve, rápida para desembainhar e aparar golpes.',
    faixaPreco: 'Comum',
    precoGeo: 25,
    equipado: false,
    descricao: 'Lâmina forjada de quitina endurecida ou metal leve. Arma ágil e versátil.'
  },
  {
    id: 'w-espada-longa',
    nome: 'Espada Longa',
    tipo: 'Arma',
    categoriaArma: 'Lâmina de Espada',
    dano: '1d10',
    alcance: '1,5m',
    propriedades: ['Equilibrada'],
    caracteristica: 'Equilibrada. Pode ser manejada com precisão ou força.',
    faixaPreco: 'Comum',
    precoGeo: 45,
    equipado: false,
    descricao: 'A clássica lâmina de cavalaria de Hallownest, com fio cortante afiado dos dois lados.'
  },
  {
    id: 'w-montante',
    nome: 'Montante',
    tipo: 'Arma',
    categoriaArma: 'Lâmina de Espada',
    dano: '2d6',
    alcance: '1,5m',
    propriedades: ['Pesada', 'Duas Mãos'],
    caracteristica: 'Pesada. Golpes amplos capazes de fender carapaças pesadas.',
    faixaPreco: 'Incomum',
    precoGeo: 90,
    equipado: false,
    descricao: 'Espada gigantesca de duas mãos usada pela guarda de elite dos portões da Cidade das Lágrimas.'
  },
  {
    id: 'w-odachi',
    nome: 'Odachi',
    tipo: 'Arma',
    categoriaArma: 'Lâmina de Espada',
    dano: '2d6',
    alcance: '2m',
    propriedades: ['Pesada', 'Alcance', 'Duas Mãos'],
    caracteristica: 'Pesada, alcance estendido em 2m.',
    faixaPreco: 'Incomum',
    precoGeo: 120,
    equipado: false,
    descricao: 'Lâmina curva monumental oriental com alcance superior para manter os agressores à distância.'
  },
  {
    id: 'w-rapieira',
    nome: 'Rapieira',
    tipo: 'Arma',
    categoriaArma: 'Lâmina de Espada',
    dano: '1d8',
    alcance: '1,5m',
    propriedades: ['Estocada', 'Perfurante'],
    caracteristica: 'Estocada rápida e perfuração precisa em juntas.',
    faixaPreco: 'Comum',
    precoGeo: 50,
    equipado: false,
    descricao: 'Fina e elástica, com empunhadura ornamentada que protege os tarsos do esgrimista.'
  },
  {
    id: 'w-katana',
    nome: 'Katana',
    tipo: 'Arma',
    categoriaArma: 'Lâmina de Espada',
    dano: '1d10',
    alcance: '1,5m',
    propriedades: ['Crítico Aprimorado', 'Cortante'],
    caracteristica: 'Crítico aprimorado (margem de ameaça ampliada).',
    faixaPreco: 'Incomum',
    precoGeo: 110,
    equipado: false,
    descricao: 'Fio único temperado com óleo de alma mineral, desferindo cortes fulminantes e decisivos.'
  },
  {
    id: 'w-espada-curva',
    nome: 'Espada Curva',
    tipo: 'Arma',
    categoriaArma: 'Lâmina de Espada',
    dano: '1d10',
    alcance: '1,5m',
    propriedades: ['Cortante'],
    caracteristica: '+2 Vantagem em ataques desferidos imediatamente após mover-se.',
    faixaPreco: 'Comum',
    precoGeo: 60,
    equipado: false,
    descricao: 'Cimitarra de quitina fóssil projetada para dançarinos de combate em velocidade.'
  },
  {
    id: 'w-espada-guerra',
    nome: 'Espada de Guerra',
    tipo: 'Arma',
    categoriaArma: 'Lâmina de Espada',
    dano: '2d6',
    alcance: '1,5m',
    propriedades: ['Pesada', 'Duas Mãos'],
    caracteristica: 'Pesada, impacto e corte simultâneos.',
    faixaPreco: 'Incomum',
    precoGeo: 95,
    equipado: false,
    descricao: 'Lâmina massiva reforçada com nervuras de aço negro para partir escudos e couraças.'
  },
  {
    id: 'w-espada-dupla',
    nome: 'Espada Dupla',
    tipo: 'Arma',
    categoriaArma: 'Lâmina de Espada',
    dano: '1d8 + 1d8',
    alcance: '1m',
    propriedades: ['Duas Lâminas', 'Duas Mãos'],
    caracteristica: 'Duas lâminas geminadas (ataca com ambas na mesma ação de combate).',
    faixaPreco: 'Raro',
    precoGeo: 280,
    equipado: false,
    descricao: 'Duas lâminas espelhadas unidas pelo pomo central; requer extremo treino acrobático.'
  },

  // 2. Lâminas Menores
  {
    id: 'w-adaga',
    nome: 'Adaga',
    tipo: 'Arma',
    categoriaArma: 'Lâmina Menor',
    dano: '1d6',
    alcance: '1m',
    propriedades: ['Leve', 'Arremesso'],
    caracteristica: 'Leve, pode ser arremessada até 6m.',
    faixaPreco: 'Simples',
    precoGeo: 15,
    equipado: false,
    descricao: 'Lâmina curta fácil de esconder entre as asas ou dobras do manto.'
  },
  {
    id: 'w-punhal',
    nome: 'Punhal',
    tipo: 'Arma',
    categoriaArma: 'Lâmina Menor',
    dano: '1d6',
    alcance: '1m',
    propriedades: ['Crítico Aprimorado', 'Leve'],
    caracteristica: 'Crítico aprimorado em ataques furtivos e pontos vitais.',
    faixaPreco: 'Comum',
    precoGeo: 30,
    equipado: false,
    descricao: 'Ponta triangular afiadíssima desenhada especificamente para perfurar juntas e carapaças.'
  },
  {
    id: 'w-kunai',
    nome: 'Kunai',
    tipo: 'Arma',
    categoriaArma: 'Lâmina Menor',
    dano: '1d6',
    alcance: '5m',
    propriedades: ['Arremesso', 'Leve'],
    caracteristica: 'Arremesso a até 5m com recarga instantânea.',
    faixaPreco: 'Simples',
    precoGeo: 18,
    equipado: false,
    descricao: 'Dardo em formato de folha com anel na empunhadura para fixação de fios de seda.'
  },
  {
    id: 'w-estilete',
    nome: 'Estilete',
    tipo: 'Arma',
    categoriaArma: 'Lâmina Menor',
    dano: '1d6',
    alcance: '1m',
    propriedades: ['Perfurante', 'Leve'],
    caracteristica: '+2 Vantagem contra alvo desprevenido ou sob emboscada.',
    faixaPreco: 'Comum',
    precoGeo: 35,
    equipado: false,
    descricao: 'Agulha perfuradora que passa sem fazer ruído pelas frestas de elmos e couraças.'
  },
  {
    id: 'w-foice-curta',
    nome: 'Foice Curta',
    tipo: 'Arma',
    categoriaArma: 'Lâmina Menor',
    dano: '1d8',
    alcance: '1m',
    propriedades: ['Leve'],
    caracteristica: 'Pode puxar o alvo 1m em caso de acerto crítico ou manobra.',
    faixaPreco: 'Comum',
    precoGeo: 30,
    equipado: false,
    descricao: 'Lâmina em gancho curvado; arrasta membros e desequilibra defensores.'
  },
  {
    id: 'w-garra-metalica',
    nome: 'Garra Metálica',
    tipo: 'Arma',
    categoriaArma: 'Lâmina Menor',
    dano: '1d6',
    alcance: '1m',
    propriedades: ['Leve'],
    caracteristica: 'Duas mãos podem usar duas simultaneamente sem penalidade.',
    faixaPreco: 'Comum',
    precoGeo: 40,
    equipado: false,
    descricao: 'Garras de metal fixadas nos tarsos dos membros anteriores para lacerar.'
  },

  // 3. Lanças e Ferrões
  {
    id: 'w-ferrao',
    nome: 'Ferrão de Hallownest (Nail)',
    tipo: 'Arma',
    categoriaArma: 'Lança',
    dano: '1d8',
    alcance: '2m',
    propriedades: ['Leve', 'Equilibrada'],
    caracteristica: 'Leve, alcance de 2m. A arma lendária de combate dos insetos de Hallownest.',
    faixaPreco: 'Comum',
    precoGeo: 50,
    equipado: false,
    descricao: 'Ferrão cônico tradicional com pomo simples. Funciona tanto para cortes amplos quanto estocadas.'
  },
  {
    id: 'w-agulha-guerra',
    nome: 'Agulha de Guerra (Needle)',
    tipo: 'Arma',
    categoriaArma: 'Lança',
    dano: '1d10',
    alcance: '2m',
    propriedades: ['Leve', 'Estocada'],
    caracteristica: 'Leve, estocada com alcance de 2m. Compatível com arremesso atrelado a fios de seda.',
    faixaPreco: 'Incomum',
    precoGeo: 85,
    equipado: false,
    descricao: 'A clássica agulha de Pharloom empunhada por Hornet e pelas Tecelãs protetoras.'
  },
  {
    id: 'w-agulha-longa',
    nome: 'Agulha Longa',
    tipo: 'Arma',
    categoriaArma: 'Lança',
    dano: '1d12',
    alcance: '3m',
    propriedades: ['Alcance', 'Duas Mãos'],
    caracteristica: 'Alcance impressionante de 3m.',
    faixaPreco: 'Incomum',
    precoGeo: 110,
    equipado: false,
    descricao: 'Agulha monumental de perfuração de carapaças que mantém os inimigos completamente afastados.'
  },
  {
    id: 'w-lanca',
    nome: 'Lança',
    tipo: 'Arma',
    categoriaArma: 'Lança',
    dano: '1d10',
    alcance: '2m',
    propriedades: ['Arremesso'],
    caracteristica: 'Pode ser arremessada a até 8m.',
    faixaPreco: 'Comum',
    precoGeo: 35,
    equipado: false,
    descricao: 'Haste de madeira fóssil com ponta de metal ou ferrão afiado.'
  },
  {
    id: 'w-lanca-longa',
    nome: 'Lança Longa (Pique)',
    tipo: 'Arma',
    categoriaArma: 'Lança',
    dano: '1d12',
    alcance: '3m',
    propriedades: ['Pesada', 'Duas Mãos'],
    caracteristica: 'Pesada, alcance de 3m. Excelente contra investidas.',
    faixaPreco: 'Comum',
    precoGeo: 55,
    equipado: false,
    descricao: 'Pique de formação militar que impede criaturas de fecharem a distância.'
  },
  {
    id: 'w-azagaia',
    nome: 'Azagaia',
    tipo: 'Arma',
    categoriaArma: 'Lança',
    dano: '1d8',
    alcance: '8m',
    propriedades: ['Arremesso', 'Leve'],
    caracteristica: 'Arremesso veloz de longa distância.',
    faixaPreco: 'Simples',
    precoGeo: 20,
    equipado: false,
    descricao: 'Lança leve e curta com excelente equilíbrio de voo para caçadores.'
  },
  {
    id: 'w-alabarda',
    nome: 'Alabarda',
    tipo: 'Arma',
    categoriaArma: 'Lança',
    dano: '2d6',
    alcance: '2m',
    propriedades: ['Pesada', 'Duas Mãos', 'Cortante'],
    caracteristica: 'Pesada. Combina ponta perfurante e machado cortante.',
    faixaPreco: 'Incomum',
    precoGeo: 105,
    equipado: false,
    descricao: 'Arma de guarda pesada capaz de cortar carapaças duras e estocar à distância.'
  },
  {
    id: 'w-tridente',
    nome: 'Tridente',
    tipo: 'Arma',
    categoriaArma: 'Lança',
    dano: '1d10',
    alcance: '2m',
    propriedades: ['Perfurante'],
    caracteristica: 'Pode empurrar 1m o alvo no acerto.',
    faixaPreco: 'Comum',
    precoGeo: 60,
    equipado: false,
    descricao: 'Três pontas pontiagudas para prender armas adversárias e empurrar oponentes.'
  },

  // 4. Machados
  {
    id: 'w-machado-mao',
    nome: 'Machado de Mão',
    tipo: 'Arma',
    categoriaArma: 'Machado',
    dano: '1d8',
    alcance: '1m',
    propriedades: ['Arremesso', 'Leve'],
    caracteristica: 'Pode ser arremessado a até 6m.',
    faixaPreco: 'Simples',
    precoGeo: 20,
    equipado: false,
    descricao: 'Machadinha de carapaça ou metal de corte rápido e peso balanceado.'
  },
  {
    id: 'w-machado-batalha',
    nome: 'Machado de Batalha',
    tipo: 'Arma',
    categoriaArma: 'Machado',
    dano: '1d12',
    alcance: '1,5m',
    propriedades: ['Pesado', 'Cortante'],
    caracteristica: 'Pesado, fratura carapaças no impacto com extrema violência.',
    faixaPreco: 'Comum',
    precoGeo: 65,
    equipado: false,
    descricao: 'Lâmina ampla e pesada que canaliza toda a inércia do golpe para partir ossos.'
  },
  {
    id: 'w-machado-taurico',
    nome: 'Machado Táurico',
    tipo: 'Arma',
    categoriaArma: 'Machado',
    dano: '2d8',
    alcance: '1,5m',
    propriedades: ['Muito Pesado', 'Duas Mãos', 'Cortante'],
    caracteristica: 'Muito pesado. Dano colossal de impacto cortante.',
    faixaPreco: 'Incomum',
    precoGeo: 130,
    equipado: false,
    descricao: 'Machado colossal empunhado por besouros gigantes e guerreiros taurinos.'
  },
  {
    id: 'w-machado-duplo',
    nome: 'Machado Duplo',
    tipo: 'Arma',
    categoriaArma: 'Machado',
    dano: '2d6',
    alcance: '1,5m',
    propriedades: ['Duas Lâminas', 'Duas Mãos'],
    caracteristica: 'Duas lâminas em extremidades opostas.',
    faixaPreco: 'Incomum',
    precoGeo: 115,
    equipado: false,
    descricao: 'Haste com lâminas curvas em ambas as extremidades para giros brutais contínuos.'
  },
  {
    id: 'w-machado-longo',
    nome: 'Machado Longo',
    tipo: 'Arma',
    categoriaArma: 'Machado',
    dano: '2d8',
    alcance: '2m',
    propriedades: ['Alcance', 'Pesado', 'Duas Mãos'],
    caracteristica: 'Alcance de 2m, pesado e devastador.',
    faixaPreco: 'Raro',
    precoGeo: 290,
    equipado: false,
    descricao: 'Lâmina de machado montada sobre uma haste longa de combate reforçado.'
  },

  // 5. Martelos e Maças (Impacto)
  {
    id: 'w-clava',
    nome: 'Clava',
    tipo: 'Arma',
    categoriaArma: 'Impacto',
    dano: '1d8',
    alcance: '1m',
    propriedades: ['Simples', 'Impacto'],
    caracteristica: 'Simples e robusta.',
    faixaPreco: 'Simples',
    precoGeo: 10,
    equipado: false,
    descricao: 'Tronco de raiz fóssil ou quitina densa para esmagar.'
  },
  {
    id: 'w-maca',
    nome: 'Maça',
    tipo: 'Arma',
    categoriaArma: 'Impacto',
    dano: '1d10',
    alcance: '1m',
    propriedades: ['Impacto'],
    caracteristica: 'Impacto concussivo contra carapaças duras.',
    faixaPreco: 'Comum',
    precoGeo: 35,
    equipado: false,
    descricao: 'Cabeça esférica com aletas de ferro para amassar metal e osso.'
  },
  {
    id: 'w-maca-ferro',
    nome: 'Maça de Ferro',
    tipo: 'Arma',
    categoriaArma: 'Impacto',
    dano: '1d12',
    alcance: '1m',
    propriedades: ['Pesada', 'Impacto'],
    caracteristica: 'Pesada, esmaga armaduras com facilidade.',
    faixaPreco: 'Comum',
    precoGeo: 60,
    equipado: false,
    descricao: 'Bloco maciço de ferro fundido nas forjas da Cidade das Lágrimas.'
  },
  {
    id: 'w-martelo-guerra',
    nome: 'Martelo de Guerra',
    tipo: 'Arma',
    categoriaArma: 'Impacto',
    dano: '1d12',
    alcance: '1m',
    propriedades: ['Impacto'],
    caracteristica: 'Pode aplicar a condição Desequilibrado no alvo em acerto forte.',
    faixaPreco: 'Comum',
    precoGeo: 70,
    equipado: false,
    descricao: 'Cabeça quadrada com bico oposto para penetrar elmos e carapaças.'
  },
  {
    id: 'w-martelo-pesado',
    nome: 'Martelo Pesado',
    tipo: 'Arma',
    categoriaArma: 'Impacto',
    dano: '2d8',
    alcance: '1,5m',
    propriedades: ['Muito Pesado', 'Duas Mãos', 'Impacto'],
    caracteristica: 'Muito pesado. Pode Desequilibrar.',
    faixaPreco: 'Incomum',
    precoGeo: 135,
    equipado: false,
    descricao: 'Martelo de forja descomunal carregado por ferreiros de ferrões e guardas colossais.'
  },
  {
    id: 'w-malho',
    nome: 'Malho Colossal',
    tipo: 'Arma',
    categoriaArma: 'Impacto',
    dano: '2d10',
    alcance: '1,5m',
    propriedades: ['Extremamente Pesado', 'Duas Mãos', 'Impacto'],
    caracteristica: 'Extremamente pesado. Destrói o chão e estruturas com facilidade.',
    faixaPreco: 'Raro',
    precoGeo: 320,
    equipado: false,
    descricao: 'Bloco de granito esculpido preso a uma viga de metal. Atinge com o impacto de uma avalanche.'
  },

  // 6. Correntes e Chicotes
  {
    id: 'w-chicote',
    nome: 'Chicote',
    tipo: 'Arma',
    categoriaArma: 'Corrente',
    dano: '1d6',
    alcance: '4m',
    propriedades: ['Leve'],
    caracteristica: 'Pode puxar o alvo ou desarmar à distância de até 4m.',
    faixaPreco: 'Comum',
    precoGeo: 25,
    equipado: false,
    descricao: 'Tiras trançadas de couro ou seda de Tecelã de alta densidade e flexibilidade.'
  },
  {
    id: 'w-corrente',
    nome: 'Corrente',
    tipo: 'Arma',
    categoriaArma: 'Corrente',
    dano: '1d8',
    alcance: '3m',
    propriedades: ['Alcance'],
    caracteristica: 'Pode agarrar ou amarrar oponentes.',
    faixaPreco: 'Comum',
    precoGeo: 35,
    equipado: false,
    descricao: 'Elos pesados de metal com ponta cônica de chumbo.'
  },
  {
    id: 'w-chicote-laminado',
    nome: 'Chicote Laminado',
    tipo: 'Arma',
    categoriaArma: 'Corrente',
    dano: '1d10',
    alcance: '4m',
    propriedades: ['Cortante'],
    caracteristica: 'Pode causar a condição Sangramento nos inimigos.',
    faixaPreco: 'Incomum',
    precoGeo: 90,
    equipado: false,
    descricao: 'Fio de seda ou corrente cravejada com fragmentos de ferrões partidos e lâminas.'
  },
  {
    id: 'w-mangual',
    nome: 'Mangual',
    tipo: 'Arma',
    categoriaArma: 'Corrente',
    dano: '1d10',
    alcance: '2m',
    propriedades: ['Impacto'],
    caracteristica: 'Ignora 2 pontos de Defesa concedidos por escudos.',
    faixaPreco: 'Comum',
    precoGeo: 65,
    equipado: false,
    descricao: 'Esfera espinhosa ligada por corrente à empunhadura; contorna a guarda do escudo inimigo.'
  },
  {
    id: 'w-corrente-lamina',
    nome: 'Corrente com Lâmina (Kusarigama)',
    tipo: 'Arma',
    categoriaArma: 'Corrente',
    dano: '2d6',
    alcance: '3m',
    propriedades: ['Duas Mãos', 'Cortante'],
    caracteristica: 'Pode puxar 2m e causar Sangramento ao mesmo tempo.',
    faixaPreco: 'Incomum',
    precoGeo: 140,
    equipado: false,
    descricao: 'Foice afiada conectada a uma longa corrente de seda de aço; arma acrobática fatal.'
  },

  // 7. Armas de Projéteis
  {
    id: 'w-arco-curto',
    nome: 'Arco Curto',
    tipo: 'Arma',
    categoriaArma: 'Projétil',
    dano: '1d8',
    alcance: '12m',
    propriedades: ['Leve', 'Duas Mãos'],
    caracteristica: 'Leve, disparo rápido a até 12m.',
    faixaPreco: 'Comum',
    precoGeo: 35,
    equipado: false,
    descricao: 'Arco de quitina curvada com corda de fio de seda trançado.'
  },
  {
    id: 'w-arco-longo',
    nome: 'Arco Longo',
    tipo: 'Arma',
    categoriaArma: 'Projétil',
    dano: '1d10',
    alcance: '18m',
    propriedades: ['Pesado', 'Duas Mãos'],
    caracteristica: 'Pesado, alcance excepcional de 18m para franco-atiradores.',
    faixaPreco: 'Incomum',
    precoGeo: 80,
    equipado: false,
    descricao: 'Arco maciço com tensão pesada; dispara flechas de carapaça com força tremenda.'
  },
  {
    id: 'w-besta',
    nome: 'Besta de Repetição',
    tipo: 'Arma',
    categoriaArma: 'Projétil',
    dano: '1d12',
    alcance: '15m',
    propriedades: ['Recarga', 'Perfurante', 'Duas Mãos'],
    caracteristica: 'Recarga (1 ação/movimento). Dano de perfuração penetrante.',
    faixaPreco: 'Incomum',
    precoGeo: 110,
    equipado: false,
    descricao: 'Mecanismo mecânico de engrenagens que lança virotes com velocidade impressionante.'
  },
  {
    id: 'w-estilingue',
    nome: 'Estilingue',
    tipo: 'Arma',
    categoriaArma: 'Projétil',
    dano: '1d6',
    alcance: '8m',
    propriedades: ['Leve'],
    caracteristica: 'Leve, utiliza pedras, bagas ou contas de vidro.',
    faixaPreco: 'Simples',
    precoGeo: 12,
    equipado: false,
    descricao: 'Arma de caça simples e silenciosa que utiliza esferas de lama seca ou minério.'
  },
  {
    id: 'w-dardo',
    nome: 'Dardo de Arremesso',
    tipo: 'Arma',
    categoriaArma: 'Projétil',
    dano: '1d6',
    alcance: '10m',
    propriedades: ['Arremesso', 'Leve'],
    caracteristica: 'Arremesso ágil a até 10m.',
    faixaPreco: 'Simples',
    precoGeo: 15,
    equipado: false,
    descricao: 'Espinho pontiagudo com penas de mariposa para estabilizar a trajetória.'
  },
  {
    id: 'w-lancador-agulhas',
    nome: 'Lançador de Agulhas',
    tipo: 'Arma',
    categoriaArma: 'Projétil',
    dano: '1d8',
    alcance: '10m',
    propriedades: ['Múltiplos Disparos', 'Recarga'],
    caracteristica: 'Múltiplos disparos rápidos de agulhas de seda/metal.',
    faixaPreco: 'Incomum',
    precoGeo: 130,
    equipado: false,
    descricao: 'Dispositivo cilíndrico de Pharloom que expele saraivadas de agulhas em alta pressão.'
  },
  {
    id: 'w-lancador-quimico',
    nome: 'Lançador Químico',
    tipo: 'Arma',
    categoriaArma: 'Projétil',
    dano: '2d8',
    alcance: '8m',
    propriedades: ['Químico', 'Duas Mãos'],
    caracteristica: 'Pode aplicar efeitos químicos, vapores venenosos ou ácido cáustico.',
    faixaPreco: 'Raro',
    precoGeo: 350,
    equipado: false,
    descricao: 'Fole pressurizado com frascos de veneno dos ermos ou fluido cáustico dos canais reais.'
  },

  // 8. Armas Exóticas
  {
    id: 'w-garras-combate',
    nome: 'Garras de Combate',
    tipo: 'Arma',
    categoriaArma: 'Exótica',
    dano: '1d8',
    alcance: '1m',
    propriedades: ['Dois Ataques', 'Leve'],
    caracteristica: 'Dois ataques possíveis por turno com velocidade felina.',
    faixaPreco: 'Comum',
    precoGeo: 60,
    equipado: false,
    descricao: 'Lâminas curvas articuladas acopladas aos membros para cortes cruzados.'
  },
  {
    id: 'w-manoplas',
    nome: 'Manoplas Blindadas',
    tipo: 'Arma',
    categoriaArma: 'Exótica',
    dano: '1d8',
    alcance: '1m',
    propriedades: ['Ataque Desarmado', 'Impacto'],
    caracteristica: 'Ataque desarmado aprimorado com concussão maciça.',
    faixaPreco: 'Comum',
    precoGeo: 50,
    equipado: false,
    descricao: 'Placas reforçadas de quitina nas patas anteriores que tornam socos letais.'
  },
  {
    id: 'w-tonfa',
    nome: 'Tonfa Quitinosa',
    tipo: 'Arma',
    categoriaArma: 'Exótica',
    dano: '1d8',
    alcance: '1m',
    propriedades: ['Defensiva'],
    caracteristica: '+2 Defesa enquanto empunhada para bloqueios rápidos.',
    faixaPreco: 'Comum',
    precoGeo: 45,
    equipado: false,
    descricao: 'Bastão curto com empunhadura perpendicular que cobre o antebraço do combatente.'
  },
  {
    id: 'w-foice',
    nome: 'Foice de Combate',
    tipo: 'Arma',
    categoriaArma: 'Exótica',
    dano: '1d10',
    alcance: '1,5m',
    propriedades: ['Cortante'],
    caracteristica: 'Pode puxar alvos e contornar bloqueios.',
    faixaPreco: 'Comum',
    precoGeo: 55,
    equipado: false,
    descricao: 'Lâmina curva meia-lua de colheita adaptada para cortar pescoços e carapaças.'
  },
  {
    id: 'w-foice-longa',
    nome: 'Foice Longa',
    tipo: 'Arma',
    categoriaArma: 'Exótica',
    dano: '2d6',
    alcance: '2m',
    propriedades: ['Alcance', 'Duas Mãos', 'Cortante'],
    caracteristica: 'Alcance de 2m, ceifa múltiplos alvos ao redor.',
    faixaPreco: 'Incomum',
    precoGeo: 125,
    equipado: false,
    descricao: 'A clássica foice espectral de carapaça fossilizada; golpes giratórios letais.'
  },
  {
    id: 'w-bumerangue',
    nome: 'Bumerangue de Osso',
    tipo: 'Arma',
    categoriaArma: 'Exótica',
    dano: '1d8',
    alcance: '10m',
    propriedades: ['Arremesso', 'Retorno'],
    caracteristica: 'Retorna ao usuário caso erre ou após o arco do disparo.',
    faixaPreco: 'Comum',
    precoGeo: 40,
    equipado: false,
    descricao: 'Asa fóssil aerodinâmica que traça parábolas perfeitas no ar úmido das cavernas.'
  },
  {
    id: 'w-ioio-combate',
    nome: 'Ioiô de Combate',
    tipo: 'Arma',
    categoriaArma: 'Exótica',
    dano: '1d8',
    alcance: '4m',
    propriedades: ['Alcance', 'Retorno'],
    caracteristica: 'Alcance de 4m flexível e retorno automático.',
    faixaPreco: 'Incomum',
    precoGeo: 95,
    equipado: false,
    descricao: 'Carretel com lâminas denteadas montado sobre linha de seda especial de Pharloom.'
  },
  {
    id: 'w-bastao',
    nome: 'Bastão',
    tipo: 'Arma',
    categoriaArma: 'Exótica',
    dano: '1d8',
    alcance: '1,5m',
    propriedades: ['Bloqueio'],
    caracteristica: 'Pode bloquear (+1 Defesa quando em postura defensiva).',
    faixaPreco: 'Simples',
    precoGeo: 15,
    equipado: false,
    descricao: 'Vara de madeira das raízes do Jardim da Rainha ou osso polido.'
  },
  {
    id: 'w-bastao-longo',
    nome: 'Bastão Longo',
    tipo: 'Arma',
    categoriaArma: 'Exótica',
    dano: '1d10',
    alcance: '2m',
    propriedades: ['Alcance', 'Duas Mãos', 'Bloqueio'],
    caracteristica: 'Alcance 2m e grande capacidade de desarme e bloqueio.',
    faixaPreco: 'Comum',
    precoGeo: 35,
    equipado: false,
    descricao: 'Bastão marcial de duas mãos para monges e eremitas dos picos.'
  },

  // 9. Armas Naturais (não ocupam as mãos, não podem ser desarmadas)
  {
    id: 'w-chifres',
    nome: 'Chifres Raciais',
    tipo: 'Arma',
    categoriaArma: 'Arma Natural',
    dano: '1d8',
    alcance: '1m',
    propriedades: ['Arma Natural', 'Impacto', 'Perfurante'],
    caracteristica: 'Não ocupa as mãos e não pode ser desarmada. Investidas causam +1d6.',
    faixaPreco: 'Simples',
    precoGeo: 0,
    equipado: true,
    descricao: 'Cornos maciços na cabeça do inseto, como os de besouro-rinoceronte ou cervo.'
  },
  {
    id: 'w-garras-naturais',
    nome: 'Garras Naturais',
    tipo: 'Arma',
    categoriaArma: 'Arma Natural',
    dano: '1d6',
    alcance: '1m',
    propriedades: ['Arma Natural', 'Cortante', 'Leve'],
    caracteristica: 'Não ocupa as mãos. Sempre prontas para combate.',
    faixaPreco: 'Simples',
    precoGeo: 0,
    equipado: true,
    descricao: 'Extremidades afiadas das patas dianteiras para corte rápido.'
  },
  {
    id: 'w-mandibulas',
    nome: 'Mandíbulas / Presas',
    tipo: 'Arma',
    categoriaArma: 'Arma Natural',
    dano: '1d8',
    alcance: '1m',
    propriedades: ['Arma Natural', 'Perfurante'],
    caracteristica: 'Pode agarrar o oponente com uma mordida firme.',
    faixaPreco: 'Simples',
    precoGeo: 0,
    equipado: false,
    descricao: 'Peças bucais poderosas capazes de triturar carapaças.'
  },
  {
    id: 'w-ferrao-natural',
    nome: 'Ferrão Natural (Cauda/Abdômen)',
    tipo: 'Arma',
    categoriaArma: 'Arma Natural',
    dano: '1d8',
    alcance: '1,5m',
    propriedades: ['Arma Natural', 'Perfurante'],
    caracteristica: 'Pode inocular veneno ou toxina biológica racial.',
    faixaPreco: 'Simples',
    precoGeo: 0,
    equipado: false,
    descricao: 'Ferrão biológico caudal, característico de escorpiões, abelhas e vespas.'
  },
  {
    id: 'w-tentaculos',
    nome: 'Tentáculos / Gavinhas',
    tipo: 'Arma',
    categoriaArma: 'Arma Natural',
    dano: '1d6',
    alcance: '2m',
    propriedades: ['Arma Natural', 'Alcance'],
    caracteristica: 'Pode agarrar ou puxar à distância sem ocupar as mãos.',
    faixaPreco: 'Simples',
    precoGeo: 0,
    equipado: false,
    descricao: 'Filamentos flexíveis biológicos ou abissais que emergem do corpo.'
  },
  {
    id: 'w-espinhos-quitinosos',
    nome: 'Espinhos Quitinosos',
    tipo: 'Arma',
    categoriaArma: 'Arma Natural',
    dano: '1d6',
    alcance: '1m (ou 4m arremesso)',
    propriedades: ['Arma Natural', 'Perfurante'],
    caracteristica: 'Defesa passiva ou disparados como agulhas corporais.',
    faixaPreco: 'Simples',
    precoGeo: 0,
    equipado: false,
    descricao: 'Projeções pontiagudas eriçadas ao longo do torso e membros.'
  },
  {
    id: 'w-fios-seda-natural',
    nome: 'Fios de Seda Biológicos',
    tipo: 'Arma',
    categoriaArma: 'Arma Natural',
    dano: '1d6',
    alcance: '4m',
    propriedades: ['Arma Natural', 'Contenção'],
    caracteristica: 'Pode prender ou diminuir velocidade do inimigo.',
    faixaPreco: 'Simples',
    precoGeo: 0,
    equipado: false,
    descricao: 'Glândulas fiandeiras de Tecelã capazes de tecer no meio do combate.'
  },
  {
    id: 'w-corpo-vazio',
    nome: 'Corpo de Vazio',
    tipo: 'Arma',
    categoriaArma: 'Arma Natural',
    dano: '1d8',
    alcance: '1,5m',
    propriedades: ['Arma Natural', 'Dano Abissal'],
    caracteristica: 'Dano de matéria escura pura que atravessa armaduras físicas.',
    faixaPreco: 'Relíquia',
    precoGeo: 0,
    equipado: false,
    descricao: 'Manifestação viva da substância primordial do Abismo.'
  },
  {
    id: 'w-corpo-alma',
    nome: 'Corpo de Alma',
    tipo: 'Arma',
    categoriaArma: 'Arma Natural',
    dano: '1d8',
    alcance: '2m',
    propriedades: ['Arma Natural', 'Espiritual'],
    caracteristica: 'Dano energético espiritual que regenera 1 PM em acertos críticos.',
    faixaPreco: 'Relíquia',
    precoGeo: 0,
    equipado: false,
    descricao: 'Essência brilhante translúcida moldada em formato letal.'
  }
];

// 2. ARMADURAS DO SISTEMA
export const SYSTEM_ARMORS: ArmorDefinition[] = [
  // Armaduras Leves (Foco em mobilidade)
  {
    id: 'arm-tecido-reforcado',
    nome: 'Tecido Reforçado',
    tipo: 'Armadura',
    categoriaArmadura: 'Leve',
    defesa: 1,
    penalidadeDeslocamento: 0,
    caracteristica: 'Mobilidade total sem qualquer penalidade.',
    faixaPreco: 'Simples',
    precoGeo: 15,
    equipado: false,
    descricao: 'Túnica forrada com fibras densas que protegem contra arranhões superficiais.'
  },
  {
    id: 'arm-couro',
    nome: 'Couro de Fera',
    tipo: 'Armadura',
    categoriaArmadura: 'Leve',
    defesa: 2,
    penalidadeDeslocamento: 0,
    caracteristica: 'Flexível e silenciosa; ideal para exploradores.',
    faixaPreco: 'Comum',
    precoGeo: 40,
    equipado: false,
    descricao: 'Pele curtida e tratada de criaturas dos ermos.'
  },
  {
    id: 'arm-carapaca-leve',
    nome: 'Carapaça Leve',
    tipo: 'Armadura',
    categoriaArmadura: 'Leve',
    defesa: 3,
    penalidadeDeslocamento: 0,
    caracteristica: 'Excelente proteção sem perda de agilidade.',
    faixaPreco: 'Comum',
    precoGeo: 70,
    equipado: false,
    descricao: 'Placas moldadas de exoesqueletos trocados durante a ecdise.'
  },
  {
    id: 'arm-explorador',
    nome: 'Armadura de Explorador',
    tipo: 'Armadura',
    categoriaArmadura: 'Leve',
    defesa: 3,
    penalidadeDeslocamento: 0,
    caracteristica: 'Bolsos utilitários e reforço nas juntas.',
    faixaPreco: 'Incomum',
    precoGeo: 95,
    equipado: false,
    descricao: 'Uniforme de viagem com tiras acolchoadas para carregar mantos e equipamentos.'
  },
  {
    id: 'arm-seda',
    nome: 'Armadura de Seda de Pharloom',
    tipo: 'Armadura',
    categoriaArmadura: 'Leve',
    defesa: 2,
    penalidadeDeslocamento: -1, // Bonifica deslocamento em +1m!
    caracteristica: '+1m deslocamento (tecido aerodinâmico que amplia a agilidade).',
    faixaPreco: 'Incomum',
    precoGeo: 160,
    equipado: false,
    descricao: 'Tecido lendário das fiandeiras de Pharloom; incrivelmente resistente e leve como uma pluma.'
  },

  // Armaduras Médias (Equilíbrio)
  {
    id: 'arm-cota-placas',
    nome: 'Cota de Placas',
    tipo: 'Armadura',
    categoriaArmadura: 'Média',
    defesa: 4,
    penalidadeDeslocamento: 1,
    caracteristica: 'Penalidade de -1m no deslocamento.',
    faixaPreco: 'Comum',
    precoGeo: 75,
    equipado: false,
    descricao: 'Escamas de quitina sobrepostas com arames metálicos.'
  },
  {
    id: 'arm-carapaca-reforcada',
    nome: 'Carapaça Reforçada',
    tipo: 'Armadura',
    categoriaArmadura: 'Média',
    defesa: 5,
    penalidadeDeslocamento: 1,
    caracteristica: 'Penalidade de -1m no deslocamento. Boa absorção de choque.',
    faixaPreco: 'Incomum',
    precoGeo: 120,
    equipado: false,
    descricao: 'Peitoral espesso retirado de grandes cascudos de pedra.'
  },
  {
    id: 'arm-quitina',
    nome: 'Armadura de Quitina Fóssil',
    tipo: 'Armadura',
    categoriaArmadura: 'Média',
    defesa: 5,
    penalidadeDeslocamento: 1,
    caracteristica: 'Penalidade de -1m no deslocamento. Resiste a fogo e ácidos.',
    faixaPreco: 'Incomum',
    precoGeo: 140,
    equipado: false,
    descricao: 'Carapaça mineralizada retirada das profundezas da Bacia Antiga.'
  },
  {
    id: 'arm-guarda',
    nome: 'Armadura de Guarda de Hallownest',
    tipo: 'Armadura',
    categoriaArmadura: 'Média',
    defesa: 6,
    penalidadeDeslocamento: 2,
    caracteristica: 'Penalidade de -2m no deslocamento. Símbolo militar prestigioso.',
    faixaPreco: 'Incomum',
    precoGeo: 220,
    equipado: false,
    descricao: 'Armadura prateada com insígnias do Rei Pálido e da guarda da capital.'
  },
  {
    id: 'arm-cristal',
    nome: 'Armadura de Cristal',
    tipo: 'Armadura',
    categoriaArmadura: 'Média',
    defesa: 6,
    penalidadeDeslocamento: 2,
    caracteristica: 'Penalidade de -2m no deslocamento. Reflete luz e feitiços.',
    faixaPreco: 'Raro',
    precoGeo: 450,
    equipado: false,
    descricao: 'Placas lapidadas de cristal ressonante do Pico de Cristal com brilho violeta.'
  },

  // Armaduras Pesadas (Proteção máxima)
  {
    id: 'arm-ferro',
    nome: 'Armadura de Ferro',
    tipo: 'Armadura',
    categoriaArmadura: 'Pesada',
    defesa: 7,
    penalidadeDeslocamento: 2,
    caracteristica: 'Penalidade de -2m no deslocamento. Alta proteção balística.',
    faixaPreco: 'Incomum',
    precoGeo: 240,
    equipado: false,
    descricao: 'Chapas forjadas de ferro negro que cobrem o torso, membros e juntas vitais.'
  },
  {
    id: 'arm-placas',
    nome: 'Armadura de Placas Completa',
    tipo: 'Armadura',
    categoriaArmadura: 'Pesada',
    defesa: 8,
    penalidadeDeslocamento: 3,
    caracteristica: 'Penalidade de -3m no deslocamento. Barreira formidável.',
    faixaPreco: 'Raro',
    precoGeo: 500,
    equipado: false,
    descricao: 'Conjunto articulado completo que transforma o usuário em uma fortaleza andante.'
  },
  {
    id: 'arm-aco',
    nome: 'Armadura de Aço Temperado',
    tipo: 'Armadura',
    categoriaArmadura: 'Pesada',
    defesa: 9,
    penalidadeDeslocamento: 3,
    caracteristica: 'Penalidade de -3m no deslocamento. Quase impenetrável.',
    faixaPreco: 'Raro',
    precoGeo: 720,
    equipado: false,
    descricao: 'Aço forjado com técnicas perdidas dos grandes armeiros da era dourada.'
  },
  {
    id: 'arm-carapaca-colossal',
    nome: 'Carapaça Colossal',
    tipo: 'Armadura',
    categoriaArmadura: 'Pesada',
    defesa: 10,
    penalidadeDeslocamento: 4,
    caracteristica: 'Penalidade de -4m no deslocamento. Resistência titânica.',
    faixaPreco: 'Muito raro',
    precoGeo: 1200,
    equipado: false,
    descricao: 'Fragmentos da couraça de um dos Grandes Cavaleiros ou de uma besta pré-histórica.'
  },
  {
    id: 'arm-guardiao',
    nome: 'Armadura do Guardião dos Portões',
    tipo: 'Armadura',
    categoriaArmadura: 'Pesada',
    defesa: 11,
    penalidadeDeslocamento: 4,
    caracteristica: 'Penalidade de -4m no deslocamento. O ápice da proteção mecânica e quitinosa.',
    faixaPreco: 'Muito raro',
    precoGeo: 1850,
    equipado: false,
    descricao: 'Armadura colossal consagrada, imbuída com runas e selos reais de proteção inexpugnável.'
  }
];

// 3. ESCUDOS
export const SYSTEM_SHIELDS: ShieldDefinition[] = [
  {
    id: 'esc-broquel',
    nome: 'Broquel',
    tipo: 'Escudo',
    categoriaArmadura: 'Escudo',
    defesa: 1,
    penalidadeDeslocamento: 0,
    caracteristica: 'Pode ser usado simultaneamente com outra arma ou ferrão.',
    faixaPreco: 'Simples',
    precoGeo: 20,
    equipado: false,
    descricao: 'Pequeno escudo circular preso ao punho, perfeito para deflexões rápidas.'
  },
  {
    id: 'esc-leve',
    nome: 'Escudo Leve',
    tipo: 'Escudo',
    categoriaArmadura: 'Escudo',
    defesa: 2,
    penalidadeDeslocamento: 0,
    caracteristica: 'Boa proteção sem penalidade de movimento.',
    faixaPreco: 'Comum',
    precoGeo: 45,
    equipado: false,
    descricao: 'Escudo oval de madeira fóssil e couro com reforço central de ferro.'
  },
  {
    id: 'esc-carapaca',
    nome: 'Escudo de Carapaça',
    tipo: 'Escudo',
    categoriaArmadura: 'Escudo',
    defesa: 3,
    penalidadeDeslocamento: 0,
    caracteristica: 'Resistente (+1 contra efeitos de quebra e esmagamento).',
    faixaPreco: 'Incomum',
    precoGeo: 80,
    equipado: false,
    descricao: 'Élitro dorsal endurecido de besouro gigante, capaz de absorver impactos maciços.'
  },
  {
    id: 'esc-pesado',
    nome: 'Escudo Pesado',
    tipo: 'Escudo',
    categoriaArmadura: 'Escudo',
    defesa: 4,
    penalidadeDeslocamento: 1,
    caracteristica: 'Penalidade de -1m no deslocamento.',
    faixaPreco: 'Incomum',
    precoGeo: 140,
    equipado: false,
    descricao: 'Escudo retangular de metal maciço que protege todo o tronco do combatente.'
  },
  {
    id: 'esc-torre',
    nome: 'Escudo Torre (Pavise)',
    tipo: 'Escudo',
    categoriaArmadura: 'Escudo',
    defesa: 5,
    penalidadeDeslocamento: 2,
    caracteristica: 'Penalidade de -2m no deslocamento. Pode ser fincado no solo como cobertura total.',
    faixaPreco: 'Raro',
    precoGeo: 300,
    equipado: false,
    descricao: 'Muralha portátil de ferro e quitina com fresta de observação para arqueiros e lanceiros.'
  }
];

// 4. EQUIPAMENTOS DE AVENTURA E FERRAMENTAS
export const SYSTEM_ADVENTURE_GEAR: GearDefinition[] = [
  // Exploração
  {
    id: 'gear-lanterna-lumafly',
    nome: 'Lanterna de Lumafly',
    tipo: 'Item',
    categoriaItem: 'Exploração',
    faixaPreco: 'Simples',
    precoGeo: 15,
    equipado: false,
    descricao: 'Globo de vidro contendo um moscardilho brilhante que ilumina 8m ao redor em cavernas escuras.'
  },
  {
    id: 'gear-corda',
    nome: 'Corda de Seda (15m)',
    tipo: 'Item',
    categoriaItem: 'Exploração',
    faixaPreco: 'Simples',
    precoGeo: 5,
    equipado: false,
    descricao: 'Corda resistente trançada com fios de aranha e seda, aguenta até 300 kg.'
  },
  {
    id: 'gear-gancho',
    nome: 'Gancho de Escalada',
    tipo: 'Item',
    categoriaItem: 'Exploração',
    faixaPreco: 'Simples',
    precoGeo: 10,
    equipado: false,
    descricao: 'Gancho triplo de ferro fundido para fixação em bordas e fendas de rocha.'
  },
  {
    id: 'gear-kit-escalada',
    nome: 'Kit de Escalada Completo',
    tipo: 'Item',
    categoriaItem: 'Exploração',
    faixaPreco: 'Comum',
    precoGeo: 25,
    equipado: false,
    descricao: 'Pítons de carapaça, mosquetões de osso, cinto de sustentação e martelo leve (+2 Vantagem em escalada).'
  },
  {
    id: 'gear-cantil',
    nome: 'Cantil de Água Pura',
    tipo: 'Item',
    categoriaItem: 'Sobrevivência',
    faixaPreco: 'Simples',
    precoGeo: 5,
    equipado: false,
    descricao: 'Recipiente selado de casca que mantém a água fresca por dias.'
  },
  {
    id: 'gear-mochila',
    nome: 'Mochila de Couro Reforçada',
    tipo: 'Item',
    categoriaItem: 'Exploração',
    faixaPreco: 'Simples',
    precoGeo: 15,
    equipado: false,
    descricao: 'Compartimentos múltiplos para carregar provisões, ferramentas e despojos de expedição.'
  },
  {
    id: 'gear-bolsa-seda',
    nome: 'Bolsa de Seda de Pharloom',
    tipo: 'Item',
    categoriaItem: 'Exploração',
    faixaPreco: 'Comum',
    precoGeo: 30,
    equipado: false,
    descricao: 'Bolsa impermeável e levíssima com fecho que abafa ruídos de moedas e frascos.'
  },
  {
    id: 'gear-mapa',
    nome: 'Mapa Topográfico Regional',
    tipo: 'Item',
    categoriaItem: 'Exploração',
    faixaPreco: 'Comum',
    precoGeo: 20,
    equipado: false,
    descricao: 'Traçado de passagens, bancos de descanso, estações de Besouro e perigos mapeados por Cornifer.'
  },
  {
    id: 'gear-bussola',
    nome: 'Bússola Magnética / Marcador de Posição',
    tipo: 'Item',
    categoriaItem: 'Exploração',
    faixaPreco: 'Comum',
    precoGeo: 40,
    equipado: false,
    descricao: 'Agulha ressonante com as linhas de energia que sempre aponta o norte e a localização no mapa.'
  },
  {
    id: 'gear-giz',
    nome: 'Giz Fosforescente (Conjunto de 5)',
    tipo: 'Item',
    categoriaItem: 'Exploração',
    faixaPreco: 'Simples',
    precoGeo: 5,
    equipado: false,
    descricao: 'Deixa marcas luminescentes em paredes de rocha para não se perder em labirintos subterrâneos.'
  },
  {
    id: 'gear-picareta',
    nome: 'Picareta Mineira',
    tipo: 'Item',
    categoriaItem: 'Exploração',
    faixaPreco: 'Simples',
    precoGeo: 15,
    equipado: false,
    descricao: 'Ponta de aço temperado ideal para quebrar rochas, extrair minérios e desobstruir passagens.'
  },
  {
    id: 'gear-pa',
    nome: 'Pá Dobrável',
    tipo: 'Item',
    categoriaItem: 'Exploração',
    faixaPreco: 'Simples',
    precoGeo: 10,
    equipado: false,
    descricao: 'Útil para cavar esconderijos, desenterrar fósseis de Geo ou preparar valas de proteção.'
  },
  {
    id: 'gear-tocha-lumafly',
    nome: 'Tocha de Lumafly',
    tipo: 'Item',
    categoriaItem: 'Exploração',
    faixaPreco: 'Simples',
    precoGeo: 10,
    equipado: false,
    descricao: 'Bastão com cúpula de resina que abriga pequenos insetos luminosos; acende instantaneamente.'
  },
  {
    id: 'gear-kit-reparo',
    nome: 'Kit de Reparo de Ferrões',
    tipo: 'Item',
    categoriaItem: 'Ferramenta',
    faixaPreco: 'Comum',
    precoGeo: 35,
    equipado: false,
    descricao: 'Pedra de amolar de Pálido Mineral, óleos minerais e limas para restaurar o fio das armas de corte.'
  },
  {
    id: 'gear-kit-costura',
    nome: 'Kit de Costura de Seda',
    tipo: 'Item',
    categoriaItem: 'Ferramenta',
    faixaPreco: 'Comum',
    precoGeo: 25,
    equipado: false,
    descricao: 'Agulhas finas de osso e carretéis de fios de seda de várias espessuras para remendar mantos.'
  },
  {
    id: 'gear-primeiros-socorros',
    nome: 'Kit de Primeiros Socorros Quitinosos',
    tipo: 'Consumível',
    categoriaItem: 'Sobrevivência',
    faixaPreco: 'Comum',
    precoGeo: 30,
    equipado: false,
    descricao: 'Bálsamo de seiva medicinal, ataduras de seda e pasta de carapaça que estanca sangramentos (Cura 1d8 PV).'
  },

  // Ferramentas Profissionais
  {
    id: 'tool-ferreiro',
    nome: 'Ferramentas de Ferreiro de Ferrões',
    tipo: 'Ferramenta',
    categoriaItem: 'Ferramenta',
    faixaPreco: 'Comum',
    precoGeo: 60,
    equipado: false,
    descricao: 'Bigorna portátil, martelo de forja, tenazes e pedra de afiar para aprimorar armas e armaduras.'
  },
  {
    id: 'tool-artesao',
    nome: 'Ferramentas de Artesão',
    tipo: 'Ferramenta',
    categoriaItem: 'Ferramenta',
    faixaPreco: 'Comum',
    precoGeo: 45,
    equipado: false,
    descricao: 'Goivas, brocas manuais e polidores para esculpir ossos, conchas e quitina com precisão artística.'
  },
  {
    id: 'tool-alquimia',
    nome: 'Ferramentas de Alquimia',
    tipo: 'Ferramenta',
    categoriaItem: 'Ferramenta',
    faixaPreco: 'Comum',
    precoGeo: 70,
    equipado: false,
    descricao: 'Alambique de vidro, pilão de pedra, retortas e tubos de ensaio para destilar poções, ácidos e óleos.'
  },
  {
    id: 'tool-tecelagem',
    nome: 'Ferramentas de Tecelagem',
    tipo: 'Ferramenta',
    categoriaItem: 'Ferramenta',
    faixaPreco: 'Comum',
    precoGeo: 50,
    equipado: false,
    descricao: 'Tear de viagem, lançadeiras de carapaça e fusos para fiar mantos de seda e redes reforçadas.'
  },
  {
    id: 'tool-pintura',
    nome: 'Ferramentas de Pintura e Cartografia',
    tipo: 'Ferramenta',
    categoriaItem: 'Ferramenta',
    faixaPreco: 'Comum',
    precoGeo: 35,
    equipado: false,
    descricao: 'Pigmentos naturais de cogumelos, penas de mariposa e pergaminhos para criar mapas e murais.'
  },
  {
    id: 'tool-instrumento',
    nome: 'Instrumento Musical (Alaúde de Seda / Flauta de Osso / Carrilhão)',
    tipo: 'Ferramenta',
    categoriaItem: 'Ferramenta',
    faixaPreco: 'Incomum',
    precoGeo: 80,
    equipado: false,
    descricao: 'Instrumento refinado que canaliza o ritmo e a harmonia acústica em melodias inspiradoras.'
  },
  {
    id: 'tool-kit-caca',
    nome: 'Kit de Caça dos Ermos',
    tipo: 'Ferramenta',
    categoriaItem: 'Ferramenta',
    faixaPreco: 'Comum',
    precoGeo: 40,
    equipado: false,
    descricao: 'Atrativos olfativos, apitos de feras, camuflagens de musgo e desossadores (+2 em caçadas).'
  },
  {
    id: 'tool-kit-armadilhas',
    nome: 'Kit de Armadilhas Mecânicas',
    tipo: 'Ferramenta',
    categoriaItem: 'Ferramenta',
    faixaPreco: 'Comum',
    precoGeo: 45,
    equipado: false,
    descricao: 'Molas de aço, disparadores sensíveis, pontas de espinho e laços de arame (+2 para montar armadilhas).'
  }
];

// 5. AMULETOS LENDÁRIOS DE HALLOWNEST
export const SYSTEM_CHARMS: ItemEquipamento[] = [
  {
    id: 'charm-bussola',
    nome: 'Bússola Caprichosa',
    tipo: 'Amuleto',
    encaixesAmuleto: 1,
    faixaPreco: 'Incomum',
    precoGeo: 220,
    equipado: false,
    caracteristica: '1 Encaixe. Aponta a localização precisa nas galerias.',
    descricao: 'Sussurra orientações magnéticas ao portador, facilitando navegação em labirintos subterrâneos (+2 em Sobrevivência para orientação).'
  },
  {
    id: 'charm-apanhador-almas',
    nome: 'Apanhador de Almas',
    tipo: 'Amuleto',
    encaixesAmuleto: 2,
    faixaPreco: 'Incomum',
    precoGeo: 380,
    equipado: false,
    caracteristica: '2 Encaixes. Coleta mais Alma dos adversários.',
    descricao: 'Artefato xamânico esculpido em carapaça translúcida. Cada acerto com ferrão gera +1 PM adicional (1x por turno).'
  },
  {
    id: 'charm-pedra-xama',
    nome: 'Pedra de Xamã',
    tipo: 'Amuleto',
    encaixesAmuleto: 3,
    faixaPreco: 'Muito raro',
    precoGeo: 1800,
    equipado: false,
    caracteristica: '3 Encaixes. Dobra todo o dano causado por magias do Xamã.',
    descricao: 'Condensação ancestral de alma pura dos Xamãs Caracóis. Dobra o resultado total de dano de todas as magias e feitiços ofensivos conjurados pelo portador.'
  },
  {
    id: 'charm-ferrao-longo',
    nome: 'Ferrão Longo',
    tipo: 'Amuleto',
    encaixesAmuleto: 2,
    faixaPreco: 'Incomum',
    precoGeo: 300,
    equipado: false,
    caracteristica: '2 Encaixes. Aumenta alcance do ataque em +0,5m.',
    descricao: 'Estende o alcance efetivo de armas corpo a corpo com uma projeção espectral afiada.'
  },
  {
    id: 'charm-marca-orgulho',
    nome: 'Marca do Orgulho',
    tipo: 'Amuleto',
    encaixesAmuleto: 3,
    faixaPreco: 'Raro',
    precoGeo: 700,
    equipado: false,
    caracteristica: '3 Encaixes. Aumenta alcance dos ataques corpo a corpo em +1m.',
    descricao: 'Presente da Tribo dos Louva-a-Deus conferido àqueles que demonstraram bravura incontestável em combate.'
  },
  {
    id: 'charm-corpo-firme',
    nome: 'Corpo Firme',
    tipo: 'Amuleto',
    encaixesAmuleto: 1,
    faixaPreco: 'Comum',
    precoGeo: 150,
    equipado: false,
    caracteristica: '1 Encaixe. Elimina recuo ao golpear inimigos.',
    descricao: 'Ancora o peso corporal firmemente ao solo, permitindo golpear sem ser empurrado para trás pelo impacto.'
  },
  {
    id: 'charm-corte-rapido',
    nome: 'Corte Rápido',
    tipo: 'Amuleto',
    encaixesAmuleto: 3,
    faixaPreco: 'Muito raro',
    precoGeo: 800,
    equipado: false,
    caracteristica: '3 Encaixes. Permite sequências de golpes com velocidade vertiginosa.',
    descricao: 'Forjado a partir do ferrão de um antigo mestre espadachim. Concede +2 Vantagem na velocidade dos golpes.'
  },
  {
    id: 'charm-carapaca-robusta',
    nome: 'Carapaça Robusta',
    tipo: 'Amuleto',
    encaixesAmuleto: 2,
    faixaPreco: 'Incomum',
    precoGeo: 200,
    equipado: false,
    caracteristica: '2 Encaixes. Concede +2 Defesa por 1 turno após sofrer dano.',
    descricao: 'Emite uma cintilação protetora logo após a carapaça ser atingida, amortecendo golpes subsequentes.'
  },
  {
    id: 'charm-sangue-vital',
    nome: 'Coração de Sangue Vital',
    tipo: 'Amuleto',
    encaixesAmuleto: 2,
    faixaPreco: 'Incomum',
    precoGeo: 350,
    equipado: false,
    caracteristica: '2 Encaixes. Concede +4 PV de Sangue Vital temporário em descansos.',
    descricao: 'Contém um casulo minúsculo de fluido azul proibido que revitaliza a carapaça com vitalidade temporária.'
  },
  {
    id: 'charm-forca-inquebravel',
    nome: 'Força Inquebrável',
    tipo: 'Amuleto',
    encaixesAmuleto: 3,
    faixaPreco: 'Relíquia',
    precoGeo: 2500,
    equipado: false,
    caracteristica: '3 Encaixes. Dobra todo o dano físico com ferrão/armas.',
    descricao: 'Amuleto consagrado pela devoradora Divina. Os golpes tornam-se cataclísmicos, dobrando o resultado total de dano de ataques físicos com armas e ferrões.'
  },
  {
    id: 'charm-coracao-inquebravel',
    nome: 'Coração Inquebrável',
    tipo: 'Amuleto',
    encaixesAmuleto: 2,
    faixaPreco: 'Muito raro',
    precoGeo: 1000,
    equipado: false,
    caracteristica: '2 Encaixes. Aumenta em +5 os Pontos de Vida (PV) máximos.',
    descricao: 'A carapaça se funde a uma liga eterna que reforça a integridade biológica contra qualquer trauma.'
  }
];

// 6. ECONOMIA DE GEO DO SISTEMA
export const SYSTEM_GEO_TIERS = [
  { tier: 'Simples', faixa: '5 – 20 Geo', descricao: 'Itens cotidianos, ferramentas básicas e armas simples.' },
  { tier: 'Comum', faixa: '20 – 75 Geo', descricao: 'Armas convencionais, armaduras leves e kits de exploração.' },
  { tier: 'Incomum', faixa: '75 – 250 Geo', descricao: 'Armas pesadas, armaduras médias e instrumentos musicais.' },
  { tier: 'Raro', faixa: '250 – 750 Geo', descricao: 'Armaduras pesadas completas, armas exóticas e engenhocas complexas.' },
  { tier: 'Muito raro', faixa: '750 – 2.000 Geo', descricao: 'Armaduras lendárias colossais e artefatos forjados com ligas nobres.' },
  { tier: 'Relíquia', faixa: '2.000+ Geo', descricao: 'Peças únicas de poder incomensurável, relíquias de reis e deuses.' }
];

export const ALL_SYSTEM_EQUIPMENT: ItemEquipamento[] = [
  ...SYSTEM_WEAPONS,
  ...SYSTEM_ARMORS,
  ...SYSTEM_SHIELDS,
  ...SYSTEM_ADVENTURE_GEAR,
  ...SYSTEM_CHARMS
];
