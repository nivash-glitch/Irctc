import React, { useState, useEffect } from 'react';
import { Search, Train, MapPin, Clock, Navigation, AlertCircle, CheckCircle } from 'lucide-react';

interface TrainStatus {
  trainNumber: string;
  trainName: string;
  currentStation: string;
  currentStationCode: string;
  delay: number;
  lastUpdated: string;
  nextStations: Array<{
    station: string;
    code: string;
    scheduledTime: string;
    expectedTime: string;
    distance: number;
  }>;
  route: Array<{
    station: string;
    code: string;
    scheduledArrival: string;
    scheduledDeparture: string;
    actualArrival?: string;
    actualDeparture?: string;
    delay: number;
    status: 'completed' | 'current' | 'upcoming';
  }>;
}

const LiveStatus: React.FC = () => {
  const [trainNumber, setTrainNumber] = useState('');
  const [trainStatus, setTrainStatus] = useState<TrainStatus | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  const mockTrainStatus: TrainStatus = {
    trainNumber: '12301',
    trainName: 'Rajdhani Express',
    currentStation: 'Vadodara Junction',
    currentStationCode: 'BRC',
    delay: 15,
    lastUpdated: '2 minutes ago',
    nextStations: [
      { station: 'Anand Junction', code: 'ANND', scheduledTime: '14:25', expectedTime: '14:40', distance: 45 },
      { station: 'Ahmedabad Junction', code: 'ADI', scheduledTime: '15:15', expectedTime: '15:30', distance: 98 },
      { station: 'Mumbai Central', code: 'BCT', scheduledTime: '19:45', expectedTime: '20:00', distance: 442 }
    ],
    route: [
      { station: 'New Delhi', code: 'NDLS', scheduledArrival: '--', scheduledDeparture: '16:55', actualDeparture: '16:55', delay: 0, status: 'completed' },
      { station: 'Gurgaon', code: 'GGN', scheduledArrival: '17:15', scheduledDeparture: '17:17', actualArrival: '17:15', actualDeparture: '17:17', delay: 0, status: 'completed' },
      { station: 'Jaipur Junction', code: 'JP', scheduledArrival: '20:30', scheduledDeparture: '20:35', actualArrival: '20:35', actualDeparture: '20:40', delay: 5, status: 'completed' },
      { station: 'Ajmer Junction', code: 'AII', scheduledArrival: '22:15', scheduledDeparture: '22:20', actualArrival: '22:25', actualDeparture: '22:30', delay: 10, status: 'completed' },
      { station: 'Vadodara Junction', code: 'BRC', scheduledArrival: '13:45', scheduledDeparture: '13:50', actualArrival: '14:00', delay: 15, status: 'current' },
      { station: 'Anand Junction', code: 'ANND', scheduledArrival: '14:25', scheduledDeparture: '14:27', delay: 15, status: 'upcoming' },
      { station: 'Mumbai Central', code: 'BCT', scheduledArrival: '19:45', scheduledDeparture: '--', delay: 15, status: 'upcoming' }
    ]
  };

  const handleSearch = async () => {
    if (!trainNumber || trainNumber.length < 4) {
      setError('Please enter a valid train number');
      return;
    }

    setLoading(true);
    setError('');
    
    // Simulate API call
    setTimeout(() => {
      setTrainStatus(mockTrainStatus);
      setLoading(false);
    }, 1500);
  };

  // Auto-refresh every 30 seconds
  useEffect(() => {
    if (trainStatus) {
      const interval = setInterval(() => {
        setLastUpdated(new Date());
      }, 30000);
      return () => clearInterval(interval);
    }
  }, [trainStatus]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'current':
        return <Navigation className="h-4 w-4 text-blue-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-400" />;
    }
  };

  const getDelayColor = (delay: number) => {
    if (delay === 0) return 'text-green-600';
    if (delay <= 15) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Live Train Status</h1>
        <p className="text-gray-600">Track your train's real-time location and status</p>
      </div>

      {/* Search Form */}
      <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 mb-8">
        <div className="max-w-md mx-auto">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Train Number
          </label>
          <div className="flex space-x-4">
            <div className="flex-1 relative">
              <Train className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={trainNumber}
                onChange={(e) => {
                  setTrainNumber(e.target.value.replace(/\D/g, ''));
                  setError('');
                }}
                placeholder="Enter train number"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>
            <button
              onClick={handleSearch}
              disabled={loading || !trainNumber}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center space-x-2"
            >
              <Search className="h-5 w-5" />
              <span>{loading ? 'Tracking...' : 'Track Train'}</span>
            </button>
          </div>
          {error && (
            <p className="text-red-600 text-sm mt-2">{error}</p>
          )}
        </div>
      </div>

      {/* Train Status */}
      {trainStatus && (
        <div className="space-y-6">
          {/* Current Status Card */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-green-600 to-green-700 text-white p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">{trainStatus.trainName}</h2>
                  <p className="text-green-100">Train #{trainStatus.trainNumber}</p>
                </div>
                <div className="text-right">
                  <div className="bg-white bg-opacity-20 px-4 py-2 rounded-lg">
                    <p className="text-sm text-green-100">Last Updated</p>
                    <p className="font-bold">{trainStatus.lastUpdated}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <MapPin className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Current Location</p>
                    <p className="text-xl font-bold text-gray-900">{trainStatus.currentStation}</p>
                    <p className="text-sm text-gray-500">({trainStatus.currentStationCode})</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-full ${trainStatus.delay === 0 ? 'bg-green-100' : trainStatus.delay <= 15 ? 'bg-yellow-100' : 'bg-red-100'}`}>
                    <Clock className={`h-6 w-6 ${trainStatus.delay === 0 ? 'text-green-600' : trainStatus.delay <= 15 ? 'text-yellow-600' : 'text-red-600'}`} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Delay Status</p>
                    <p className={`text-xl font-bold ${getDelayColor(trainStatus.delay)}`}>
                      {trainStatus.delay === 0 ? 'On Time' : `${trainStatus.delay} min late`}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Next Stations */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Upcoming Stations</h3>
            <div className="space-y-4">
              {trainStatus.nextStations.map((station, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="bg-blue-100 p-2 rounded-full">
                      <MapPin className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{station.station}</p>
                      <p className="text-sm text-gray-600">{station.code} • {station.distance} km</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{station.expectedTime}</p>
                    <p className="text-sm text-gray-500">Expected</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Route Timeline */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Route Timeline</h3>
            <div className="space-y-4">
              {trainStatus.route.map((stop, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className="flex flex-col items-center">
                    {getStatusIcon(stop.status)}
                    {index < trainStatus.route.length - 1 && (
                      <div className={`w-px h-12 mt-2 ${stop.status === 'completed' ? 'bg-green-300' : 'bg-gray-300'}`}></div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className={`font-semibold ${stop.status === 'current' ? 'text-blue-600' : 'text-gray-900'}`}>
                          {stop.station}
                        </p>
                        <p className="text-sm text-gray-600">{stop.code}</p>
                      </div>
                      <div className="text-right">
                        <div className="flex space-x-4 text-sm">
                          {stop.scheduledArrival !== '--' && (
                            <div>
                              <p className="text-gray-600">Arr: {stop.actualArrival || stop.scheduledArrival}</p>
                            </div>
                          )}
                          {stop.scheduledDeparture !== '--' && (
                            <div>
                              <p className="text-gray-600">Dep: {stop.actualDeparture || stop.scheduledDeparture}</p>
                            </div>
                          )}
                        </div>
                        {stop.delay > 0 && (
                          <p className={`text-sm font-medium ${getDelayColor(stop.delay)}`}>
                            +{stop.delay} min
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LiveStatus;