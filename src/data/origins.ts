import { Origin } from '../types/rpg';

export const SYSTEM_ORIGINS: Origin[] = [
  {
    id: 'receptaculo-radiancia',
    nome: 'Receptáculo — Radiância',
    descricao: 'Criado pela deusa primordial da luz e dos sonhos. Transborda radiação solar e poder onírico em combate.',
    criador: 'A Radiância',
    buffs: [
      {
        nome: 'Luz Primordial',
        descricao: '+2 Sabedoria; +2 Carisma.',
        modificadores: { sabedoria: 2, carisma: 2 }
      },
      {
        nome: 'Essência Luminosa',
        descricao: '+2 Vantagem em testes relacionados a sonhos, luz ou influência mental.'
      }
    ],
    nerf: {
      nome: 'Incompatibilidade com o Vazio',
      descricao: '-2 Vantagem em testes para utilizar poderes diretamente relacionados ao Vazio.'
    },
    habilidades: [
      {
        id: 'hab-rad-1',
        nome: 'Raio Radiante',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: '10m',
        testeAcerto: '1d20 + Pontaria',
        danoEfeito: '3d6 + Sabedoria de Luz',
        descricao: 'Dispara um feixe de pura luz divina que ignora cobertura parcial.',
        origemOuClasse: 'Receptáculo — Radiância'
      },
      {
        id: 'hab-rad-2',
        nome: 'Espadas da Luz',
        tipoAcao: 'Ação',
        custoPM: 3,
        alcance: '8m',
        testeAcerto: '1d20 + Sabedoria (cada)',
        danoEfeito: '1d8 + Sabedoria (por espada)',
        descricao: 'Cria 4 espadas luminosas que atacam alvos a até 8m e desaparecem após o golpe.',
        origemOuClasse: 'Receptáculo — Radiância'
      },
      {
        id: 'hab-rad-3',
        nome: 'Orbes Oníricos',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: '8m',
        testeAcerto: '1d20 + Carisma',
        danoEfeito: '1d6 + Carisma (cada orbe)',
        descricao: 'Cria 3 orbes luminescentes. No início de cada turno, um pode perseguir um alvo a até 8m.',
        origemOuClasse: 'Receptáculo — Radiância'
      },
      {
        id: 'hab-rad-4',
        nome: 'Domínio dos Sonhos',
        tipoAcao: 'Ação',
        custoPM: 4,
        alcance: '8m',
        testeAcerto: 'Vontade do alvo',
        danoEfeito: 'Falha: Atordoado 1 turno; Sucesso: Amedrontado 1 turno',
        descricao: 'Irradia uma névoa onírica que perturba a mente do oponente.',
        origemOuClasse: 'Receptáculo — Radiância'
      },
      {
        id: 'hab-rad-5',
        nome: 'Explosão Radiante',
        tipoAcao: 'Ação',
        custoPM: 5,
        area: '5m',
        testeAcerto: 'Reflexos dos alvos',
        danoEfeito: 'Falha: 4d8 + Sabedoria; Sucesso: metade',
        descricao: 'Detona uma supernova de raios luminosos ao seu redor em uma explosão devastadora.',
        origemOuClasse: 'Receptáculo — Radiância'
      }
    ]
  },
  {
    id: 'receptaculo-rei-palido',
    nome: 'Receptáculo — Rei Pálido',
    descricao: 'Forjado com a essência e intelecto do Wyrm Pálido de Hallownest, dotado de clarividência e autoridade imperial.',
    criador: 'O Rei Pálido',
    buffs: [
      {
        nome: 'Mente Expandida',
        descricao: '+2 Inteligência; +2 Sabedoria.',
        modificadores: { inteligencia: 2, sabedoria: 2 }
      },
      {
        nome: 'Presciência do Wyrm',
        descricao: '+2 Vantagem em Percepção e Investigação.'
      }
    ],
    nerf: {
      nome: 'Peso do Propósito',
      descricao: '-2m de deslocamento permanente devido à carga do sacrifício real.'
    },
    habilidades: [
      {
        id: 'hab-rei-1',
        nome: 'Presciência',
        tipoAcao: 'Reação',
        custoPM: 2,
        descricao: 'Ao fazer Reflexos, Percepção ou Defesa, role novamente e aceite o segundo resultado.',
        origemOuClasse: 'Receptáculo — Rei Pálido'
      },
      {
        id: 'hab-rei-2',
        nome: 'Ordem do Rei',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: '8m',
        descricao: 'Um aliado recebe +2 em um atributo ou perícia até o início do seu próximo turno.',
        origemOuClasse: 'Receptáculo — Rei Pálido'
      },
      {
        id: 'hab-rei-3',
        nome: 'Selo Pálido',
        tipoAcao: 'Ação',
        custoPM: 3,
        alcance: '6m',
        descricao: 'Marca o alvo; ele sofre -2 Vantagem para escapar de Contido ou Atordoado por 3 turnos.',
        origemOuClasse: 'Receptáculo — Rei Pálido'
      },
      {
        id: 'hab-rei-4',
        nome: 'Luz do Rei',
        tipoAcao: 'Ação',
        custoPM: 3,
        area: '5m',
        danoEfeito: 'Aliados +2 Defesa / Inimigos das sombras sofrem 2d6 + Sabedoria',
        descricao: 'Aliados recebem +2 Defesa por 1 turno; criaturas hostis ligadas à escuridão sofrem dano sagrado.',
        origemOuClasse: 'Receptáculo — Rei Pálido'
      },
      {
        id: 'hab-rei-5',
        nome: 'Mandamento do Wyrm',
        tipoAcao: 'Especial',
        custoPM: 5,
        alcance: '8m',
        testeAcerto: 'Vontade do alvo',
        danoEfeito: 'Falha: Atordoado 1 turno; Sucesso: Amedrontado 1 turno',
        descricao: 'Projeta a voz imponente do Wyrm Pálido impondo submissão imediata.',
        origemOuClasse: 'Receptáculo — Rei Pálido'
      }
    ]
  },
  {
    id: 'receptaculo-dama-branca',
    nome: 'Receptáculo — Dama Branca',
    descricao: 'Abraçado pelas raízes e clorofila pura da Rainha de Hallownest, trazendo germinação, cura e botânica.',
    criador: 'A Dama Branca',
    buffs: [
      {
        nome: 'Raiz Viva',
        descricao: '+2 Constituição; +2 Sabedoria.',
        modificadores: { constituicao: 2, sabedoria: 2 }
      },
      {
        nome: 'Bênção da Rainha',
        descricao: '+2 Vantagem em Medicina e testes de plantas/natureza.'
      }
    ],
    nerf: {
      nome: 'Corpo Enraizado',
      descricao: '-2m de deslocamento em terreno sem vegetação natural.'
    },
    habilidades: [
      {
        id: 'hab-dama-1',
        nome: 'Raízes Vivas',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: '6m',
        testeAcerto: 'Reflexos do alvo',
        danoEfeito: 'Falha = Contido 1 turno',
        descricao: 'Ergue vinhas e raízes do solo para aprisionar o oponente.',
        origemOuClasse: 'Receptáculo — Dama Branca'
      },
      {
        id: 'hab-dama-2',
        nome: 'Flor Curativa',
        tipoAcao: 'Ação',
        custoPM: 3,
        alcance: '3m',
        danoEfeito: 'Recupera 3d6 + Sabedoria PV',
        descricao: 'Faz desabrochar uma pétala alva restaurando a vitalidade.',
        origemOuClasse: 'Receptáculo — Dama Branca'
      },
      {
        id: 'hab-dama-3',
        nome: 'Espinhos da Rainha',
        tipoAcao: 'Ação',
        custoPM: 2,
        area: '3m',
        danoEfeito: '2d6 + Constituição',
        descricao: 'Cria uma cerca de espinhos. Criaturas que atravessarem sofrem dano vegetal.',
        origemOuClasse: 'Receptáculo — Dama Branca'
      },
      {
        id: 'hab-dama-4',
        nome: 'Jardim Vivo',
        tipoAcao: 'Ação',
        custoPM: 4,
        area: '5m',
        descricao: 'Transforma a área em terreno difícil; você recebe +2 Defesa dentro da área.',
        origemOuClasse: 'Receptáculo — Dama Branca'
      },
      {
        id: 'hab-dama-5',
        nome: 'Semente da Vida',
        tipoAcao: 'Reação',
        custoPM: 5,
        alcance: '3m',
        descricao: 'Quando você ou aliado chegaria a 0 PV, permanece com 1 PV e fica Exausto por 1 turno.',
        origemOuClasse: 'Receptáculo — Dama Branca'
      }
    ]
  },
  {
    id: 'receptaculo-mae-seda',
    nome: 'Receptáculo — Mãe Seda',
    descricao: 'Tecido com as teias e fibras secretas de Pharloom, possuindo controle de fios de seda de alta tensão.',
    criador: 'A Mãe Seda',
    buffs: [
      {
        nome: 'Sangue de Seda',
        descricao: '+2 Destreza; +2 Carisma.',
        modificadores: { destreza: 2, carisma: 2 }
      },
      {
        nome: 'Filho da Teia',
        descricao: '+2 Vantagem em Acrobacia, Furtividade e testes de Seda.'
      }
    ],
    nerf: {
      nome: 'Fragilidade da Fibra',
      descricao: '+2 dano sofrido de efeitos e ataques de fogo.'
    },
    habilidades: [
      {
        id: 'hab-seda-1',
        nome: 'Fios da Mãe',
        tipoAcao: 'Ação',
        custoPM: 1,
        alcance: '8m',
        testeAcerto: '1d20 + Destreza',
        danoEfeito: '2d6 + Destreza (pode puxar 2m)',
        descricao: 'Lança fios afiados que cortam e puxam o alvo 2m em sua direção.',
        origemOuClasse: 'Receptáculo — Mãe Seda'
      },
      {
        id: 'hab-seda-2',
        nome: 'Teia Vinculante',
        tipoAcao: 'Ação',
        custoPM: 3,
        area: '4m',
        testeAcerto: 'Reflexos do alvo',
        danoEfeito: 'Falha = Contido',
        descricao: 'Dispara uma rede de seda adesiva cobrindo uma área de 4 metros.',
        origemOuClasse: 'Receptáculo — Mãe Seda'
      },
      {
        id: 'hab-seda-3',
        nome: 'Passo de Seda',
        tipoAcao: 'Movimento',
        custoPM: 2,
        descricao: 'Move-se até 8m por uma linha de Seda; ignora terreno difícil.',
        origemOuClasse: 'Receptáculo — Mãe Seda'
      },
      {
        id: 'hab-seda-4',
        nome: 'Marionete',
        tipoAcao: 'Ação',
        custoPM: 4,
        alcance: '6m',
        testeAcerto: 'Vontade do alvo',
        danoEfeito: 'Falha = controla até 3m do deslocamento no próximo turno (não autoataque)',
        descricao: 'Conecta fios invisíveis ao corpo do inimigo manipulando seus passos.',
        origemOuClasse: 'Receptáculo — Mãe Seda'
      },
      {
        id: 'hab-seda-5',
        nome: 'Tecelagem Regenerativa',
        tipoAcao: 'Ação',
        custoPM: 4,
        danoEfeito: 'Recupera 3d6 + Carisma PV',
        descricao: 'Costura feridas com fibras vivas de seda; não pode atacar durante esta ação.',
        origemOuClasse: 'Receptáculo — Mãe Seda'
      }
    ]
  },
  {
    id: 'receptaculo-coracao-pesadelo',
    nome: 'Receptáculo — Coração do Pesadelo',
    descricao: 'Consagrado à Trupe de Grimm e ao Coração Escarlate, manifestando fogo espectral e horror nos sonhos.',
    criador: 'O Coração do Pesadelo / Trupe de Grimm',
    buffs: [
      {
        nome: 'Essência do Pesadelo',
        descricao: '+2 Carisma; +2 Destreza.',
        modificadores: { carisma: 2, destreza: 2 }
      },
      {
        nome: 'Chama Carmesim',
        descricao: '+2 Vantagem em ataques e efeitos de fogo.'
      }
    ],
    nerf: {
      nome: 'Alimentado pelo Pesadelo',
      descricao: 'Cura convencional recupera apenas metade dos PV normalmente recuperados.'
    },
    habilidades: [
      {
        id: 'hab-pesadelo-1',
        nome: 'Chama do Pesadelo',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: '8m',
        testeAcerto: '1d20 + Pontaria',
        danoEfeito: '3d6 + Carisma de fogo',
        descricao: 'Dispara um morcego/projétil de fogo escarlate cintilante.',
        origemOuClasse: 'Receptáculo — Coração do Pesadelo'
      },
      {
        id: 'hab-pesadelo-2',
        nome: 'Teleporte Carmesim',
        tipoAcao: 'Movimento',
        custoPM: 2,
        descricao: 'Teleporta até 6m em uma explosão de brasas; deixa chama que causa 1d6 a criaturas adjacentes.',
        origemOuClasse: 'Receptáculo — Coração do Pesadelo'
      },
      {
        id: 'hab-pesadelo-3',
        nome: 'Pesadelo Vivo',
        tipoAcao: 'Ação',
        custoPM: 3,
        alcance: '6m',
        testeAcerto: 'Vontade do alvo',
        danoEfeito: 'Falha: Amedrontado 2 turnos; Sucesso: 1 turno',
        descricao: 'Projeta as piores visões do Coração Escarlate no âmago do inimigo.',
        origemOuClasse: 'Receptáculo — Coração do Pesadelo'
      },
      {
        id: 'hab-pesadelo-4',
        nome: 'Dança das Chamas',
        tipoAcao: 'Ação',
        custoPM: 4,
        danoEfeito: '2d6 + Carisma de fogo por 2 turnos',
        descricao: 'Por 2 turnos, criaturas que entrem a 2m sofrem dano de fogo carmesim.',
        origemOuClasse: 'Receptáculo — Coração do Pesadelo'
      },
      {
        id: 'hab-pesadelo-5',
        nome: 'Ritual Carmesim',
        tipoAcao: 'Especial',
        custoPM: 5,
        area: '5m',
        duracao: 'Preparação de 1 turno',
        testeAcerto: 'Reflexos dos alvos',
        danoEfeito: '5d8 + Carisma; falha em Reflexos = Amedrontado 1 turno',
        descricao: 'Libera pilares de fogo escarlate em área devastadora.',
        origemOuClasse: 'Receptáculo — Coração do Pesadelo'
      }
    ]
  },
  {
    id: 'receptaculo-unn',
    nome: 'Receptáculo — Unn',
    descricao: 'Nascido dos sonhos úmidos e da vegetação musgosa do Lago de Unn, repleto de vitalidade resiliente e paz vegetal.',
    criador: 'Unn, o Verme Verdejante',
    buffs: [
      {
        nome: 'Filho do Sonho Verde',
        descricao: '+2 Constituição; +2 Sabedoria.',
        modificadores: { constituicao: 2, sabedoria: 2 }
      },
      {
        nome: 'Vida de Greenpath',
        descricao: '+2 Vantagem em Sobrevivência e ambientes naturais.'
      }
    ],
    nerf: {
      nome: 'Dependência da Vida',
      descricao: 'Em ambientes artificiais, áridos ou sem vida, -2 Vantagem em testes de Constituição e Sabedoria.'
    },
    habilidades: [
      {
        id: 'hab-unn-1',
        nome: 'Corpo Musgoso',
        tipoAcao: 'Ação',
        custoPM: 2,
        descricao: 'Cobre o corpo com uma camada espessa de musgo: +3 Defesa por 2 turnos.',
        origemOuClasse: 'Receptáculo — Unn'
      },
      {
        id: 'hab-unn-2',
        nome: 'Investida do Mosskin',
        tipoAcao: 'Ação',
        custoPM: 0,
        testeAcerto: '1d20 + Força (+2 Vantagem após 3m)',
        danoEfeito: '3d6 + Força',
        descricao: 'Move 5m e desfere um golpe pesado com a massa musgosa corporal.',
        origemOuClasse: 'Receptáculo — Unn'
      },
      {
        id: 'hab-unn-3',
        nome: 'Sonho de Unn',
        tipoAcao: 'Ação',
        custoPM: 3,
        alcance: '6m',
        testeAcerto: 'Vontade do alvo',
        danoEfeito: 'Falha = Adormecido 1 turno',
        descricao: 'Libera esporos tranquilizantes que mergulham a presa em torpor onírico.',
        origemOuClasse: 'Receptáculo — Unn'
      },
      {
        id: 'hab-unn-4',
        nome: 'Crescimento Selvagem',
        tipoAcao: 'Ação',
        custoPM: 3,
        area: '4m',
        descricao: 'Gera flores e cipós vivos: Aliados +2 Defesa; inimigos -2m de deslocamento.',
        origemOuClasse: 'Receptáculo — Unn'
      },
      {
        id: 'hab-unn-5',
        nome: 'Chamado de Unn',
        tipoAcao: 'Especial',
        custoPM: 5,
        duracao: '3 turnos',
        danoEfeito: 'Recupera 2d6 PV no início de cada turno e +2 Vantagem em CON e SAB',
        descricao: 'Entra em comunhão com o solo sagrado de Unn por 3 turnos.',
        origemOuClasse: 'Receptáculo — Unn'
      }
    ]
  },
  {
    id: 'receptaculo-shade-lord',
    nome: 'Receptáculo — Shade Lord',
    descricao: 'O Vazio unificado sob uma só vontade abissal. A criatura que desafiou deuses e devorou a luz.',
    criador: 'O Vazio / Shade Lord',
    buffs: [
      {
        nome: 'Coração do Vazio',
        descricao: '+3 Destreza; +2 Força.',
        modificadores: { destreza: 3, forca: 2 }
      },
      {
        nome: 'Unidade das Sombras',
        descricao: '+2 Vantagem contra medo, controle mental e dominação.'
      }
    ],
    nerf: {
      nome: 'Ausência de Luz',
      descricao: '-2 Carisma em interações com criaturas sem ligação com o Vazio.'
    },
    habilidades: [
      {
        id: 'hab-shade-1',
        nome: 'Tentáculos do Vazio',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: '5m',
        testeAcerto: '1d20 + Luta',
        danoEfeito: '3d6 + Força (puxa 2m)',
        descricao: 'Chicoteia e arrasta o oponente com tentáculos de escuridão viva.',
        origemOuClasse: 'Receptáculo — Shade Lord'
      },
      {
        id: 'hab-shade-2',
        nome: 'Forma Sombria',
        tipoAcao: 'Movimento',
        custoPM: 2,
        descricao: 'Atravessa espaços ocupados durante o movimento e recebe +3 Defesa contra ataques físicos durante o movimento.',
        origemOuClasse: 'Receptáculo — Shade Lord'
      },
      {
        id: 'hab-shade-3',
        nome: 'Exército das Sombras',
        tipoAcao: 'Ação',
        custoPM: 4,
        testeAcerto: '1d20 + Destreza (cada uma)',
        danoEfeito: '1d8 + Destreza (3 sombras)',
        descricao: 'Invoca 3 sombras irmãs; cada uma ataca e some logo em seguida.',
        origemOuClasse: 'Receptáculo — Shade Lord'
      },
      {
        id: 'hab-shade-4',
        nome: 'Maré do Vazio',
        tipoAcao: 'Ação',
        custoPM: 4,
        area: '5m',
        testeAcerto: 'Reflexos dos alvos',
        danoEfeito: 'Falha: 4d8 + Força e Atordoado 1 turno; Sucesso: metade',
        descricao: 'Inunda o chão em um maremoto negro abissal sufocante.',
        origemOuClasse: 'Receptáculo — Shade Lord'
      },
      {
        id: 'hab-shade-5',
        nome: 'Unidade Absoluta',
        tipoAcao: 'Especial',
        custoPM: 6,
        duracao: '2 turnos',
        descricao: '+2 Defesa, ataques recebem +2d6 dano; imune a Amedrontado, Contido e controle mental por 2 turnos.',
        origemOuClasse: 'Receptáculo — Shade Lord'
      }
    ]
  },
  {
    id: 'aprendiz-ferrao',
    nome: 'Aprendiz do Ferrão',
    descricao: 'Treinado na lendária disciplina dos Mestres do Ferrão Oro, Mato e Sly, refinando a arte marcial das lâminas.',
    buffs: [
      {
        nome: 'Disciplina do Ferrão',
        descricao: '+2 Destreza; +2 Vantagem em Luta com lâminas.',
        modificadores: { destreza: 2 }
      },
      {
        nome: 'Passos do Mestre',
        descricao: '+2m de deslocamento; +2 Vantagem em Acrobacia durante combate.'
      }
    ],
    nerf: {
      nome: 'Tradição da Lâmina',
      descricao: '-5 Vantagem em ataques corpo a corpo com armas que não sejam lâminas no estilo espada (katana, montante, rapieira, etc).'
    },
    habilidades: [
      {
        id: 'hab-ferrao-1',
        nome: 'Corte do Aprendiz',
        tipoAcao: 'Ação',
        custoPM: 0,
        testeAcerto: '1d20 + Luta',
        danoEfeito: '2d8 + Destreza',
        descricao: 'Golpe preciso. Ao acertar, move 2m sem provocar ataques de oportunidade.',
        origemOuClasse: 'Aprendiz do Ferrão'
      },
      {
        id: 'hab-ferrao-2',
        nome: 'Golpe Ascendente',
        tipoAcao: 'Ação',
        custoPM: 2,
        testeAcerto: '1d20 + Luta',
        danoEfeito: '3d8 + Destreza',
        descricao: 'Se acertar, Fortitude do alvo: falha = lançado 3m no ar e Desequilibrado.',
        origemOuClasse: 'Aprendiz do Ferrão'
      },
      {
        id: 'hab-ferrao-3',
        nome: 'Dança dos Irmãos',
        tipoAcao: 'Ação',
        custoPM: 3,
        testeAcerto: '1d20 + Luta (3 ataques)',
        danoEfeito: '1d6 + Destreza por golpe',
        descricao: 'Desfere 3 cortes rápidos em sequência fluida e depois move-se 3m.',
        origemOuClasse: 'Aprendiz do Ferrão'
      },
      {
        id: 'hab-ferrao-4',
        nome: 'Contra-Corte',
        tipoAcao: 'Reação',
        custoPM: 2,
        testeAcerto: '1d20 + Luta contra ataque',
        descricao: 'Disputa contra o ataque recebido. Se vencer, evita o golpe e contra-ataca com lâmina.',
        origemOuClasse: 'Aprendiz do Ferrão'
      },
      {
        id: 'hab-ferrao-5',
        nome: 'Técnica do Mestre',
        tipoAcao: 'Especial',
        custoPM: 5,
        duracao: '3 turnos',
        descricao: '+3 Vantagem em ataques com lâminas, +2 Defesa, +1d8 de dano; após acertar qualquer golpe, move 1m.',
        origemOuClasse: 'Aprendiz do Ferrão'
      }
    ]
  },
  {
    id: 'pintor',
    nome: 'Pintor',
    descricao: 'Inspirado no Mestre Sheo, que trocou o ferrão pelo pincel de guerra para expressar cores vivas com efeitos místicos no combate.',
    buffs: [
      {
        nome: 'Artista Marcial',
        descricao: '+2 Destreza; +2 Inteligência.',
        modificadores: { destreza: 2, inteligencia: 2 }
      },
      {
        nome: 'Tinta Viva',
        descricao: '+3 Vantagem em pintura, desenho, criação artística e manipulação de tinta; pode usar tintas em combate.'
      }
    ],
    nerf: {
      nome: 'Corpo de Artista',
      descricao: '-2 Força física.'
    },
    habilidades: [
      {
        id: 'hab-pintor-1',
        nome: 'Paleta Sobrenatural',
        tipoAcao: 'Especial',
        custoPM: 0,
        duracao: '3 turnos',
        descricao: 'Aplica tinta a arma, magia, aliado ou superfície: Vermelho (+1d8 dano, +2 Vantagem Luta), Azul (+2 Defesa, +2 Fortitude), Amarelo (+2 Vantagem ataque, +3m), Verde (cura 2d6+INT), Roxo (+1d6 psíquico e Amedrontado).',
        origemOuClasse: 'Pintor'
      },
      {
        id: 'hab-pintor-2',
        nome: 'Pincel de Guerra',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: '6m',
        testeAcerto: '1d20 + Pontaria',
        danoEfeito: '2d8 + Inteligência',
        descricao: 'Após acertar, aplica uma cor ao alvo sem gastar nova ação.',
        origemOuClasse: 'Pintor'
      },
      {
        id: 'hab-pintor-3',
        nome: 'Pintura Compartilhada',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: '6m',
        descricao: 'Transfere instantaneamente uma cor ativa para um aliado ou para a arma dele.',
        origemOuClasse: 'Pintor'
      },
      {
        id: 'hab-pintor-4',
        nome: 'Mistura de Cores',
        tipoAcao: 'Ação',
        custoPM: 3,
        duracao: '2 turnos',
        descricao: 'Combina duas cores em uma mesma arma, magia ou criatura, gerando ambos os efeitos simultaneamente.',
        origemOuClasse: 'Pintor'
      },
      {
        id: 'hab-pintor-5',
        nome: 'Obra-Prima',
        tipoAcao: 'Especial',
        custoPM: 5,
        descricao: 'Criatura recebe duas cores; arma recebe +1d8, +2 Vantagem e uma cor; ou magia recebe +2d8 e uma cor!',
        origemOuClasse: 'Pintor'
      }
    ]
  },
  {
    id: 'sobrevivente-infeccao',
    nome: 'Sobrevivente da Infecção',
    descricao: 'Sobreviveu à névoa alaranjada da Infecção de Hallownest mantendo a consciência, capaz de canalizar o fogo purulento.',
    buffs: [
      {
        nome: 'Resistência à Infecção',
        descricao: '+2 Constituição; +2 Fortitude contra venenos, doenças e toxinas; +2 contra controle mental da Infecção.',
        modificadores: { constituicao: 2 }
      },
      {
        nome: 'Essência Infectada',
        descricao: '+2 Inteligência; habilidades de Infecção causam +1d6 de dano adicional.',
        modificadores: { inteligencia: 2 }
      }
    ],
    nerf: {
      nome: 'Corpo Contaminado',
      descricao: '-2 Vantagem em Carisma com criaturas que temam a Infecção; purificação e luz hostil podem afetá-lo.'
    },
    habilidades: [
      {
        id: 'hab-inf-1',
        nome: 'Essência da Infecção',
        tipoAcao: 'Especial',
        custoPM: 2,
        duracao: '3 turnos',
        danoEfeito: '+1d8 dano de Infecção',
        descricao: 'Primeiro ataque de cada turno causa +1d8 de Infecção; Fortitude do alvo, se falhar = Desequilibrado 1 turno.',
        origemOuClasse: 'Sobrevivente da Infecção'
      },
      {
        id: 'hab-inf-2',
        nome: 'Orbe Infectado',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: '8m',
        testeAcerto: '1d20 + Pontaria',
        danoEfeito: '3d6 + Inteligência (alvo) / 1d6 + INT (criaturas a 2m)',
        descricao: 'Dispara uma bolha laranja fervente que explode em respingos tóxicos.',
        origemOuClasse: 'Sobrevivente da Infecção'
      },
      {
        id: 'hab-inf-3',
        nome: 'Surto Infeccioso',
        tipoAcao: 'Ação',
        custoPM: 3,
        duracao: '2 turnos',
        descricao: '+2 Força, +2 Destreza, +2m de movimento, +1d6 no dano de todos os ataques; sofre -2 Defesa.',
        origemOuClasse: 'Sobrevivente da Infecção'
      },
      {
        id: 'hab-inf-4',
        nome: 'Explosão da Infecção',
        tipoAcao: 'Ação',
        custoPM: 4,
        area: '4m',
        testeAcerto: 'Reflexos dos alvos',
        danoEfeito: 'Falha: 4d8 + Inteligência e Desequilibrado 1 turno; Sucesso: metade',
        descricao: 'Detona uma erupção de pus luminoso e calor ao redor do seu corpo.',
        origemOuClasse: 'Sobrevivente da Infecção'
      },
      {
        id: 'hab-inf-5',
        nome: 'Vontade contra a Radiância',
        tipoAcao: 'Reação',
        custoPM: 4,
        descricao: 'Sucesso em Vontade ignora controle/pesadelo e concede +2 contra mente. 1x/cena ao chegar a 0 PV: fica com 1 PV, ganha +2 FOR, +2 DES e +2d6 dano por 1 turno; depois fica Atordoado.',
        origemOuClasse: 'Sobrevivente da Infecção'
      }
    ]
  },
  {
    id: 'experimento-sangue-vital',
    nome: 'Experimento de Sangue Vital',
    descricao: 'Submetido a experimentos com o líquido azul proibido (Lifeblood/Plásmio), tendo sua biologia alterada por seiva azul.',
    buffs: [
      {
        nome: 'Sangue Azul',
        descricao: '+2 Constituição; +4 PV máximos; curas por Sangue Vital conferem +2 PV adicionais.',
        modificadores: { constituicao: 2 }
      },
      {
        nome: 'Regeneração Vital',
        descricao: '+2 Fortitude; 1x/cena, após sofrer dano e permanecer com pelo menos 1 PV, recupera 1d6 PV no próximo turno.'
      }
    ],
    nerf: {
      nome: 'Mutação Instável',
      descricao: 'Curas comuns curam -2 PV; sofre -2 Vantagem contra efeitos que alterem fisicamente o corpo.'
    },
    habilidades: [
      {
        id: 'hab-sangue-1',
        nome: 'Reserva de Sangue Vital',
        tipoAcao: 'Especial',
        custoPM: 2,
        descricao: 'Gera instantaneamente +5 PV temporários de Sangue Vital. São perdidos antes dos PV normais.',
        origemOuClasse: 'Experimento de Sangue Vital'
      },
      {
        id: 'hab-sangue-2',
        nome: 'Plasmificação',
        tipoAcao: 'Especial',
        custoPM: 4,
        duracao: '3 turnos',
        descricao: '+2 Defesa, +2m deslocamento, +2 Acrobacia, regenera 1d6 PV/turno e pode atravessar espaços ocupados.',
        origemOuClasse: 'Experimento de Sangue Vital'
      },
      {
        id: 'hab-sangue-3',
        nome: 'Mutação Experimental',
        tipoAcao: 'Ação',
        custoPM: 3,
        duracao: '2 turnos',
        descricao: 'Escolha uma mutação: Garras (+2 FOR e ataque 2d8+FOR), Carapaça (+3 Defesa e +2 Fortitude) ou Pernas (+4m e escala 3m).',
        origemOuClasse: 'Experimento de Sangue Vital'
      },
      {
        id: 'hab-sangue-4',
        nome: 'Transfusão Vital',
        tipoAcao: 'Ação',
        custoPM: 3,
        alcance: '3m',
        descricao: 'Você ou aliado recebe 3d6 PV temporários por 3 turnos (não acumula).',
        origemOuClasse: 'Experimento de Sangue Vital'
      },
      {
        id: 'hab-sangue-5',
        nome: 'Sobrecarga de Plásmio',
        tipoAcao: 'Especial',
        custoPM: 5,
        duracao: '2 turnos',
        descricao: '+3 FOR, +3 DES, +3 Defesa, +2m, regenera 2d6/turno, ataques +1d8. Ao fim perde 2d6 e fica Desequilibrado (se 0 PV, fica com 1 PV e Atordoado).',
        origemOuClasse: 'Experimento de Sangue Vital'
      }
    ]
  },
  {
    id: 'pacador-tecela',
    nome: 'Pacador(a)',
    descricao: 'Ordem pacifista e medicinal tradicional da espécie Tecelã. Mestres em acalmar feras, conter ameaças e curar sem derramar sangue.',
    restricao: 'Exclusiva da Raça Tecelã',
    buffs: [
      {
        nome: 'Seda Curativa',
        descricao: '+2 Constituição; +2 Medicina; curas de Seda conferem +2 PV.',
        modificadores: { constituicao: 2 }
      },
      {
        nome: 'Mãos de Tecelão',
        descricao: '+2 Destreza; +2 Vantagem em Seda, costura, reparação e contenção; manipula Seda a até 5m sem tocar.',
        modificadores: { destreza: 2 }
      }
    ],
    nerf: {
      nome: 'Juramento do Pacador',
      descricao: 'Contra criaturas acima de 50% dos PV, ataques sofrem -2 Vantagem. Não se aplica a alvos Atordoados, Contidos ou Amedrontados.'
    },
    habilidades: [
      {
        id: 'hab-pacador-1',
        nome: 'Fio de Pacificação',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: '6m',
        testeAcerto: '1d20 + Pontaria vs Vontade',
        danoEfeito: 'Falha: -2 ataques, sem ataques de oportunidade e -2m por 2 turnos; Sucesso: -2m',
        descricao: 'Tece um fio sedativo que envolve as extremidades do inimigo.',
        origemOuClasse: 'Pacador(a)'
      },
      {
        id: 'hab-pacador-2',
        nome: 'Costura Vital',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: '3m',
        danoEfeito: 'Cura 2d6 + Constituição PV (se alvo Atordoado, 3d6 + CON)',
        descricao: 'Fecha ferimentos graves e traumas profundos com pontos cirúrgicos de seda.',
        origemOuClasse: 'Pacador(a)'
      },
      {
        id: 'hab-pacador-3',
        nome: 'Teia de Contenção',
        tipoAcao: 'Ação',
        custoPM: 3,
        area: '3m',
        duracao: '3 turnos',
        testeAcerto: 'Reflexos',
        danoEfeito: 'Falha = Contido. Terreno difícil.',
        descricao: 'Cobre o chão de seda espessa; Tecelãs atravessam normalmente sem penalidade.',
        origemOuClasse: 'Pacador(a)'
      },
      {
        id: 'hab-pacador-4',
        nome: 'Seda Protetora',
        tipoAcao: 'Reação',
        custoPM: 2,
        alcance: '5m',
        descricao: '+4 Defesa contra o ataque; se o atacante errar por isso, o alvo protegido mantém +2 Defesa até o início do próximo turno.',
        origemOuClasse: 'Pacador(a)'
      },
      {
        id: 'hab-pacador-5',
        nome: 'Grande Pacificação',
        tipoAcao: 'Especial',
        custoPM: 5,
        area: '5m',
        alcance: '8m',
        testeAcerto: 'Vontade dos alvos',
        danoEfeito: 'Falha: Contido, Amedrontado e sem ações voluntárias por 2 turnos. Sucesso: metade do deslocamento e -2 ataques por 1 turno.',
        descricao: 'Onda majestosa de seda e quietude que apazigua até as feras mais furiosas.',
        origemOuClasse: 'Pacador(a)'
      }
    ]
  },
  {
    id: 'rito-greyroot',
    nome: 'Rito de Greyroot',
    descricao: 'Submetido ao antigo Rito de Renascimento nas raízes de Greyroot: um broto vegetal vivo e retorcido foi implantado no corpo estabelecendo simbiose parasitária.',
    restricao: 'Não pode ser escolhido por Receptáculos ou Máquinas.',
    buffs: [
      {
        nome: 'Raiz Viva Parasitária',
        descricao: '+2 Constituição; +2 Fortitude; +5 PV máximos.',
        modificadores: { constituicao: 2 }
      },
      {
        nome: 'Parasita Adaptativo',
        descricao: '1x/cena, após sofrer dano de um tipo específico, ganha +2 Vantagem contra esse tipo por 3 turnos.'
      }
    ],
    nerf: {
      nome: 'Hospedeiro Compulsivo',
      descricao: 'Com 25% ou menos dos PV, no início do turno teste 1d20 + Vontade contra 10 + metade do nível. Falha: sem cura, deslocamento pela metade e deve aproximar-se da criatura viva mais próxima.'
    },
    habilidades: [
      {
        id: 'hab-grey-1',
        nome: 'Raízes do Hospedeiro',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: '6m',
        testeAcerto: '1d20 + Luta',
        danoEfeito: '2d8 + Constituição (Reflexos: falha = Contido 1 turno e puxado 2m)',
        descricao: 'Ejeta raízes lignificadas dos pulsos que cravam no oponente.',
        origemOuClasse: 'Rito de Greyroot'
      },
      {
        id: 'hab-grey-2',
        nome: 'Broto Retorcido',
        tipoAcao: 'Ação',
        custoPM: 3,
        area: '3m',
        duracao: '3 turnos',
        danoEfeito: 'Inimigos que entram sofrem 1d8 + Constituição',
        descricao: 'Planta um broto vivo no solo que espeta inimigos com espinhos de casca e confere +2 Defesa a você.',
        origemOuClasse: 'Rito de Greyroot'
      },
      {
        id: 'hab-grey-3',
        nome: 'Rebrotar',
        tipoAcao: 'Reação',
        custoPM: 3,
        descricao: 'Ao sofrer dano fatal que levaria a 0 PV, permanece com 1d8 + Constituição PV; fica Desequilibrado por 1 turno (1x por descanso).',
        origemOuClasse: 'Rito de Greyroot'
      },
      {
        id: 'hab-grey-4',
        nome: 'Crescimento Parasitário',
        tipoAcao: 'Ação',
        custoPM: 4,
        duracao: '3 turnos',
        descricao: 'Escolha: Braços de Raiz (+2 FOR e ataques +1d8), Carapaça de Casca (+3 Defesa e +2 Fortitude) ou Pernas Botânicas (+3m, escala e +2 Atletismo).',
        origemOuClasse: 'Rito de Greyroot'
      },
      {
        id: 'hab-grey-5',
        nome: 'Rito de Renascimento',
        tipoAcao: 'Especial',
        custoPM: 6,
        duracao: '3 turnos',
        descricao: '+3 Defesa, +3 Constituição, +2m, regenera 2d6/turno, ataques +1d8, imune a Atordoado/Amedrontado. Ao fim de cada turno teste Vontade CD 12+nv/2 para manter o controle.',
        origemOuClasse: 'Rito de Greyroot'
      }
    ]
  },
  {
    id: 'cristalizado',
    nome: 'Cristalizado',
    descricao: 'Inseto cujas carapaças e tecidos foram incrustados e fundidos aos cristais ressonantes do Pico de Cristal de Hallownest. É excepcionalmente rígido e capaz de canalizar feixes de pura energia prismática.',
    buffs: [
      {
        nome: 'Carapaça Prismática',
        descricao: '+2 Constituição e resistência natural a impactos e concussão.',
        modificadores: { constituicao: 2 }
      },
      {
        nome: 'Ressonância Mineral',
        descricao: '+2 Inteligência e percepção aguçada de cristais, vibrações geológicas e minérios.',
        modificadores: { inteligencia: 2 }
      }
    ],
    nerf: {
      nome: 'Inflexibilidade Vítrea',
      descricao: '-2m deslocamento e -2 Vantagem em Acrobacia devido ao peso e rigidez dos cristais.'
    },
    habilidades: [
      {
        id: 'hab-cristal-1',
        nome: 'Fragmentos Cristalinos',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: '8m',
        testeAcerto: '1d20 + Pontaria',
        danoEfeito: '2d6 + Inteligência perfurante/ressonante',
        descricao: 'Dispara uma chuva de lascas afiadas de cristal que explodem no impacto contra o alvo.',
        origemOuClasse: 'Cristalizado'
      },
      {
        id: 'hab-cristal-2',
        nome: 'Armadura de Cristal',
        tipoAcao: 'Preparação',
        custoPM: 3,
        duracao: '3 turnos',
        descricao: 'Cristais pontiagudos brotam da carapaça: concede +2 Defesa e reflete 1d6 de dano perfurante a qualquer atacante corpo a corpo.',
        origemOuClasse: 'Cristalizado'
      },
      {
        id: 'hab-cristal-3',
        nome: 'Reflexo do Pico',
        tipoAcao: 'Reação',
        custoPM: 2,
        descricao: 'Ergue uma faceta cristalina diante de um projétil ou feixe mágico recebido: concede +4 Defesa contra esse ataque; se errar, o disparo ricocheteia.',
        origemOuClasse: 'Cristalizado'
      },
      {
        id: 'hab-cristal-4',
        nome: 'Lança de Cristal',
        tipoAcao: 'Ação',
        custoPM: 4,
        alcance: '10m',
        testeAcerto: '1d20 + Inteligência',
        danoEfeito: '3d8 + Inteligência perfurante',
        descricao: 'Projeta uma estalactite gigantesca e pontiaguda de cristal puro que empala o alvo e o empurra 2m.',
        origemOuClasse: 'Cristalizado'
      },
      {
        id: 'hab-cristal-5',
        nome: 'Raio Cristalino',
        tipoAcao: 'Ação',
        custoPM: 4,
        alcance: 'Linha 12m',
        testeAcerto: 'Reflexos dos alvos',
        danoEfeito: '4d8 de energia ressonante (ou 5d8 gastando +2 PM)',
        descricao: 'Canaliza um feixe contínuo de luz laser refractada através do cristal primário que atinge todos os inimigos em uma linha reta.',
        origemOuClasse: 'Cristalizado'
      }
    ]
  },
  {
    id: 'viajante-de-reinos',
    nome: 'Viajante de Reinos',
    descricao: 'Sobrevivente experiente dos ermos além dos limites de Hallownest e Pharloom, calejado por trilhas esquecidas, climas hostis e terras desconhecidas.',
    buffs: [
      {
        nome: 'Instinto dos Ermos',
        descricao: '+2 Sabedoria e +2 Vantagem em exploração, orientação e sobrevivência.',
        modificadores: { sabedoria: 2 }
      },
      {
        nome: 'Tradições Estrangeiras',
        descricao: '+2 Inteligência e +2 Vantagem em culturas desconhecidas, idiomas e povos distantes.',
        modificadores: { inteligencia: 2 }
      }
    ],
    nerf: {
      nome: 'Desapego do Nômade',
      descricao: '-2 Vantagem para criar vínculos pessoais profundos e empatia duradoura por estar em perpétuo trânsito.'
    },
    habilidades: [
      {
        id: 'hab-viajante-1',
        nome: 'Mapa Mental',
        tipoAcao: 'Ação',
        custoPM: 2,
        descricao: 'Traça imediatamente a rota ótima do ambiente, ignorando emboscadas e concedendo +2 em Percepção e Iniciativa na área explorada.',
        origemOuClasse: 'Viajante de Reinos'
      },
      {
        id: 'hab-viajante-2',
        nome: 'Costumes Distantes',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: '6m',
        descricao: 'Utiliza gestos, dialetos e etiqueta arcaica de reinos distantes para desarmar hostilidades imediatas de criaturas inteligentes (teste contra Vontade).',
        origemOuClasse: 'Viajante de Reinos'
      },
      {
        id: 'hab-viajante-3',
        nome: 'Passos do Viajante',
        tipoAcao: 'Movimento',
        custoPM: 2,
        descricao: 'Ganha +3m de deslocamento neste turno, ignora penalidades de terreno difícil e não deixa pegadas ou vestígios.',
        origemOuClasse: 'Viajante de Reinos'
      },
      {
        id: 'hab-viajante-4',
        nome: 'Acampamento Solitário',
        tipoAcao: 'Especial',
        custoPM: 3,
        descricao: 'Monta um refúgio seguro camuflado para o grupo durante um descanso: todos recuperam +2 PM extras e ficam indetectáveis por olfato e visão distante.',
        origemOuClasse: 'Viajante de Reinos'
      },
      {
        id: 'hab-viajante-5',
        nome: 'Partida Silenciosa',
        tipoAcao: 'Reação',
        custoPM: 4,
        descricao: 'Ao ser cercado ou em perigo crítico, desvencilha-se instantaneamente, deslocando-se até sua velocidade sem provocar ataques de oportunidade e entrando em Furtividade.',
        origemOuClasse: 'Viajante de Reinos'
      }
    ]
  },
  {
    id: 'incompativel-ao-abismo',
    nome: 'Incompatível ao Abismo',
    descricao: 'Criatura biológica normal que foi cruelmente exposta ao Vazio primordial e sobreviveu. O Vazio não a acolhe como receptáculo oco: trava uma violenta rebelião interna contra seus tecidos vivos.',
    restricao: 'Não pode ser escolhida por Inseto Artificial — Vazio.',
    buffs: [
      {
        nome: 'Fúria Entrópica',
        descricao: '+3 Força, +2 Destreza e +1d6 em dano com habilidades e ataques do Vazio.',
        modificadores: { forca: 3, destreza: 2 }
      },
      {
        nome: 'Tenacidade Biológica',
        descricao: '+2 Constituição e resistência a qualquer efeito de controle corporal ou paralisia.',
        modificadores: { constituicao: 2 }
      }
    ],
    nerf: {
      nome: 'Vazio Indomável',
      descricao: 'A matéria negra corrói a lucidez. Em gatilhos de estresse (ao atingir 50% ou 25% de PV, sofrer acerto crítico, usar habilidade de 5+ PM ou presenciar a morte de um aliado), deve passar em teste de Vontade contra 10 + metade do nível ou sucumbir ao Estado Selvagem.'
    },
    habilidades: [
      {
        id: 'hab-incomp-1',
        nome: 'Garras do Abismo',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: 'Corpo a corpo',
        testeAcerto: '1d20 + Luta',
        danoEfeito: '2d6 + Força + 1d6 (Vazio)',
        descricao: 'Filamentos de escuridão viva e cortante envolvem suas garras/ferrão, rasgando armaduras e ignorando 2 pontos de Defesa.',
        origemOuClasse: 'Incompatível ao Abismo'
      },
      {
        id: 'hab-incomp-2',
        nome: 'Projétil do Vazio',
        tipoAcao: 'Ação',
        custoPM: 3,
        alcance: '9m',
        testeAcerto: '1d20 + Destreza',
        danoEfeito: '3d6 + Força sombrio (área 2m)',
        descricao: 'Expele uma esfera condensada de breu volátil que explode em estilhaços negros ao atingir o alvo.',
        origemOuClasse: 'Incompatível ao Abismo'
      },
      {
        id: 'hab-incomp-3',
        nome: 'Investida Abissal',
        tipoAcao: 'Ação',
        custoPM: 3,
        alcance: 'Deslocamento',
        testeAcerto: '1d20 + Luta',
        danoEfeito: '2d8 + Força e derruba o alvo',
        descricao: 'Dissolve-se em sombra e dispara em linha reta em direção ao inimigo, rematerializando com um impacto violento que derruba o oponente.',
        origemOuClasse: 'Incompatível ao Abismo'
      },
      {
        id: 'hab-incomp-4',
        nome: 'Tentáculos do Abismo',
        tipoAcao: 'Ação',
        custoPM: 4,
        alcance: '8m',
        testeAcerto: 'Reflexos dos alvos',
        danoEfeito: '2d8 + Força (Preso/Contido)',
        descricao: 'Gavinhas de matéria negra emergem da sua carapaça e prendem até 2 alvos a até 8m, esmagando-os até passarem em teste de Atletismo contra sua Força.',
        origemOuClasse: 'Incompatível ao Abismo'
      },
      {
        id: 'hab-incomp-5',
        nome: 'Forma do Abismo',
        tipoAcao: 'Ação',
        custoPM: 6,
        duracao: '3 turnos',
        descricao: 'O Vazio assume o controle total do seu corpo: adquire forma etérea negra com múltiplos olhos vazios; ganha +4 Defesa, flutuação/voo, resistência a dano físico e +2d6 em todos os ataques.',
        origemOuClasse: 'Incompatível ao Abismo'
      }
    ]
  },
  {
    id: 'encantado',
    nome: 'Encantado',
    descricao: 'Criatura dotada de elegância cênica e fascínio magnético sobrenatural, acostumada aos aplausos de palcos teatrais, festividades nobres e à admiração das multidões.',
    buffs: [
      {
        nome: 'Magnetismo Cênico',
        descricao: '+2 Carisma, +2 Inteligência e +3 Vantagem em performance, atuação e artes.',
        modificadores: { carisma: 2, inteligencia: 2 }
      },
      {
        nome: 'Espírito Inabalável',
        descricao: '+2 Vantagem contra medo, intimidação e controle mental ou social.'
      }
    ],
    nerf: {
      nome: 'Fragilidade Cênica',
      descricao: '-2 Força e -2 Vantagem em Atletismo baseado em força física bruta.',
      modificadores: { forca: -2 }
    },
    habilidades: [
      {
        id: 'hab-encant-1',
        nome: 'Glamour Deslumbrante',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: '8m',
        testeAcerto: 'Vontade do alvo',
        danoEfeito: 'Ofuscado por 2 turnos',
        descricao: 'Libera um clarão de luzes iridescentes e partículas brilhantes que hipnotiza o oponente, impondo desvantagem nos ataques dele.',
        origemOuClasse: 'Encantado'
      },
      {
        id: 'hab-encant-2',
        nome: 'Fogos de Artifício',
        tipoAcao: 'Ação',
        custoPM: 3,
        alcance: '10m',
        testeAcerto: 'Reflexos dos alvos',
        danoEfeito: '2d8 + Inteligência (área 3m)',
        descricao: 'Dispara uma salva de faíscas coloridas e estrondos pirotécnicos que ensurdecem e queimam inimigos agrupados.',
        origemOuClasse: 'Encantado'
      },
      {
        id: 'hab-encant-3',
        nome: 'Bomba de Glitter',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: '5m',
        descricao: 'Detona uma cápsula de poeira prismática aderente: anula invisibilidade e camuflagem de todos os inimigos na área e concede +2 Vantagem a todos os aliados atacando-os.',
        origemOuClasse: 'Encantado'
      },
      {
        id: 'hab-encant-4',
        nome: 'Redemoinho Magnífico',
        tipoAcao: 'Ação',
        custoPM: 4,
        area: 'Raio 4m',
        testeAcerto: '1d20 + Carisma',
        danoEfeito: '3d6 + Carisma e empurrão 2m',
        descricao: 'Executa uma pirueta acrobática veloz cercada de fitas de seda ou faíscas brilhantes, golpeando todos os oponentes ao redor e desequilibrando-os.',
        origemOuClasse: 'Encantado'
      },
      {
        id: 'hab-encant-5',
        nome: 'Grande Espetáculo',
        tipoAcao: 'Ação',
        custoPM: 5,
        alcance: '12m',
        testeAcerto: 'Vontade dos alvos',
        danoEfeito: 'Falha: Fascinado e Incapacitado 1 turno; Sucesso: 3d8 psíquico',
        descricao: 'Apresenta o clímax de sua arte teatral em uma explosão dramática avassaladora capaz de congelar a plateia em estado de choque e encanto.',
        origemOuClasse: 'Encantado'
      }
    ]
  },
  {
    id: 'anciao',
    nome: 'Ancião',
    descricao: 'Um inseto sábio e venerável cuja vida atravessou gerações, dono de memórias da era dourada de Hallownest, casca endurecida e passos calmos de quem já viu de tudo.',
    buffs: [
      {
        nome: 'Sabedoria dos Séculos',
        descricao: '+3 Sabedoria e +2 Vantagem em Percepção, Intuição e Investigação.',
        modificadores: { sabedoria: 3 }
      },
      {
        nome: 'Carapaça Centenária',
        descricao: '+2 Constituição e +2 Vantagem em testes de Fortitude e Vontade contra efeitos de desgaste ou veneno.',
        modificadores: { constituicao: 2 }
      }
    ],
    nerf: {
      nome: 'Passo Senil',
      descricao: '-3m deslocamento e -2 Vantagem em Acrobacia e Atletismo baseados em explosão rápida.'
    },
    habilidades: [
      {
        id: 'hab-anciao-1',
        nome: 'Memória dos Antigos',
        tipoAcao: 'Ação',
        custoPM: 2,
        descricao: 'Recorda relatos esquecidos, anatomia arcaica de criaturas ou enigmas rúnicos, concedendo a si ou a um aliado +3 no próximo teste de perícia ou acerto de ataque.',
        origemOuClasse: 'Ancião'
      },
      {
        id: 'hab-anciao-2',
        nome: 'Conselho do Ancião',
        tipoAcao: 'Reação',
        custoPM: 2,
        alcance: '8m',
        descricao: 'Com voz firme e serena, instrui um aliado em perigo, permitindo que ele repita um teste de resistência falho ou receba +3 Defesa contra o ataque iminente.',
        origemOuClasse: 'Ancião'
      },
      {
        id: 'hab-anciao-3',
        nome: 'Olhar de Quem Já Viu',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: '6m',
        testeAcerto: 'Vontade do alvo',
        danoEfeito: 'Intimidado (-3 no próximo ataque)',
        descricao: 'Encara o inimigo com o desdém de quem já sobreviveu a calamidades e deuses; o oponente hesita e perde a confiança.',
        origemOuClasse: 'Ancião'
      },
      {
        id: 'hab-anciao-4',
        nome: 'Passos Pacientes',
        tipoAcao: 'Preparação',
        custoPM: 3,
        duracao: 'Cena',
        descricao: 'Finca-se ao solo em compostura imperturbável: fica imune a empurrões, quedas e desequilíbrios, recebendo +2 Defesa enquanto não correr.',
        origemOuClasse: 'Ancião'
      },
      {
        id: 'hab-anciao-5',
        nome: 'Último Ensinamento',
        tipoAcao: 'Especial',
        custoPM: 5,
        alcance: '8m',
        testeAcerto: '1d20 + Sabedoria',
        danoEfeito: '4d10 + Sabedoria (ignora resistências)',
        descricao: 'Canaliza todo o peso de sua jornada em um único momento magistral: pode converter uma falha crítica aliada em crítico, ou desferir um golpe fulminante que perfura qualquer defesa.',
        origemOuClasse: 'Ancião'
      }
    ]
  }
];
