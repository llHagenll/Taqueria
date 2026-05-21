export type UserRole = 'Admin' | 'Cliente' | 'Empleado';

export type Category = 'Tacos' | 'Bebidas' | 'Productos Extra';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  stock: number;
  description?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Ticket {
  id: string;
  customerName: string;
  tableNumber: string;
  items: { 
    productId: string; 
    name: string; 
    price: number; 
    quantity: number; 
  }[];
  total: number;
  status: 'Recibido' | 'Preparando' | 'Listo' | 'Entregado';
  timestamp: string;
}

export interface LogEntry {
  id: string;
  action: string;
  timestamp: string;
  role: UserRole;
}
