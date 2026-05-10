import { createContext, useContext, useState, useEffect } from 'react';

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [bookings, setBookings] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const storedBookings = localStorage.getItem('staylux_bookings');
    const storedWishlist = localStorage.getItem('staylux_wishlist');
    if (storedBookings) {
      setBookings(JSON.parse(storedBookings));
    }
    if (storedWishlist) {
      setWishlist(JSON.parse(storedWishlist));
    }
  }, []);

  const createBooking = (booking) => {
    const newBooking = {
      ...booking,
      id: `booking_${Date.now()}`,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };
    const updatedBookings = [...bookings, newBooking];
    setBookings(updatedBookings);
    localStorage.setItem('staylux_bookings', JSON.stringify(updatedBookings));
    return newBooking;
  };

  const cancelBooking = (bookingId) => {
    const updatedBookings = bookings.map(booking =>
      booking.id === bookingId
        ? { ...booking, status: 'cancelled' }
        : booking
    );
    setBookings(updatedBookings);
    localStorage.setItem('staylux_bookings', JSON.stringify(updatedBookings));
  };

  const toggleWishlist = (hotelId) => {
    let updatedWishlist;
    if (wishlist.includes(hotelId)) {
      updatedWishlist = wishlist.filter(id => id !== hotelId);
    } else {
      updatedWishlist = [...wishlist, hotelId];
    }
    setWishlist(updatedWishlist);
    localStorage.setItem('staylux_wishlist', JSON.stringify(updatedWishlist));
  };

  const isInWishlist = (hotelId) => {
    return wishlist.includes(hotelId);
  };

  return (
    <BookingContext.Provider value={{
      bookings,
      wishlist,
      createBooking,
      cancelBooking,
      toggleWishlist,
      isInWishlist
    }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
}