import React, { useState } from "react";

const candidates = [
  { id: 1, name: "Rahul", gender: "Male", age: 28, qualification: "B.Tech", birth: "1997-03-12", place: "Bangalore" },
  { id: 2, name: "Suresh", gender: "Male", age: 25, qualification: "MBA", birth: "1999-08-22", place: "Mysore" },
  { id: 3, name: "Priya", gender: "Female", age: 24, qualification: "B.Sc", birth: "2000-01-10", place: "Chennai" },
  { id: 4, name: "Anjali", gender: "Female", age: 27, qualification: "M.Tech", birth: "1997-06-18", place: "Hyderabad" },
];

const CandidatesPage = () => {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("");

  const filterAndSort = (gender) => {
    return candidates
      .filter((c) => c.gender === gender && c.name.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => {
        if (sortBy === "age") return a.age - b.age;
        if (sortBy === "qualification") return a.qualification.localeCompare(b.qualification);
        if (sortBy === "birth") return new Date(a.birth) - new Date(b.birth);
        if (sortBy === "place") return a.place.localeCompare(b.place);
        return 0;
      });
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Search and Sort Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
        <input
          type="text"
          placeholder="Search candidates..."
          className="p-2 border rounded w-full md:w-1/3 mb-3 md:mb-0"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="p-2 border rounded w-full md:w-1/4"
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="">Sort By</option>
          <option value="age">Age</option>
          <option value="qualification">Qualification</option>
          <option value="birth">Birth Date</option>
          <option value="place">Place</option>
        </select>
      </div>

      {/* Two Sections for Male and Female */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Male Candidates */}
        <div className="bg-white shadow-lg p-4 rounded-lg">
          <h2 className="text-xl font-bold text-blue-600 mb-4">Male Candidates</h2>
          {filterAndSort("Male").map((c) => (
            <div key={c.id} className="border-b py-3">
              <h3 className="font-semibold">{c.name}</h3>
              <p>Age: {c.age}</p>
              <p>Qualification: {c.qualification}</p>
              <p>Birth: {c.birth}</p>
              <p>Place: {c.place}</p>
            </div>
          ))}
        </div>

        {/* Female Candidates */}
        <div className="bg-white shadow-lg p-4 rounded-lg">
          <h2 className="text-xl font-bold text-pink-600 mb-4">Female Candidates</h2>
          {filterAndSort("Female").map((c) => (
            <div key={c.id} className="border-b py-3">
              <h3 className="font-semibold">{c.name}</h3>
              <p>Age: {c.age}</p>
              <p>Qualification: {c.qualification}</p>
              <p>Birth: {c.birth}</p>
              <p>Place: {c.place}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CandidatesPage;