// src/pages/admin/AdminSettings.jsx
import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { authService } from "../../services/api";

const AdminSettings = () => {
  const [formData, setFormData] = useState({
    currentPassword: "",
    newUsername: "",
    newPassword: "",
  });
  const [passwordStrength, setPasswordStrength] = useState({ label: "", color: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const navigate = useNavigate();

  const inputRef = useRef(null); // 👈 Ref for auto-focus

  // ✅ Auto-focus on Current Password field when component mounts
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // ✅ Close modal when pressing "Escape"
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && showConfirm) {
        setShowConfirm(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showConfirm]);

  // ✅ Memoized password strength logic
  const evaluatePasswordStrength = useCallback((password) => {
    if (!password) return { label: "", color: "" };
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[@$!%*?&#^()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) strength++;

    if (strength <= 2) return { label: "Weak", color: "bg-red-500" };
    if (strength === 3) return { label: "Medium", color: "bg-yellow-500" };
    return { label: "Strong", color: "bg-green-600" };
  }, []);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === "newPassword") {
      setPasswordStrength(evaluatePasswordStrength(value));
    }
  }, [evaluatePasswordStrength]);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!formData.currentPassword.trim()) {
      setError("Please enter your current password.");
      return;
    }

    if (!formData.newUsername && !formData.newPassword) {
      setError("Enter a new username or password to update.");
      return;
    }

    setShowConfirm(true);
  }, [formData]);

  const confirmUpdate = useCallback(async () => {
    setLoading(true);
    setShowConfirm(false);
    setError("");
    setMessage("");

    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("Not authorized.");

      const res = await authService.updateAdminCredentials(formData, token);

      if (res.message?.toLowerCase().includes("success")) {
        setMessage("✅ Credentials updated successfully! You will be logged out...");
        setTimeout(() => {
          localStorage.removeItem("adminAuth");
          localStorage.removeItem("token");
          navigate("/admin/login");
        }, 2000);
      } else {
        throw new Error(res.message || "Update failed");
      }
    } catch (err) {
      console.error("Update error:", err);
      setError(err.message || "Update failed");
    } finally {
      setLoading(false);
    }
  }, [formData, navigate]);

  // ✅ Memoized strength bar width
  const strengthWidth = useMemo(() => {
    if (passwordStrength.label === "Weak") return "33%";
    if (passwordStrength.label === "Medium") return "66%";
    if (passwordStrength.label === "Strong") return "100%";
    return "0%";
  }, [passwordStrength.label]);

  return (
    <div className="min-h-screen bg-gray-800 p-6">
       <button
    onClick={() => navigate("/admin/dashboard")}
    className="absolute top-4 right-4 bg-orange-600 text-white px-5 py-2 rounded hover:bg-orange-800 transition"
  >
    Back
  </button>
      <div className="max-w-lg mx-auto bg-gray-300 shadow p-6 rounded-lg relative transition-all duration-200">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">⚙️ Admin Settings</h1>
        <p className="text-gray-500 mb-6">Change your admin username or password below.</p>

        {error && (
          <div className="bg-red-50 text-red-600 border-l-4 border-red-500 p-3 rounded mb-4">
            {error}
          </div>
        )}
        {message && (
          <div className="bg-green-50 text-green-700 border-l-4 border-green-500 p-3 rounded mb-4">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Current Password */}
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Current Password</label>
            <input
              ref={inputRef}
              type="password"
              name="currentPassword"
              value={formData.currentPassword}
              onChange={handleChange}
              required
              className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* New Username */}
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">New Username</label>
            <input
              type="text"
              name="newUsername"
              value={formData.newUsername}
              onChange={handleChange}
              placeholder="Enter New Username"
              className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* New Password */}
          <div className="mb-6">
            <label className="block text-gray-700 mb-2">New Password</label>
            <input
              type="password"
              name="newPassword"
              value={formData.newPassword}
              onChange={handleChange}
              placeholder="Enter New Password"
              className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-orange-500"
            />

            {formData.newPassword && (
              <div className="mt-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Strength:</span>
                  <span
                    className={`text-sm font-semibold ${
                      passwordStrength.label === "Weak"
                        ? "text-red-500"
                        : passwordStrength.label === "Medium"
                        ? "text-yellow-600"
                        : "text-green-600"
                    }`}
                  >
                    {passwordStrength.label}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                  <div
                    className={`${passwordStrength.color} h-2 rounded-full transition-all duration-300`}
                    style={{ width: strengthWidth }}
                  ></div>
                </div>
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-orange-600 text-white py-2 rounded font-semibold hover:bg-orange-700 transition ${
              loading ? "opacity-60 cursor-not-allowed" : ""
            }`}
          >
            {loading ? "Updating..." : "Update Credentials"}
          </button>
        </form>
      </div>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 transition-all">
          <div className="bg-white rounded-lg shadow-lg p-6 max-w-sm w-full animate-fadeIn">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Confirm Update</h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to change your credentials?
            </p>

            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="px-4 py-2 rounded border border-gray-300 text-gray-600 hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={confirmUpdate}
                className="px-4 py-2 rounded bg-orange-600 text-white hover:bg-orange-700"
              >
                Yes, Update
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminSettings;
