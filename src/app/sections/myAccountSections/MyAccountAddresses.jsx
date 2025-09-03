"use client";
import { MapPin } from "lucide-react";
const MyAccountAddresses = () => {
  const addresses = [
    { id: 1, label: "Home", address: "123 Main St, Los Angeles, CA 90001" },
    {
      id: 2,
      label: "Office",
      address: "456 Business Rd, San Francisco, CA 94105",
    },
  ];
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold flex items-center gap-2">
        <MapPin className="w-5 h-5 text-rose-500" /> Saved Addresses
      </h2>
      <div className="space-y-4">
        {addresses.map((addr) => (
          <div
            key={addr.id}
            className="p-4 border rounded-xl flex justify-between items-center"
          >
            <div>
              <p className="font-medium">{addr.label}</p>
              <p className="text-sm text-gray-500">{addr.address}</p>
            </div>
            <button className="text-rose-500 hover:underline">Edit</button>
          </div>
        ))}
      </div>
      <button className="mt-4 rounded-lg bg-rose-500 text-white px-4 py-2 hover:bg-rose-600">
        + Add New Address
      </button>
    </div>
  );
};
export default MyAccountAddresses;
