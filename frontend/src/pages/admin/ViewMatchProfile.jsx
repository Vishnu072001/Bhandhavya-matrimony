// ViewMatchProfile.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";

const API_BASE = "http://54.37.224.29:5000/api";
const RESTORE_KEY = "FINDMATCH_RESTORE_SNAPSHOT";

const ViewMatchProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  // Extract state passed from FindMatch
  const passedSelectedProfile = location.state?.selectedProfile || null;
  const passedMatches = location.state?.matches || [];
  const passedFilters = location.state?.filters || {};
  const passedIndex = location.state?.currentIndex ?? 0;

  const [profile, setProfile] = useState(null);
  const [matches, setMatches] = useState(passedMatches);
  const [currentIndex, setCurrentIndex] = useState(passedIndex);
  const [loading, setLoading] = useState(true);

  // Fetch profile if not present in matches
  const fetchProfile = async (profileId) => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/profiles/${profileId}`);
      const data = await res.json();
      if (res.ok) setProfile(data);
      else alert(data.message || "Profile not found");
    } catch (err) {
      console.error("❌ Error loading profile:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    const adminAuth = localStorage.getItem("adminAuth");
    if (!token || !adminAuth) {
      navigate("/admin/login");
      return;
    }

    if (matches.length > 0 && matches[currentIndex]?._id === id) {
      setProfile(matches[currentIndex]);
      setLoading(false);
      return;
    }

    if (passedSelectedProfile && passedSelectedProfile._id === id) {
      setProfile(passedSelectedProfile);
      setLoading(false);
      return;
    }

    fetchProfile(id);
    // eslint-disable-next-line
  }, [id]);

  const calculateAge = (dob) => {
    if (!dob) return "-";
    const diff = Date.now() - new Date(dob).getTime();
    return Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
  };

  const handleNext = () => {
    if (currentIndex < matches.length - 1) {
      const nextProfile = matches[currentIndex + 1];
      setCurrentIndex(currentIndex + 1);
      navigate(`/admin/view-match/${nextProfile._id}`, {
        state: {
          selectedProfile: passedSelectedProfile,
          matches,
          filters: passedFilters,
          currentIndex: currentIndex + 1,
          from: "/admin/find-match",
        },
      });
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      const prevProfile = matches[currentIndex - 1];
      setCurrentIndex(currentIndex - 1);
      navigate(`/admin/view-match/${prevProfile._id}`, {
        state: {
          selectedProfile: passedSelectedProfile,
          matches,
          filters: passedFilters,
          currentIndex: currentIndex - 1,
          from: "/admin/find-match",
        },
      });
    }
  };

  // BACK: save a snapshot into sessionStorage AND navigate back with location.state.
  // We DO NOT clear state here. We simply save a copy so FindMatch can restore even if router state is lost.
  const handleBack = () => {
    const snapshot = {
      from: "view",
      selectedProfile: passedSelectedProfile,
      matches,
      filters: passedFilters,
      timestamp: Date.now(),
    };

    try {
      sessionStorage.setItem(RESTORE_KEY, JSON.stringify(snapshot));
    } catch (e) {
      // ignore quota errors
      console.warn("Could not save restore snapshot", e);
    }

    navigate("/admin/find-match", {
      state: {
        from: "/admin/view-match",
        selectedProfile: passedSelectedProfile,
        matches,
        filters: passedFilters,
      },
    });
  };

  if (loading)
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        Loading...
      </div>
    );

  if (!profile)
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        Profile not found
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6">
      <div className="max-w-5xl mx-auto bg-gray-800 rounded-lg shadow-lg p-6">
        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-orange-500">
            {profile.name || "Profile"}
          </h1>
          <button
            onClick={handleBack}
            className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded"
          >
            ↩️ Back
          </button>
        </div>

        {/* PHOTOS */}
        {profile.photos?.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-6">
            {profile.photos.map((photo, idx) => (
              <img
                key={idx}
                src={photo}
                className="rounded-lg w-full h-48 object-cover border border-gray-700"
                alt="profile-pic"
              />
            ))}
          </div>
        )}

        {/* DETAILS */}
        <div className="grid grid-cols-2 gap-4 text-sm sm:text-base">
          <p><strong>Name:</strong> {profile.name}</p>
          <p><strong>Gender:</strong> {profile.gender}</p>
          <p><strong>Age:</strong> {calculateAge(profile.dob)}</p>
          <p><strong>DOB:</strong> {profile.dob?.split("T")[0]}</p>
          <p><strong>Time:</strong> {profile.time || "-"}</p>
          <p><strong>Place:</strong> {profile.place || "-"}</p>
          <p><strong>Height:</strong> {profile.height || "-"}</p>
          <p><strong>Marital Status:</strong> {profile.maritalStatus || "-"}</p>
          <p><strong>Qualification:</strong> {profile.qualification || "-"}</p>
          <p><strong>Job:</strong> {profile.job || "-"}</p>
          <p><strong>Working:</strong> {profile.working || "-"}</p>
          <p><strong>Income:</strong> {profile.annualIncome || "-"}</p>
          <p><strong>Father:</strong> {profile.father || "-"}</p>
          <p><strong>Mother:</strong> {profile.mother || "-"}</p>
          <p><strong>Brothers:</strong> {profile.brothers || "-"}</p>
          <p><strong>Sisters:</strong> {profile.sisters || "-"}</p>
          <p><strong>Family Type:</strong> {profile.familyType || "-"}</p>
          <p><strong>Rashi:</strong> {profile.rashi || "-"}</p>
          <p><strong>Nakshatra:</strong> {profile.nakshatra || "-"}</p>
          <p><strong>Contact:</strong> {profile.contactNumber || "-"}</p>
          <p><strong>Alternate:</strong> {profile.alternativeNumber || "-"}</p>
          <p className="col-span-2"><strong>Address:</strong> {profile.address || "-"}</p>
        </div>

        {/* BIODATA */}
        {profile.bioData && (
          <div className="mt-6">
            <a
              href={profile.bioData}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded inline-block"
            >
              📄 View BioData
            </a>
          </div>
        )}

        {/* NEXT/PREV */}
        {matches.length > 1 && (
          <div className="mt-8 flex justify-between">
            <button
              onClick={handlePrevious}
              disabled={currentIndex === 0}
              className={`px-4 py-2 rounded ${
                currentIndex === 0
                  ? "bg-gray-600 cursor-not-allowed"
                  : "bg-orange-600 hover:bg-orange-700"
              } text-white`}
            >
              ⬅ Previous
            </button>

            <button
              onClick={handleNext}
              disabled={currentIndex === matches.length - 1}
              className={`px-4 py-2 rounded ${
                currentIndex === matches.length - 1
                  ? "bg-gray-600 cursor-not-allowed"
                  : "bg-orange-600 hover:bg-orange-700"
              } text-white`}
            >
              Next ➡
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewMatchProfile;
