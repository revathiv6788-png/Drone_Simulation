import React, { useEffect, useState } from 'react';
import { Package, Truck, Clock, CheckCircle, Plus, Building2 } from 'lucide-react';
import { api } from '../services/api';
import { MedicalRequest, Delivery, Drone } from '../types';
import { useAuth } from '../contexts/AuthContext';
import KpiCard from '../components/KpiCard';
import StatusBadge from '../components/StatusBadge';
import DeliveryTimeline from '../components/DeliveryTimeline';
import DroneMap from '../components/DroneMap';

interface Props {
  liveDrones: Drone[];
  onNavigate: (page: string) => void;
}

export default function HospitalDashboard({ liveDrones, onNavigate }: Props) {
  const { user } = useAuth();
  const [requests, setRequests] = useState<MedicalRequest[]>([]);
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<MedicalRequest | null>(null);

  useEffect(() => {
    api.getRequests().then((d: any) => setRequests(d));
    api.getDeliveries().then((d: any) => setDeliveries(d));
  }, []);

  const myRequests = requests.filter(r => r.hospitalId === user?.id);
  const pending = myRequests.filter(r => r.status === 'pending').length;
  const active = myRequests.filter(r => ['approved', 'packed', 'dispatched', 'in_transit'].includes(r.status)).length;
  const done = myRequests.filter(r => r.status === 'delivered').length;

  const myDeliveries = deliveries.filter(d => {
    const req = myRequests.find(r => r.id === d.requestId);
    return !!req;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <Building2 size={20} className="text-accent-400" />
            Hospital Dashboard
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">{user?.name}</p>
        </div>
        <button onClick={() => onNavigate('requests')} className="btn-primary">
          <Plus size={15} /> New Request
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <KpiCard title="My Requests" value={myRequests.length} subtitle="Total submitted" icon={<Package size={18} />} color="blue" />
        <KpiCard title="Active Deliveries" value={active} subtitle="In progress" icon={<Truck size={18} />} color="green" />
        <KpiCard title="Pending" value={pending} subtitle="Awaiting approval" icon={<Clock size={18} />} color="yellow" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* My requests list */}
        <div className="glass-card overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-800/50 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-200">My Requests</h2>
            <span className="text-xs text-slate-500">{myRequests.length} total</span>
          </div>
          <div className="divide-y divide-slate-800/50 max-h-72 overflow-y-auto">
            {myRequests.length === 0 ? (
              <div className="py-8 text-center text-sm text-slate-500">No requests yet</div>
            ) : myRequests.map(r => (
              <button
                key={r.id}
                onClick={() => setSelectedRequest(r === selectedRequest ? null : r)}
                className={`w-full text-left px-5 py-4 hover:bg-white/[0.02] transition-colors ${selectedRequest?.id === r.id ? 'bg-primary-500/5 border-l-2 border-primary-500' : ''}`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-slate-200">{r.medicineType}</span>
                  <StatusBadge status={r.status} />
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span>{r.quantity}</span>
                  <span>·</span>
                  <StatusBadge status={r.urgency} />
                  <span>·</span>
                  <span>{new Date(r.createdAt).toLocaleDateString()}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Timeline or map */}
        <div className="glass-card p-5">
          {selectedRequest ? (
            <>
              <h2 className="text-sm font-semibold text-slate-200 mb-4 flex items-center gap-2">
                <CheckCircle size={14} className="text-accent-400" />
                Delivery Timeline — {selectedRequest.medicineType}
              </h2>
              <DeliveryTimeline statusLogs={selectedRequest.statusLogs} currentStatus={selectedRequest.status} />
            </>
          ) : (
            <>
              <h2 className="text-sm font-semibold text-slate-200 mb-3 flex items-center gap-2">
                <Truck size={14} className="text-accent-400" /> Live Tracking
              </h2>
              <div className="h-56 rounded-xl overflow-hidden bg-dark-950/50">
                <DroneMap drones={liveDrones} deliveries={myDeliveries} />
              </div>
              <p className="text-xs text-slate-500 mt-2 text-center">Select a request to view its delivery timeline</p>
            </>
          )}
        </div>
      </div>

      {/* Recent completed */}
      {done > 0 && (
        <div className="glass-card p-5">
          <h2 className="text-sm font-semibold text-slate-200 mb-3 flex items-center gap-2">
            <CheckCircle size={14} className="text-accent-400" /> Completed Deliveries
          </h2>
          <div className="space-y-2">
            {myRequests.filter(r => r.status === 'delivered').map(r => (
              <div key={r.id} className="flex items-center justify-between px-4 py-3 rounded-xl bg-accent-500/5 border border-accent-500/10">
                <div>
                  <span className="text-sm font-medium text-slate-200">{r.medicineType}</span>
                  <span className="text-xs text-slate-500 ml-2">{r.quantity}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500">{new Date(r.updatedAt).toLocaleDateString()}</span>
                  <StatusBadge status="delivered" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
