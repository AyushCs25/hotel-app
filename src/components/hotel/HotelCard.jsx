import { Link } from 'react-router-dom';
import { Heart, MapPin, Star, Wifi, Car, Utensils, Dumbbell, Waves } from 'lucide-react';
import { useBooking } from '../../context/BookingContext';

const amenityIcons = {
  wifi: Wifi,
  pool: Waves,
  gym: Dumbbell,
  restaurant: Utensils,
  parking: Car,
};

export default function HotelCard({ hotel }) {
  const { toggleWishlist, isInWishlist } = useBooking();
  const inWishlist = isInWishlist(hotel.id);

  return (
    <div className="hotel-card">
      <div className="hotel-card-image">
        <img src={hotel.images[0]} alt={hotel.name} />
        <button
          className={`heart-btn ${inWishlist ? 'active' : ''}`}
          onClick={() => toggleWishlist(hotel.id)}
        >
          <Heart size={18} fill={inWishlist ? '#EF4444' : 'none'} />
        </button>
        <div className="hotel-card-badge">Best Seller</div>
      </div>

      <div className="hotel-card-content">
        <h3 className="hotel-card-title">{hotel.name}</h3>
        <p className="hotel-card-location">
          <MapPin size={14} />
          {hotel.location}
        </p>

        <div className="hotel-card-rating">
          <span className="rating-badge">{hotel.rating}</span>
          <div className="review-star">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                fill={i < hotel.stars ? '#F59E0B' : 'none'}
                className={i < hotel.stars ? 'star-filled' : 'star-empty'}
              />
            ))}
          </div>
          <span className="review-count">({hotel.reviewCount} reviews)</span>
        </div>

        <div className="hotel-card-amenities">
          {hotel.amenities.slice(0, 4).map((amenity) => {
            const Icon = amenityIcons[amenity];
            return Icon ? <Icon key={amenity} size={16} /> : null;
          })}
        </div>

        <div className="hotel-card-footer">
          <div className="hotel-card-price">
            ${hotel.price} <span>/night</span>
          </div>
          <Link to={`/hotel/${hotel.id}`} className="btn-primary text-sm py-2 px-4">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}