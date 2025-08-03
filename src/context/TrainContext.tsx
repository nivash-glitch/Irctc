import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Station {
  code: string;
  name: string;
  city: string;
}

interface TrainResult {
  number: string;
  name: string;
  departure: string;
  arrival: string;
  duration: string;
  classes: Array<{
    type: string;
    price: number;
    available: number;
  }>;
  rating: number;
}

interface SearchParams {
  fromStation: string;
  toStation: string;
  selectedDate: string;
  selectedClass: string;
}

interface TrainContextType {
  searchParams: SearchParams;
  setSearchParams: (params: SearchParams) => void;
  trainResults: TrainResult[];
  setTrainResults: (results: TrainResult[]) => void;
  stations: Station[];
}

const TrainContext = createContext<TrainContextType | undefined>(undefined);

export const useTrainContext = () => {
  const context = useContext(TrainContext);
  if (!context) {
    throw new Error('useTrainContext must be used within a TrainProvider');
  }
  return context;
};

const stations: Station[] = [
  { code: 'NDLS', name: 'New Delhi', city: 'Delhi' },
  { code: 'CSMT', name: 'Mumbai CST', city: 'Mumbai' },
  { code: 'HWH', name: 'Howrah Junction', city: 'Kolkata' },
  { code: 'MAS', name: 'Chennai Central', city: 'Chennai' },
  { code: 'SBC', name: 'Bangalore City', city: 'Bangalore' },
  { code: 'PUNE', name: 'Pune Junction', city: 'Pune' },
  { code: 'JP', name: 'Jaipur Junction', city: 'Jaipur' },
  { code: 'LKO', name: 'Lucknow', city: 'Lucknow' },
  { code: 'AGC', name: 'Agra Cantt', city: 'Agra' },
  { code: 'BPL', name: 'Bhopal Junction', city: 'Bhopal' }
];

const mockTrainResults: TrainResult[] = [
  {
    number: '12301',
    name: 'Rajdhani Express',
    departure: '16:55',
    arrival: '08:35+1',
    duration: '15h 40m',
    classes: [
      { type: '1A', price: 4825, available: 12 },
      { type: '2A', price: 2965, available: 28 },
      { type: '3A', price: 2115, available: 45 }
    ],
    rating: 4.2
  },
  {
    number: '12951',
    name: 'Mumbai Rajdhani',
    departure: '17:30',
    arrival: '09:55+1',
    duration: '16h 25m',
    classes: [
      { type: '1A', price: 5125, available: 8 },
      { type: '2A', price: 3165, available: 22 },
      { type: '3A', price: 2285, available: 38 }
    ],
    rating: 4.5
  },
  {
    number: '12423',
    name: 'Dibrugarh Rajdhani',
    departure: '20:55',
    arrival: '11:45+1',
    duration: '14h 50m',
    classes: [
      { type: '2A', price: 2765, available: 15 },
      { type: '3A', price: 1995, available: 32 },
      { type: 'SL', price: 745, available: 98 }
    ],
    rating: 4.1
  }
];

export const TrainProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [searchParams, setSearchParams] = useState<SearchParams>({
    fromStation: '',
    toStation: '',
    selectedDate: '',
    selectedClass: 'ALL'
  });
  const [trainResults, setTrainResults] = useState<TrainResult[]>(mockTrainResults);

  return (
    <TrainContext.Provider value={{
      searchParams,
      setSearchParams,
      trainResults,
      setTrainResults,
      stations
    }}>
      {children}
    </TrainContext.Provider>
  );
};