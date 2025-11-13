import React, { useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { AuthContext } from '../../AuthContext/AuthContext';

const EditProfile = ({ onClose }) => {
  const { user, setUser } = useContext(AuthContext);

  const [fullname, setFullname] = useState("");
  const [username, setUsername] = useState("");
  const [avatar, setAvatar] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch current profile on component mount
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(
          "https://titusukpono.pythonanywhere.com/user/me",
          {
            headers: { Authorization: `Token ${user.token}` },
          }
        );

        setFullname(res.data.fullname || "");
        setUsername(res.data.username || "");
        setLoading(false);
      } catch (error) {
        console.error("Error fetching profile:", error);
        alert("Failed to load profile data");
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user.token]);

  const setProfile = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("fullname", fullname);
    formData.append("username", username);
    if (avatar) formData.append("avatar", avatar);

    try {
      await axios.patch(
        "https://titusukpono.pythonanywhere.com/user/me",
        formData,
        {
          headers: {
            Authorization: `Token ${user.token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Profile updated successfully");
      setUser({ ...user, fullname, username });
      onClose();
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Failed to update profile");
    }
  };

  if (loading) return <p className="text-center py-6">Loading...</p>;

  return (
    <form onSubmit={setProfile} className="space-y-3">
      <h1 className="text-xl font-semibold mb-2">Edit Profile</h1>

      <input
        type="text"
        value={fullname}
        onChange={(e) => setFullname(e.target.value)}
        className="w-full border p-2 rounded"
        placeholder="Full Name"
      />

      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="w-full border p-2 rounded"
        placeholder="Username"
      />

      <input
        type="file"
        onChange={(e) => setAvatar(e.target.files[0])}
        className="w-full"
      />

      <button
        type="submit"
        className="w-full bg-blue-600 text-white p-2 rounded"
      >
        Save Changes
      </button>
    </form>
  );
};

export default EditProfile;
