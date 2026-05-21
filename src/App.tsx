/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Globe, 
  Terminal, 
  Settings, 
  RotateCcw,
  UtensilsCrossed, 
  ChefHat, 
  ShieldAlert,
  Calculator as CalculatorIcon
} from 'lucide-react';
import { UserRole, Product, Ticket, Category } from './types';
import RoleSelector from './components/RoleSelector';
import ClienteView from './components/ClienteView';
import EmpleadoView from './components/EmpleadoView';
import AdminView from './components/AdminView';
import Confetti from './components/Confetti';

export default function App() {
  const [lang, setLang] = useState<'es' | 'en'>('es');
  
  // Role Workspace Routing State
  const [activeRole, setActiveRole] = useState<UserRole | null>(null);
  
  // Confetti triggering state
  const [showConfetti, setShowConfetti] = useState(false);

  // COHERENT CENTRAL DATABASE STATE
  const [products, setProducts] = useState<Product[]>([
    { id: 'P01', name: 'Tacos al Pastor', price: 15.00, category: 'Tacos', stock: 45 },
    { id: 'P02', name: 'Tacos de Bistec', price: 18.00, category: 'Tacos', stock: 30 },
    { id: 'P03', name: 'Tacos de Suadero', price: 16.00, category: 'Tacos', stock: 25 },
    { id: 'P04', name: 'Tacos Campechanos', price: 20.00, category: 'Tacos', stock: 0 }, // Out of stock to show warning
    { id: 'P05', name: 'Tacos de Barbacoa', price: 22.00, category: 'Tacos', stock: 15 },
    { id: 'P06', name: 'Horchata Grande', price: 25.00, category: 'Bebidas', stock: 20 },
    { id: 'P07', name: 'Jamaica Orgánica', price: 25.00, category: 'Bebidas', stock: 12 },
    { id: 'P08', name: 'Refresco Botella', price: 20.00, category: 'Bebidas', stock: 35 },
    { id: 'P09', name: 'Guacamole Especial', price: 15.00, category: 'Productos Extra', stock: 18 },
    { id: 'P10', name: 'Queso Fundido Extra', price: 10.00, category: 'Productos Extra', stock: 40 }
  ]);

  const [tickets, setTickets] = useState<Ticket[]>([
    {
      id: 'T-100',
      customerName: 'Manuel López',
      tableNumber: 'Mesa 02',
      items: [
        { productId: 'P01', name: 'Tacos al Pastor', price: 15.00, quantity: 4 },
        { productId: 'P06', name: 'Horchata Grande', price: 25.00, quantity: 2 }
      ],
      total: 110.00,
      status: 'Entregado',
      timestamp: new Date(Date.now() - 3600000).toLocaleTimeString()
    },
    {
      id: 'T-101',
      customerName: 'Gabriela Díaz',
      tableNumber: 'Mesa 05',
      items: [
        { productId: 'P02', name: 'Tacos de Bistec', price: 18.00, quantity: 3 },
        { productId: 'P07', name: 'Jamaica Orgánica', price: 25.00, quantity: 1 }
      ],
      total: 79.00,
      status: 'Preparando',
      timestamp: new Date().toLocaleTimeString()
    }
  ]);

  // ACTIONS

  // 1. Placing an order (triggered by Cliente)
  const handlePlaceOrder = (cartItems: { product: Product; quantity: number }[], customerName: string, tableNumber: string) => {
    // 1. Subtract items stock immediately in products list
    setProducts(prevProducts => {
      return prevProducts.map(currentProd => {
        const cartMatch = cartItems.find(item => item.product.id === currentProd.id);
        if (cartMatch) {
          return {
            ...currentProd,
            stock: Math.max(0, currentProd.stock - cartMatch.quantity)
          };
        }
        return currentProd;
      });
    });

    // 2. Generate a coherent ticket receipt with unique ID
    const newId = `T-${Math.floor(100 + Math.random() * 900)}`;
    const itemsTransformed = cartItems.map(item => ({
      productId: item.product.id,
      name: item.product.name,
      price: item.product.price,
      quantity: item.quantity
    }));

    const computedTotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

    const freshTicket: Ticket = {
      id: newId,
      customerName,
      tableNumber: `Mesa ${tableNumber}`,
      items: itemsTransformed,
      total: computedTotal,
      status: 'Recibido',
      timestamp: new Date().toLocaleTimeString()
    };

    setTickets(prev => [freshTicket, ...prev]);
  };

  // 2. Transite order status (triggered by Empleado)
  const handleUpdateTicketStatus = (ticketId: string, newStatus: Ticket['status']) => {
    setTickets(prev => prev.map(t => t.id === ticketId ? { ...t, status: newStatus } : t));
  };

  // 3. Replenish or edit stock (triggered by Empleado or Admin actions)
  const handleUpdateStock = (productId: string, rawStockAmount: number) => {
    setProducts(prev => prev.map(p => p.id === productId ? { ...p, stock: rawStockAmount } : p));
  };

  // 4. Create raw product (triggered by Admin)
  const handleAddProduct = (newProd: Omit<Product, 'id'>) => {
    const nextId = `P${String(products.length + 1).padStart(2, '0')}`;
    setProducts(prev => [...prev, { ...newProd, id: nextId }]);
  };

  const handleShowConfettiTrigger = () => {
    setShowConfetti(true);
    setTimeout(() => {
      setShowConfetti(false);
    }, 5000);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] technical-grid flex flex-col font-sans text-gray-900 selection:bg-orange-500 selection:text-white">
      {/* Dynamic Confetti falling */}
      {showConfetti && <Confetti />}

      {/* Global Ribbon Head */}
      <header className="h-14 border-b border-gray-100 bg-white/90 backdrop-blur-md flex items-center justify-between px-6 z-40 sticky top-0 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-pulse" />
          <h1 className="text-sm font-extrabold tracking-tight text-gray-900 font-mono uppercase flex items-center gap-1.5">
            <span>TAQUERÍA SYSTEMS ANALYST</span>
            <span className="text-gray-300 font-normal">|</span>
            {activeRole ? (
              <span className="text-orange-600 font-black animate-pulse flex items-center gap-1">
                {activeRole === 'Cliente' && <UtensilsCrossed size={14} />}
                {activeRole === 'Empleado' && <ChefHat size={14} />}
                {activeRole === 'Admin' && <ShieldAlert size={14} />}
                {activeRole} PANEL
              </span>
            ) : (
              <span className="text-gray-400 font-semibold text-xs tracking-wider">SELECCIÓN DE ROL</span>
            )}
          </h1>
        </div>

        {/* Action center header */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setLang(prev => prev === 'es' ? 'en' : 'es')}
            className="flex items-center gap-1.5 text-xs font-bold font-mono text-gray-500 hover:text-orange-600 transition-colors"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{lang === 'es' ? 'ESPAÑOL' : 'ENGLISH'}</span>
          </button>
          
          {/* Subtle note about resetting the role selector */}
          {activeRole && (
            <button 
              onClick={() => window.location.reload()}
              className="p-2 text-gray-400 hover:text-orange-500 bg-gray-50 border border-gray-100 rounded-xl transition-all flex items-center gap-1 text-[10px] uppercase font-mono font-bold"
              title="Reiniciar página"
            >
              <RotateCcw size={12} />
              <span className="hidden sm:inline">Reiniciar</span>
            </button>
          )}
        </div>
      </header>

      {/* Body central frame */}
      <main className="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto">
        <AnimatePresence mode="wait">
          {!activeRole ? (
            <motion.div
              layout
              key="role-selector"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
            >
              <RoleSelector onSelectRole={(role) => setActiveRole(role)} />
            </motion.div>
          ) : (
            <motion.div
              key="active-workspace"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {activeRole === 'Cliente' && (
                <ClienteView 
                  products={products} 
                  onPlaceOrder={handlePlaceOrder} 
                  onShowConfetti={handleShowConfettiTrigger}
                />
              )}

              {activeRole === 'Empleado' && (
                <EmpleadoView 
                  tickets={tickets} 
                  products={products} 
                  onUpdateTicketStatus={handleUpdateTicketStatus}
                  onUpdateStock={handleUpdateStock}
                />
              )}

              {activeRole === 'Admin' && (
                <AdminView 
                  products={products} 
                  tickets={tickets} 
                  onAddProduct={handleAddProduct}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Corporate Foot note */}
      <footer className="h-14 border-t border-gray-100 bg-white/80 px-6 flex items-center justify-between text-[10px] uppercase font-mono tracking-widest text-gray-400">
        <div className="flex gap-4">
          <span className="text-orange-600 font-bold">OPERATIONAL ERP v3.1</span>
          <span className="hidden sm:inline">Conexión de Estado: Estable ✔</span>
        </div>
        <div>
          © 2026 Systems Analyst Corp • Diseñado por Dylan Valladarez
        </div>
      </footer>
    </div>
  );
}
