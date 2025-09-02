// components/WeatherCard.jsx
// This component displays weather info for a single city.


import React from 'react';

// Default props used if condition not passed
// condition pass பண்ணலனா default-a "Sunny" use பண்ணும்
const WeatherCard = ({ city, temperature, condition = "Sunny" }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 m-4 w-72">
      {/* City Name */}
      <h2 className="text-xl font-bold">{city}</h2>

      {/* Temperature Display */}
      <p className="text-gray-700 text-lg">Temperature: {temperature}°C</p>

      {/* JSX Expression for Hot/Cool Day */}
      <p className="text-sm font-medium mt-1">
        {temperature > 30 ? "Hot Day 🌞" : "Cool Day ❄️"}
      </p>

      {/* Condition Display */}
      <p className="mt-2 text-blue-600 font-semibold">Condition: {condition}</p>
    </div>
  );
};

export default WeatherCard;
