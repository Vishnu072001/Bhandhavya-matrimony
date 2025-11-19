import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom"; 


const API_BASE = "http://54.37.224.29:5000/api";

const ViewProfiles = () => {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [typingTimeout, setTypingTimeout] = useState(null); // debounce
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const navigate = useNavigate();

  // Load profiles (with optional search)
  const { id } = useParams();
  const loadProfiles = async (search = "") => {
    try {
      setLoading(true);
      const res = await fetch(
        `${API_BASE}/profiles${search ? `?search=${encodeURIComponent(search)}` : ""}`
      );
      const data = await res.json();
      setProfiles(Array.isArray(data) ? data : []);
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  

  // Search with debounce
  const handleSearch = (e) => {
    const term = e.target.value;
    setSearchTerm(term);

    if (typingTimeout) clearTimeout(typingTimeout);
    const timeout = setTimeout(() => {
      loadProfiles(term.trim());
    }, 350);
    setTypingTimeout(timeout);
  };

  // Open edit modal
  const handleEditClick = (profile) => {
    setSelectedProfile(profile);
    // clone profile to editForm
    setEditForm({
      // ensure all expected keys exist so empty fields are visible
      name: profile.name || "",
      gender: profile.gender || "",
      dob: profile.dob ? profile.dob.split("T")[0] : "", // date input expects yyyy-mm-dd
      time: profile.time || "",
      place: profile.place || "",
      height: profile.height || "",
      maritalStatus: profile.maritalStatus || "",
      qualification: profile.qualification || "",
      job: profile.job || "",
      working: profile.working || "",
      annualIncome: profile.annualIncome || "",
      father: profile.father || "",
      mother: profile.mother || "",
      brothers: profile.brothers || "",
      sisters: profile.sisters || "",
      familyType: profile.familyType || "",
      rashi: profile.rashi || "",
      nakshatra: profile.nakshatra || "",
      contactNumber: profile.contactNumber || "",
      alternativeNumber: profile.alternativeNumber || "",
      address: profile.address || "",
      // file placeholders: newPhotos (FileList) and newBioData (File)
      newPhotos: undefined,
      newBioData: undefined,
    });
    setIsEditing(true);
    setIsModalOpen(true);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  // Save edit: uses FormData to allow file upload to backend
  const handleSaveEdit = async () => {
    if (!selectedProfile) return;

    try {
      const formData = new FormData();

      // Append text fields but skip empty strings for date/dob to avoid "null" strings.
      Object.entries(editForm).forEach(([key, value]) => {
        if (key === "newPhotos" || key === "newBioData") return;
        if (value === undefined) return;
        // For dob: only append if non-empty string
        if (key === "dob") {
          if (value && value !== "null") formData.append("dob", value);
          return;
        }
        formData.append(key, value);
      });

      // New photos (FileList)
      if (editForm.newPhotos && editForm.newPhotos.length > 0) {
        // editForm.newPhotos may be a FileList — iterate
        for (let i = 0; i < editForm.newPhotos.length; i++) {
          formData.append("photos", editForm.newPhotos[i]);
        }
      }

      // New biodata
      if (editForm.newBioData) {
        formData.append("bioData", editForm.newBioData);
      }

      const res = await fetch(`${API_BASE}/profiles/${selectedProfile._id}`, {
        method: "PUT",
        body: formData,
      });

      const data = await res.json();
      if (res.ok) {
        alert("Profile updated successfully!");
        // reload profiles with current search
        loadProfiles(searchTerm);
        closeModal();
      } else {
        console.error("Update failed:", data);
        alert(data.message || "Failed to update profile.");
      }
    } catch (err) {
      console.error("Error saving profile:", err);
      alert("Error updating profile, check console.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this profile?")) return;
    try {
      const res = await fetch(`${API_BASE}/profiles/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (res.ok) {
        alert("Profile deleted");
        loadProfiles(searchTerm);
      } else {
        alert(data.message || "Delete failed");
      }
    } catch (err) {
      console.error("Delete error:", err);
      alert("Error deleting profile");
    }
  };

  const handleViewClick = (profile) => {
    setSelectedProfile(profile);
    setIsEditing(false);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setIsEditing(false);
    setSelectedProfile(null);
    setEditForm({});
  };

  // file inputs handlers to store File/ FileList on editForm
  const handlePhotosChange = (e) => {
    const files = e.target.files;
    setEditForm((prev) => ({ ...prev, newPhotos: files }));
  };
  const handleBioChange = (e) => {
    const file = e.target.files[0];
    setEditForm((prev) => ({ ...prev, newBioData: file }));
  };

  return (
    <div className="min-h-screen bg-gray-800 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-white">Manage Profiles</h1>
          <button
            onClick={() => navigate("/admin/dashboard")}
            className="px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-800"
          >
            Back
          </button>
        </div>

        {/* Search */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Search by name, qualification, job..."
            value={searchTerm}
            onChange={handleSearch}
            className="w-full p-3 rounded border border-gray-500 outline-none"
          />
        </div>

        {/* Profiles */}
        <div className="bg-white p-4 rounded shadow">
          {loading ? (
            <div className="py-8 text-center text-gray-500">Loading profiles...</div>
          ) : error ? (
            <div className="py-8 text-center text-red-600">{error}</div>
          ) : profiles.length === 0 ? (
            <div className="py-8 text-center text-gray-600">No profiles found.</div>
          ) : (
            <div className="grid gap-4">
              {profiles.map((profile) => (
                <div
                  key={profile._id}
                  className="flex items-center gap-4 p-4 border rounded hover:bg-gray-300"
                >
                  <div className="w-20 h-20 rounded overflow-hidden bg-gray-200 flex-shrink-0">
                    {profile.photos?.length > 0 ? (
                      <img
                        src={profile.photos[0]}
                        alt={profile.name}
                        className="w-full h-full object-cover"
                        onError={(e) => (e.target.src = "/default-avatar.jpg")}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xl text-gray-400">
                        {(profile.name?.[0] || "U").toUpperCase()}
                      </div>
                    )}
                  </div>

                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800">
                      {profile.name || "Unnamed"}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {profile.gender || "-"} • {profile.height || "-"} cm
                    </p>
                    <p className="text-sm text-gray-600">
                      {profile.qualification || "-"} • {profile.job || "-"}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleViewClick(profile)}
                      className="px-3 py-2 bg-blue-100 text-blue-700 rounded"
                    >
                      View
                    </button>
                    <button
                      onClick={() => handleEditClick(profile)}
                      className="px-3 py-2 bg-yellow-50 text-yellow-700 rounded"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(profile._id)}
                      className="px-3 py-2 bg-red-50 text-red-700 rounded"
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

      {/* Modal */}
      {isModalOpen && selectedProfile && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 bg-black/40">
          <div className="bg-white w-full max-w-4xl p-6 rounded shadow-lg max-h-[85vh] overflow-y-auto">
            <div className="flex items-start justify-between mb-4">
              <h2 className="text-xl font-semibold">
                {isEditing ? "Edit Profile" : "Profile Details"}
              </h2>
              <div className="flex gap-2">
                {isEditing ? null : (
                  <button
                    onClick={() => setIsEditing(true) || setEditForm({
                      ...selectedProfile,
                      dob: selectedProfile.dob ? selectedProfile.dob.split("T")[0] : "",
                    })}
                    className="px-3 py-2 bg-yellow-50 text-yellow-700 rounded"
                  >
                    Edit
                  </button>
                )}
                <button onClick={closeModal} className="px-3 py-2 bg-gray-100 rounded">
                  Close
                </button>
              </div>
            </div>

            {!isEditing ? (
              /* VIEW */
              <div className="space-y-4 text-sm text-gray-800">
                {selectedProfile.photos?.length > 0 && (
                  <div className="flex flex-wrap gap-2 justify-center mb-4">
                    {selectedProfile.photos.map((p, i) => (
                      <img key={i} src={p} alt={`photo-${i}`} className="w-28 h-28 object-cover rounded" onError={(e) => (e.target.src = "/default-avatar.jpg")} />
                    ))}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <p><strong>Name:</strong> {selectedProfile.name || "-"}</p>
                  <p><strong>Gender:</strong> {selectedProfile.gender || "-"}</p>
                  <p><strong>DOB:</strong> {selectedProfile.dob ? selectedProfile.dob.split("T")[0] : "-"}</p>
                  <p><strong>Time:</strong> {selectedProfile.time || "-"}</p>
                  <p><strong>Place:</strong> {selectedProfile.place || "-"}</p>
                  <p><strong>Height:</strong> {selectedProfile.height || "-"}</p>
                  <p><strong>Marital Status:</strong> {selectedProfile.maritalStatus || "-"}</p>
                  <p><strong>Qualification:</strong> {selectedProfile.qualification || "-"}</p>
                  <p><strong>Job:</strong> {selectedProfile.job || "-"}</p>
                  <p><strong>Working:</strong> {selectedProfile.working || "-"}</p>
                  <p><strong>Annual Income:</strong> {selectedProfile.annualIncome || "-"}</p>
                  <p><strong>Father:</strong> {selectedProfile.father || "-"}</p>
                  <p><strong>Mother:</strong> {selectedProfile.mother || "-"}</p>
                  <p><strong>Brothers:</strong> {selectedProfile.brothers || "-"}</p>
                  <p><strong>Sisters:</strong> {selectedProfile.sisters || "-"}</p>
                  <p><strong>Family Type:</strong> {selectedProfile.familyType || "-"}</p>
                  <p><strong>Rashi:</strong> {selectedProfile.rashi || "-"}</p>
                  <p><strong>Nakshatra:</strong> {selectedProfile.nakshatra || "-"}</p>
                  <p><strong>Contact:</strong> {selectedProfile.contactNumber || "-"}</p>
                  <p><strong>Alternative:</strong> {selectedProfile.alternativeNumber || "-"}</p>
                  <p className="col-span-2"><strong>Address:</strong> {selectedProfile.address || "-"}</p>
                </div>

                {selectedProfile.bioData && (
                  <div>
                    <a href={selectedProfile.bioData} target="_blank" rel="noreferrer" className="text-blue-600 underline">
                      📄 View BioData
                    </a>
                  </div>
                )}
              </div>
            ) : (
              /* EDIT */
              <form
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSaveEdit();
                }}
              >
                <h3 className="col-span-2 font-semibold">Personal Details</h3>
                <input name="name" value={editForm.name || ""} onChange={handleEditChange} className="input" placeholder="Full name" />
                <select name="gender" value={editForm.gender || ""} onChange={handleEditChange} className="input">
                  <option value="">Select Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
                <input type="date" name="dob" value={editForm.dob || ""} onChange={handleEditChange} className="input" />
                <input name="maritalStatus" value={editForm.maritalStatus || ""} onChange={handleEditChange} className="input" placeholder="Marital Status" />
                <input name="time" value={editForm.time || ""} onChange={handleEditChange} className="input" placeholder="Time of Birth" />
                <input name="place" value={editForm.place || ""} onChange={handleEditChange} className="input" placeholder="Place of Birth" />
                <input name="height" value={editForm.height || ""} onChange={handleEditChange} className="input" placeholder="Height in cm" />

                <h3 className="col-span-2 font-semibold mt-2">Education & Career</h3>
                <input name="qualification" value={editForm.qualification || ""} onChange={handleEditChange} className="input" placeholder="Qualification" />
                <input name="job" value={editForm.job || ""} onChange={handleEditChange} className="input" placeholder="Job" />
                <input name="working" value={editForm.working || ""} onChange={handleEditChange} className="input" placeholder="Working Status" />
                <input name="annualIncome" value={editForm.annualIncome || ""} onChange={handleEditChange} className="input" placeholder="Annual Income" />

                <h3 className="col-span-2 font-semibold mt-2">Family</h3>
                <input name="father" value={editForm.father || ""} onChange={handleEditChange} className="input" placeholder="Father's Name" />
                <input name="mother" value={editForm.mother || ""} onChange={handleEditChange} className="input" placeholder="Mother's Name" />
                <input name="brothers" value={editForm.brothers || ""} onChange={handleEditChange} className="input" placeholder="Number of Brothers" />
                <input name="sisters" value={editForm.sisters || ""} onChange={handleEditChange} className="input" placeholder="Number of Sisters" />
                <input name="familyType" value={editForm.familyType || ""} onChange={handleEditChange} className="input" placeholder="Family Type" />

                <h3 className="col-span-2 font-semibold mt-2">Horoscope & Uploads</h3>
                <input name="rashi" value={editForm.rashi || ""} onChange={handleEditChange} className="input" placeholder="Rashi" />
                <input name="nakshatra" value={editForm.nakshatra || ""} onChange={handleEditChange} className="input" placeholder="Nakshatra" />

                {/* Photos */}
                <div className="col-span-2">
                  <label className="block text-sm mb-1">Add new photos</label>
                  <input type="file" accept="image/*" multiple onChange={handlePhotosChange} className="w-full" />
                  {selectedProfile.photos?.length > 0 && (
                    <div className="flex gap-2 mt-2">
                      {selectedProfile.photos.map((p, i) => (
                        <img key={i} src={p} alt={`existing-${i}`} className="w-20 h-20 object-cover rounded" onError={(e) => (e.target.src = "/default-avatar.jpg")} />
                      ))}
                    </div>
                  )}
                </div>

                {/* Bio */}
                <div className="col-span-2">
                  <label className="block text-sm mb-1">Upload new BioData (PDF)</label>
                  <input type="file" accept="application/pdf" onChange={handleBioChange} className="w-full" />
                  {selectedProfile.bioData && (
                    <a href={selectedProfile.bioData} target="_blank" rel="noreferrer" className="text-blue-600 underline inline-block mt-2">📄 Current BioData</a>
                  )}
                </div>

                <h3 className="col-span-2 font-semibold mt-2">Contact</h3>
                <input name="contactNumber" value={editForm.contactNumber || ""} onChange={handleEditChange} className="input" placeholder="Contact Number" />
                <input name="alternativeNumber" value={editForm.alternativeNumber || ""} onChange={handleEditChange} className="input" placeholder="Alternative Number" />
                <textarea name="address" value={editForm.address || ""} onChange={handleEditChange} className="input col-span-2" placeholder="Full address" />

                <div className="col-span-2 flex justify-end gap-3 mt-4">
                  <button type="button" onClick={closeModal} className="px-4 py-2 bg-gray-200 rounded">Cancel</button>
                  <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded">Save Changes</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      <style>{`
        .input {
          width: 100%;
          padding: 0.6rem;
          border: 1px solid #E5E7EB;
          border-radius: 0.5rem;
        }
      `}</style>
    </div>
  );
};

export default ViewProfiles;
