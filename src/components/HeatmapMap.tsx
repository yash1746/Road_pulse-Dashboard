// src/components/HeatmapMap.tsx
import React, { useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import type { Hazard } from '../data';
import classNames from 'classnames';

// Helper component to recenter map when hazards change
const RecenterMap: React.FC<{ center: [number, number] }> = ({ center }) => {
  const map = useMap();
  map.setView(center, map.getZoom());
  return null;
};

type Props = {
  hazards: Hazard[];
  updateHazard: (id: string, updates: Partial<Hazard>) => void;
};

const statusColor: Record<Hazard['status'], string> = {
  Unassigned: '#ef4444', // red
  'In Repair': '#f97316', // orange
  Fixed: '#10b981', // emerald
};

const severityColor: Record<Hazard['severity'], string> = {
  Critical: '#ef4444',
  High: '#f97316',
  Medium: '#eab308',
  Low: '#3b82f6',
};

const defaultCenter: [number, number] = [28.6139, 77.209];

const HeatmapMap: React.FC<Props> = ({ hazards, updateHazard }) => {
  const [filter, setFilter] = useState<'All' | 'Critical' | 'InRepair'>('All');

  const filtered = hazards.filter((h) => {
    if (filter === 'All') return true;
    if (filter === 'Critical') return h.severity === 'Critical';
    if (filter === 'InRepair') return h.status === 'In Repair';
    return true;
  });

  return (
    <div className="relative h-[80vh] w-full">
      {/* Filter pills */}
      <div className="absolute top-2 left-2 z-10 flex space-x-2">
        {['All', 'Critical', 'InRepair'].map((f) => (
          <button
            key={f}
            className={classNames(
              'rounded-full px-3 py-1 text-xs font-medium',
              filter === f ? 'bg-emerald-600 text-white' : 'bg-dark-bg text-gray-300'
            )}
            onClick={() => setFilter(f as any)}
          >
            {f === 'InRepair' ? 'In Repair' : f}
          </button>
        ))}
      </div>

      <MapContainer center={defaultCenter} zoom={12} scrollWheelZoom={true} className="h-full w-full rounded-lg shadow-md">
        <RecenterMap center={defaultCenter} />
        <TileLayer
          attribution="&copy; Esri"
          url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}"
        />
        {filtered.map((h) => (
          <CircleMarker
            key={h.id}
            center={h.coordinates as [number, number]}
            radius={12}
            pathOptions={{
              color: statusColor[h.status],
              fillColor: severityColor[h.severity],
              fillOpacity: 0.7,
            }}
          >
            <Popup>
              <div className="space-y-1">
                <p className="font-medium">{h.id}</p>
                <p className="text-sm text-gray-300">{h.location}</p>
                <p className="text-xs">Severity: {h.severity}</p>
                <p className="text-xs">Status: {h.status}</p>
                <p className="text-xs">G‑force: {h.consensus.confidence} m/s²</p>
                <button
                  className="mt-1 w-full rounded bg-emerald-600 py-0.5 text-xs text-white hover:bg-emerald-500"
                  onClick={() =>
                    updateHazard(h.id, {
                      status: h.status === 'Unassigned' ? 'In Repair' : h.status,
                    })
                  }
                >
                  {h.status === 'Unassigned' ? 'Assign Repair' : 'Update Status'}
                </button>
              </div>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  );
};

export default HeatmapMap;
