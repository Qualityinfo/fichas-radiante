import { RpgClass } from '../types/rpg';

export const SYSTEM_CLASSES: RpgClass[] = [
  {
    id: 'cavaleiro',
    nome: 'Cavaleiro',
    funcao: 'Combatente',
    identidade: 'ATACAR → DEFENDER → MOVIMENTAR → CONTRA-ATACAR → FINALIZAR.',
    atributoCentral: 'Força e Constituição',
    pontosPericiaIniciais: 5,
    periciasDisponiveis: ['luta', 'atletismo', 'fortitude', 'reflexos', 'intimidacao', 'percepcao', 'sobrevivencia', 'vontade'],
    periciasPrincipais: ['luta', 'atletismo', 'fortitude', 'resistencia', 'intimidacao'],
    pvInicial: 16,
    pvPorNivel: 7,
    pmInicial: 5,
    pmPorNivel: 2,
    perfilPvPm: '★★★★ PV / ★★ PM',
    mecanicaExclusiva: {
      nome: 'Pontos de Maestria',
      rotulo: 'Maestria',
      limite: 5,
      descricao: 'Representa a disciplina marcial e o domínio do ferrão. Utilizado para potencializar manobras pesadas e posturas inquebráveis.'
    },
    fraquezasNaturais: 'Menos flexibilidade mágica; mobilidade média; vulnerável a controle mental se não investir em Vontade.',
    habilidades: [
      {
        id: 'cav-1',
        nome: 'Golpe Básico',
        tipoAcao: 'Ação',
        custoPM: 0,
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Dano da Arma + Força',
        descricao: 'Golpe padrão disciplinado com a lâmina ou martelo.',
        origemOuClasse: 'Cavaleiro'
      },
      {
        id: 'cav-2',
        nome: 'Corte Rápido',
        tipoAcao: 'Ação',
        custoPM: 0,
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Dano da Arma + Força',
        descricao: 'Pode ser usado logo após um movimento compatível sem penalidades.',
        origemOuClasse: 'Cavaleiro'
      },
      {
        id: 'cav-3',
        nome: 'Golpe Pesado',
        tipoAcao: 'Ação',
        custoPM: 1,
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Dano da Arma + Força + 1d6 (alvo Desequilibrado/Atordoado sofre +1d6 extra)',
        descricao: 'Impacto bruto com a lâmina pesada.',
        origemOuClasse: 'Cavaleiro'
      },
      {
        id: 'cav-4',
        nome: 'Corte Ascendente',
        tipoAcao: 'Ação',
        custoPM: 0,
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Dano da Arma + Força',
        descricao: 'Ataque em arco para cima; pode atingir alvos voadores ou acima do Cavaleiro.',
        origemOuClasse: 'Cavaleiro'
      },
      {
        id: 'cav-5',
        nome: 'Corte Descendente',
        tipoAcao: 'Ação',
        custoPM: 0,
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Dano da Arma + Força (+1d6 se usado após Salto ou queda)',
        descricao: 'Enterra a lâmina de cima para baixo com o peso do corpo.',
        origemOuClasse: 'Cavaleiro'
      },
      {
        id: 'cav-6',
        nome: 'Corte Lateral',
        tipoAcao: 'Ação',
        custoPM: 0,
        testeAcerto: '1d20 + Luta contra cada alvo',
        danoEfeito: 'Dano da Arma + Força',
        descricao: 'Varredura ampla que pode atingir criaturas próximas no arco do golpe.',
        origemOuClasse: 'Cavaleiro'
      },
      {
        id: 'cav-7',
        nome: 'Golpe Ciclone',
        tipoAcao: 'Ação',
        custoPM: 2,
        testeAcerto: '1d20 + Luta contra cada alvo adjacente',
        danoEfeito: 'Dano da Arma + Força',
        descricao: 'Gira 360 graus como um turbilhão atingindo todos os inimigos adjacentes.',
        origemOuClasse: 'Cavaleiro'
      },
      {
        id: 'cav-8',
        nome: 'Investida',
        tipoAcao: 'Movimento',
        custoPM: 0,
        descricao: 'Move até 4m em linha reta. Após o movimento, pode usar um ataque compatível.',
        origemOuClasse: 'Cavaleiro'
      },
      {
        id: 'cav-9',
        nome: 'Recuo Tático',
        tipoAcao: 'Movimento',
        custoPM: 0,
        descricao: 'Move até 3m para longe de um oponente mantendo a guarda erguida.',
        origemOuClasse: 'Cavaleiro'
      },
      {
        id: 'cav-10',
        nome: 'Esquiva',
        tipoAcao: 'Reação',
        custoPM: 0,
        descricao: 'Faz um teste apropriado de Acrobacia ou Reflexos para evitar o ataque recebido.',
        origemOuClasse: 'Cavaleiro'
      },
      {
        id: 'cav-11',
        nome: 'Guarda',
        tipoAcao: 'Ação',
        custoPM: 0,
        descricao: 'Recebe +2 Defesa até o início do próximo turno. Habilita a reação Contra-Golpe.',
        origemOuClasse: 'Cavaleiro'
      },
      {
        id: 'cav-12',
        nome: 'Contra-Golpe',
        tipoAcao: 'Reação',
        custoPM: 1,
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Dano da Arma + Força',
        descricao: 'Condição: estar em Guarda e o inimigo errar o ataque contra você.',
        origemOuClasse: 'Cavaleiro'
      },
      {
        id: 'cav-13',
        nome: 'Quebra-Guarda',
        tipoAcao: 'Ação',
        custoPM: 1,
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Dano da Arma + Força',
        descricao: 'Se acertar, reduz a Defesa do alvo em 2 até o seu próximo turno ou aplica Desequilibrado.',
        origemOuClasse: 'Cavaleiro'
      },
      {
        id: 'cav-14',
        nome: 'Golpe Demolidor',
        tipoAcao: 'Ação',
        custoPM: 3,
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Dano da Arma + Força + 2d8',
        descricao: 'Impacto titânico com a lâmina. Movimento reduzido até o próximo turno.',
        origemOuClasse: 'Cavaleiro'
      },
      {
        id: 'cav-15',
        nome: 'Salto',
        tipoAcao: 'Movimento',
        custoPM: 0,
        descricao: 'Realiza um salto compatível com seu deslocamento. Pode combinar com ataques aéreos.',
        origemOuClasse: 'Cavaleiro'
      },
      {
        id: 'cav-16',
        nome: 'Ataque Descendente Carregado',
        tipoAcao: 'Ação',
        custoPM: 1,
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Dano da Arma + Força + 1d8',
        descricao: 'Requer Salto ou posição elevada sobre o alvo.',
        origemOuClasse: 'Cavaleiro'
      },
      {
        id: 'cav-17',
        nome: 'Empurrão com Escudo/Lâmina',
        tipoAcao: 'Ação',
        custoPM: 0,
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Dano da Arma + Força (empurra 2m)',
        descricao: 'Se acertar, empurra o alvo até 2m se ele puder ser deslocado.',
        origemOuClasse: 'Cavaleiro'
      },
      {
        id: 'cav-18',
        nome: 'Aparar',
        tipoAcao: 'Reação',
        custoPM: 1,
        testeAcerto: '1d20 + Luta contra ataque',
        descricao: 'Sucesso reduz ou anula o dano; sucesso elevado pode permitir Contra-Golpe.',
        origemOuClasse: 'Cavaleiro'
      },
      {
        id: 'cav-19',
        nome: 'Grande Corte',
        tipoAcao: 'Preparação',
        custoPM: 2,
        duracao: 'Até o próximo turno',
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Dano da Arma + Força + 2d8',
        descricao: 'Carrega o ferrão até liberar um golpe mortal. Sofrer dano durante o carregamento pode interromper.',
        origemOuClasse: 'Cavaleiro'
      },
      {
        id: 'cav-20',
        nome: 'Sequência do Cavaleiro',
        tipoAcao: 'Especial',
        custoPM: 2,
        descricao: 'Combina até 3 habilidades compatíveis, respeitando ações, movimentos, reações e condições de cada uma.',
        origemOuClasse: 'Cavaleiro'
      }
    ]
  },
  {
    id: 'duelista',
    nome: 'Duelista',
    funcao: 'Combatente veloz',
    identidade: 'VELOCIDADE → ATAQUE → MOVIMENTO → ESQUIVA → NOVO ATAQUE.',
    atributoCentral: 'Destreza',
    pontosPericiaIniciais: 6,
    periciasDisponiveis: ['luta', 'reflexos', 'acrobacia', 'atletismo', 'furtividade', 'percepcao', 'iniciativa', 'pontaria'],
    periciasPrincipais: ['luta', 'acrobacia', 'pontaria', 'percepcao', 'resistencia'],
    pvInicial: 14,
    pvPorNivel: 7,
    pmInicial: 6,
    pmPorNivel: 3,
    perfilPvPm: '★★★★ PV / ★★★ PM',
    mecanicaExclusiva: {
      nome: 'Reserva de Ímpeto',
      rotulo: 'Ímpeto',
      limite: 5,
      descricao: 'Reserva de 0 a 5. Ganha 1 Ímpeto ao acertar ataque com habilidade de classe ou evitar ataque. Máximo 2 por turno. Gasto em técnicas especiais.'
    },
    fraquezasNaturais: 'Pouca defesa convencional; depende de esquivas e espaço de manobra; perde ímpeto se atordoado.',
    habilidades: [
      {
        id: 'due-1',
        nome: 'Golpe Rápido',
        tipoAcao: 'Ação',
        custoPM: 0,
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Dano da Arma + Destreza (Gera 1 Ímpeto ao acertar)',
        descricao: 'Estocada ou corte relâmpago que alimenta sua reserva de Ímpeto.',
        origemOuClasse: 'Duelista'
      },
      {
        id: 'due-2',
        nome: 'Corte Duplo',
        tipoAcao: 'Ação',
        custoPM: 2,
        testeAcerto: '1d20 + Luta (2 ataques)',
        danoEfeito: 'Dano da Arma + Destreza (cada)',
        descricao: 'Realiza 2 ataques consecutivos. O segundo só ocorre se o primeiro acertar.',
        origemOuClasse: 'Duelista'
      },
      {
        id: 'due-3',
        nome: 'Corte Triplo',
        tipoAcao: 'Ação',
        custoPM: 3,
        testeAcerto: '1d20 + Luta (até 3 ataques)',
        danoEfeito: 'Dano da Arma + Destreza (cada)',
        descricao: 'Realiza até 3 golpes seguidos. O próximo exige acerto do anterior.',
        origemOuClasse: 'Duelista'
      },
      {
        id: 'due-4',
        nome: 'Estocada',
        tipoAcao: 'Ação',
        custoPM: 0,
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Dano da Arma + Destreza (Alcance ligeiramente maior)',
        descricao: 'Projeta a ponta fina da lâmina buscando frestas na carapaça.',
        origemOuClasse: 'Duelista'
      },
      {
        id: 'due-5',
        nome: 'Corte Ascendente',
        tipoAcao: 'Ação',
        custoPM: 0,
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Dano da Arma + Destreza',
        descricao: 'Pode iniciar sequência aérea.',
        origemOuClasse: 'Duelista'
      },
      {
        id: 'due-6',
        nome: 'Corte Descendente',
        tipoAcao: 'Ação',
        custoPM: 0,
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Dano da Arma + Destreza + 1d6 após salto/queda',
        descricao: 'Golpe aéreo caindo sobre o alvo.',
        origemOuClasse: 'Duelista'
      },
      {
        id: 'due-7',
        nome: 'Passo Rápido',
        tipoAcao: 'Movimento',
        custoPM: 0,
        descricao: 'Move até 3m com leveza sem quebrar o ritmo de golpes.',
        origemOuClasse: 'Duelista'
      },
      {
        id: 'due-8',
        nome: 'Esquiva Relâmpago',
        tipoAcao: 'Reação',
        custoPM: 0,
        descricao: 'Ao evitar com sucesso um ataque, gera 1 Ímpeto imediatamente.',
        origemOuClasse: 'Duelista'
      },
      {
        id: 'due-9',
        nome: 'Salto Ágil',
        tipoAcao: 'Movimento',
        custoPM: 0,
        descricao: 'Realiza salto acrobático podendo emendar em ataque aéreo.',
        origemOuClasse: 'Duelista'
      },
      {
        id: 'due-10',
        nome: 'Investida do Duelista',
        tipoAcao: 'Movimento',
        custoPM: 0,
        descricao: 'Move até 5m. Pode atacar ao terminar próximo do alvo.',
        origemOuClasse: 'Duelista'
      },
      {
        id: 'due-11',
        nome: 'Recuo Rápido',
        tipoAcao: 'Movimento',
        custoPM: 0,
        descricao: 'Move até 4m para longe sem provocar ataques de oportunidade.',
        origemOuClasse: 'Duelista'
      },
      {
        id: 'due-12',
        nome: 'Corte em Movimento',
        tipoAcao: 'Especial',
        custoPM: 1,
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Dano da Arma + Destreza (Gera 1 Ímpeto ao acertar)',
        descricao: 'Move até 3m em direção ao alvo e desfere o golpe instantaneamente.',
        origemOuClasse: 'Duelista'
      },
      {
        id: 'due-13',
        nome: 'Dança das Lâminas',
        tipoAcao: 'Especial',
        custoPM: 2,
        descricao: 'Até 3 ataques; após cada ataque pode mover 1m. A sequência termina quando errar.',
        origemOuClasse: 'Duelista'
      },
      {
        id: 'due-14',
        nome: 'Passagem Cortante',
        tipoAcao: 'Movimento',
        custoPM: 1,
        danoEfeito: 'Dano da Arma + Destreza',
        descricao: 'Move-se através do oponente e surge nas costas causando dano em linha.',
        origemOuClasse: 'Duelista'
      },
      {
        id: 'due-15',
        nome: 'Contra-Ataque Ágil',
        tipoAcao: 'Reação',
        custoPM: 0,
        custoRecurso: '1 Ímpeto',
        descricao: 'Quando um inimigo errar um ataque contra você, gasta 1 Ímpeto e realiza imediatamente 1 ataque.',
        origemOuClasse: 'Duelista'
      },
      {
        id: 'due-16',
        nome: 'Reflexo Perfeito',
        tipoAcao: 'Especial',
        custoPM: 2,
        duracao: 'Até o próximo turno',
        descricao: 'Recebe +2 Vantagem em testes para esquivar; ao evitar com sucesso gera 1 Ímpeto.',
        origemOuClasse: 'Duelista'
      },
      {
        id: 'due-17',
        nome: 'Sequência Mortal',
        tipoAcao: 'Especial',
        custoPM: 0,
        custoRecurso: '2 Ímpetos',
        descricao: 'Gasta 2 Ímpetos: Realiza Ataque → Movimento → Ataque.',
        origemOuClasse: 'Duelista'
      },
      {
        id: 'due-18',
        nome: 'Dança Aérea',
        tipoAcao: 'Especial',
        custoPM: 2,
        descricao: 'Realiza até 3 ataques aéreos consecutivos enquanto conseguir manobrar no ar.',
        origemOuClasse: 'Duelista'
      },
      {
        id: 'due-19',
        nome: 'Tempestade de Lâminas',
        tipoAcao: 'Especial',
        custoPM: 2,
        custoRecurso: '3 Ímpetos',
        descricao: 'Gasta 3 Ímpetos + 2 PM: Até 4 ataques seguidos; após cada golpe pode mover 1m.',
        origemOuClasse: 'Duelista'
      },
      {
        id: 'due-20',
        nome: 'Dança do Duelista',
        tipoAcao: 'Especial',
        custoPM: 3,
        custoRecurso: '3 Ímpetos',
        descricao: 'Combina até 4 habilidades compatíveis de movimento e ataque com elegância fatal.',
        origemOuClasse: 'Duelista'
      }
    ]
  },
  {
    id: 'domador',
    nome: 'Domador',
    funcao: 'Invocador',
    identidade: 'DOMAR → COMANDAR → POSICIONAR → COORDENAR → PROTEGER → ATACAR.',
    atributoCentral: 'Carisma',
    pontosPericiaIniciais: 5,
    periciasDisponiveis: ['adestramento', 'carisma', 'persuasao', 'intuicao', 'percepcao', 'sobrevivencia', 'medicina', 'furtividade'],
    periciasPrincipais: ['domesticacao', 'percepcao', 'sobrevivencia', 'intuicao', 'diplomacia'],
    pvInicial: 13,
    pvPorNivel: 6,
    pmInicial: 8,
    pmPorNivel: 3,
    perfilPvPm: '★★★ PV / ★★★★ PM',
    mecanicaExclusiva: {
      nome: 'Vínculo com Fera',
      rotulo: 'Vínculo',
      limite: 1,
      descricao: 'Vínculo com 1 criatura irracional companheira principal. Testes de doma usam Carisma com +2 Vantagem contra feras com 50% ou menos dos PV.'
    },
    habilidades: [
      {
        id: 'dom-1',
        nome: 'Comando Básico',
        tipoAcao: 'Ação',
        custoPM: 0,
        descricao: 'A fera realiza 1 ação compatível com o comando.',
        origemOuClasse: 'Domador'
      },
      {
        id: 'dom-2',
        nome: 'Ataque Coordenado',
        tipoAcao: 'Ação',
        custoPM: 0,
        descricao: 'O Domador ataca; se acertar, a fera realiza 1 ataque básico contra o mesmo alvo.',
        origemOuClasse: 'Domador'
      },
      {
        id: 'dom-3',
        nome: 'Doma de Criatura',
        tipoAcao: 'Especial',
        custoPM: 0,
        testeAcerto: '1d20 + Carisma (+2 Vantagem se alvo <= 50% PV)',
        descricao: 'Tenta pacificar e domar uma besta irracional ferida.',
        origemOuClasse: 'Domador'
      },
      {
        id: 'dom-4',
        nome: 'Chamar Companheiro',
        tipoAcao: 'Movimento',
        custoPM: 0,
        descricao: 'A criatura move-se até seu deslocamento normal em direção ao Domador.',
        origemOuClasse: 'Domador'
      },
      {
        id: 'dom-5',
        nome: 'Proteção Animal',
        tipoAcao: 'Reação',
        custoPM: 1,
        alcance: '3m',
        descricao: 'Quando o Domador for atingido, a fera reduz o dano sofrido em 1d6 + CON da criatura.',
        origemOuClasse: 'Domador'
      },
      {
        id: 'dom-6',
        nome: 'Ataque de Caçada',
        tipoAcao: 'Ação',
        custoPM: 1,
        duracao: '2 turnos',
        descricao: 'A criatura recebe +2 Vantagem no acerto e para perseguir o alvo escolhido.',
        origemOuClasse: 'Domador'
      },
      {
        id: 'dom-7',
        nome: 'Fúria do Companheiro',
        tipoAcao: 'Ação',
        custoPM: 1,
        duracao: '2 turnos',
        descricao: 'Ataques da criatura causam +1d6 de dano.',
        origemOuClasse: 'Domador'
      },
      {
        id: 'dom-8',
        nome: 'Recuar!',
        tipoAcao: 'Ação',
        custoPM: 0,
        descricao: 'Criatura realiza movimento imediato; ganha +2 Vantagem para escapar.',
        origemOuClasse: 'Domador'
      },
      {
        id: 'dom-9',
        nome: 'Distração',
        tipoAcao: 'Ação',
        custoPM: 1,
        alcance: '3m',
        descricao: 'Inimigo recebe -2 Vantagem em ataques contra o Domador enquanto a criatura o pressionar.',
        origemOuClasse: 'Domador'
      },
      {
        id: 'dom-10',
        nome: 'Caçada em Grupo',
        tipoAcao: 'Ação',
        custoPM: 2,
        duracao: '2 turnos',
        descricao: 'Se Domador e criatura cercarem o mesmo alvo, ambos recebem +2 Vantagem no Acerto.',
        origemOuClasse: 'Domador'
      },
      {
        id: 'dom-11',
        nome: 'Comando Preciso',
        tipoAcao: 'Ação',
        custoPM: 1,
        descricao: 'A criatura realiza Movimento + 1 ação básica como parte do comando.',
        origemOuClasse: 'Domador'
      },
      {
        id: 'dom-12',
        nome: 'Instinto de Sobrevivência',
        tipoAcao: 'Reação',
        custoPM: 1,
        descricao: 'Quando alvo de ataque, fera recebe +2 Vantagem na Defesa; se evitar, pode mover 1m.',
        origemOuClasse: 'Domador'
      },
      {
        id: 'dom-13',
        nome: 'Companheiro Resistente',
        tipoAcao: 'Especial',
        custoPM: 2,
        duracao: '3 turnos',
        descricao: 'Criatura recebe +2 Vantagem em testes de resistência física e +2 Defesa.',
        origemOuClasse: 'Domador'
      },
      {
        id: 'dom-14',
        nome: 'Ataque Surpresa da Fera',
        tipoAcao: 'Ação',
        custoPM: 2,
        descricao: 'Se oculta, próximo ataque da fera recebe +3 Vantagem, +1d6 dano e aplica Desequilibrado.',
        origemOuClasse: 'Domador'
      },
      {
        id: 'dom-15',
        nome: 'Vínculo Profundo',
        tipoAcao: 'Especial',
        custoPM: 2,
        duracao: '3 turnos',
        descricao: 'Ambos recebem +2 Vantagem em Percepção e contra separação; Domador recebe +2 em Comandos.',
        origemOuClasse: 'Domador'
      },
      {
        id: 'dom-16',
        nome: 'Proteja-o!',
        tipoAcao: 'Reação',
        custoPM: 2,
        alcance: '3m',
        descricao: 'Fera intercepta golpe contra aliado a até 3m tomando o ataque para si.',
        origemOuClasse: 'Domador'
      },
      {
        id: 'dom-17',
        nome: 'Investida do Companheiro',
        tipoAcao: 'Ação',
        custoPM: 2,
        descricao: 'Fera move-se em linha reta; após 3m ganha +2 Vantagem, +1d8 dano e aplica Desequilibrado.',
        origemOuClasse: 'Domador'
      },
      {
        id: 'dom-18',
        nome: 'Mestre da Doma',
        tipoAcao: 'Passiva',
        custoPM: 0,
        descricao: '+3 Vantagem em Doma (+5 total se a fera estiver com 50% ou menos de PV).',
        origemOuClasse: 'Domador'
      },
      {
        id: 'dom-19',
        nome: 'Ordem Absoluta',
        tipoAcao: 'Ação',
        custoPM: 3,
        descricao: 'Criatura realiza imediatamente 1 ação especial própria sem penalidade.',
        origemOuClasse: 'Domador'
      },
      {
        id: 'dom-20',
        nome: 'União entre Mestre e Fera',
        tipoAcao: 'Especial',
        custoPM: 4,
        duracao: '3 turnos',
        descricao: 'Ambos recebem +2 Vantagem no Acerto, +2 Defesa e +2 Vantagem em resistência.',
        origemOuClasse: 'Domador'
      }
    ]
  },
  {
    id: 'ladino',
    nome: 'Ladino',
    funcao: 'Dano explosivo',
    identidade: 'ESCONDER → POSICIONAR → EMBOSCAR → CAUSAR DANO → RECUAR → ESCONDER.',
    atributoCentral: 'Destreza',
    pontosPericiaIniciais: 6,
    periciasDisponiveis: ['furtividade', 'acrobacia', 'luta', 'reflexos', 'pontaria', 'prestidigitacao', 'investigacao', 'percepcao', 'enganacao', 'intimidacao'],
    periciasPrincipais: ['furtividade', 'acrobacia', 'prestidigitacao', 'luta', 'percepcao'],
    pvInicial: 10,
    pvPorNivel: 5,
    pmInicial: 7,
    pmPorNivel: 3,
    perfilPvPm: '★★ PV / ★★★★ PM',
    mecanicaExclusiva: {
      nome: 'Reserva de Oportunidades',
      rotulo: 'Oportunidade',
      limite: 3,
      descricao: 'Reserva máxima de 3 Oportunidades. Geradas atacando das sombras ou flanqueando alvos desatentos. Gastas em execuções letais.'
    },
    fraquezasNaturais: 'Canhão de vidro: baixa defesa e vida; deve evitar combate frontal prolongado a todo custo.',
    habilidades: [
      {
        id: 'lad-1',
        nome: 'Golpe Preciso',
        tipoAcao: 'Ação',
        custoPM: 0,
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Dano da Arma + Destreza',
        descricao: 'Se atacar escondido, gera 1 Oportunidade.',
        origemOuClasse: 'Ladino'
      },
      {
        id: 'lad-2',
        nome: 'Ataque Furtivo',
        tipoAcao: 'Ação',
        custoPM: 1,
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Arma + Destreza + 2d6',
        descricao: 'Exige estar escondido/invisível ou com alvo incapaz de perceber.',
        origemOuClasse: 'Ladino'
      },
      {
        id: 'lad-3',
        nome: 'Estocada Oculta',
        tipoAcao: 'Ação',
        custoPM: 0,
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Arma + Destreza',
        descricao: 'Se o alvo não percebeu o Ladino, gera 1 Oportunidade.',
        origemOuClasse: 'Ladino'
      },
      {
        id: 'lad-4',
        nome: 'Corte Baixo',
        tipoAcao: 'Ação',
        custoPM: 1,
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Arma + Destreza',
        descricao: 'Reduz o deslocamento do alvo pela metade até o início do seu próximo turno.',
        origemOuClasse: 'Ladino'
      },
      {
        id: 'lad-5',
        nome: 'Golpe nas Costas',
        tipoAcao: 'Ação',
        custoPM: 0,
        custoRecurso: '1 Oportunidade',
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Arma + Destreza + 2d8',
        descricao: 'Alvo deve estar vulnerável ou ameaçado por aliado.',
        origemOuClasse: 'Ladino'
      },
      {
        id: 'lad-6',
        nome: 'Passo Sombrio',
        tipoAcao: 'Movimento',
        custoPM: 0,
        descricao: 'Move até 4m. Se terminar em cobertura/ocultação, +2 Vantagem na próxima Furtividade.',
        origemOuClasse: 'Ladino'
      },
      {
        id: 'lad-7',
        nome: 'Desaparecer',
        tipoAcao: 'Ação',
        custoPM: 1,
        testeAcerto: '1d20 + Furtividade',
        descricao: 'Com cobertura ou penumbra adequada, esconde-se em pleno combate, tornando-se Oculto.',
        origemOuClasse: 'Ladino'
      },
      {
        id: 'lad-8',
        nome: 'Esquiva Suja',
        tipoAcao: 'Reação',
        custoPM: 0,
        testeAcerto: '1d20 + Destreza',
        descricao: 'Evita ataque traiçoeiro e move 1m para fora do arco de dano.',
        origemOuClasse: 'Ladino'
      },
      {
        id: 'lad-9',
        nome: 'Recuo Sombrio',
        tipoAcao: 'Movimento',
        custoPM: 1,
        descricao: 'Após acertar um ataque, move até 4m sem provocar ataques de oportunidade.',
        origemOuClasse: 'Ladino'
      },
      {
        id: 'lad-10',
        nome: 'Armadilha Simples',
        tipoAcao: 'Ação',
        custoPM: 1,
        duracao: '1 turno de preparação',
        descricao: 'Instala arame ou espinho no piso para atrasar ou ferir quem passar.',
        origemOuClasse: 'Ladino'
      },
      {
        id: 'lad-11',
        nome: 'Veneno na Lâmina',
        tipoAcao: 'Ação',
        custoPM: 1,
        descricao: 'Banha a ponta do ferrão com peçonha. Próximo ataque que causar dano aplica o veneno.',
        origemOuClasse: 'Ladino'
      },
      {
        id: 'lad-12',
        nome: 'Golpe Debilitante',
        tipoAcao: 'Ação',
        custoPM: 2,
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Arma + Destreza (Alvo sofre -2 Vantagem no próximo ataque)',
        descricao: 'Corta tendões vitais do adversário.',
        origemOuClasse: 'Ladino'
      },
      {
        id: 'lad-13',
        nome: 'Finta',
        tipoAcao: 'Ação',
        custoPM: 1,
        descricao: 'Engana a guarda inimiga: próximo ataque recebe +2 Vantagem no acerto (se acertar, gera 1 Oportunidade).',
        origemOuClasse: 'Ladino'
      },
      {
        id: 'lad-14',
        nome: 'Ataque de Oportunidade',
        tipoAcao: 'Reação',
        custoPM: 0,
        custoRecurso: '1 Oportunidade',
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Arma + Destreza',
        descricao: 'Quando inimigo próximo errar ou ficar Desequilibrado, ataca de imediato.',
        origemOuClasse: 'Ladino'
      },
      {
        id: 'lad-15',
        nome: 'Sombra do Caçador',
        tipoAcao: 'Especial',
        custoPM: 1,
        duracao: '3 turnos',
        descricao: '+2 Vantagem em Furtividade contra o alvo; ataque oculto gera 1 Oportunidade.',
        origemOuClasse: 'Ladino'
      },
      {
        id: 'lad-16',
        nome: 'Ataque Mortal',
        tipoAcao: 'Ação',
        custoPM: 2,
        custoRecurso: '2 Oportunidades',
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Arma + Destreza + 3d8',
        descricao: 'Requer alvo vulnerável ou distraído.',
        origemOuClasse: 'Ladino'
      },
      {
        id: 'lad-17',
        nome: 'Fuga Perfeita',
        tipoAcao: 'Movimento',
        custoPM: 2,
        descricao: 'Move até 6m sem provocar oportunidade e entra em Furtividade se houver cobertura.',
        origemOuClasse: 'Ladino'
      },
      {
        id: 'lad-18',
        nome: 'Mestre das Sombras',
        tipoAcao: 'Especial',
        custoPM: 2,
        duracao: '2 turnos',
        descricao: 'Em cobertura: +3 Vantagem Furtividade; pode esconder-se em combate; primeiro ataque +2 Vantagem.',
        origemOuClasse: 'Ladino'
      },
      {
        id: 'lad-19',
        nome: 'Execução',
        tipoAcao: 'Ação',
        custoPM: 3,
        custoRecurso: '3 Oportunidades',
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Arma + Destreza + 4d8 (se abater, move 3m)',
        descricao: 'Corte cirúrgico em órgãos vitais em alvo com metade ou menos da vida.',
        origemOuClasse: 'Ladino'
      },
      {
        id: 'lad-20',
        nome: 'Desaparecimento Absoluto',
        tipoAcao: 'Especial',
        custoPM: 3,
        descricao: 'Teste Furtividade com +5 Vantagem. Invisível até atacar; próximo golpe ganha benefícios de Ataque Furtivo e gera 1 Oportunidade.',
        origemOuClasse: 'Ladino'
      }
    ]
  },
  {
    id: 'defensor',
    nome: 'Defensor',
    funcao: 'Tanque/suporte',
    identidade: 'PROTEGER → RECEBER ATAQUE → RESISTIR → CONTRA-ATACAR → PROTEGER NOVAMENTE.',
    atributoCentral: 'Constituição e Força',
    pontosPericiaIniciais: 5,
    periciasDisponiveis: ['fortitude', 'luta', 'atletismo', 'intimidacao', 'percepcao', 'vontade', 'medicina', 'protecao', 'reflexos'],
    periciasPrincipais: ['luta', 'fortitude', 'resistencia', 'atletismo', 'intimidacao'],
    pvInicial: 18,
    pvPorNivel: 8,
    pmInicial: 4,
    pmPorNivel: 2,
    perfilPvPm: '★★★★★ PV / ★ PM',
    mecanicaExclusiva: {
      nome: 'Postura de Guarda',
      rotulo: 'Guarda',
      limite: 5,
      descricao: 'Proteção de aliados e objetivos. Troca velocidade por carapaça inexpugnável e contra-ataques que punem os agressores.'
    },
    fraquezasNaturais: 'Deliberadamente lento; menor mobilidade; dependente da formação dos aliados.',
    habilidades: [
      {
        id: 'def-1',
        nome: 'Golpe Defensivo',
        tipoAcao: 'Ação',
        custoPM: 0,
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Arma + Força',
        descricao: 'Após o ataque, pode permanecer imediatamente em postura defensiva.',
        origemOuClasse: 'Defensor'
      },
      {
        id: 'def-2',
        nome: 'Guarda de Ferro',
        tipoAcao: 'Ação',
        custoPM: 0,
        duracao: 'Até o próximo turno',
        descricao: '+2 Defesa; deslocamento é reduzido à metade.',
        origemOuClasse: 'Defensor'
      },
      {
        id: 'def-3',
        nome: 'Proteção de Aliado',
        tipoAcao: 'Reação',
        custoPM: 0,
        descricao: 'Quando aliado adjacente for atacado, o Defensor se torna o alvo do golpe.',
        origemOuClasse: 'Defensor'
      },
      {
        id: 'def-4',
        nome: 'Aparar com Carapaça',
        tipoAcao: 'Reação',
        custoPM: 1,
        testeAcerto: '1d20 + Luta vs Ataque',
        descricao: 'Sucesso reduz ou anula completamente o dano físico.',
        origemOuClasse: 'Defensor'
      },
      {
        id: 'def-5',
        nome: 'Contra-Ataque do Defensor',
        tipoAcao: 'Reação',
        custoPM: 1,
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Arma + Força',
        descricao: 'Após evitar ou bloquear um golpe, ataca o agressor de imediato.',
        origemOuClasse: 'Defensor'
      },
      {
        id: 'def-6',
        nome: 'Muralha Viva',
        tipoAcao: 'Especial',
        custoPM: 2,
        duracao: '2 turnos',
        descricao: 'Aliados adjacentes recebem +2 Defesa contra ataques que venham do lado protegido.',
        origemOuClasse: 'Defensor'
      },
      {
        id: 'def-7',
        nome: 'Interceptar',
        tipoAcao: 'Reação',
        custoPM: 1,
        alcance: '4m',
        descricao: 'Move até 3m e interpõe o próprio corpo tornando-se alvo do ataque.',
        origemOuClasse: 'Defensor'
      },
      {
        id: 'def-8',
        nome: 'Empurrão Defensivo',
        tipoAcao: 'Ação',
        custoPM: 0,
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Arma + Força (empurra 2m)',
        descricao: 'Abre espaço com o peso da carapaça.',
        origemOuClasse: 'Defensor'
      },
      {
        id: 'def-9',
        nome: 'Provocação Ruidosa',
        tipoAcao: 'Ação',
        custoPM: 1,
        alcance: '6m',
        descricao: 'Alvo sofre -2 Vantagem em ataques contra qualquer criatura que não seja o Defensor.',
        origemOuClasse: 'Defensor'
      },
      {
        id: 'def-10',
        nome: 'Postura Inabalável',
        tipoAcao: 'Especial',
        custoPM: 1,
        duracao: '2 turnos',
        descricao: '+2 Vantagem contra empurrão, queda e deslocamento forçado.',
        origemOuClasse: 'Defensor'
      },
      {
        id: 'def-11',
        nome: 'Escudo do Companheiro',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: '3m',
        duracao: '2 turnos',
        descricao: 'Aliado escolhido recebe +2 Defesa enquanto estiver no alcance.',
        origemOuClasse: 'Defensor'
      },
      {
        id: 'def-12',
        nome: 'Retaliação',
        tipoAcao: 'Especial',
        custoPM: 2,
        descricao: 'Se sofrer dano corpo a corpo, próximo golpe contra o agressor causa +2d6 de dano.',
        origemOuClasse: 'Defensor'
      },
      {
        id: 'def-13',
        nome: 'Golpe de Contenção',
        tipoAcao: 'Ação',
        custoPM: 1,
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Arma + Força (aplica Contido ou reduz deslocamento à metade)',
        descricao: 'Prende o oponente sob seu peso ou escudo.',
        origemOuClasse: 'Defensor'
      },
      {
        id: 'def-14',
        nome: 'Defesa Compartilhada',
        tipoAcao: 'Especial',
        custoPM: 3,
        alcance: '4m',
        duracao: '2 turnos',
        descricao: 'Todos os aliados no alcance recebem +1 Defesa.',
        origemOuClasse: 'Defensor'
      },
      {
        id: 'def-15',
        nome: 'Investida de Proteção',
        tipoAcao: 'Movimento',
        custoPM: 1,
        descricao: 'Move até 5m direto para um aliado em perigo e usa Proteção de imediato.',
        origemOuClasse: 'Defensor'
      },
      {
        id: 'def-16',
        nome: 'Grande Aparada',
        tipoAcao: 'Reação',
        custoPM: 2,
        testeAcerto: '1d20 + Luta',
        descricao: 'Sucesso anula dano. Sucesso elevado permite Contra-Ataque grátis.',
        origemOuClasse: 'Defensor'
      },
      {
        id: 'def-17',
        nome: 'Golpe de Retorno',
        tipoAcao: 'Ação',
        custoPM: 1,
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Arma + Força + 2d6 (se sofreu dano desde o último turno)',
        descricao: 'Converte a dor recebida em ímpeto de revide esmagador.',
        origemOuClasse: 'Defensor'
      },
      {
        id: 'def-18',
        nome: 'Última Defesa',
        tipoAcao: 'Reação',
        custoPM: 3,
        alcance: '3m',
        descricao: 'Quando aliado seria reduzido a 0 PV, redireciona o ataque para si; aliado fica com 1 PV.',
        origemOuClasse: 'Defensor'
      },
      {
        id: 'def-19',
        nome: 'Muralha Absoluta',
        tipoAcao: 'Especial',
        custoPM: 3,
        duracao: '1 turno',
        descricao: '+4 Defesa, +2 Vantagem em resistência física, imune a deslocamento forçado, Proteção sem custo. Movimento torna-se 0.',
        origemOuClasse: 'Defensor'
      },
      {
        id: 'def-20',
        nome: 'Contra-Ataque Supremo',
        tipoAcao: 'Preparação',
        custoPM: 3,
        duracao: 'Até o próximo turno',
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Arma + Força + 2d8',
        descricao: 'Se inimigo errar ataque contra você ou aliado protegido, desfere punição devastadora.',
        origemOuClasse: 'Defensor'
      }
    ]
  },
  {
    id: 'lanceiro',
    nome: 'Lanceiro',
    funcao: 'Combatente móvel',
    identidade: 'MOVIMENTO → ALCANCE → ATAQUE → REPOSICIONAMENTO → MOBILIDADE.',
    atributoCentral: 'Destreza',
    pontosPericiaIniciais: 5,
    periciasDisponiveis: ['luta', 'pontaria', 'acrobacia', 'atletismo', 'reflexos', 'percepcao', 'furtividade', 'iniciativa'],
    periciasPrincipais: ['luta', 'acrobacia', 'pontaria', 'atletismo', 'percepcao'],
    pvInicial: 13,
    pvPorNivel: 6,
    pmInicial: 6,
    pmPorNivel: 3,
    perfilPvPm: '★★★ PV / ★★★ PM',
    mecanicaExclusiva: {
      nome: 'Controle de Distância',
      rotulo: 'Distância',
      limite: 3,
      descricao: 'Após um ataque elegível, pode permanecer, recuar 1m ou avançar 1m sem provocar ataques de oportunidade.'
    },
    poderesExclusivos: [
      { nome: 'Mestre das Armas de Haste', descricao: '+2 Vantagem para usar, manter e reconhecer armas de haste.' },
      { nome: 'Movimento Perfeito', descricao: 'Movimentos da classe ajustam deslocamento em ±1m.' },
      { nome: 'Precisão da Agulha', descricao: '1x/turno com vantagem de posicionamento: +2 Vantagem no Acerto.' },
      { nome: 'Alcance Superior', descricao: 'Arma compatível de haste/agulha recebe +1m de alcance.' },
      { nome: 'Passo Aéreo', descricao: 'No ar, +2 Vantagem em Acrobacia e movimentação aérea.' }
    ],
    fraquezasNaturais: 'Menor absorção de dano que o Cavaleiro; depende do espaçamento do terreno; sofre se imobilizado.',
    habilidades: [
      {
        id: 'lan-1',
        nome: 'Estocada de Agulha',
        tipoAcao: 'Ação',
        custoPM: 0,
        testeAcerto: '1d20 + Luta ou Destreza',
        danoEfeito: 'Dano da Arma + Destreza (Ativa Controle de Distância)',
        descricao: 'Ataque frontal rápido com a ponta da haste.',
        origemOuClasse: 'Lanceiro'
      },
      {
        id: 'lan-2',
        nome: 'Golpe de Haste',
        tipoAcao: 'Ação',
        custoPM: 0,
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Dano da Arma + Força (empurra 1m)',
        descricao: 'Bate com a haste de ferro afastando o oponente.',
        origemOuClasse: 'Lanceiro'
      },
      {
        id: 'lan-3',
        nome: 'Estocada Longa',
        tipoAcao: 'Ação',
        custoPM: 1,
        alcance: '+2m',
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Arma + Destreza + 1d6',
        descricao: 'Estende o alcance atingindo o alvo além de sua área de resposta.',
        origemOuClasse: 'Lanceiro'
      },
      {
        id: 'lan-4',
        nome: 'Investida do Lanceiro',
        tipoAcao: 'Movimento',
        custoPM: 0,
        descricao: 'Move até 5m em linha reta; após 3m ganha +2 Vantagem no Acerto e pode usar Estocada.',
        origemOuClasse: 'Lanceiro'
      },
      {
        id: 'lan-5',
        nome: 'Recuo Ofensivo',
        tipoAcao: 'Ação',
        custoPM: 0,
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Arma + Destreza (recua 2m ao acertar)',
        descricao: 'Fere a presa enquanto salta para trás.',
        origemOuClasse: 'Lanceiro'
      },
      {
        id: 'lan-6',
        nome: 'Ataque Ascendente da Lança',
        tipoAcao: 'Ação',
        custoPM: 0,
        testeAcerto: '1d20 + Luta (+2 Vantagem contra alvos aéreos)',
        danoEfeito: 'Arma + Destreza',
        descricao: 'Corta alvos em pleno voo.',
        origemOuClasse: 'Lanceiro'
      },
      {
        id: 'lan-7',
        nome: 'Ataque Descendente (Pogo)',
        tipoAcao: 'Ação',
        custoPM: 1,
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Arma + Destreza + 1d8',
        descricao: 'Cai sobre o alvo com a ponta da agulha; quica no impacto.',
        origemOuClasse: 'Lanceiro'
      },
      {
        id: 'lan-8',
        nome: 'Salto do Lanceiro',
        tipoAcao: 'Movimento',
        custoPM: 0,
        descricao: 'Salto: 3m vertical ou 4m horizontal, combinando com manobras aéreas.',
        origemOuClasse: 'Lanceiro'
      },
      {
        id: 'lan-9',
        nome: 'Passo da Agulha',
        tipoAcao: 'Movimento',
        custoPM: 0,
        descricao: 'Move 3m; se terminar ao lado ou atrás do inimigo, +2 Vantagem no próximo golpe.',
        origemOuClasse: 'Lanceiro'
      },
      {
        id: 'lan-10',
        nome: 'Perfuração',
        tipoAcao: 'Ação',
        custoPM: 1,
        testeAcerto: '1d20 + Luta (+2 Vantagem contra Guarda/Muralha)',
        danoEfeito: 'Arma + Força + 1d8',
        descricao: 'Fura defesas fechadas e carapaças pesadas.',
        origemOuClasse: 'Lanceiro'
      },
      {
        id: 'lan-11',
        nome: 'Contra-Estocada',
        tipoAcao: 'Reação',
        custoPM: 1,
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Arma + Destreza (alvo -2m deslocamento)',
        descricao: 'Quando criatura entra no seu alcance para atacar, ataca antes dela.',
        origemOuClasse: 'Lanceiro'
      },
      {
        id: 'lan-12',
        nome: 'Giro da Agulha',
        tipoAcao: 'Ação',
        custoPM: 1,
        testeAcerto: '1d20 + Luta contra cada alvo adjacente',
        danoEfeito: 'Arma + Força',
        descricao: 'Gira a lança em um círculo perfeito cortando ao redor.',
        origemOuClasse: 'Lanceiro'
      },
      {
        id: 'lan-13',
        nome: 'Dança da Agulha',
        tipoAcao: 'Especial',
        custoPM: 2,
        descricao: 'Movimento (2m) → Ataque → Movimento (2m).',
        origemOuClasse: 'Lanceiro'
      },
      {
        id: 'lan-14',
        nome: 'Lança-Arma',
        tipoAcao: 'Ação',
        custoPM: 1,
        alcance: '6m',
        testeAcerto: '1d20 + Pontaria',
        danoEfeito: 'Arma + Destreza',
        descricao: 'Arremessa a agulha; retorna ao fim do turno se amarrada por fio.',
        origemOuClasse: 'Lanceiro'
      },
      {
        id: 'lan-15',
        nome: 'Fio da Agulha',
        tipoAcao: 'Especial',
        custoPM: 2,
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Arma + Destreza + 2d6',
        descricao: 'Ao acertar, transpassa o oponente e surge até 2m atrás dele.',
        origemOuClasse: 'Lanceiro'
      },
      {
        id: 'lan-16',
        nome: 'Investida Perfurante',
        tipoAcao: 'Especial',
        custoPM: 2,
        descricao: 'Move 6m em linha reta; acerto 1d20+Luta; dano arma+FOR+1d8; aplica Desequilibrado.',
        origemOuClasse: 'Lanceiro'
      },
      {
        id: 'lan-17',
        nome: 'Domínio da Distância',
        tipoAcao: 'Especial',
        custoPM: 2,
        duracao: '3 turnos',
        descricao: 'Alcance +1m; +2 Vantagem contra quem se moveu no turno anterior; usa Controle de Distância mesmo errando.',
        origemOuClasse: 'Lanceiro'
      },
      {
        id: 'lan-18',
        nome: 'Agulha Giratória',
        tipoAcao: 'Especial',
        custoPM: 3,
        area: '2m',
        testeAcerto: '1d20 + Luta',
        danoEfeito: 'Arma + Força + 2d8 (pode mover 2m após)',
        descricao: 'Furacão giratório que espeta todos os alvos próximos.',
        origemOuClasse: 'Lanceiro'
      },
      {
        id: 'lan-19',
        nome: 'Grande Estocada',
        tipoAcao: 'Preparação',
        custoPM: 3,
        testeAcerto: '1d20 + Luta (+2 Vantagem)',
        danoEfeito: 'Arma + Força + 3d8',
        descricao: 'Prepara no turno anterior para desferir no próximo uma perfuração cataclísmica.',
        origemOuClasse: 'Lanceiro'
      },
      {
        id: 'lan-20',
        nome: 'Dança da Agulha Suprema',
        tipoAcao: 'Especial',
        custoPM: 4,
        descricao: 'Movimento(3m) → Ataque → Movimento(3m) → Ataque → Movimento(3m). Controle de Distância após cada acerto!',
        origemOuClasse: 'Lanceiro'
      }
    ]
  },
  {
    id: 'xama',
    nome: 'Xamã',
    funcao: 'Mago',
    identidade: 'MAGIA → CONTROLE → DANO → SUPORTE → MANIPULAÇÃO SOBRENATURAL.',
    atributoCentral: 'Sabedoria e Inteligência',
    pontosPericiaIniciais: 5,
    periciasDisponiveis: ['inteligencia', 'sabedoria', 'vontade', 'arcana', 'percepcao', 'investigacao', 'ocultismo', 'medicina', 'intuicao'],
    periciasPrincipais: ['ocultismo', 'vontade', 'percepcao', 'investigacao', 'intuicao'],
    pvInicial: 9,
    pvPorNivel: 4,
    pmInicial: 14,
    pmPorNivel: 5,
    perfilPvPm: '★ PV / ★★★★★ PM',
    mecanicaExclusiva: {
      nome: 'Círculos Místicos de Alma',
      rotulo: 'Círculo de Alma',
      limite: 5,
      descricao: 'Grimório de 45 magias em 5 Círculos (Seda, Alma, Sonhos, Pesadelos, Vazio). CD das magias = 10 + Sabedoria. Ataques mágicos = 1d20 + Sabedoria. Dano mágico: soma bônus uma vez. Fogo amigo: magias em área atingem aliados e inimigos. Chamas do Pesadelo aplicam Incendiado (2d6 + Sabedoria contínuo) e despoletam Dano Extra de Combustão (+2d8/+3d8 de Pesadelo) sempre que alvos em chamas são alvejados por novas magias ou dádivas.'
    },
    fraquezasNaturais: 'Baixa resistência física; altamente dependente de PM; vulnerável quando encurralado sem feitiços preparados.',
    habilidades: [
      // 1º Círculo: Seda
      { id: 'xam-1', circulo: 1, nome: 'Fio de Seda', tipoAcao: 'Ação', custoPM: 1, alcance: '6m', descricao: 'Puxa objetos leves, alcança superfícies ou prende temporariamente um alvo. Não causa dano por si só.', origemOuClasse: 'Xamã' },
      { id: 'xam-2', circulo: 1, nome: 'Agulha de Seda', tipoAcao: 'Ação', custoPM: 1, alcance: '8m', testeAcerto: '1d20 + Sabedoria', danoEfeito: '2d6 + Sabedoria', descricao: 'Dispara um raio perfurante de seda afiada.', origemOuClasse: 'Xamã' },
      { id: 'xam-3', circulo: 1, nome: 'Escudo de Seda', tipoAcao: 'Reação', custoPM: 1, danoEfeito: 'Reduz dano recebido em 1d8 + Sabedoria', descricao: 'Ergue uma rede que amortece o impacto de ataques.', origemOuClasse: 'Xamã' },
      { id: 'xam-4', circulo: 1, nome: 'Passo de Seda', tipoAcao: 'Movimento', custoPM: 1, alcance: '5m', descricao: 'Puxa o Xamã instantaneamente até um ponto visível a até 5 m.', origemOuClasse: 'Xamã' },
      { id: 'xam-5', circulo: 1, nome: 'Laço de Seda', tipoAcao: 'Ação', custoPM: 2, alcance: '6m', danoEfeito: 'Falha = Contido por 1 turno', descricao: 'O alvo testa resistência contra a CD da magia; em caso de falha, fica Contido por 1 turno. Não causa dano.', origemOuClasse: 'Xamã' },
      { id: 'xam-6', circulo: 1, nome: 'Teia Protetora', tipoAcao: 'Ação', custoPM: 2, alcance: '4m', duracao: '2 turnos', descricao: 'Cria uma proteção em um aliado, concedendo +2 Defesa e +2 Vantagem contra efeitos de deslocamento forçado. Não impede ataques contra o protegido.', origemOuClasse: 'Xamã' },
      { id: 'xam-7', circulo: 1, nome: 'Lâminas de Seda', tipoAcao: 'Ação', custoPM: 2, alcance: '6m', testeAcerto: '1d20 + Sabedoria (3 lâminas)', danoEfeito: '1d8 + Sabedoria cada', descricao: 'Dispara 3 lâminas; cada uma faz um ataque independente de 1d20 + Sabedoria e causa 1d8 + Sabedoria.', origemOuClasse: 'Xamã' },
      { id: 'xam-8', circulo: 1, nome: 'Marionete de Seda', tipoAcao: 'Ação', custoPM: 2, alcance: '6m', duracao: '2 turnos', descricao: 'O alvo sofre -2 Vantagem em testes de Destreza enquanto os fios permanecerem conectados. Um teste de resistência bem-sucedido evita o efeito.', origemOuClasse: 'Xamã' },
      { id: 'xam-9', circulo: 1, nome: 'Chuva de Seda', tipoAcao: 'Ação', custoPM: 3, alcance: '8m', area: 'Área de 3m', fogoAmigo: true, persistente: false, danoEfeito: '3d6 + Sabedoria', descricao: 'Causa 3d6 + Sabedoria de dano. A chuva é instantânea e não permanece no campo. Fogo Amigo: aliados na área também podem ser atingidos.', origemOuClasse: 'Xamã' },
      { id: 'xam-10', circulo: 1, nome: 'Manto de Seda', tipoAcao: 'Especial', custoPM: 3, duracao: '3 turnos', descricao: 'Concede +2 Defesa, +2 Vantagem em Acrobacia e +2 m de movimento.', origemOuClasse: 'Xamã' },
      // 2º Círculo: Alma
      { id: 'xam-11', circulo: 2, nome: 'Raio de Alma', tipoAcao: 'Ação', custoPM: 2, alcance: '10m', testeAcerto: '1d20 + Sabedoria', danoEfeito: '3d6 + Sabedoria', descricao: 'Dispara um jato límpido e retilíneo de Alma.', origemOuClasse: 'Xamã' },
      { id: 'xam-12', circulo: 2, nome: 'Explosão de Alma', tipoAcao: 'Ação', custoPM: 3, area: 'Área de 2m', fogoAmigo: true, persistente: false, danoEfeito: '4d6 + Sabedoria', descricao: 'Causa 4d6 + Sabedoria de dano instantâneo. A área não persiste no campo; Fogo Amigo: aliados também podem ser atingidos.', origemOuClasse: 'Xamã' },
      { id: 'xam-13', circulo: 2, nome: 'Cura Espiritual', tipoAcao: 'Ação', custoPM: 2, alcance: '4m', danoEfeito: 'Recupera 2d8 + Sabedoria PV', descricao: 'Recupera 2d8 + Sabedoria PV de uma criatura através de essência pura.', origemOuClasse: 'Xamã' },
      { id: 'xam-14', circulo: 2, nome: 'Absorção de Alma', tipoAcao: 'Reação', custoPM: 2, descricao: 'Quando uma criatura próxima é derrotada, recupera 2 PM. Limite de uma vez por turno.', origemOuClasse: 'Xamã' },
      { id: 'xam-15', circulo: 2, nome: 'Lança Espiritual', tipoAcao: 'Ação', custoPM: 3, alcance: '10m', testeAcerto: '1d20 + Sabedoria', danoEfeito: '4d8 + Sabedoria', descricao: 'Projeta uma lança de mana concentrada que fura alvos distantes.', origemOuClasse: 'Xamã' },
      { id: 'xam-16', circulo: 2, nome: 'Corrente de Alma', tipoAcao: 'Ação', custoPM: 3, alcance: '8m', duracao: '2 turnos', danoEfeito: '2d8 + Sabedoria inicial (falha = 50% deslocamento)', descricao: 'Causa 2d8 + Sabedoria de dano inicial. O alvo testa resistência contra CD; se falhar, seu deslocamento fica reduzido à metade enquanto estiver preso.', origemOuClasse: 'Xamã' },
      { id: 'xam-17', circulo: 2, nome: 'Barreira Espiritual', tipoAcao: 'Ação', custoPM: 3, duracao: '3 turnos', descricao: 'Concede +3 Defesa e reduz cada instância de dano mágico recebido em 1d6.', origemOuClasse: 'Xamã' },
      { id: 'xam-18', circulo: 2, nome: 'Espírito Vingativo', tipoAcao: 'Ação', custoPM: 4, alcance: '8m', testeAcerto: '1d20 + Sabedoria', danoEfeito: '5d6 + Sabedoria', descricao: 'O lendário uivo de almas que atravessa oponentes em linha causando grande impacto.', origemOuClasse: 'Xamã' },
      { id: 'xam-19', circulo: 2, nome: 'Ressurgência', tipoAcao: 'Ação', custoPM: 4, alcance: '4m', danoEfeito: 'Até 3 criaturas recuperam 2d8 + Sabedoria PV', descricao: 'Onda curativa expandida que revigora até 3 aliados.', origemOuClasse: 'Xamã' },
      { id: 'xam-20', circulo: 2, nome: 'Forma Espiritual', tipoAcao: 'Especial', custoPM: 4, duracao: '2 turnos', descricao: 'Concede +3 Defesa, permite atravessar pequenas aberturas e concede resistência a dano físico comum. As magias ofensivas causam +1d6 de dano.', origemOuClasse: 'Xamã' },
      // 3º Círculo: Sonhos
      { id: 'xam-21', circulo: 3, nome: 'Véu dos Sonhos', tipoAcao: 'Ação', custoPM: 3, alcance: '6m', duracao: '3 turnos', descricao: 'Névoa dourada de essência onírica. O alvo sofre -2 Vantagem em Percepção e em testes de resistência mental contra a CD do Xamã.', origemOuClasse: 'Xamã' },
      { id: 'xam-22', circulo: 3, nome: 'Ilusão Onírica', tipoAcao: 'Ação', custoPM: 3, alcance: '8m', duracao: '3 turnos', descricao: 'Projeta miragem visual e auditiva realista feita de partículas oníricas. Teste de Percepção/Intuição contra CD da magia para discernir a farsa.', origemOuClasse: 'Xamã' },
      { id: 'xam-23', circulo: 3, nome: 'Sono Arcano', tipoAcao: 'Ação', custoPM: 4, alcance: '6m', testeAcerto: 'Vontade vs CD do Xamã', danoEfeito: 'Falha = Adormecido por 1 turno', descricao: 'Sopra pó onírico de mariposas ancestrais. O alvo realiza teste de Vontade contra a CD da magia; em falha, fica Adormecido por 1 turno ou até sofrer dano.', origemOuClasse: 'Xamã' },
      { id: 'xam-24', circulo: 3, nome: 'Passagem dos Sonhos', tipoAcao: 'Movimento', custoPM: 3, alcance: '8m', descricao: 'O Xamã se dissolve em partículas de luz dourada e teleporta até 8 m para um ponto visível desobstruído.', origemOuClasse: 'Xamã' },
      { id: 'xam-25', circulo: 3, nome: 'Pesquisar Memória', tipoAcao: 'Especial', custoPM: 4, alcance: '4m', descricao: 'Toca suavemente o fluxo mental do alvo através da essência dos sonhos, acessando memórias recentes e pensamentos superficiais.', origemOuClasse: 'Xamã' },
      { id: 'xam-26', circulo: 3, nome: 'Espelho dos Sonhos', tipoAcao: 'Reação', custoPM: 4, descricao: 'Quando atacado por golpe ou projétil, ergue um prisma de reflexos oníricos concedendo +4 Defesa contra aquele ataque.', origemOuClasse: 'Xamã' },
      { id: 'xam-27', circulo: 3, nome: 'Caminho Onírico', tipoAcao: 'Ação', custoPM: 4, alcance: '6m', duracao: '3 turnos', descricao: 'Materializa plataformas e passarelas etéreas de luz dos sonhos no ar para permitir travessia segura de abismos e espinhos.', origemOuClasse: 'Xamã' },
      { id: 'xam-28', circulo: 3, nome: 'Lâminas Oníricas', tipoAcao: 'Ação', custoPM: 5, alcance: '8m', testeAcerto: '1d20 + Sabedoria (4 lâminas)', danoEfeito: '2d8 + Sabedoria cada', descricao: 'Dispara 4 lâminas radiantes forjadas com pura essência onírica. Cada uma faz um ataque de 1d20 + Sabedoria e causa 2d8 + Sabedoria de dano.', origemOuClasse: 'Xamã' },
      // 4º Círculo: Pesadelos (Chamas do Pesadelo / Dano Elevado e Combustão)
      { id: 'xam-29', circulo: 4, nome: 'Garras do Pesadelo', tipoAcao: 'Ação', custoPM: 4, alcance: '6m', testeAcerto: '1d20 + Sabedoria', danoEfeito: '8d8 + Sabedoria + Incendiado (+2d8 Dano Extra se já em chamas)', condicaoAplicada: 'Incendiado', descricao: 'Garras rubras flamejantes rasgam a carne e a mente. Ataque: 1d20 + Sabedoria. Dano: 8d8 + Sabedoria. Aplica a condição Incendiado (Chamas do Pesadelo: 2d6 + Sabedoria/turno por 2 turnos). Em alvos que já estiverem Incendiados, causa +2d8 de Dano Extra de Combustão imediato.', origemOuClasse: 'Xamã' },
      { id: 'xam-30', circulo: 4, nome: 'Medo Absoluto', tipoAcao: 'Ação', custoPM: 5, alcance: '8m', testeAcerto: 'Vontade vs CD do Xamã', danoEfeito: 'Falha = Amedrontado por 2 turnos', condicaoAplicada: 'Amedrontado', descricao: 'Projeta a face do Pesadelo rubro supremo. Alvo testa Vontade contra a CD da magia; em falha, fica Amedrontado por 2 turnos e sofre -2 Vantagem contra o Xamã.', origemOuClasse: 'Xamã' },
      { id: 'xam-31', circulo: 4, nome: 'Pesadelo Vivo', tipoAcao: 'Ação', custoPM: 5, duracao: '3 turnos', danoEfeito: '4d8 Pesadelo/turno + Incendiado (+2d8 Dano Extra em combustão)', condicaoAplicada: 'Incendiado', descricao: 'Manifesta uma entidade escarlate de pesadelo que ataca inimigos causando 4d8 de dano de Pesadelo por turno e aplicando a condição Incendiado (Chamas do Pesadelo: causa +2d8 de Dano Extra de Combustão em alvos já em chamas).', origemOuClasse: 'Xamã' },
      { id: 'xam-32', circulo: 4, nome: 'Ruína Onírica', tipoAcao: 'Ação', custoPM: 5, alcance: '8m', area: 'Área de 4m', duracao: '2 turnos persistente', fogoAmigo: true, persistente: true, danoEfeito: '9d8 + Sabedoria inicial / 4d8 persistente + Incendiado (+3d8 Dano Extra de Combustão)', condicaoAplicada: 'Incendiado', descricao: 'Fogo Amigo: atinge aliados e inimigos. Causa 9d8 + Sabedoria de dano inicial de Pesadelo (+3d8 de Dano Extra de Combustão em alvos já incendiados) e deixa a área em chamas escarlates persistentes por 2 turnos: qualquer criatura que entre ou comece o turno na área sofre 4d8 de dano de Pesadelo e fica Incendiada. Teste contra CD; falha aplica Desequilibrado.', origemOuClasse: 'Xamã' },
      { id: 'xam-33', circulo: 4, nome: 'Correntes do Pesadelo', tipoAcao: 'Ação', custoPM: 5, alcance: '8m', duracao: '2 turnos', danoEfeito: 'Falha = Contido por 2 turnos e 3d8/turno', condicaoAplicada: 'Contido', descricao: 'Grilhões carmesins aprisionam o alvo. O alvo testa resistência contra a CD da magia; em falha, fica Contido por 2 turnos e sofre 3d8 de dano de Pesadelo no início de cada um de seus turnos.', origemOuClasse: 'Xamã' },
      { id: 'xam-34', circulo: 4, nome: 'Devorador de Sonhos', tipoAcao: 'Ação', custoPM: 5, alcance: '8m', testeAcerto: '1d20 + Sabedoria', danoEfeito: '7d8 + Sabedoria (+4d8 mental / +2d8 combustão se Incendiado)', descricao: 'Devora o medo e delírio da presa. Ataque: 1d20 + Sabedoria. Dano: 7d8 + Sabedoria (+4d8 de Pesadelo adicional se o alvo estiver Adormecido ou Amedrontado, e +2d8 de Dano Extra de Combustão se estiver Incendiado).', origemOuClasse: 'Xamã' },
      { id: 'xam-35', circulo: 4, nome: 'Forma do Pesadelo', tipoAcao: 'Especial', custoPM: 6, duracao: '3 turnos', condicaoAplicada: 'Incendiado', descricao: 'Assume o manto ardente da Trupe Grimm: +4 Defesa, +2 Vantagem em ataques mágicos, todas as magias causam +2d8 de dano de Pesadelo, aplicam Incendiado (Chamas do Pesadelo) e provocam +2d8 de Dano Extra de Combustão contra alvos que já ardem em chamas. Resistência a dano físico e mágico comum.', origemOuClasse: 'Xamã' },
      // 5º Círculo: Vazio (Dano Cataclísmico e Aniquilação)
      { id: 'xam-36', circulo: 5, nome: 'Tentáculos do Vazio', tipoAcao: 'Ação', custoPM: 5, alcance: '8m', testeAcerto: '1d20 + Sabedoria (até 3 alvos)', danoEfeito: '10d8 + Sabedoria cada', descricao: 'Tentáculos de puro Vazio emergem do solo contra até 3 alvos. Ataque: 1d20 + Sabedoria contra cada um. Dano: 10d8 + Sabedoria por criatura atingida.', origemOuClasse: 'Xamã' },
      { id: 'xam-37', circulo: 5, nome: 'Manto do Vazio', tipoAcao: 'Especial', custoPM: 5, duracao: '3 turnos', descricao: 'O corpo torna-se matéria escura viva: +5 Defesa, imunidade a deslocamento forçado, resistência absoluta a dano físico e mágico comum, e permite transpassar frestas estreitas e inimigos.', origemOuClasse: 'Xamã' },
      { id: 'xam-38', circulo: 5, nome: 'Esfera do Vazio', tipoAcao: 'Ação', custoPM: 6, alcance: '10m', testeAcerto: '1d20 + Sabedoria', danoEfeito: '12d8 + Sabedoria', descricao: 'Condensa um orbe superdenso de escuridão absoluta que implode contra o alvo. Ataque: 1d20 + Sabedoria. Dano: 12d8 + Sabedoria.', origemOuClasse: 'Xamã' },
      { id: 'xam-39', circulo: 5, nome: 'Devorar Magia', tipoAcao: 'Reação', custoPM: 5, alcance: '10m', testeAcerto: '1d20 + Sabedoria contra CD', descricao: 'Quando magia ou feitiço inimigo for conjurado no alcance, anula-o com o Vazio (teste de 1d20 + Sabedoria contra a CD da magia). Sucesso anula o feitiço e recupera 3 PM.', origemOuClasse: 'Xamã' },
      { id: 'xam-40', circulo: 5, nome: 'Abismo Vivo', tipoAcao: 'Ação', custoPM: 7, area: 'Área de 4m', duracao: '3 turnos persistente', fogoAmigo: true, persistente: true, danoEfeito: '10d8 + Sabedoria inicial / 5d8 persistente', descricao: 'Fogo Amigo: atinge aliados e o Xamã. Abre uma fossa abissal causando 10d8 + Sabedoria de dano inicial. A zona persiste por 3 turnos: criaturas que entrem ou comecem o turno sofrem 5d8 de dano de Vazio e têm deslocamento reduzido à metade (teste de Fortitude contra CD; falha aplica Desequilibrado).', origemOuClasse: 'Xamã' },
      { id: 'xam-41', circulo: 5, nome: 'Mãos do Abismo', tipoAcao: 'Ação', custoPM: 7, alcance: '10m', testeAcerto: '1d20 + Sabedoria', danoEfeito: '13d8 + Sabedoria + Contido', condicaoAplicada: 'Contido', descricao: 'Mãos colossais de puro Vazio emergem do solo esmagando a criatura. Ataque: 1d20 + Sabedoria. Dano: 13d8 + Sabedoria. Em caso de acerto, o alvo fica Contido por 1 turno.', origemOuClasse: 'Xamã' },
      { id: 'xam-42', circulo: 5, nome: 'Passo pelo Vazio', tipoAcao: 'Movimento', custoPM: 5, alcance: '12m', descricao: 'Teleporta até 12 m em substância de sombra viva, atravessando barreiras finas, sem provocar ataques de oportunidade ou sofrer terreno difícil.', origemOuClasse: 'Xamã' },
      { id: 'xam-43', circulo: 5, nome: 'Chuva do Abismo', tipoAcao: 'Ação', custoPM: 8, alcance: '10m', area: 'Área de 5m', duracao: '2 turnos persistente', fogoAmigo: true, persistente: true, danoEfeito: '12d8 + Sabedoria inicial / 6d8 persistente', descricao: 'Fogo Amigo: atinge aliados e inimigos na área. Tempestade de gotas negras corrosivas: causa 12d8 + Sabedoria de dano inicial. A chuva ácida persiste por 2 turnos causando 6d8 de dano de Vazio a qualquer criatura que entre ou comece o turno na área.', origemOuClasse: 'Xamã' },
      { id: 'xam-44', circulo: 5, nome: 'Apagamento', tipoAcao: 'Ação', custoPM: 8, alcance: '8m', testeAcerto: '1d20 + Sabedoria', danoEfeito: '16d8 + Sabedoria (+4d8 se <= 25% PV)', descricao: 'Apaga a matéria e alma do alvo do mundo dos vivos. Ataque: 1d20 + Sabedoria. Dano: 16d8 + Sabedoria (+4d8 de dano adicional se o alvo estiver com 25% ou menos dos seus PV máximos).', origemOuClasse: 'Xamã' },
      { id: 'xam-45', circulo: 5, nome: 'Avatar do Vazio', tipoAcao: 'Especial', custoPM: 10, duracao: '3 turnos', danoEfeito: '+3d8 de dano em todas as magias', descricao: 'Transforma-se na encarnação unificada do Deus do Vazio: +6 Defesa, resistência a todo dano comum, +3 Vantagem em todos os testes e ataques mágicos, e todas as magias causam +3d8 de dano de Vazio extra. Ao término dos 3 turnos sofre 3d8 de recuo.', origemOuClasse: 'Xamã' }
    ]
  },
  {
    id: 'musico',
    nome: 'Músico',
    funcao: 'Suporte / Bardo',
    identidade: 'TOCAR → INSPIRAR → CONTROLAR → FORTALECER → EXECUTAR A GRANDE MELODIA.',
    atributoCentral: 'Carisma',
    pontosPericiaIniciais: 6,
    periciasDisponiveis: ['carisma', 'performance', 'persuasao', 'enganacao', 'intuicao', 'percepcao', 'acrobacia', 'furtividade', 'inteligencia', 'vontade'],
    periciasPrincipais: ['atuacao', 'diplomacia', 'enganacao', 'percepcao', 'vontade'],
    pvInicial: 11,
    pvPorNivel: 5,
    pmInicial: 10,
    pmPorNivel: 4,
    perfilPvPm: '★★ PV / ★★★★★ PM',
    mecanicaExclusiva: {
      nome: 'Reserva de Ritmo',
      rotulo: 'Ritmo',
      limite: 5,
      descricao: 'Reserva de 0 a 5 Ritmos. Ganha 1 ao acertar habilidade musical, fortalecer aliado ou manter música ativa. Máximo 2 por turno.'
    },
    fraquezasNaturais: 'Menor dano direto que combatentes; perde 1 de Ritmo se passar turno sem usar habilidades de música.',
    habilidades: [
      { id: 'mus-1', nome: 'Melodia Básica', tipoAcao: 'Ação', custoPM: 0, alcance: '6m', descricao: 'Aliado recebe +1 Vantagem no próximo teste; gera 1 Ritmo.', origemOuClasse: 'Músico' },
      { id: 'mus-2', nome: 'Nota Cortante', tipoAcao: 'Ação', custoPM: 0, alcance: '8m', testeAcerto: '1d20 + Carisma', danoEfeito: '1d8 + Carisma', descricao: 'Onda sonora fina que corta o ar.', origemOuClasse: 'Músico' },
      { id: 'mus-3', nome: 'Ritmo de Batalha', tipoAcao: 'Ação', custoPM: 1, alcance: '6m', duracao: '2 turnos', descricao: '+2 Vantagem no próximo ataque a cada turno para aliado.', origemOuClasse: 'Músico' },
      { id: 'mus-4', nome: 'Canção de Defesa', tipoAcao: 'Ação', custoPM: 1, alcance: '4m', duracao: '2 turnos', descricao: '+2 Defesa para aliados na área.', origemOuClasse: 'Músico' },
      { id: 'mus-5', nome: 'Nota Trovejante', tipoAcao: 'Ação', custoPM: 1, alcance: '8m', testeAcerto: '1d20 + Carisma', danoEfeito: '2d8 + Carisma (falha CON = Desequilibrado)', descricao: 'Acorde retumbante ensurdecedor.', origemOuClasse: 'Músico' },
      { id: 'mus-6', nome: 'Marcha do Músico', tipoAcao: 'Ação', custoPM: 1, alcance: '6m', duracao: '2 turnos', descricao: '+2m no movimento e +2 Vantagem contra deslocamento forçado.', origemOuClasse: 'Músico' },
      { id: 'mus-7', nome: 'Melodia Restauradora', tipoAcao: 'Ação', custoPM: 2, alcance: '6m', danoEfeito: '2d8 + Carisma PV', descricao: 'Acordes harmônicos que regeneram carapaças feridas.', origemOuClasse: 'Músico' },
      { id: 'mus-8', nome: 'Acorde Desestabilizador', tipoAcao: 'Ação', custoPM: 2, alcance: '6m', testeAcerto: 'Sabedoria do alvo', danoEfeito: 'Falha = -2 Vantagem em ataques e testes físicos por 2 turnos', descricao: 'Dissonância que quebra a concentração do inimigo.', origemOuClasse: 'Músico' },
      { id: 'mus-9', nome: 'Ritmo Crescente', tipoAcao: 'Especial', custoPM: 1, duracao: '3 turnos', descricao: 'Ao gerar Ritmo, concede +1 Vantagem ao próximo teste de aliado a 6m.', origemOuClasse: 'Músico' },
      { id: 'mus-10', nome: 'Grande Acorde', tipoAcao: 'Ação', custoPM: 2, alcance: '8m', area: '3m', danoEfeito: '3d6 + Carisma contra Defesa dos alvos', descricao: 'Onda acústica em cone atingindo múltiplos inimigos.', origemOuClasse: 'Músico' },
      // Músico de Fios (11 a 20)
      { id: 'mus-fios-11', nome: 'Instrumento de Seda', tipoAcao: 'Ação', custoPM: 1, descricao: 'Cria alaúde ou harpa de fios de seda; +2 Vantagem em Atuação e +2m de alcance para músicas.', origemOuClasse: 'Músico (Fios)' },
      { id: 'mus-fios-12', nome: 'Cordas Protetoras', tipoAcao: 'Ação', custoPM: 2, alcance: '6m', duracao: '2 turnos', descricao: '+2 Defesa e reduz 1d6 de dano por ataque sofrido a cada turno.', origemOuClasse: 'Músico (Fios)' },
      { id: 'mus-fios-13', nome: 'Melodia da Alma (Fios)', tipoAcao: 'Ação', custoPM: 2, alcance: '6m', danoEfeito: '2d8 + Carisma PV ou recupera 1 PM do alvo', descricao: 'Seda vibrante que restabelece o fluxo de mana.', origemOuClasse: 'Músico (Fios)' },
      { id: 'mus-fios-14', nome: 'Cordas do Controle', tipoAcao: 'Ação', custoPM: 2, alcance: '6m', danoEfeito: 'Falha FOR/Acrobacia = Contido 1 turno', descricao: 'Fios musicais que se enroscam nos membros da presa.', origemOuClasse: 'Músico (Fios)' },
      { id: 'mus-fios-15', nome: 'Harmonia Espiritual', tipoAcao: 'Ação', custoPM: 3, alcance: '6m', duracao: '3 turnos', descricao: '+2 Vantagem em resistência e +1d6 no dano de aliados.', origemOuClasse: 'Músico (Fios)' },
      { id: 'mus-fios-16', nome: 'Melodia do Vazio (Fios)', tipoAcao: 'Ação', custoPM: 3, alcance: '8m', testeAcerto: '1d20 + Carisma', danoEfeito: '4d8 + Carisma', descricao: 'Fios negros que vibram frequências de puro vácuo.', origemOuClasse: 'Músico (Fios)' },
      { id: 'mus-fios-17', nome: 'Fios do Abismo', tipoAcao: 'Ação', custoPM: 3, alcance: '8m', danoEfeito: '3d8 + Carisma (até 3 alvos; falha = Desequilibrado)', descricao: 'Teia sônica sombria.', origemOuClasse: 'Músico (Fios)' },
      { id: 'mus-fios-18', nome: 'Sinfonia dos Fios', tipoAcao: 'Ação', custoPM: 3, duracao: '3 turnos', descricao: '+2 Vantagem em Atuação e +1 Vantagem em todas as ações de suporte.', origemOuClasse: 'Músico (Fios)' },
      { id: 'mus-fios-19', nome: 'Crescendo do Vazio', tipoAcao: 'Ação', custoPM: 4, area: '4m', danoEfeito: '6d8 + Carisma (falha Defesa = Atordoado 1 turno)', descricao: 'Acorde estrondoso abissal que despedaça carapaças.', origemOuClasse: 'Músico (Fios)' },
      { id: 'mus-fios-20', nome: 'Grande Sinfonia dos Fios', tipoAcao: 'Especial', custoPM: 5, alcance: '6m', duracao: '3 turnos', descricao: 'Aliados +2 Defesa, +2 Vantagem ataques/resistência, +1d8 dano; inimigos -2 Vantagem em ataques; gera 1 Ritmo/turno quando aliado acerta.', origemOuClasse: 'Músico (Fios)' },
      // Músico de Sinos
      { id: 'mus-sinos-11', nome: 'Sino de Guerra', tipoAcao: 'Ação', custoPM: 1, alcance: '6m', descricao: 'Aliados em 4m recebem +1d6 no dano do próximo ataque.', origemOuClasse: 'Músico (Sinos)' },
      { id: 'mus-sinos-12', nome: 'Sino Protetor', tipoAcao: 'Reação', custoPM: 2, alcance: '4m', danoEfeito: 'Reduz dano em 1d8 + Carisma', descricao: 'Campânula de bronze que reverbera repelindo ataques.', origemOuClasse: 'Músico (Sinos)' },
      { id: 'mus-sinos-13', nome: 'Ressonância Destrutiva', tipoAcao: 'Especial', custoPM: 2, area: '4m', duracao: 'Preparação 1 turno', danoEfeito: 'Falha CON = 4d8 + Carisma e Atordoado 1 turno (sucesso = metade)', descricao: 'Vibração de sinos de Pharloom que abalam as juntas.', origemOuClasse: 'Músico (Sinos)' },
      { id: 'mus-sinos-14', nome: 'Sino de Repulsão', tipoAcao: 'Ação', custoPM: 2, alcance: '6m', danoEfeito: '2d8 + Carisma e empurra até 3m', descricao: 'Choque cinético acústico.', origemOuClasse: 'Músico (Sinos)' },
      { id: 'mus-sinos-15', nome: 'Sinfonia da Guerra (Sinos)', tipoAcao: 'Ação', custoPM: 4, alcance: '6m', duracao: '3 turnos', descricao: '+2 Vantagem em ataques, +2 Defesa e +1d8 no dano.', origemOuClasse: 'Músico (Sinos)' },
      { id: 'mus-sinos-20', nome: 'Concerto Final', tipoAcao: 'Especial', custoPM: 5, area: '6m', duracao: 'Preparação 1 turno', danoEfeito: '8d8 + Carisma (falha CON = Atordoado 2 turnos; sucesso = metade)', descricao: 'O som estrondoso dos maiores sinos de Pharloom pulverizando as defesas inimigas.', origemOuClasse: 'Músico (Sinos)' }
    ]
  },
  {
    id: 'cacador',
    nome: 'Caçador',
    funcao: 'Emboscador e rastreador',
    identidade: 'RASTREAR → PREPARAR → ARMAR → EMBOSCAR → FINALIZAR.',
    atributoCentral: 'Destreza e Sabedoria',
    pontosPericiaIniciais: 6,
    periciasDisponiveis: ['pontaria', 'furtividade', 'percepcao', 'sobrevivencia', 'investigacao', 'acrobacia', 'atletismo', 'armadilhas', 'luta'],
    periciasPrincipais: ['sobrevivencia', 'percepcao', 'furtividade', 'pontaria', 'investigacao'],
    pvInicial: 12,
    pvPorNivel: 6,
    pmInicial: 6,
    pmPorNivel: 3,
    perfilPvPm: '★★★ PV / ★★★ PM',
    mecanicaExclusiva: {
      nome: 'Reserva de Preparações',
      rotulo: 'Preparações',
      limite: 3,
      descricao: 'Reserva de até 3 Preparações no ambiente. Armadilhas e estratégias concretas instaladas no terreno para controle de área.'
    },
    poderesExclusivos: [
      { nome: 'Improvisador', descricao: '+2 Vantagem em testes para usar, adaptar ou manejar armas improvisadas.' },
      { nome: 'Armadilheiro', descricao: '+2 Vantagem para criar, esconder, identificar ou desarmar armadilhas.' },
      { nome: 'Olho do Caçador', descricao: '+2 Vantagem em Percepção para encontrar criaturas ocultas, rastros e sinais.' },
      { nome: 'Sobrevivente', descricao: '+2 Vantagem em Sobrevivência para encontrar alimento, abrigo e rotas.' },
      { nome: 'Predador Paciente', descricao: 'Passar 1 turno sem atacar concede +2 Vantagem no próximo ataque.' }
    ],
    fraquezasNaturais: 'Menos durabilidade em choque direto; necessita de tempo de preparação de terreno; menos eficaz em campo totalmente aberto.',
    habilidades: [
      { id: 'cac-1', nome: 'Ataque Improvisado', tipoAcao: 'Ação', custoPM: 0, testeAcerto: '1d20 + Luta ou Pontaria', danoEfeito: 'Dano do Objeto + Força ou Destreza', descricao: 'Usa qualquer ferrão quebrado, osso ou pedra como arma.', origemOuClasse: 'Caçador' },
      { id: 'cac-2', nome: 'Mira Precisa', tipoAcao: 'Ação', custoPM: 0, descricao: 'Próximo ataque à distância recebe +2 Vantagem no Acerto (perdido se mover-se).', origemOuClasse: 'Caçador' },
      { id: 'cac-3', nome: 'Rastrear', tipoAcao: 'Especial', custoPM: 0, testeAcerto: '1d20 + Sabedoria', descricao: 'Descobre direção, quantidade, tempo, tamanho e hábitos da presa.', origemOuClasse: 'Caçador' },
      { id: 'cac-4', nome: 'Conhecer a Presa', tipoAcao: 'Especial', custoPM: 1, testeAcerto: '1d20 + Sabedoria/INT', descricao: 'Sucesso confere +2 Vantagem para evitar golpes da criatura e prever seus pontos fracos.', origemOuClasse: 'Caçador' },
      { id: 'cac-5', nome: 'Armadilha Simples', tipoAcao: 'Preparação', custoPM: 1, alcance: '2m', danoEfeito: '2d6 + Destreza ou aplica Desequilibrado', descricao: 'Requer 1 turno para montar no terreno.', origemOuClasse: 'Caçador' },
      { id: 'cac-6', nome: 'Fio de Caça', tipoAcao: 'Preparação', custoPM: 1, alcance: '3m', danoEfeito: 'Falha Percepção = Desequilibrado e metade do movimento', descricao: 'Fio oculto instalado no chão.', origemOuClasse: 'Caçador' },
      { id: 'cac-7', nome: 'Armadilha de Espinhos', tipoAcao: 'Preparação', custoPM: 1, alcance: '2m', danoEfeito: '3d6 + Destreza (falha CON = Desequilibrado)', descricao: 'Espinhos pontiagudos camuflados.', origemOuClasse: 'Caçador' },
      { id: 'cac-8', nome: 'Emboscada', tipoAcao: 'Ação', custoPM: 1, testeAcerto: '1d20 + Luta ou Pontaria', danoEfeito: 'Arma + Destreza + 2d6 (move 2m após acerto)', descricao: 'Contra alvo que não percebeu a aproximação.', origemOuClasse: 'Caçador' },
      { id: 'cac-9', nome: 'Arremesso Improvisado', tipoAcao: 'Ação', custoPM: 0, alcance: '6m', testeAcerto: '1d20 + Pontaria', danoEfeito: '1d8 + Destreza', descricao: 'Dispara um objeto do cenário como projétil veloz.', origemOuClasse: 'Caçador' },
      { id: 'cac-10', nome: 'Armadilha de Contenção', tipoAcao: 'Preparação', custoPM: 2, danoEfeito: 'Falha FOR/Acrobacia = Contido por 1 turno', descricao: 'Laço pesado de corda ou fibra de carapaça.', origemOuClasse: 'Caçador' },
      { id: 'cac-11', nome: 'Caçada Marcada', tipoAcao: 'Especial', custoPM: 1, duracao: '3 turnos', descricao: 'Marca presa: +2 Vantagem em Percepção/Sobrevivência e +2 Vantagem no primeiro ataque oculto.', origemOuClasse: 'Caçador' },
      { id: 'cac-12', nome: 'Armadilha em Cadeia', tipoAcao: 'Preparação', custoPM: 2, descricao: 'Instala 2 armadilhas conectadas a até 4m uma da outra.', origemOuClasse: 'Caçador' },
      { id: 'cac-13', nome: 'Aproveitar a Fraqueza', tipoAcao: 'Ação', custoPM: 1, descricao: 'Contra alvo Desequilibrado/Contido/Atordoado: +2 Vantagem no Acerto e +1d8 de dano.', origemOuClasse: 'Caçador' },
      { id: 'cac-14', nome: 'Caçador Implacável', tipoAcao: 'Movimento', custoPM: 0, descricao: 'Move até 5m em direção à presa com furtividade.', origemOuClasse: 'Caçador' },
      { id: 'cac-15', nome: 'Preparação Mortal', tipoAcao: 'Especial', custoPM: 2, descricao: 'Melhora uma armadilha existente: na ativação causa +2d8 de dano extra.', origemOuClasse: 'Caçador' },
      { id: 'cac-16', nome: 'Chuva de Projéteis', tipoAcao: 'Ação', custoPM: 2, alcance: '8m', area: '3m', danoEfeito: '3d6 + Destreza contra Defesa dos alvos', descricao: 'Dispara múltiplos estilhaços em cone.', origemOuClasse: 'Caçador' },
      { id: 'cac-17', nome: 'Armadilha Perfeita', tipoAcao: 'Preparação', custoPM: 3, danoEfeito: '4d8 de dano + Contido 2 turnos', descricao: 'Engenho complexo que neutraliza feras gigantescas.', origemOuClasse: 'Caçador' },
      { id: 'cac-18', nome: 'Mestre da Emboscada', tipoAcao: 'Especial', custoPM: 2, duracao: '2 turnos', descricao: 'Oculto: +3 Furtividade, +2 Vantagem no primeiro ataque e +2d6 no dano.', origemOuClasse: 'Caçador' },
      { id: 'cac-19', nome: 'Execução da Presa', tipoAcao: 'Especial', custoPM: 3, testeAcerto: '1d20 + Luta/Pontaria', danoEfeito: 'Arma + Destreza + 4d8 (se abater, move 4m)', descricao: 'Contra alvo ferido (<= 50% PV).', origemOuClasse: 'Caçador' },
      { id: 'cac-20', nome: 'A Grande Caçada', tipoAcao: 'Especial', custoPM: 4, duracao: '3 turnos', descricao: '+3 Vantagem em Percepção, Furtividade e Sobrevivência, +2 Vantagem nos ataques e +2d8 no 1º ataque por turno. 1 Armadilha Perfeita grátis.', origemOuClasse: 'Caçador' }
    ]
  },
  {
    id: 'clerigo',
    nome: 'Clérigo',
    funcao: 'Suporte híbrido',
    identidade: 'FLORESCER → CURAR → PURIFICAR → PROTEGER → JULGAR.',
    atributoCentral: 'Sabedoria e Carisma',
    pontosPericiaIniciais: 5,
    periciasDisponiveis: ['sabedoria', 'vontade', 'medicina', 'ocultismo', 'percepcao', 'intuicao', 'persuasao', 'protecao'],
    periciasPrincipais: ['vontade', 'ocultismo', 'medicina', 'percepcao', 'diplomacia'],
    pvInicial: 13,
    pvPorNivel: 6,
    pmInicial: 10,
    pmPorNivel: 4,
    perfilPvPm: '★★★ PV / ★★★★★ PM',
    mecanicaExclusiva: {
      nome: 'Flores da Bênção e Pétalas',
      rotulo: 'Pétalas de Bênção',
      limite: 5,
      descricao: 'Canaliza a bênção da Dama Branca através de Flores Brancas que brotam do próprio corpo. Possui até 5 Pétalas por cena consumidas em milagres maiores.'
    },
    poderesExclusivos: [
      { nome: 'Corpo Florido', descricao: '+2 Vantagem em testes de Purificação.' },
      { nome: 'Florescimento', descricao: '1x/cena ao recuperar PV com habilidade da classe, recupera 1 PM.' },
      { nome: 'Bênção da Dama Branca', descricao: '+2 Vantagem em Vontade contra corrupção e influência sobrenatural.' },
      { nome: 'Jardim Vivo', descricao: 'Após 1 turno parado, brotam pequenas flores para luz, purificação ou cura leve.' },
      { nome: 'Milagre Poderoso', descricao: '1x/cena ao usar cura/proteção de 2+ PM, adiciona +1d8 na cura ou redução.' }
    ],
    fraquezasNaturais: 'Menor dano constante que combatentes marciais; milagres titânicos consomem Pétalas que não voltam na mesma cena.',
    habilidades: [
      { id: 'cle-1', nome: 'Toque da Flor', tipoAcao: 'Ação', custoPM: 0, alcance: 'Toque', danoEfeito: 'Recupera 1d8 + Sabedoria PV', descricao: 'Encosta uma pétala sagrada acalmando a dor.', origemOuClasse: 'Clérigo' },
      { id: 'cle-2', nome: 'Luz Purificadora', tipoAcao: 'Ação', custoPM: 1, alcance: '4m', descricao: 'Remove condição simples ligada a veneno, doença ou corrupção.', origemOuClasse: 'Clérigo' },
      { id: 'cle-3', nome: 'Espinho Sagrado', tipoAcao: 'Ação', custoPM: 0, alcance: '5m', testeAcerto: '1d20 + Sabedoria (+2 Vantagem contra corrompidos)', danoEfeito: '1d8 + Sabedoria', descricao: 'Dispara um espinho de luz alva.', origemOuClasse: 'Clérigo' },
      { id: 'cle-4', nome: 'Pétalas Protetoras', tipoAcao: 'Reação', custoPM: 1, alcance: '4m', danoEfeito: 'Reduz dano em 1d8 + Sabedoria', descricao: 'Um turbilhão de pétalas brancas amortece o impacto.', origemOuClasse: 'Clérigo' },
      { id: 'cle-5', nome: 'Bênção da Dama Branca', tipoAcao: 'Ação', custoPM: 1, alcance: '6m', duracao: '2 turnos', descricao: '+2 Vantagem em testes de resistência para o aliado abençoado.', origemOuClasse: 'Clérigo' },
      { id: 'cle-6', nome: 'Raízes Sagradas', tipoAcao: 'Ação', custoPM: 1, alcance: '6m', danoEfeito: 'Falha FOR/Acrobacia = Contido 1 turno', descricao: 'Raízes brancas imaculadas brotam prendendo o herege.', origemOuClasse: 'Clérigo' },
      { id: 'cle-7', nome: 'Flor Restauradora', tipoAcao: 'Ação', custoPM: 2, alcance: '6m', danoEfeito: 'Cura 2d8 + Sabedoria PV e remove Desequilibrado', descricao: 'Flor que se abre sobre o ferimento.', origemOuClasse: 'Clérigo' },
      { id: 'cle-8', nome: 'Lâmina Floral', tipoAcao: 'Ação', custoPM: 1, alcance: '6m', testeAcerto: '1d20 + Sabedoria', danoEfeito: '2d6 + Sabedoria', descricao: 'Chicote de caules com espinhos luminosos.', origemOuClasse: 'Clérigo' },
      { id: 'cle-9', nome: 'Campo de Purificação', tipoAcao: 'Ação', custoPM: 2, area: '4m', duracao: '2 turnos', descricao: 'Aliados ganham +2 Vantagem em resistência e regeneram 1d6 PV no início dos turnos.', origemOuClasse: 'Clérigo' },
      { id: 'cle-10', nome: 'Explosão de Pétalas', tipoAcao: 'Ação', custoPM: 2, area: '3m', danoEfeito: '3d6 + Sabedoria (+1d6 contra corrompidos)', descricao: 'Detonação de energia botânica pura.', origemOuClasse: 'Clérigo' },
      { id: 'cle-11', nome: 'Purificação Maior', tipoAcao: 'Ação', custoPM: 2, custoRecurso: '1 Pétala', alcance: '6m', descricao: 'Remove venenos letais, maldições ou corrupção grave.', origemOuClasse: 'Clérigo' },
      { id: 'cle-12', nome: 'Muralha de Flores', tipoAcao: 'Ação', custoPM: 2, alcance: '6m', duracao: '2 turnos', danoEfeito: 'Fornece cobertura total; atravessar causa 2d6 (+1d6 corrompidos)', descricao: 'Parede viva de vinhas e pétalas impenetráveis.', origemOuClasse: 'Clérigo' },
      { id: 'cle-13', nome: 'Milagre da Vida', tipoAcao: 'Ação', custoPM: 3, custoRecurso: '1 Pétala', alcance: '6m', danoEfeito: 'Cura 4d8 + Sabedoria PV e remove Atordoado, Desequilibrado ou Contido', descricao: 'Cura colossal que restaura o combatente à plenitude.', origemOuClasse: 'Clérigo' },
      { id: 'cle-14', nome: 'Chuva de Pétalas', tipoAcao: 'Ação', custoPM: 3, area: '5m', danoEfeito: 'Aliados curam 2d8 + SAB; Inimigos sofrem 3d8 + SAB', descricao: 'Tormenta mística que distingue aliados de oponentes.', origemOuClasse: 'Clérigo' },
      { id: 'cle-15', nome: 'Espinhos da Pureza', tipoAcao: 'Ação', custoPM: 3, alcance: '8m', testeAcerto: '1d20 + Sabedoria', danoEfeito: '5d8 + Sabedoria (+2d8 se corrompido)', descricao: 'Lança de espinhos sagrados que fulmina a infecção.', origemOuClasse: 'Clérigo' },
      { id: 'cle-16', nome: 'Jardim Sagrado', tipoAcao: 'Especial', custoPM: 3, area: '5m', duracao: '3 turnos', descricao: 'Aliados +2 Defesa, +2 Vantagem resistência, 1d8 PV/turno; corrompidos sofrem 1d8/turno.', origemOuClasse: 'Clérigo' },
      { id: 'cle-17', nome: 'Purificação Absoluta', tipoAcao: 'Ação', custoPM: 4, custoRecurso: '1 Pétala', alcance: '6m', danoEfeito: 'Cura 3d8 + SAB; seres dependentes de corrupção sofrem 5d8 + Sabedoria', descricao: 'Purifica tudo em seu caminho com luz imaculada.', origemOuClasse: 'Clérigo' },
      { id: 'cle-18', nome: 'Barreira da Dama Branca', tipoAcao: 'Reação', custoPM: 3, custoRecurso: '1 Pétala', danoEfeito: 'Reduz dano de ataque poderoso em 4d8 + Sabedoria', descricao: 'A flor se ergue como um domo protetor sagrado.', origemOuClasse: 'Clérigo' },
      { id: 'cle-19', nome: 'Ressurreição Floral', tipoAcao: 'Especial', custoPM: 5, custoRecurso: '2 Pétalas', descricao: 'Criatura recém-morta retorna com 25% dos PV se a morte for recente e sua essência estiver intacta.', origemOuClasse: 'Clérigo' },
      { id: 'cle-20', nome: 'Milagre Supremo — Jardim da Dama Branca', tipoAcao: 'Especial', custoPM: 6, custoRecurso: '3 Pétalas', area: '8m', duracao: '3 turnos', descricao: 'Aliados: +3 Defesa, +3 Vantagem resistência, regeneram 2d8 + SAB PV/turno e limpam condições; Inimigos sofrem 4d8 + SAB/turno (+2d8 corrompidos) e purifica toda corrupção comum.', origemOuClasse: 'Clérigo' }
    ]
  }
];
