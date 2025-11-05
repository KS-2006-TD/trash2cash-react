import React from "react";
import { FaLeaf, FaTrophy, FaGift, FaChartLine } from "react-icons/fa";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white p-8">
      <h1 className="text-4xl font-extrabold text-center mb-2">
        Welcome back, <span className="text-green-600">Bharath!</span> 👋
      </h1>
      <p className="text-center text-gray-600 mb-10">
        Your impact is growing every day. Keep it up!
      </p>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        <div className="bg-yellow-400 text-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-lg font-semibold">Wallet Balance</h2>
          <p className="text-3xl font-bold mt-2">0 points</p>
        </div>

        <div className="bg-green-400 text-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-lg font-semibold">Plastic Collected</h2>
          <p className="text-3xl font-bold mt-2">0.0 kg</p>
        </div>

        <div className="bg-sky-400 text-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-lg font-semibold">CO₂ Saved</h2>
          <p className="text-3xl font-bold mt-2">0.0 kg</p>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-yellow-100 p-6 rounded-2xl shadow-md hover:shadow-xl transition">
          <FaGift className="text-yellow-500 text-3xl mb-3" />
          <h3 className="text-xl font-semibold text-yellow-800">Redeem Rewards</h3>
          <p className="text-gray-600">Exciting offers waiting for you</p>
        </div>

        <div className="bg-pink-100 p-6 rounded-2xl shadow-md hover:shadow-xl transition">
          <FaTrophy className="text-pink-500 text-3xl mb-3" />
          <h3 className="text-xl font-semibold text-pink-800">Leaderboard</h3>
          <p className="text-gray-600">Compete with top contributors</p>
        </div>

        <div className="bg-green-100 p-6 rounded-2xl shadow-md hover:shadow-xl transition">
          <FaChartLine className="text-green-600 text-3xl mb-3" />
          <h3 className="text-xl font-semibold text-green-800">Global Impact</h3>
          <p className="text-gray-600">See community achievements</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
