import React, { useState, useCallback, useEffect } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ToastProvider, useToast } from './contexts/ToastContext';
import LoginPage from './pages/LoginPage';
import Sidebar from './components/Sidebar';
import AdminDashboard from './pages/AdminDashboard';
import HospitalDashboard from './pages/HospitalDashboard';
import SupplierDashboard from './pages/SupplierDashboard';
import RequestsPage from './pages/RequestsPage';
import DronesPage from './pages/DronesPage';
import DeliveriesPage from './pages/DeliveriesPage';
import InventoryPage from './pages/InventoryPage';
import { useWebSocket } from './hooks/useWebSocket';
import { api } from './services/api';
import { Drone, Notification } from './types';

function AppContent() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [activePage, setActivePage] = useState('dashboard');
  const [drones, setDrones] = useState<Drone[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [wsConnected, setWsConnected] = useState(false);

  useEffect(() => {
    if (user) {
      api.getDrones().then((d: any) => setDrones(d)).catch(() => {});
      api.getNotifications(user.role, user.id).then((d: any) => setNotifications(d)).catch(() => {});
    }
  }, [user]);

  const handleDrones = useCallback((updated: Drone[]) => {
    setDrones(updated);
    setWsConnected(true);
  }, []);

  const handleNotification = useCallback((n: Notification) => {
    setNotifications(prev => [n, ...prev]);
    showToast(n.message, n.type === 'SUCCESS' ? 'success' : n.type === 'WARNING' ? 'warning' : n.type === 'ERROR' ? 'error' : 'info');
  }, [showToast]);

  useWebSocket(handleDrones, handleNotification);

  const handleMarkRead = async () => {
    await api.markNotificationsRead(user?.id);
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  if (!user) return <LoginPage />;

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        if (user.role === 'ADMIN') return <AdminDashboard liveDrones={drones} />;
        if (user.role === 'HOSPITAL') return <HospitalDashboard liveDrones={drones} onNavigate={setActivePage} />;
        if (user.role === 'SUPPLIER') return <SupplierDashboard liveDrones={drones} />;
        break;
      case 'requests':
        return <RequestsPage liveDrones={drones} />;
      case 'drones':
        return <DronesPage liveDrones={drones} onDronesUpdate={setDrones} />;
      case 'deliveries':
        return <DeliveriesPage liveDrones={drones} />;
      case 'inventory':
        return <InventoryPage />;
    }
    return null;
  };

  return (
    <div className="flex h-screen overflow-hidden bg-dark-900">
      <Sidebar
        activePage={activePage}
        onPageChange={setActivePage}
        notifications={notifications}
        onMarkRead={handleMarkRead}
        wsConnected={wsConnected}
      />
      <main className="flex-1 overflow-y-auto p-6">
        {renderPage()}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <AppContent />
      </ToastProvider>
    </AuthProvider>
  );
}
