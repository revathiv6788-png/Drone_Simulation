import React, { useEffect, useState } from 'react';
import { Package, CheckCircle, XCircle, Truck, Radio, AlertTriangle, ShoppingBag } from 'lucide-react';
import { api } from '../services/api';
import { MedicalRequest, Drone, Delivery } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import KpiCard from '../components/KpiCard';
import StatusBadge from '../components/StatusBadge';
import DroneMap from '../components/DroneMap';

interface Props { liveDrones: Drone[] }

export default function SupplierDashboard({ liveDrones }: Props) {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [requests, setRequests] = useState<MedicalRequest[]>([]);
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);
  const [assignDroneModal, setAssignDroneModal] = useState<MedicalRequest | null>(null);
  const [selectedDrone, setSelectedDrone] = useState('');

  useEffect(() => {
    refresh();
  }, []);

  const refresh = () => {
    api.getRequests().then((d: any) => setRequests(d));
    api.getDeliveries().then((d: any) => setDeliveries(d));
  };

  const pending = requests.filter(r => r.status === 'pending');
  const myRequests = requests.filter(r => r.supplierId === user?.id);
  const inProgress = myRequests.filter(r => ['approved', 'packed', 'dispatched', 'in_transit'].includes(r.status));
  const completed = myRequests.filter(r => r.status === 'delivered');
  const idleDrones = liveDrones.filter(d => d.status === 'Idle');

  const handleAccept = async (req: MedicalRequest) => {
    await api.updateRequest(req.id, { status: 'approved', supplierId: user?.id, supplierName: user?.name });
    showToast(`Request for ${req.medicineType} accepted`, 'success');
    refresh();
  };

  const handleReject = async (req: MedicalRequest) => {
    await api.updateRequest(req.id, { status: 'rejected' });
    showToast('Request rejected', 'warning');
    refresh();
  };

  const handlePack = async (req: MedicalRequest) => {
    await api.updateRequest(req.id, { status: 'packed' });
    showToast('Package marked as prepared', 'info');
    refresh();
  };

  const handleDispatch = async (req: MedicalRequest) => {
    if (!selectedDrone) return;
    const drone = liveDrones.find(d => d.id === selectedDrone);
    if (!drone) return;
    await api.updateRequest(req.id, { status: 'dispatched' });
    await api.createDelivery({
      requestId: req.id,
      droneId: drone.id,
      destinationLatitude: req.destLatitude,
      destinationLongitude: req.destLongitude,
    });
    showToast(`Drone ${drone.droneCode} dispatched!`, 'success');
    setAssignDroneModal(null);
    setSelectedDrone('');
    refresh();
  };

  const handleMarkDelivered = async (req: MedicalRequest) => {
    await api.updateRequest(req.id, { status: 'delivered' });
    const delivery = deliveries.find(d => d.requestId === req.id);
    if (delivery) await api.updateDelivery(delivery.id, { status: 'delivered' });
    showToast(`Delivery of ${req.medicineType} marked complete`, 'success');
    refresh();
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <ShoppingBag size={20} className="text-warn-400" /> Supplier Dashboard
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">{user?.name}</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-warn-500/10 border border-warn-500/20">
          <span className="text-xs font-semibold text-warn-400">{idleDrones.length} drones ready</span>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard title="Pending Requests" value={pending.length} subtitle="Need action" icon={<AlertTriangle size={18} />} color="yellow" />
        <KpiCard title="In Progress" value={inProgress.length} subtitle="Actively handling" icon={<Truck size={18} />} color="blue" />
        <KpiCard title="Completed" value={completed.length} subtitle="Total delivered" icon={<CheckCircle size={18} />} color="green" />
        <KpiCard title="Idle Drones" value={idleDrones.length} subtitle="Ready for dispatch" icon={<Radio size={18} />} color="purple" />
      </div>

      {/* Incoming pending requests */}
      {pending.length > 0 && (
        <div className="glass-card overflow-hidden">
          <div className="px-5 py-4 border-b border-warn-500/20 bg-warn-500/5 flex items-center gap-2">
            <AlertTriangle size={14} className="text-warn-400" />
            <h2 className="text-sm font-semibold text-warn-300">Incoming Requests ({pending.length})</h2>
          </div>
          <div className="divide-y divide-slate-800/50">
            {pending.map(r => (
              <div key={r.id} className="px-5 py-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-sm font-semibold text-slate-200">{r.medicineType}</span>
                      <StatusBadge status={r.urgency} />
                    </div>
                    <div className="text-xs text-slate-500 space-x-2">
                      <span>{r.hospitalName}</span>
                      <span>·</span>
                      <span>{r.quantity}</span>
                      {r.notes && <><span>·</span><span className="italic">{r.notes}</span></>}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 ml-4">
                    <button onClick={() => handleReject(r)} className="btn-danger">
                      <XCircle size={13} /> Reject
                    </button>
                    <button onClick={() => handleAccept(r)} className="btn-success">
                      <CheckCircle size={13} /> Accept
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* In progress requests */}
      {inProgress.length > 0 && (
        <div className="glass-card overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-800/50">
            <h2 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
              <Truck size={14} className="text-primary-400" /> Active Orders
            </h2>
          </div>
          <div className="divide-y divide-slate-800/50">
            {inProgress.map(r => (
              <div key={r.id} className="px-5 py-4 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-sm font-semibold text-slate-200">{r.medicineType}</span>
                    <StatusBadge status={r.status} />
                  </div>
                  <div className="text-xs text-slate-500">
                    {r.hospitalName} · {r.quantity}
                  </div>
                </div>
                <div className="flex gap-2">
                  {r.status === 'approved' && (
                    <button onClick={() => handlePack(r)} className="btn-primary">
                      <Package size={13} /> Mark Packed
                    </button>
                  )}
                  {r.status === 'packed' && (
                    <button onClick={() => setAssignDroneModal(r)} className="btn-primary">
                      <Radio size={13} /> Assign Drone
                    </button>
                  )}
                  {(r.status === 'dispatched' || r.status === 'in_transit') && (
                    <button onClick={() => handleMarkDelivered(r)} className="btn-success">
                      <CheckCircle size={13} /> Mark Delivered
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Live map */}
      <div className="glass-card p-4">
        <h2 className="text-sm font-semibold text-slate-200 mb-3 flex items-center gap-2">
          <Radio size={14} className="text-primary-400" /> Fleet Status
        </h2>
        <div className="h-56 rounded-xl overflow-hidden bg-dark-950/50">
          <DroneMap drones={liveDrones} deliveries={deliveries} />
        </div>
      </div>

      {/* Assign drone modal */}
      {assignDroneModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-card p-6 w-full max-w-md animate-fade-in">
            <h2 className="text-base font-semibold text-white mb-1">Assign Drone</h2>
            <p className="text-sm text-slate-400 mb-4">
              Dispatching: <span className="text-slate-200">{assignDroneModal.medicineType}</span> → {assignDroneModal.hospitalName}
            </p>
            <div className="mb-4">
              <label className="label">Select Idle Drone</label>
              <select className="select" value={selectedDrone} onChange={e => setSelectedDrone(e.target.value)}>
                <option value="">Choose a drone...</option>
                {idleDrones.map(d => (
                  <option key={d.id} value={d.id}>{d.droneCode} — Battery {d.batteryLevel}%</option>
                ))}
              </select>
              {idleDrones.length === 0 && (
                <p className="text-xs text-danger-400 mt-1">No idle drones available</p>
              )}
            </div>
            <div className="flex gap-3">
              <button onClick={() => setAssignDroneModal(null)} className="btn-ghost flex-1 justify-center">Cancel</button>
              <button
                onClick={() => handleDispatch(assignDroneModal)}
                disabled={!selectedDrone}
                className="btn-primary flex-1 justify-center disabled:opacity-40"
              >
                <Truck size={14} /> Dispatch Drone
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
