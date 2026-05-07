/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calculator as CalculatorIcon, 
  Globe, 
  Terminal, 
  Settings, 
  Maximize2, 
  Minimize2,
  Delete,
  X,
  Plus,
  Minus,
  Divide,
  Equal,
  Users,
  Utensils,
  ShoppingCart,
  TrendingUp,
  PlusCircle,
  Hash,
  DollarSign,
  User as UserIcon,
  Search,
  LayoutDashboard
} from 'lucide-react';

// Types
type Language = 'es' | 'en';
type Tab = 'calculator' | 'dashboard' | 'customers' | 'products' | 'sales';

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
}

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
}

interface Sale {
  id: string;
  customerId: string;
  items: { productId: string; quantity: number }[];
  total: number;
  timestamp: Date;
}

const translations = {
  es: {
    greeting: 'Taquería Systems Analyst',
    subGreeting: 'Precisión Gastronómica • Gestión de Datos',
    calculator: 'Calculadora de Costos',
    languageName: 'Español',
    dashboard: 'Panel de Control',
    customers: 'Clientes',
    products: 'Productos',
    sales: 'Ventas',
    addCustomer: 'Nuevo Cliente',
    addProduct: 'Nuevo Producto',
    addSale: 'Registrar Venta',
    name: 'Nombre',
    email: 'Correo',
    phone: 'Teléfono',
    price: 'Precio',
    category: 'Categoría',
    total: 'Total',
    date: 'Fecha',
    save: 'Guardar Registro',
    analystNote: 'Analista de Sistemas v2.0 - Optimización Crítica.',
    history: 'Historial de Operaciones',
    clientSearch: 'Buscar Cliente...',
    productSearch: 'Buscar Producto...',
    summary: 'Resumen de Sistemas'
  },
  en: {
    greeting: 'Taquería Systems Analyst',
    subGreeting: 'Gastronomic Precision • Data Management',
    calculator: 'Costs Calculator',
    languageName: 'English',
    dashboard: 'Dashboard',
    customers: 'Customers',
    products: 'Products',
    sales: 'Sales',
    addCustomer: 'New Customer',
    addProduct: 'New Product',
    addSale: 'Record Sale',
    name: 'Name',
    email: 'Email',
    phone: 'Phone',
    price: 'Price',
    category: 'Category',
    total: 'Total',
    date: 'Date',
    save: 'Save Record',
    analystNote: 'Systems Analyst v2.0 - Critical Optimization.',
    history: 'Operation History',
    clientSearch: 'Search Customer...',
    productSearch: 'Search Product...',
    summary: 'Systems Summary'
  }
};

