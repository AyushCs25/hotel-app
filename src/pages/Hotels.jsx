import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import { HotelCard, HotelFilters } from '../components/hotel';
import hotelsData from '../data/hotels.json';

export default function Hotels() {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    search: searchParams.get('city') || '',
    priceMax: 1000,
    stars: [],
    amenities: [],
    sort: 'popular',
  });
  const [showFilters, setShowFilters] = useState(false);

  const filteredHotels = useMemo(() => {
    let result = [...hotelsData.hotels];

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(
        (hotel) =>
          hotel.city.toLowerCase().includes(searchLower) ||
          hotel.location.toLowerCase().includes(searchLower) ||
          hotel.name.toLowerCase().includes(searchLower)
      );
    }

    result = result.filter((hotel) => hotel.price <= filters.priceMax);

    if (filters.stars.length > 0) {
      result = result.filter((hotel) => filters.stars.includes(hotel.stars));
    }

    if (filters.amenities.length > 0) {
      result = result.filter((hotel) =>
        filters.amenities.every((amenity) => hotel.amenities.includes(amenity))
      );
    }

    switch (filters.sort) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'popular':
      default:
        result.sort((a, b) => b.reviewCount - a.reviewCount);
    }

    return result;
  }, [filters]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-heading font-bold mb-4">Find Your Perfect Hotel</h1>
          <p className="text-slate-600 dark:text-slate-400">
            Browse our collection of {hotelsData.hotels.length} premium hotels
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className={`lg:w-72 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <HotelFilters filters={filters} setFilters={setFilters} />
          </div>

          <div className="flex-1">
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="search-input-container flex-1">
                <Search className="search-icon" size={20} />
                <input
                  type="text"
                  placeholder="Search by city, location or hotel name..."
                  value={filters.search}
                  onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                  className="input-field pl-12"
                />
              </div>

              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden btn-secondary flex items-center gap-2"
              >
                <SlidersHorizontal size={20} />
                Filters
              </button>

              <select
                value={filters.sort}
                onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
                className="sort-dropdown"
              >
                <option value="popular">Most Popular</option>
                <option value="price-low">Lowest Price</option>
                <option value="price-high">Highest Price</option>
                <option value="rating">Highest Rating</option>
              </select>
            </div>

            {filteredHotels.length > 0 ? (
              <div className="hotels-list">
                {filteredHotels.map((hotel) => (
                  <HotelCard key={hotel.id} hotel={hotel} />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon">
                  <Search size={80} />
                </div>
                <h3 className="text-2xl font-semibold mb-2">No hotels found</h3>
                <p className="text-slate-500 mb-6">
                  Try adjusting your filters or search criteria
                </p>
                <button
                  onClick={() =>
                    setFilters({
                      search: '',
                      priceMax: 1000,
                      stars: [],
                      amenities: [],
                      sort: 'popular',
                    })
                  }
                  className="btn-primary"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}