import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "../../AuthContext/AuthContext";
import EditProfile from "./EditProfile";
import Modal from "../Pages/GeneralAnnouncementComponents.jsx/Modal";


const UserProfile = () => {
  const { user } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isEdit, setIsEdit] = useState(false);

  if (!user) return <p className="text-gray-500">Please log in to view profile</p>;

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await axios.get(
          `https://titusukpono.pythonanywhere.com/user/me`,
          {
            headers: {
              Authorization: `Token ${user.token}`,
            },
          }
        );
        setProfile(response.data);
        console.log(response.data, "user maeee")
      } catch (error) {
        console.error("Error fetching profile:", error);
        setError("Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user]);

  if (loading) {
    return (
      <div className="flex items-center gap-3 animate-pulse">
        <div className="w-10 h-10 rounded-full bg-gray-300"></div>
        <div className="space-y-2">
          <div className="h-4 bg-gray-300 rounded w-20"></div>
          <div className="h-3 bg-gray-200 rounded w-16"></div>
        </div>
      </div>
    );
  }


  if (error) {
    return (
      <div className="flex items-center gap-3 text-red-500">
        <div>{error}</div>
      </div>
    );
  }

  return (
    <>
      <div className="flex items-center gap-3">
        <img
          src={profile?.avatar || "https://via.placeholder.com/40"}
          alt={`${profile?.fullname || user.username}'s avatar`}
          className="w-10 h-10 rounded-full object-cover border border-gray-300 max-md:w-8 max-md:h-8 cursor-pointer"
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/40";
          }}
          onClick={() => setIsEdit(true)}
        />
        <div className="min-w-0">
          <p className="font-semibold truncate  max-md:text-xs">
            {profile?.fullname || user.username}
          </p>
          <p className="text-gray-500 text-sm truncate">@{user.username || profile?.username}</p>
        </div>
      </div>

      <Modal isOpen={isEdit} onClose={() => setIsEdit(false)}>
        <EditProfile profile={profile} onClose={() => setIsEdit(false)} />
      </Modal>
    </>
  );
};

export default UserProfile;