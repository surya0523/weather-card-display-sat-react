// App.jsx
// Root component that renders the weather dashboard.
// இந்த App component weather dashboard-ஐ காட்டும்.

import React from 'react';
import WeatherDashboard from './components/WeatherDashboard';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">🌦️ Weather Forecast Widget</h1>
      <WeatherDashboard />
    </div>
  );
}

export default App;
