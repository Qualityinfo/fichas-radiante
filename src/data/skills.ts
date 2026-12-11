import { AttributeKey } from '../types/rpg';

export interface SystemSkillDef {
  id: string;
  nome: string;
  atributoChave: AttributeKey;
  descricao: string;
}

export const SYSTEM_SKILLS: SystemSkillDef[] = [
  // FORÇA
  {
    id: 'atletismo',
    nome: 'Atletismo',
    atributoChave: 'forca',
    descricao: 'Correr, escalar carapaças e paredes íngremes, nadar em fluidos e saltar grandes vãos.',
  },
  {
    id: 'luta',
    nome: 'Luta',
    atributoChave: 'forca',
    descricao: 'Ataques corpo a corpo com armas e ferrões, manobras de combate, agarrar e desarmar.',
  },

  // CONSTITUIÇÃO
  {
    id: 'fortitude',
    nome: 'Fortitude',
    atributoChave: 'constituicao',
    descricao: 'Resistir a venenos, toxinas, infecção, privação, cansaço extremo e impactos devastadores.',
  },
  {
    id: 'resistencia',
    nome: 'Resistência',
    atributoChave: 'constituicao',
    descricao: 'Aguentar dor prolongada, intempéries, esmagamento e manter a carapaça intacta sob pressão.',
  },
  {
    id: 'protecao',
    nome: 'Proteção',
    atributoChave: 'constituicao',
    descricao: 'Especialidade do Defensor: interceptar ataques a aliados, posturas de guarda, uso técnico de escudos e barreiras corporais.',
  },

  // DESTREZA
  {
    id: 'acrobacia',
    nome: 'Acrobacia',
    atributoChave: 'destreza',
    descricao: 'Equilíbrio em fios ou espinhos, saltos acrobáticos, esquivas velozes e escapar de amarras.',
  },
  {
    id: 'furtividade',
    nome: 'Furtividade',
    atributoChave: 'destreza',
    descricao: 'Mover-se sem emitir ruído, esconder-se nas sombras, camuflagem e emboscadas.',
  },
  {
    id: 'pontaria',
    nome: 'Pontaria',
    atributoChave: 'destreza',
    descricao: 'Ataques à distância com agulhas, projéteis químicos, arremessos e disparos com ferrão.',
  },
  {
    id: 'prestidigitacao',
    nome: 'Prestidigitação',
    atributoChave: 'destreza',
    descricao: 'Rapidez manual, bater carteiras de Geo, desarmar mecanismos simples e truques de agilidade com os dedos.',
  },
  {
    id: 'reflexos',
    nome: 'Reflexos',
    atributoChave: 'destreza',
    descricao: 'Esquiva instintiva, reação rápida a perigos repentinos, desvios no último instante e agilidade evasiva.',
  },
  {
    id: 'iniciativa',
    nome: 'Iniciativa',
    atributoChave: 'destreza',
    descricao: 'Prontidão e velocidade de reação ao início do combate para agir antes dos adversários.',
  },

  // INTELIGÊNCIA
  {
    id: 'investigacao',
    nome: 'Investigação',
    atributoChave: 'inteligencia',
    descricao: 'Analisar mecanismos, deduzir enigmas, decifrar inscrições antigas e inspecionar ruínas.',
  },
  {
    id: 'medicina',
    nome: 'Medicina',
    atributoChave: 'inteligencia',
    descricao: 'Tratar carapaças rachadas, estancar fluidos vitais, sintetizar antídotos e primeiros socorros.',
  },
  {
    id: 'oficio',
    nome: 'Ofício',
    atributoChave: 'inteligencia',
    descricao: 'Forjar ferrões com Minério Pálido, tecer armaduras de seda, fabricar amuletos e ferramentas.',
  },
  {
    id: 'tecnologia',
    nome: 'Tecnologia',
    atributoChave: 'inteligencia',
    descricao: 'Operar bondes de Hallownest, elevadores profundos, mecanismos a vapor e aparatos de Pharloom.',
  },
  {
    id: 'arcana',
    nome: 'Arcana',
    atributoChave: 'inteligencia',
    descricao: 'Conhecimento sobre os fluxos de Alma, energias antigas, selos mágicos e ritos transcendentais.',
  },
  {
    id: 'armadilhas',
    nome: 'Armadilhas',
    atributoChave: 'inteligencia',
    descricao: 'Especialidade do Caçador: criar armadilhas, esconder armadilhas, detectar armadilhas, preparar emboscadas e modificar mecanismos mortais.',
  },
  {
    id: 'inteligencia',
    nome: 'Inteligência',
    atributoChave: 'inteligencia',
    descricao: 'Raciocínio lógico apurado, conhecimento acadêmico geral e dedução estratégica.',
  },

  // SABEDORIA
  {
    id: 'percepcao',
    nome: 'Percepção',
    atributoChave: 'sabedoria',
    descricao: 'Notar perigos, pressentir presenças ocultas, escutar ruídos nas galerias e farejar ameaças.',
  },
  {
    id: 'sobrevivencia',
    nome: 'Sobrevivência',
    atributoChave: 'sabedoria',
    descricao: 'Rastrear presas, orientar-se nas cavernas e caminhos profundos, encontrar abrigo e alimento.',
  },
  {
    id: 'intuicao',
    nome: 'Intuição',
    atributoChave: 'sabedoria',
    descricao: 'Pressentir intenções ocultas, discernir mentiras de insetos e ter presságios sobre perigos.',
  },
  {
    id: 'vontade',
    nome: 'Vontade',
    atributoChave: 'sabedoria',
    descricao: 'Resistir a controle mental, influências da Infecção da Radiância, pânico e ilusões oníricas.',
  },
  {
    id: 'ocultismo',
    nome: 'Ocultismo',
    atributoChave: 'sabedoria',
    descricao: 'Conhecimento dos ritos dos Xamãs Caracóis, feitiços de Alma, Vazio e do Reino dos Sonhos.',
  },
  {
    id: 'purificacao',
    nome: 'Purificação',
    atributoChave: 'sabedoria',
    descricao: 'Especialidade do Clérigo: milagres floridos, canalização da bênção da Dama Branca, curar a Infecção e purificar corrupção.',
  },
  {
    id: 'natureza',
    nome: 'Natureza',
    atributoChave: 'sabedoria',
    descricao: 'Conhecimento sobre os ecossistemas de Hallownest, fungos, vegetação de Greenpath e ciclos biológicos.',
  },
  {
    id: 'sabedoria',
    nome: 'Sabedoria',
    atributoChave: 'sabedoria',
    descricao: 'Sensibilidade mística geral, clareza espiritual e comunhão com os mistérios das profundezas.',
  },

  // CARISMA
  {
    id: 'adestramento',
    nome: 'Adestramento',
    atributoChave: 'carisma',
    descricao: 'Especialidade do Domador: domesticar feras irracionais de Hallownest, acalmar criaturas e comandar companheiros animais.',
  },
  {
    id: 'performance',
    nome: 'Performance',
    atributoChave: 'carisma',
    descricao: 'Expressão teatral, oratória, tocar sinos, harpas de seda ou instrumentos musicais rítmicos.',
  },
  {
    id: 'persuasao',
    nome: 'Persuasão',
    atributoChave: 'carisma',
    descricao: 'Negociar acordos entre facções, pacificar conflitos, argumentação diplomática e etiqueta.',
  },
  {
    id: 'enganacao',
    nome: 'Enganação',
    atributoChave: 'carisma',
    descricao: 'Blefar, criar identidades falsas, ludibriar guardas e semear desinformação calculada.',
  },
  {
    id: 'intimidacao',
    nome: 'Intimidação',
    atributoChave: 'carisma',
    descricao: 'Impor autoridade por presença imponente, estalar de mandíbulas, ameaças e olhares penetrantes.',
  },
  {
    id: 'carisma',
    nome: 'Carisma',
    atributoChave: 'carisma',
    descricao: 'Presença social magnética, força de personalidade, liderança e influência direta.',
  },
  // Aliases de compatibilidade histórica
  {
    id: 'atuacao',
    nome: 'Atuação',
    atributoChave: 'carisma',
    descricao: 'Sinônimo de Performance. Expressão artística e presença cênica.',
  },
  {
    id: 'diplomacia',
    nome: 'Diplomacia',
    atributoChave: 'carisma',
    descricao: 'Sinônimo de Persuasão. Negociação e etiqueta política.',
  },
  {
    id: 'domesticacao',
    nome: 'Domesticação',
    atributoChave: 'carisma',
    descricao: 'Sinônimo de Adestramento. Manejo e vínculo com feras.',
  },
];