export default function App() {
  const [lang, setLang] = useState<Language>('es');
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  
  // Calculator State
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [calcHistory, setCalcHistory] = useState<string[]>([]);
  const [isMaximized, setIsMaximized] = useState(false);

  // Data State
  const [customers, setCustomers] = useState<Customer[]>([
    { id: 'C1', name: 'Juan Pérez', email: 'juan@mail.com', phone: '555-0101' },
    { id: 'C2', name: 'María García', email: 'maria@mail.com', phone: '555-0102' }
  ]);

  const [products, setProducts] = useState<Product[]>([
    { id: 'P1', name: 'Tacos al Pastor', price: 15, category: 'Tacos' },
    { id: 'P2', name: 'Tacos de Bistec', price: 18, category: 'Tacos' },
    { id: 'P3', name: 'Refresco 600ml', price: 20, category: 'Bebidas' }
  ]);

  const [sales, setSales] = useState<Sale[]>([
    { id: 'V1', customerId: 'C1', items: [{ productId: 'P1', quantity: 3 }], total: 45, timestamp: new Date() }
  ]);

  // Form States
  const [newCustomer, setNewCustomer] = useState<Omit<Customer, 'id'>>({ name: '', email: '', phone: '' });
  const [newProduct, setNewProduct] = useState<Omit<Product, 'id'>>({ name: '', price: 0, category: 'Tacos' });
  const [newSale, setNewSale] = useState<{ customerId: string; productId: string; quantity: number }>({
    customerId: '',
    productId: '',
    quantity: 1
  });

  const t = useMemo(() => translations[lang], [lang]);

  // Logic
  const handleCalcNumber = (num: string) => setDisplay(prev => (prev === '0' ? num : prev + num));
  const handleCalcOperator = (op: string) => { setEquation(display + ' ' + op + ' '); setDisplay('0'); };
  const calculate = () => {
    try {
      const res = eval((equation + display).replace('x', '*')).toString();
      setCalcHistory(prev => [equation + display + ' = ' + res, ...prev].slice(0, 5));
      setDisplay(res); setEquation('');
    } catch { setDisplay('Error'); }
  };

  const addCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    setCustomers(prev => [...prev, { ...newCustomer, id: 'C' + (prev.length + 1) }]);
    setNewCustomer({ name: '', email: '', phone: '' });
  };

  const addProduct = (e: React.FormEvent) => {
    e.preventDefault();
    setProducts(prev => [...prev, { ...newProduct, id: 'P' + (prev.length + 1) }]);
    setNewProduct({ name: '', price: 0, category: 'Tacos' });
  };

  const addSale = (e: React.FormEvent) => {
    e.preventDefault();
    const product = products.find(p => p.id === newSale.productId);
    if (!product) return;
    const total = product.price * newSale.quantity;
    setSales(prev => [...prev, {
      id: 'V' + (prev.length + 1),
      customerId: newSale.customerId,
      items: [{ productId: newSale.productId, quantity: newSale.quantity }],
      total,
      timestamp: new Date()
    }]);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] technical-grid flex flex-col font-sans text-[#1A1A1A]">
      <header className="h-14 border-b border-black/10 bg-white/80 backdrop-blur-md flex items-center justify-between px-6 z-50 sticky top-0 shadow-sm">
        <div className="flex items-center gap-4 text-xs font-mono font-medium tracking-tight">
          <div className="w-3 h-3 rounded-full bg-orange-500 animate-pulse" />
          <span className="uppercase opacity-50">Taquería.Analyst.v2</span>
          <span className="opacity-20">|</span>
          <span className="uppercase text-orange-600 font-bold">{t.analystNote}</span>
        </div>
        
        <nav className="flex bg-black/5 p-1 rounded-xl border border-black/5">
          <TabButton active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} icon={<LayoutDashboard size={14}/>} label="DB" />
          <TabButton active={activeTab === 'customers'} onClick={() => setActiveTab('customers')} icon={<Users size={14}/>} label="CL" />
          <TabButton active={activeTab === 'products'} onClick={() => setActiveTab('products')} icon={<Utensils size={14}/>} label="PR" />
          <TabButton active={activeTab === 'sales'} onClick={() => setActiveTab('sales')} icon={<ShoppingCart size={14}/>} label="VE" />
          <TabButton active={activeTab === 'calculator'} onClick={() => setActiveTab('calculator')} icon={<CalculatorIcon size={14}/>} label="CA" />
        </nav>

        <div className="flex items-center gap-4">
          <button onClick={() => setLang(l => l === 'es' ? 'en' : 'es')} className="text-xs font-bold uppercase hover:text-orange-600 transition-colors">
            {t.languageName}
          </button>
          <Settings className="w-4 h-4 opacity-30 hover:opacity-100 cursor-pointer" />
        </div>
      </header>

      <main className="flex-1 p-8 overflow-x-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-5xl font-medium tracking-tighter text-black">
                {t.greeting}<span className="text-orange-600">.</span>
              </h1>
              <p className="font-mono text-[10px] uppercase tracking-[0.5em] opacity-40 mt-2">{t.subGreeting}</p>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && (
              <motion.div key="dash" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-10}} className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard label={t.customers} value={customers.length} icon={<Users />} color="blue" />
                <StatCard label={t.products} value={products.length} icon={<Utensils />} color="green" />
                <StatCard label={t.sales} value={sales.length} icon={<ShoppingCart />} color="orange" />
                <StatCard label={t.total + " $"} value={sales.reduce((acc, s) => acc + s.total, 0)} icon={<TrendingUp />} color="emerald" />
                
                <div className="md:col-span-4 bg-white border border-black/10 rounded-2xl p-8 shadow-xl">
                  <div className="flex items-center gap-3 mb-6">
                    <TrendingUp className="text-orange-600" />
                    <h2 className="text-xl font-bold">{t.summary}</h2>
                  </div>
                  <div className="h-64 bg-gray-50 rounded-xl flex items-center justify-center border border-dashed border-black/10">
                    <span className="text-xs font-mono opacity-30 uppercase tracking-widest text-center">
                      Gráficos de Análisis en Tiempo Real<br/>Sincronizando con Servidor Maestro...
                    </span>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'customers' && (
              <motion.div key="cust" initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} exit={{opacity:0, x:-20}} className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white p-6 rounded-2xl border border-black/10 shadow-lg">
                  <h3 className="text-xs font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
                    <PlusCircle size={16} className="text-orange-600"/> {t.addCustomer}
                  </h3>
                  <form onSubmit={addCustomer} className="space-y-4">
                    <Input label={t.name} value={newCustomer.name} onChange={v => setNewCustomer(p => ({...p, name:v}))} placeholder="Juan Pérez" />
                    <Input label={t.email} value={newCustomer.email} onChange={v => setNewCustomer(p => ({...p, email:v}))} placeholder="juan@mail.com" />
                    <Input label={t.phone} value={newCustomer.phone} onChange={v => setNewCustomer(p => ({...p, phone:v}))} placeholder="555-0101" />
                    <button className="w-full bg-black text-white py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-orange-600 transition-all">{t.save}</button>
                  </form>
                </div>
                <div className="md:col-span-2 bg-white rounded-2xl border border-black/10 shadow-lg overflow-hidden">
                  <Table headers={[t.name, t.email, t.phone]}>
                    {customers.map(c => <tr key={c.id} className="border-b border-black/5 hover:bg-orange-50/30 transition-colors">
                      <td className="p-4 font-bold text-sm tracking-tight">{c.name}</td>
                      <td className="p-4 text-xs opacity-60 font-mono">{c.email}</td>
                      <td className="p-4 text-xs opacity-60 font-mono">{c.phone}</td>
                    </tr>)}
                  </Table>
                </div>
              </motion.div>
            )}

            {activeTab === 'products' && (
              <motion.div key="prod" initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} exit={{opacity:0, x:-20}} className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white p-6 rounded-2xl border border-black/10 shadow-lg">
                  <h3 className="text-xs font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
                    <PlusCircle size={16} className="text-orange-600"/> {t.addProduct}
                  </h3>
                  <form onSubmit={addProduct} className="space-y-4">
                    <Input label={t.name} value={newProduct.name} onChange={v => setNewProduct(p => ({...p, name:v}))} placeholder="Tacos al Pastor" />
                    <Input label={t.price} type="number" value={newProduct.price.toString()} onChange={v => setNewProduct(p => ({...p, price:parseFloat(v)}))} placeholder="15" />
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase opacity-40">{t.category}</label>
                      <select value={newProduct.category} onChange={e => setNewProduct(p => ({...p, category:e.target.value}))} className="w-full bg-gray-50 border border-black/10 rounded-lg p-2 text-sm">
                        <option>Tacos</option><option>Bebidas</option><option>Postres</option><option>Extras</option>
                      </select>
                    </div>
                    <button className="w-full bg-black text-white py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-orange-600 transition-all">{t.save}</button>
                  </form>
                </div>
                <div className="md:col-span-2 bg-white rounded-2xl border border-black/10 shadow-lg overflow-hidden">
                  <Table headers={[t.name, t.price, t.category]}>
                    {products.map(p => <tr key={p.id} className="border-b border-black/5 hover:bg-orange-50/30 transition-colors">
                      <td className="p-4 font-bold text-sm tracking-tight">{p.name}</td>
                      <td className="p-4 text-xs font-mono font-bold text-orange-600">${p.price}</td>
                      <td className="p-4"><span className="text-[10px] font-bold bg-black/5 px-2 py-1 rounded uppercase tracking-tighter">{p.category}</span></td>
                    </tr>)}
                  </Table>
                </div>
              </motion.div>
            )}

            {activeTab === 'sales' && (
              <motion.div key="sale" initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} exit={{opacity:0, x:-20}} className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white p-6 rounded-2xl border border-black/10 shadow-lg">
                  <h3 className="text-xs font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
                    <DollarSign size={16} className="text-orange-600"/> {t.addSale}
                  </h3>
                  <form onSubmit={addSale} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase opacity-40">{t.customers}</label>
                      <select value={newSale.customerId} onChange={e => setNewSale(p => ({...p, customerId:e.target.value}))} className="w-full bg-gray-50 border border-black/10 rounded-lg p-2 text-sm">
                        <option value="">Seleccionar...</option>
                        {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase opacity-40">{t.products}</label>
                      <select value={newSale.productId} onChange={e => setNewSale(p => ({...p, productId:e.target.value}))} className="w-full bg-gray-50 border border-black/10 rounded-lg p-2 text-sm">
                        <option value="">Seleccionar...</option>
                        {products.map(p => <option key={p.id} value={p.id}>{p.name} - ${p.price}</option>)}
                      </select>
                    </div>
                    <Input label="Cantidad" type="number" value={newSale.quantity.toString()} onChange={v => setNewSale(p => ({...p, quantity:parseInt(v)}))} placeholder="1" />
                    <button className="w-full bg-orange-600 text-white py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-black transition-all">{t.save}</button>
                  </form>
                </div>
                <div className="md:col-span-2 bg-white rounded-2xl border border-black/10 shadow-lg overflow-hidden">
                  <Table headers={[t.customers, t.total, t.date]}>
                    {sales.map(s => <tr key={s.id} className="border-b border-black/5 hover:bg-orange-50/30 transition-colors">
                      <td className="p-4 font-bold text-sm">{customers.find(c => c.id === s.customerId)?.name}</td>
                      <td className="p-4 font-mono font-bold text-emerald-600">${s.total}</td>
                      <td className="p-4 text-[10px] font-mono opacity-40 uppercase">{s.timestamp.toLocaleString()}</td>
                    </tr>)}
                  </Table>
                </div>
              </motion.div>
            )}

            {activeTab === 'calculator' && (
              <motion.div key="calc" initial={{opacity:0, scale:0.95}} animate={{opacity:1, scale:1}} exit={{opacity:0, scale:1.05}} className="flex justify-center">
                <div className={`bg-[#1A1A1A] text-white border border-black/10 shadow-2xl rounded-2xl overflow-hidden transition-all duration-500 ease-out ${isMaximized ? 'w-full max-w-4xl h-[600px]' : 'w-full max-w-sm'}`}>
                  <div className="p-4 flex items-center justify-between border-b border-white/5">
                    <div className="flex items-center gap-2"><CalculatorIcon className="w-4 h-4 text-orange-400" /><span className="text-[10px] font-mono uppercase tracking-widest font-bold">{t.calculator}</span></div>
                    <button onClick={() => setIsMaximized(!isMaximized)} className="hover:text-orange-400 transition-colors">{isMaximized ? <Minimize2 size={14}/> : <Maximize2 size={14}/>}</button>
                  </div>
                  <div className="flex flex-col h-full">
                    <div className="p-8 text-right bg-gradient-to-b from-black/20 to-transparent min-h-[140px] flex flex-col justify-end">
                      <div className="text-orange-400/50 font-mono text-xs mb-2 h-4 overflow-hidden">{equation}</div>
                      <div className="text-white text-5xl md:text-6xl font-mono truncate tracking-tighter">{display}</div>
                    </div>
                    <div className={`flex flex-1 ${isMaximized ? 'flex-row' : 'flex-col'}`}>
                      {isMaximized && (
                        <div className="w-1/3 border-r border-white/5 p-6 space-y-3">
                          <h3 className="text-white/30 text-[10px] font-mono uppercase tracking-widest mb-4">{t.history}</h3>
                          {calcHistory.map((h, i) => <div key={i} className="text-white/60 font-mono text-sm border-b border-white/5 pb-2">{h}</div>)}
                        </div>
                      )}
                      <div className="grid grid-cols-4 gap-px bg-white/5 flex-1 p-px">
                        <CalcButton label="AC" onClick={() => {setDisplay('0'); setEquation('');}} className="text-orange-400" />
                        <CalcButton label={<Delete size={16}/>} onClick={() => setDisplay(d=>d.slice(0,-1)||"0")} />
                        <CalcButton label="%" onClick={() => setDisplay(p => (parseFloat(p)/100).toString())} />
                        <CalcButton label={<Divide size={18} className="text-orange-400"/>} onClick={() => handleCalcOperator('/')} />
                        {['7','8','9','*','4','5','6','-','1','2','3','+'].map(k => (
                          <CalcButton key={k} label={k === '*' ? <X size={18} className="text-orange-400"/> : (k === '-' || k === '+' ? k : k)} 
                            onClick={() => ['*','-','+'].includes(k) ? handleCalcOperator(k) : handleCalcNumber(k)} 
                            className={['*','-','+'].includes(k) ? "bg-white/5" : ""}
                          />
                        ))}
                        <CalcButton label="0" onClick={() => handleCalcNumber('0')} className="col-span-2" />
                        <CalcButton label="." onClick={() => !display.includes('.') && handleCalcNumber('.')} />
                        <CalcButton label={<Equal size={20}/>} onClick={calculate} className="bg-orange-600" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <footer className="h-12 border-t border-black/10 bg-white/80 px-6 flex items-center justify-between text-[10px] uppercase font-mono tracking-widest text-black/40">
        <div className="flex gap-4"><span className="text-orange-600 font-bold">MODE: TAQUERIA_ERP_v2.0</span><span className="hidden md:inline text-green-600">STABLE_OS</span></div>
        <div>© 2024 Systems Analyst Corp • Optimized for Performance</div>
      </footer>
    </div>
  );
}

function TabButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button onClick={onClick} className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${active ? 'bg-white shadow-md text-orange-600 scale-105 border border-black/5' : 'text-black/40 hover:text-black/60'}`}>
      {icon} <span className="text-[10px] font-bold font-mono tracking-tighter">{label}</span>
    </button>
  );
}

function StatCard({ label, value, icon, color }: { label: string, value: number | string, icon: React.ReactNode, color: string }) {
  const colors: Record<string, string> = { 
    orange: 'bg-orange-50 text-orange-600 border-orange-100',
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    green: 'bg-green-50 text-green-600 border-green-100',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100'
  };
  return (
    <div className={`p-6 rounded-2xl border shadow-sm ${colors[color]}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="opacity-40">{icon}</div>
        <div className="text-[10px] font-bold uppercase tracking-widest opacity-60">{label}</div>
      </div>
      <div className="text-3xl font-mono font-bold tracking-tighter">{value}</div>
    </div>
  );
}

function Input({ label, value, onChange, placeholder, type = "text" }: { label: string, value: string, onChange: (v: string) => void, placeholder: string, type?: string }) {
  return (
    <div className="space-y-1">
      <label className="text-[10px] font-bold uppercase opacity-40">{label}</label>
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} className="w-full bg-gray-50 border border-black/10 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-orange-600 outline-none transition-all" />
    </div>
  );
}

function Table({ headers, children }: { headers: string[], children: React.ReactNode }) {
  return (
    <table className="w-full text-left">
      <thead className="bg-[#1A1A1A] text-white">
        <tr>{headers.map(h => <th key={h} className="p-4 text-[10px] font-bold uppercase tracking-widest opacity-60">{h}</th>)}</tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  );
}

function CalcButton({ label, onClick, className = "" }: { label: string | React.ReactNode, onClick: () => void, className?: string }) {
  return (
    <button onClick={onClick} className={`h-16 flex items-center justify-center text-lg font-mono font-medium transition-all hover:bg-white/10 active:bg-white/20 text-white/90 ${className}`}>
      {label}
    </button>
  );
}

