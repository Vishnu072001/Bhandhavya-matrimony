import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    time: "",
    place: "",
    height: "",
    gender: "",
    maritalStatus: "",
    qualification: "",
    customQualification: "",
    job: "",
    customJob: "",
    working: "",
    customWorking: "",
    annualIncome: "",
    father: "",
    mother: "",
    brothers: "",
    sisters: "",
    familyType: "",
    rashi: "",
    nakshatra: "",
    contactNumber: "",
    alternativeNumber: "",
    address: "",
    photos: [],
    bioData: null,
  });

  const [showCustomQualification, setShowCustomQualification] = useState(false);
  const [showCustomJob, setShowCustomJob] = useState(false);
  const [showCustomWorking, setShowCustomWorking] = useState(false);
  const [showCustomFamilyType, setShowCustomFamilyType] = useState(false);
  const [showCustomRashi, setShowCustomRashi] = useState(false);
  const [showCustomNakshatra, setShowCustomNakshatra] = useState(false);

  // ✅ Handle input changes
  const handleChange = (e) => {
    const { name, value, type, files } = e.target;

    if (type === "file") {
      if (name === "photos") {
        setFormData((prev) => ({ ...prev, photos: Array.from(files) }));
      } else {
        setFormData((prev) => ({ ...prev, [name]: files[0] }));
      }
      return;
    }

    // Show “Other” custom input fields dynamically
    const customHandlers = {
      qualification: setShowCustomQualification,
      job: setShowCustomJob,
      working: setShowCustomWorking,
      familyType: setShowCustomFamilyType,
      rashi: setShowCustomRashi,
      nakshatra: setShowCustomNakshatra,
    };

    if (customHandlers[name]) {
      customHandlers[name](value === "Other");
      if (value !== "Other") {
        const customField = `custom${name.charAt(0).toUpperCase() + name.slice(1)}`;
        setFormData((prev) => ({ ...prev, [customField]: "" }));
      }
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formDataToSend = new FormData();

    Object.keys(formData).forEach((key) => {
      const value = formData[key];
      if (key === "photos" && Array.isArray(value)) {
        value.forEach((file) => formDataToSend.append("photos", file));
      } else if (value !== null && value !== undefined) {
        formDataToSend.append(key, value);
      }
    });

    try {
      const res = await fetch("http://54.37.224.29:5000/api/profiles", {
        method: "POST",
        body: formDataToSend,
      });

      const data = await res.json();
      if (res.ok) {
        alert("Profile saved successfully!");
        navigate("/admin/dashboard");
      } else {
        alert(data.message || "Failed to save profile.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("An error occurred while saving the profile.");
    }
  };

  // Dropdown options
  const qualifications = [
    "8th Standard",
    "10th Standard (SSLC)",
    "PUC/12th Grade",
    "Diploma",
    "B.A.",
    "B.Com.",
    "B.Sc.",
    "B.E.",
    "B.Tech.",
    "M.A.",
    "M.Sc.",
    "M.B.A.",
    "Ph.D",
    "M.B.B.S",
    "Other",
  ];
  const jobs = ["Software Engineer", "Doctor", "Engineer", "Teacher", "Business", "Other"];
  const workingStatus = ["Employed", "Self-Employed", "Student", "Unemployed", "Other"];
  const familyTypes = ["Joint Family", "Nuclear Family", "Other"];
  const rashis = [
  "Mesha (Aries)",
  "Vrishabha (Taurus)",
  "Mithuna (Gemini)",
  "Karka (Cancer)",
  "Simha (Leo)",
  "Kanya (Virgo)",
  "Tula (Libra)",
  "Vrischika (Scorpio)",
  "Dhanu (Sagittarius)",
  "Makara (Capricorn)",
  "Kumbha (Aquarius)",
  "Meena (Pisces)"
]

  const nakshatras = [
  "Ashwini",
  "Bharani",
  "Krittika",
  "Rohini",
  "Mrigashira",
  "Ardra",
  "Punarvasu",
  "Pushya",
  "Ashlesha",
  "Magha",
  "Purva Phalguni",
  "Uttara Phalguni",
  "Hasta",
  "Chitra",
  "Swati",
  "Vishakha",
  "Anuradha",
  "Jyeshtha",
  "Moola",
  "Purva Ashadha",
  "Uttara Ashadha",
  "Shravana",
  "Dhanishta",
  "Shatabhisha",
  "Purva Bhadrapada",
  "Uttara Bhadrapada",
  "Revati"
]
;

  return (
    <div className="min-h-screen bg-gray-800 py-10">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="md:flex">
          {/* Left Info Panel */}
          <div className="md:w-1/3 bg-gradient-to-b from-orange-500 to-orange-600 p-8 text-white">
            <h2 className="text-2xl font-bold mb-2">Create Profile</h2>
            <p className="opacity-90">
              Fill the details below to add a new profile to Bhandhavya Matrimony.
            </p>
            <ul className="mt-6 space-y-2 text-sm">
              <li>• Personal, family & horoscope details</li>
              <li>• Upload multiple photos & bio-data</li>
              <li>• Stored securely in the database</li>
            </ul>
            <div className="mt-6">
              <Link
                to="/admin/dashboard"
                className="inline-block bg-white text-orange-600 px-3 py-2 rounded-md font-medium"
              >
                Back to Dashboard
              </Link>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="md:w-2/3 p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* PERSONAL DETAILS */}
              <div>
                <h3 className="text-lg font-semibold text-gray-700">Personal Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                  <input name="name" value={formData.name} onChange={handleChange} placeholder="Full name" className="input" />
                  <select name="gender" value={formData.gender} onChange={handleChange} className="input">
                    <option value="">Select Gender</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                  <input type="date" name="dob" value={formData.dob} onChange={handleChange} className="input" />
                  <select name="maritalStatus" value={formData.maritalStatus} onChange={handleChange} className="input">
                    <option value="">Marital Status</option>
                    <option>Never Married</option>
                    <option>Divorced</option>
                    <option>Widowed</option>
                    <option>Separated</option>
                  </select>
                  <input type="time" name="time" value={formData.time} onChange={handleChange} className="input" />
                  <input name="place" value={formData.place} onChange={handleChange} placeholder="Place of birth" className="input" />
                  <input
  name="height"
  type="number"
  value={formData.height}
  onChange={handleChange}
  placeholder="Height in cm (e.g. 170)"
  className="input"
/>


                </div>
              </div>

              {/* EDUCATION & CAREER */}
              <div>
                <h3 className="text-lg font-semibold text-gray-700">Education & Career</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                  <select name="qualification" value={formData.qualification} onChange={handleChange} className="input">
                    <option value="">Select Qualification</option>
                    {qualifications.map((q, i) => (
                      <option key={i} value={q}>
                        {q}
                      </option>
                    ))}
                  </select>
                  {showCustomQualification && (
                    <input
                      name="customQualification"
                      value={formData.customQualification}
                      onChange={handleChange}
                      className="input"
                      placeholder="Your qualification"
                    />
                  )}
                 <div className="relative">
  <label className="block text-sm font-medium text-gray-700 mb-1">Job</label>
  <div className="relative">
    <input
      name="job"
      value={formData.job}
      onChange={handleChange}
      list="jobOptions"
      placeholder="Enter or choose job"
      className="input appearance-none pr-8 cursor-pointer"
      style={{ backgroundColor: "white" }}
    />
    <datalist id="jobOptions">
      <option value="Software Engineer" />
      <option value="Doctor" />
      <option value="Teacher" />
      <option value="Accountant" />
      <option value="Lecturer" />
      <option value="Business" />
      <option value="Technician" />
    </datalist>

    {/* Dropdown arrow icon (for visual consistency) */}
    <span className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-gray-400">
      
    </span>
  </div>
</div>

                  <select name="working" value={formData.working} onChange={handleChange} className="input">
                    <option value="">Working Status</option>
                    {workingStatus.map((w, i) => (
                      <option key={i} value={w}>
                        {w}
                      </option>
                    ))}
                  </select>
                  {showCustomWorking && (
                    <input
                      name="customWorking"
                      value={formData.customWorking}
                      onChange={handleChange}
                      className="input"
                      placeholder="Working status"
                    />
                  )}
                  <input name="annualIncome" value={formData.annualIncome} onChange={handleChange} placeholder="Annual Income" className="input" />
                </div>
              </div>

              {/* FAMILY DETAILS */}
              <div>
                <h3 className="text-lg font-semibold text-gray-700">Family Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                  <input name="father" value={formData.father} onChange={handleChange} placeholder="Father's name" className="input" />
                  <input name="mother" value={formData.mother} onChange={handleChange} placeholder="Mother's name" className="input" />
                  <input name="brothers" value={formData.brothers} onChange={handleChange} placeholder="Number of brothers" className="input" />
                  <input name="sisters" value={formData.sisters} onChange={handleChange} placeholder="Number of sisters" className="input" />
                  <select name="familyType" value={formData.familyType} onChange={handleChange} className="input">
                    <option value="">Family Type</option>
                    {familyTypes.map((f, i) => (
                      <option key={i} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                  {showCustomFamilyType && (
                    <input
                      name="customFamilyType"
                      value={formData.customFamilyType}
                      onChange={handleChange}
                      className="input"
                      placeholder="Your family type"
                    />
                  )}
                </div>
              </div>

              {/* HOROSCOPE & UPLOADS */}
              <div>
                <h3 className="text-lg font-semibold text-gray-700">Horoscope & Uploads</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                  <select name="rashi" value={formData.rashi} onChange={handleChange} className="input">
                    <option value="">Select Rashi</option>
                    {rashis.map((r, i) => (
                      <option key={i} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                  {showCustomRashi && (
                    <input
                      name="customRashi"
                      value={formData.customRashi}
                      onChange={handleChange}
                      className="input"
                      placeholder="Your Rashi"
                    />
                  )}
                  <select name="nakshatra" value={formData.nakshatra} onChange={handleChange} className="input">
                    <option value="">Select Nakshatra</option>
                    {nakshatras.map((n, i) => (
                      <option key={i} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                  {showCustomNakshatra && (
                    <input
                      name="customNakshatra"
                      value={formData.customNakshatra}
                      onChange={handleChange}
                      className="input"
                      placeholder="Your Nakshatra"
                    />
                  )}

                  {/* ✅ MULTIPLE PHOTOS */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Photos (Select multiple)
                    </label>
                    <input
                      type="file"
                      name="photos"
                      onChange={handleChange}
                      accept="image/*"
                      multiple
                      className="mt-2"
                    />
                  </div>

                  {/* ✅ BIODATA FILE */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Bio Data</label>
                    <input
                      type="file"
                      name="bioData"
                      onChange={handleChange}
                      accept=".pdf,.doc,.docx,.txt"
                      className="mt-2"
                    />
                  </div>
                </div>
              </div>

              {/* CONTACT DETAILS */}
              <div>
                <h3 className="text-lg font-semibold text-gray-700">Contact Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                  <input
                    name="contactNumber"
                    value={formData.contactNumber}
                    onChange={handleChange}
                    placeholder="Contact number"
                    className="input"
                  />
                  <input
                    name="alternativeNumber"
                    value={formData.alternativeNumber}
                    onChange={handleChange}
                    placeholder="Alternative number"
                    className="input"
                  />
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Full address"
                    rows="3"
                    className="input col-span-2"
                  />
                </div>
              </div>

              {/* SUBMIT BUTTONS */}
              <div className="flex items-center justify-between gap-4">
                <button
                  type="submit"
                  className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-6 py-2 rounded-lg shadow"
                >
                  Create Profile
                </button>
                <Link to="/admin/dashboard" className="text-sm text-gray-600">
                  Cancel
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>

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

export default Register;
