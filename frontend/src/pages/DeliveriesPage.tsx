import React, { useEffect, useState } from 'react';
import { Truck, Radio, Clock, MapPin, ChevronDown } from 'lucide-react';
import { api } from '../services/api';
import { Delivery, Drone, MedicalRequest } from '../types';
import StatusBadge from '../components/StatusBadge';
import DroneMap from '../components/DroneMap';
import DeliveryTimeline from '../components/DeliveryTimeline';

interface Props { liveDrones: Drone[] }

export default function DeliveriesPage({ liveDrones }: Props) {
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);
  const [requests, setRequests] = useState<MedicalRequest[]>([]);
  const [selectedDelivery, setSelectedDelivery] = useState<Delivery | null>(null);

  useEffect(() => {
    api.getDeliveries().then((d: any) => setDeliveries(d));
    api.getRequests().then((d: any) => setRequests(d));
  }, []);

  const active = deliveries.filter(d => ['dispatched', 'in_transit'].includes(d.status)).length;

  const getRequest = (deliveryId: string) =>
    requests.find(r => deliveries.find(d => d.id === deliveryId)?.requestId === r.id);

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <Truck size={20} className="text-accent-400" /> Deliveries
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">{deliveries.length} total · {active} active</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Deliveries list */}
        <div className="lg:col-span-2 glass-card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-800/50">
                <th className="table-th">Delivery ID</th>
                <th className="table-th">Drone</th>
                <th className="table-th">Status</th>
                <th className="table-th">Origin</th>
                <th className="table-th">ETA</th>
              </tr>
            </thead>
            <tbody>
              {deliveries.length === 0 ? (
                <tr><td colSpan={5} className="table-td text-center text-slate-500 py-10">No deliveries yet</td></tr>
              ) : deliveries.map(d => (
                <tr
                  key={d.id}
                  className={`table-row cursor-pointer ${selectedDelivery?.id === d.id ? 'bg-primary-500/5' : ''}`}
                  onClick={() => setSelectedDelivery(d === selectedDelivery ? null : d)}
                >
                  <td className="table-td">
                    <span className="font-mono text-xs text-slate-400">#{d.id.substring(0, 6)}</span>
                  </td>
                  <td className="table-td">
                    <div className="flex items-center gap-1.5">
                      <Radio size={12} className="text-primary-400" />
                      <span className="font-mono text-xs">{d.droneCode}</span>
                    </div>
                  </td>
                  <td className="table-td"><StatusBadge status={d.status} /></td>
                  <td className="table-td text-xs text-slate-500">
                    <div className="flex items-center gap-1">
                      <MapPin size={11} />
                      {d.originLatitude.toFixed(3)}, {d.originLongitude.toFixed(3)}
                    </div>
                  </td>
                  <td className="table-td text-xs text-slate-500">
                    <div className="flex items-center gap-1">
                      <Clock size={11} />
                      {d.estimatedArrival ? new Date(d.estimatedArrival).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) : '—'}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Side panel */}
        <div className="space-y-4">
          <div className="glass-card p-4">
            <h2 className="text-sm font-semibold text-slate-200 mb-3 flex items-center gap-2">
              <Radio size={14} className="text-primary-400" /> Live Tracking Map
            </h2>
            <div className="h-56 rounded-xl overflow-hidden bg-dark-950/50">
              <DroneMap drones={liveDrones} deliveries={deliveries} />
            </div>
          </div>

          {selectedDelivery && (() => {
            const req = requests.find(r => r.id === selectedDelivery.requestId);
            return (
              <div className="glass-card p-4 animate-fade-in">
                <h3 className="text-sm font-semibold text-slate-200 mb-3">
                  Delivery Timeline
                </h3>
                <div className="text-xs space-y-1.5 mb-4">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Drone</span>
                    <span className="font-mono text-slate-300">{selectedDelivery.droneCode}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Dest</span>
                    <span className="font-mono text-slate-300">{selectedDelivery.destinationLatitude.toFixed(3)}</span>
                  </div>
                  {req && (
                    <div className="flex justify-between">
                      <span className="text-slate-500">Medicine</span>
                      <span className="text-slate-300">{req.medicineType}</span>
                    </div>
                  )}
                </div>
                {req && (
                  <div className="border-t border-slate-800/50 pt-3">
                    <DeliveryTimeline statusLogs={req.statusLogs} currentStatus={req.status} />
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
}
