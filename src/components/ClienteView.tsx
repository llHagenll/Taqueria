import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  Plus, 
  Minus, 
  ShoppingCart, 
  Trash2, 
  Flame, 
  Coffee, 
  Sparkles,
  AlertCircle,
  Truck
} from 'lucide-react';
import { Product, Category, CartItem } from '../types';

interface ClienteViewProps {
  products: Product[];
  onPlaceOrder: (items: { product: Product; quantity: number }[], customerName: string, tableNumber: string) => void;
  onShowConfetti: () => void;
}

export default function ClienteView({ products, onPlaceOrder, onShowConfetti }: ClienteViewProps) {
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [customerName, setCustomerName] = useState('');
  const [tableNumber, setTableNumber] = useState('04');
  const [orderSentMessage, setOrderSentMessage] = useState(false);

  // Filter products by selected category
  const filteredProducts = products.filter(p => !activeCategory || p.category === activeCategory);

  // Grouped products to show counts on category buttons
  const getCategoryCount = (cat: Category) => {
    return products.filter(p => p.category === cat && p.stock > 0).length;
  };

  const addToCart = (product: Product) => {
    if (product.stock <= 0) return;

    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      
      // Calculate current total quantity in cart vs actual product stock
      const currentQty = existing ? existing.quantity : 0;
      if (currentQty >= product.stock) return prev; // Cannot exceed physical stock

      if (existing) {
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number, maxStock: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.product.id === productId) {
          const newQty = item.quantity + delta;
          if (newQty <= 0) return null; // remove
          if (newQty > maxStock) return item; // limit to stock
          return { ...item, quantity: newQty };
        }
        return item;
      }).filter(Boolean) as CartItem[];
    });
  };

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    
    const clientName = customerName.trim() || 'Cliente Anon';
    
    // Send to central state
    onPlaceOrder(cart, clientName, tableNumber);
    
    // Visual confetti + notification path
    onShowConfetti();
    setOrderSentMessage(true);
    setCart([]);
    setCustomerName('');

    setTimeout(() => {
      setOrderSentMessage(false);
    }, 6000);
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative px-1 md:px-4">
      
      {/* LEFT SECTION (Categories / Menu & Listings) - Span 8 */}
      <div className="lg:col-span-8 space-y-8">
        
        {/* Banner de orden en camino */}
        <AnimatePresence>
          {orderSentMessage && (
            <motion.div 
              initial={{ opacity: 0, y: -40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-3xl p-6 shadow-2xl flex items-center gap-6 relative overflow-hidden"
            >
              <div className="p-4 bg-white/20 rounded-2xl">
                <Truck className="w-10 h-10 animate-bounce text-yellow-300" />
              </div>
              <div className="flex-1">
                <h4 className="text-2xl font-black tracking-tight flex items-center gap-2">
                  ¡Tu orden ya está en camino! 🌮🎉
                </h4>
                <p className="text-white/90 text-sm font-mono mt-1 mt-1">
                  Tu taquero experto está preparando todo al momento. ¡Prepárate para morder el sabor mexicano!
                </p>
              </div>
              <div className="absolute right-0 bottom-0 opacity-10 translate-x-10 translate-y-10">
                <Sparkles size={180} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* STEP 1: Categories selector */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-mono font-bold tracking-widest text-orange-600 uppercase">
              Paso 1: Seleccione Categoría
            </h3>
            {activeCategory && (
              <button 
                onClick={() => setActiveCategory(null)} 
                className="text-[10px] font-bold uppercase text-gray-400 hover:text-orange-600 transition-colors"
              >
                Ver Todo el Menú ({products.length})
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {(['Tacos', 'Bebidas', 'Productos Extra'] as Category[]).map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(isActive ? null : cat)}
                  className={`text-left p-5 rounded-2xl border-2 transition-all flex items-center justify-between group ${
                    isActive 
                      ? 'border-orange-500 bg-orange-50/50 shadow-md shadow-orange-100' 
                      : 'border-gray-100 hover:border-orange-200 bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-xl transition-colors ${isActive ? 'bg-orange-500 text-white' : 'bg-orange-50 text-orange-600'}`}>
                      {cat === 'Tacos' && <Flame className="w-5 h-5" />}
                      {cat === 'Bebidas' && <Coffee className="w-5 h-5" />}
                      {cat === 'Productos Extra' && <Sparkles className="w-5 h-5" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 group-hover:text-orange-600 transition-colors">{cat}</h4>
                      <p className="text-[10px] font-mono text-gray-400">
                        {getCategoryCount(cat)} Disponibles
                      </p>
                    </div>
                  </div>
                  <ChevronRight size={16} className={`text-gray-300 group-hover:text-orange-500 transition-colors ${isActive ? 'rotate-90' : ''}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* STEP 2: Product items list */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-xs font-mono font-bold tracking-widest text-gray-400 uppercase">
              {activeCategory ? `Menú de ${activeCategory}` : 'Todos los Productos del Menú'}
            </h3>
            <span className="text-[11px] font-mono text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
              {filteredProducts.length} deliciosas opciones
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((p) => {
                const inCart = cart.find(item => item.product.id === p.id);
                const isOutOfStock = p.stock <= 0;

                return (
                  <motion.div
                    layout
                    key={p.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className={`bg-white rounded-3xl p-6 border transition-all flex flex-col justify-between h-[210px] ${
                      isOutOfStock 
                        ? 'border-gray-100 opacity-60 bg-gray-50/50' 
                        : inCart 
                        ? 'border-orange-500 ring-2 ring-orange-500/10 shadow-lg' 
                        : 'border-gray-100 hover:border-gray-200 hover:shadow-xl'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <span className="text-[10px] uppercase font-mono font-bold tracking-widest bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">
                          {p.category}
                        </span>
                        {isOutOfStock ? (
                          <span className="text-[10px] font-mono font-bold uppercase text-red-500 bg-red-50 border border-red-200 px-3 py-1 rounded-full flex items-center gap-1">
                            <AlertCircle size={10} /> Por el momento no lo tenemos
                          </span>
                        ) : (
                          <span className="text-xs font-mono font-bold bg-orange-50 text-orange-600 border border-orange-100 px-3 py-1 rounded-full">
                            Quedan {p.stock} pzas
                          </span>
                        )}
                      </div>
                      <h4 className="text-xl font-bold text-gray-900 mt-3 tracking-tight">
                        {p.name}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                        {p.category === 'Tacos' && 'Con doble tortilla, cebolla picada fina, cilantro fresco y salsa de la casa.'}
                        {p.category === 'Bebidas' && 'Líquido frío servido al momento para acompañar tus taquitos.'}
                        {p.category === 'Productos Extra' && 'Complementa tu orden para llevar el sabor al máximo nivel.'}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                      <div className="text-xl font-mono font-extrabold text-gray-900">
                        ${p.price.toFixed(2)}
                      </div>

                      {isOutOfStock ? (
                        <button 
                          disabled
                          className="px-4 py-2 border border-dashed border-red-200 text-red-400 bg-red-50/50 text-[11px] font-mono font-bold uppercase rounded-xl cursor-not-allowed"
                        >
                          Agotado
                        </button>
                      ) : inCart ? (
                        <div className="flex items-center gap-1.5 bg-orange-50 border border-orange-100 rounded-xl p-1 shadow-inner">
                          <button 
                            onClick={() => updateQuantity(p.id, -1, p.stock)}
                            className="w-8 h-8 flex items-center justify-center bg-white text-orange-600 hover:bg-orange-500 hover:text-white rounded-lg shadow-sm transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-8 text-center font-mono font-bold text-sm text-orange-700">
                            {inCart.quantity}
                          </span>
                          <button 
                            onClick={() => updateQuantity(p.id, 1, p.stock)}
                            className="w-8 h-8 flex items-center justify-center bg-white text-orange-600 hover:bg-orange-500 hover:text-white rounded-lg shadow-sm transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => addToCart(p)}
                          className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider shadow-md hover:shadow-lg hover:shadow-orange-100 transition-all active:scale-95 flex items-center gap-2"
                        >
                          <Plus size={12} strokeWidth={3} /> Agregar
                        </button>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* RIGHT SIDEBAR (Active Order Window tray) - Span 4 */}
      <div className="lg:col-span-4 lg:sticky lg:top-20 space-y-6">
        <div className="bg-white rounded-3xl border border-gray-100 shadow-2xl p-6 overflow-hidden flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-gray-100 pb-5 mb-5">
              <div className="flex items-center gap-2">
                <ShoppingCart className="text-orange-500 w-5 h-5 animate-pulse" />
                <h3 className="font-extrabold text-sm uppercase tracking-wide text-gray-900">
                  Mi Orden Actual
                </h3>
              </div>
              <span className="bg-orange-50 text-orange-600 text-xs font-mono font-bold px-2.5 py-1 rounded-md">
                {cart.reduce((sum, item) => sum + item.quantity, 0)} Items
              </span>
            </div>

            {/* Cart Elements */}
            <div className="space-y-4 max-h-[290px] overflow-y-auto pr-2 custom-scrollbar">
              <AnimatePresence initial={false}>
                {cart.length === 0 ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-10"
                  >
                    <div className="w-16 h-16 bg-gray-50 border border-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-gray-400">
                      <ShoppingCart size={24} />
                    </div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                      Su carrito está vacío...
                    </p>
                    <p className="text-[11px] text-gray-400 mt-1 max-w-[210px] mx-auto">
                      Agrega ricos taquitos o bebidas refrescantes del menú del lado izquierdo.
                    </p>
                  </motion.div>
                ) : (
                  cart.map((item) => (
                    <motion.div
                      key={item.product.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex items-center justify-between border-b border-gray-50 pb-3"
                    >
                      <div className="flex-1 min-w-0 pr-3">
                        <h4 className="font-bold text-sm text-gray-900 truncate">{item.product.name}</h4>
                        <div className="flex items-center gap-2 mt-0.5 text-xs">
                          <span className="font-mono text-[10px] text-orange-600 font-bold bg-orange-50 px-1.5 py-0.5 rounded">
                            {item.quantity} pzas
                          </span>
                          <span className="text-gray-400">×</span>
                          <span className="font-mono text-gray-500">${item.product.price.toFixed(2)}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <div className="text-sm font-mono font-bold text-gray-900">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </div>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="p-1.5 text-gray-300 hover:text-red-500 transition-colors hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Checkout Info */}
          {cart.length > 0 && (
            <form onSubmit={handleCheckout} className="border-t border-gray-100 mt-6 pt-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">
                    Nombre Cliente
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Su nombre..."
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-3 py-2 text-xs font-bold outline-none ring-offset-2 focus:ring-2 focus:ring-orange-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">
                    Mesa
                  </label>
                  <select
                    value={tableNumber}
                    onChange={(e) => setTableNumber(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-3 py-2 text-xs font-bold outline-none"
                  >
                    {['01', '02', '03', '04', '05', '06', 'Para Llevar'].map((tbl) => (
                      <option key={tbl} value={tbl}>Mesa {tbl}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-4 space-y-2 border border-gray-100">
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Subtotal</span>
                  <span className="font-mono">${(cartTotal * 0.84).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>IVA Incluido (16%)</span>
                  <span className="font-mono">${(cartTotal * 0.16).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-gray-900 border-t border-dashed border-gray-200 pt-2 mt-2">
                  <span>Total Neto</span>
                  <span className="font-mono text-xl text-orange-600">${cartTotal.toFixed(2)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold py-4 rounded-2xl text-xs uppercase tracking-widest hover:shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                <span>Obtener Orden (Pagar)</span> <ChevronRight size={14} />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
