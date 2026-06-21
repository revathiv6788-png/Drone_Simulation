import React from 'react';
import { Bell, X, CheckCheck, Info, CheckCircle, AlertTriangle, XCircle } from 'lucide-react';
import { Notification } from '../types';

interface Props {
  notifications: Notification[];
  onMarkRead: () => void;
  onClose: () => void;
}

const typeConfig = {
  INFO: { icon: <Info size={14} />, color: 'text-primary-400', bg: 'bg-primary-500/10' },
  SUCCESS: { icon: <CheckCircle size={14} />, color: 'text-accent-400', bg: 'bg-accent-500/10' },
  WARNING: { icon: <AlertTriangle size={14} />, color: 'text-warn-400', bg: 'bg-warn-500/10' },
  ERROR: { icon: <XCircle size={14} />, color: 'text-danger-400', bg: 'bg-danger-500/10' },
};

function timeAgo(ts: string) {
  const diff = Date.now() - new Date(ts).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export default function NotificationPanel({ notifications, onMarkRead, onClose }: Props) {
  const unread = notifications.filter(n => !n.read).length;

  return (
    <div className="fixed left-64 bottom-16 z-50 w-80 glass-card shadow-2xl animate-slide-in">
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800/50">
        <div className="flex items-center gap-2">
          <Bell size={16} className="text-primary-400" />
          <span className="font-semibold text-sm text-slate-200">Notifications</span>
          {unread > 0 && (
            <span className="px-1.5 py-0.5 rounded-full bg-danger-500 text-white text-[10px] font-bold">{unread}</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {unread > 0 && (
            <button onClick={onMarkRead} className="text-xs text-primary-400 hover:text-primary-300 flex items-center gap-1">
              <CheckCheck size={12} /> Mark all read
            </button>
          )}
          <button onClick={onClose} className="text-slate-500 hover:text-slate-300">
            <X size={16} />
          </button>
        </div>
      </div>

      <div className="max-h-80 overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="py-8 text-center text-sm text-slate-500">No notifications</div>
        ) : (
          notifications.map(n => {
            const cfg = typeConfig[n.type] || typeConfig.INFO;
            return (
              <div key={n.id} className={`px-4 py-3 border-b border-slate-800/30 hover:bg-white/[0.02] transition-colors ${!n.read ? 'bg-white/[0.015]' : ''}`}>
                <div className="flex items-start gap-3">
                  <div className={`mt-0.5 w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${cfg.bg} ${cfg.color}`}>
                    {cfg.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-slate-200">{n.title}</p>
                      {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-primary-400 flex-shrink-0" />}
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{n.message}</p>
                    <p className="text-[10px] text-slate-600 mt-1">{timeAgo(n.createdAt)}</p>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
