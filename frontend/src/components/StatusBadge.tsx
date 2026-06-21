import React from 'react';

interface Props {
  status: string;
  size?: 'sm' | 'md';
}

const statusConfig: Record<string, { label: string; className: string }> = {
  // Request statuses
  pending: { label: 'Pending', className: 'bg-warn-500/15 text-warn-400 border-warn-500/25' },
  approved: { label: 'Approved', className: 'bg-primary-500/15 text-primary-400 border-primary-500/25' },
  packed: { label: 'Packed', className: 'bg-purple-500/15 text-purple-400 border-purple-500/25' },
  dispatched: { label: 'Dispatched', className: 'bg-sky-500/15 text-sky-400 border-sky-500/25' },
  in_transit: { label: 'In Transit', className: 'bg-accent-500/15 text-accent-400 border-accent-500/25' },
  delivered: { label: 'Delivered', className: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25' },
  rejected: { label: 'Rejected', className: 'bg-danger-500/15 text-danger-400 border-danger-500/25' },
  // Drone statuses
  Active: { label: 'Active', className: 'bg-primary-500/15 text-primary-400 border-primary-500/25' },
  Idle: { label: 'Idle', className: 'bg-slate-500/15 text-slate-400 border-slate-500/25' },
  Maintenance: { label: 'Maintenance', className: 'bg-warn-500/15 text-warn-400 border-warn-500/25' },
  // Urgency
  LOW: { label: 'Low', className: 'bg-slate-500/15 text-slate-400 border-slate-500/25' },
  MEDIUM: { label: 'Medium', className: 'bg-primary-500/15 text-primary-400 border-primary-500/25' },
  HIGH: { label: 'High', className: 'bg-warn-500/15 text-warn-400 border-warn-500/25' },
  CRITICAL: { label: 'Critical', className: 'bg-danger-500/15 text-danger-400 border-danger-500/25 animate-pulse-slow' },
};

export default function StatusBadge({ status, size = 'sm' }: Props) {
  const cfg = statusConfig[status] || { label: status, className: 'bg-slate-500/15 text-slate-400 border-slate-500/25' };
  const sizeClass = size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs';
  return (
    <span className={`inline-flex items-center rounded-full border font-semibold ${sizeClass} ${cfg.className}`}>
      {cfg.label}
    </span>
  );
}
