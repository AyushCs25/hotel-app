import { useState, useMemo } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { MapPin, Star, Wifi, Car, Utensils, Dumbbell, Waves, Coffee, Building2, Calendar, Clock, User } from 'lucide-react';
import { HotelGallery, RoomCard } from '../components/hotel';
import { useBooking } from '../context/BookingContext';
import hotelsData from '../data/hotels.json';

const amenityIcons = {
  wifi: Wifi,
  parking: Car,
  restaurant: Utensils,
  gym: Dumbbell,
  pool: Waves,
  breakfast: Coffee,
  ac: Building2,
  bar: Utensils,
  spa: Waves,
  concierge: User,
};

export default function HotelDetail() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { toggleWishlist, isInWishlist } = useBooking();

  const [selectedRoom, setSelectedRoom] = useState(null);

  const hotel = useMemo(() => {
    return hotelsData.hotels.find((h) => h.id === id);
  }, [id]);

  if (!hotel) {
    return (
      <div className="page-not-found">
        <div className="not-found-content">
          <h1>404</h1>
          <p>Hotel not found</p>
          <button onClick={() => navigate('/hotels')} className="btn-primary">
            Browse Hotels
          </button>
        </div>
      </div>
    );
  }

  const inWishlist = isInWishlist(hotel.id);

  const checkIn = searchParams.get('checkIn') || '';
  const checkOut = searchParams.get('checkOut') || '';
  const guests = parseInt(searchParams.get('guests')) || 2;

  const nights = checkIn && checkOut
    ? Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24))
    : 1;

  const totalPrice = selectedRoom ? selectedRoom.price * nights : 0;

  const handleBookNow = () => {
    if (!selectedRoom) {
      alert('Please select a room first');
      return;
    }
    navigate(`/booking/${hotel.id}`, {
      state: {
        room: selectedRoom,
        checkIn,
        checkOut,
        guests,
        nights,
      },
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <HotelGallery images={hotel.images} hotelName={hotel.name} />

        <div className="grid lg:grid-cols-3 gap-8 mt-8">
          <div className="lg:col-span-2">
            <div className="hotel-detail-info">
              <h1 className="hotel-detail-title">{hotel.name}</h1>
              <p className="hotel-detail-location">
                <MapPin size={18} />
                {hotel.location}
              </p>

              <div className="hotel-detail-rating">
                <span className="rating-badge">{hotel.rating}</span>
                <div className="review-star">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      fill={i < hotel.stars ? '#F59E0B' : 'none'}
                      className={i < hotel.stars ? 'star-filled' : 'star-empty'}
                    />
                  ))}
                </div>
                <span className="review-count">({hotel.reviewCount} reviews)</span>
              </div>

              <p className="text-slate-600 dark:text-slate-400 mt-6 text-lg">{hotel.description}</p>

              <div className="amenities-grid mt-8">
                {hotel.amenities.map((amenity) => {
                  const Icon = amenityIcons[amenity];
                  return Icon ? (
                    <div key={amenity} className="amenity-item">
                      <Icon size={20} className="text-teal-600" />
                      <span className="capitalize">{amenity}</span>
                    </div>
                  ) : null;
                })}
              </div>

              <div className="rooms-section">
                <h2 className="text-2xl font-heading font-semibold mb-6">Available Rooms</h2>
                {hotel.rooms.map((room) => (
                  <RoomCard
                    key={room.id}
                    room={room}
                    onSelect={setSelectedRoom}
                    selected={selectedRoom?.id === room.id}
                  />
                ))}
              </div>

              <div className="mt-12">
                <h2 className="text-2xl font-heading font-semibold mb-6">Guest Reviews</h2>
                <div className="space-y-6">
                  {hotel.reviews.map((review) => (
                    <div key={review.id} className="card p-6">
                      <div className="flex items-start gap-4">
                        <img src={review.avatar} alt={review.user} className="w-12 h-12 rounded-full" />
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold">{review.user}</h4>
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  size={14}
                                  fill={i < review.rating ? '#F59E0B' : 'none'}
                                  className={i < review.rating ? 'star-filled' : 'star-empty'}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-slate-600 dark:text-slate-400">{review.comment}</p>
                          <p className="text-sm text-slate-500 mt-2">{review.date}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="booking-sidebar">
              <div className="flex items-center justify-between mb-6">
                <div className="price-display">
                  ${hotel.price} <span className="text-base font-normal text-slate-500">/night</span>
                </div>
                <button
                  onClick={() => toggleWishlist(hotel.id)}
                  className={`heart-btn relative ${inWishlist ? 'active' : ''}`}
                >
                  <span style={{ color: inWishlist ? '#EF4444' : 'currentColor' }}>
                    {inWishlist ? '♥' : '♡'}
                  </span>
                </button>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                  <Calendar size={18} />
                  <div>
                    <p className="text-sm text-slate-500">Check-in / Check-out</p>
                    <p className="font-medium">
                      {checkIn || 'Select date'} - {checkOut || 'Select date'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                  <User size={18} />
                  <div>
                    <p className="text-sm text-slate-500">Guests</p>
                    <p className="font-medium">{guests} Guest{guests > 1 ? 's' : ''}</p>
                  </div>
                </div>
                {selectedRoom && (
                  <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                    <Clock size={18} />
                    <div>
                      <p className="text-sm text-slate-500">Duration</p>
                      <p className="font-medium">{nights} Night{nights > 1 ? 's' : ''}</p>
                    </div>
                  </div>
                )}
              </div>

              {selectedRoom && (
                <div className="border-t border-slate-200 dark:border-slate-700 pt-4 mb-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-slate-600">
                      ${selectedRoom.price} x {nights} nights
                    </span>
                    <span className="font-semibold">${totalPrice}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-slate-600">Taxes & fees</span>
                    <span className="font-semibold">${Math.round(totalPrice * 0.12)}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold mt-4 pt-4 border-t border-slate-200">
                    <span>Total</span>
                    <span className="text-teal-600">${totalPrice + Math.round(totalPrice * 0.12)}</span>
                  </div>
                </div>
              )}

              <button
                onClick={handleBookNow}
                disabled={!selectedRoom}
                className={`btn-primary w-full ${!selectedRoom ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {selectedRoom ? 'Book Now' : 'Select a Room'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}