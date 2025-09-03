"use client";
import Card from "@/app/ui/cards/Card";
import Image from "next/image";
const MyAccountSidebar = ({
  sidebarItems,
  activeTab,
  setActiveTab,
  userProfile,
}) => {
  return (
    <Card className="p-6">
      <div className="text-center mb-6">
        <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Image
            src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=256&h=256&auto=format&fit=crop&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGVyc29ufGVufDB8fDB8fHww"
            alt="User Avatar"
            width={80}
            height={80}
            className="rounded-full"
          />
          <span className="text-white font-bold text-2xl">
            {userProfile.firstName[0]}
          </span>
        </div>
        <h3 className="text-lg font-bold text-gray-900">
          {userProfile.firstName} {userProfile.lastName}
        </h3>
        <p className="text-sm text-gray-600">Gold Member</p>
      </div>
      <nav className="space-y-1">
        {sidebarItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left transition-all duration-200 ${
                activeTab === item.id
                  ? "bg-rose-600 text-white"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              }`}
            >
              <IconComponent className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </Card>
  );
};
export default MyAccountSidebar;
