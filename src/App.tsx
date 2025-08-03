import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import PNRStatus from './pages/PNRStatus';
import LiveStatus from './pages/LiveStatus';
import MyBookings from './pages/MyBookings';
import BookingPage from './pages/BookingPage';
import { TrainProvider } from './context/TrainContext';

function App() {
  return (
    <TrainProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pnr-status" element={<PNRStatus />} />
            <Route path="/live-status" element={<LiveStatus />} />
            <Route path="/my-bookings" element={<MyBookings />} />
            <Route path="/book/:trainNumber" element={<BookingPage />} />
          </Routes>
        </div>
      </Router>
    </TrainProvider>
  );
}

export default App;