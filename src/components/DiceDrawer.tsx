import React, { useState } from 'react';
import { RollResult } from '../types/rpg';
import { rollDice } from '../utils/dice';
import { Dices, X, RotateCcw, Volume2, Sparkles, AlertCircle } from 'lucide-react';

interface DiceDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  rollHistory: RollResult[];
  onClearHistory: () => void;
  onNewRoll: (result: RollResult) => void;
}

export const DiceDrawer: React.FC<DiceDrawerProps> = ({
  isOpen,
  onClose,
  rollHistory,
  onClearHistory,
  onNewRoll,
}) => {
  const [diceCount, setDiceCount] = useState(1);
  const [bonusMod, setBonusMod] = useState(0);
  const [advantage, setAdvantage] = useState<'normal' | 'vantagem' | 'desvantagem'>('normal');

  const handleQuickRoll = (sides: number) => {
    const formula = `${diceCount}d${sides}`;
    const rotulo = `Rolagem Rápida (${formula})`;
    const res = rollDice(formula, rotulo, 'Mesa de Dados', bonusMod, sides === 20 ? advantage : 'normal');
    onNewRoll(res);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 w-full sm:w-96 bg-neutral-950/95 border-l border-neutral-800 shadow-2xl z-50 flex flex-col backdrop-blur-md">
      {/* Header */}
      <div className="p-4 border-b border-neutral-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-cyan-950/80 border border-cyan-800/60 rounded-md text-cyan-400">
            <Dices className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-cinzel text-base font-bold text-neutral-100">
              Rolador de Dados
            </h3>
            <p className="text-xs text-neutral-500">Histórico e dados rápidos</p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-1.5 text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800 rounded-md transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Control panel: dice count, modifier, advantage */}
      <div className="p-4 border-b border-neutral-800/80 bg-neutral-900/40 space-y-3">
        <div className="flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-neutral-400">Qtd:</span>
            <div className="flex items-center bg-neutral-900 border border-neutral-800 rounded-md overflow-hidden">
              <button
                onClick={() => setDiceCount((prev) => Math.max(1, prev - 1))}
                className="px-2 py-1 text-neutral-300 hover:bg-neutral-800 cursor-pointer font-bold"
              >
                -
              </button>
              <span className="px-2.5 py-1 text-neutral-100 font-mono font-bold tabular-nums">
                {diceCount}
              </span>
              <button
                onClick={() => setDiceCount((prev) => Math.min(10, prev + 1))}
                className="px-2 py-1 text-neutral-300 hover:bg-neutral-800 cursor-pointer font-bold"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-neutral-400">Modificador:</span>
            <input
              type="number"
              value={bonusMod}
              onChange={(e) => setBonusMod(parseInt(e.target.value) || 0)}
              className="w-16 bg-neutral-900 border border-neutral-800 px-2 py-1 rounded text-center text-neutral-100 font-mono text-xs focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        {/* Advantage / Disadvantage toggle (for d20) */}
        <div className="grid grid-cols-3 gap-1 bg-neutral-900 p-1 rounded-lg border border-neutral-800 text-xs">
          <button
            onClick={() => setAdvantage('normal')}
            className={`py-1 rounded font-medium transition-colors cursor-pointer ${
              advantage === 'normal'
                ? 'bg-neutral-800 text-neutral-100 shadow-sm'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            Normal
          </button>
          <button
            onClick={() => setAdvantage('vantagem')}
            className={`py-1 rounded font-medium transition-colors cursor-pointer ${
              advantage === 'vantagem'
                ? 'bg-cyan-950 text-cyan-300 border border-cyan-800/40 shadow-sm'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            Vantagem
          </button>
          <button
            onClick={() => setAdvantage('desvantagem')}
            className={`py-1 rounded font-medium transition-colors cursor-pointer ${
              advantage === 'desvantagem'
                ? 'bg-rose-950 text-rose-300 border border-rose-800/40 shadow-sm'
                : 'text-neutral-400 hover:text-neutral-200'
            }`}
          >
            Desvantagem
          </button>
        </div>

        {/* Quick Dice buttons */}
        <div className="grid grid-cols-4 gap-2 pt-1">
          {[4, 6, 8, 10, 12, 20, 100].map((sides) => (
            <button
              key={sides}
              onClick={() => handleQuickRoll(sides)}
              className={`py-2 px-1 text-xs font-mono font-bold rounded-lg border transition-all cursor-pointer flex flex-col items-center justify-center ${
                sides === 20
                  ? 'col-span-2 bg-cyan-950/60 hover:bg-cyan-900/80 border-cyan-700/60 text-cyan-200 shadow-sm'
                  : 'bg-neutral-900 hover:bg-neutral-800 border-neutral-800 text-neutral-200'
              }`}
            >
              <span>{diceCount}d{sides}</span>
              {bonusMod !== 0 && (
                <span className="text-[10px] text-neutral-400">
                  {bonusMod > 0 ? `+${bonusMod}` : bonusMod}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Rolls History */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        <div className="flex items-center justify-between text-xs text-neutral-400 pb-1">
          <span>Histórico Recente</span>
          {rollHistory.length > 0 && (
            <button
              onClick={onClearHistory}
              className="hover:text-rose-400 flex items-center gap-1 cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Limpar</span>
            </button>
          )}
        </div>

        {rollHistory.length === 0 ? (
          <div className="h-48 flex flex-col items-center justify-center text-center text-neutral-500 text-xs p-4">
            <Dices className="w-8 h-8 stroke-1 text-neutral-600 mb-2" />
            <p>Nenhuma rolagem feita ainda.</p>
            <p className="text-[11px] text-neutral-600 mt-1">
              Clique nos atributos, ataques ou dados acima para rolar.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {rollHistory.map((roll) => (
              <div
                key={roll.id}
                className={`p-3 rounded-lg border text-xs space-y-1.5 transition-all ${
                  roll.critico
                    ? 'bg-amber-950/30 border-amber-500/50 shadow-sm shadow-amber-950/40'
                    : roll.desastre
                    ? 'bg-rose-950/30 border-rose-500/50'
                    : 'bg-neutral-900/80 border-neutral-800'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-neutral-200 truncate max-w-[190px]">
                    {roll.rotulo}
                  </span>
                  <span className="text-[10px] text-neutral-500 font-mono">
                    {new Date(roll.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </span>
                </div>

                {/* Roll Math */}
                <div className="flex items-center justify-between pt-1">
                  <div className="text-neutral-400 font-mono text-[11px]">
                    {roll.dados.length > 1 ? (
                      <span>
                        [d20: {roll.dados.join(', ')}]
                        {roll.modificador !== 0 && ` + ${roll.modificador}`}
                      </span>
                    ) : (
                      <span>
                        1d20({roll.dadoBase})
                        {roll.modificador !== 0 && (roll.modificador > 0 ? ` + ${roll.modificador}` : ` - ${Math.abs(roll.modificador)}`)}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    {roll.critico && (
                      <span className="text-[10px] uppercase font-bold text-amber-400 bg-amber-950/60 px-1.5 py-0.5 rounded border border-amber-600/40 flex items-center gap-1">
                        <Sparkles className="w-2.5 h-2.5" />
                        Crítico!
                      </span>
                    )}
                    {roll.desastre && (
                      <span className="text-[10px] uppercase font-bold text-rose-400 bg-rose-950/60 px-1.5 py-0.5 rounded border border-rose-600/40 flex items-center gap-1">
                        <AlertCircle className="w-2.5 h-2.5" />
                        Desastre!
                      </span>
                    )}
                    <span className="font-mono font-bold text-lg text-neutral-100 tabular-nums">
                      {roll.total}
                    </span>
                  </div>
                </div>

                {/* Damage calculation if rolled with attack */}
                {roll.detalheDano && (
                  <div className="pt-1.5 mt-1 border-t border-neutral-800/80 flex items-center justify-between text-neutral-300">
                    <span className="text-[11px] text-neutral-400">
                      Dano ({roll.detalheDano.formulaDano}):
                    </span>
                    <span className="font-mono font-bold text-rose-400 text-sm tabular-nums">
                      {roll.detalheDano.totalDano}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