export const SYSTEM_CONDITIONS = [
  {
    id: 'desequilibrado',
    nome: 'Desequilibrado',
    descricao: 'Perda momentânea de estabilidade e abertura defensiva. Alvo recebe penalidade e é mais vulnerável a ataques pesados.',
    icone: 'Balance',
  },
  {
    id: 'atordoado',
    nome: 'Atordoado',
    descricao: 'Incapacidade momentânea; o personagem não pode executar normalmente ações que dependam de plena capacidade.',
    icone: 'Zap',
  },
  {
    id: 'contido',
    nome: 'Contido',
    descricao: 'Restrição de movimento; o personagem tem seu deslocamento limitado conforme a regra geral.',
    icone: 'Lock',
  },
  {
    id: 'oculto',
    nome: 'Oculto',
    descricao: 'Não está sendo percebido normalmente; atacar, sofrer dano ou realizar ação reveladora encerra a condição.',
    icone: 'EyeOff',
  },
  {
    id: 'amedrontado',
    nome: 'Amedrontado',
    descricao: 'Abalado por medo sobrenatural ou pesadelos. Sofre penalidades e hesita em avançar.',
    icone: 'Ghost',
  },
  {
    id: 'adormecido',
    nome: 'Adormecido',
    descricao: 'Sob efeito de sono ou névoa onírica. Fica vulnerável até ser acordado por ataque ou ação.',
    icone: 'Moon',
  },
  {
    id: 'exausto',
    nome: 'Exausto',
    descricao: 'Cansaço extremo após esforço colossal ou rito violento; mobilidade e testes reduzidos.',
    icone: 'AlertTriangle',
  },
  {
    id: 'incendiado',
    nome: 'Incendiado (Chamas do Pesadelo)',
    descricao:
      'Chamas sobrenaturais da Trupe de Grimm. Dano Contínuo: o alvo sofre 2d6 + Atributo de dano de Pesadelo no início do próprio turno durante 2 turnos (ignora proteções a fogo comum). Dano Extra de Combustão: sempre que um alvo Incendiado for atingido por qualquer magia (Xamã) ou dádiva divina ofensiva (Coração do Pesadelo), as chamas entram em combustão violenta, sofrendo +2d8 de Dano Extra de Pesadelo imediato (+3d8 se for magia/dádiva de círculo superior). Se o alvo for derrotado em chamas, explode liberando 2d6 de dano a inimigos em 2m. Teste contra CD com ação encerra o efeito.',
    icone: 'Flame',
  },
];
