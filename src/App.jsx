import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider, BookingProvider, DarkModeProvider } from './context';
import { Layout } from './components/layout';
import { Home, Hotels, HotelDetail, Booking, Login, Register, Dashboard } from './pages';

function App() {
  return (
    <BrowserRouter>
      <DarkModeProvider>
        <AuthProvider>
          <BookingProvider>
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="hotels" element={<Hotels />} />
                <Route path="hotel/:id" element={<HotelDetail />} />
                <Route path="booking/:id" element={<Booking />} />
                <Route path="dashboard" element={<Dashboard />} />
              </Route>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
            </Routes>
          </BookingProvider>
        </AuthProvider>
      </DarkModeProvider>
    </BrowserRouter>
  );
}

export default App;