import React, { useRef, useEffect } from 'react';
import { Drone, Delivery } from '../types';

interface Props {
  drones: Drone[];
  deliveries: Delivery[];
}

// Map lat/lng to SVG coordinates
function toSVG(lat: number, lng: number): { x: number; y: number } {
  const minLat = 28.595, maxLat = 28.645;
  const minLng = 77.185, maxLng = 77.240;
  const W = 700, H = 400;
  const x = ((lng - minLng) / (maxLng - minLng)) * W;
  const y = H - ((lat - minLat) / (maxLat - minLat)) * H;
  return { x: Math.max(10, Math.min(W - 10, x)), y: Math.max(10, Math.min(H - 10, y)) };
}

const HOSPITALS = [
  { name: 'City General', lat: 28.6139, lng: 77.2090 },
  { name: 'Apollo Medical', lat: 28.6050, lng: 77.1950 },
  { name: 'Metro Health', lat: 28.6200, lng: 77.2200 },
  { name: 'Sunrise Clinic', lat: 28.6300, lng: 77.2300 },
];

const statusColors: Record<string, string> = {
  Active: '#38bdf8',
  Idle: '#94a3b8',
  Maintenance: '#f59e0b',
};

export default function DroneMap({ drones, deliveries }: Props) {
  const canvasRef = useRef<SVGSVGElement>(null);

  return (
    <div className="relative w-full h-full">
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg rounded-xl opacity-60" />

      <svg
        ref={canvasRef}
        viewBox="0 0 700 400"
        className="w-full h-full"
        style={{ background: 'transparent' }}
      >
        {/* Subtle map grid lines */}
        {[0, 1, 2, 3, 4, 5].map(i => (
          <line key={`h${i}`} x1="0" y1={i * 80} x2="700" y2={i * 80} stroke="rgba(148,163,184,0.04)" strokeWidth="1" />
        ))}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => (
          <line key={`v${i}`} x1={i * 100} y1="0" x2={i * 100} y2="400" stroke="rgba(148,163,184,0.04)" strokeWidth="1" />
        ))}

        {/* Route lines for active deliveries */}
        {deliveries
          .filter(d => d.status === 'in_transit' || d.status === 'dispatched')
          .map(d => {
            const origin = toSVG(d.originLatitude, d.originLongitude);
            const dest = toSVG(d.destinationLatitude, d.destinationLongitude);
            return (
              <g key={`route-${d.id}`}>
                <line
                  x1={origin.x} y1={origin.y}
                  x2={dest.x} y2={dest.y}
                  stroke="rgba(14,165,233,0.15)"
                  strokeWidth="1.5"
                  strokeDasharray="6 4"
                />
                {/* Animated dot on route */}
                <circle r="3" fill="#38bdf8" opacity="0.8">
                  <animateMotion
                    dur="8s"
                    repeatCount="indefinite"
                    path={`M ${origin.x} ${origin.y} L ${dest.x} ${dest.y}`}
                  />
                </circle>
              </g>
            );
          })}

        {/* Hospital markers */}
        {HOSPITALS.map((h, i) => {
          const pos = toSVG(h.lat, h.lng);
          return (
            <g key={`hospital-${i}`}>
              <rect
                x={pos.x - 18} y={pos.y - 18}
                width="36" height="36"
                rx="8"
                fill="rgba(16,185,129,0.1)"
                stroke="rgba(16,185,129,0.3)"
                strokeWidth="1"
              />
              {/* H cross */}
              <rect x={pos.x - 6} y={pos.y - 1} width="12" height="3" rx="1" fill="#34d399" />
              <rect x={pos.x - 1} y={pos.y - 6} width="3" height="12" rx="1" fill="#34d399" />
              <text x={pos.x} y={pos.y + 24} textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="Sora, sans-serif">
                {h.name}
              </text>
            </g>
          );
        })}

        {/* Drones */}
        {drones.map(drone => {
          const pos = toSVG(drone.latitude, drone.longitude);
          const color = statusColors[drone.status] || '#94a3b8';
          const isActive = drone.status === 'Active';
          return (
            <g key={drone.id}>
              {/* Ripple for active drones */}
              {isActive && (
                <>
                  <circle cx={pos.x} cy={pos.y} r="16" fill="none" stroke={color} strokeWidth="1" opacity="0">
                    <animate attributeName="r" values="16;32" dur="1.8s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.5;0" dur="1.8s" repeatCount="indefinite" />
                  </circle>
                  <circle cx={pos.x} cy={pos.y} r="12" fill="none" stroke={color} strokeWidth="1" opacity="0">
                    <animate attributeName="r" values="12;28" dur="1.8s" begin="0.6s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.4;0" dur="1.8s" begin="0.6s" repeatCount="indefinite" />
                  </circle>
                </>
              )}

              {/* Drone body */}
              <circle cx={pos.x} cy={pos.y} r="10" fill={`${color}20`} stroke={color} strokeWidth="1.5" />

              {/* Drone icon - 4 rotor arms */}
              <line x1={pos.x - 6} y1={pos.y - 6} x2={pos.x + 6} y2={pos.y + 6} stroke={color} strokeWidth="1.2" />
              <line x1={pos.x + 6} y1={pos.y - 6} x2={pos.x - 6} y2={pos.y + 6} stroke={color} strokeWidth="1.2" />
              <circle cx={pos.x - 6} cy={pos.y - 6} r="2.5" fill={color} />
              <circle cx={pos.x + 6} cy={pos.y - 6} r="2.5" fill={color} />
              <circle cx={pos.x - 6} cy={pos.y + 6} r="2.5" fill={color} />
              <circle cx={pos.x + 6} cy={pos.y + 6} r="2.5" fill={color} />
              <circle cx={pos.x} cy={pos.y} r="3" fill={color} />

              {/* Drone label */}
              <rect x={pos.x - 18} y={pos.y - 24} width="36" height="13" rx="4" fill="rgba(7,13,26,0.85)" />
              <text x={pos.x} y={pos.y - 14} textAnchor="middle" fill={color} fontSize="8" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                {drone.droneCode}
              </text>

              {/* Battery indicator */}
              <rect x={pos.x + 12} y={pos.y - 5} width="10" height="5" rx="1" fill="rgba(7,13,26,0.8)" stroke="rgba(148,163,184,0.3)" strokeWidth="0.5" />
              <rect
                x={pos.x + 12.5} y={pos.y - 4.5}
                width={Math.max(0.5, (drone.batteryLevel / 100) * 9)} height="4"
                rx="0.5"
                fill={drone.batteryLevel > 50 ? '#34d399' : drone.batteryLevel > 20 ? '#f59e0b' : '#ef4444'}
              />
            </g>
          );
        })}

        {/* Legend */}
        <g transform="translate(10, 360)">
          {[
            { color: '#38bdf8', label: 'Active' },
            { color: '#94a3b8', label: 'Idle' },
            { color: '#f59e0b', label: 'Maintenance' },
          ].map((item, i) => (
            <g key={item.label} transform={`translate(${i * 90}, 0)`}>
              <circle cx="5" cy="5" r="4" fill={item.color} opacity="0.8" />
              <text x="14" y="9" fill="#64748b" fontSize="9" fontFamily="Sora, sans-serif">{item.label}</text>
            </g>
          ))}
        </g>

        {/* Supplier hub */}
        <g transform="translate(340, 190)">
          <circle cx="0" cy="0" r="8" fill="rgba(249,115,22,0.15)" stroke="rgba(249,115,22,0.4)" strokeWidth="1" />
          <text x="0" y="4" textAnchor="middle" fill="#fb923c" fontSize="9" fontWeight="bold">S</text>
          <text x="0" y="20" textAnchor="middle" fill="#64748b" fontSize="8">Supplier Hub</text>
        </g>
      </svg>
    </div>
  );
}
