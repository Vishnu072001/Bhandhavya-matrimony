import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const FindMatch = () => {
  const [profiles, setProfiles] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [filters, setFilters] = useState({
    gender: "",
    minAge: "",
    maxAge: "",
    qualification: "",
    profession: "",
    minHeight: "",
    maxHeight: "",
  });
  const [matches, setMatches] = useState([]);
  const navigate = useNavigate();

  // 🔹 Load all profiles
  const loadProfiles = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/profiles");
      const data = await res.json();
      setProfiles(data);
    } catch (err) {
      console.error("Error loading profiles:", err);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    const adminAuth = localStorage.getItem("adminAuth");
    if (!token || !adminAuth) {
      navigate("/admin/login");
      return;
    }
    loadProfiles();
  }, []);

  // 🔹 Helper: calculate age
  const calculateAge = (dob) => {
    if (!dob) return null;
    const diff = Date.now() - new Date(dob).getTime();
    return Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
  };

  // 🔹 Normalize height
  const normalizeHeight = (value) => {
    if (!value) return null;
    const parsed = parseFloat(value.toString().replace(/[^0-9.]/g, ""));
    return isNaN(parsed) ? null : parsed;
  };

  // 🔹 Select profile
  const handleSelectProfile = (profile) => {
    setSelectedProfile(profile);

    const baseAge = calculateAge(profile.dob);
    const oppositeGender =
      profile.gender?.toLowerCase() === "male" ? "female" : "male";
    const heightValue = normalizeHeight(profile.height);

    setFilters({
      gender: oppositeGender,
      minAge: baseAge ? baseAge - 3 : "",
      maxAge: baseAge ? baseAge + 3 : "",
      qualification: profile.qualification || "",
      profession: profile.job || "",
      minHeight: heightValue ? heightValue - 5 : "",
      maxHeight: heightValue ? heightValue + 5 : "",
    });
  };

  // 🔹 Find Matches from Backend (with score)
  const findMatches = async () => {
    if (!selectedProfile) {
      alert("Please select a profile first.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/find-match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profileId: selectedProfile._id,
          filters,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setMatches(data.matches || []);
      } else {
        alert(data.message || "Error fetching matches");
      }
    } catch (err) {
      console.error("Error fetching matches:", err);
      alert("Failed to fetch matches");
    }
  };

  // 🔹 Search filter
  const filteredProfiles = profiles.filter((p) =>
    p.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 🔹 Handle filter changes
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            🔍 Find Matching Profiles
          </h1>
          <button
            onClick={() => navigate("/admin/dashboard")}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
          >
            Back
          </button>
        </div>

        {/* Main Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* LEFT PANEL */}
          <div className="bg-white rounded-lg shadow p-4">
            <h2 className="font-semibold text-gray-700 mb-3">
              Search & Select Profile
            </h2>

            <input
              type="text"
              placeholder="Search by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full p-2 border rounded mb-4"
            />

            <div className="max-h-60 overflow-y-auto border rounded p-2 bg-gray-50">
              {filteredProfiles.length === 0 ? (
                <p className="text-gray-500 text-sm text-center">
                  No profiles found.
                </p>
              ) : (
                filteredProfiles.map((p) => (
                  <div
                    key={p._id}
                    onClick={() => handleSelectProfile(p)}
                    className={`p-2 cursor-pointer rounded mb-2 ${
                      selectedProfile?._id === p._id
                        ? "bg-orange-100 border border-orange-400"
                        : "hover:bg-gray-100"
                    }`}
                  >
                    <p className="font-semibold text-gray-800">{p.name}</p>
                    <p className="text-sm text-gray-600">
                      {p.gender} • {calculateAge(p.dob) || "-"} yrs
                    </p>
                    <p className="text-sm text-gray-500">
                      {p.job || "-"} • {p.height || "-"} cm
                    </p>
                  </div>
                ))
              )}
            </div>

            {/* Selected Profile Preview */}
            {selectedProfile && (
              <div className="mt-4 p-3 border rounded-lg bg-gray-50">
                <h3 className="font-semibold text-gray-700 mb-2">
                  Selected Profile
                </h3>
                <div className="flex items-center gap-3">
                  {selectedProfile.photos?.length > 0 && (
                    <img
                      src={`http://localhost:5000/uploads/profiles/${selectedProfile.photos[0]}`}
                      alt={selectedProfile.name}
                      className="w-16 h-16 rounded-lg object-cover border"
                    />
                  )}
                  <div>
                    <p className="font-semibold text-gray-800">
                      {selectedProfile.name}
                    </p>
                    <p className="text-sm text-gray-600">
                      {selectedProfile.gender} •{" "}
                      {calculateAge(selectedProfile.dob) || "-"} yrs
                    </p>
                    <p className="text-sm text-gray-500">
                      {selectedProfile.job || "-"} •{" "}
                      {selectedProfile.height || "-"} cm
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT PANEL — INPUT FILTERS */}
          <div className="bg-white rounded-lg shadow p-4">
            <h2 className="font-semibold text-gray-700 mb-3">Match Criteria</h2>

            <div className="space-y-4">
              {/* Gender */}
              <div>
                <label className="block text-gray-600 text-sm mb-1">
                  Gender
                </label>
                <select
                  name="gender"
                  value={filters.gender}
                  onChange={handleFilterChange}
                  className="w-full p-2 border rounded"
                >
                  <option value="">Any</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Age Range */}
              <div>
                <label className="block text-gray-600 text-sm mb-1">
                  Age Range
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    name="minAge"
                    value={filters.minAge}
                    onChange={handleFilterChange}
                    placeholder="Min Age"
                    className="w-1/2 p-2 border rounded"
                  />
                  <input
                    type="number"
                    name="maxAge"
                    value={filters.maxAge}
                    onChange={handleFilterChange}
                    placeholder="Max Age"
                    className="w-1/2 p-2 border rounded"
                  />
                </div>
              </div>

              {/* Height Range */}
              <div>
                <label className="block text-gray-600 text-sm mb-1">
                  Height Range (cm)
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    name="minHeight"
                    value={filters.minHeight}
                    onChange={handleFilterChange}
                    placeholder="Min Height"
                    className="w-1/2 p-2 border rounded"
                  />
                  <input
                    type="number"
                    name="maxHeight"
                    value={filters.maxHeight}
                    onChange={handleFilterChange}
                    placeholder="Max Height"
                    className="w-1/2 p-2 border rounded"
                  />
                </div>
              </div>

              {/* Qualification */}
              <div>
                <label className="block text-gray-600 text-sm mb-1">
                  Qualification
                </label>
                <input
                  type="text"
                  name="qualification"
                  value={filters.qualification}
                  onChange={handleFilterChange}
                  placeholder="e.g. B.E., M.Sc."
                  className="w-full p-2 border rounded"
                />
              </div>

              {/* Profession */}
              <div>
                <label className="block text-gray-600 text-sm mb-1">
                  Profession
                </label>
                <input
                  type="text"
                  name="profession"
                  value={filters.profession}
                  onChange={handleFilterChange}
                  placeholder="e.g. Engineer, Doctor"
                  className="w-full p-2 border rounded"
                />
              </div>

              <button
                onClick={findMatches}
                className="w-full mt-4 bg-orange-600 text-white py-2 rounded hover:bg-orange-700"
              >
                Find Matches
              </button>
            </div>
          </div>
        </div>

        {/* MATCH RESULTS */}
        <div className="bg-white rounded-lg shadow p-4">
          <h2 className="font-semibold text-gray-700 mb-4">
            Match Results ({matches.length})
          </h2>

          {matches.length === 0 ? (
            <p className="text-gray-500 text-center py-4">
              No matches found. Try adjusting filters.
            </p>
          ) : (
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {matches.map((match) => {
                const percentage = Math.min(
                  Math.round((match.score / 100) * 100),
                  100
                );
                const getColor = () => {
                  if (percentage >= 80) return "bg-green-500";
                  if (percentage >= 60) return "bg-yellow-500";
                  return "bg-red-500";
                };

                return (
                  <div
                    key={match._id}
                    className="border rounded-lg p-3 hover:shadow transition relative"
                  >
                    {/* Match % Badge */}
                    <div
                      className={`absolute top-2 right-2 px-2 py-1 text-xs font-semibold text-white rounded ${getColor()}`}
                    >
                      {percentage}% Match
                    </div>

                    {/* Profile Image */}
                    {match.photos?.length > 0 && (
                      <img
                        src={`http://localhost:5000/uploads/profiles/${match.photos[0]}`}
                        alt={match.name}
                        className="w-full h-40 object-cover rounded mb-3"
                      />
                    )}

                    {/* Name + Basic Info */}
                    <h3 className="font-semibold text-gray-800 text-lg">
                      {match.name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {match.gender} • {calculateAge(match.dob) || "-"} yrs
                    </p>
                    <p className="text-sm text-gray-500">
                      {match.height || "-"} cm • {match.job || "-"}
                    </p>

                    {/* Progress Bar */}
                    <div className="mt-2 bg-gray-200 h-2 rounded-full overflow-hidden">
                      <div
                        className={`${getColor()} h-2`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-between mt-3">
                      <button className="text-blue-600 text-sm hover:underline">
                        View
                      </button>
                      <button className="text-green-600 text-sm hover:underline">
                        Share
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FindMatch;
