// src/App.js
import React from 'react';
import { Chart } from 'react-charts';

// Dashboard Component
function Dashboard() {
  const data = [
    {
      label: 'Engagement Rate',
      data: [
        [1, 10],
        [2, 25],
        [3, 30],
        [4, 50],
        [5, 65]
      ]
    }
  ];

  const axes = [
    { primary: true, type: 'linear', position: 'bottom', label: 'Days' },
    { type: 'linear', position: 'left', label: 'Engagement %' }
  ];

  return (
    <div className="bg-gray-900 min-h-screen text-white p-6 font-sans">
      <nav className="flex justify-between items-center mb-6">
        <h1 className="font-extrabold text-3xl tracking-wide text-cyan-400 drop-shadow-lg">Social Media Analytics Dashboard</h1>
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-800 rounded text-white font-bold shadow">Logout</button>
      </nav>
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="p-6 bg-gradient-to-r from-indigo-500 to-purple-700 rounded-lg shadow-xl">
          <h2 className="text-lg mb-2 tracking-tight">Followers Growth</h2>
          <p className="font-bold text-3xl">1,049</p>
        </div>
        <div className="p-6 bg-gradient-to-r from-cyan-600 to-blue-500 rounded-lg shadow-xl">
          <h2 className="text-lg mb-2 tracking-tight">Likes</h2>
          <p className="font-bold text-3xl">8,221</p>
        </div>
        <div className="p-6 bg-gradient-to-r from-pink-500 to-red-400 rounded-lg shadow-xl">
          <h2 className="text-lg mb-2 tracking-tight">Comments</h2>
          <p className="font-bold text-3xl">2,341</p>
        </div>
      </section>
      <section className="bg-gray-800 rounded-lg p-8 shadow-lg">
        <h2 className="text-xl mb-4 font-semibold text-teal-300">Engagement Rate Over Time</h2>
        <div style={{ height: '300px' }}>
          <Chart
            options={{
              data,
              axes,
              primaryCursor: { value: 2 },
              secondaryCursor: { value: 50 },
              tooltip: true
            }}
            data={data}
            axes={axes}
            tooltip
          />
        </div>
      </section>
    </div>
  );
}

// App wrapper
function App() {
  return <Dashboard />;
}

export default App;
