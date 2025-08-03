import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Train, MapPin, Calendar, Clock, Users, CreditCard, Shield, CheckCircle } from 'lucide-react';
import { useTrainContext } from '../context/TrainContext';

interface Passenger {
  name: string;
  age: string;
  gender: string;
  berth: string;
}

const BookingPage: React.FC = () => {
  const { trainNumber } = useParams();
  const navigate = useNavigate();
  const { trainResults, searchParams } = useTrainContext();
  const [selectedClass, setSelectedClass] = useState('');
  const [passengers, setPassengers] = useState<Passenger[]>([
    { name: '', age: '', gender: 'M', berth: 'No Preference' }
  ]);
  const [contactDetails, setContactDetails] = useState({
    mobile: '',
    email: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [showConfirmation, setShowConfirmation] = useState(false);

  const train = trainResults.find(t => t.number === trainNumber);

  if (!train) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Train not found</h1>
          <button
            onClick={() => navigate('/')}
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
          >
            Go Back to Search
          </button>
        </div>
      </div>
    );
  }

  const addPassenger = () => {
    setPassengers([...passengers, { name: '', age: '', gender: 'M', berth: 'No Preference' }]);
  };

  const removePassenger = (index: number) => {
    if (passengers.length > 1) {
      setPassengers(passengers.filter((_, i) => i !== index));
    }
  };

  const updatePassenger = (index: number, field: keyof Passenger, value: string) => {
    const updated = passengers.map((p, i) => 
      i === index ? { ...p, [field]: value } : p
    );
    setPassengers(updated);
  };

  const selectedClassInfo = train.classes.find(c => c.type === selectedClass);
  const totalAmount = selectedClassInfo ? selectedClassInfo.price * passengers.length : 0;
  const convenienceFee = Math.round(totalAmount * 0.02);
  const finalAmount = totalAmount + convenienceFee;

  const handleBooking = () => {
    setShowConfirmation(true);
  };

  if (showConfirmation) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="bg-green-100 p-4 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Booking Confirmed!</h1>
          <p className="text-gray-600 mb-6">Your train ticket has been successfully booked.</p>
          
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600">PNR Number</p>
                <p className="font-bold text-lg">1234567890</p>
              </div>
              <div>
                <p className="text-gray-600">Amount Paid</p>
                <p className="font-bold text-lg">₹{finalAmount.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="flex space-x-4 justify-center">
            <button
              onClick={() => navigate('/my-bookings')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
            >
              View My Bookings
            </button>
            <button
              onClick={() => navigate('/')}
              className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold"
            >
              Book Another Ticket
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-8">
        <button
          onClick={() => navigate('/')}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ArrowLeft className="h-6 w-6" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Book Your Ticket</h1>
          <p className="text-gray-600">Complete your booking in a few simple steps</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Booking Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Train Details */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Train Details</h2>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">{train.name}</h3>
                <p className="text-gray-600">#{train.number}</p>
              </div>
              <div className="text-right">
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
                  </div>
                  <div className="text-center">
                    <div className="font-bold text-gray-900">{train.arrival}</div>
                    <div className="text-sm text-gray-600">Arrival</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Class Selection */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Select Class</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {train.classes.map((cls) => (
                <div
                  key={cls.type}
                  onClick={() => setSelectedClass(cls.type)}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    selectedClass === cls.type
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-center">
                    <div className="font-semibold text-gray-900">{cls.type}</div>
                    <div className="text-lg font-bold text-green-600">₹{cls.price}</div>
                    <div className="text-sm text-gray-500">{cls.available} seats available</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Passenger Details */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Passenger Details</h2>
              <button
                onClick={addPassenger}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
              >
                Add Passenger
              </button>
            </div>

            <div className="space-y-4">
              {passengers.map((passenger, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold">Passenger {index + 1}</h3>
                    {passengers.length > 1 && (
                      <button
                        onClick={() => removePassenger(index)}
                        className="text-red-600 hover:text-red-700 text-sm"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                      <input
                        type="text"
                        value={passenger.name}
                        onChange={(e) => updatePassenger(index, 'name', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                      <input
                        type="number"
                        value={passenger.age}
                        onChange={(e) => updatePassenger(index, 'age', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Age"
                        min="1"
                        max="120"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                      <select
                        value={passenger.gender}
                        onChange={(e) => updatePassenger(index, 'gender', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="M">Male</option>
                        <option value="F">Female</option>
                        <option value="T">Transgender</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Berth Preference</label>
                      <select
                        value={passenger.berth}
                        onChange={(e) => updatePassenger(index, 'berth', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="No Preference">No Preference</option>
                        <option value="Lower">Lower</option>
                        <option value="Middle">Middle</option>
                        <option value="Upper">Upper</option>
                        <option value="Side Lower">Side Lower</option>
                        <option value="Side Upper">Side Upper</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Details */}
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Contact Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
                <input
                  type="tel"
                  value={contactDetails.mobile}
                  onChange={(e) => setContactDetails({ ...contactDetails, mobile: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter mobile number"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input
                  type="email"
                  value={contactDetails.email}
                  onChange={(e) => setContactDetails({ ...contactDetails, email: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter email address"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Booking Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Booking Summary</h2>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Train</span>
                <span className="font-medium">{train.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Route</span>
                <span className="font-medium text-sm">{searchParams.fromStation.split('(')[0]} → {searchParams.toStation.split('(')[0]}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Date</span>
                <span className="font-medium">{new Date(searchParams.selectedDate).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Class</span>
                <span className="font-medium">{selectedClass || 'Not selected'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Passengers</span>
                <span className="font-medium">{passengers.length}</span>
              </div>
            </div>

            {selectedClass && (
              <>
                <div className="border-t border-gray-200 pt-4 space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Ticket Price</span>
                    <span>₹{totalAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Convenience Fee</span>
                    <span>₹{convenienceFee}</span>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4 mb-6">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total Amount</span>
                    <span>₹{finalAmount.toLocaleString()}</span>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="mb-6">
                  <h3 className="font-semibold mb-3">Payment Method</h3>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        value="card"
                        checked={paymentMethod === 'card'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="mr-2"
                      />
                      <CreditCard className="h-4 w-4 mr-2" />
                      Credit/Debit Card
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        value="upi"
                        checked={paymentMethod === 'upi'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="mr-2"
                      />
                      <Shield className="h-4 w-4 mr-2" />
                      UPI
                    </label>
                  </div>
                </div>

                <button
                  onClick={handleBooking}
                  disabled={!selectedClass || passengers.some(p => !p.name || !p.age) || !contactDetails.mobile || !contactDetails.email}
                  className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-gray-400 text-white py-3 rounded-lg font-semibold transition-colors"
                >
                  Proceed to Pay ₹{finalAmount.toLocaleString()}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;