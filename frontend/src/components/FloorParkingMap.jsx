
import { useState } from 'react';

const floors = [
  { id: 'ground', label: 'Ground Floor', short: 'G' },
  { id: 'first', label: '1st Floor', short: '1' },
  { id: 'second', label: '2nd Floor', short: '2' },
  { id: 'third', label: '3rd Floor', short: '3' }
];

function getFloor(slot) {
  if (slot.floor) return slot.floor;

  const label = (slot.label || '').toUpperCase();

  if (label.startsWith('G')) return 'ground';
  if (label.startsWith('A')) return 'first';
  if (label.startsWith('B')) return 'second';
  if (label.startsWith('C')) return 'third';

  return null;
}

export default function FloorParkingMap({
  slots,
  selected,
  onSelect,
  onlyAvailable = false
}) {
  const [activeFloor, setActiveFloor] = useState('ground');

  const floorSlots = slots.filter(
    (slot) => getFloor(slot) === activeFloor
  );

  const available = floorSlots.filter(
    (slot) => slot.status === 'available'
  ).length;

  const getStatusLabel = (status) => {
    const labels = {
      available: 'Available',
      reserved: 'Reserved',
      occupied: 'Occupied',
      maintenance: 'Maintenance'
    };

    return labels[status] || status;
  };

  return (
    <section className="floor-map stack">
      <div className="floor-map-header">
        <div>
          <h3>Choose Your Parking Space</h3>
          <p className="small muted">
            Select an available parking space on your preferred floor.
          </p>
        </div>
        <span className="floor-available">
          {available} available
        </span>
      </div>

      <div className="floor-tabs" role="group" aria-label="Select floor">
        {floors.map((floor) => (
          <button
            key={floor.id}
            type="button"
            className={`floor-tab ${
              activeFloor === floor.id ? 'active' : ''
            }`}
            aria-pressed={activeFloor === floor.id}
            onClick={() => setActiveFloor(floor.id)}
          >
            <span className="floor-tab-number">{floor.short}</span>
            <span>{floor.label}</span>
          </button>
        ))}
      </div>

      <div className="parking-plan">
        <div className="parking-plan-heading">
          <span>ENTRY / EXIT</span>
          <span>{floors.find((f) => f.id === activeFloor)?.label}</span>
        </div>

        {floorSlots.length === 0 ? (
          <p className="empty">
            No parking spaces on this floor yet.
          </p>
        ) : (
          <div className="parking-layout">
            <div className="parking-row">
              {floorSlots.filter((_, i) => i % 2 === 0).map((slot) => (
                <button
                  key={slot.id}
                  type="button"
                  className={`parking-space ${slot.status} ${
                    selected === slot.id ? 'selected' : ''
                  }`}
                  disabled={
                    !onSelect ||
                    slot.status === 'maintenance' ||
                    (onlyAvailable && slot.status !== 'available')
                  }
                  aria-label={`${slot.label}, ${getStatusLabel(slot.status)}`}
                  aria-pressed={selected === slot.id}
                  onClick={() => onSelect?.(slot)}
                >
                  <span className="parking-space-icon">🚗</span>
                  <strong>{slot.label}</strong>
                  <small>{getStatusLabel(slot.status)}</small>
                </button>
              ))}
            </div>

            <div className="driving-aisle">
              <span>↔</span>
              <span>DRIVING AISLE</span>
              <span>↔</span>
            </div>

            <div className="parking-row">
              {floorSlots.filter((_, i) => i % 2 === 1).map((slot) => (
                <button
                  key={slot.id}
                  type="button"
                  className={`parking-space ${slot.status} ${
                    selected === slot.id ? 'selected' : ''
                  }`}
                  disabled={
                    !onSelect ||
                    slot.status === 'maintenance' ||
                    (onlyAvailable && slot.status !== 'available')
                  }
                  aria-label={`${slot.label}, ${getStatusLabel(slot.status)}`}
                  aria-pressed={selected === slot.id}
                  onClick={() => onSelect?.(slot)}
                >
                  <span className="parking-space-icon">🚗</span>
                  <strong>{slot.label}</strong>
                  <small>{getStatusLabel(slot.status)}</small>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="parking-legend">
        <span><i className="legend-dot available-dot" /> Available</span>
        <span><i className="legend-dot reserved-dot" /> Reserved</span>
        <span><i className="legend-dot occupied-dot" /> Occupied</span>
        <span><i className="legend-dot maintenance-dot" /> Maintenance</span>
        <span><i className="legend-dot selected-dot" /> Selected</span>
      </div>
    </section>
  );
}
