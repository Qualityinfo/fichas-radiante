import { Race } from '../types/rpg';

export const SYSTEM_RACES: Race[] = [
  {
    id: 'besouro-rigido',
    nome: 'Besouro Rígido',
    foco: 'Força, resistência e combate físico.',
    descricao: 'Dotados de carapaças densas e chifres massivos, os Besouros Rígidos são combatentes de linha de frente inabaláveis, sustentando o choque direto.',
    atributos: { forca: 3, constituicao: 1, sabedoria: -1 },
    armasBiologicas: [
      {
        nome: 'Chifres Massivos',
        descricao: 'Ao usar os chifres, recebe +5 de Vantagem em testes de Força. Considerados parte do corpo e não podem ser desarmados.',
        acerto: '1d20 + Luta',
        dano: '2d6 + Força',
        efeito: '+5 Vantagem em testes de Força com chifres.'
      }
    ],
    habilidadesRaciais: [
      {
        nome: 'Defesa Natural',
        descricao: 'Recebe uma Defesa base superior à média (+3 Defesa natural permanente).'
      }
    ],
    ajusteEstrutural: 'Os chifres são considerados parte do corpo e não podem ser desarmados. O bônus é restrito a ações em que os chifres realmente sejam usados.'
  },
  {
    id: 'besouro-explosivo',
    nome: 'Besouro Explosivo',
    foco: 'Velocidade e ataques químicos à distância.',
    descricao: 'Capazes de destilar glândulas cáusticas e voláteis, disparam projéteis químicos com alta pressão e precisão.',
    atributos: { destreza: 3, forca: 1, carisma: -1 },
    armasBiologicas: [
      {
        nome: 'Bombardeio Químico',
        descricao: 'Gasta uma ação completa para preparar e disparar um tiro químico a distância.',
        acerto: '1d20 + Pontaria',
        dano: '3d6 + Força',
        custo: '2 PM',
        efeito: 'Escalonamento: a cada 5 níveis, o dano aumenta em +2.'
      }
    ],
    habilidadesRaciais: [
      {
        nome: 'Glândulas Voláteis',
        descricao: 'Resistência química natural e capacidade de projetar substâncias corrosivas.'
      }
    ],
    ajusteEstrutural: 'Por depender de preparação, o Bombardeio não pode ser usado durante o mesmo turno em que a criatura realiza outra ação ofensiva principal.'
  },
  {
    id: 'tecela',
    nome: 'Tecelã',
    foco: 'Versatilidade, astúcia, mobilidade e Seda.',
    descricao: 'Mestras das artes antigas da Seda, as Tecelãs manipulam fios mágicos com inteligência ímpar e flexibilidade sobre-humana.',
    atributos: { carisma: 2, inteligencia: 2, forca: -1 },
    armasBiologicas: [
      {
        nome: 'Fábrica de Seda',
        descricao: 'Gasta uma ação normal para produzir Seda. Pode usá-la para atacar, defender ou se movimentar. Testes de utilização são com Inteligência; ataque com Pontaria.',
        acerto: '1d20 + Pontaria',
        dano: '1d8 + Carisma',
        efeito: 'Pode tecer fios para agarrar, criar apoios e ancorar movimentação.'
      }
    ],
    habilidadesRaciais: [
      {
        nome: 'Forma Esférica',
        descricao: 'Ao gastar uma ação, pode se enrolar para fugir; recebe +2 em testes de Destreza e Atletismo enquanto permanecer nessa forma.'
      }
    ],
    ajusteEstrutural: 'A quantidade de Seda produzida é considerada parte dos recursos naturais do corpo e não exige equipamento.'
  },
  {
    id: 'escorpiao',
    nome: 'Escorpião',
    foco: 'Combate físico, alcance e veneno.',
    descricao: 'Predadores encouraçados com pinças trituradoras e um ferrão letal carregado de toxinas paralisantes.',
    atributos: { constituicao: 1, inteligencia: 1, destreza: 1 },
    armasBiologicas: [
      {
        nome: 'Garras Prensais',
        descricao: 'Ao realizar ataques ou ações físicas utilizando as garras, recebe +2 em testes de Força. Uso: atacar, defender, escalar, segurar e empurrar.',
        acerto: '1d20 + Luta',
        dano: '2d6 + Força',
        efeito: '+2 em testes de Força (não aumenta dano).'
      },
      {
        nome: 'Ferrão Venenoso',
        descricao: 'Exclusivamente ofensiva, com alcance de 3 metros. Crítico: nova rolagem conforme o sistema. Veneno: dura 1d5 turnos e causa 2d8 de dano.',
        acerto: '1d20 + Destreza',
        dano: '3d6 + Força + Veneno (2d8 por 1d5 turnos)',
        efeito: 'Alcance 3m. Veneno persistente.'
      }
    ],
    habilidadesRaciais: [
      {
        nome: 'Garras e Cauda Dupla',
        descricao: 'Capaz de dividir foco entre contenção com as pinças e ataques mortais de ferrão.'
      }
    ],
    ajusteEstrutural: 'O ferrão não pode ser usado para agarrar, bloquear ou realizar ações utilitárias; isso mantém a distinção entre as duas armas biológicas.'
  },
  {
    id: 'caracol',
    nome: 'Caracol',
    foco: 'Magia e resistência através do casco.',
    descricao: 'Xamãs ancestrais que carregam em suas conchas rúnicas séculos de conhecimento arcano e reservas incomparáveis de Alma.',
    atributos: { inteligencia: 2, sabedoria: 2, destreza: -1 },
    armasBiologicas: [
      {
        nome: 'Casco Protetor',
        descricao: 'Gasta uma ação completa para entrar no casco. Enquanto estiver dentro, dobra seus PV temporariamente e recebe +3 Defesa.',
        efeito: 'Aumenta sobrevivência drasticamente em troca de ações manuais limitadas.'
      }
    ],
    habilidadesRaciais: [
      {
        nome: 'Reserva Arcana de Alma',
        descricao: 'Possui uma reserva de PM superior à média (+4 PM base).'
      },
      {
        nome: 'Sacrifício Vital',
        descricao: 'Pode utilizar a própria vida (PV) como recurso para realizar magias muito poderosas quando sem PM.'
      }
    ],
    ajusteEstrutural: 'Dentro do casco, suas ações ficam limitadas às capacidades permitidas pelo próprio casco.'
  },
  {
    id: 'baldur',
    nome: 'Baldur',
    foco: 'Resistência extrema e defesa.',
    descricao: 'Espécies pesadas e fossilizadas, famosas por se fechar em esferas impenetráveis e arremessar seu corpo maciço contra invasores.',
    atributos: { constituicao: 3, sabedoria: 1, inteligencia: -1 },
    armasBiologicas: [
      {
        nome: 'Rolamento Devastador',
        descricao: 'Precisa ser impulsionado por outra criatura para iniciar o ataque de rolamento.',
        acerto: '1d20 + Força',
        dano: '2d8 + Força combinada de ambos os personagens',
        efeito: 'Dano conjunto por impacto cinético.'
      }
    ],
    habilidadesRaciais: [
      {
        nome: 'Forma de Bola',
        descricao: 'Ao entrar nessa forma, recebe +6 Defesa e +10 PV temporários. Restringe ações que dependam de membros e visão normal.'
      },
      {
        nome: 'Defesa Natural',
        descricao: 'Carapaça fóssil que confere +2 na Defesa base permanente.'
      }
    ],
    ajusteEstrutural: 'O bônus de +6 Defesa e +10 PV existe enquanto estiver na Forma de Bola.'
  },
  {
    id: 'louva-deus',
    nome: 'Louva-deus',
    foco: 'Velocidade, agressividade e dano corpo a corpo.',
    descricao: 'Aristocratas guerreiros da Vila dos Louva-deus, honrados e letais com suas foices naturais e reflexos vertiginosos.',
    atributos: { destreza: 2, sabedoria: 1, carisma: 1, constituicao: -1 },
    armasBiologicas: [
      {
        nome: 'Braços de Louva-deus',
        descricao: 'Armas naturais cortantes rápidas. Pode utilizar Força ou Destreza em testes de Luta.',
        acerto: '1d20 + Luta (usa Força ou Destreza)',
        dano: '3d6 + Destreza',
        efeito: 'Lâminas biológicas velozes.'
      }
    ],
    habilidadesRaciais: [
      {
        nome: 'Fluxo de Batalha',
        descricao: 'Gasta 3 PM e uma ação completa para preparar o Fluxo. O dano dos ataques é multiplicado por 2 durante o efeito. No Surto, pode chegar a 3x!'
      }
    ],
    ajusteEstrutural: 'O Fluxo exige preparação e concentração; sofrer uma condição que impeça a ação ou concentração encerra o efeito.'
  },
  {
    id: 'mariposa',
    nome: 'Mariposa',
    foco: 'Magia, mobilidade aérea e poder ancestral.',
    descricao: 'Tribo ancestral ligada à luz onírica da Radiância. Suas asas etéreas concedem voo e manifestação de lâminas sagradas de luz.',
    atributos: { inteligencia: 2, carisma: 2, sabedoria: 1, forca: -2 },
    armasBiologicas: [
      {
        nome: 'Invocação de Lâminas Oníricas',
        descricao: 'Invoca 5 lâminas radiantes e dispara cada uma em alta velocidade.',
        acerto: '1d20 + Sabedoria (por lâmina)',
        dano: '1d10 + Inteligência (por lâmina)',
        custo: '5 PM',
        efeito: 'Dispara 5 projéteis de pura essência luminosa.'
      }
    ],
    habilidadesRaciais: [
      {
        nome: 'Voo Natural',
        descricao: 'Recebe +3 Destreza e +4 Defesa enquanto estiver voando.'
      },
      {
        nome: 'Magias de Alto Nível',
        descricao: 'Quando uma magia normalmente exigir custo em vida, a Mariposa pode utilizar PM em vez de sacrificar PV.'
      }
    ],
    ajusteEstrutural: 'A baixa Força é mantida como contrapeso principal; o bônus de voo permanece expressivo.'
  },
  {
    id: 'formiga',
    nome: 'Formiga',
    foco: 'Combate, cooperação e adaptabilidade.',
    descricao: 'Soldados disciplinados de colônias subterrâneas, com mandíbulas devastadoras e ligação leal à vontade da Rainha.',
    atributos: { forca: 3, destreza: 2, sabedoria: -1, inteligencia: -1 },
    armasBiologicas: [
      {
        nome: 'Garras, Patas e Presas',
        descricao: 'Em habilidades e ataques corpo a corpo, recebe +3 de Vantagem nos testes físicos apropriados.',
        acerto: '1d20 + Luta (+3 Vantagem)',
        dano: '2d8 + Força',
        efeito: '+3 Vantagem em manobras e golpes corporais.'
      }
    ],
    habilidadesRaciais: [
      {
        nome: 'Comando da Rainha',
        descricao: 'Dura 2 turnos e custa 3 PM. Recebe +2 no objetivo escolhido (ataque, dano, conversa, raciocínio). A cada 5 níveis, bônus aumenta +2.'
      }
    ],
    ajusteEstrutural: 'Comando da Rainha só pode manter um objetivo escolhido por vez.'
  },
  {
    id: 'inseto-artificial-seda',
    nome: 'Inseto Artificial — Seda',
    foco: 'Constructo de fios e flexibilidade dinâmica.',
    descricao: 'Entidade sintetizada a partir de teias ancestrais de Pharloom, capaz de incorporar armamentos à sua própria matéria de fibra.',
    atributos: { carisma: 2, destreza: 2 },
    armasBiologicas: [
      {
        nome: 'Corpo de Seda e Lançamento',
        descricao: 'Pode unir uma arma empunhada à própria Seda, somando o dano da arma ao dano da Seda. Gasta ação completa para lançar a arma presa por Seda, causando o DOBRO do dano da arma e da Seda. A arma retorna no fim do turno.',
        acerto: '1d20 + Pontaria ou Destreza',
        dano: '2x (Dano da Arma + Dano da Seda)',
        efeito: 'Retorno automático no fim do turno.'
      }
    ],
    habilidadesRaciais: [
      {
        nome: 'Mobilidade de Tecelagem',
        descricao: 'Pode utilizar a Seda para se projetar e movimentar velozmente entre apoios.'
      }
    ],
    ajusteEstrutural: 'Exige uma arma física para produzir o dano adicional da arma; a habilidade não cria armas gratuitamente.'
  },
  {
    id: 'inseto-artificial-alma',
    nome: 'Inseto Artificial — Alma/Mana',
    foco: 'Canalizador vivo de essência espiritual.',
    descricao: 'Frasco vivo criado nos laboratórios do Santuário das Almas, transbordando feitiços arcanos desde o seu nascimento.',
    atributos: { sabedoria: 2, inteligencia: 2 },
    armasBiologicas: [
      {
        nome: 'Espírito Vingativo Nato',
        descricao: 'Começa com a lendária magia Espírito Vingativo sem gastar habilidades da classe.',
        acerto: '1d20 + Pontaria + Inteligência',
        dano: '5d6 + Inteligência (+2 de dano a cada 5 níveis)',
        custo: '4 PM',
        efeito: 'Disparo de alma vingativa em alta potência.'
      }
    ],
    habilidadesRaciais: [
      {
        nome: 'Condensador de Alma',
        descricao: 'Facilidade para absorver e reter mana durante combates arcanos.'
      }
    ],
    ajusteEstrutural: 'A magia é concedida gratuitamente como característica racial, mas continua obedecendo às regras de alcance, linha de efeito e resistência.'
  },
  {
    id: 'inseto-artificial-musgo',
    nome: 'Inseto Artificial — Musgo',
    foco: 'Camuflagem vegetal e chicotes espinhosos.',
    descricao: 'Broto vivo moldado na exuberância verde de Greenpath, dotado de espinhos bioluminescentes e comunhão botânica.',
    atributos: { carisma: 2, destreza: 2 },
    armasBiologicas: [
      {
        nome: 'Espinhos Luminescentes',
        descricao: 'Chicote vegetal retrátil com até 5 metros de alcance. Escalonamento: a cada 3 níveis, o dano aumenta em +1.',
        acerto: '1d20 + Destreza',
        dano: '3d5 + Força',
        efeito: 'Alcance 5 metros.'
      }
    ],
    habilidadesRaciais: [
      {
        nome: 'Camuflagem Vegetal',
        descricao: 'Pode se camuflar no ambiente quando houver vegetação ou cobertura apropriada.'
      },
      {
        nome: 'Expansão Espinhosa',
        descricao: 'Dura 2 turnos, custa 3 PM e dobra o dano dos ataques corpo a corpo com espinhos.'
      }
    ],
    ajusteEstrutural: 'A camuflagem depende de ambiente compatível; não é invisibilidade absoluta.'
  },
  {
    id: 'inseto-artificial-sonhos',
    nome: 'Inseto Artificial — Sonhos',
    foco: 'Mobilidade etérea e invocação ampliada de lâminas.',
    descricao: 'Composto de tecido onírico condensado, flutuando como uma miragem e conjurando tempestades de espadas oníricas.',
    atributos: { carisma: 1, inteligencia: 2, sabedoria: 1 },
    armasBiologicas: [
      {
        nome: 'Invocação Ampliada de Lâminas',
        descricao: 'Invoca 8 lâminas em vez de 5, disparando contra múltiplos alvos ou concentrando fogo.',
        acerto: '1d20 + Sabedoria (cada lâmina)',
        dano: '1d10 + Inteligência (cada lâmina)',
        custo: '5 PM',
        efeito: '8 projéteis oníricos independentes.'
      }
    ],
    habilidadesRaciais: [
      {
        nome: 'Voo e Flutuação Onírica',
        descricao: 'Possui mobilidade aérea equivalente à das Mariposas (+3 Destreza e +4 Defesa voando).'
      }
    ],
    ajusteEstrutural: 'Esta origem não recebe automaticamente todos os benefícios das Mariposas, apenas as descritas expressamente.'
  },
  {
    id: 'inseto-artificial-pesadelos',
    nome: 'Inseto Artificial — Pesadelos',
    foco: 'Garras escarlates e fogo de pesadelo.',
    descricao: 'Nascido da Trupe de Grimm e do Coração do Pesadelo, arde em chamas carmesins e espinhos que brotam do solo.',
    atributos: { forca: 2, destreza: 1, carisma: 1 },
    armasBiologicas: [
      {
        nome: 'Garras de Lâminas',
        descricao: 'Ataques corpo a corpo cortantes carregados de fogo carmesim.',
        acerto: '1d20 + Luta',
        dano: '2d4 + Luta',
      },
      {
        nome: 'Espinhos Terrestres',
        descricao: 'Invoca 5 espinhos no chão do inimigo. Cada espinho exige teste individual de 1d20 + Furtividade.',
        acerto: '1d20 + Furtividade (por espinho)',
        dano: '2d6 + Carisma (por espinho)',
        efeito: 'Brotam do chão sob os pés do oponente.'
      },
      {
        nome: 'Espíritos de Tormento',
        descricao: 'Lança 4 espíritos consecutivamente. Cada um causa dano separado.',
        acerto: '1d20 + Pontaria (4 ataques)',
        dano: '1d7 de dano por espírito',
        custo: '4 PM',
      }
    ],
    habilidadesRaciais: [
      {
        nome: 'Chama do Circo Carmesim',
        descricao: 'Afinidade natural com dano de fogo e efeitos aterradores.'
      }
    ],
    ajusteEstrutural: 'Os espíritos são quatro ataques individuais e cada um pode acertar ou errar separadamente.'
  },
  {
    id: 'inseto-artificial-vazio',
    nome: 'Inseto Artificial — Vazio',
    foco: 'Massa informe de Vazio e tentáculos abissais.',
    descricao: 'Forjado na escuridão sob o Abismo, possui tentáculos informes capazes de transpassar o aço e imbuir feitiços.',
    atributos: { forca: 3, destreza: 2, constituicao: 1, sabedoria: -1 },
    armasBiologicas: [
      {
        nome: 'Tentáculos do Vazio',
        descricao: 'Alcance de até 3 metros. Podem segurar, atacar e auxiliar na locomoção. Escalonamento: +1 dano a cada 2 níveis.',
        acerto: '1d20 + Luta',
        dano: '4d5 + Força',
        efeito: 'Alcance 3m. Traciona e aprisiona.'
      }
    ],
    habilidadesRaciais: [
      {
        nome: 'Aprimoramento Abissal',
        descricao: 'Imbui o Vazio em uma arma durante 2 turnos, adicionando +4d5 + Força ao dano dos seus ataques.'
      },
      {
        nome: 'Infecção Abissal de Magias',
        descricao: 'Aplica o dano de Vazio (+4d5 + FOR) a magias aprendidas; os testes dessas magias tornam-se testes de Luta.'
      }
    ],
    ajusteEstrutural: 'Aprimoramento e Infecção são efeitos distintos e não podem ser acumulados na mesma ação.'
  },
  {
    id: 'maquina-sinos',
    nome: 'Máquina Insectoide de Sinos',
    foco: 'Corpo mecânico, ressonância sonora e blindagem.',
    descricao: 'Autômato mecânico de latão e engrenagens forjado nas forjas profundas de Pharloom, operado por sinos harmônicos.',
    atributos: { constituicao: 2, inteligencia: 2, destreza: -1 },
    armasBiologicas: [
      {
        nome: 'Sinos Mecânicos',
        descricao: 'Disparo de ondas de choque acústicas a até 6 metros.',
        acerto: '1d20 + Inteligência',
        dano: '2d8 + Inteligência',
        custo: '2 PM',
      },
      {
        nome: 'Forma Mecânica Compacta',
        descricao: 'Ação normal: +4 Defesa e +2 em testes de Constituição (limita ações manuais). Pode rolar em investida.',
        acerto: '1d20 + Força (em linha reta)',
        dano: '3d8 + Força',
        efeito: '+4 Defesa enquanto compactado.'
      }
    ],
    habilidadesRaciais: [
      {
        nome: 'Corpo Mecânico',
        descricao: 'Não respira, não come e possui imunidade a doenças e venenos biológicos comuns.'
      },
      {
        nome: 'Ressonância Acústica',
        descricao: '4 PM e 1 turno de preparação. Raio de 4m: falha em CON vs 10 + INT sofre 4d8 + INT e Atordoado por 1 turno (sucesso = metade).'
      },
      {
        nome: 'Canção Mecânica',
        descricao: '3 PM: Marcha (+2 Defesa), Guerra (+2 ataques) ou Concentração (+2 INT e SAB) para aliados em 4m por 2 turnos.'
      },
      {
        nome: 'Núcleo Mecânico',
        descricao: 'Ao chegar a 0 PV entra em Estado Inativo, podendo ser reparada com teste de 1d20 + Inteligência.'
      }
    ],
    ajusteEstrutural: 'Limitações: -2 Furtividade; não nada; cura biológica exige reparo mecânico apropriado.'
  },
  {
    id: 'abelhas',
    nome: 'Abelha',
    foco: 'Voo, combate coordenado e ferrão abdominal.',
    descricao: 'Nascidas nos salões dourados da Colmeia de Hallownest, operam com ferocidade disciplinada em formações aéreas.',
    atributos: { destreza: 2, constituicao: 1, inteligencia: 1, forca: -1 },
    armasBiologicas: [
      {
        nome: 'Ferrão Abdominal',
        descricao: 'Ataques corpo a corpo velozes usando a ponta do abdômen.',
        acerto: '1d20 + Destreza',
        dano: '2d6 + Destreza',
        efeito: 'Pode ser potencializado pela Investida Aérea.'
      }
    ],
    habilidadesRaciais: [
      {
        nome: 'Voo da Colmeia',
        descricao: 'Possui deslocamento aéreo de 8 metros. Voando, recebe +2 em testes de Destreza e ignora terreno terrestre.'
      },
      {
        nome: 'Investida Aérea',
        descricao: 'Se percorrer 4m em linha reta antes de atacar com o Ferrão, recebe +2 Vantagem no acerto e pode avançar 2m além do alvo.'
      },
      {
        nome: 'Defesa da Colmeia',
        descricao: 'Ao proteger aliado adjacente ou ponto estratégico, recebe +2 de Vantagem em Defesa e resistência física.'
      },
      {
        nome: 'Mente da Colmeia',
        descricao: '+2 Vantagem em coordenação, percepção de ameaças e ações em conjunto com aliados.'
      },
      {
        nome: 'Aço da Colmeia',
        descricao: '+2 Vantagem em testes de Inteligência para forja e manutenção de armas/armaduras de ouro e aço.'
      }
    ],
    variacoes: [
      {
        nome: 'Abelha Guardiã',
        descricao: 'Perde 2m de voo para receber +2 Defesa contra ataques físicos e +4 PV máximos.'
      },
      {
        nome: 'Abelha Soldado',
        descricao: 'Substitui Investida Aérea por Treinamento Militar (+2 Vantagem em Luta e Pontaria defendendo aliados).'
      }
    ],
    ajusteEstrutural: 'Ferrão biológico integrado ao abdômen com manobras em alta velocidade.'
  },
  {
    id: 'abissais',
    nome: 'Abissais',
    foco: 'Magia, mutação biológica e canalização do Vazio.',
    descricao:
      'Nascidos nas profundezas insondáveis do Abismo, os Abissais não são construtos artificiais, mas uma espécie biológica viva surgida naturalmente na escuridão primordial. Seus corpos quitinosos negros são maleáveis e capazes de remodelar a própria estrutura orgânica para suportar diferentes manifestações mágicas, tornando-os conjuradores adaptativos formidáveis.',
    atributos: {
      inteligencia: 2,
      sabedoria: 2,
      destreza: 1,
      constituicao: -1
    },
    armasBiologicas: [
      {
        nome: 'Espinhos do Abismo (Corpo a Corpo)',
        descricao:
          'Estruturas ósseas e quitinosas negras que brotam dos braços, costas ou tórax na forma de lâminas afiadas, garras, tentáculos curtos ou agulhas sombrias.',
        acerto: '1d20 + Luta ou Pontaria',
        dano: '2d8 + Força',
        efeito: 'Tipo: Vazio. Alcance: 3m. Forma customizável (lâminas, garras, tentáculos curtos ou espinhos).'
      },
      {
        nome: 'Espinhos Projetados (Distância)',
        descricao:
          'Projéteis pontiagudos de pura quitina abissal disparados sob pressão contra o alvo, dissolvendo-se em sombras após o impacto.',
        acerto: '1d20 + Pontaria',
        dano: '2d6 + Destreza',
        custo: 'Ação de Ataque',
        efeito: 'Tipo: Vazio. Alcance: 6m. Os espinhos desaparecem após o ataque.'
      }
    ],
    habilidadesRaciais: [
      {
        nome: 'Biologia Abissal',
        descricao:
          'Enxerga normalmente em escuridão absoluta; não sofre penalidade por ambientes sem luz; respira em ambientes onde praticamente não existe ar; possui +2 de Vantagem em testes de Ocultismo, Vontade e Sobrevivência relacionados ao Abismo ou Vazio; possui resistência natural a efeitos de Vazio.'
      },
      {
        nome: 'Mutabilidade Abissal',
        descricao:
          'Ação Especial, custo 2 PM, duração 3 turnos. O Abissal modifica biologicamente o próprio corpo através de uma mutação temporária ativa por vez: • Olhos do Abismo (+2 Vantagem Percepção e Pontaria, imune a ser surpreendido por inimigos visíveis); • Braços Abissais (+2 Vantagem Luta, +1m alcance corpo a corpo, segura objetos adicionais, +1d6 dano corpo a corpo); • Carapaça do Vazio (+3 Defesa, +2 Vantagem Fortitude, -2m deslocamento); • Pernas do Abismo (+3m deslocamento, +2 Vantagem Acrobacia, escala superfícies verticais, salto de até 5m); • Núcleo Arcano (+2 Vantagem em testes de magia, +2 dano de magias, porém sofre +1d6 de dano sempre que receber ataque de Vazio).'
      },
      {
        nome: 'Magia do Vazio — Infusão Abissal',
        descricao:
          'Sempre que lançar uma magia que cause dano, você pode alimentá-la com Vazio gastando PM adicionais: cada 1 PM gasto adiciona +1d8 de dano de Vazio puro (não afetado pela resistência ao elemento original da magia). Limite máximo de PM por magia: 1 + metade do nível do personagem (arredondado para baixo): Nv 1–2: 1 PM (+1d8); Nv 3–4: 2 PM (+2d8); Nv 5–6: 3 PM (+3d8); Nv 7–8: 4 PM (+4d8); Nv 9–10: 5 PM (+5d8); Nv 11–12: 6 PM (+6d8); Nv 13–14: 7 PM (+7d8); Nv 15–16: 8 PM (+8d8); Nv 17–18: 9 PM (+9d8); Nv 19–20: 10 PM (+10d8).'
      }
    ],
    variacoes: [
      {
        nome: 'Abissal Mutagênico',
        descricao:
          'Pode manter até duas mutações da Mutabilidade Abissal ativas simultaneamente pagando 3 PM na ativação.'
      },
      {
        nome: 'Abissal de Sangue Vital',
        descricao:
          'Possui afinidade com o fluido azul das profundezas: começa cada combate com +3 PV de Sangue Vital temporários.'
      }
    ],
    ajusteEstrutural:
      'Espécies biológicas vivas do Abismo. Suas mutações e espinhos são integrados à sua anatomia metamórfica.'
  }
];
