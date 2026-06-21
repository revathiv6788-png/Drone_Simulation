import React, { useEffect, useState } from 'react';
import { Plus, Search, Package, X, Send } from 'lucide-react';
import { api } from '../services/api';
import { MedicalRequest, Drone } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import StatusBadge from '../components/StatusBadge';
import DeliveryTimeline from '../components/DeliveryTimeline';

interface Props { liveDrones: Drone[] }

const DEST_COORDS = [
  { lat: 28.6200, lng: 77.2200 },
  { lat: 28.6050, lng: 77.1950 },
  { lat: 28.6139, lng: 77.2090 },
  { lat: 28.6300, lng: 77.2300 },
];

export default function RequestsPage({ liveDrones }: Props) {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [requests, setRequests] = useState<MedicalRequest[]>([]);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showCreate, setShowCreate] = useState(false);
  const [selectedReq, setSelectedReq] = useState<MedicalRequest | null>(null);
  const [form, setForm] = useState({ medicineType: '', quantity: '', urgency: 'MEDIUM', notes: '' });

  useEffect(() => { refresh(); }, []);

  const refresh = () => api.getRequests().then((d: any) => setRequests(d));

  const isHospital = user?.role === 'HOSPITAL';
  const isSupplier = user?.role === 'SUPPLIER';

  const visibleRequests = requests.filter(r => {
    if (isHospital && r.hospitalId !== user.id) return false;
    const matchSearch = r.medicineType.toLowerCase().includes(search.toLowerCase()) ||
      r.hospitalName.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || r.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const idx = Math.floor(Math.random() * DEST_COORDS.length);
    await api.createRequest({
      ...form,
      hospitalId: user?.id,
      hospitalName: user?.name,
      destLatitude: DEST_COORDS[idx].lat,
      destLongitude: DEST_COORDS[idx].lng,
    });
    showToast('Medical request submitted!', 'success');
    setShowCreate(false);
    setForm({ medicineType: '', quantity: '', urgency: 'MEDIUM', notes: '' });
    refresh();
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <Package size={20} className="text-primary-400" /> Medical Requests
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">{visibleRequests.length} requests</p>
        </div>
        {isHospital && (
          <button onClick={() => setShowCreate(true)} className="btn-primary">
            <Plus size={15} /> New Request
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input className="input pl-9" placeholder="Search requests..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="select w-40" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="packed">Packed</option>
          <option value="dispatched">Dispatched</option>
          <option value="in_transit">In Transit</option>
          <option value="delivered">Delivered</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Requests table */}
        <div className="lg:col-span-2 glass-card overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-800/50">
                <th className="table-th">Medicine</th>
                <th className="table-th">Hospital</th>
                <th className="table-th">Qty</th>
                <th className="table-th">Urgency</th>
                <th className="table-th">Status</th>
              </tr>
            </thead>
            <tbody>
              {visibleRequests.length === 0 ? (
                <tr><td colSpan={5} className="table-td text-center text-slate-500 py-10">No requests found</td></tr>
              ) : visibleRequests.map(r => (
                <tr
                  key={r.id}
                  className={`table-row cursor-pointer ${selectedReq?.id === r.id ? 'bg-primary-500/5' : ''}`}
                  onClick={() => setSelectedReq(r === selectedReq ? null : r)}
                >
                  <td className="table-td font-medium text-slate-200">{r.medicineType}</td>
                  <td className="table-td text-slate-400 text-xs">{r.hospitalName}</td>
                  <td className="table-td text-slate-400 text-xs">{r.quantity}</td>
                  <td className="table-td"><StatusBadge status={r.urgency} /></td>
                  <td className="table-td"><StatusBadge status={r.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Timeline panel */}
        <div className="glass-card p-5">
          {selectedReq ? (
            <>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-slate-200">{selectedReq.medicineType}</h3>
                <button onClick={() => setSelectedReq(null)} className="text-slate-500 hover:text-slate-300">
                  <X size={14} />
                </button>
              </div>
              <div className="space-y-2 mb-4 text-xs">
                <div className="flex justify-between"><span className="text-slate-500">Hospital</span><span className="text-slate-300">{selectedReq.hospitalName}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Quantity</span><span className="text-slate-300">{selectedReq.quantity}</span></div>
                {selectedReq.supplierName && <div className="flex justify-between"><span className="text-slate-500">Supplier</span><span className="text-slate-300">{selectedReq.supplierName}</span></div>}
                {selectedReq.notes && <div className="flex justify-between"><span className="text-slate-500">Notes</span><span className="text-slate-300 text-right max-w-[140px]">{selectedReq.notes}</span></div>}
              </div>
              <div className="border-t border-slate-800/50 pt-4">
                <DeliveryTimeline statusLogs={selectedReq.statusLogs} currentStatus={selectedReq.status} />
              </div>
            </>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <Package size={32} className="text-slate-700 mb-3" />
              <p className="text-sm text-slate-500">Select a request to view the delivery timeline</p>
            </div>
          )}
        </div>
      </div>

      {/* Create modal */}
      {showCreate && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-card p-6 w-full max-w-md animate-fade-in">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-base font-semibold text-white flex items-center gap-2">
                <Plus size={16} className="text-primary-400" /> New Medical Request
              </h2>
              <button onClick={() => setShowCreate(false)} className="text-slate-500 hover:text-slate-300"><X size={16} /></button>
            </div>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="label">Medicine / Supply Type</label>
                <input className="input" placeholder="e.g. Blood Plasma, Insulin..." value={form.medicineType} onChange={e => setForm({ ...form, medicineType: e.target.value })} required />
              </div>
              <div>
                <label className="label">Quantity</label>
                <input className="input" placeholder="e.g. 5 units, 10 vials..." value={form.quantity} onChange={e => setForm({ ...form, quantity: e.target.value })} required />
              </div>
              <div>
                <label className="label">Urgency Level</label>
                <select className="select" value={form.urgency} onChange={e => setForm({ ...form, urgency: e.target.value })}>
                  <option value="LOW">Low</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HIGH">High</option>
                  <option value="CRITICAL">Critical</option>
                </select>
              </div>
              <div>
                <label className="label">Notes (Optional)</label>
                <textarea className="input resize-none" rows={2} placeholder="Additional notes..." value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
              </div>
              <div className="flex gap-3 pt-1">
                <button type="button" onClick={() => setShowCreate(false)} className="btn-ghost flex-1 justify-center">Cancel</button>
                <button type="submit" className="btn-primary flex-1 justify-center">
                  <Send size={13} /> Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
