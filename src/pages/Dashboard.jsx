import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Calendar, MapPin, X, Heart, User, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useBooking } from '../context/BookingContext';
import hotelsData from '../data/hotels.json';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const { bookings, cancelBooking, wishlist } = useBooking();
  const [activeTab, setActiveTab] = useState('bookings');
  const navigate = useNavigate();

  const wishlistHotels = hotelsData.hotels.filter((h) => wishlist.includes(h.id));

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const upcomingBookings = bookings.filter(
    (b) => b.status === 'confirmed' && new Date(b.checkIn) >= new Date()
  );
  const pastBookings = bookings.filter(
    (b) => b.status === 'cancelled' || (b.status === 'confirmed' && new Date(b.checkOut) < new Date())
  );

  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="dashboard-header">
          <h1 className="dashboard-title font-heading">Welcome, {user.name}!</h1>
          <p className="text-slate-600 dark:text-slate-400">Manage your bookings and profile</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="card p-6">
              <div className="text-center mb-6">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-20 h-20 rounded-full mx-auto mb-4"
                />
                <h3 className="font-semibold text-lg">{user.name}</h3>
                <p className="text-slate-500 text-sm">{user.email}</p>
              </div>

              <div className="space-y-2">
                <button
                  onClick={() => setActiveTab('bookings')}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${
                    activeTab === 'bookings'
                      ? 'bg-teal-50 dark:bg-teal-900 text-teal-600'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Calendar size={20} />
                  My Bookings
                </button>
                <button
                  onClick={() => setActiveTab('wishlist')}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${
                    activeTab === 'wishlist'
                      ? 'bg-teal-50 dark:bg-teal-900 text-teal-600'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Heart size={20} />
                  Wishlist
                </button>
                <button
                  onClick={() => setActiveTab('profile')}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${
                    activeTab === 'profile'
                      ? 'bg-teal-50 dark:bg-teal-900 text-teal-600'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <User size={20} />
                  Profile
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 p-3 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-900 transition-colors"
                >
                  <LogOut size={20} />
                  Logout
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            {activeTab === 'bookings' && (
              <div>
                <h2 className="text-2xl font-heading font-semibold mb-6">My Bookings</h2>

                {bookings.length === 0 ? (
                  <div className="card p-12 text-center">
                    <Calendar size={48} className="mx-auto mb-4 text-slate-300" />
                    <h3 className="text-xl font-semibold mb-2">No bookings yet</h3>
                    <p className="text-slate-500 mb-6">Start planning your next trip!</p>
                    <Link to="/hotels" className="btn-primary">
                      Browse Hotels
                    </Link>
                  </div>
                ) : (
                  <div>
                    {upcomingBookings.length > 0 && (
                      <div className="mb-8">
                        <h3 className="text-lg font-semibold mb-4">Upcoming Stays</h3>
                        {upcomingBookings.map((booking) => (
                          <div key={booking.id} className="booking-card">
                            <div className="booking-card-image">
                              <img src={booking.hotelImage} alt={booking.hotelName} />
                            </div>
                            <div className="booking-card-info">
                              <h4 className="booking-card-title">{booking.hotelName}</h4>
                              <p className="booking-card-date">
                                {booking.roomName} • {booking.nights} night{booking.nights > 1 ? 's' : ''}
                              </p>
                              <p className="text-sm text-slate-500 mb-2">
                                <Calendar size={14} className="inline mr-1" />
                                {booking.checkIn} - {booking.checkOut}
                              </p>
                              <span className={`booking-card-status status-${booking.status}`}>
                                {booking.status}
                              </span>
                              <button
                                onClick={() => cancelBooking(booking.id)}
                                className="ml-4 text-sm text-red-600 hover:text-red-700"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {pastBookings.length > 0 && (
                      <div>
                        <h3 className="text-lg font-semibold mb-4">Past Bookings</h3>
                        {pastBookings.map((booking) => (
                          <div key={booking.id} className="booking-card opacity-75">
                            <div className="booking-card-image">
                              <img src={booking.hotelImage} alt={booking.hotelName} />
                            </div>
                            <div className="booking-card-info">
                              <h4 className="booking-card-title">{booking.hotelName}</h4>
                              <p className="booking-card-date">
                                {booking.roomName} • {booking.nights} night{booking.nights > 1 ? 's' : ''}
                              </p>
                              <p className="text-sm text-slate-500 mb-2">
                                <Calendar size={14} className="inline mr-1" />
                                {booking.checkIn} - {booking.checkOut}
                              </p>
                              <span className={`booking-card-status status-${booking.status}`}>
                                {booking.status}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div>
                <h2 className="text-2xl font-heading font-semibold mb-6">My Wishlist</h2>

                {wishlistHotels.length === 0 ? (
                  <div className="card p-12 text-center">
                    <Heart size={48} className="mx-auto mb-4 text-slate-300" />
                    <h3 className="text-xl font-semibold mb-2">No saved hotels</h3>
                    <p className="text-slate-500 mb-6">Save hotels you love for later</p>
                    <Link to="/hotels" className="btn-primary">
                      Browse Hotels
                    </Link>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-6">
                    {wishlistHotels.map((hotel) => (
                      <div key={hotel.id} className="card overflow-hidden">
                        <div className="h-48">
                          <img
                            src={hotel.images[0]}
                            alt={hotel.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-4">
                          <h3 className="font-semibold text-lg mb-1">{hotel.name}</h3>
                          <p className="text-slate-500 text-sm mb-3 flex items-center gap-1">
                            <MapPin size={14} />
                            {hotel.location}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="price-display text-xl">
                              ${hotel.price} <span className="text-sm">/night</span>
                            </div>
                            <Link to={`/hotel/${hotel.id}`} className="btn-primary text-sm py-2">
                              View
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="card p-8">
                <h2 className="text-2xl font-heading font-semibold mb-6">Profile Settings</h2>

                <div className="flex items-center gap-6 mb-8">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-24 h-24 rounded-full"
                  />
                  <div>
                    <button className="btn-secondary text-sm">Change Photo</button>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      defaultValue={user.name}
                      className="input-field"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      defaultValue={user.email}
                      className="input-field"
                      disabled
                    />
                  </div>
                </div>

                <button className="btn-primary mt-6">Save Changes</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}