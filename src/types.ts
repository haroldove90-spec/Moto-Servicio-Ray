export type UserRole = 'admin' | 'pos' | 'mechanic' | 'client';

export type OrderStatus = 
  | 'Recibida'
  | 'En Diagnóstico'
  | 'Esperando Piezas'
  | 'En Reparación'
  | 'Lista para Entrega'
  | 'Entregada & Cobrada';

export interface Employee {
  id: string;
  name: string;
  role: string;
  avatar: string;
  activeOrdersCount: number;
  completedOrdersMonth: number;
  hoursWorkedMonth: number;
  commissionEarnedMonth: number;
}

export interface DamageCheck {
  scratchesFront: boolean;
  scratchesRear: boolean;
  scratchesLeft: boolean;
  scratchesRight: boolean;
  missingMirrors: boolean;
  brokenLights: boolean;
  flatTires: boolean;
  notes: string;
}

export interface ServiceItem {
  id: string;
  code: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
  isLabor: boolean;
}

export interface ServiceOrder {
  id: string; // e.g. ORD-1027
  clientName: string;
  clientPhone: string;
  clientEmail?: string;
  // Motorcycle details
  brand: string;
  model: string;
  year: number;
  vin: string;
  licensePlate: string;
  mileage: number;
  fuelLevel: number; // 0 to 100%
  // Digital Reception & Damaged Diagram
  damageCheck: DamageCheck;
  clientSignature?: string; // base64 or text signature representation
  receptionDate: string;
  estimatedDeliveryDate: string;
  // Assignment & Workflow
  status: OrderStatus;
  assignedMechanicId: string;
  assignedMechanicName: string;
  // Financials
  items: ServiceItem[];
  laborCost: number;
  partsCost: number;
  totalCost: number;
  isPaid: boolean;
  paymentMethod?: 'Efectivo' | 'Transferencia' | 'Tarjeta' | 'Combinado';
  // Timer tracking
  timerStartedAt?: string; // ISO string
  totalMinutesSpent: number;
  isTimerRunning: boolean;
}

export interface InventoryItem {
  id: string;
  code: string; // e.g. REF-089 or MOTO-2026
  name: string;
  category: 'Refacciones' | 'Motos Nuevas' | 'Insumos / Aceites';
  stock: number;
  minStock: number;
  price: number;
  cost: number;
  location?: string;
  vinSerial?: string; // Specific for Motos Nuevas
  modelYear?: number;
  color?: string;
}

export interface SalesTransaction {
  id: string; // VTA-5012
  date: string;
  type: 'Orden Servicio' | 'Venta Mostrador' | 'Venta Motocicleta';
  orderId?: string;
  items: { code: string; name: string; qty: number; unitPrice: number; total: number }[];
  total: number;
  paymentMethod: 'Efectivo' | 'Transferencia' | 'Tarjeta' | 'Combinado';
  staffName: string;
}

export interface KardexEntry {
  id: string;
  timestamp: string;
  itemCode: string;
  itemName: string;
  type: 'Entrada' | 'Salida' | 'Ajuste';
  quantity: number;
  previousStock: number;
  newStock: number;
  reason: string;
  user: string;
}
