import { Deity } from '../types/rpg';

export const SYSTEM_DEITIES: Deity[] = [
  {
    id: 'radiance',
    nome: 'A Radiância',
    titulo: 'Luz Esquecida & Deusa dos Sonhos',
    simbolo: '☀️',
    corTema: 'amber',
    descricao:
      'Uma divindade ancestral de pura luz incandescente, outrora reverenciada pela Tribo das Mariposas. Ela habita a essência dos sonhos, oferecendo fervor luminoso, memória ardente e conexão onírica inabalável.',
    dogmaNome: 'A LUZ DEVE SER LEMBRADA',
    dogmaCitacao: 'Não permita que a luz seja esquecida.',
    dogmaDescricao:
      'O devoto deve preservar a memória da Radiância, honrar o amanhecer sobre a escuridão, combater aquilo que considera uma ameaça à luz e nunca abandonar deliberadamente um aliado entregue às trevas ou ao esquecimento.',
    dadivas: [
      {
        id: 'rad-1',
        nome: 'Luz Interior',
        tipoAcao: 'Passiva',
        custoPM: 0,
        descricao: 'Você recebe +2 de Vantagem em testes de Vontade contra medo, sonhos ilusórios e efeitos de controle mental.',
        origemOuClasse: 'Devoção: Radiância'
      },
      {
        id: 'rad-2',
        nome: 'Raio Radiante',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: '8m',
        testeAcerto: '1d20 + Sabedoria',
        danoEfeito: '2d8 + Sabedoria (Dano Luminoso)',
        descricao: 'Dispara um feixe concentrado de luz celestial que perfura as defesas com claridade ofuscante.',
        origemOuClasse: 'Devoção: Radiância'
      },
      {
        id: 'rad-3',
        nome: 'Lâminas do Amanhecer',
        tipoAcao: 'Ação',
        custoPM: 3,
        alcance: '8m',
        testeAcerto: '1d20 + Sabedoria (3 lâminas)',
        danoEfeito: '1d8 + Sabedoria cada (Dano Luminoso)',
        descricao: 'Cria 3 lâminas luminosas translúcidas que convergem disparadas contra um ou múltiplos inimigos.',
        origemOuClasse: 'Devoção: Radiância'
      },
      {
        id: 'rad-4',
        nome: 'Olhar do Sonho',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: '12m',
        duracao: '3 turnos',
        descricao: 'Você sintoniza sua visão com o Reino dos Sonhos, percebendo criaturas invisíveis, ilusões, espíritos e manifestações mentais ocultas.',
        origemOuClasse: 'Devoção: Radiância'
      },
      {
        id: 'rad-5',
        nome: 'Mente Iluminada',
        tipoAcao: 'Ação',
        custoPM: 3,
        alcance: '6m',
        duracao: '3 turnos',
        descricao: 'Um aliado recebe +3 de Vantagem em testes de Inteligência e Sabedoria durante 3 turnos sob a aura do brilho primordial.',
        origemOuClasse: 'Devoção: Radiância'
      },
      {
        id: 'rad-6',
        nome: 'Marca da Luz',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: '8m',
        duracao: '2 turnos',
        descricao: 'Marca um oponente com uma centelha de luz dourada. Todos os ataques desferidos contra ele recebem +2 de Vantagem no Acerto.',
        origemOuClasse: 'Devoção: Radiância'
      },
      {
        id: 'rad-7',
        nome: 'Chuva Solar',
        tipoAcao: 'Ação',
        custoPM: 4,
        alcance: '8m',
        area: '4m',
        danoEfeito: '3d8 + Sabedoria (Área Luminosa)',
        descricao: 'Raios dourados descem do firmamento espiritual, banhando a área com calor radiante sobre criaturas hostis.',
        origemOuClasse: 'Devoção: Radiância'
      },
      {
        id: 'rad-8',
        nome: 'Sono Radiante',
        tipoAcao: 'Ação',
        custoPM: 4,
        alcance: '8m',
        testeAcerto: 'Vontade do alvo vs CD (10 + Sabedoria)',
        danoEfeito: 'Falha: Adormecida por 2 turnos (ao sofrer dano acorda sofrendo 4d8 luminoso)',
        descricao: 'Um pólen incandescente envolve a mente da criatura, forçando-a a sonhar acordada em transe profundo. Ao ser despertada por um golpe, a luz explode em sua mente causando 4d8 de dano luminoso extra.',
        origemOuClasse: 'Devoção: Radiância'
      },
      {
        id: 'rad-9',
        nome: 'Infusão da Radiância',
        tipoAcao: 'Especial',
        custoPM: 5,
        duracao: '3 turnos',
        danoEfeito: '+4d8 de dano luminoso em todos os ataques; acerto crítico gera explosão de 4d8 em área (3m)',
        descricao: 'Sua arma e seus membros transbordam a luz pura da deusa durante 3 turnos: todos os seus ataques causam +4d8 de dano luminoso adicional. Ao desferir um acerto crítico ou abater um inimigo, irrompe uma supernova que atinge todos os oponentes a até 3m com 4d8 de dano luminoso.',
        origemOuClasse: 'Devoção: Radiância'
      },
      {
        id: 'rad-10',
        nome: 'Aurora da Deusa',
        tipoAcao: 'Especial',
        custoPM: 8,
        area: '8m',
        duracao: '3 turnos',
        danoEfeito: 'Impacto: 10d8 + Sabedoria luminoso; Turnos: 4d8 luminoso/turno e Cegueira em inimigos; Aliados +4 Defesa e regeneram 2d8 PV/turno',
        descricao: 'Invoca o zênite abrasador da Luz Esquecida. No instante da conjuração, um cataclismo de raios solares atinge todos os oponentes na área causando 10d8 + Sabedoria de dano luminoso (Reflexos reduz à metade). A abóbada permanece ativa por 3 turnos: pune inimigos com 4d8 de dano luminoso por turno (falha em Vontade cega por 1 turno), enquanto concede aos aliados +4 Defesa e regeneração de 2d8 PV por turno.',
        origemOuClasse: 'Devoção: Radiância'
      }
    ]
  },
  {
    id: 'rei-palido',
    nome: 'O Rei Pálido',
    titulo: 'O Wyrm & Soberano de Hallownest',
    simbolo: '👑',
    corTema: 'cyan',
    descricao:
      'O grande Wyrm que moldou Hallownest e conferiu mente e razão aos insetos das cavernas. Associado à civilização, previsão matemática, selos rúnicos e expansão intelectual.',
    dogmaNome: 'A ORDEM ATRAVÉS DA RAZÃO',
    dogmaCitacao: 'Uma mente que pode compreender deve buscar compreender.',
    dogmaDescricao:
      'O devoto deve valorizar conhecimento, planejamento metódico e civilização. Destruir algo por pura ignorância, agir deliberadamente sem pensar ou ceder ao caos irracional viola os dogmas do Rei.',
    dadivas: [
      {
        id: 'rei-1',
        nome: 'Mente Expandida',
        tipoAcao: 'Passiva',
        custoPM: 0,
        descricao: 'Você recebe +2 de Vantagem permanente em testes de Inteligência e Investigação, percebendo lógicas que outros ignoram.',
        origemOuClasse: 'Devoção: Rei Pálido'
      },
      {
        id: 'rei-2',
        nome: 'Olhar do Wyrm',
        tipoAcao: 'Reação',
        custoPM: 2,
        descricao: 'Recebe um vislumbre fugaz dos futuros possíveis concedido pela mente do Wyrm: ganha +5 de Vantagem no seu próximo teste de d20.',
        origemOuClasse: 'Devoção: Rei Pálido'
      },
      {
        id: 'rei-3',
        nome: 'Selo Pálido',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: '4m',
        duracao: '2 turnos',
        descricao: 'Inscreve no ar uma runa protetora do Rei de 2m. Nenhuma criatura hostil pode transpor essa barreira sem antes passar em Vontade.',
        origemOuClasse: 'Devoção: Rei Pálido'
      },
      {
        id: 'rei-4',
        nome: 'Palavra do Rei',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: '6m',
        testeAcerto: 'Vontade do alvo vs CD (10 + Sabedoria/INT)',
        descricao: 'Uma ordem monárquica inquestionável (“Pare”, “Largue”, “Recue”, “Abaixe-se”). Falha: o alvo é obrigado a obedecer por 1 turno.',
        origemOuClasse: 'Devoção: Rei Pálido'
      },
      {
        id: 'rei-5',
        nome: 'Alma Arquitetônica',
        tipoAcao: 'Ação',
        custoPM: 3,
        alcance: 'Toque ou 4m',
        descricao: 'Canaliza a arte construtora de Hallownest: repara instantaneamente uma arma, armadura ou mecanismo quebrado, ou concede +3 de Defesa a um aliado por 3 turnos.',
        origemOuClasse: 'Devoção: Rei Pálido'
      },
      {
        id: 'rei-6',
        nome: 'Fio de Pensamento',
        tipoAcao: 'Especial',
        custoPM: 2,
        alcance: '12m',
        duracao: '1 hora',
        descricao: 'Estabelece um enlace telepático silencioso entre você e até 3 aliados, permitindo comunicação mental instantânea e compartilhamento de sentidos.',
        origemOuClasse: 'Devoção: Rei Pálido'
      },
      {
        id: 'rei-7',
        nome: 'Projeção Real',
        tipoAcao: 'Reação',
        custoPM: 3,
        descricao: 'Quando sofrer um ataque que o acertaria, uma cópia régia etérea surge no seu lugar e absorve o impacto totalmente, anulando o dano desse ataque.',
        origemOuClasse: 'Devoção: Rei Pálido'
      },
      {
        id: 'rei-8',
        nome: 'Autoridade Monárquica',
        tipoAcao: 'Ação',
        custoPM: 4,
        area: '6m',
        duracao: '2 turnos',
        danoEfeito: 'Inimigos sofrem -3 de Vantagem em ataques e testes; perdem 1 ação no primeiro turno (falha em Vontade)',
        descricao: 'Exala a aura monárquica avassaladora do Wyrm. Oponentes tremem perante o comando do soberano: sofrem -3 de Vantagem em ações e perícias, e se falharem em Vontade, hesitam e perdem 1 ação na primeira rodada.',
        origemOuClasse: 'Devoção: Rei Pálido'
      },
      {
        id: 'rei-9',
        nome: 'Decreto Supremo',
        tipoAcao: 'Ação',
        custoPM: 6,
        alcance: '10m',
        testeAcerto: '1d20 + Sabedoria ou Inteligência',
        danoEfeito: '10d8 + Inteligência de energia pálida (alvo Imobilizado e Silenciado por 2 turnos)',
        descricao: 'Manifesta uma lâmina colossal rúnica de pura energia pálida que desaba sobre o réu com a força da lei de Hallownest. Causa 10d8 + INT de dano e anula as magias e deslocamento da criatura por 2 turnos. Caso o alvo tenha menos de 30 PV, prostra-se de joelhos rendido perante o trono.',
        origemOuClasse: 'Devoção: Rei Pálido'
      },
      {
        id: 'rei-10',
        nome: 'Vontade Inabalável do Wyrm',
        tipoAcao: 'Especial',
        custoPM: 7,
        duracao: '3 turnos',
        danoEfeito: 'Imunidade mental e a atordoamento; +5 resistências, +4 Defesa, +4 Vantagem no acerto; Reação livre de 6d8 de contra-ataque rúnico',
        descricao: 'O devoto assume a clarividência e determinação absoluta do Grande Wyrm durante 3 turnos: totalmente imune a controles, ilusões e paralisia; ganha +5 em resistências, +4 na Defesa e +4 de Vantagem em acertos. Uma vez por turno, ao ser alvejado ou ver um aliado sofrer dano, pode disparar como Reação livre uma retaliação rúnica imediata de 6d8 de dano Pálido.',
        origemOuClasse: 'Devoção: Rei Pálido'
      }
    ]
  },
  {
    id: 'dama-branca',
    nome: 'A Dama Branca',
    titulo: 'Rainha da Raiz & O Florescer Eterno',
    simbolo: '🌸',
    corTema: 'emerald',
    descricao:
      'A consorte do Rei Pálido, um Ser Superior em forma de raízes imaculadas e flora viva. Deusa da germinação, regeneração vitalícia, carapaças vivas e proteção compassiva dos inocentes.',
    dogmaNome: 'O FLORESCER DA VIDA',
    dogmaCitacao: 'Toda semente merece a chance de germinar e florescer.',
    dogmaDescricao:
      'O devoto protege a flora ancestral e os seres feridos. Nunca deve exterminar uma criatura vegetal sem extrema necessidade, nem recusar socorro a quem sofre inocentemente perante seus olhos.',
    dadivas: [
      {
        id: 'dam-1',
        nome: 'Toque da Vida',
        tipoAcao: 'Passiva',
        custoPM: 0,
        descricao: 'Qualquer cura concedida por magias, itens de ervas ou habilidades do devoto é aumentada permanentemente em +1d6 PV.',
        origemOuClasse: 'Devoção: Dama Branca'
      },
      {
        id: 'dam-2',
        nome: 'Raízes Protetoras',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: '6m',
        duracao: '2 turnos',
        descricao: 'Raízes brancas imaculadas brotam do solo para abraçar um aliado: ele recebe +3 de Defesa e não pode ser empurrado ou derrubado.',
        origemOuClasse: 'Devoção: Dama Branca'
      },
      {
        id: 'dam-3',
        nome: 'Flor Delicada',
        tipoAcao: 'Ação',
        custoPM: 3,
        alcance: 'Toque ou 4m',
        danoEfeito: 'Concede 2d6 PV temporários e purifica 1 condição',
        descricao: 'Materializa uma flor alva imaculada no peito do alvo. Purifica condições negativas (Veneno, Enfraquecido, Lento) e adiciona barreira protetora.',
        origemOuClasse: 'Devoção: Dama Branca'
      },
      {
        id: 'dam-4',
        nome: 'Solo Fértil',
        tipoAcao: 'Ação',
        custoPM: 3,
        area: '4m',
        duracao: '2 turnos',
        descricao: 'O chão ao redor transforma-se em um leito de folhas e musgo curativo. Todos os aliados na área regeneram 1d8 PV no início de cada um dos seus turnos.',
        origemOuClasse: 'Devoção: Dama Branca'
      },
      {
        id: 'dam-5',
        nome: 'Bênção das Folhas',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: '6m',
        duracao: '3 turnos',
        descricao: 'Pétalas e folhagens envolvem o alvo em camuflagem botânica; concede +3 de Vantagem em testes de Furtividade e Sobrevivência.',
        origemOuClasse: 'Devoção: Dama Branca'
      },
      {
        id: 'dam-6',
        nome: 'Seiva Vital',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: 'Toque',
        danoEfeito: 'Recupera 2d8 + Sabedoria PV',
        descricao: 'Flui seiva pura de raiz para dentro das fraturas da carapaça do alvo, cicatrizando feridas graves instantaneamente.',
        origemOuClasse: 'Devoção: Dama Branca'
      },
      {
        id: 'dam-7',
        nome: 'Espinhos Reativos',
        tipoAcao: 'Especial',
        custoPM: 3,
        duracao: '3 turnos',
        descricao: 'Gavinhas com espinhos pontiagudos brotam da carapaça do devoto. Qualquer criatura que o acertar com ataque corpo a corpo sofre 1d8 de dano perfurante imediato.',
        origemOuClasse: 'Devoção: Dama Branca'
      },
      {
        id: 'dam-8',
        nome: 'Enraizamento da Presa',
        tipoAcao: 'Ação',
        custoPM: 4,
        alcance: '8m',
        testeAcerto: 'Força do alvo vs CD (10 + Sabedoria)',
        danoEfeito: 'Falha: Contido por 2 turnos e sofre 4d8 de dano perfurante/turno (drena vida para o devoto)',
        descricao: 'Grossas raízes alvas saltam da terra e empalam os membros do oponente. Além de imobilizado por 2 turnos, a cada início de turno a presa sofre 4d8 de dano perfurante que alimenta o devoto ou um aliado próximo em valor equivalente de PV.',
        origemOuClasse: 'Devoção: Dama Branca'
      },
      {
        id: 'dam-9',
        nome: 'Coração de Raiz',
        tipoAcao: 'Especial',
        custoPM: 5,
        duracao: '3 turnos',
        danoEfeito: '+35 PV temporários, regenera 2d8 PV/turno, reduz 5 de todo dano recebido e imunidade a Atordoamento/Derrubado',
        descricao: 'O devoto ancora seu ser nas raízes imortais da Rainha: ganha +35 PV temporários imaculados, regeneração ativa contínua de 2d8 PV por turno, imunidade completa a condições de deslocamento forçado e atordoamento, além de absorver 5 pontos de qualquer dano recebido.',
        origemOuClasse: 'Devoção: Dama Branca'
      },
      {
        id: 'dam-10',
        nome: 'Jardim Eterno',
        tipoAcao: 'Especial',
        custoPM: 8,
        area: '8m',
        duracao: '3 turnos',
        danoEfeito: 'Cura imediata: 8d8 + Sabedoria PV em todos os aliados e purificação total; Turnos seguintes: regenera 3d8 PV/turno e +4 Defesa; Inimigos sofrem 4d8 de espinhos ao agir e movimento reduzido a 2m',
        descricao: 'Materializa o santuário botânico sagrado da Dama Branca. No instante da invocação, todos os aliados na área recuperam 8d8 + Sabedoria PV e têm todas as aflições expurgadas. Pelos próximos 3 turnos, a clareira viva protege os companheiros com +4 Defesa e 3d8 PV/turno, enquanto gavinhas vorazes cortam qualquer invasor em 4d8 toda vez que este der um passo ou tentar um ataque.',
        origemOuClasse: 'Devoção: Dama Branca'
      }
    ]
  },
  {
    id: 'unn',
    nome: 'Unn',
    titulo: 'A Lesma Verdejante & Deusa de Greenpath',
    simbolo: '🍃',
    corTema: 'lime',
    descricao:
      'A divindade suave e ancestral de Greenpath (Caminho Verde). Suas mentes e sonhos fizeram o musgo, os espinhos verdes e as águas ácidas florescerem com vida pacífica e acolhedora.',
    dogmaNome: 'A SERENIDADE DO VERDE',
    dogmaCitacao: 'Repouse na lama e nas folhas; o verde tudo acolhe e tudo dissolve.',
    dogmaDescricao:
      'O devoto deve preservar a vegetação, os lagos ácidos e os caminhos de musgo. Jamais agir com pressa tola e destrutiva, e encontrar paz interior no silêncio da terra verde.',
    dadivas: [
      {
        id: 'unn-1',
        nome: 'Mente Serena',
        tipoAcao: 'Passiva',
        custoPM: 0,
        descricao: 'Você recebe +2 de Vantagem permanente em testes de Vontade contra efeitos de medo, pânico ou perturbação emocional.',
        origemOuClasse: 'Devoção: Unn'
      },
      {
        id: 'unn-2',
        nome: 'Forma de Unn',
        tipoAcao: 'Especial',
        custoPM: 2,
        duracao: '2 turnos',
        descricao: 'Seu corpo amolece numa silhueta sinuosa e esmeralda. Pode mover-se agachado em velocidade total e recebe +3 de Defesa contra projéteis e ataques à distância.',
        origemOuClasse: 'Devoção: Unn'
      },
      {
        id: 'unn-3',
        nome: 'Camuflagem de Musgo',
        tipoAcao: 'Ação',
        custoPM: 2,
        duracao: '3 turnos',
        descricao: 'Seu corpo se funde ao musgo das cavernas e folhagens: recebe +4 de Vantagem em testes de Furtividade enquanto estiver em ambientes naturais.',
        origemOuClasse: 'Devoção: Unn'
      },
      {
        id: 'unn-4',
        nome: 'Névoa Ácida',
        tipoAcao: 'Ação',
        custoPM: 3,
        alcance: 'Linha de 6m',
        testeAcerto: 'Reflexos vs CD (10 + Constituição)',
        danoEfeito: '2d8 + Constituição de dano corrosivo (falha = Cegueira por 1 turno)',
        descricao: 'Expele um jato borbulhante de ácido vegetal corrosivo que dissolve escudos e corrói juntas mecânicas.',
        origemOuClasse: 'Devoção: Unn'
      },
      {
        id: 'unn-5',
        nome: 'Sono Verdejante',
        tipoAcao: 'Ação',
        custoPM: 3,
        alcance: '6m',
        testeAcerto: 'Fortitude do alvo vs CD (10 + Sabedoria/CON)',
        danoEfeito: 'Falha: Adormecido por 1 turno',
        descricao: 'Libera esporos tranquilizantes colhidos das profundezas do lago de Unn, induzindo sono reparador e inércia.',
        origemOuClasse: 'Devoção: Unn'
      },
      {
        id: 'unn-6',
        nome: 'Banho Ácido Protetor',
        tipoAcao: 'Especial',
        custoPM: 3,
        duracao: '3 turnos',
        descricao: 'Torna-se totalmente imune a dano de ácidos e venenos líquidos cáusticos por 3 turnos, e seus ataques desferem +1d6 de dano ácido adicional.',
        origemOuClasse: 'Devoção: Unn'
      },
      {
        id: 'unn-7',
        nome: 'Bênção da Lesma',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: 'Toque ou 4m',
        danoEfeito: 'Cura 2d6 + Constituição PV',
        descricao: 'Uma película lubrificante restauradora fecha os poros da carapaça e expulsa todas as toxinas presentes no organismo.',
        origemOuClasse: 'Devoção: Unn'
      },
      {
        id: 'unn-8',
        nome: 'Cuspe Corrosivo',
        tipoAcao: 'Ação',
        custoPM: 4,
        alcance: '8m',
        testeAcerto: '1d20 + Sabedoria ou Constituição',
        danoEfeito: '6d8 + Constituição de dano ácido (-4 Defesa da carapaça e impede regeneração por 2 turnos)',
        descricao: 'Dispara um glóbulo borbulhante e concentrado das águas mais profundas de Greenpath. Dissolve a carapaça inimiga, reduzindo a Defesa do oponente em -4 e cauterizando feridas para bloquear qualquer regeneração por 2 turnos.',
        origemOuClasse: 'Devoção: Unn'
      },
      {
        id: 'unn-9',
        nome: 'Carapaça Macia Absorvente',
        tipoAcao: 'Reação',
        custoPM: 4,
        duracao: '3 turnos',
        danoEfeito: 'Reduz 10 de todo dano recebido (físico ou mágico); devolve 4d8 de dano ácido a atacantes corpo a corpo',
        descricao: 'Sua carapaça torna-se tão gomosa, maleável e resiliente quanto a própria forma de Unn: reduz qualquer dano sofrido em 10 pontos por 3 turnos. Qualquer criatura que desferir ataque corpo a corpo contra o devoto tem sua arma ou garras corroídas, sofrendo 4d8 de dano ácido automático pelo ricochete gomoso.',
        origemOuClasse: 'Devoção: Unn'
      },
      {
        id: 'unn-10',
        nome: 'Santuário das Águas Esmeraldas',
        tipoAcao: 'Especial',
        custoPM: 7,
        area: '8m',
        duracao: '3 turnos',
        danoEfeito: 'Cura 6d8 + CON PV e imunidade a ácidos/toxinas nos aliados; Inimigos sofrem 5d8 + CON de ácido/turno, ficam Lentos e Enfraquecidos',
        descricao: 'Ergue o leito primordial das águas sagradas de Greenpath em torno da batalha. Aliados são banhados e restaurados imediatamente em 6d8 + CON PV com imunidade a ácidos e venenos. Durante 3 turnos, o lodo esmeralda ferve contra opositores: sofrem 5d8 + CON de ácido no início de cada turno, têm movimento reduzido à metade e sofrem a condição Enfraquecido (falha em Fortitude).',
        origemOuClasse: 'Devoção: Unn'
      }
    ]
  },
  {
    id: 'coracao-pesadelo',
    nome: 'O Coração do Pesadelo',
    titulo: 'A Chama Escarlate & Trupe de Grimm',
    simbolo: '🔥',
    corTema: 'rose',
    descricao:
      'A entidade flamejante primordial que comanda o Reino dos Pesadelos e guia a Trupe de Grimm através dos reinos decaídos. Suas dádivas consomem a alma dos infiéis com chamas sobrenaturais: todas as dádivas ofensivas aplicam a condição Incendiado (Chamas do Pesadelo), e desferir magias ou dádivas contra alvos já em chamas provoca um violento Dano Extra de Combustão (+2d8 a +3d8 de Pesadelo).',
    dogmaNome: 'A DANÇA DO FOGO E DOS PESADELOS',
    dogmaCitacao: 'O ritual nunca deve cessar; queime com beleza e intensidade.',
    dogmaDescricao:
      'O devoto deve respeitar rituais solenes, jamais recusar um duelo de honra formal quando desafiado, e manter viva a chama da paixão e do mistério contra a apatia estéril.',
    dadivas: [
      {
        id: 'pes-1',
        nome: 'Dança Escarlate',
        tipoAcao: 'Passiva',
        custoPM: 0,
        descricao: 'Você recebe +2 de Vantagem permanente em testes de Iniciativa e Acrobacia, movendo-se com a postura cênica refinada dos mestres da trupe.',
        origemOuClasse: 'Devoção: Coração do Pesadelo'
      },
      {
        id: 'pes-2',
        nome: 'Fogo do Pesadelo',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: '8m',
        testeAcerto: '1d20 + Sabedoria ou Destreza',
        danoEfeito: '2d8 + Atributo de Fogo Escarlate + Incendiado (+2d8 Dano Extra se já em chamas)',
        condicaoAplicada: 'Incendiado',
        descricao: 'Dispara um arco teatral de chamas carmesins que arde com brasas sobrenaturais. Causa 2d8 + Atributo e aplica a condição Incendiado (Chamas do Pesadelo). Se o alvo já estiver Incendiado, sofre +2d8 de Dano Extra de Combustão imediato.',
        origemOuClasse: 'Devoção: Coração do Pesadelo'
      },
      {
        id: 'pes-3',
        nome: 'Chama da Trupe',
        tipoAcao: 'Ação',
        custoPM: 2,
        area: '6m',
        duracao: '3 turnos',
        descricao: 'Incendeia tochas invisíveis de pesadelo: dissipa sombras ilusórias, revela oponentes ocultos e impõe -2 de Vantagem em Vontade aos inimigos na luz.',
        origemOuClasse: 'Devoção: Coração do Pesadelo'
      },
      {
        id: 'pes-4',
        nome: 'Teletransporte de Fumaça',
        tipoAcao: 'Movimento',
        custoPM: 3,
        alcance: '6m',
        descricao: 'Desaparece instantaneamente em um turbilhão de cinzas rubras e rematerializa-se a até 6m de distância sem provocar ataques de reação.',
        origemOuClasse: 'Devoção: Coração do Pesadelo'
      },
      {
        id: 'pes-5',
        nome: 'Presença Teatral',
        tipoAcao: 'Ação',
        custoPM: 3,
        alcance: '6m',
        testeAcerto: 'Vontade do alvo vs CD (10 + Carisma/SAB)',
        danoEfeito: 'Falha: Fascinado (não pode atacar o devoto por 1 turno)',
        descricao: 'Realiza uma mesura dramática exalando aura magnética. O alvo fica subjugado pelo espetáculo e hesita em desferir golpes.',
        origemOuClasse: 'Devoção: Coração do Pesadelo'
      },
      {
        id: 'pes-6',
        nome: 'Chicote Carmesim',
        tipoAcao: 'Ação',
        custoPM: 3,
        alcance: '4m',
        testeAcerto: '1d20 + Destreza ou Luta',
        danoEfeito: '2d8 + Atributo de fogo (puxa ou derruba) + Incendiado (+2d8 Dano Extra se já em chamas)',
        condicaoAplicada: 'Incendiado',
        descricao: 'Estala um chicote longo de chamas incandescentes que laça e desestabiliza a carapaça do alvo, puxando-o ou derrubando-o e aplicando Incendiado (Chamas do Pesadelo). Causa +2d8 de Dano Extra de Combustão em alvos já em chamas.',
        origemOuClasse: 'Devoção: Coração do Pesadelo'
      },
      {
        id: 'pes-7',
        nome: 'Pirocinese Escarlate',
        tipoAcao: 'Ação',
        custoPM: 4,
        alcance: '10m',
        testeAcerto: '1d20 + Sabedoria (3 morcegos)',
        danoEfeito: '1d8 + Sabedoria cada + Incendiado (+2d8 Dano Extra de Combustão)',
        condicaoAplicada: 'Incendiado',
        descricao: 'Conjura três morcegos de fogo vermelho que voam em trajetória curva e atingem os alvos com precisão cirúrgica. Cada morcego que atingir inflige a condição Incendiado (Chamas do Pesadelo). Em alvo já em chamas, despoleta +2d8 de Dano Extra de Combustão imediato.',
        origemOuClasse: 'Devoção: Coração do Pesadelo'
      },
      {
        id: 'pes-8',
        nome: 'Manto de Morcegos',
        tipoAcao: 'Reação',
        custoPM: 4,
        danoEfeito: 'Anula o ataque, recua 6m e explode na origem: 4d8 Fogo do Pesadelo + Incendiado (+3d8 Dano Extra se já em chamas)',
        condicaoAplicada: 'Incendiado',
        descricao: 'Ao ser alvejado por qualquer ataque inimigo, desmancha o próprio corpo em uma revoada de morcegos carmesins rodopiantes: anula integralmente o golpe recebido, recua até 6m para qualquer ponto seguro e deixa uma deflagração de brasas de 4d8 de Fogo do Pesadelo na origem, aplicando Incendiado (Chamas do Pesadelo) a todos os inimigos ali presentes (+3d8 Dano Extra de Combustão se já em chamas).',
        origemOuClasse: 'Devoção: Coração do Pesadelo'
      },
      {
        id: 'pes-9',
        nome: 'Pilares de Fogo Escarlate',
        tipoAcao: 'Ação',
        custoPM: 6,
        area: '6m',
        testeAcerto: 'Reflexos vs CD (10 + Sabedoria ou Carisma)',
        danoEfeito: '8d8 + Sabedoria de Fogo do Pesadelo + Incendiado (+3d8 Dano Extra de Combustão)',
        condicaoAplicada: 'Incendiado',
        descricao: 'Colunas monumentais de fogo escarlate do Pesadelo irrompem violentamente do solo com o rufar dos tambores da Trupe. Causa 8d8 + Sabedoria de dano ígneo e incendeia todos os inimigos com fogo sobrenatural (2d6 + Atributo/turno por 2 turnos). Se o alvo já estiver Incendiado, as chamas sofrem detonação violenta, causando +3d8 de Dano Extra de Combustão imediato.',
        origemOuClasse: 'Devoção: Coração do Pesadelo'
      },
      {
        id: 'pes-10',
        nome: 'Avatar do Pesadelo',
        tipoAcao: 'Especial',
        custoPM: 8,
        duracao: '3 turnos',
        danoEfeito: '+5d8 de Fogo do Pesadelo em ataques, teletransporte livre 8m/rodada, voo e aura aterradora; aplica Incendiado e +3d8 Dano Extra de Combustão',
        condicaoAplicada: 'Incendiado',
        descricao: 'Você canaliza a forma suprema do Rei do Pesadelo: ganha asas de brasa pura, voo e +4m de deslocamento. Todos os seus ataques corporais ou mágicos desferem +5d8 de dano de Fogo do Pesadelo adicional e aplicam a condição Incendiado sobrenatural (2d6 + Atributo/turno por 2 turnos). Ataques desferidos contra alvos já incendiados desferem +3d8 de Dano Extra de Combustão. Inimigos que iniciarem o turno a até 6m devem passar em Vontade ou ficam Aterrorizados (sem agir por 1 turno). Uma vez por rodada, pode se teletransportar até 8m como ação livre.',
        origemOuClasse: 'Devoção: Coração do Pesadelo'
      }
    ]
  },
  {
    id: 'lorde-sombras',
    nome: 'O Lorde das Sombras',
    titulo: 'Vazio Unificado & O Deus dos Deuses',
    simbolo: '🌑',
    corTema: 'purple',
    descricao:
      'A entidade primordial nascida da união de todo o Vazio do Abismo sob uma única vontade. Força absoluta de quietude, ausência e escuridão inexorável que engole luzes e deuses.',
    dogmaNome: 'O SILÊNCIO DO ABISMO',
    dogmaCitacao: 'O Vazio não tem mente para pensar, nem vontade para quebrar; consuma o orgulho com a quietude.',
    dogmaDescricao:
      'O devoto deve abraçar a coragem silenciosa diante da morte e da dor, rejeitar a vaidade e extinguir seres corrompidos que tentem violar o equilíbrio do repouso primordial.',
    dadivas: [
      {
        id: 'som-1',
        nome: 'Imunidade ao Medo',
        tipoAcao: 'Passiva',
        custoPM: 0,
        descricao: 'Você é totalmente imune à condição Amedrontado e recebe +2 de Vantagem em testes de Vontade contra qualquer controle mental ou feitiço psíquico.',
        origemOuClasse: 'Devoção: Lorde das Sombras'
      },
      {
        id: 'som-2',
        nome: 'Tentáculos Abissais',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: '6m',
        testeAcerto: '1d20 + Sabedoria ou Força',
        danoEfeito: '2d8 + Atributo (Dano do Vazio) e puxa o alvo 2m em sua direção',
        descricao: 'Tentáculos viscosos de pura escuridão brotam das costas do devoto e estalam contra o alvo.',
        origemOuClasse: 'Devoção: Lorde das Sombras'
      },
      {
        id: 'som-3',
        nome: 'Manto Obscuro',
        tipoAcao: 'Ação',
        custoPM: 2,
        duracao: '1 turno',
        descricao: 'Envolve o corpo numa névoa densa de Vazio: ganha +3 de Defesa e pode atravessar espaços ocupados por inimigos sem provocar reações.',
        origemOuClasse: 'Devoção: Lorde das Sombras'
      },
      {
        id: 'som-4',
        nome: 'Olhar do Abismo',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: '8m',
        duracao: '1 turno',
        descricao: 'Fixa seus olhos sem pupilas no inimigo. O terror silencioso da nulidade impõe -3 de Vantagem no próximo ataque daquele alvo.',
        origemOuClasse: 'Devoção: Lorde das Sombras'
      },
      {
        id: 'som-5',
        nome: 'Fusão com as Sombras',
        tipoAcao: 'Ação',
        custoPM: 3,
        duracao: 'Até realizar ação hostil',
        descricao: 'Em qualquer área de iluminação fraca, penumbra ou escuridão, torna-se totalmente invisível e inaudível até desferir um ataque.',
        origemOuClasse: 'Devoção: Lorde das Sombras'
      },
      {
        id: 'som-6',
        nome: 'Golpe do Vazio',
        tipoAcao: 'Especial',
        custoPM: 3,
        danoEfeito: 'Dano da Arma + 3d6 de dano necrótico do Vazio',
        descricao: 'Banha sua lâmina com a substância negra do Abismo; o corte corroi a substância vital e a alma do inimigo.',
        origemOuClasse: 'Devoção: Lorde das Sombras'
      },
      {
        id: 'som-7',
        nome: 'Uivo das Profundezas',
        tipoAcao: 'Ação',
        custoPM: 4,
        area: 'Cone de 4m acima',
        testeAcerto: '1d20 + Sabedoria',
        danoEfeito: '3d8 + Sabedoria de dano do Vazio',
        descricao: 'Solta um uivo ressonante de sombras primordiais para o alto, despedaçando alvos aéreos e circundantes.',
        origemOuClasse: 'Devoção: Lorde das Sombras'
      },
      {
        id: 'som-8',
        nome: 'Regeneração Sombria',
        tipoAcao: 'Ação',
        custoPM: 4,
        danoEfeito: 'Recupera 5d8 + Sabedoria PV, remove aflições físicas e concede +15 PV temporários do Vazio',
        descricao: 'Uma massa negra e viscosa de Vazio primordial envolve as feridas da carapaça, estancando rupturas, curando 5d8 + Sabedoria PV e criando uma camada protetora com +15 PV temporários compostos de pura escuridão.',
        origemOuClasse: 'Devoção: Lorde das Sombras'
      },
      {
        id: 'som-9',
        nome: 'Correntes de Sombra',
        tipoAcao: 'Ação',
        custoPM: 6,
        alcance: '10m',
        testeAcerto: 'Força ou Vontade dos alvos vs CD (10 + Sabedoria)',
        danoEfeito: '7d8 + Sabedoria de dano do Vazio e alvos ficam Imobilizados e Asfixiados por 2 turnos (sofrendo 3d8/turno extra)',
        descricao: 'Garras colossais de matéria abissal sobem da terra e agarram até 3 inimigos. Causa 7d8 + Sabedoria de dano do Vazio imediato e prende as vítimas em escuridão sufocante por 2 turnos (falha em resistir: imobilizados e sofrendo 3d8 de dano a cada turno; sucesso sofre metade do dano inicial e não fica preso).',
        origemOuClasse: 'Devoção: Lorde das Sombras'
      },
      {
        id: 'som-10',
        nome: 'Ascensão do Lorde',
        tipoAcao: 'Especial',
        custoPM: 8,
        duracao: '3 turnos',
        danoEfeito: 'Impacto: 8d8 + Sabedoria em 6m; Turnos: Resistência Absoluta (metade de todo dano), +6d8 do Vazio nos ataques, alcance +3m; Execução cura 25 PV',
        descricao: 'Manifesta a colossal e terrível forma do Lorde das Sombras — o Deus dos Deuses. Ao despertar, uma onda aniquiladora de escuridão devora 8d8 + Sabedoria PV de todos os inimigos em 6m. Pelos próximos 3 turnos, você recebe Resistência Absoluta (reduz todo o dano sofrido à metade), seus ataques causam +6d8 de dano do Vazio com +3m de alcance. Se você abater qualquer inimigo nesta forma, sua essência é devorada, restaurando instantaneamente 25 PV ao devoto.',
        origemOuClasse: 'Devoção: Lorde das Sombras'
      }
    ]
  },
  {
    id: 'grande-mae-seda',
    nome: 'A Grande Mãe Seda',
    titulo: 'Mãe dos Fios & Deusa Cantora de Pharloom',
    simbolo: '🪡',
    corTema: 'amber',
    descricao:
      'A divindade primordial de Pharloom, tecedora da grande teia de seda e dona das melodias que regem os insetos da cidadela. Seus fios unem destinos, conferem agilidade sobre-humana e tecem proteções inquebráveis.',
    dogmaNome: 'A SINFONIA DOS FIOS',
    dogmaCitacao: 'Cada criatura é um ponto na tapeçaria; não desfie a canção antes do seu desfecho.',
    dogmaDescricao:
      'O devoto deve preservar a tecelagem sagrada, respeitar os artesãos e cantores, e cultivar lealdade aos pactos acordados, nunca cortando fios de amizade sem justo motivo.',
    dadivas: [
      {
        id: 'mae-1',
        nome: 'Fio da Intuição',
        tipoAcao: 'Passiva',
        custoPM: 0,
        descricao: 'Você recebe +2 de Vantagem permanente em testes de Intuição, Percepção e Acrobacia, sentindo vibrações no ar como numa teia invisível.',
        origemOuClasse: 'Devoção: Grande Mãe Seda'
      },
      {
        id: 'mae-2',
        nome: 'Fio Guia',
        tipoAcao: 'Movimento',
        custoPM: 2,
        alcance: '12m',
        descricao: 'Dispara um filamento cintilante de seda mágica e puxa seu corpo imediatamente até o ponto atingido ou traz um objeto leve até suas mãos.',
        origemOuClasse: 'Devoção: Grande Mãe Seda'
      },
      {
        id: 'mae-3',
        nome: 'Tecelagem Protetora',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: '6m',
        duracao: '3 turnos',
        descricao: 'Tece uma armadura etérea de seda dourada sobre si ou um aliado; concede +3 de Defesa por 3 turnos.',
        origemOuClasse: 'Devoção: Grande Mãe Seda'
      },
      {
        id: 'mae-4',
        nome: 'Teia Certeira',
        tipoAcao: 'Ação',
        custoPM: 2,
        alcance: '8m',
        duracao: '1 turno',
        descricao: 'Arremessa um nó de fios adesivos nas armas ou membros do adversário: impõe -3 de Vantagem no próximo ataque daquele inimigo.',
        origemOuClasse: 'Devoção: Grande Mãe Seda'
      },
      {
        id: 'mae-5',
        nome: 'Canção de Pharloom',
        tipoAcao: 'Ação',
        custoPM: 3,
        area: '6m',
        duracao: '2 turnos',
        descricao: 'Entoa uma harmonia sedosa suave que enche os corações de esperança: concede +2 de Vantagem em todos os testes dos aliados na área por 2 turnos.',
        origemOuClasse: 'Devoção: Grande Mãe Seda'
      },
      {
        id: 'mae-6',
        nome: 'Fios Ressonantes',
        tipoAcao: 'Ação',
        custoPM: 3,
        alcance: '6m',
        duracao: '3 turnos',
        descricao: 'Conecta você e um aliado com um fio harmônico de seda. Ambos ganham +2 de Defesa e qualquer dano sofrido por um pode ser dividido igualmente.',
        origemOuClasse: 'Devoção: Grande Mãe Seda'
      },
      {
        id: 'mae-7',
        nome: 'Agulha Dançante',
        tipoAcao: 'Ação',
        custoPM: 4,
        alcance: 'Linha de 6m',
        testeAcerto: '1d20 + Sabedoria ou Destreza',
        danoEfeito: '3d8 de dano perfurante perfurando todos os inimigos na linha',
        descricao: 'Arremessa uma agulha mágica de pura seda que atravessa em alta velocidade todos os inimigos alinhados.',
        origemOuClasse: 'Devoção: Grande Mãe Seda'
      },
      {
        id: 'mae-8',
        nome: 'Casulo Restaurador',
        tipoAcao: 'Ação',
        custoPM: 4,
        alcance: '6m',
        danoEfeito: 'Cura 6d8 + Sabedoria PV, remove condições negativas e concede +4 Defesa por 1 turno',
        descricao: 'Envolve um aliado ferido em um casulo dourado de pura seda tecida pelos serafins de Pharloom. Cura 6d8 + Sabedoria PV instantâneos, desfaz todas as condições prejudiciais e confere +4 de Defesa até o próximo turno.',
        origemOuClasse: 'Devoção: Grande Mãe Seda'
      },
      {
        id: 'mae-9',
        nome: 'Seda Cortante',
        tipoAcao: 'Ação',
        custoPM: 6,
        area: '6m',
        duracao: '3 turnos',
        danoEfeito: 'Dano inicial: 8d8 + Sabedoria de dano cortante; Terreno: 4d8 de dano cortante, Lento e Sangramento (1d8/turno) ao cruzar',
        descricao: 'Lança uma rede geométrica de filamentos monomoleculares cortantes como diamante sobre uma área de 6m. Causa 8d8 + Sabedoria de dano cortante imediato (Reflexos reduz à metade). A teia invisível persiste por 3 turnos: qualquer oponente que iniciar o turno ou se deslocar na área sofre 4d8 de dano cortante, perde metade do movimento e sofre sangramento contínuo de 1d8 PV por turno.',
        origemOuClasse: 'Devoção: Grande Mãe Seda'
      },
      {
        id: 'mae-10',
        nome: 'Sinfonia dos Fios Celestiais',
        tipoAcao: 'Especial',
        custoPM: 8,
        duracao: '3 turnos',
        danoEfeito: '+4 Defesa e +3m movimento aos aliados; +4d8 de Seda Sagrada nos ataques do grupo; 1 manipulação do destino por rodada (anula acerto ou garante crítico)',
        descricao: 'O devoto entrelaça os fios da causalidade com a canção suprema da Mãe Seda por 3 turnos: todos os aliados recebem +4 de Defesa, +3m de deslocamento e seus ataques causam +4d8 de dano sagrado extra. Além disso, uma vez por rodada, você pode puxar um fio do destino: transforme um acerto crítico inimigo em falha automática OU conceda um acerto crítico automático para um golpe aliado.',
        origemOuClasse: 'Devoção: Grande Mãe Seda'
      }
    ]
  },
  {
    id: 'criatura-do-abismo',
    nome: 'A Criatura do Abismo',
    titulo: 'Entidade Oculta do Sangue Vital e do Vazio',
    simbolo: '🧿',
    corTema: 'cyan',
    descricao:
      'Uma entidade cuja natureza permanece desconhecida, manifestada nas profundezas insondáveis do Abismo e no Lar dos Deuses, intimamente ligada ao Sangue Vital azul fluorescente e à massa silenciosa do Vazio primordial. Para seus devotos, a ausência de explicação é o cerne do mistério: o Abismo acolhe, muta e fortalece aqueles que se entregam ao seu influxo com oferendas de pura essência.',
    dogmaNome: 'DOGMA DA CRIATURA DO ABISMO',
    dogmaCitacao: 'Aquele que entrar nas profundezas deverá oferecer uma gota de sua própria essência ao Abismo antes de retornar à superfície.',
    dogmaDescricao:
      'O devoto deve realizar o ritual obrigatório de oferecer uma gota de sua própria essência (sangue, alma ou energia vital) às profundezas antes de retornar à superfície. Além disso, rege a segunda lei sagrada: nenhum devoto deverá permanecer exatamente igual após atravessar o Abismo — a mutação biológica e espiritual é venerada como prova viva de crescimento e comunhão.',
    dadivas: [
      {
        id: 'abyss-1',
        nome: 'Sangue Vital',
        tipoAcao: 'Movimento',
        custoPM: 2,
        danoEfeito: 'Recupera 2d6 + Constituição PV (Sangue Vital)',
        descricao:
          'Transforma parte da energia vital em Sangue Vital azul brilhante. Recupera 2d6 + Constituição PV (adicionados como pontos vitais de Sangue Vital ou cura direta).',
        origemOuClasse: 'Devoção: Criatura do Abismo'
      },
      {
        id: 'abyss-2',
        nome: 'Olhos do Deus',
        tipoAcao: 'Reação',
        custoPM: 2,
        duracao: '1 turno',
        descricao:
          'Quando fizer um teste de Percepção ou Investigação, recebe +5 de Vantagem. Durante 1 turno, você também consegue enxergar perfeitamente através de qualquer escuridão sobrenatural.',
        origemOuClasse: 'Devoção: Criatura do Abismo'
      },
      {
        id: 'abyss-3',
        nome: 'Mutação Divina',
        tipoAcao: 'Especial',
        custoPM: 3,
        duracao: '3 turnos',
        descricao:
          'A aparência do personagem sofre uma mutação sobrenatural abissal. Escolha um benefício por 3 turnos: +2 Força, +2 Destreza, +2 Inteligência, +2 Constituição ou +3m de deslocamento.',
        origemOuClasse: 'Devoção: Criatura do Abismo'
      },
      {
        id: 'abyss-4',
        nome: 'Sangue que Não Morre',
        tipoAcao: 'Reação',
        custoPM: 4,
        descricao:
          'Quando seus PV chegariam a 0, uma faísca pulsante de Sangue Vital o mantém de pé com 1d6 PV. Após isso, você fica sob a condição Desequilibrado. (Uso limitado a 1 vez por cena).',
        origemOuClasse: 'Devoção: Criatura do Abismo'
      },
      {
        id: 'abyss-5',
        nome: 'Tentáculos da Profundeza',
        tipoAcao: 'Ação',
        custoPM: 3,
        area: 'Área de 5m',
        testeAcerto: '1d20 + Sabedoria',
        danoEfeito: '3d8 + Sabedoria de dano de Vazio',
        descricao:
          'Emerge tentáculos de puro Vazio em uma área de 5m. Causa 3d8 + Sabedoria de dano. Alvos que falharem em um teste de Reflexos ficam com a condição Contido por 1 turno.',
        origemOuClasse: 'Devoção: Criatura do Abismo'
      },
      {
        id: 'abyss-6',
        nome: 'Núcleo de Sangue Vital',
        tipoAcao: 'Ação',
        custoPM: 3,
        duracao: '3 turnos',
        descricao:
          'Durante 3 turnos, um núcleo pulsante de fluido azul brota em seu peito: concede +2 Defesa, +2 Constituição e você recupera 1d6 PV automaticamente no começo do seu próprio turno.',
        origemOuClasse: 'Devoção: Criatura do Abismo'
      },
      {
        id: 'abyss-7',
        nome: 'Voz do Abismo',
        tipoAcao: 'Ação',
        custoPM: 4,
        alcance: '8m',
        descricao:
          'Escolha uma criatura a até 8m. Ela realiza um teste de Vontade. Em caso de falha, fica Atordoada por 1 turno. Se o alvo possuir ligação com o Vazio, sofre também 2d8 de dano de Vazio imediato.',
        origemOuClasse: 'Devoção: Criatura do Abismo'
      },
      {
        id: 'abyss-8',
        nome: 'Forma Abissal',
        tipoAcao: 'Ação',
        custoPM: 5,
        duracao: '3 turnos',
        danoEfeito: '+3 Força, +3 Destreza, +4 Defesa, +3d8 de dano de Vazio em ataques corpo a corpo, alcance +2m e +10 PV temporários de Sangue Vital/turno',
        descricao:
          'O corpo sofre uma mutação drástica, tornando-se uma quimera fluida de Vazio e carapaça de Sangue Vital por 3 turnos: ganha +3 Força, +3 Destreza, +4 Defesa, seus ataques ganham +2m de alcance e causam +3d8 de dano de Vazio. A cada início de turno nesta forma, sintetiza +10 PV temporários de Sangue Vital fluorescente.',
        origemOuClasse: 'Devoção: Criatura do Abismo'
      },
      {
        id: 'abyss-9',
        nome: 'Maré do Vazio',
        tipoAcao: 'Ação',
        custoPM: 7,
        area: 'Área de 8m',
        danoEfeito: '10d8 + Sabedoria de dano do Vazio; 50% do dano total é convertido em Sangue Vital (PV temporários) para o grupo; alvos ficam Desequilibrados e Cegos',
        descricao:
          'Uma onda titânica de Vazio líquido e Sangue Vital borbulhante explode ao redor do devoto em 8m. Causa 10d8 + Sabedoria de dano do Vazio (Reflexos reduz à metade). Inimigos que falharem no teste ficam Desequilibrados e Cegos por 1 turno. Exatamente 50% de todo o dano infligido é drenado e transformado em uma reserva de PV temporários de Sangue Vital distribuída entre o devoto e aliados próximos.',
        origemOuClasse: 'Devoção: Criatura do Abismo'
      },
      {
        id: 'abyss-10',
        nome: 'Olhar da Criatura',
        tipoAcao: 'Especial',
        custoPM: 8,
        alcance: '10m',
        duracao: '2 turnos',
        danoEfeito: '8d8 + Sabedoria de impacto psíquico abissal; Falha em Vontade: Horrorizados (sem ações/reações, -4 Defesa) por 2 turnos; Devoto recebe +30 PV temporários de Sangue Vital',
        descricao:
          'Você rasga o véu da realidade e manifesta os incontáveis olhos azuis bioluminescentes da Criatura do Abismo contemplando o campo. Todos os inimigos a até 10m sofrem 8d8 + Sabedoria de dano mental/abissal imediato e devem fazer teste de Vontade contra CD (10 + Sabedoria + bônus). Falha: entram em estado de Horror Absoluto, incapazes de realizar ações ou reações e com -4 na Defesa durante 2 turnos inteiros; Sucesso sofrem metade do dano e ficam Desequilibrados. O devoto recebe uma carapaça protetora de +30 PV temporários de Sangue Vital puro.',
        origemOuClasse: 'Devoção: Criatura do Abismo'
      }
    ]
  }
];

export const ALL_DEVOTION_GIFTS = SYSTEM_DEITIES.flatMap((d) => d.dadivas);
