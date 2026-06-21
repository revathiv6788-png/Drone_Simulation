import React, { useState, useCallback } from 'react';
import {
  Zap, LayoutDashboard, Package, Truck, Bell, LogOut,
  ChevronLeft, ChevronRight, Wifi, WifiOff, Radio, Building2, ShoppingBag
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import NotificationPanel from './NotificationPanel';
import { Notification } from '../types';

interface SidebarProps {
  activePage: string;
  onPageChange: (page: string) => void;
  notifications: Notification[];
  onMarkRead: () => void;
  wsConnected: boolean;
}

const navItems: Record<string, { icon: React.ReactNode; label: string; page: string }[]> = {
  ADMIN: [
    { icon: <LayoutDashboard size={18} />, label: 'Dashboard', page: 'dashboard' },
    { icon: <Radio size={18} />, label: 'Drones', page: 'drones' },
    { icon: <Package size={18} />, label: 'Requests', page: 'requests' },
    { icon: <Truck size={18} />, label: 'Deliveries', page: 'deliveries' },
  ],
  HOSPITAL: [
    { icon: <LayoutDashboard size={18} />, label: 'Dashboard', page: 'dashboard' },
    { icon: <Package size={18} />, label: 'My Requests', page: 'requests' },
    { icon: <Truck size={18} />, label: 'Track Delivery', page: 'deliveries' },
    { icon: <ShoppingBag size={18} />, label: 'Inventory', page: 'inventory' },
  ],
  SUPPLIER: [
    { icon: <LayoutDashboard size={18} />, label: 'Dashboard', page: 'dashboard' },
    { icon: <Package size={18} />, label: 'Requests', page: 'requests' },
    { icon: <Radio size={18} />, label: 'Drones', page: 'drones' },
    { icon: <Truck size={18} />, label: 'Deliveries', page: 'deliveries' },
  ],
};

const roleColors: Record<string, string> = {
  ADMIN: 'text-primary-400 bg-primary-500/10 border-primary-500/20',
  HOSPITAL: 'text-accent-400 bg-accent-500/10 border-accent-500/20',
  SUPPLIER: 'text-warn-400 bg-warn-500/10 border-warn-500/20',
};

const roleIcons: Record<string, React.ReactNode> = {
  ADMIN: <Zap size={12} />,
  HOSPITAL: <Building2 size={12} />,
  SUPPLIER: <ShoppingBag size={12} />,
};

export default function Sidebar({ activePage, onPageChange, notifications, onMarkRead, wsConnected }: SidebarProps) {
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [showNotifs, setShowNotifs] = useState(false);

  const unread = notifications.filter(n => !n.read).length;
  const items = navItems[user?.role || 'ADMIN'];

  return (
    <>
      <aside className={`relative flex flex-col glass border-r border-slate-800/50 transition-all duration-300 ${collapsed ? 'w-16' : 'w-60'}`}>
        {/* Header */}
        <div className={`flex items-center gap-3 p-4 border-b border-slate-800/50 ${collapsed ? 'justify-center' : ''}`}>
          <div className="flex-shrink-0 w-8 h-8 rounded-xl bg-primary-600/20 border border-primary-500/30 flex items-center justify-center">
            <Zap size={16} className="text-primary-400" />
          </div>
          {!collapsed && (
            <div>
              <div className="font-bold text-white text-sm leading-tight">MediDrone</div>
              <div className="text-xs text-slate-500">v2.0 Systems</div>
            </div>
          )}
        </div>

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-16 z-10 w-6 h-6 rounded-full bg-dark-850 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-slate-200 transition-colors"
        >
          {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
        </button>

        {/* User info */}
        {!collapsed && (
          <div className="mx-3 mt-3 p-3 rounded-xl bg-white/[0.03] border border-slate-800/50">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-slate-700 flex items-center justify-center text-sm font-bold text-slate-200">
                {user?.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-slate-200 truncate">{user?.name}</div>
                <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold border ${roleColors[user?.role || 'ADMIN']}`}>
                  {roleIcons[user?.role || 'ADMIN']}
                  {user?.role}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-1 mt-2">
          {items.map(item => (
            <button
              key={item.page}
              onClick={() => onPageChange(item.page)}
              className={`w-full ${activePage === item.page ? 'sidebar-item-active' : 'sidebar-item-inactive'} ${collapsed ? 'justify-center' : ''}`}
              title={collapsed ? item.label : ''}
            >
              {item.icon}
              {!collapsed && <span>{item.label}</span>}
            </button>
          ))}
        </nav>

        {/* Bottom actions */}
        <div className="p-3 border-t border-slate-800/50 space-y-1">
          {/* WS status */}
          {!collapsed && (
            <div className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium ${wsConnected ? 'text-accent-400 bg-accent-500/5' : 'text-slate-500 bg-slate-800/30'}`}>
              {wsConnected ? <Wifi size={12} /> : <WifiOff size={12} />}
              {wsConnected ? 'Live Connected' : 'Disconnected'}
            </div>
          )}

          {/* Notifications */}
          <button
            onClick={() => setShowNotifs(!showNotifs)}
            className={`w-full sidebar-item-inactive relative ${collapsed ? 'justify-center' : ''}`}
          >
            <Bell size={18} />
            {!collapsed && <span>Notifications</span>}
            {unread > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-danger-500 text-white text-[9px] font-bold flex items-center justify-center">
                {unread > 9 ? '9+' : unread}
              </span>
            )}
          </button>

          <button onClick={logout} className={`w-full sidebar-item-inactive text-danger-400/80 hover:text-danger-400 ${collapsed ? 'justify-center' : ''}`}>
            <LogOut size={18} />
            {!collapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Notification panel */}
      {showNotifs && (
        <NotificationPanel
          notifications={notifications}
          onMarkRead={onMarkRead}
          onClose={() => setShowNotifs(false)}
        />
      )}
    </>
  );
}
