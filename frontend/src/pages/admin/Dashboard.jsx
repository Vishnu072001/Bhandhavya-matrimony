import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ✅ Protect Dashboard Route
  useEffect(() => {
    const auth = localStorage.getItem("adminAuth");
    const token = localStorage.getItem("token");

    if (!auth || !token || token === "undefined" || auth === "undefined") {
      navigate("/admin/login");
      return;
    }

    try {
      const data = JSON.parse(auth);
      const now = new Date().getTime();
      const dayInMilliseconds = 24 * 60 * 60 * 1000;

      if (!data.timestamp || now - data.timestamp > dayInMilliseconds) {
        localStorage.removeItem("adminAuth");
        localStorage.removeItem("token");
        navigate("/admin/login");
      }
    } catch (e) {
      localStorage.removeItem("adminAuth");
      localStorage.removeItem("token");
      navigate("/admin/login");
    }
  }, [navigate]);

  // Fetch profiles
  const fetchProfiles = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://54.37.224.29:5000/api/profiles");
      const data = await res.json();
      if (res.ok) setProfiles(data);
      else setError(data.message || "Failed to load profiles");
    } catch (err) {
      console.error("Error fetching profiles:", err);
      setError("Backend not reachable or API error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfiles();
  }, []);

  const totalProfiles = profiles.length;
  const maleProfiles = profiles.filter(
    (p) => p.gender?.toLowerCase() === "male"
  ).length;
  const femaleProfiles = profiles.filter(
    (p) => p.gender?.toLowerCase() === "female"
  ).length;

  const handleLogout = () => {
    localStorage.removeItem("adminAuth");
    localStorage.removeItem("token");
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen bg-slate-700 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-slate-100">Admin Dashboard</h1>
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-orange-700 text-white px-10 py-2 rounded-lg font-semibold"
          >
        ↩️Logout
          </button>
        </div>

        <div className="flex gap-3 mb-6">
          <Link
            to="/admin/register"
            className="bg-orange-600 hover:bg-orange-700 text-white px-12 py-3 rounded-full font-semibold"
          >
            ➕ Register User
          </Link>
          <Link
            to="/admin/find-match"
            className="bg-orange-600 hover:bg-orange-700 text-white px-12 py-3 rounded-full font-semibold"
          >
            🔍 Find Match
          </Link>
          <Link
            to="/admin/view-profiles"
           className="bg-orange-600 hover:bg-orange-700 text-white px-12 py-3 rounded-full font-semibold"
          >
            👤 View Profiles
          </Link>
          <Link
            to="/admin/settings"
            className="bg-orange-600 hover:bg-orange-700 text-white px-12 py-3 rounded-full font-semibold"
            >
            ⚙️ Admin Settings
          </Link>

        </div>

        {loading ? (
          <div className="text-center text-gray-600 py-10">
            Loading profiles...
          </div>
        ) : error ? (
          <div className="text-center text-red-600 py-10">{error}</div>
        ) : (
          <>
            <div className="bg-orange-50 p-6 rounded-lg mb-6">
              <h2 className="text-xl font-semibold text-orange-700">
                Total Profiles
              </h2>
              <p className="text-4xl font-bold text-orange-600 mt-2">
                {totalProfiles}
              </p>
              <p className="text-gray-600 mt-1">
                All profiles stored in the system
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white shadow p-6 rounded-lg text-center">
                <h2 className="text-xl font-semibold text-gray-700">
                  ♂️ Male Profiles
                </h2>
                <p className="text-4xl font-bold text-blue-600 mt-2">
                  {maleProfiles}
                </p>
                <p className="text-gray-800 mt-1">Number of male candidates</p>
              </div>

              <div className="bg-white shadow p-6 rounded-lg text-center">
                <h2 className="text-xl font-semibold text-gray-700">
                  ♀️ Female Profiles
                </h2>
                <p className="text-4xl font-bold text-pink-600 mt-2">
                  {femaleProfiles}
                </p>
                <p className="text-gray-800 mt-1">Number of female candidates</p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
