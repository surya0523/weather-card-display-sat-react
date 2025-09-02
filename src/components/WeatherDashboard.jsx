// components/WeatherDashboard.jsx
// This component renders multiple cities using WeatherCard.


import React from 'react';
import WeatherCard from './WeatherCard';

const WeatherDashboard = () => {
  const cities = [
    { city: 'Chennai', temperature: 35, condition: 'Sunny' },
    { city: 'Mumbai', temperature: 28, condition: 'Rainy' },
    { city: 'Delhi', temperature: 32 }, // No condition → default used
    { city: 'Bangalore', temperature: 25, condition: 'Cloudy' },
  ];

  return (
    <div className="flex flex-wrap justify-center">
      {cities.map((data, index) => (
        <WeatherCard key={index} {...data} />
      ))}
    </div>
  );
};

export default WeatherDashboard;
