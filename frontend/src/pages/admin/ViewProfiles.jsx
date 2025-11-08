import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ViewProfiles = () => {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const navigate = useNavigate();

  // ✅ Load all profiles
  const loadProfiles = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/api/profiles");
      const data = await res.json();
      setProfiles(data);
    } catch (err) {
      console.error("Error fetching profiles:", err);
      setError("Failed to load profiles");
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
    loadProfiles();
  }, []);

  // ✅ Edit
  const handleEditClick = (profile) => {
    setSelectedProfile(profile);
    setEditForm(profile);
    setIsEditing(true);
    setIsModalOpen(true);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveEdit = async () => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/profiles/${selectedProfile._id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editForm),
        }
      );

      const data = await res.json();
      if (res.ok) {
        alert("Profile updated successfully!");
        setProfiles((prev) =>
          prev.map((p) =>
            p._id === data.updatedProfile._id ? data.updatedProfile : p
          )
        );
        closeModal();
      } else {
        alert(data.message || "Failed to update profile.");
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Error updating profile");
    }
  };

  // ✅ Delete
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this profile?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/profiles/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if (res.ok) {
        alert("Profile deleted successfully!");
        setProfiles((prev) => prev.filter((p) => p._id !== id));
      } else {
        alert(data.message || "Failed to delete profile.");
      }
    } catch (error) {
      console.error("Error deleting profile:", error);
      alert("Error deleting profile");
    }
  };

  // ✅ View
  const handleViewClick = (profile) => {
    setSelectedProfile(profile);
    setIsEditing(false);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setIsEditing(false);
    setSelectedProfile(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Manage Profiles</h1>
          <button
            onClick={() => navigate("/admin/dashboard")}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
          >
            Back
          </button>
        </div>

        {/* ✅ Profile Cards */}
        <div className="bg-white p-4 rounded-lg shadow">
          {loading ? (
            <div className="py-12 text-center text-gray-500">
              Loading profiles...
            </div>
          ) : error ? (
            <div className="py-8 text-center text-red-600">{error}</div>
          ) : profiles.length === 0 ? (
            <div className="py-8 text-center text-gray-600">
              No profiles to display.
            </div>
          ) : (
            <div className="grid gap-4">
              {profiles.map((profile) => (
                <div
                  key={profile._id}
                  className="bg-white border rounded-lg shadow-sm p-4 flex items-center gap-4 hover:bg-gray-50 transition"
                >
                  {/* ✅ Photo Display */}
                  <div className="w-20 h-20 rounded-lg bg-gray-100 flex-shrink-0 overflow-hidden">
                    {profile.photos && profile.photos.length > 0 ? (
                      <img
                        src={`http://localhost:5000/uploads/profiles/${profile.photos[0]}`}
                        alt={profile.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xl text-gray-400">
                        {(profile.name?.[0] || "U").toUpperCase()}
                      </div>
                    )}
                  </div>

                  {/* ✅ Basic Info */}
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 text-lg">
                      {profile.name || "Unnamed"}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {profile.gender || "-"} • {profile.maritalStatus || "-"}
                    </p>
                    <p className="text-gray-600 text-sm">
                      {profile.qualification || "-"} • {profile.job || "-"}
                    </p>
                  </div>

                  {/* ✅ Buttons */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleViewClick(profile)}
                      className="px-3 py-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200"
                    >
                      View
                    </button>
                    <button
                      onClick={() => handleEditClick(profile)}
                      className="px-3 py-2 bg-yellow-100 text-yellow-700 rounded hover:bg-yellow-200"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(profile._id)}
                      className="px-3 py-2 bg-red-100 text-red-700 rounded hover:bg-red-200"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ✅ Modal View */}
      {isModalOpen && selectedProfile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white w-full max-w-3xl p-6 rounded-lg shadow-lg overflow-y-auto max-h-[90vh]">
            <div className="flex items-start justify-between mb-4">
              <h2 className="text-xl font-semibold">
                {isEditing ? "Edit Profile" : "Profile Details"}
              </h2>
              <button
                onClick={closeModal}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            {/* VIEW MODE */}
            {!isEditing ? (
              <div className="space-y-6">
                {selectedProfile.photos && selectedProfile.photos.length > 0 && (
                  <div className="flex flex-wrap justify-center gap-2 mb-4">
                    {selectedProfile.photos.map((photo, idx) => (
                      <img
                        key={idx}
                        src={`http://localhost:5000/uploads/profiles/${photo}`}
                        alt={`Photo ${idx}`}
                        className="w-32 h-32 object-cover rounded-lg shadow"
                      />
                    ))}
                  </div>
                )}

                {/* Personal Info */}
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-800">
                  <p><strong>Name:</strong> {selectedProfile.name || "-"}</p>
                  <p><strong>Gender:</strong> {selectedProfile.gender || "-"}</p>
                  <p><strong>Date of Birth:</strong> {selectedProfile.dob || "-"}</p>
                  <p><strong>Marital Status:</strong> {selectedProfile.maritalStatus || "-"}</p>
                  <p><strong>Height:</strong> {selectedProfile.height || "-"}</p>
                  <p><strong>Place of Birth:</strong> {selectedProfile.place || "-"}</p>
                </div>

                {/* Education */}
                <div>
                  <h3 className="font-semibold text-gray-700 mt-4 mb-2 border-b pb-1">
                    Education & Career
                  </h3>
                  <div className="grid grid-cols-2 gap-4 text-sm text-gray-800">
                    <p><strong>Qualification:</strong> {selectedProfile.qualification || "-"}</p>
                    <p><strong>Job:</strong> {selectedProfile.job || "-"}</p>
                    <p><strong>Working:</strong> {selectedProfile.working || "-"}</p>
                    <p><strong>Annual Income:</strong> {selectedProfile.annualIncome || "-"}</p>
                  </div>
                </div>

                {/* Family */}
                <div>
                  <h3 className="font-semibold text-gray-700 mt-4 mb-2 border-b pb-1">
                    Family Details
                  </h3>
                  <div className="grid grid-cols-2 gap-4 text-sm text-gray-800">
                    <p><strong>Father:</strong> {selectedProfile.father || "-"}</p>
                    <p><strong>Mother:</strong> {selectedProfile.mother || "-"}</p>
                    <p><strong>Brothers:</strong> {selectedProfile.brothers || "-"}</p>
                    <p><strong>Sisters:</strong> {selectedProfile.sisters || "-"}</p>
                    <p><strong>Family Type:</strong> {selectedProfile.familyType || "-"}</p>
                  </div>
                </div>

                {/* Horoscope */}
                <div>
                  <h3 className="font-semibold text-gray-700 mt-4 mb-2 border-b pb-1">
                    Horoscope
                  </h3>
                  <div className="grid grid-cols-2 gap-4 text-sm text-gray-800">
                    <p><strong>Rashi:</strong> {selectedProfile.rashi || "-"}</p>
                    <p><strong>Nakshatra:</strong> {selectedProfile.nakshatra || "-"}</p>
                  </div>
                </div>

                {/* Contact */}
                <div>
                  <h3 className="font-semibold text-gray-700 mt-4 mb-2 border-b pb-1">
                    Contact Details
                  </h3>
                  <div className="grid grid-cols-2 gap-4 text-sm text-gray-800">
                    <p><strong>Contact:</strong> {selectedProfile.contactNumber || "-"}</p>
                    <p><strong>Alternative:</strong> {selectedProfile.alternativeNumber || "-"}</p>
                    <p className="col-span-2">
                      <strong>Address:</strong> {selectedProfile.address || "-"}
                    </p>
                  </div>
                </div>

                {/* BioData */}
                {selectedProfile.bioData && (
                  <div className="mt-4">
                    <a
                      href={`http://localhost:5000/uploads/profiles/${selectedProfile.bioData}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline"
                    >
                      📄 View BioData
                    </a>
                  </div>
                )}
              </div>
            ) : (
              // ✅ EDIT MODE (All Fields Editable)
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input name="name" value={editForm.name || ""} onChange={handleEditChange} className="input" placeholder="Full Name" />
                <select name="gender" value={editForm.gender || ""} onChange={handleEditChange} className="input">
                  <option value="">Select Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
                <input type="date" name="dob" value={editForm.dob || ""} onChange={handleEditChange} className="input" />
                <input name="time" value={editForm.time || ""} onChange={handleEditChange} className="input" placeholder="Time of Birth" />
                <input name="place" value={editForm.place || ""} onChange={handleEditChange} className="input" placeholder="Place of Birth" />
                <input name="height" value={editForm.height || ""} onChange={handleEditChange} className="input" placeholder="Height" />
                <select name="maritalStatus" value={editForm.maritalStatus || ""} onChange={handleEditChange} className="input">
                  <option value="">Marital Status</option>
                  <option>Never Married</option>
                  <option>Divorced</option>
                  <option>Widowed</option>
                  <option>Separated</option>
                </select>
                <input name="qualification" value={editForm.qualification || ""} onChange={handleEditChange} className="input" placeholder="Qualification" />
                <input name="job" value={editForm.job || ""} onChange={handleEditChange} className="input" placeholder="Job" />
                <input name="working" value={editForm.working || ""} onChange={handleEditChange} className="input" placeholder="Working Status" />
                <input name="annualIncome" value={editForm.annualIncome || ""} onChange={handleEditChange} className="input" placeholder="Annual Income" />
                <input name="father" value={editForm.father || ""} onChange={handleEditChange} className="input" placeholder="Father's Name" />
                <input name="mother" value={editForm.mother || ""} onChange={handleEditChange} className="input" placeholder="Mother's Name" />
                <input name="brothers" value={editForm.brothers || ""} onChange={handleEditChange} className="input" placeholder="Number of Brothers" />
                <input name="sisters" value={editForm.sisters || ""} onChange={handleEditChange} className="input" placeholder="Number of Sisters" />
                <input name="familyType" value={editForm.familyType || ""} onChange={handleEditChange} className="input" placeholder="Family Type" />
                <input name="rashi" value={editForm.rashi || ""} onChange={handleEditChange} className="input" placeholder="Rashi" />
                <input name="nakshatra" value={editForm.nakshatra || ""} onChange={handleEditChange} className="input" placeholder="Nakshatra" />
                <input name="contactNumber" value={editForm.contactNumber || ""} onChange={handleEditChange} className="input" placeholder="Contact Number" />
                <input name="alternativeNumber" value={editForm.alternativeNumber || ""} onChange={handleEditChange} className="input" placeholder="Alternative Number" />
                <textarea name="address" value={editForm.address || ""} onChange={handleEditChange} placeholder="Address" className="input col-span-2" />
              </div>
            )}

            {/* ✅ Buttons */}
            <div className="mt-6 flex justify-end gap-3">
              {!isEditing ? (
                <>
                  <button onClick={() => setIsEditing(true)} className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600">
                    Edit
                  </button>
                  <button onClick={closeModal} className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">
                    Close
                  </button>
                </>
              ) : (
                <>
                  <button onClick={closeModal} className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">
                    Cancel
                  </button>
                  <button onClick={handleSaveEdit} className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
                    Save Changes
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      <style>{`
        .input {
          width: 100%;
          padding: 0.65rem;
          border: 1px solid #E5E7EB;
          border-radius: 0.5rem;
        }
      `}</style>
    </div>
  );
};

export default ViewProfiles;
