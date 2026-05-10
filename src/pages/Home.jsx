import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, Users, ArrowRight, Star, Wifi, Car, Utensils, Dumbbell, Waves } from 'lucide-react';
import { HotelCard } from '../components/hotel';
import hotelsData from '../data/hotels.json';

const destinations = [
  { name: 'New York', count: 245, image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800' },
  { name: 'Miami', count: 189, image: 'https://images.unsplash.com/photo-1514214246283-d427a95c5d2f?w=800' },
  { name: 'Los Angeles', count: 156, image: 'https://images.unsplash.com/photo-1534190760961-74e8c1c5c3da?w=800' },
  { name: 'Chicago', count: 134, image: 'https://images.unsplash.com/photo-1494522855154-9297ac14b55f?w=800' },
  { name: 'San Francisco', count: 112, image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800' },
  { name: 'Las Vegas', count: 98, image: 'https://images.unsplash.com/photo-1605833556294-ea5c7a74f57d?w=800' },
  { name: 'Seattle', count: 87, image: 'https://images.unsplash.com/photo-1532577868-8d2c5f8c4c2b?w=800' },
  { name: 'Boston', count: 76, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800' },
];

export default function Home() {
  const [searchData, setSearchData] = useState({
    city: '',
    checkIn: '',
    checkOut: '',
    guests: 2,
  });
  const navigate = useNavigate();

  const featuredHotels = hotelsData.hotels.slice(0, 6);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchData.city) params.append('city', searchData.city);
    if (searchData.checkIn) params.append('checkIn', searchData.checkIn);
    if (searchData.checkOut) params.append('checkOut', searchData.checkOut);
    params.append('guests', searchData.guests);
    navigate(`/hotels?${params.toString()}`);
  };

  return (
    <div className="min-h-screen">
      <section className="hero-section">
        <div
          className="hero-background"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920)' }}
        />
        <div className="hero-overlay" />

        <div className="hero-content">
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-4">
            Find Your Perfect Stay
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8">
            Discover luxury hotels at the best prices
          </p>

          <form className="search-bar" onSubmit={handleSearch}>
            <div className="search-field flex-1">
              <div className="flex items-center gap-2">
                <MapPin size={18} className="text-slate-400" />
                <input
                  type="text"
                  placeholder="Where are you going?"
                  value={searchData.city}
                  onChange={(e) => setSearchData({ ...searchData, city: e.target.value })}
                  className="bg-transparent w-full outline-none"
                />
              </div>
            </div>

            <div className="search-divider" />

            <div className="search-field">
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-slate-400" />
                <input
                  type="date"
                  value={searchData.checkIn}
                  onChange={(e) => setSearchData({ ...searchData, checkIn: e.target.value })}
                  className="bg-transparent w-full outline-none"
                />
              </div>
            </div>

            <div className="search-divider" />

            <div className="search-field">
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-slate-400" />
                <input
                  type="date"
                  value={searchData.checkOut}
                  onChange={(e) => setSearchData({ ...searchData, checkOut: e.target.value })}
                  className="bg-transparent w-full outline-none"
                />
              </div>
            </div>

            <div className="search-divider" />

            <div className="search-field">
              <div className="flex items-center gap-2">
                <Users size={18} className="text-slate-400" />
                <select
                  value={searchData.guests}
                  onChange={(e) => setSearchData({ ...searchData, guests: e.target.value })}
                  className="bg-transparent w-full outline-none"
                >
                  {[1, 2, 3, 4, 5, 6].map((num) => (
                    <option key={num} value={num}>
                      {num} Guest{num > 1 ? 's' : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button type="submit" className="search-btn">
              <Search size={20} />
              <span className="hidden sm:inline">Search</span>
            </button>
          </form>
        </div>
      </section>

      <section className="featured-section">
        <div className="max-w-7xl mx-auto">
          <div className="section-header">
            <h2 className="section-title">Featured Hotels</h2>
            <Link to="/hotels" className="view-all">
              View All <ArrowRight size={18} />
            </Link>
          </div>

          <div className="hotels-grid">
            {featuredHotels.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} />
            ))}
          </div>
        </div>
      </section>

      <section className="destinations-section">
        <div className="max-w-7xl mx-auto">
          <div className="section-header">
            <h2 className="section-title">Popular Destinations</h2>
            <Link to="/hotels" className="view-all">
              View All <ArrowRight size={18} />
            </Link>
          </div>

          <div className="destinations-scroll">
            {destinations.map((dest) => (
              <Link
                to={`/hotels?city=${dest.name}`}
                key={dest.name}
                className="destination-card"
              >
                <img src={dest.image} alt={dest.name} />
                <div className="destination-overlay" />
                <div className="destination-info">
                  <h3 className="destination-name">{dest.name}</h3>
                  <p className="destination-count">{dest.count} hotels</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="section-title">Why Choose StayLux?</h2>
            <p className="text-slate-600 dark:text-slate-400 mt-4">
              Experience premium hospitality with these amazing features
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Star,
                title: 'Best Price Guarantee',
                desc: 'Find a lower price? We will match it and give you an additional 10% off.',
              },
              {
                icon: Wifi,
                title: 'Free WiFi',
                desc: 'Stay connected with complimentary high-speed internet access.',
              },
              {
                icon: Calendar,
                title: 'Flexible Booking',
                desc: 'Free cancellation on most bookings. Plans change, we understand.',
              },
            ].map((feature, index) => (
              <div key={index} className="bg-white dark:bg-slate-800 p-8 rounded-2xl text-center">
                <div className="w-16 h-16 bg-teal-100 dark:bg-teal-900 rounded-full flex items-center justify-center mx-auto mb-6">
                  <feature.icon size={32} className="text-teal-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-slate-600 dark:text-slate-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}