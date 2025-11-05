import React from "react";

const rewards = [
  {
    id: 1,
    title: "₹100 Mobile Recharge",
    description: "Recharge any mobile number with ₹100",
    points: 100,
    tag: "mobile recharge",
    image: "https://i.imgur.com/VhjO0jg.png",
  },
  {
    id: 2,
    title: "₹50 Mobile Recharge",
    description: "Quick recharge for all networks",
    points: 50,
    tag: "mobile recharge",
    image: "https://i.imgur.com/VhjO0jg.png",
  },
  {
    id: 3,
    title: "Zomato Gold Membership - 1 Month",
    description: "Enjoy unlimited benefits at top restaurants",
    points: 1000,
    tag: "coupon",
    image: "https://i.imgur.com/1OqS6M7.png",
  },
];

export default function RedeemRewards() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-2">🎁 Redeem Rewards</h1>
      <p className="text-gray-600 mb-6">
        Use your points to get exciting rewards
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {rewards.map((reward) => (
          <div
            key={reward.id}
            className="bg-white shadow rounded-2xl overflow-hidden"
          >
            <img
              src={reward.image}
              alt={reward.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="font-bold text-lg">{reward.title}</h3>
              <p className="text-gray-600 text-sm">{reward.description}</p>
              <p className="mt-2 text-orange-500 font-bold">
                {reward.points} pts
              </p>
              <button className="bg-gray-200 text-gray-600 rounded-md px-3 py-2 mt-3 w-full">
                Insufficient Points
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
