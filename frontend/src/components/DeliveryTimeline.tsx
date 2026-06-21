import React from 'react';
import { CheckCircle, Clock, Package, Truck, MapPin, Star } from 'lucide-react';
import { StatusLog } from '../types';

interface Props {
  statusLogs: StatusLog[];
  currentStatus: string;
}

const allStatuses = ['pending', 'approved', 'packed', 'dispatched', 'in_transit', 'delivered'];

const statusConfig: Record<string, { label: string; icon: React.ReactNode; color: string }> = {
  pending: { label: 'Request Submitted', icon: <Clock size={14} />, color: 'text-slate-400' },
  approved: { label: 'Approved', icon: <CheckCircle size={14} />, color: 'text-primary-400' },
  packed: { label: 'Package Prepared', icon: <Package size={14} />, color: 'text-warn-400' },
  dispatched: { label: 'Drone Dispatched', icon: <Truck size={14} />, color: 'text-primary-400' },
  in_transit: { label: 'In Transit', icon: <MapPin size={14} />, color: 'text-accent-400' },
  delivered: { label: 'Delivered', icon: <Star size={14} />, color: 'text-accent-400' },
  rejected: { label: 'Rejected', icon: <CheckCircle size={14} />, color: 'text-danger-400' },
};

function formatDate(ts: string) {
  try {
    return new Date(ts).toLocaleString('en-US', {
      month: 'short', day: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  } catch { return ts; }
}

export default function DeliveryTimeline({ statusLogs, currentStatus }: Props) {
  const logMap = new Map(statusLogs?.map(l => [l.status, l]) || []);
  const currentIdx = allStatuses.indexOf(currentStatus);

  return (
    <div className="space-y-0">
      {allStatuses.map((status, idx) => {
        const log = logMap.get(status);
        const isDone = idx <= currentIdx && currentStatus !== 'rejected';
        const isCurrent = status === currentStatus;
        const cfg = statusConfig[status];

        return (
          <div key={status} className="flex gap-3">
            {/* Line + dot */}
            <div className="flex flex-col items-center">
              <div className={`w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0 border transition-all duration-300 ${
                isDone
                  ? isCurrent
                    ? 'bg-primary-600/30 border-primary-500/50 text-primary-300 shadow-lg shadow-primary-500/20'
                    : 'bg-accent-600/20 border-accent-500/30 text-accent-400'
                  : 'bg-slate-800/50 border-slate-700/30 text-slate-600'
              }`}>
                {cfg.icon}
              </div>
              {idx < allStatuses.length - 1 && (
                <div className={`w-0.5 flex-1 my-1 min-h-[16px] rounded transition-all duration-500 ${isDone ? 'bg-accent-500/30' : 'bg-slate-800'}`} />
              )}
            </div>

            {/* Content */}
            <div className={`flex-1 pb-3 ${idx === allStatuses.length - 1 ? '' : ''}`}>
              <div className="flex items-center justify-between">
                <span className={`text-sm font-semibold ${isCurrent ? 'text-white' : isDone ? 'text-slate-300' : 'text-slate-600'}`}>
                  {cfg.label}
                </span>
                {isCurrent && (
                  <span className="px-2 py-0.5 rounded-full bg-primary-500/15 border border-primary-500/25 text-primary-400 text-[10px] font-semibold">
                    Current
                  </span>
                )}
              </div>
              {log ? (
                <p className="text-xs text-slate-500 mt-0.5">{formatDate(log.timestamp)} · {log.note}</p>
              ) : (
                <p className="text-xs text-slate-700 mt-0.5">Pending</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
