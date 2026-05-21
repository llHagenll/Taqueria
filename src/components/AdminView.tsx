import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Layers, 
  Utensils, 
  ShoppingCart, 
  PlusCircle, 
  CheckCircle,
  AlertTriangle,
  FileSpreadsheet,
  Plus
} from 'lucide-react';
import { Product, Ticket, Category } from '../types';

interface AdminViewProps {
  products: Product[];
  tickets: Ticket[];
  onAddProduct: (product: Omit<Product, 'id'>) => void;
}

export default function AdminView({ products, tickets, onAddProduct }: AdminViewProps) {
  const [adminTab, setAdminTab] = useState<'tickets' | 'inventario' | 'productos'>('inventario');
  
  // New product form states
  const [pName, setPName] = useState('');
  const [pPrice, setPPrice] = useState('');
  const [pCategory, setPCategory] = useState<Category>('Tacos');
  const [pStock, setPStock] = useState('50');

  // Coherent finance metrics
  const totalCompletedSales = tickets
    .filter(t => t.status === 'Entregado')
    .reduce((sum, t) => sum + t.total, 0);

  const totalReceivedSales = tickets
    .reduce((sum, t) => sum + t.total, 0);

  // Group inventory items logically to show "what we have" vs "what we lack"
  const availableProducts = products.filter(p => p.stock > 0);
  const outOfStockProducts = products.filter(p => p.stock === 0);
  const lowStockProducts = products.filter(p => p.stock > 0 && p.stock <= 10);

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    if (!pName.trim() || !pPrice) return;
    
    onAddProduct({
      name: pName.trim(),
      price: parseFloat(pPrice) || 0,
      category: pCategory,
      stock: parseInt(pStock) || 0,
      description: `Nuevo item ${pName.trim()} agregado por Administrador.`
    });

    setPName('');
    setPPrice('');
    setPStock('50');
  };

  return (
    <div className="space-y-8">
      
      {/* 1. FINANCIAL SUMMARY & METRICS ("Ventas Hoy") */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Ventas Hoy - CRITICAL CONTRAST FIX: Deep background with bright white text */}
        <div className="bg-gradient-to-br from-indigo-900 to-slate-950 p-6 rounded-3xl border border-indigo-950 shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-indigo-300">
              Ventas Consolidadas Realizadas
            </span>
            <div className="p-2 bg-indigo-500/20 text-indigo-300 rounded-xl">
              <TrendingUp size={20} />
            </div>
          </div>
          {/* Sizing & Font Color designed for 100% extreme legibility and visibility */}
          <div className="text-4xl font-mono font-extrabold tracking-tight text-white mb-2">
            ${totalCompletedSales.toFixed(2)}
          </div>
          <p className="text-indigo-200 text-[11px] font-mono">
            Ventas de pedidos completamente entregados.
          </p>
          <div className="absolute right-0 bottom-0 translate-x-5 translate-y-5 opacity-10">
            <TrendingUp size={160} className="text-indigo-500" />
          </div>
        </div>

        {/* Ventas Totales en Cola */}
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-gray-400">
              Ventas Totales Recibidas
            </span>
            <div className="p-2 bg-amber-50 text-amber-600 rounded-xl">
              <ShoppingCart size={20} />
            </div>
          </div>
          <div className="text-4xl font-mono font-extrabold tracking-tight text-gray-900 mb-2">
            ${totalReceivedSales.toFixed(2)}
          </div>
          <p className="text-gray-500 text-[11px] font-mono">
            Incluye pedidos pendientes, en preparación y entregas.
          </p>
        </div>

        {/* Coeficiente de Abastecimiento */}
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-gray-400">
              Disponibilidad del Menú
            </span>
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
              <Layers size={20} />
            </div>
          </div>
          <div className="text-4xl font-mono font-extrabold tracking-tight text-emerald-600 mb-2">
            {products.length > 0 ? Math.round((availableProducts.length / products.length) * 100) : 0}%
          </div>
          <p className="text-gray-500 text-[11px] font-mono">
            {outOfStockProducts.length} producto(s) actualmente sin existencias.
          </p>
        </div>
      </div>

      {/* 2. ADMIN INTERFACE TABS CONTROLS */}
      <div className="flex bg-black/5 p-1 rounded-2xl border border-black/5 max-w-lg">
        <button
          onClick={() => setAdminTab('inventario')}
          className={`flex-1 py-2.5 rounded-xl text-xs uppercase font-bold tracking-wider transition-all flex items-center justify-center gap-2 ${
            adminTab === 'inventario' ? 'bg-white shadow-md text-orange-600' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <Layers size={14} /> Reportes Inventario
        </button>
        <button
          onClick={() => setAdminTab('productos')}
          className={`flex-1 py-2.5 rounded-xl text-xs uppercase font-bold tracking-wider transition-all flex items-center justify-center gap-2 ${
            adminTab === 'productos' ? 'bg-white shadow-md text-orange-600' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <Utensils size={14} /> Productos / Altas
        </button>
        <button
          onClick={() => setAdminTab('tickets')}
          className={`flex-1 py-2.5 rounded-xl text-xs uppercase font-bold tracking-wider transition-all flex items-center justify-center gap-2 ${
            adminTab === 'tickets' ? 'bg-white shadow-md text-orange-600' : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <ShoppingCart size={14} /> Ver Tickets ({tickets.length})
        </button>
      </div>

      {/* 3. CONDITIONAL MODULE RENDERING (Coherent Views) */}
      <div className="bg-white border border-gray-100 shadow-2xl rounded-3xl p-8">
        
        {/* TAB 1: REPORTES DE INVENTARIO */}
        {adminTab === 'inventario' && (
          <div className="space-y-8">
            <div className="flex items-center justify-between border-b border-gray-100 pb-5">
              <div>
                <h3 className="text-xl font-extrabold text-gray-900 tracking-tight">
                  Auditoría General de Inventarios
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  Descripción estructurada sobre existencias actuales y alertas de materias primas faltantes en base a ventas reales de hoy.
                </p>
              </div>
              <span className="flex items-center gap-1.5 text-xs text-gray-400 font-mono">
                <FileSpreadsheet size={16} /> Exportación Lista
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Lo que se TIEENE (Existencias estables) */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-mono font-bold tracking-widest text-emerald-600 uppercase flex items-center gap-2 bg-emerald-50 px-3 py-1 rounded-full">
                    <CheckCircle size={14} /> En Existencia ({availableProducts.length})
                  </h4>
                  <span className="text-[10px] text-gray-400 font-mono">Estado Correcto</span>
                </div>

                <div className="space-y-3 max-h-[350px] overflow-y-auto pr-2">
                  {availableProducts.map(p => (
                    <div key={p.id} className="flex justify-between items-center p-3 hover:bg-gray-50 rounded-xl border border-gray-50 transition-colors">
                      <div>
                        <span className="text-xs font-bold text-gray-900">{p.name}</span>
                        <span className="text-[10px] font-mono text-gray-400 block mt-0.5">{p.category}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-mono text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                          {p.stock} pzas
                        </span>
                        {lowStockProducts.find(lsp => lsp.id === p.id) && (
                          <span className="text-[9px] font-mono font-bold text-amber-600 block mt-1">
                            ¡Por Agotarse!
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                  {availableProducts.length === 0 && (
                    <div className="text-center py-8 text-xs font-mono text-gray-400 italic">
                      No hay productos registrados con stock disponible.
                    </div>
                  )}
                </div>
              </div>

              {/* Lo que FALTA (Insumo o productos agotados) */}
              <div className="space-y-4 font-sans">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-mono font-bold tracking-widest text-red-600 uppercase flex items-center gap-2 bg-red-50 px-3 py-1 rounded-full">
                    <AlertTriangle size={14} /> Productos Faltantes / Agotados ({outOfStockProducts.length})
                  </h4>
                  <span className="text-[10px] text-gray-400 font-mono">Requiere Reabastecer</span>
                </div>

                <div className="space-y-3 max-h-[350px] overflow-y-auto pr-2">
                  {outOfStockProducts.map(p => (
                    <div key={p.id} className="flex justify-between items-center p-3 bg-red-50/50 rounded-xl border border-red-100 transition-colors">
                      <div>
                        <span className="text-xs font-bold text-red-900">{p.name}</span>
                        <span className="text-[10px] font-mono text-red-500 block mt-0.5">{p.category}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-mono text-xs font-bold text-red-700 bg-red-100 px-2.5 py-1 rounded-full">
                          0 pzas (FALTA)
                        </span>
                        <span className="text-[9px] font-mono font-bold text-red-600 block mt-1">
                          No seleccionable en cliente
                        </span>
                      </div>
                    </div>
                  ))}
                  {outOfStockProducts.length === 0 && (
                    <div className="text-center py-10 bg-emerald-50/20 border border-dashed border-emerald-100 rounded-2xl">
                      <p className="text-xs font-bold text-emerald-800 uppercase tracking-widest">
                        ¡Todo en orden en el inventario!
                      </p>
                      <p className="text-[11px] text-emerald-600 mt-1">
                        Todos los productos listados se encuentran actualmente abastecidos para la venta.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PRODUCTOS / AGREGAR NUEVO */}
        {adminTab === 'productos' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Formulario de Agregar similar a imagen / mockup de alta */}
            <div className="lg:col-span-4 bg-gray-50 border border-gray-100 rounded-3xl p-6">
              <div className="flex items-center gap-2 mb-6 border-b border-gray-200/50 pb-4">
                <PlusCircle className="text-orange-500" />
                <h3 className="font-extrabold text-sm uppercase tracking-wide text-gray-900">
                  Agregar Nuevo Producto
                </h3>
              </div>

              <form onSubmit={handleAdd} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block">
                    Nombre del Producto
                  </label>
                  <input
                    type="text"
                    required
                    value={pName}
                    onChange={(e) => setPName(e.target.value)}
                    placeholder="Tacos de Cochinita"
                    className="w-full bg-white border border-gray-100 rounded-xl px-4 py-2.5 text-xs font-bold focus:ring-2 focus:ring-orange-500 outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block">
                    Categoría
                  </label>
                  <select
                    value={pCategory}
                    onChange={(e) => setPCategory(e.target.value as Category)}
                    className="w-full bg-white border border-gray-100 rounded-xl px-4 py-2.5 text-xs font-bold cursor-pointer"
                  >
                    <option value="Tacos">Tacos</option>
                    <option value="Bebidas">Bebidas (Horchata, refrescos)</option>
                    <option value="Productos Extra">Productos Extra (Complementos)</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block">
                      Precio de Venta ($)
                    </label>
                    <input
                      type="number"
                      required
                      min="0.1"
                      step="any"
                      value={pPrice}
                      onChange={(e) => setPPrice(e.target.value)}
                      placeholder="18.00"
                      className="w-full bg-white border border-gray-100 rounded-xl px-4 py-2.5 text-xs font-bold focus:ring-2 focus:ring-orange-500 outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block">
                      Stock Inicial
                    </label>
                    <input
                      type="number"
                      required
                      min="0"
                      value={pStock}
                      onChange={(e) => setPStock(e.target.value)}
                      placeholder="50"
                      className="w-full bg-white border border-gray-100 rounded-xl px-4 py-2.5 text-xs font-bold focus:ring-2 focus:ring-orange-500 outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-4 rounded-xl text-xs uppercase tracking-widest shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 mt-2"
                >
                  <Plus size={14} strokeWidth={3} /> Registrar Producto
                </button>
              </form>
            </div>

            {/* Listado Completo de Productos */}
            <div className="lg:col-span-8 space-y-4">
              <h4 className="text-xs font-mono font-bold text-gray-400 uppercase">
                Catálogo Vigente de Menú
              </h4>

              <div className="overflow-x-auto rounded-2xl border border-gray-100 shadow-sm max-h-[390px] overflow-y-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100 font-mono text-[10px] uppercase text-gray-400">
                      <th className="p-4 pl-6">ID</th>
                      <th className="p-4">Producto</th>
                      <th className="p-4">Categoría</th>
                      <th className="p-4">Precio</th>
                      <th className="p-4 pr-6 text-right">Existencia</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-xs">
                    {products.map(p => (
                      <tr key={p.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="p-4 pl-6 font-mono text-gray-400">{p.id}</td>
                        <td className="p-4 font-bold text-gray-900">{p.name}</td>
                        <td className="p-4 text-gray-500">{p.category}</td>
                        <td className="p-4 font-mono font-bold text-orange-600">${p.price.toFixed(2)}</td>
                        <td className="p-4 pr-6 text-right">
                          <span className={`font-mono font-bold px-2.5 py-1 rounded-full ${
                            p.stock === 0 
                              ? 'bg-red-50 text-red-700' 
                              : p.stock <= 10 
                              ? 'bg-amber-50 text-amber-700 animate-pulse' 
                              : 'bg-gray-100 text-gray-700'
                          }`}>
                            {p.stock} prod(s)
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: VISUALIZACIÓN DE TICKETS */}
        {adminTab === 'tickets' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-gray-100 pb-5">
              <div>
                <h3 className="text-xl font-extrabold text-gray-900 tracking-tight">Historial de Tickets Emitidos</h3>
                <p className="text-xs text-gray-500 mt-1">
                  Consulta de auditoría sobre cada pedido de clientes para control interno de caja.
                </p>
              </div>
              <span className="text-xs bg-gray-100 font-mono text-gray-600 px-3 py-1 rounded-full">
                {tickets.length} transacciones procesadas
              </span>
            </div>

            <div className="space-y-4">
              {tickets.map(tk => (
                <div key={tk.id} className="border border-gray-100 hover:border-gray-200 rounded-3xl p-6 bg-gray-50/30 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold text-indigo-600">#{tk.id}</span>
                      <strong className="text-gray-900 font-bold">{tk.customerName}</strong>
                      <span className="text-[10px] font-mono text-gray-400">— Mesa {tk.tableNumber}</span>
                    </div>
                    <div className="text-[11px] text-gray-500 max-w-lg truncate">
                      {tk.items.map(it => `${it.quantity}x ${it.name}`).join(', ')}
                    </div>
                  </div>
                  <div className="flex items-center justify-end gap-6">
                    <div className="font-mono font-bold text-gray-900">
                      ${tk.total.toFixed(2)}
                    </div>
                    <span className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border ${
                      tk.status === 'Entregado' ? 'bg-green-100 text-green-700 border-green-200' : 'bg-amber-100 text-amber-700 border-amber-200'
                    }`}>
                      {tk.status}
                    </span>
                  </div>
                </div>
              ))}
              {tickets.length === 0 && (
                <div className="text-center py-10 font-mono text-xs text-gray-400 italic">
                  Aún no se han emitido tickets en esta sesión.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
