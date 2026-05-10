import { useState } from 'react';
import { Wifi, Car, Utensils, Dumbbell, Waves, Coffee } from 'lucide-react';

const amenitiesList = [
  { id: 'wifi', label: 'Free WiFi', icon: Wifi },
  { id: 'parking', label: 'Free Parking', icon: Car },
  { id: 'breakfast', label: 'Breakfast', icon: Coffee },
  { id: 'pool', label: 'Pool', icon: Waves },
  { id: 'gym', label: 'Gym', icon: Dumbbell },
  { id: 'restaurant', label: 'Restaurant', icon: Utensils },
];

export default function HotelFilters({ filters, setFilters }) {
  const [priceRange, setPriceRange] = useState([0, 1000]);

  const handlePriceChange = (e) => {
    const value = parseInt(e.target.value);
    setPriceRange([0, value]);
    setFilters({ ...filters, priceMax: value });
  };

  const handleStarChange = (star) => {
    const stars = filters.stars.includes(star)
      ? filters.stars.filter((s) => s !== star)
      : [...filters.stars, star];
    setFilters({ ...filters, stars });
  };

  const handleAmenityChange = (amenity) => {
    const amenities = filters.amenities.includes(amenity)
      ? filters.amenities.filter((a) => a !== amenity)
      : [...filters.amenities, amenity];
    setFilters({ ...filters, amenities });
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      priceMax: 1000,
      stars: [],
      amenities: [],
      sort: 'popular',
    });
    setPriceRange([0, 1000]);
  };

  return (
    <div className="filter-sidebar">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-heading text-lg font-semibold">Filters</h3>
        <button
          onClick={clearFilters}
          className="text-sm text-teal-600 hover:text-teal-700"
        >
          Clear All
        </button>
      </div>

      <div className="filter-section">
        <h4 className="filter-title">Price Range</h4>
        <input
          type="range"
          min="50"
          max="1000"
          step="50"
          value={priceRange[1]}
          onChange={handlePriceChange}
          className="w-full"
        />
        <div className="flex justify-between text-sm text-slate-500 mt-2">
          <span>$0</span>
          <span>${priceRange[1]}</span>
        </div>
      </div>

      <div className="filter-section">
        <h4 className="filter-title">Star Rating</h4>
        <div className="flex flex-wrap gap-2">
          {[5, 4, 3, 2, 1].map((star) => (
            <button
              key={star}
              onClick={() => handleStarChange(star)}
              className={`filter-pill ${filters.stars.includes(star) ? 'active' : ''}`}
            >
              {star} Star{star > 1 ? 's' : ''}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h4 className="filter-title">Amenities</h4>
        <div className="flex flex-col gap-3">
          {amenitiesList.map(({ id, label, icon: Icon }) => (
            <label key={id} className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.amenities.includes(id)}
                onChange={() => handleAmenityChange(id)}
                className="custom-checkbox"
              />
              <Icon size={18} className="text-slate-500" />
              <span className="text-sm">{label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}