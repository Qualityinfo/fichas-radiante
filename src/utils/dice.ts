import { RollResult } from '../types/rpg';

// Synthesizer Web Audio API for sound effects
class SoundFX {
  private ctx: AudioContext | null = null;

  private init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
  }

  playDiceRoll() {
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;

      // Realistic dice clatter (3 mini impacts)
      for (let i = 0; i < 3; i++) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(140 + Math.random() * 80 + i * 40, now + i * 0.05);
        gain.gain.setValueAtTime(0.08, now + i * 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.05 + 0.06);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + i * 0.05);
        osc.stop(now + i * 0.05 + 0.07);
      }
    } catch {
      // Audio autoplay restrictions or headless environment
    }
  }

  playCriticalSuccess() {
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, now); // D5
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.25); // A5
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.42);
    } catch {
      // ignore
    }
  }

  playSoulChime() {
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.15);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.36);
    } catch {
      // ignore
    }
  }
}

export const soundFX = new SoundFX();

export function rollDice(
  formula: string,
  rotulo: string,
  origem: string,
  modificadorExtra = 0,
  vantagem: 'normal' | 'vantagem' | 'desvantagem' = 'normal',
  danoFormula?: string,
  modificadorDano = 0,
  multiplicadorDano = 1
): RollResult {
  soundFX.playDiceRoll();

  // Se a fórmula começa com 1d20
  let dadoBase = Math.floor(Math.random() * 20) + 1;
  const dados: number[] = [dadoBase];

  if (vantagem === 'vantagem') {
    const second = Math.floor(Math.random() * 20) + 1;
    dados.push(second);
    dadoBase = Math.max(dadoBase, second);
  } else if (vantagem === 'desvantagem') {
    const second = Math.floor(Math.random() * 20) + 1;
    dados.push(second);
    dadoBase = Math.min(dadoBase, second);
  }

  const critico = dadoBase === 20;
  const desastre = dadoBase === 1;

  if (critico) {
    setTimeout(() => soundFX.playCriticalSuccess(), 100);
  }

  const total = dadoBase + modificadorExtra;

  let detalheDano: RollResult['detalheDano'] | undefined;
  if (danoFormula) {
    detalheDano = parseAndRollDamage(danoFormula, modificadorDano, critico, multiplicadorDano);
  }

  return {
    id: `roll-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    timestamp: Date.now(),
    origem,
    rotulo,
    formula,
    dadoBase,
    dados,
    modificador: modificadorExtra,
    total,
    critico,
    desastre,
    detalheDano,
  };
}

export function parseAndRollDamage(
  formula: string,
  modificadorAtributo = 0,
  critico = false,
  multiplicador = 1
) {
  // Ex: "2d6 + Força", "3d8 + Destreza", "1d10 + INT"
  const diceMatch = formula.match(/(\d+)d(\d+)/i);
  let totalDano = 0;
  const rolagens: number[] = [];

  if (diceMatch) {
    let qtd = parseInt(diceMatch[1], 10);
    const lados = parseInt(diceMatch[2], 10);

    // No crítico dobra a quantidade de dados!
    if (critico) {
      qtd *= 2;
    }

    for (let i = 0; i < qtd; i++) {
      const val = Math.floor(Math.random() * lados) + 1;
      rolagens.push(val);
      totalDano += val;
    }
  } else {
    // Default 1d8 se não encontrar
    const r = Math.floor(Math.random() * 8) + 1;
    rolagens.push(r);
    totalDano += r;
  }

  totalDano += modificadorAtributo;

  if (multiplicador > 1) {
    totalDano = totalDano * multiplicador;
  }

  return {
    formulaDano: multiplicador > 1 ? `(${formula}) × ${multiplicador} [DOBRADO]` : formula,
    totalDano: Math.max(1, totalDano),
    rolagens,
  };
}
