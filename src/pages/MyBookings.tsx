import React, { useState } from 'react';
import { Calendar, MapPin, Train, Clock, Users, Download, RefreshCw, AlertCircle } from 'lucide-react';

interface Booking {
  id: string;
  pnr: string;
  trainNumber: string;
  trainName: string;
  from: string;
  to: string;
  date: string;
  time: string;
  class: string;
  passengers: number;
  status: 'confirmed' | 'waitlisted' | 'cancelled';
  amount: number;
  bookingDate: string;
}

const MyBookings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'completed' | 'cancelled'>('upcoming');

  const mockBookings: Booking[] = [
    {
      id: '1',
      pnr: '1234567890',
      trainNumber: '12301',
      trainName: 'Rajdhani Express',
      from: 'New Delhi',
      to: 'Mumbai CST',
      date: '2024-01-15',
      time: '16:55',
      class: '2A',
      passengers: 2,
      status: 'confirmed',
      amount: 5930,
      bookingDate: '2024-01-10'
    },
    {
      id: '2',
      pnr: '0987654321',
      trainNumber: '12951',
      trainName: 'Mumbai Rajdhani',
      from: 'Mumbai Central',
      to: 'New Delhi',
      date: '2024-01-20',
      time: '17:30',
      class: '3A',
      passengers: 1,
      status: 'waitlisted',
      amount: 2285,
      bookingDate: '2024-01-12'
    },
    {
      id: '3',
      pnr: '1122334455',
      trainNumber: '12423',
      trainName: 'Dibrugarh Rajdhani',
      from: 'New Delhi',
      to: 'Guwahati',
      date: '2023-12-20',
      time: '20:55',
      class: 'SL',
      passengers: 3,
      status: 'confirmed',
      amount: 2235,
      bookingDate: '2023-12-15'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'waitlisted':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <Train className="h-4 w-4" />;
      case 'waitlisted':
        return <AlertCircle className="h-4 w-4" />;
      case 'cancelled':
        return <RefreshCw className="h-4 w-4" />;
      default:
        return <Train className="h-4 w-4" />;
    }
  };

  const filterBookings = (bookings: Booking[]) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    switch (activeTab) {
      case 'upcoming':
        return bookings.filter(booking => {
          const bookingDate = new Date(booking.date);
          return bookingDate >= today && booking.status !== 'cancelled';
        });
      case 'completed':
        return bookings.filter(booking => {
          const bookingDate = new Date(booking.date);
          return bookingDate < today && booking.status !== 'cancelled';
        });
      case 'cancelled':
        return bookings.filter(booking => booking.status === 'cancelled');
      default:
        return bookings;
    }
  };

  const filteredBookings = filterBookings(mockBookings);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Bookings</h1>
        <p className="text-gray-600">Manage and track all your train bookings</p>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl shadow-xl mb-8">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { key: 'upcoming', label: 'Upcoming', count: filterBookings(mockBookings).length },
              { key: 'completed', label: 'Completed', count: filterBookings(mockBookings).length },
              { key: 'cancelled', label: 'Cancelled', count: 0 }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.key
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {filteredBookings.length === 0 ? (
            <div className="text-center py-12">
              <Train className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No bookings found</h3>
              <p className="text-gray-600">
                {activeTab === 'upcoming' && "You don't have any upcoming trips."}
                {activeTab === 'completed' && "You don't have any completed trips."}
                {activeTab === 'cancelled' && "You don't have any cancelled bookings."}
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {filteredBookings.map((booking) => (
                <div key={booking.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                    {/* Booking Info */}
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        <h3 className="text-xl font-bold text-gray-900">{booking.trainName}</h3>
                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                          #{booking.trainNumber}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1 ${getStatusColor(booking.status)}`}>
                          {getStatusIcon(booking.status)}
                          <span className="capitalize">{booking.status}</span>
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4 text-gray-400" />
                          <div>
                            <p className="text-gray-600">Route</p>
                            <p className="font-medium">{booking.from} → {booking.to}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <div>
                            <p className="text-gray-600">Date & Time</p>
                            <p className="font-medium">{new Date(booking.date).toLocaleDateString()} at {booking.time}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4 text-gray-400" />
                          <div>
                            <p className="text-gray-600">Class & Passengers</p>
                            <p className="font-medium">{booking.class} • {booking.passengers} passenger{booking.passengers > 1 ? 's' : ''}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-gray-400" />
                          <div>
                            <p className="text-gray-600">PNR</p>
                            <p className="font-medium font-mono">{booking.pnr}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col space-y-2 lg:ml-6">
                      <div className="text-right mb-2">
                        <p className="text-2xl font-bold text-gray-900">₹{booking.amount.toLocaleString()}</p>
                        <p className="text-sm text-gray-600">Total Amount</p>
                      </div>
                      <div className="flex space-x-2">
                        <button className="flex items-center space-x-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                          <Download className="h-4 w-4" />
                          <span>Download</span>
                        </button>
                        {booking.status === 'confirmed' && activeTab === 'upcoming' && (
                          <button className="flex items-center space-x-1 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                            <RefreshCw className="h-4 w-4" />
                            <span>Cancel</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyBookings;