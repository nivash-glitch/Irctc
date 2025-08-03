import React, { useState } from 'react';
import { Search, ArrowLeftRight, Calendar, Users, Train, Clock, MapPin, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTrainContext } from '../context/TrainContext';

const classes = [
  { code: 'ALL', name: 'All Classes' },
  { code: '1A', name: 'AC First Class (1A)' },
  { code: '2A', name: 'AC 2 Tier (2A)' },
  { code: '3A', name: 'AC 3 Tier (3A)' },
  { code: 'SL', name: 'Sleeper (SL)' },
  { code: 'CC', name: 'AC Chair Car (CC)' }
];

const Home: React.FC = () => {
  const { searchParams, setSearchParams, trainResults, stations } = useTrainContext();
  const [localParams, setLocalParams] = useState(searchParams);
  const [showFromDropdown, setShowFromDropdown] = useState(false);
  const [showToDropdown, setShowToDropdown] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const filteredFromStations = stations.filter(station =>
    station.name.toLowerCase().includes(localParams.fromStation.toLowerCase()) ||
    station.city.toLowerCase().includes(localParams.fromStation.toLowerCase()) ||
    station.code.toLowerCase().includes(localParams.fromStation.toLowerCase())
  );

  const filteredToStations = stations.filter(station =>
    station.name.toLowerCase().includes(localParams.toStation.toLowerCase()) ||
    station.city.toLowerCase().includes(localParams.toStation.toLowerCase()) ||
    station.code.toLowerCase().includes(localParams.toStation.toLowerCase())
  );

  const handleSearch = () => {
    if (localParams.fromStation && localParams.toStation && localParams.selectedDate) {
      setSearchParams(localParams);
      setShowResults(true);
    }
  };

  const swapStations = () => {
    setLocalParams({
      ...localParams,
      fromStation: localParams.toStation,
      toStation: localParams.fromStation
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Search Form */}
      <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 mb-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Search Trains</h2>
          <p className="text-gray-600">Find and book your perfect train journey</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 items-end">
          {/* From Station */}
          <div className="relative">
            <label className="block text-sm font-semibold text-gray-700 mb-2">From</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={localParams.fromStation}
                onChange={(e) => {
                  setLocalParams({ ...localParams, fromStation: e.target.value });
                  setShowFromDropdown(true);
                }}
                onFocus={() => setShowFromDropdown(true)}
                placeholder="Enter station name"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
              {showFromDropdown && localParams.fromStation && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                  {filteredFromStations.map((station) => (
                    <div
                      key={station.code}
                      onClick={() => {
                        setLocalParams({ ...localParams, fromStation: `${station.name} (${station.code})` });
                        setShowFromDropdown(false);
                      }}
                      className="px-4 py-3 hover:bg-blue-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                    >
                      <div className="font-medium text-gray-900">{station.name}</div>
                      <div className="text-sm text-gray-600">{station.city} - {station.code}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Swap Button */}
          <div className="flex justify-center lg:justify-start">
            <button
              onClick={swapStations}
              className="p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-colors shadow-md hover:shadow-lg"
            >
              <ArrowLeftRight className="h-5 w-5" />
            </button>
          </div>

          {/* To Station */}
          <div className="relative">
            <label className="block text-sm font-semibold text-gray-700 mb-2">To</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={localParams.toStation}
                onChange={(e) => {
                  setLocalParams({ ...localParams, toStation: e.target.value });
                  setShowToDropdown(true);
                }}
                onFocus={() => setShowToDropdown(true)}
                placeholder="Enter station name"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
              {showToDropdown && localParams.toStation && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                  {filteredToStations.map((station) => (
                    <div
                      key={station.code}
                      onClick={() => {
                        setLocalParams({ ...localParams, toStation: `${station.name} (${station.code})` });
                        setShowToDropdown(false);
                      }}
                      className="px-4 py-3 hover:bg-blue-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                    >
                      <div className="font-medium text-gray-900">{station.name}</div>
                      <div className="text-sm text-gray-600">{station.city} - {station.code}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Journey Date</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="date"
                value={localParams.selectedDate}
                onChange={(e) => setLocalParams({ ...localParams, selectedDate: e.target.value })}
                min={new Date().toISOString().split('T')[0]}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          {/* Class */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Class</label>
            <div className="relative">
              <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={localParams.selectedClass}
                onChange={(e) => setLocalParams({ ...localParams, selectedClass: e.target.value })}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all appearance-none bg-white"
              >
                {classes.map((cls) => (
                  <option key={cls.code} value={cls.code}>{cls.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={handleSearch}
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-12 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 flex items-center space-x-2 mx-auto"
          >
            <Search className="h-5 w-5" />
            <span>Search Trains</span>
          </button>
        </div>
      </div>

      {/* Search Results */}
      {showResults && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold text-gray-900">Available Trains</h3>
            <p className="text-gray-600">{trainResults.length} trains found</p>
          </div>

          {trainResults.map((train) => (
            <div key={train.number} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
              <div className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                  {/* Train Info */}
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="text-xl font-bold text-gray-900">{train.name}</h4>
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                        #{train.number}
                      </span>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-600">{train.rating}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-8 text-lg">
                      <div className="text-center">
                        <div className="font-bold text-gray-900">{train.departure}</div>
                        <div className="text-sm text-gray-600">Departure</div>
                      </div>
                      <div className="flex-1 text-center">
                        <div className="flex items-center justify-center space-x-2 text-gray-600">
                          <Clock className="h-4 w-4" />
                          <span className="font-medium">{train.duration}</span>
                        </div>
                        <div className="h-px bg-gray-300 mt-2"></div>
                      </div>
                      <div className="text-center">
                        <div className="font-bold text-gray-900">{train.arrival}</div>
                        <div className="text-sm text-gray-600">Arrival</div>
                      </div>
                    </div>
                  </div>

                  {/* Classes and Booking */}
                  <div className="lg:ml-8">
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
                      {train.classes.map((cls) => (
                        <div key={cls.type} className="bg-gray-50 rounded-lg p-3 text-center">
                          <div className="font-semibold text-gray-900">{cls.type}</div>
                          <div className="text-sm text-green-600 font-medium">₹{cls.price}</div>
                          <div className="text-xs text-gray-500">{cls.available} seats</div>
                        </div>
                      ))}
                    </div>
                    <Link
                      to={`/book/${train.number}`}
                      className="block w-full bg-orange-600 hover:bg-orange-700 text-white py-3 px-6 rounded-lg font-semibold transition-colors text-center"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;