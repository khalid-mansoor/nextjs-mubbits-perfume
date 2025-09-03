"use client";
import { CreditCard, Delete } from "lucide-react";
const MyAccountPayment = () => {
  const paymentMethods = [
    { id: 1, type: "Visa", last4: "1234", expiry: "08/27" },
    { id: 2, type: "Mastercard", last4: "9876", expiry: "05/26" },
  ];
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold flex items-center gap-2">
        <CreditCard className="w-5 h-5 text-rose-500" /> Payment Methods
      </h2>
      <div className="space-y-4">
        {paymentMethods.map((card) => (
          <div
            key={card.id}
            className="flex justify-between items-center p-4 border rounded-xl"
          >
            <div>
              <p className="font-medium">
                {card.type} ending in {card.last4}
              </p>
              <p className="text-sm text-gray-500">Expires {card.expiry}</p>
            </div>
            <button className="text-red-500 hover:underline">
              <Delete />
            </button>
          </div>
        ))}
      </div>
      <button className="mt-4 rounded-lg bg-rose-500 text-white px-4 py-2 hover:bg-rose-600">
        + Add New Card
      </button>
    </div>
  );
};
export default MyAccountPayment;
