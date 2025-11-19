import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const ProfileDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch(`http://54.37.224.29:5000/api/profiles/${id}`);
        const data = await res.json();
        if (res.ok) setProfile(data);
        else alert("Profile not found");
      } catch (err) {
        console.error("Error loading profile:", err);
        alert("Error loading profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [id]);

  const calculateAge = (dob) => {
    if (!dob) return "-";
    const diff = Date.now() - new Date(dob).getTime();
    return Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Loading profile...
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Profile not found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6 relative">
        {/* 🔙 Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 right-4 text-sm bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded"
        >
          ← Back
        </button>

        {/* Header Section */}
        <div className="flex flex-col md:flex-row gap-6">
          {/* Profile Photo */}
          <div className="flex-shrink-0">
            {profile.photos?.length > 0 ? (
              <img
                src={`http://54.37.224.29:5000/uploads/profiles/${profile.photos[0]}`}
                alt={profile.name}
                className="w-48 h-48 object-cover rounded-lg border"
              />
            ) : (
              <div className="w-48 h-48 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500">
                No Photo
              </div>
            )}
          </div>

          {/* Basic Info */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-800">
              {profile.name}
            </h2>
            <p className="text-gray-600">
              {profile.gender} • {calculateAge(profile.dob)} yrs
            </p>
            <p className="text-gray-600">
              {profile.maritalStatus || "Unmarried"}
            </p>
            <p className="text-gray-600">
              {profile.height || "-"} cm • {profile.job || "-"}
            </p>
            <p className="text-gray-600">{profile.qualification || "-"}</p>
            <p className="text-gray-600">{profile.place || "-"}</p>
          </div>
        </div>

        {/* Divider */}
        <hr className="my-6" />

        {/* Bio / About Section */}
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            About / Description
          </h3>
          <p className="text-gray-700 leading-relaxed whitespace-pre-line">
            {profile.about ||
              "No additional information provided for this profile."}
          </p>
        </div>

        {/* More Photos Section */}
        {profile.photos?.length > 1 && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              More Photos
            </h3>
            <div className="flex gap-3 flex-wrap">
              {profile.photos.slice(1).map((photo, idx) => (
                <img
                  key={idx}
                  src={`http://54.37.224.29:5000/uploads/profiles/${photo}`}
                  alt={`${profile.name}-${idx}`}
                  className="w-32 h-32 object-cover rounded-lg border"
                />
              ))}
            </div>
          </div>
        )}

        {/* Biodata File Section */}
        {profile.bioData && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              Biodata File
            </h3>
            <a
              href={`http://54.37.224.29:5000/uploads/profiles/${profile.bioData}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              View / Download Biodata
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileDetails;
