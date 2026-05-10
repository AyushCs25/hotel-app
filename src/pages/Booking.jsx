import { useState, useMemo } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { User, Mail, Phone, CreditCard, Check, MapPin, Calendar, User as UserIcon } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { useAuth } from '../context/AuthContext';
import hotelsData from '../data/hotels.json';

export default function Booking() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { createBooking } = useBooking();
  const { user } = useAuth();

  const { room, checkIn, checkOut, guests, nights } = location.state || {};

  const [step, setStep] = useState(1);
  const [guestDetails, setGuestDetails] = useState({
    firstName: user?.name?.split(' ')[0] || '',
    lastName: user?.name?.split(' ').slice(1).join(' ') || '',
    email: user?.email || '',
    phone: '',
    specialRequests: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const hotel = useMemo(() => {
    return hotelsData.hotels.find((h) => h.id === id);
  }, [id]);

  if (!hotel || !room) {
    return (
      <div className="page-not-found">
        <div className="not-found-content">
          <h1>404</h1>
          <p>Invalid booking details</p>
          <button onClick={() => navigate('/hotels')} className="btn-primary">
            Browse Hotels
          </button>
        </div>
      </div>
    );
  }

  const subtotal = room.price * (nights || 1);
  const taxes = Math.round(subtotal * 0.12);
  const total = subtotal + taxes;

  const handleGuestDetailsChange = (e) => {
    setGuestDetails({ ...guestDetails, [e.target.name]: e.target.value });
  };

  const handleConfirmBooking = () => {
    if (!agreedToTerms) {
      alert('Please agree to the terms and conditions');
      return;
    }

    const booking = createBooking({
      hotelId: hotel.id,
      hotelName: hotel.name,
      hotelImage: hotel.images[0],
      roomId: room.id,
      roomName: room.name,
      checkIn,
      checkOut,
      guests,
      nights: nights || 1,
      totalPrice: total,
      guestDetails,
    });

    setBookingConfirmed(true);
  };

  if (bookingConfirmed) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-8">
        <div className="max-w-2xl mx-auto px-4">
          <div className="card p-12 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check size={40} className="text-green-600" />
            </div>
            <h1 className="text-3xl font-heading font-bold mb-4">Booking Confirmed!</h1>
            <p className="text-slate-600 dark:text-slate-400 mb-8">
              Your booking has been successfully confirmed. A confirmation email has been sent to{' '}
              <span className="font-semibold">{guestDetails.email}</span>
            </p>

            <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-6 text-left mb-8">
              <h3 className="font-semibold mb-4">Booking Details</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Hotel</span>
                  <span className="font-medium">{hotel.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Room</span>
                  <span className="font-medium">{room.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Check-in</span>
                  <span className="font-medium">{checkIn || 'Not specified'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Check-out</span>
                  <span className="font-medium">{checkOut || 'Not specified'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Total</span>
                  <span className="font-semibold text-teal-600">${total}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button onClick={() => navigate('/dashboard')} className="btn-primary flex-1">
                View My Bookings
              </button>
              <button onClick={() => navigate('/')} className="btn-secondary flex-1">
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="booking-progress mb-8">
          {[
            { num: 1, label: 'Guest Details' },
            { num: 2, label: 'Payment' },
            { num: 3, label: 'Confirmation' },
          ].map((s, i) => (
            <div key={s.num} className="booking-progress-step flex-1">
              <div
                className={`step-number ${
                  step > s.num
                    ? 'completed'
                    : step === s.num
                    ? 'active'
                    : 'pending'
                }`}
              >
                {step > s.num ? <Check size={16} /> : s.num}
              </div>
              <span
                className={`hidden sm:inline text-sm ${
                  step >= s.num ? 'text-slate-800 dark:text-white font-medium' : 'text-slate-400'
                }`}
              >
                {s.label}
              </span>
              {i < 2 && (
                <div className="flex-1 h-0.5 bg-slate-200 dark:bg-slate-700 mx-4" />
              )}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {step === 1 && (
              <div className="card p-8">
                <h2 className="text-2xl font-heading font-semibold mb-6">Guest Details</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="form-group">
                    <label className="form-label">First Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        type="text"
                        name="firstName"
                        value={guestDetails.firstName}
                        onChange={handleGuestDetailsChange}
                        className="input-field pl-10"
                        required
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Last Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        type="text"
                        name="lastName"
                        value={guestDetails.lastName}
                        onChange={handleGuestDetailsChange}
                        className="input-field pl-10"
                        required
                      />
                    </div>
                  </div>
                  <div className="form-group md:col-span-2">
                    <label className="form-label">Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        type="email"
                        name="email"
                        value={guestDetails.email}
                        onChange={handleGuestDetailsChange}
                        className="input-field pl-10"
                        required
                      />
                    </div>
                  </div>
                  <div className="form-group md:col-span-2">
                    <label className="form-label">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        type="tel"
                        name="phone"
                        value={guestDetails.phone}
                        onChange={handleGuestDetailsChange}
                        className="input-field pl-10"
                        required
                      />
                    </div>
                  </div>
                  <div className="form-group md:col-span-2">
                    <label className="form-label">Special Requests (Optional)</label>
                    <textarea
                      name="specialRequests"
                      value={guestDetails.specialRequests}
                      onChange={handleGuestDetailsChange}
                      className="input-field"
                      rows={3}
                      placeholder="Any special requests or requirements..."
                    />
                  </div>
                </div>
                <button
                  onClick={() => setStep(2)}
                  className="btn-primary mt-6"
                  disabled={!guestDetails.firstName || !guestDetails.lastName || !guestDetails.email || !guestDetails.phone}
                >
                  Continue to Payment
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="card p-8">
                <h2 className="text-2xl font-heading font-semibold mb-6">Payment Method</h2>

                <div className="space-y-4 mb-6">
                  {['card', 'paypal', 'apple'].map((method) => (
                    <label
                      key={method}
                      className={`flex items-center gap-4 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                        paymentMethod === method
                          ? 'border-teal-500 bg-teal-50 dark:bg-teal-900'
                          : 'border-slate-200 dark:border-slate-700 hover:border-teal-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={method}
                        checked={paymentMethod === method}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="hidden"
                      />
                      <div className="w-6 h-6 rounded-full border-2 flex items-center justify-center">
                        {paymentMethod === method && (
                          <div className="w-3 h-3 rounded-full bg-teal-500" />
                        )}
                      </div>
                      <CreditCard size={24} />
                      <span className="font-medium capitalize">{method}</span>
                    </label>
                  ))}
                </div>

                <div className="border-t border-slate-200 dark:border-slate-700 pt-6 mt-6">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={agreedToTerms}
                      onChange={(e) => setAgreedToTerms(e.target.checked)}
                      className="custom-checkbox mt-1"
                    />
                    <span className="text-sm text-slate-600">
                      I agree to the{' '}
                      <a href="#" className="text-teal-600 hover:text-teal-700">
                        Terms of Service
                      </a>{' '}
                      and{' '}
                      <a href="#" className="text-teal-600 hover:text-teal-700">
                        Privacy Policy
                      </a>
                    </span>
                  </label>
                </div>

                <div className="flex gap-4 mt-6">
                  <button onClick={() => setStep(1)} className="btn-secondary">
                    Back
                  </button>
                  <button
                    onClick={handleConfirmBooking}
                    className="btn-primary flex-1"
                    disabled={!agreedToTerms}
                  >
                    Confirm Booking
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="booking-sidebar">
              <h3 className="font-semibold text-lg mb-4">Booking Summary</h3>

              <div className="flex gap-4 mb-6">
                <img
                  src={hotel.images[0]}
                  alt={hotel.name}
                  className="w-20 h-20 rounded-lg object-cover"
                />
                <div>
                  <h4 className="font-semibold">{hotel.name}</h4>
                  <p className="text-sm text-slate-500">{hotel.location}</p>
                </div>
              </div>

              <div className="border-t border-slate-200 dark:border-slate-700 pt-4 mb-4">
                <div className="flex items-center gap-2 text-sm text-slate-600 mb-2">
                  <MapPin size={14} />
                  <span>{room.name}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600 mb-2">
                  <Calendar size={14} />
                  <span>
                    {checkIn || 'Not specified'} - {checkOut || 'Not specified'}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <UserIcon size={14} />
                  <span>{guests} Guest{guests > 1 ? 's' : ''}</span>
                </div>
              </div>

              <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
                <div className="flex justify-between mb-2">
                  <span className="text-slate-600">
                    ${room.price} x {nights || 1} night{(nights || 1) > 1 ? 's' : ''}
                  </span>
                  <span>${subtotal}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-slate-600">Taxes & fees</span>
                  <span>${taxes}</span>
                </div>
                <div className="flex justify-between text-xl font-bold mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                  <span>Total</span>
                  <span className="text-teal-600">${total}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}