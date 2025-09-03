"use client";
import MyAccountAddresses from "@/app/sections/myAccountSections/MyAccountAddresses";
import MyAccountNotifications from "@/app/sections/myAccountSections/MyAccountNotifications";
import MyAccountOrder from "@/app/sections/myAccountSections/MyAccountOrder";
import MyAccountOverview from "@/app/sections/myAccountSections/MyAccountOverview";
import MyAccountPayment from "@/app/sections/myAccountSections/MyAccountPayment";
import MyAccountProfile from "@/app/sections/myAccountSections/MyAccountProfile";
import MyAccountSecurity from "@/app/sections/myAccountSections/MyAccountSecurity";
import MyAccountSidebar from "@/app/sections/myAccountSections/MyAccountSidebar";
import MyAccountWishlist from "@/app/sections/myAccountSections/MyAccountWishlist";
import { accountStats, favoriteProducts, recentOrders, sidebarItems } from "@/data";
import { useState } from "react";
const Page = () => {
    const [isEditing, setIsEditing] = useState(false);
    const [isSaved, setIsSaved] = useState(false);
    const [activeTab, setActiveTab] = useState('overview');
    const [showPassword, setShowPassword] = useState(false);
    const handleProfileUpdate = (field, value) => {
        setUserProfile((prev) => ({ ...prev, [field]: value }));
    };
    const handleSaveProfile = () => {
        setIsSaved(true);
        setIsEditing(false);
        setTimeout(() => setIsSaved(false), 3000);
    };
    const [userProfile, setUserProfile] = useState({
        firstName: 'John',
        lastName: 'Johnson',
        email: 'john.johnson@email.com',
        phone: '+1 (555) 123-4567',
        dateOfBirth: '1992-05-15',
        gender: 'female'
    });
    const [addresses, setAddresses] = useState([
        {
            id: 1,
            type: 'home',
            name: 'Home Address',
            street: '123 Luxury Lane',
            city: 'Beverly Hills',
            state: 'CA',
            zip: '90210',
            country: 'United States',
            isDefault: true
        }
    ]);
    const getStatusColor = (status) => {
        switch (status) {
            case "Shipped":
                return "text-blue-600 bg-blue-50";
            case "Processing":
                return "text-amber-600 bg-amber-50";
            case "Delivered":
                return "text-green-600 bg-green-50";
            case "Cancelled":
                return "text-red-600 bg-red-50";
            default:
                return "text-gray-600 bg-gray-50";
        }
    };
    const renderContent = () => {
        switch (activeTab) {
            case "overview":
                return (
                    <MyAccountOverview
                        userProfile={userProfile}
                        accountStats={accountStats}
                        recentOrders={recentOrders}
                        favoriteProducts={favoriteProducts}
                        getStatusColor={getStatusColor}
                    />
                );
            case "profile":
                return (
                    <MyAccountProfile
                        userProfile={userProfile}
                        setUserProfile={setUserProfile}
                        isEditing={isEditing}
                        setIsEditing={setIsEditing}
                        handleProfileUpdate={handleProfileUpdate}
                        isSaved={isSaved}
                        handleSaveProfile={handleSaveProfile}
                    />
                );
            case "orders":
                return <MyAccountOrder recentOrders={recentOrders} getStatusColor={getStatusColor} />;
            case "security":
                return <MyAccountSecurity showPassword={showPassword} setShowPassword={setShowPassword} />;
            case 'wishlist': return <MyAccountWishlist />
            case 'notifications': return <MyAccountNotifications />
            case 'payment': return <MyAccountPayment />
            case 'addresses': return <MyAccountAddresses />
            default:
                return (
                    <MyAccountOverview
                        userProfile={userProfile}
                        accountStats={accountStats}
                        recentOrders={recentOrders}
                        favoriteProducts={favoriteProducts}
                        getStatusColor={getStatusColor}
                    />
                );
        }
    };
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid lg:grid-cols-4 gap-8">
                    <MyAccountSidebar
                        sidebarItems={sidebarItems}
                        activeTab={activeTab}
                        setActiveTab={setActiveTab}
                        userProfile={userProfile}
                    />
                    <div className="lg:col-span-3">{renderContent()}</div>
                </div>
            </div>
        </div>
    );
};
export default Page;
