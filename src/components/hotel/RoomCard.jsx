import { Wifi, Tv, Box, Armchair, DoorOpen, Utensils, Flame } from 'lucide-react';

const roomAmenityIcons = {
  wifi: Wifi,
  tv: Tv,
  minibar: Box,
  safe: Box,
  lounge: Armchair,
  balcony: DoorOpen,
  kitchen: Utensils,
  kitchenette: Utensils,
  fireplace: Flame,
};

export default function RoomCard({ room, onSelect, selected }) {
  return (
    <div className={`room-card ${selected ? 'ring-2 ring-teal-500' : ''}`}>
      <div className="room-image">
        <img src={room.image} alt={room.name} />
      </div>

      <div className="room-info">
        <h3 className="room-type">{room.name}</h3>
        <p className="room-details">
          {room.size} • {room.beds} • Up to {room.capacity} guests
        </p>

        <div className="room-amenities">
          {room.amenities.slice(0, 5).map((amenity) => {
            const Icon = roomAmenityIcons[amenity];
            return Icon ? (
              <div key={amenity} className="flex items-center gap-1" title={amenity}>
                <Icon size={16} className="text-slate-500" />
              </div>
            ) : null;
          })}
        </div>

        <div className="flex items-center justify-between">
          <div className="room-price">
            ${room.price} <span>/night</span>
          </div>

          {room.available > 0 ? (
            <button
              onClick={() => onSelect(room)}
              className={`btn-primary ${selected ? 'bg-teal-700' : ''}`}
            >
              {selected ? 'Selected' : 'Select Room'}
            </button>
          ) : (
            <button disabled className="btn-secondary opacity-50 cursor-not-allowed">
              Sold Out
            </button>
          )}
        </div>

        {room.available <= 3 && room.available > 0 && (
          <p className="text-sm text-amber-600 mt-2">
            Only {room.available} rooms left!
          </p>
        )}
      </div>
    </div>
  );
}