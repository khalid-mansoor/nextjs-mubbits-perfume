"use client";
import Card from "@/app/ui/cards/Card";
import FormInput from "@/app/ui/inputs/FormInput";
import Button from "@/app/ui/buttons/Button";
import { Calendar, Edit, Mail, Phone, Save, User } from "lucide-react";
const MyAccountProfile = ({
  userProfile,
  isEditing,
  setIsEditing,
  handleProfileUpdate,
  isSaved,
  handleSaveProfile,
}) => {
  return (
    <Card className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Profile Settings
          </h2>
          <p className="text-gray-600">Manage your personal information</p>
        </div>
        <div className="flex space-x-3">
          {isEditing ? (
            <>
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                Cancel
              </Button>
              <Button onClick={handleSaveProfile} icon={Save}>
                Save Changes
              </Button>
            </>
          ) : (
            <Button onClick={() => setIsEditing(true)} icon={Edit}>
              Edit Profile
            </Button>
          )}
        </div>
      </div>
      {isSaved && (
        <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-xl flex items-center space-x-2">
          <Save className="w-5 h-5" />
          <span>Profile updated successfully!</span>
        </div>
      )}
      <div className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <FormInput
            label="First Name"
            value={userProfile.firstName}
            onChange={(e) => handleProfileUpdate("firstName", e.target.value)}
            disabled={!isEditing}
            icon={User}
          />
          <FormInput
            label="Last Name"
            value={userProfile.lastName}
            onChange={(e) => handleProfileUpdate("lastName", e.target.value)}
            disabled={!isEditing}
            icon={User}
          />
        </div>
        <FormInput
          label="Email Address"
          type="email"
          value={userProfile.email}
          onChange={(e) => handleProfileUpdate("email", e.target.value)}
          disabled={!isEditing}
          icon={Mail}
        />
        <div className="grid md:grid-cols-2 gap-6">
          <FormInput
            label="Phone Number"
            type="tel"
            value={userProfile.phone}
            onChange={(e) => handleProfileUpdate("phone", e.target.value)}
            disabled={!isEditing}
            icon={Phone}
          />
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-900">
              Gender
            </label>
            <select
              value={userProfile.gender}
              onChange={(e) => handleProfileUpdate("gender", e.target.value)}
              disabled={!isEditing}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-200 disabled:bg-gray-100"
            >
              <option value="female">Female</option>
              <option value="male">Male</option>
              <option value="other">Other</option>
              <option value="prefer-not-to-say">Prefer not to say</option>
            </select>
          </div>
        </div>
        <FormInput
          label="Date of Birth"
          type="date"
          value={userProfile.dateOfBirth}
          onChange={(e) => handleProfileUpdate("dateOfBirth", e.target.value)}
          disabled={!isEditing}
          icon={Calendar}
        />
      </div>
    </Card>
  );
};
export default MyAccountProfile;
