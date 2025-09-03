"use client";
import Button from "@/app/ui/buttons/Button";
import Card from "@/app/ui/cards/Card";
import { Eye, Package, Truck } from "lucide-react";
const MyAccountOrder = ({ recentOrders, getStatusColor }) => {
  return (
    <Card className="p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-8">Order History</h2>
      <div className="space-y-4">
        {recentOrders.map((order, index) => (
          <div key={index} className="border border-gray-200 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center">
                  <Package className="w-6 h-6 text-rose-600" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">{order.id}</div>
                  <div className="text-sm text-gray-600">
                    Ordered on {order.date}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-gray-900">
                  {order.total}
                </div>
                <div
                  className={`text-sm px-3 py-1 rounded-full ${getStatusColor(
                    order.status
                  )}`}
                >
                  {order.status}
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <div className="text-sm text-gray-600">
                {order.items?.length} items
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" icon={Eye}>
                  View Details
                </Button>
                <Button variant="outline" size="sm" icon={Truck}>
                  Track Order
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};
export default MyAccountOrder;
