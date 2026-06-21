import React, { useState } from 'react';
import { Radio, Battery, Activity, MapPin, Zap } from 'lucide-react';
import { api } from '../services/api';
import { Drone } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import StatusBadge from '../components/StatusBadge';
import DroneMap from '../components/DroneMap';

interface Props { liveDrones: Drone[]; onDronesUpdate: (drones: Drone[]) => void }

function BatteryBar({ level }: { level: number }) {
  const color = level > 50 ? 'bg-accent-500' : level > 20 ? 'bg-warn-500' : 'bg-danger-500';
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
        <div className={`h-full rounded-full transition-all ${color}`} style={{ width: `${level}%` }} />
      </div>
      <span className="text-xs font-mono text-slate-400 w-9 text-right">{level}%</span>
    </div>
  );
}

export default function DronesPage({ liveDrones, onDronesUpdate }: Props) {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [selectedDrone, setSelectedDrone] = useState<Drone | null>(null);
  const isAdmin = user?.role === 'ADMIN';

  const handleStatusChange = async (drone: Drone, newStatus: string) => {
    await api.updateDrone(drone.id, { status: newStatus });
    showToast(`${drone.droneCode} status updated to ${newStatus}`, 'info');
    const updated = liveDrones.map(d => d.id === drone.id ? { ...d, status: newStatus as Drone['status'] } : d);
    onDronesUpdate(updated);
  };

  const activeCount = liveDrones.filter(d => d.status === 'Active').length;
  const avgBattery = Math.round(liveDrones.reduce((s, d) => s + d.batteryLevel, 0) / Math.max(1, liveDrones.length));

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <Radio size={20} className="text-primary-400" /> Drone Fleet
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">{liveDrones.length} total · {activeCount} active · avg battery {avgBattery}%</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Drone cards */}
        <div className="lg:col-span-2 space-y-3">
          {liveDrones.map(drone => (
            <div
              key={drone.id}
              onClick={() => setSelectedDrone(drone === selectedDrone ? null : drone)}
              className={`glass-card p-4 cursor-pointer transition-all ${selectedDrone?.id === drone.id ? 'border-primary-500/40 shadow-lg shadow-primary-500/10' : 'hover:border-slate-700/60'}`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${drone.status === 'Active' ? 'bg-primary-500/15 border border-primary-500/25' : drone.status === 'Maintenance' ? 'bg-warn-500/15 border border-warn-500/25' : 'bg-slate-800/50 border border-slate-700/30'}`}>
                    <Radio size={18} className={drone.status === 'Active' ? 'text-primary-400' : drone.status === 'Maintenance' ? 'text-warn-400' : 'text-slate-500'} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-200 font-mono">{drone.droneCode}</span>
                      <StatusBadge status={drone.status} />
                    </div>
                    <span className="text-xs text-slate-500">Max {drone.maxSpeed} km/h</span>
                  </div>
                </div>

                {isAdmin && (
                  <select
                    className="select w-36 text-xs py-1.5"
                    value={drone.status}
                    onClick={e => e.stopPropagation()}
                    onChange={e => { e.stopPropagation(); handleStatusChange(drone, e.target.value); }}
                  >
                    <option value="Active">Active</option>
                    <option value="Idle">Idle</option>
                    <option value="Maintenance">Maintenance</option>
                  </select>
                )}
              </div>

              <div className="grid grid-cols-3 gap-3 text-xs">
                <div className="bg-dark-900/60 rounded-xl p-2.5">
                  <div className="flex items-center gap-1.5 text-slate-500 mb-1.5">
                    <Battery size={11} /> Battery
                  </div>
                  <BatteryBar level={drone.batteryLevel} />
                </div>
                <div className="bg-dark-900/60 rounded-xl p-2.5">
                  <div className="flex items-center gap-1.5 text-slate-500 mb-1">
                    <MapPin size={11} /> Latitude
                  </div>
                  <span className="font-mono text-slate-300">{drone.latitude.toFixed(4)}</span>
                </div>
                <div className="bg-dark-900/60 rounded-xl p-2.5">
                  <div className="flex items-center gap-1.5 text-slate-500 mb-1">
                    <MapPin size={11} /> Longitude
                  </div>
                  <span className="font-mono text-slate-300">{drone.longitude.toFixed(4)}</span>
                </div>
              </div>

              {drone.status === 'Active' && (
                <div className="mt-2 flex items-center gap-1.5 text-xs text-primary-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-400 animate-pulse" />
                  Transmitting live coordinates
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Map panel */}
        <div className="space-y-4">
          <div className="glass-card p-4">
            <h2 className="text-sm font-semibold text-slate-200 mb-3 flex items-center gap-2">
              <Activity size={14} className="text-primary-400" /> Live Positions
            </h2>
            <div className="h-64 rounded-xl overflow-hidden bg-dark-950/50">
              <DroneMap drones={liveDrones} deliveries={[]} />
            </div>
          </div>

          {selectedDrone && (
            <div className="glass-card p-4 animate-fade-in">
              <h3 className="text-sm font-semibold text-slate-200 mb-3 flex items-center gap-2">
                <Zap size={14} className="text-warn-400" /> {selectedDrone.droneCode} Details
              </h3>
              <div className="space-y-2 text-xs">
                {[
                  ['ID', selectedDrone.id],
                  ['Code', selectedDrone.droneCode],
                  ['Status', selectedDrone.status],
                  ['Battery', `${selectedDrone.batteryLevel}%`],
                  ['Max Speed', `${selectedDrone.maxSpeed} km/h`],
                  ['Lat', selectedDrone.latitude.toFixed(6)],
                  ['Lng', selectedDrone.longitude.toFixed(6)],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between py-1 border-b border-slate-800/40">
                    <span className="text-slate-500">{k}</span>
                    <span className="font-mono text-slate-300">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
