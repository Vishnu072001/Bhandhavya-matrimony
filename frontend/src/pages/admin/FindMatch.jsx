// FindMatch.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const isHardReload =
  performance.getEntriesByType("navigation")[0]?.type === "reload";


const INITIAL_FILTERS = {
  gender: "",
  minAge: "",
  maxAge: "",
  minHeight: "",
  maxHeight: "",
  qualification: "",
  profession: "",
};

const FindMatch = () => {
  const [profiles, setProfiles] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [matches, setMatches] = useState([]);
  const [selectedMatches, setSelectedMatches] = useState(new Set());
  const [isHardRefresh, setIsHardRefresh] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  // --------------------------------------------------
// FIX: CLEAR navigation state during hard refresh
// --------------------------------------------------
useEffect(() => {
  if (isHardRefresh) {
    navigate("/admin/find-match", { replace: true, state: null });
  }
}, [isHardRefresh]);
 

useEffect(() => {
  const lastVisit = sessionStorage.getItem("FINDMATCH_LAST_VISIT");
  const now = Date.now();

  // If lastVisit does not exist → this is first load after refresh
  if (!lastVisit) {
    sessionStorage.setItem("FINDMATCH_LAST_VISIT", now);
    setIsHardRefresh(true);
  } else {
    // Update timestamp (normal navigation)
    sessionStorage.setItem("FINDMATCH_LAST_VISIT", now);
  }
}, []);


  
// HARD PAGE REFRESH DETECTION (WORKS IN ALL BROWSERS)
useEffect(() => {
  if (isHardRefresh) {
    setSelectedProfile(null);
    setMatches([]);
    setFilters({ ...INITIAL_FILTERS });
    setSearchTerm("");
    setSearchResults([]);
    setSelectedMatches(new Set());
  }
}, [isHardRefresh]);





  // Restore when coming back from ViewMatchProfile
  // Restore when coming back from ViewMatchProfile
useEffect(() => {
  // DO NOT RUN THIS EFFECT AT ALL during hard refresh
  if (isHardRefresh) return;

  if (location.state?.from === "/admin/view-match") {
    const sp = location.state.selectedProfile ?? null;
    const ms = location.state.matches ?? [];
    const fs = location.state.filters ?? INITIAL_FILTERS;

    setSelectedProfile(sp);
    setMatches(ms);
    setFilters(fs);
    setSearchTerm("");
    setSearchResults([]);
    setSelectedMatches(new Set());
  }
}, [isHardRefresh, location.state]);


  // load all profiles (protected route check)
  useEffect(() => {
    const token = localStorage.getItem("token");
    const adminAuth = localStorage.getItem("adminAuth");
    if (!token || !adminAuth) {
      navigate("/admin/login");
      return;
    }

    const loadProfiles = async () => {
      try {
        const res = await fetch("http://54.37.224.29:5000/api/profiles");
        const data = await res.json();
        setProfiles(data);
      } catch (err) {
        console.error("Error loading profiles:", err);
      }
    };
    

    loadProfiles();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const calculateAge = (dob) => {
    if (!dob) return "-";
    const diff = Date.now() - new Date(dob).getTime();
    return Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
  };

  // Search logic (dropdown)
  const handleSearch = (e) => {
    const term = e.target.value;
    setSearchTerm(term);

    if (term.trim() === "") {
      setSearchResults([]);
      return;
    }

    const lower = term.toLowerCase();
    const filtered = profiles.filter((p) =>
      (p.name || "").toLowerCase().includes(lower)
    );
    setSearchResults(filtered);
  };

  // When user focuses the search box to start a new search,
  // we just show results — do NOT clear selectedProfile automatically here.
  // If you want different behavior on focus, adjust below.
  const handleSearchFocus = () => {
    // keep selectedProfile as-is; just prepare for new search
    // If desired: you could clear matches here. Currently preserving selectedProfile.
  };

  // Select profile from dropdown
  const handleSelectProfile = (profile) => {
    // If selecting same profile (by _id) -> do not reset anything
    if (selectedProfile && selectedProfile._id === profile._id) {
      setSearchTerm(profile.name || "");
      setSearchResults([]);
      return;
    }

    // Selecting a DIFFERENT profile -> update left and reset right-side
    setSelectedProfile(profile);
    setSearchTerm(profile.name || "");
    setSearchResults([]);

    // Reset right-side: filters, matches, selectedMatches
    setFilters({ ...INITIAL_FILTERS });
    setMatches([]);
    setSelectedMatches(new Set());
  };

  // Find Matches (keeps your send/already-sent logic untouched)
  const findMatches = async () => {
    if (!selectedProfile) {
      alert("Please select a profile first.");
      return;
    }

    try {
      const res = await fetch("http://54.37.224.29:5000/api/find-match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profileId: selectedProfile._id,
          filters,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        // Fetch already shared matches
        const sharedRes = await fetch(
          `http://54.37.224.29:5000/api/shared-matches/${selectedProfile._id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        const sharedData = await sharedRes.json();
        const alreadySharedSet = new Set(sharedData.sharedProfiles || []);

        let updatedMatches = (data.matches || []).map((m) => ({
          ...m,
          alreadySent: alreadySharedSet.has(m._id),
        }));

        // Sort: alreadySent first (keeping your existing UX)
        updatedMatches = updatedMatches.sort(
          (a, b) => (b.alreadySent ? 1 : 0) - (a.alreadySent ? 1 : 0)
        );

        setMatches(updatedMatches);
        setSelectedMatches(new Set());
      } else {
        alert(data.message || "Error fetching matches");
      }
    } catch (err) {
      console.error("Error fetching matches:", err);
      alert("Failed to fetch matches");
    }
  };

  // toggle selection set (unchanged)
  const toggleSelect = (matchId) => {
    setSelectedMatches((prev) => {
      const updated = new Set(prev);
      if (updated.has(matchId)) updated.delete(matchId);
      else updated.add(matchId);
      return updated;
    });
  };

  // handle send manually (preserve your logic)
  const handleSendManually = async () => {
    if (selectedMatches.size === 0) {
      alert("Please select at least one profile to send manually.");
      return;
    }

    const selectedArray = [...selectedMatches];
    const baseProfileId = selectedProfile?._id;

    try {
      const res = await fetch("http://54.37.224.29:5000/api/shared-matches", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          baseProfileId,
          sharedProfiles: selectedArray,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Profiles marked as manually sent ✅");

        setMatches((prev) =>
          prev.map((m) =>
            selectedArray.includes(m._id) ? { ...m, alreadySent: true } : m
          )
        );

        setSelectedMatches(new Set());
      } else {
        alert(data.message || "Error saving shared matches");
      }
    } catch (err) {
      console.error("Error sending manually:", err);
      alert("Server error while sending manually");
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  // Open view page (Option A behavior)
  const openProfileView = (profileToView, index = 0) => {
    navigate(`/admin/view-match/${profileToView._id}`, {
      state: {
        from: "/admin/find-match",
        selectedProfile,
        matches,
        filters,
        currentIndex: index,
      },
    });
  };

  return (
    <div className="min-h-screen bg-gray-800 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl text-white  font-bold flex items-center gap-2">
            🔍 Find Matching Profiles
          </h1>
          <button
            onClick={() => navigate("/admin/dashboard")}
            className="px-10 py-2 text-lg bg-orange-600 text-white rounded hover:bg-gray-300"
          >
            Back
          </button>
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-6 items-start">
          {/* LEFT: Search & Selected Profile */}
          <div className="bg-white rounded-lg shadow p-4 sticky top-4 h-fit self-start">
            <h2 className="font-semibold mb-3 text-2xl text-gray-700">Search Profile</h2>

            {/* Search bar */}
            <input
              type="text"
              placeholder="Search by name..."
              value={searchTerm}
              onChange={handleSearch}
              onFocus={handleSearchFocus}
              className="w-full border rounded px-5 py-2 mb-2"
            />

            {/* Search results */}
            {searchResults.length > 0 && (
              <div className="border rounded p-2 max-h-40 bg-white overflow-y-auto">
                {searchResults.map((p) => (
                  <div
                    key={p._id}
                    onClick={() => handleSelectProfile(p)}
                    className="p-2 cursor-pointer hover:bg-orange-100 rounded"
                  >
                    {p.name}
                  </div>
                ))}
              </div>
            )}

            {/* Selected Profile Info */}
            {selectedProfile ? (
              <div className="mt-4 border-t bg-white  px-5 pt-4">
                <h3 className="font-semibold text-lg text-bold text-green-950  mb-2">
                  Selected Profile
                </h3>
                <div className="space-y-1 text-md font-semibold text-black space-y-2">
                  <p><strong>Name:</strong> {selectedProfile.name}</p>
                  <p><strong>Age:</strong> {calculateAge(selectedProfile.dob)}</p>
                  <p><strong>DOB:</strong> {selectedProfile.dob?.split("T")[0] || "-"}</p>
                  <p><strong>Height:</strong> {selectedProfile.height || "-"}</p>
                  <p><strong>Qualification:</strong> {selectedProfile.qualification || "-"}</p>
                  <p><strong>Profession:</strong> {selectedProfile.job || "-"}</p>

                  {/* View button */}
                  <button
                    onClick={() => openProfileView(selectedProfile, 0)}
                    className="mt-3 bg-orange-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                  >
                   👁️ View
                  </button>
                </div>
              </div>
            ) : (
              <p className="mt-4 text-gray-500">Select a profile to view details.</p>
            )}
          </div>

          {/* RIGHT: Filters + Matches */}
          <div className="bg-white rounded-lg shadow p-5">
            {/* Filters Row */}
            <div className="grid grid-cols-2 md:grid-cols-1 gap-3 mb-4">
              <select
                name="gender"
                value={filters.gender}
                onChange={handleFilterChange}
                className="border rounded px-2 py-2"
              >
                <option value="">Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>

              <input
                type="number"
                name="minAge"
                value={filters.minAge}
                onChange={handleFilterChange}
                placeholder="Min Age"
                className="border rounded px-2 py-2"
              />
              <input
                type="number"
                name="maxAge"
                value={filters.maxAge}
                onChange={handleFilterChange}
                placeholder="Max Age"
                className="border rounded px-2 py-2"
              />
              <input
                type="number"
                name="minHeight"
                value={filters.minHeight}
                onChange={handleFilterChange}
                placeholder="Min Height"
                className="border rounded px-2 py-2"
              />
              <input
                type="number"
                name="maxHeight"
                value={filters.maxHeight}
                onChange={handleFilterChange}
                placeholder="Max Height"
                className="border rounded px-2 py-2"
              />
              <input
                name="qualification"
                value={filters.qualification}
                onChange={handleFilterChange}
                placeholder="Qualification"
                className="border rounded px-2 py-2"
              />
              <input
                name="profession"
                value={filters.profession}
                onChange={handleFilterChange}
                placeholder="Profession"
                className="border rounded px-2 py-2"
              />
              <button
                onClick={findMatches}
                className="bg-orange-600 text-white rounded px-4 py-2 hover:bg-orange-700 col-span-2 md:col-span-1"
              >
                Find Matches
              </button>
            </div>

            {/* Matches List */}
            <h3 className="font-semibold text-black mb-3">
              Matches ({matches.length})
            </h3>

            {matches.length === 0 ? (
              <p className="text-white text-sm">No matches found.</p>
            ) : (
              <div className="space-y-3">
                {matches.map((match, idx) => (
                  <div
                    key={match._id}
                    className={`border rounded-lg p-3 transition duration-300 ${
                      match.alreadySent
                        ? "bg-red-300 border-red-800 opacity-250"
                        : "bg-white hover:shadow-md"
                    }`}
                  >
                    <div className="flex justify-end items-center gap-2">
                      {/* View for matched profile */}
                     <button
                        onClick={() =>
                          navigate(`/admin/view-match/${match._id}`, {
                            state: {
                              from: "/admin/find-match",
                              selectedProfile,
                              matches,
                              filters,
                              currentIndex: idx,
                            },
                          })
                        }
                        className="text-sm bg-orange-600 text-white rounded px-3 py-1 hover:bg-blue-700"
                      >
                       👁️ View
                      </button>

                      <button
                        onClick={() => toggleSelect(match._id)}
                        disabled={match.alreadySent}
                        className={`text-sm font-semibold rounded px-3 py-1 transition 
                          ${
                            match.alreadySent
                              ? "bg-red-800 text-white cursor-not-allowed"
                              : selectedMatches.has(match._id)
                              ? "bg-green-600 text-white"
                              : "bg-gray-200 hover:bg-gray-300 text-gray-800"
                          }`}
                      >
                        {match.alreadySent
                          ? "Already Sent"
                          : selectedMatches.has(match._id)
                          ? "Selected"
                          : "Select"}
                      </button>
                    </div>

                    <div className="text-md font-semibold text-black mt-1 space-y-3">
                      <p><strong>Name:</strong> {match.name}</p>
                      <p><strong>Age:</strong> {calculateAge(match.dob)}</p>
                      <p><strong>DOB:</strong> {match.dob?.split("T")[0] || "-"}</p>
                      <p><strong>Height:</strong> {match.height || "-"}</p>
                      <p><strong>Qualification:</strong> {match.qualification || "-"}</p>
                      <p><strong>Profession:</strong> {match.job || "-"}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {matches.length > 0 && (
              <button
                onClick={handleSendManually}
                className="mt-4 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                Send Manually ({selectedMatches.size})
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FindMatch;
