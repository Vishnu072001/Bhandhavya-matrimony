import React, { useMemo, useState } from 'react';

const profiles = [
  { id: 1, name: 'Rahul', gender: 'Male', age: 28, qualification: 'B.Tech', birth: '1997-03-12', place: 'Bangalore', height: 172 },
  { id: 2, name: 'Suresh', gender: 'Male', age: 25, qualification: 'MBA', birth: '1999-08-22', place: 'Mysore', height: 168 },
  { id: 3, name: 'Priya', gender: 'Female', age: 24, qualification: 'B.Sc', birth: '2000-01-10', place: 'Chennai', height: 160 },
  { id: 4, name: 'Anjali', gender: 'Female', age: 27, qualification: 'M.Tech', birth: '1997-06-18', place: 'Hyderabad', height: 165 },
  { id: 5, name: 'Kavya', gender: 'Female', age: 26, qualification: 'MBA', birth: '1998-11-02', place: 'Bangalore', height: 162 },
];

const sortFunctions = {
  age: (a, b) => a.age - b.age,
  education: (a, b) => a.qualification.localeCompare(b.qualification),
  height: (a, b) => a.height - b.height,
};

const ProfileCard = ({ p, selected, onSelect }) => (
  <div
    onClick={() => onSelect(p)}
    className={`p-3 rounded border cursor-pointer mb-3 ${selected ? 'border-blue-500 bg-blue-50' : 'border-gray-200 bg-white'}`}
  >
    <div className="flex items-center justify-between">
      <h3 className="font-semibold">{p.name}</h3>
      <span className="text-sm text-gray-500">{p.age} yrs</span>
    </div>
    <div className="text-sm text-gray-600">{p.qualification} • {p.place}</div>
    <div className="text-sm text-gray-600">Height: {p.height} cm</div>
  </div>
);

const ProfileMatch = () => {
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [minHeight, setMinHeight] = useState('');
  const [maxHeight, setMaxHeight] = useState('');

  const [selectedMale, setSelectedMale] = useState(null);
  const [selectedFemale, setSelectedFemale] = useState(null);

  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    return profiles.filter((p) => {
      if (s && !p.name.toLowerCase().includes(s) && !p.place.toLowerCase().includes(s)) return false;
      if (minHeight && p.height < Number(minHeight)) return false;
      if (maxHeight && p.height > Number(maxHeight)) return false;
      return true;
    });
  }, [search, minHeight, maxHeight]);

  const males = useMemo(() => {
    const arr = filtered.filter((p) => p.gender === 'Male');
    if (sortBy && sortFunctions[sortBy]) return [...arr].sort(sortFunctions[sortBy]);
    return arr;
  }, [filtered, sortBy]);

  const females = useMemo(() => {
    const arr = filtered.filter((p) => p.gender === 'Female');
    if (sortBy && sortFunctions[sortBy]) return [...arr].sort(sortFunctions[sortBy]);
    return arr;
  }, [filtered, sortBy]);

  const quickMatch = () => {
    // naive matching: pair selected male with selected female; if none selected, pick closest by age
    if (!selectedMale && !selectedFemale) {
      if (males.length && females.length) {
        setSelectedMale(males[0]);
        setSelectedFemale(females[0]);
      }
      return;
    }

    if (selectedMale && !selectedFemale) {
      // pick female with closest age
      let best = null;
      let bestDiff = Infinity;
      females.forEach((f) => {
        const diff = Math.abs(f.age - selectedMale.age);
        if (diff < bestDiff) {
          best = f; bestDiff = diff;
        }
      });
      if (best) setSelectedFemale(best);
      return;
    }

    if (!selectedMale && selectedFemale) {
      let best = null;
      let bestDiff = Infinity;
      males.forEach((m) => {
        const diff = Math.abs(m.age - selectedFemale.age);
        if (diff < bestDiff) { best = m; bestDiff = diff; }
      });
      if (best) setSelectedMale(best);
      return;
    }
  };

  const clearSelection = () => {
    setSelectedMale(null);
    setSelectedFemale(null);
  };

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <div className="mb-6 flex flex-col md:flex-row md:items-center gap-3">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name or place..."
          className="p-2 border rounded w-full md:w-1/3"
        />

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="p-2 border rounded w-full md:w-1/5">
          <option value="">Sort By</option>
          <option value="age">Age</option>
          <option value="education">Education</option>
          <option value="height">Height</option>
        </select>

        <div className="flex gap-2 items-center">
          <input type="number" placeholder="Min height" value={minHeight} onChange={(e) => setMinHeight(e.target.value)} className="p-2 border rounded w-24" />
          <input type="number" placeholder="Max height" value={maxHeight} onChange={(e) => setMaxHeight(e.target.value)} className="p-2 border rounded w-24" />
        </div>

        <div className="flex gap-2">
          <button onClick={quickMatch} className="px-3 py-2 bg-blue-600 text-white rounded">Quick Match</button>
          <button onClick={clearSelection} className="px-3 py-2 bg-gray-200 rounded">Clear</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-bold text-blue-600 mb-4">Male</h2>
          <div style={{ maxHeight: 560 }} className="overflow-auto">
            {males.length ? males.map((m) => (
              <ProfileCard key={m.id} p={m} selected={selectedMale?.id === m.id} onSelect={setSelectedMale} />
            )) : <div className="text-gray-500">No male profiles found</div>}
          </div>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-bold text-pink-600 mb-4">Female</h2>
          <div style={{ maxHeight: 560 }} className="overflow-auto">
            {females.length ? females.map((f) => (
              <ProfileCard key={f.id} p={f} selected={selectedFemale?.id === f.id} onSelect={setSelectedFemale} />
            )) : <div className="text-gray-500">No female profiles found</div>}
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-2">Selected Match</h3>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 p-3 border rounded">
            <div className="text-sm text-gray-600">Male</div>
            {selectedMale ? (
              <div>
                <div className="font-semibold">{selectedMale.name}</div>
                <div className="text-sm">{selectedMale.age} yrs • {selectedMale.qualification} • {selectedMale.height} cm</div>
              </div>
            ) : <div className="text-gray-500">No male selected</div>}
          </div>

          <div className="flex-1 p-3 border rounded">
            <div className="text-sm text-gray-600">Female</div>
            {selectedFemale ? (
              <div>
                <div className="font-semibold">{selectedFemale.name}</div>
                <div className="text-sm">{selectedFemale.age} yrs • {selectedFemale.qualification} • {selectedFemale.height} cm</div>
              </div>
            ) : <div className="text-gray-500">No female selected</div>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileMatch;
