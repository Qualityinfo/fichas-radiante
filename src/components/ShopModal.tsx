import React, { useState } from 'react';
import {
  X,
  Search,
  Coins,
  Shield,
  Sword,
  Sparkles,
  ShoppingBag,
  ArrowRightLeft,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Filter,
  Plus
} from 'lucide-react';
import { Character, ItemEquipamento } from '../types/rpg';
import { ALL_SYSTEM_EQUIPMENT, SYSTEM_GEO_TIERS } from '../data/equipment';
import { calculateDerivedStats } from '../utils/calculations';

interface ShopModalProps {
  isOpen: boolean;
  onClose: () => void;
  character: Character | null;
  allCharacters?: Character[];
  onSelectCharacter?: (char: Character) => void;
  onUpdateCharacter?: (updated: Character) => void;
}

export const ShopModal: React.FC<ShopModalProps> = ({
  isOpen,
  onClose,
  character,
  allCharacters = [],
  onSelectCharacter,
  onUpdateCharacter,
}) => {
  const [activeTab, setActiveTab] = useState<'comprar' | 'vender'>('comprar');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('todos');
  const [tierFilter, setTierFilter] = useState<string>('todos');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  // Web Audio chime for purchasing
  const playCoinSound = () => {
    try {
      const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(880, ctx.currentTime); // A5
      osc.frequency.exponentialRampToValueAtTime(1320, ctx.currentTime + 0.12); // E6
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.28);
    } catch {
      // AudioContext may be restricted by autoplay policy
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  const characterStats = character ? calculateDerivedStats(character) : null;

  const handleBuyItem = (item: ItemEquipamento) => {
    if (!character || !onUpdateCharacter) return;
    const price = item.precoGeo ?? 20;

    if (character.geo < price) {
      showToast(`Geos insuficientes! Você precisa de ${price} Geos.`);
      return;
    }

    const currentDefesa = characterStats ? characterStats.defesa : 10;
    const isArmorOrShield = item.tipo === 'Armadura' || item.tipo === 'Escudo' || (typeof item.defesa === 'number' && item.defesa > 0);

    // Se for armadura ou escudo, desequipa outros do mesmo tipo para equipar o novo automaticamente
    const updatedEquips = character.equipamentos.map((e) => {
      if (isArmorOrShield && e.tipo === item.tipo && e.equipado) {
        return { ...e, equipado: false };
      }
      return e;
    });

    const newItemInstance: ItemEquipamento = {
      ...item,
      id: `${item.id}-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      equipado: isArmorOrShield ? true : false,
    };

    const updatedChar: Character = {
      ...character,
      geo: character.geo - price,
      equipamentos: [...updatedEquips, newItemInstance],
      atualizadoEm: Date.now(),
    };

    const newStats = calculateDerivedStats(updatedChar);

    playCoinSound();
    onUpdateCharacter(updatedChar);

    if (isArmorOrShield && typeof item.defesa === 'number') {
      showToast(`🛡️ Comprou e equipou "${item.nome}"! Sua Defesa foi atualizada imediatamente de ${currentDefesa} para ${newStats.defesa} (+${item.defesa})!`);
    } else {
      showToast(`Comprou "${item.nome}" por ${price} Geos!`);
    }
  };

  const handleSellItem = (item: ItemEquipamento) => {
    if (!character || !onUpdateCharacter) return;
    const originalPrice = item.precoGeo ?? 20;
    const resalePrice = Math.max(1, Math.floor(originalPrice * 0.5));
    const isEquippedArmorOrShield = item.equipado && (item.tipo === 'Armadura' || item.tipo === 'Escudo' || typeof item.defesa === 'number');

    const updatedEquips = character.equipamentos.filter((e) => e.id !== item.id);

    const updatedChar: Character = {
      ...character,
      geo: character.geo + resalePrice,
      equipamentos: updatedEquips,
      atualizadoEm: Date.now(),
    };

    const newStats = calculateDerivedStats(updatedChar);

    playCoinSound();
    onUpdateCharacter(updatedChar);
    if (isEquippedArmorOrShield) {
      showToast(`Vendeu "${item.nome}" por ${resalePrice} Geos. Defesa recalculada imediatamente para ${newStats.defesa}!`);
    } else {
      showToast(`Vendeu "${item.nome}" por ${resalePrice} Geos!`);
    }
  };

  const handleQuickAddGeo = (amount: number) => {
    if (!character || !onUpdateCharacter) return;
    const updatedChar: Character = {
      ...character,
      geo: Math.max(0, character.geo + amount),
      atualizadoEm: Date.now(),
    };
    onUpdateCharacter(updatedChar);
    playCoinSound();
    showToast(`${amount > 0 ? `+${amount}` : amount} Geos ajustados na carteira.`);
  };

  // Filtering for Buy tab
  const filteredCatalog = ALL_SYSTEM_EQUIPMENT.filter((item) => {
    const matchesSearch =
      item.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.descricao && item.descricao.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (item.caracteristica && item.caracteristica.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (item.categoriaArma && item.categoriaArma.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory =
      categoryFilter === 'todos'
        ? true
        : categoryFilter === 'armas'
        ? item.tipo === 'Arma'
        : categoryFilter === 'armaduras'
        ? item.tipo === 'Armadura'
        : categoryFilter === 'escudos'
        ? item.tipo === 'Escudo'
        : categoryFilter === 'amuletos'
        ? item.tipo === 'Amuleto'
        : categoryFilter === 'ferramentas'
        ? item.tipo === 'Ferramenta'
        : categoryFilter === 'consumiveis'
        ? item.tipo === 'Consumível' || item.tipo === 'Item'
        : true;

    const matchesTier = tierFilter === 'todos' ? true : item.faixaPreco === tierFilter;

    return matchesSearch && matchesCategory && matchesTier;
  });

  // Items owned by the character for Sell tab
  const characterInventory = character?.equipamentos || [];
  const filteredInventory = characterInventory.filter((item) => {
    return (
      item.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.descricao && item.descricao.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-neutral-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl w-full max-w-5xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header Bar */}
        <div className="px-5 py-4 bg-neutral-950/90 border-b border-neutral-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-950/70 border border-amber-500/50 flex items-center justify-center text-amber-300 shadow-md">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-cinzel font-bold text-neutral-100">
                  Armazém de Sly & Forja de Hallownest
                </h2>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30">
                  Mercado Oficial
                </span>
              </div>
              <p className="text-xs text-neutral-400 italic">
                “Cada Geo bem gasto é um dia a mais com a carapaça inteira nas profundezas.”
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Active Character & Geo display */}
            {character ? (
              <div className="flex items-center gap-3 bg-neutral-900/90 border border-neutral-700/80 rounded-xl px-3.5 py-1.5 shadow-inner">
                {allCharacters.length > 1 && onSelectCharacter && (
                  <select
                    value={character.id}
                    onChange={(e) => {
                      const found = allCharacters.find((c) => c.id === e.target.value);
                      if (found) onSelectCharacter(found);
                    }}
                    className="bg-neutral-800 text-xs text-neutral-200 rounded px-2 py-1 border border-neutral-700 focus:outline-none focus:border-amber-400"
                  >
                    {allCharacters.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.nome} ({c.geo} Geos)
                      </option>
                    ))}
                  </select>
                )}

                <div className="flex items-center gap-1.5 font-mono text-sm font-bold text-amber-300">
                  <Coins className="w-4 h-4 text-amber-400 fill-amber-400/30" />
                  <span>{character.geo.toLocaleString()}</span>
                  <span className="text-[11px] font-normal text-amber-400/80">Geos</span>
                </div>

                <div
                  className="flex items-center gap-1.5 font-mono text-xs sm:text-sm font-bold text-cyan-300 bg-neutral-950/80 px-2.5 py-1 rounded-lg border border-neutral-700/80 shadow-inner"
                  title="Defesa Atual do Personagem (recalculada imediatamente ao comprar armaduras e escudos)"
                >
                  <Shield className="w-3.5 h-3.5 text-amber-400" />
                  <span className="text-[10px] uppercase font-sans text-neutral-400 font-normal hidden sm:inline">Defesa:</span>
                  <span className="text-amber-200 text-sm sm:text-base">{characterStats?.defesa ?? 10}</span>
                </div>

                <button
                  onClick={() => handleQuickAddGeo(50)}
                  title="Encontrar +50 Geos nas galerias"
                  className="text-[11px] px-1.5 py-0.5 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 rounded border border-amber-500/30 cursor-pointer flex items-center gap-0.5"
                >
                  <Plus className="w-3 h-3" /> 50
                </button>
              </div>
            ) : (
              <div className="text-xs text-neutral-400 bg-neutral-900/80 px-3 py-1.5 rounded-lg border border-neutral-800">
                Modo Catálogo (Sem ficha ativa)
              </div>
            )}

            <button
              onClick={onClose}
              className="p-2 text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer"
              title="Fechar Loja"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Sub-Header: Tabs (Comprar vs Vender) & Search / Filters */}
        <div className="px-5 py-3 bg-neutral-900/90 border-b border-neutral-800/80 flex flex-wrap items-center justify-between gap-3">
          {/* Main Action Tabs */}
          <div className="flex items-center gap-1 bg-neutral-950 p-1 rounded-xl border border-neutral-800">
            <button
              onClick={() => setActiveTab('comprar')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'comprar'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Catálogo & Compra</span>
              <span className="text-[10px] px-1.5 py-0.2 bg-neutral-800 rounded-full font-mono">
                {ALL_SYSTEM_EQUIPMENT.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('vender')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'vender'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <ArrowRightLeft className="w-3.5 h-3.5" />
              <span>Vender Equipamento</span>
              <span className="text-[10px] px-1.5 py-0.2 bg-neutral-800 rounded-full font-mono">
                {characterInventory.length}
              </span>
            </button>
          </div>

          {/* Search Box */}
          <div className="flex items-center gap-2 flex-1 max-w-sm">
            <div className="relative w-full">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
              <input
                type="text"
                placeholder={activeTab === 'comprar' ? 'Buscar no catálogo da loja...' : 'Buscar no seu inventário...'}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-amber-500"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300 text-xs"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Category Pills (Only in Comprar tab) */}
        {activeTab === 'comprar' && (
          <div className="px-5 py-2.5 bg-neutral-950/50 border-b border-neutral-800/60 flex items-center justify-between gap-2 overflow-x-auto text-xs">
            <div className="flex items-center gap-1.5">
              {[
                { id: 'todos', label: 'Todos' },
                { id: 'armas', label: 'Armas' },
                { id: 'armaduras', label: 'Armaduras' },
                { id: 'escudos', label: 'Escudos' },
                { id: 'amuletos', label: 'Amuletos' },
                { id: 'ferramentas', label: 'Ferramentas' },
                { id: 'consumiveis', label: 'Consumíveis' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCategoryFilter(cat.id)}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    categoryFilter === cat.id
                      ? 'bg-neutral-800 text-neutral-100 font-semibold border border-neutral-700'
                      : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Price Tier selector */}
            <div className="flex items-center gap-1.5 text-neutral-400 text-[11px] shrink-0">
              <Filter className="w-3.5 h-3.5" />
              <span>Faixa:</span>
              <select
                value={tierFilter}
                onChange={(e) => setTierFilter(e.target.value)}
                className="bg-neutral-900 border border-neutral-800 text-neutral-200 rounded px-2 py-0.5 text-xs focus:outline-none focus:border-amber-400"
              >
                <option value="todos">Todas as Faixas</option>
                {SYSTEM_GEO_TIERS.map((t) => (
                  <option key={t.tier} value={t.tier}>
                    {t.tier} ({t.faixa})
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* Toast notification overlay */}
        {toastMessage && (
          <div className="mx-5 my-2 p-2.5 rounded-xl bg-amber-950/90 border border-amber-500/60 text-amber-200 text-xs flex items-center justify-between shadow-lg animate-in fade-in duration-150">
            <div className="flex items-center gap-2">
              <Coins className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{toastMessage}</span>
            </div>
            <button onClick={() => setToastMessage(null)} className="text-amber-400 hover:text-amber-100 text-xs">
              ✕
            </button>
          </div>
        )}

        {/* Main Content Scroll Area */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {/* COMPRAR TAB */}
          {activeTab === 'comprar' && (
            <>
              {filteredCatalog.length === 0 ? (
                <div className="py-16 text-center text-neutral-500 text-sm space-y-2">
                  <ShoppingBag className="w-8 h-8 mx-auto opacity-40 text-neutral-400" />
                  <p>Nenhum equipamento encontrado com os filtros selecionados.</p>
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setCategoryFilter('todos');
                      setTierFilter('todos');
                    }}
                    className="text-xs text-amber-400 hover:underline cursor-pointer"
                  >
                    Limpar todos os filtros
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {filteredCatalog.map((item) => {
                    const price = item.precoGeo ?? 20;
                    const canAfford = !character || character.geo >= price;
                    const ownedCount = character?.equipamentos.filter((e) => e.nome === item.nome).length || 0;

                    return (
                      <div
                        key={item.id}
                        className="bg-neutral-950/70 border border-neutral-800/90 hover:border-neutral-700 rounded-xl p-3.5 flex flex-col justify-between transition-all hover:bg-neutral-950 group"
                      >
                        <div className="space-y-2">
                          {/* Top: Type and Price */}
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                                  item.tipo === 'Arma'
                                    ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                                    : item.tipo === 'Armadura'
                                    ? 'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                                    : item.tipo === 'Escudo'
                                    ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/30'
                                    : item.tipo === 'Amuleto'
                                    ? 'bg-purple-500/10 text-purple-400 border border-purple-500/30'
                                    : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                                }`}>
                                  {item.tipo} {item.categoriaArma ? `· ${item.categoriaArma}` : ''}
                                </span>

                                {item.faixaPreco && (
                                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-neutral-800 text-neutral-400">
                                    {item.faixaPreco}
                                  </span>
                                )}
                              </div>

                              <h3 className="font-semibold text-sm text-neutral-100 group-hover:text-amber-200 transition-colors mt-1">
                                {item.nome}
                              </h3>
                            </div>

                            {/* Price Badge */}
                            <div className="flex items-center gap-1 font-mono font-bold text-amber-300 bg-amber-950/60 border border-amber-500/40 rounded-lg px-2.5 py-1 shrink-0">
                              <Coins className="w-3.5 h-3.5 text-amber-400 fill-amber-400/20" />
                              <span>{price}</span>
                            </div>
                          </div>

                          {/* Stats Summary */}
                          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-neutral-300">
                            {item.dano && (
                              <span className="px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-rose-300">
                                Dano: {item.dano}
                              </span>
                            )}
                            {item.defesa !== undefined && (
                              <span className="px-2 py-0.5 rounded bg-amber-950/60 border border-amber-500/50 text-amber-300 font-bold flex items-center gap-1">
                                <Shield className="w-3 h-3 text-amber-400" />
                                <span>Defesa: +{item.defesa}</span>
                                {characterStats && (
                                  <span className="text-[10px] text-amber-200/90 font-normal">
                                    (Defesa ➔ {(() => {
                                      const isArmorOrShield = item.tipo === 'Armadura' || item.tipo === 'Escudo' || (typeof item.defesa === 'number' && item.defesa > 0);
                                      const tempEquips = (character?.equipamentos || []).map((e) => {
                                        if (isArmorOrShield && e.tipo === item.tipo && e.equipado) {
                                          return { ...e, equipado: false };
                                        }
                                        return e;
                                      });
                                      const tempNew: ItemEquipamento = { ...item, id: 'temp-preview', equipado: true };
                                      const tempChar: Character = { ...character!, equipamentos: [...tempEquips, tempNew] };
                                      return calculateDerivedStats(tempChar).defesa;
                                    })()})
                                  </span>
                                )}
                              </span>
                            )}
                            {item.alcance && (
                              <span className="px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-400">
                                Alcance: {item.alcance}
                              </span>
                            )}
                            {item.penalidadeDeslocamento ? (
                              <span className="px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-amber-400">
                                -{item.penalidadeDeslocamento}m deslocamento
                              </span>
                            ) : null}
                            {item.encaixesAmuleto !== undefined && (
                              <span className="px-2 py-0.5 rounded bg-purple-950/50 border border-purple-800 text-purple-300">
                                {item.encaixesAmuleto} Encaixe{item.encaixesAmuleto > 1 ? 's' : ''}
                              </span>
                            )}
                            {(item.id === 'charm-pedra-xama' || item.id === 'charm-forca-inquebravel') && (
                              <span className="px-2 py-0.5 rounded bg-amber-950/80 border border-amber-600/70 text-amber-300 font-bold text-[10px]">
                                DANO DOBRADO (2×)
                              </span>
                            )}
                          </div>

                          {/* Properties */}
                          {item.propriedades && item.propriedades.length > 0 && (
                            <div className="flex flex-wrap gap-1 text-[11px] text-neutral-400">
                              {item.propriedades.map((prop, idx) => (
                                <span key={idx} className="bg-neutral-900 px-1.5 py-0.5 rounded border border-neutral-800">
                                  {prop}
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Description */}
                          {item.descricao && (
                            <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed">
                              {item.descricao}
                            </p>
                          )}
                        </div>

                        {/* Card Footer: Owned badge & Buy Button */}
                        <div className="mt-3 pt-2.5 border-t border-neutral-800/80 flex items-center justify-between gap-2">
                          <div className="text-[11px] text-neutral-500">
                            {ownedCount > 0 ? (
                              <span className="text-emerald-400 flex items-center gap-1 font-medium">
                                <CheckCircle2 className="w-3.5 h-3.5" /> No inventário ({ownedCount})
                              </span>
                            ) : (
                              <span>Não possui</span>
                            )}
                          </div>

                          <button
                            onClick={() => handleBuyItem(item)}
                            disabled={!character || !canAfford}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                              !character
                                ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
                                : canAfford
                                ? 'bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold shadow-md shadow-amber-950/30'
                                : 'bg-neutral-800 text-neutral-500 border border-neutral-700 cursor-not-allowed'
                            }`}
                          >
                            <Coins className="w-3.5 h-3.5" />
                            <span>{!character ? 'Ver Apenas' : canAfford ? 'Comprar' : 'Faltam Geos'}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {/* VENDER TAB */}
          {activeTab === 'vender' && (
            <>
              {!character ? (
                <div className="py-16 text-center text-neutral-500 text-sm">
                  Selecione uma ficha ativa para inspecionar e vender equipamentos do inventário.
                </div>
              ) : filteredInventory.length === 0 ? (
                <div className="py-16 text-center text-neutral-500 text-sm space-y-2">
                  <ArrowRightLeft className="w-8 h-8 mx-auto opacity-40 text-neutral-400" />
                  <p>O inventário de {character.nome} não possui itens correspondentes à busca.</p>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="p-3 bg-neutral-950/80 border border-neutral-800 rounded-xl flex items-center justify-between text-xs text-neutral-400">
                    <span>
                      Sly aceita comprar qualquer item por <strong>50% do valor de mercado em Geos</strong>.
                    </span>
                    <span className="font-mono text-neutral-300">
                      Total de itens: {characterInventory.length}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {filteredInventory.map((item) => {
                      const originalPrice = item.precoGeo ?? 20;
                      const resalePrice = Math.max(1, Math.floor(originalPrice * 0.5));

                      return (
                        <div
                          key={item.id}
                          className="bg-neutral-950/70 border border-neutral-800 rounded-xl p-3.5 flex items-center justify-between gap-3 hover:border-neutral-700 transition-colors"
                        >
                          <div className="space-y-1 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-neutral-800 text-neutral-300">
                                {item.tipo}
                              </span>
                              {item.equipado && (
                                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                                  Equipado
                                </span>
                              )}
                              <h4 className="font-semibold text-sm text-neutral-100">{item.nome}</h4>
                            </div>

                            <div className="flex items-center gap-3 text-xs text-neutral-400 font-mono">
                              <span>Novo: {originalPrice} Geo</span>
                              <span className="text-amber-400 font-semibold">
                                Reembolso: +{resalePrice} Geo
                              </span>
                            </div>

                            {item.descricao && (
                              <p className="text-xs text-neutral-500 line-clamp-1">{item.descricao}</p>
                            )}
                          </div>

                          <button
                            onClick={() => handleSellItem(item)}
                            className="px-3 py-2 bg-rose-950/50 hover:bg-rose-900/60 text-rose-300 border border-rose-800/60 hover:border-rose-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                          >
                            <Coins className="w-3.5 h-3.5 text-amber-400" />
                            <span>Vender (+{resalePrice})</span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer info bar */}
        <div className="px-5 py-3 bg-neutral-950 border-t border-neutral-800 flex items-center justify-between text-xs text-neutral-500">
          <div className="flex items-center gap-2">
            <Coins className="w-4 h-4 text-amber-400" />
            <span>Sistema oficial de moedas de Hallownest baseado em Geo.</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 rounded-lg text-xs font-semibold cursor-pointer"
          >
            Concluir Compras
          </button>
        </div>

      </div>
    </div>
  );
};
