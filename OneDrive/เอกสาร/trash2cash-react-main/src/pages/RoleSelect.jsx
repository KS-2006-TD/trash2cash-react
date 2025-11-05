import React from "react";
import { useNavigate } from "react-router-dom";
import { FaUserAlt, FaShieldAlt, FaCheckCircle } from "react-icons/fa";

const RoleSelect = () => {
  const navigate = useNavigate();

  const handleCitizenClick = () => {
    navigate("/dashboard"); // ✅ Go to Dashboard
  };

  const handleWorkerClick = () => {
    alert("Municipal worker page coming soon!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex flex-col items-center justify-center">
      <div className="flex flex-col items-center mb-10">
        <div className="bg-green-500 text-white p-4 rounded-2xl text-4xl">
          <FaUserAlt />
        </div>
        <h1 className="text-4xl font-bold mt-4">
          Welcome to <span className="text-green-600">Trash2Cash</span>
        </h1>
        <p className="text-slate-600 mt-2 text-center">
          Choose your role to get started and make an environmental impact
        </p>
      </div>

      <div className="flex gap-10">
        {/* Citizen Card */}
        <div
          className="bg-green-100 p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform cursor-pointer"
          onClick={handleCitizenClick}
        >
          <div className="flex items-center gap-3 mb-3">
            <FaUserAlt className="text-green-600 text-2xl" />
            <h2 className="text-2xl font-bold">Citizen</h2>
          </div>
          <p className="text-slate-600 mb-4">
            Submit waste collections and earn rewards
          </p>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <FaCheckCircle className="text-green-500" /> Upload waste photos
            </li>
            <li className="flex items-center gap-2">
              <FaCheckCircle className="text-green-500" /> Earn points for verified collections
            </li>
            <li className="flex items-center gap-2">
              <FaCheckCircle className="text-green-500" /> Track your environmental impact
            </li>
            <li className="flex items-center gap-2">
              <FaCheckCircle className="text-green-500" /> Compete on leaderboard
            </li>
          </ul>
        </div>

        {/* Municipal Worker Card */}
        <div
          className="bg-purple-100 p-6 rounded-2xl shadow-lg hover:scale-105 transition-transform cursor-pointer"
          onClick={handleWorkerClick}
        >
          <div className="flex items-center gap-3 mb-3">
            <FaShieldAlt className="text-purple-600 text-2xl" />
            <h2 className="text-2xl font-bold">Municipal Worker</h2>
          </div>
          <p className="text-slate-600 mb-4">
            Verify waste collections and award points
          </p>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <FaCheckCircle className="text-purple-500" /> Review citizen submissions
            </li>
            <li className="flex items-center gap-2">
              <FaCheckCircle className="text-purple-500" /> Verify weight and type
            </li>
            <li className="flex items-center gap-2">
              <FaCheckCircle className="text-purple-500" /> Award or reject points
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default RoleSelect;
