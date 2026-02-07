import React, { useEffect, useState } from 'react';
import { userAPI } from '../services/api';
import useAuthStore from '../store/authStore';
import { FiEdit2, FiSave } from 'react-icons/fi';

const Profile = () => {
  const { user, setUser } = useAuthStore();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await userAPI.getProfile();
      setProfile(response.data.user);
      setFormData(response.data.user);
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveProfile = async () => {
    try {
      const response = await userAPI.updateProfile({
        name: formData.name,
        phone: formData.phone,
        address: formData.address
      });
      setProfile(response.data.user);
      setUser(response.data.user);
      setEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  if (!profile) {
    return <div className="text-center py-12">Profile not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">👤 My Profile</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="w-20 h-20 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-3xl">
                {profile.name?.charAt(0) || '?'}
              </div>
              <h2 className="text-2xl font-bold">{profile.name}</h2>
              <p className="text-gray-600">{profile.email}</p>
              <p className="text-gray-600 mt-2">{profile.phone}</p>
            </div>
          </div>

          {/* Details Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Personal Information</h2>
                <button
                  onClick={() => setEditing(!editing)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  {editing ? <FiSave /> : <FiEdit2 />}
                  {editing ? 'Save' : 'Edit'}
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name || ''}
                    onChange={handleInputChange}
                    disabled={!editing}
                    className="w-full px-4 py-2 border rounded-lg disabled:bg-gray-50"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email || ''}
                    disabled
                    className="w-full px-4 py-2 border rounded-lg bg-gray-50"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone || ''}
                    onChange={handleInputChange}
                    disabled={!editing}
                    className="w-full px-4 py-2 border rounded-lg disabled:bg-gray-50"
                  />
                </div>

                {/* Address */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Street</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address?.street || ''}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      address: { ...prev.address, street: e.target.value }
                    }))}
                    disabled={!editing}
                    className="w-full px-4 py-2 border rounded-lg disabled:bg-gray-50"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">City</label>
                    <input
                      type="text"
                      value={formData.address?.city || ''}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        address: { ...prev.address, city: e.target.value }
                      }))}
                      disabled={!editing}
                      className="w-full px-4 py-2 border rounded-lg disabled:bg-gray-50"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Zip Code</label>
                    <input
                      type="text"
                      value={formData.address?.zipCode || ''}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        address: { ...prev.address, zipCode: e.target.value }
                      }))}
                      disabled={!editing}
                      className="w-full px-4 py-2 border rounded-lg disabled:bg-gray-50"
                    />
                  </div>
                </div>

                {editing && (
                  <button
                    onClick={handleSaveProfile}
                    className="w-full bg-green-600 text-white py-2 rounded-lg font-bold hover:bg-green-700 mt-4"
                  >
                    Save Changes
                  </button>
                )}
              </div>
            </div>

            {/* Preferences */}
            <div className="bg-white rounded-lg shadow p-6 mt-6">
              <h3 className="text-xl font-bold mb-4">Preferences</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-gray-700 font-semibold">Dietary Restrictions:</label>
                  <p className="text-gray-600">
                    {profile.preferences?.dietaryRestrictions?.join(', ') || 'None'}
                  </p>
                </div>
                <div>
                  <label className="text-gray-700 font-semibold">Allergies:</label>
                  <p className="text-gray-600">
                    {profile.preferences?.allergies?.join(', ') || 'None'}
                  </p>
                </div>
                <div>
                  <label className="text-gray-700 font-semibold">Preferred Cuisines:</label>
                  <p className="text-gray-600">
                    {profile.preferences?.cuisines?.join(', ') || 'None'}
                  </p>
                </div>
              </div>
            </div>

            {/* Health Info */}
            {profile.healthInfo && (
              <div className="bg-white rounded-lg shadow p-6 mt-6">
                <h3 className="text-xl font-bold mb-4">Health Information</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-gray-700 font-semibold">Health Conditions:</label>
                    <p className="text-gray-600">
                      {profile.healthInfo.conditions?.join(', ') || 'None'}
                    </p>
                  </div>
                  <div>
                    <label className="text-gray-700 font-semibold">Current Medications:</label>
                    <p className="text-gray-600">
                      {profile.healthInfo.medications?.join(', ') || 'None'}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
