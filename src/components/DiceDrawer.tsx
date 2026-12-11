import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { RollResult } from '../types/rpg';
import { rollDice } from '../utils/dice';
import { Dices, X, RotateCcw, Sparkles, AlertCircle } from 'lucide-react';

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

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Dimmed backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-[2px] z-40"
          />

          {/* Sliding Hallownest Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="fixed inset-y-0 right-0 w-full sm:w-96 bg-[#080d1a]/95 border-l border-slate-700/60 shadow-2xl z-50 flex flex-col backdrop-blur-xl"
          >
            {/* Header */}
            <div className="p-4 border-b border-slate-800/90 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-sky-950/80 border border-sky-400/35 rounded-xl text-sky-300 shadow-sm">
                  <Dices className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-cinzel text-base font-bold text-slate-100">
                    Mesa de Dados
                  </h3>
                  <p className="text-xs text-slate-400">Rolagens rápidas e histórico</p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-1.5 text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                aria-label="Fechar Mesa de Dados"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Control panel: dice count, modifier, advantage */}
            <div className="p-4 border-b border-slate-800/80 bg-[#0b1222]/80 space-y-3">
              <div className="flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-slate-400">Qtd:</span>
                  <div className="flex items-center bg-[#060911] border border-slate-800 rounded-lg overflow-hidden">
                    <button
                      onClick={() => setDiceCount((prev) => Math.max(1, prev - 1))}
                      className="px-2.5 py-1 text-slate-300 hover:bg-slate-800 cursor-pointer font-bold"
                    >
                      -
                    </button>
                    <span className="px-2.5 py-1 text-slate-100 font-mono font-bold tabular-nums">
                      {diceCount}
                    </span>
                    <button
                      onClick={() => setDiceCount((prev) => Math.min(10, prev + 1))}
                      className="px-2.5 py-1 text-slate-300 hover:bg-slate-800 cursor-pointer font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-slate-400">Modificador:</span>
                  <input
                    type="number"
                    value={bonusMod}
                    onChange={(e) => setBonusMod(parseInt(e.target.value) || 0)}
                    className="w-16 bg-[#060911] border border-slate-800 px-2 py-1 rounded-lg text-center text-slate-100 font-mono text-xs focus:outline-none focus:border-sky-400"
                  />
                </div>
              </div>

              {/* Advantage / Disadvantage toggle (for d20) */}
              <div className="grid grid-cols-3 gap-1 bg-[#060911] p-1 rounded-xl border border-slate-800 text-xs">
                <button
                  onClick={() => setAdvantage('normal')}
                  className={`py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                    advantage === 'normal'
                      ? 'bg-slate-800 text-slate-100 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Normal
                </button>
                <button
                  onClick={() => setAdvantage('vantagem')}
                  className={`py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                    advantage === 'vantagem'
                      ? 'bg-sky-950 text-sky-300 border border-sky-500/40 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Vantagem
                </button>
                <button
                  onClick={() => setAdvantage('desvantagem')}
                  className={`py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
                    advantage === 'desvantagem'
                      ? 'bg-rose-950 text-rose-300 border border-rose-500/40 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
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
                    className={`py-2.5 px-1 text-xs font-mono font-bold rounded-xl border transition-all cursor-pointer active:scale-95 flex flex-col items-center justify-center ${
                      sides === 20
                        ? 'col-span-2 bg-gradient-to-r from-sky-950/90 to-cyan-950/80 hover:from-sky-900 hover:to-cyan-900 border-sky-400/50 text-sky-200 shadow-md shadow-sky-950/40'
                        : 'bg-[#0c1324] hover:bg-slate-800/90 border-slate-800 hover:border-slate-700 text-slate-200'
                    }`}
                  >
                    <span>{diceCount}d{sides}</span>
                    {bonusMod !== 0 && (
                      <span className="text-[10px] text-slate-400">
                        {bonusMod > 0 ? `+${bonusMod}` : bonusMod}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Rolls History */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-400 pb-1">
                <span className="font-medium">Histórico Recente</span>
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
                <div className="h-48 flex flex-col items-center justify-center text-center text-slate-500 text-xs p-4">
                  <Dices className="w-8 h-8 stroke-1 text-slate-600 mb-2" />
                  <p>Nenhuma rolagem feita ainda.</p>
                  <p className="text-[11px] text-slate-600 mt-1">
                    Clique nos atributos, ataques ou dados acima para rolar.
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {rollHistory.map((roll) => (
                    <motion.div
                      key={roll.id}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.16 }}
                      className={`p-3 rounded-xl border text-xs space-y-1.5 transition-all ${
                        roll.critico
                          ? 'bg-amber-950/35 border-amber-500/50 shadow-sm shadow-amber-950/40'
                          : roll.desastre
                          ? 'bg-rose-950/35 border-rose-500/50'
                          : 'bg-[#0c1324]/90 border-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-200 truncate max-w-[190px]">
                          {roll.rotulo}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono">
                          {new Date(roll.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                        </span>
                      </div>

                      {/* Roll Math */}
                      <div className="flex items-center justify-between pt-1">
                        <div className="text-slate-400 font-mono text-[11px]">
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
                            <span className="text-[10px] uppercase font-bold text-amber-300 bg-amber-950/70 px-1.5 py-0.5 rounded-md border border-amber-500/40 flex items-center gap-1">
                              <Sparkles className="w-2.5 h-2.5" />
                              Crítico!
                            </span>
                          )}
                          {roll.desastre && (
                            <span className="text-[10px] uppercase font-bold text-rose-300 bg-rose-950/70 px-1.5 py-0.5 rounded-md border border-rose-500/40 flex items-center gap-1">
                              <AlertCircle className="w-2.5 h-2.5" />
                              Desastre!
                            </span>
                          )}
                          <span className="font-mono font-bold text-lg text-slate-100 tabular-nums">
                            {roll.total}
                          </span>
                        </div>
                      </div>

                      {/* Damage calculation if rolled with attack */}
                      {roll.detalheDano && (
                        <div className="pt-1.5 mt-1 border-t border-slate-800/80 flex items-center justify-between text-slate-300">
                          <span className="text-[11px] text-slate-400">
                            Dano ({roll.detalheDano.formulaDano}):
                          </span>
                          <span className="font-mono font-bold text-rose-400 text-sm tabular-nums">
                            {roll.detalheDano.totalDano}
                          </span>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
