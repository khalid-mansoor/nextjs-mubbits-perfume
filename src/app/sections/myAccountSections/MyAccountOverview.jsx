"use client";
import Card from "@/app/ui/cards/Card";
import Button from "@/app/ui/buttons/Button";
import { Package, Heart, Star, User } from "lucide-react";
import Image from "next/image";
const MyAccountOverview = ({
  userProfile,
  accountStats,
  recentOrders,
  favoriteProducts,
  getStatusColor,
}) => (
  <div className="space-y-8">
    <Card className="p-8 bg-gradient-to-br from-rose-600 to-pink-600 text-white">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold mb-2">
            Welcome back, {userProfile.firstName}!
          </h2>
          <p className="opacity-90">Discover your next signature scent</p>
        </div>
        <div className="hidden md:block">
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
            <Image
              src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=256&h=256&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGVyc29ufGVufDB8fDB8fHww"
              alt="User Avatar"
              width={80}
              height={80}
              className="rounded-full"
            />
          </div>
        </div>
      </div>
    </Card>
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {accountStats.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <Card key={i} className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div
                className={`w-12 h-12 bg-gradient-to-r ${stat.gradient} rounded-xl flex items-center justify-center`}
              >
                <Icon className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {stat.value}
            </div>
            <div className="text-sm font-medium text-gray-900 mb-1">
              {stat.title}
            </div>
            <div className="text-xs text-gray-600">{stat.subtitle}</div>
          </Card>
        );
      })}
    </div>
    <div className="grid lg:grid-cols-2 gap-8">
      <Card className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Recent Orders</h3>
        <div className="space-y-4">
          {recentOrders.slice(0, 3).map((order, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center">
                  <Package className="w-6 h-6 text-rose-600" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{order.id}</div>
                  <div className="text-sm text-gray-600">
                    {order.items?.length} items • {order.date}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-semibold text-gray-900">{order.total}</div>
                <div
                  className={`text-xs px-2 py-1 rounded-full ${getStatusColor(
                    order.status
                  )}`}
                >
                  {order.status}
                </div>
              </div>
            </div>
          ))}
          <Button variant="outline" className="w-full">
            View All Orders
          </Button>
        </div>
      </Card>
      <Card className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Your Favorites</h3>
        <div className="space-y-4">
          {favoriteProducts.map((product, i) => (
            <div
              key={i}
              className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-xl"
            >
              <div className="w-16 h-16 bg-rose-100 rounded-xl flex items-center justify-center">
                <Heart className="w-8 h-8 text-rose-600" />
              </div>
              <div className="flex-1">
                <div className="font-semibold text-gray-900">
                  {product.name}
                </div>
                <div className="text-sm text-gray-600">
                  <Star className="w-4 h-4 inline text-yellow-400" />{" "}
                  {product.rating}
                </div>
              </div>
              <div className="text-lg font-bold text-gray-900">
                {product.price}
              </div>
            </div>
          ))}
          <Button variant="outline" className="w-full">
            View All Favorites
          </Button>
        </div>
      </Card>
    </div>
  </div>
);
export default MyAccountOverview;
