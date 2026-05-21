import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle, 
  Flame, 
  Clock, 
  ChevronRight, 
  AlertTriangle,
  RotateCcw,
  Check,
  Package,
  Plus,
  Minus
} from 'lucide-react';
import { Ticket, Product } from '../types';

interface EmpleadoViewProps {
  tickets: Ticket[];
  products: Product[];
  onUpdateTicketStatus: (ticketId: string, newStatus: Ticket['status']) => void;
  onUpdateStock: (productId: string, rawStockAmount: number) => void;
}

export default function EmpleadoView({ tickets, products, onUpdateTicketStatus, onUpdateStock }: EmpleadoViewProps) {
  const [activeSubTab, setActiveSubTab] = useState<'tickets' | 'stock'>('tickets');
  const [editingStockId, setEditingStockId] = useState<string | null>(null);
  const [tempStock, setTempStock] = useState<number>(0);

  // Group tickets by status for easy visibility
  const pendingTickets = tickets.filter(t => t.status !== 'Entregado');
  const finishedTickets = tickets.filter(t => t.status === 'Entregado');

  const getStatusColor = (status: Ticket['status']) => {
    switch (status) {
      case 'Recibido': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Preparando': return 'bg-amber-100 text-amber-700 border-amber-200 animate-pulse';
      case 'Listo': return 'bg-green-100 text-green-700 border-green-200';
      case 'Entregado': return 'bg-gray-100 text-gray-500 border-gray-200';
    }
  };

  const getNextStatus = (current: Ticket['status']): Ticket['status'] | null => {
    switch (current) {
      case 'Recibido': return 'Preparando';
      case 'Preparando': return 'Listo';
      case 'Listo': return 'Entregado';
      case 'Entregado': return null;
    }
  };

  const statusActionLabels: Record<Ticket['status'], string> = {
    'Recibido': 'Mandar a Preparar',
    'Preparando': 'Marcar como Listo',
    'Listo': 'Marcar como Entregado',
    'Entregado': 'Finalizado'
  };

  return (
    <div className="space-y-8">
      {/* View Header Tabs */}
      <div className="flex border-b border-gray-200 pb-px">
        <button
          onClick={() => setActiveSubTab('tickets')}
          className={`pb-4 px-6 font-bold text-sm uppercase tracking-wider border-b-2 transition-all flex items-center gap-2 ${
            activeSubTab === 'tickets'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-gray-400 hover:text-gray-600'
          }`}
        >
          <Clock size={16} /> Cola de Pedidos ({pendingTickets.length})
        </button>
        <button
          onClick={() => setActiveSubTab('stock')}
          className={`pb-4 px-6 font-bold text-sm uppercase tracking-wider border-b-2 transition-all flex items-center gap-2 ${
            activeSubTab === 'stock'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-gray-400 hover:text-gray-600'
          }`}
        >
          <Package size={16} /> Ajustar Disponibilidad / Stock ({products.length})
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeSubTab === 'tickets' ? (
          <motion.div
            key="tickets"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 xl:grid-cols-4 gap-6"
          >
            {/* Active Tickets column (Span 3 for visual weight) */}
            <div className="xl:col-span-3 space-y-4">
              <h3 className="text-xs font-mono font-bold tracking-widest text-gray-400 uppercase">
                Pedidos en curso a despachar
              </h3>

              {pendingTickets.length === 0 ? (
                <div className="bg-white border border-gray-100 rounded-3xl p-12 text-center shadow-md">
                  <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={28} />
                  </div>
                  <h4 className="font-bold text-gray-900 text-lg">¡Cocina al corriente!</h4>
                  <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
                    No hay pedidos en cola por preparar. Quédate a la espera de nuevas órdenes de los clientes.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {pendingTickets.map((tc) => {
                    const nextSt = getNextStatus(tc.status);
                    return (
                      <motion.div
                        layout
                        key={tc.id}
                        className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl flex flex-col justify-between h-[310px]"
                      >
                        <div>
                          <div className="flex items-center justify-between border-b border-gray-50 pb-3 mb-3">
                            <div>
                              <span className="text-[10px] font-mono font-bold text-gray-400">
                                ORDER #{tc.id}
                              </span>
                              <h4 className="text-base font-extrabold text-gray-900 tracking-tight">
                                {tc.customerName}
                              </h4>
                            </div>
                            <span className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full border ${getStatusColor(tc.status)}`}>
                              {tc.status}
                            </span>
                          </div>

                          {/* Items Ordered */}
                          <div className="space-y-1.5 max-h-[120px] overflow-y-auto pr-2">
                            {tc.items.map((it, idx) => (
                              <div key={idx} className="flex justify-between text-xs font-mono">
                                <span className="text-gray-500">
                                  {it.quantity}x <strong className="text-gray-900 font-bold font-sans">{it.name}</strong>
                                </span>
                                <span className="text-gray-400">${(it.price * it.quantity).toFixed(2)}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Order action controllers */}
                        <div className="border-t border-gray-100 pt-4 mt-4 flex items-center justify-between">
                          <div className="text-xs font-mono">
                            <span className="text-gray-400 block uppercase text-[8px] font-bold">Mesa</span>
                            <span className="font-extrabold text-blue-600 block text-sm">Mesa {tc.tableNumber}</span>
                          </div>

                          {nextSt ? (
                            <button
                              onClick={() => onUpdateTicketStatus(tc.id, nextSt)}
                              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-xl text-xs uppercase tracking-wider shadow-md hover:shadow-blue-100 flex items-center gap-1.5 transition-all"
                            >
                              <span>{statusActionLabels[tc.status]}</span>
                              <ChevronRight size={14} />
                            </button>
                          ) : (
                            <span className="text-xs font-bold text-green-600 flex items-center gap-1">
                              <Check size={14} /> Listo para entrega
                            </span>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Quick Historial / Finalized column */}
            <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-xl h-[480px] flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-mono font-bold tracking-widest text-gray-400 uppercase border-b border-gray-50 pb-3 mb-4">
                  Historial Despachados
                </h3>
                <div className="space-y-3 overflow-y-auto max-h-[380px] pr-2">
                  {finishedTickets.map(tc => (
                    <div key={tc.id} className="text-xs border-b border-gray-50 pb-2.5">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-gray-800">@{tc.customerName}</span>
                        <span className="text-[9px] bg-green-50 text-green-700 border border-green-100 rounded px-1.5 py-0.5 font-bold font-mono">
                          ENTREGADO
                        </span>
                      </div>
                      <div className="text-[10px] font-mono text-gray-400 mt-1 flex justify-between">
                        <span>{tc.items.reduce((sum, item) => sum + item.quantity, 0)} piezas</span>
                        <span>${tc.total.toFixed(2)} pagados</span>
                      </div>
                    </div>
                  ))}
                  {finishedTickets.length === 0 && (
                    <p className="text-[11px] font-mono text-gray-400 italic text-center py-6">
                      No hay registros terminados hoy.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="stock"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-white border border-gray-100 rounded-3xl p-6 shadow-xl"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-extrabold text-lg text-gray-900">Control Operativo de Ingredientes</h3>
                <p className="text-xs text-gray-500 mt-0.5">Incrementa o decrementa la cantidad de tacos, bebidas e insumos de la taquería.</p>
              </div>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-gray-100">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 font-mono text-xs uppercase tracking-wider text-gray-400">
                    <th className="p-4 pl-6">Producto</th>
                    <th className="p-4">Categoría</th>
                    <th className="p-4">Precio Unitario</th>
                    <th className="p-4 text-center">Piezas / Stock Disponible</th>
                    <th className="p-4 pr-6 text-right">Rápido Ajuste</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {products.map((p) => {
                    const isOutOfStock = p.stock === 0;
                    return (
                      <tr key={p.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="p-4 pl-6 font-bold text-gray-900">{p.name}</td>
                        <td className="p-4">
                          <span className="text-[10px] font-mono font-bold uppercase bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">
                            {p.category}
                          </span>
                        </td>
                        <td className="p-4 font-mono font-bold text-gray-900">${p.price.toFixed(2)}</td>
                        <td className="p-4 text-center">
                          {editingStockId === p.id ? (
                            <div className="flex items-center justify-center gap-2">
                              <input
                                type="number"
                                required
                                value={tempStock}
                                onChange={(e) => setTempStock(Math.max(0, parseInt(e.target.value) || 0))}
                                className="w-16 bg-gray-50 border border-gray-200 rounded px-2 py-1 text-center font-mono font-bold"
                              />
                              <button
                                onClick={() => {
                                  onUpdateStock(p.id, tempStock);
                                  setEditingStockId(null);
                                }}
                                className="bg-blue-600 hover:bg-blue-700 text-white rounded p-1"
                              >
                                <Check size={14} />
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => {
                                setEditingStockId(p.id);
                                setTempStock(p.stock);
                              }}
                              className={`font-mono text-sm font-black px-3 py-1 rounded-full ${
                                isOutOfStock
                                  ? 'bg-red-100 text-red-700 hover:bg-red-200'
                                  : 'bg-green-100 text-green-700 hover:bg-green-200'
                              } transition-colors`}
                            >
                              {p.stock} pzas
                            </button>
                          )}
                        </td>
                        <td className="p-4 pr-6 text-right">
                          <div className="inline-flex gap-1.5">
                            <button
                              onClick={() => onUpdateStock(p.id, Math.max(0, p.stock - 5))}
                              className="px-2.5 py-1 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-md text-[11px] font-mono font-bold"
                            >
                              -5
                            </button>
                            <button
                              onClick={() => onUpdateStock(p.id, p.stock + 10)}
                              className="px-2.5 py-1 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-md text-[11px] font-mono font-bold"
                            >
                              +10
                            </button>
                            <button
                              onClick={() => onUpdateStock(p.id, p.stock + 50)}
                              className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 rounded-md text-[11px] font-mono font-bold"
                            >
                              +50
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
