import { motion } from 'motion/react';
import { Shield, User, Clock, Utensils } from 'lucide-react';
import { UserRole } from '../types';

interface RoleSelectorProps {
  onSelectRole: (role: UserRole) => void;
}

export default function RoleSelector({ onSelectRole }: RoleSelectorProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 max-w-4xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <span className="bg-orange-100 text-orange-700 text-xs font-mono font-bold tracking-widest uppercase px-3 py-1 rounded-full border border-orange-200">
          Entorno de Control Unificado
        </span>
        <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 mt-3">
          Seleccione Rol de Operación
        </h2>
        <p className="text-gray-500 text-sm mt-2 max-w-md mx-auto">
          Inicie sesión de manera segura para acceder a las pantallas correspondientes de ventas, cocina e inventarios.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        {/* CLIENT CARD */}
        <motion.button
          whileHover={{ scale: 1.03, y: -4 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelectRole('Cliente')}
          className="bg-white border-2 border-gray-100 hover:border-orange-500 rounded-3xl p-8 text-left transition-all shadow-xl hover:shadow-orange-100 flex flex-col justify-between h-72 group"
        >
          <div className="p-4 bg-orange-50 rounded-2xl w-14 h-14 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
            <Utensils className="w-7 h-7 text-orange-600 group-hover:text-white transition-all" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-orange-600 font-bold uppercase tracking-wider">Mesa / Pedidos</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">Cliente</h3>
            <p className="text-gray-500 text-xs mt-2 leading-relaxed">
              Ver el menú interactivo, seleccionar tacos, bebidas, complementos, cantidad detallada y enviar la orden directo a cocina.
            </p>
          </div>
        </motion.button>

        {/* EMPLEADO CARD */}
        <motion.button
          whileHover={{ scale: 1.03, y: -4 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelectRole('Empleado')}
          className="bg-white border-2 border-gray-100 hover:border-blue-500 rounded-3xl p-8 text-left transition-all shadow-xl hover:shadow-blue-100 flex flex-col justify-between h-72 group"
        >
          <div className="p-4 bg-blue-50 rounded-2xl w-14 h-14 flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-colors duration-300">
            <Clock className="w-7 h-7 text-blue-600 group-hover:text-white transition-all" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-blue-600 font-bold uppercase tracking-wider">Cocina • Mostrador</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">Empleado</h3>
            <p className="text-gray-500 text-xs mt-2 leading-relaxed">
              Supervisión de tickets entrantes, actualización de preparación, despacho de órdenes y control operativo de stock inmediato.
            </p>
          </div>
        </motion.button>

        {/* ADMINISTRADOR CARD */}
        <motion.button
          whileHover={{ scale: 1.03, y: -4 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelectRole('Admin')}
          className="bg-white border-2 border-gray-100 hover:border-emerald-500 rounded-3xl p-8 text-left transition-all shadow-xl hover:shadow-emerald-100 flex flex-col justify-between h-72 group"
        >
          <div className="p-4 bg-emerald-50 rounded-2xl w-14 h-14 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-colors duration-300">
            <Shield className="w-7 h-7 text-emerald-600 group-hover:text-white transition-all" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-emerald-600 font-bold uppercase tracking-wider">Finanzas / Gerencia</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">Administrador</h3>
            <p className="text-gray-500 text-xs mt-2 leading-relaxed">
              Control total de ventas reales, alta y edición de productos, reportes exactos de disponibilidad, mermas e inventario faltante.
            </p>
          </div>
        </motion.button>
      </div>
    </div>
  );
}
