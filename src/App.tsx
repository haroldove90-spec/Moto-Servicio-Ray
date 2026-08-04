import React, { useState, useEffect } from 'react';
import { UserRole, ServiceOrder, InventoryItem, SalesTransaction, KardexEntry, OrderStatus } from './types';
import { INITIAL_EMPLOYEES, INITIAL_ORDERS, INITIAL_INVENTORY, INITIAL_SALES, INITIAL_KARDEX } from './data/initialData';
import { RoleSelector } from './components/RoleSelector';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { PosModule } from './components/pos/PosModule';
import { MechanicModule } from './components/mechanic/MechanicModule';
import { ClientModule } from './components/client/ClientModule';
import { InventoryModule } from './components/inventory/InventoryModule';
import { OrdersList } from './components/orders/OrdersList';
import { TicketModal } from './components/common/TicketModal';

export default function App() {
  // Role State: null = Home Role Selector (No Header, No Nav)
  const [currentRole, setCurrentRole] = useState<UserRole | null>(null);
  const [activeTab, setActiveTab] = useState<string>('admin-dashboard');

  // App Master Data State
  const [employees] = useState(INITIAL_EMPLOYEES);
  const [orders, setOrders] = useState<ServiceOrder[]>(INITIAL_ORDERS);
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [sales, setSales] = useState<SalesTransaction[]>(INITIAL_SALES);
  const [kardex, setKardex] = useState<KardexEntry[]>(INITIAL_KARDEX);

  // Modal Print State
  const [ticketOrder, setTicketOrder] = useState<ServiceOrder | null>(null);
  const [ticketSale, setTicketSale] = useState<SalesTransaction | null>(null);

  // Set default active tab when role changes
  const handleSelectRole = (role: UserRole) => {
    setCurrentRole(role);
    switch (role) {
      case 'admin':
        setActiveTab('admin-dashboard');
        break;
      case 'pos':
        setActiveTab('pos-reception');
        break;
      case 'mechanic':
        setActiveTab('mechanic-orders');
        break;
      case 'client':
        setActiveTab('client-status');
        break;
    }
  };

  const handleLogout = () => {
    setCurrentRole(null);
  };

  // Timer Tick Interval for Running Mechanic Timers
  useEffect(() => {
    const interval = setInterval(() => {
      setOrders((prevOrders) =>
        prevOrders.map((o) => {
          if (o.isTimerRunning) {
            return { ...o, totalMinutesSpent: o.totalMinutesSpent + 1 };
          }
          return o;
        })
      );
    }, 60000); // Increments minute every 60 seconds

    return () => clearInterval(interval);
  }, []);

  // Order Handlers
  const handleCreateOrder = (newOrder: ServiceOrder) => {
    setOrders((prev) => [newOrder, ...prev]);
  };

  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  };

  const handleAddPartToOrder = (orderId: string, item: InventoryItem, qty: number) => {
    // Deduct stock from inventory
    setInventory((prev) =>
      prev.map((inv) =>
        inv.id === item.id ? { ...inv, stock: Math.max(0, inv.stock - qty) } : inv
      )
    );

    // Add item to order
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id === orderId) {
          const newItem = {
            id: `I-${Date.now()}`,
            code: item.code,
            description: item.name,
            quantity: qty,
            unitPrice: item.price,
            total: item.price * qty,
            isLabor: false,
          };
          const updatedItems = [...o.items, newItem];
          const partsCost = updatedItems.filter((i) => !i.isLabor).reduce((acc, i) => acc + i.total, 0);
          const laborCost = updatedItems.filter((i) => i.isLabor).reduce((acc, i) => acc + i.total, 0);

          return {
            ...o,
            items: updatedItems,
            partsCost,
            laborCost,
            totalCost: partsCost + laborCost,
          };
        }
        return o;
      })
    );

    // Add Kardex Log
    setKardex((prev) => [
      {
        id: `K-${Date.now()}`,
        timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
        itemCode: item.code,
        itemName: item.name,
        type: 'Salida',
        quantity: qty,
        previousStock: item.stock,
        newStock: item.stock - qty,
        reason: `Cargado a Orden ${orderId}`,
        user: 'Mecánico de Taller',
      },
      ...prev,
    ]);
  };

  const handleToggleTimer = (orderId: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, isTimerRunning: !o.isTimerRunning } : o))
    );
  };

  // Inventory Handlers
  const handleUpdateStock = (itemId: string, newStock: number) => {
    setInventory((prev) =>
      prev.map((i) => (i.id === itemId ? { ...i, stock: newStock } : i))
    );
  };

  const handleAddItem = (newItem: InventoryItem) => {
    setInventory((prev) => [newItem, ...prev]);
  };

  // POS Handlers
  const handleRecordSale = (sale: SalesTransaction) => {
    setSales((prev) => [sale, ...prev]);
  };

  const handlePrintTicket = (order?: ServiceOrder, sale?: SalesTransaction) => {
    setTicketOrder(order || null);
    setTicketSale(sale || null);
  };

  // Staff name preview
  const getStaffNameForRole = (role: UserRole) => {
    switch (role) {
      case 'admin':
        return 'Raymundo Gómez (Gerente)';
      case 'pos':
        return 'David Castillo / Andrés Silva';
      case 'mechanic':
        return 'Carlos Ruiz / Jorge Morales';
      case 'client':
        return 'Modo Consulta';
    }
  };

  // SCREEN 1: Home Role Selector (No Header, No Navigation)
  if (!currentRole) {
    return <RoleSelector onSelectRole={handleSelectRole} />;
  }

  // SCREEN 2: Active Role Experience
  return (
    <div className="w-full min-h-screen bg-[#0d0d0d] text-gray-100 flex flex-col font-sans">
      {/* Header */}
      <Header
        currentRole={currentRole}
        onLogout={handleLogout}
        staffName={getStaffNameForRole(currentRole)}
      />

      {/* Main Container: Sidebar + Content */}
      <div className="flex-1 flex w-full relative">
        {/* Navigation Sidebar / Mobile Bottom Nav */}
        <Navigation
          currentRole={currentRole}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />

        {/* Content Area - Full Width Unencapsulated Interface */}
        <main className="flex-1 p-4 md:p-8 pb-24 md:pb-8 w-full max-w-full overflow-x-hidden">
          {activeTab === 'admin-dashboard' && (
            <AdminDashboard
              employees={employees}
              orders={orders}
              inventory={inventory}
              kardex={kardex}
            />
          )}

          {activeTab === 'productivity' && (
            <AdminDashboard
              employees={employees}
              orders={orders}
              inventory={inventory}
              kardex={kardex}
            />
          )}

          {activeTab === 'pos-reception' && (
            <PosModule
              mode="reception"
              inventory={inventory}
              employees={employees}
              onCreateOrder={handleCreateOrder}
              onRecordSale={handleRecordSale}
              onPrintTicket={handlePrintTicket}
            />
          )}

          {(activeTab === 'pos-counter' || activeTab === 'pos-sales') && (
            <PosModule
              mode="counter"
              inventory={inventory}
              employees={employees}
              onCreateOrder={handleCreateOrder}
              onRecordSale={handleRecordSale}
              onPrintTicket={handlePrintTicket}
            />
          )}

          {(activeTab === 'mechanic-orders' || activeTab === 'mechanic-timer') && (
            <MechanicModule
              orders={orders}
              inventory={inventory}
              onUpdateOrderStatus={handleUpdateOrderStatus}
              onAddPartToOrder={handleAddPartToOrder}
              onToggleTimer={handleToggleTimer}
            />
          )}

          {(activeTab === 'client-status' || activeTab === 'client-quote' || activeTab === 'client-whatsapp') && (
            <ClientModule orders={orders} />
          )}

          {activeTab === 'inventory' && (
            <InventoryModule
              inventory={inventory}
              onUpdateStock={handleUpdateStock}
              onAddItem={handleAddItem}
            />
          )}

          {activeTab === 'orders' && (
            <OrdersList
              orders={orders}
              employees={employees}
              onUpdateStatus={handleUpdateOrderStatus}
              onPrintTicket={(ord) => handlePrintTicket(ord)}
            />
          )}
        </main>
      </div>

      {/* Thermal Ticket Modal */}
      {(ticketOrder || ticketSale) && (
        <TicketModal
          order={ticketOrder}
          sale={ticketSale}
          onClose={() => {
            setTicketOrder(null);
            setTicketSale(null);
          }}
        />
      )}
    </div>
  );
}
