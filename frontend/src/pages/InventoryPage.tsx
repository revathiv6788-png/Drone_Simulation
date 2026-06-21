import React from 'react';
import { ShoppingBag, AlertTriangle, CheckCircle, TrendingDown } from 'lucide-react';

const inventory = [
  { name: 'Blood Plasma', category: 'Blood Products', stock: 12, min: 10, unit: 'units', status: 'ok' },
  { name: 'Insulin (Rapid)', category: 'Endocrine', stock: 3, min: 15, unit: 'vials', status: 'critical' },
  { name: 'Epinephrine', category: 'Emergency', stock: 8, min: 10, unit: 'doses', status: 'low' },
  { name: 'Morphine', category: 'Analgesic', stock: 25, min: 20, unit: 'doses', status: 'ok' },
  { name: 'Amoxicillin', category: 'Antibiotic', stock: 40, min: 30, unit: 'packs', status: 'ok' },
  { name: 'Saline Solution', category: 'IV Fluids', stock: 5, min: 20, unit: 'bags', status: 'critical' },
  { name: 'Aspirin 100mg', category: 'Analgesic', stock: 100, min: 50, unit: 'tabs', status: 'ok' },
  { name: 'Oxygen Masks', category: 'Equipment', stock: 7, min: 15, unit: 'pcs', status: 'low' },
];

export default function InventoryPage() {
  const critical = inventory.filter(i => i.status === 'critical').length;
  const low = inventory.filter(i => i.status === 'low').length;

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <ShoppingBag size={20} className="text-accent-400" /> Medical Inventory
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">Current stock levels · {critical} critical · {low} low</p>
      </div>

      {(critical > 0 || low > 0) && (
        <div className="glass-card p-4 border border-warn-500/20 bg-warn-500/5">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle size={14} className="text-warn-400" />
            <span className="text-sm font-semibold text-warn-300">Stock Alert</span>
          </div>
          <p className="text-xs text-slate-400">
            {critical} items critically low, {low} items below minimum threshold. Consider placing drone delivery requests.
          </p>
        </div>
      )}

      <div className="glass-card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-800/50">
              <th className="table-th">Item</th>
              <th className="table-th">Category</th>
              <th className="table-th">Stock</th>
              <th className="table-th">Min Required</th>
              <th className="table-th">Level</th>
              <th className="table-th">Status</th>
            </tr>
          </thead>
          <tbody>
            {inventory.map(item => {
              const pct = Math.min(100, Math.round((item.stock / item.min) * 100));
              const barColor = item.status === 'ok' ? 'bg-accent-500' : item.status === 'low' ? 'bg-warn-500' : 'bg-danger-500';
              const statusCfg = {
                ok: { label: 'OK', cls: 'text-accent-400 bg-accent-500/10 border-accent-500/20', icon: <CheckCircle size={11} /> },
                low: { label: 'Low', cls: 'text-warn-400 bg-warn-500/10 border-warn-500/20', icon: <TrendingDown size={11} /> },
                critical: { label: 'Critical', cls: 'text-danger-400 bg-danger-500/10 border-danger-500/20 animate-pulse-slow', icon: <AlertTriangle size={11} /> },
              }[item.status];

              return (
                <tr key={item.name} className="table-row">
                  <td className="table-td font-medium text-slate-200">{item.name}</td>
                  <td className="table-td text-slate-500 text-xs">{item.category}</td>
                  <td className="table-td">
                    <span className="font-mono text-slate-200">{item.stock}</span>
                    <span className="text-slate-500 text-xs ml-1">{item.unit}</span>
                  </td>
                  <td className="table-td text-slate-500 text-xs">{item.min} {item.unit}</td>
                  <td className="table-td w-32">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${barColor}`} style={{ width: `${Math.min(100, pct)}%` }} />
                      </div>
                      <span className="text-xs font-mono text-slate-500 w-8">{pct}%</span>
                    </div>
                  </td>
                  <td className="table-td">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${statusCfg!.cls}`}>
                      {statusCfg!.icon} {statusCfg!.label}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
