import React, { useEffect, useState } from 'react';
import { Radio, Package, Truck, Building2, Activity, Zap, TrendingUp } from 'lucide-react';
import { api } from '../services/api';
import { Drone, MedicalRequest, Delivery } from '../types';
import KpiCard from '../components/KpiCard';
import DroneMap from '../components/DroneMap';
import StatusBadge from '../components/StatusBadge';

interface Props { liveDrones: Drone[] }

export default function AdminDashboard({ liveDrones }: Props) {
  const [requests, setRequests] = useState<MedicalRequest[]>([]);
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);

  useEffect(() => {
    api.getRequests().then((d: any) => setRequests(d));
    api.getDeliveries().then((d: any) => setDeliveries(d));
  }, []);

  const active = liveDrones.filter(d => d.status === 'Active').length;
  const idle = liveDrones.filter(d => d.status === 'Idle').length;
  const maintenance = liveDrones.filter(d => d.status === 'Maintenance').length;
  const pending = requests.filter(r => r.status === 'pending').length;
  const inTransit = deliveries.filter(d => d.status === 'in_transit').length;
  const delivered = requests.filter(r => r.status === 'delivered').length;

  const recent = [...requests].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 6);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <Zap size={20} className="text-primary-400" />
            System Overview
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">Real-time drone medical logistics dashboard</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-accent-500/10 border border-accent-500/20">
          <span className="w-2 h-2 rounded-full bg-accent-400 animate-pulse" />
          <span className="text-xs font-semibold text-accent-400">LIVE</span>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard title="Total Drones" value={liveDrones.length} subtitle={`${active} active · ${idle} idle`} icon={<Radio size={18} />} color="blue" />
        <KpiCard title="Active Deliveries" value={inTransit} subtitle="Currently in transit" icon={<Truck size={18} />} color="green" trend="+2 today" />
        <KpiCard title="Pending Requests" value={pending} subtitle="Awaiting supplier action" icon={<Package size={18} />} color="yellow" />
        <KpiCard title="Delivered" value={delivered} subtitle="Completed today" icon={<TrendingUp size={18} />} color="purple" />
      </div>

      {/* Drone fleet status */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Active', count: active, color: 'text-primary-400 bg-primary-500/10 border-primary-500/20' },
          { label: 'Idle', count: idle, color: 'text-slate-400 bg-slate-500/10 border-slate-500/20' },
          { label: 'Maintenance', count: maintenance, color: 'text-warn-400 bg-warn-500/10 border-warn-500/20' },
        ].map(s => (
          <div key={s.label} className={`glass-card p-4 flex items-center gap-3 border ${s.color.split(' ')[2]}`}>
            <Activity size={18} className={s.color.split(' ')[0]} />
            <div>
              <div className={`text-xl font-bold font-mono ${s.color.split(' ')[0]}`}>{s.count}</div>
              <div className="text-xs text-slate-500">{s.label} Drones</div>
            </div>
          </div>
        ))}
      </div>

      {/* Live map */}
      <div className="glass-card p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
            <Radio size={14} className="text-primary-400" /> Live Drone Tracking
          </h2>
          <span className="text-xs text-slate-500 font-mono">{liveDrones.length} drones tracked</span>
        </div>
        <div className="h-64 rounded-xl overflow-hidden bg-dark-950/50">
          <DroneMap drones={liveDrones} deliveries={deliveries} />
        </div>
      </div>

      {/* Recent requests */}
      <div className="glass-card overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-800/50 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
            <Package size={14} className="text-primary-400" /> Recent Requests
          </h2>
          <span className="text-xs text-slate-500">{requests.length} total</span>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-800/50">
              <th className="table-th">Hospital</th>
              <th className="table-th">Medicine</th>
              <th className="table-th">Urgency</th>
              <th className="table-th">Status</th>
              <th className="table-th">Time</th>
            </tr>
          </thead>
          <tbody>
            {recent.map(r => (
              <tr key={r.id} className="table-row">
                <td className="table-td">
                  <div className="flex items-center gap-2">
                    <Building2 size={13} className="text-slate-500" />
                    <span className="text-slate-300">{r.hospitalName}</span>
                  </div>
                </td>
                <td className="table-td font-medium">{r.medicineType}</td>
                <td className="table-td"><StatusBadge status={r.urgency} /></td>
                <td className="table-td"><StatusBadge status={r.status} /></td>
                <td className="table-td text-slate-500 text-xs font-mono">
                  {new Date(r.createdAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
