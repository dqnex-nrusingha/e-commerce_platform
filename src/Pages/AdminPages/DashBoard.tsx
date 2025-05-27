import React from 'react';
import {
  ComposedChart,
  LineChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const DashBoard: React.FC = () => {
  // Placeholder/mock data
  const barData = [
    { month: 'Jan', revenueA: 1200, revenueB: 800, quantity: 50 },
    { month: 'Feb', revenueA: 1500, revenueB: 700, quantity: 60 },
    // ... up to 12 months ...
  ];

  const userData = [
    { month: 'Jan', users: 120 },
    { month: 'Feb', users: 150 },
    // ... up to 12 months ...
  ];

  const popularStamps = [
    {
      id: 1,
      name: 'Blue Mountain',
      image: 'https://via.placeholder.com/100',
      unitsSold: 320,
    },
    {
      id: 2,
      name: 'Cityscape',
      image: 'https://via.placeholder.com/100',
      unitsSold: 275,
    },
    {
      id: 3,
      name: 'Sunny Beach',
      image: 'https://via.placeholder.com/100',
      unitsSold: 190,
    },
    // ... more stamps
  ];

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Bar Chart Card */}
      <div className="bg-white p-4 rounded-lg shadow-md">
        <h2 className="text-lg font-semibold mb-2">Monthly Sales by Category</h2>
        <ResponsiveContainer width="100%" height={300}>
          <ComposedChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Legend />
            <Bar yAxisId="left" dataKey="revenueA" stackId="a" fill="#8884d8" name="Category A" />
            <Bar yAxisId="left" dataKey="revenueB" stackId="a" fill="#82ca9d" name="Category B" />
            <Line yAxisId="right" type="monotone" dataKey="quantity" stroke="#ffc658" name="Quantity" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Line Chart Card */}
      <div className="bg-white p-4 rounded-lg shadow-md">
        <h2 className="text-lg font-semibold mb-2">Monthly Purchasers</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={userData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="users" stroke="#8884d8" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Popular Stamps Section (full-width) */}
      <div className="bg-white p-4 rounded-lg shadow-md col-span-full">
        <h2 className="text-lg font-semibold mb-4">Popular Stamps</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {popularStamps.map((stamp) => (
            <div key={stamp.id} className="bg-gray-100 p-4 rounded-lg flex flex-col items-center">
              <img src={stamp.image} alt={stamp.name} className="h-24 w-24 object-cover mb-2" />
              <h3 className="font-medium text-center">{stamp.name}</h3>
              <p className="text-sm text-gray-600">{stamp.unitsSold} sold</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashBoard;
