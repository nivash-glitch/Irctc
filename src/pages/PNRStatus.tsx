import React, { useState } from 'react';
import { Search, Train, Calendar, MapPin, Users, Clock, CheckCircle, AlertCircle, XCircle } from 'lucide-react';

interface PNRDetails {
  pnr: string;
  trainNumber: string;
  trainName: string;
  from: string;
  to: string;
  dateOfJourney: string;
  class: string;
  passengers: Array<{
    name: string;
    age: number;
    gender: string;
    status: string;
    seatNumber?: string;
  }>;
  currentStatus: string;
  chartStatus: string;
}

const PNRStatus: React.FC = () => {
  const [pnrNumber, setPnrNumber] = useState('');
  const [pnrDetails, setPnrDetails] = useState<PNRDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const mockPNRData: PNRDetails = {
    pnr: '1234567890',
    trainNumber: '12301',
    trainName: 'Rajdhani Express',
    from: 'New Delhi (NDLS)',
    to: 'Mumbai CST (CSMT)',
    dateOfJourney: '2024-01-15',
    class: '2A',
    passengers: [
      { name: 'John Doe', age: 35, gender: 'M', status: 'CNF', seatNumber: 'B1-25' },
      { name: 'Jane Doe', age: 32, gender: 'F', status: 'CNF', seatNumber: 'B1-26' }
    ],
    currentStatus: 'Chart Prepared',
    chartStatus: 'Chart Prepared'
  };

  const handleSearch = async () => {
    if (!pnrNumber || pnrNumber.length !== 10) {
      setError('Please enter a valid 10-digit PNR number');
      return;
    }

    setLoading(true);
    setError('');
    
    // Simulate API call
    setTimeout(() => {
      setPnrDetails(mockPNRData);
      setLoading(false);
    }, 1500);
  };

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'cnf':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'wl':
        return <AlertCircle className="h-5 w-5 text-yellow-500" />;
      case 'rac':
        return <AlertCircle className="h-5 w-5 text-orange-500" />;
      default:
        return <XCircle className="h-5 w-5 text-red-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'cnf':
        return 'text-green-600 bg-green-50';
      case 'wl':
        return 'text-yellow-600 bg-yellow-50';
      case 'rac':
        return 'text-orange-600 bg-orange-50';
      default:
        return 'text-red-600 bg-red-50';
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">PNR Status</h1>
        <p className="text-gray-600">Check your ticket booking status</p>
      </div>

      {/* Search Form */}
      <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 mb-8">
        <div className="max-w-md mx-auto">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            PNR Number
          </label>
          <div className="flex space-x-4">
            <div className="flex-1 relative">
              <Train className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={pnrNumber}
                onChange={(e) => {
                  setPnrNumber(e.target.value.replace(/\D/g, '').slice(0, 10));
                  setError('');
                }}
                placeholder="Enter 10-digit PNR number"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                maxLength={10}
              />
            </div>
            <button
              onClick={handleSearch}
              disabled={loading || pnrNumber.length !== 10}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center space-x-2"
            >
              <Search className="h-5 w-5" />
              <span>{loading ? 'Checking...' : 'Check Status'}</span>
            </button>
          </div>
          {error && (
            <p className="text-red-600 text-sm mt-2">{error}</p>
          )}
        </div>
      </div>

      {/* PNR Details */}
      {pnrDetails && (
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">PNR: {pnrDetails.pnr}</h2>
                <p className="text-blue-100">{pnrDetails.trainName} ({pnrDetails.trainNumber})</p>
              </div>
              <div className="text-right">
                <div className="bg-white bg-opacity-20 px-4 py-2 rounded-lg">
                  <p className="text-sm text-blue-100">Current Status</p>
                  <p className="font-bold">{pnrDetails.currentStatus}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6">
            {/* Journey Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">From - To</p>
                  <p className="font-semibold">{pnrDetails.from} → {pnrDetails.to}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Journey Date</p>
                  <p className="font-semibold">{new Date(pnrDetails.dateOfJourney).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Users className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Class</p>
                  <p className="font-semibold">{pnrDetails.class}</p>
                </div>
              </div>
            </div>

            {/* Passenger Details */}
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Passenger Details</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Name</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Age/Gender</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Seat/Berth</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pnrDetails.passengers.map((passenger, index) => (
                      <tr key={index} className="border-b border-gray-100">
                        <td className="py-4 px-4 font-medium">{passenger.name}</td>
                        <td className="py-4 px-4">{passenger.age}/{passenger.gender}</td>
                        <td className="py-4 px-4">
                          <div className="flex items-center space-x-2">
                            {getStatusIcon(passenger.status)}
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(passenger.status)}`}>
                              {passenger.status}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-4 font-medium">
                          {passenger.seatNumber || 'Not Assigned'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Chart Status */}
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-blue-600" />
                <span className="font-semibold text-blue-900">Chart Status: {pnrDetails.chartStatus}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PNRStatus;