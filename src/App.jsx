import { useState, useMemo } from 'react'
import './App.css'
import Barplot from './BarPlot'

const data = [
  { country: "United States", students: 68, continent: "North America" },
  { country: "France", students: 21, continent: "Europe" },
  { country: "United Kingdom", students: 21, continent: "Europe" },
  { country: "Germany", students: 20, continent: "Europe" },
  { country: "Switzerland", students: 13, continent: "Europe" },
  { country: "Spain", students: 10, continent: "Europe" },
  { country: "Netherlands", students: 9, continent: "Europe" },
  { country: "India", students: 9, continent: "Asia" },
  { country: "Singapore", students: 8, continent: "Asia" },
  { country: "Ireland", students: 8, continent: "Europe" },
  { country: "Sweden", students: 7, continent: "Europe" },
  { country: "Australia", students: 7, continent: "Oceania" },
  { country: "Canada", students: 6, continent: "North America" },
  { country: "Finland", students: 5, continent: "Europe" },
  { country: "Mexico", students: 4, continent: "North America" },
  { country: "Brazil", students: 4, continent: "South America" },
  { country: "Saudi Arabia", students: 3, continent: "Asia" },
  { country: "Romania", students: 3, continent: "Europe" },
  { country: "Philippines", students: 3, continent: "Asia" },
  { country: "New Zealand", students: 3, continent: "Oceania" },
  { country: "Norway", students: 1, continent: "Europe" },
];

const continents = ["Europe", "Asia", "North America", "South America", "Oceania"];

function App() {
  const [selectedContinent, setSelectedContinent] = useState(null);
  const [hoveredContinent, setHoveredContinent] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("value-desc"); // "value-asc", "value-desc", "alphabetical"

  // Filter and sort data
  const filteredData = useMemo(() => {
    let result = data;

    // Apply continent filter
    if (selectedContinent) {
      result = result.filter(d => d.continent === selectedContinent);
    }

    // Apply search filter
    if (searchQuery) {
      result = result.filter(d =>
        d.country.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply sorting
    if (sortBy === "value-asc") {
      result = [...result].sort((a, b) => a.students - b.students);
    } else if (sortBy === "value-desc") {
      result = [...result].sort((a, b) => b.students - a.students);
    } else if (sortBy === "alphabetical") {
      result = [...result].sort((a, b) => a.country.localeCompare(b.country));
    }

    return result;
  }, [selectedContinent, searchQuery, sortBy]);

  return (
    <>
      <h1 style={{ marginTop: "40px", marginBottom: "32px", color: "#1a1a1a", fontWeight: "bold"}}>
        STUDENTS BY COUNTRY
      </h1>

      {/* Stat Cards */}
      <div
        style={{
          display: "flex",
          gap: "24px",
          marginBottom: "40px",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            padding: "16px 16px 26px 16px",
            backgroundColor: "#f8f9fa",
            borderRadius: "12px",
            border: "1px solid #e9ecef",
            width: "150px",
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.06)",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: "11px", color: "#6c757d", marginBottom: "12px", fontWeight: "500", textTransform: "uppercase", letterSpacing: "0.5px" }}>
            Total Countries
          </div>
          <div style={{ fontSize: "36px", fontWeight: "700", color: "#000000" }}>
            {filteredData.length}
          </div>
        </div>

        <div
          style={{
            padding: "16px 16px 26px 16px",
            backgroundColor: "#f8f9fa",
            borderRadius: "12px",
            border: "0.5px solid #e9ecef",
            width: "150px",
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.06)",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: "11px", color: "#6c757d", marginBottom: "12px", fontWeight: "500", textTransform: "uppercase", letterSpacing: "0.5px" }}>
            Total Students
          </div>
          <div style={{ fontSize: "36px", fontWeight: "700", color: "#000000" }}>
            {filteredData.reduce((sum, d) => sum + d.students, 0)}
          </div>
        </div>
      </div>

      <div style={{ marginBottom: "40px", display: "flex", flexDirection: "column", alignItems: "center" }}>
        {/* Search Field */}
        <div style={{ marginBottom: "24px", width: "100%", display: "flex", justifyContent: "center" }}>
          <input
            type="text"
            placeholder="Search for countries..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              padding: "12px 16px",
              fontSize: "14px",
              borderRadius: "8px",
              border: "1px solid #d0d0d0",
              width: "100%",
              maxWidth: "400px",
              backgroundColor: "#fafafa",
              color: "#333",
            }}
          />
        </div>

        {/* Continent Filter Pills */}
        <div style={{ marginBottom: "24px", display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "center", maxWidth: "600px" }}>
          <button
            onClick={() => setSelectedContinent(null)}
            onMouseEnter={() => setHoveredContinent(null)}
            onMouseLeave={() => setHoveredContinent(null)}
            style={{
              padding: "10px 18px",
              borderRadius: "24px",
              border: selectedContinent === null ? "2px solid #464646" : "1px solid #d0d0d0",
              backgroundColor: selectedContinent === null ? "#464646" : "#ffffff",
              color: selectedContinent === null ? "#ffffff" : "#464646",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: selectedContinent === null ? "600" : "500",
            }}
          >
            All
          </button>
          {continents.map(continent => (
            <button
              key={continent}
              onClick={() => setSelectedContinent(continent)}
              onMouseEnter={() => setHoveredContinent(continent)}
              onMouseLeave={() => setHoveredContinent(null)}
              style={{
                padding: "10px 18px",
                borderRadius: "24px",
                border: selectedContinent === continent ? "2px solid #464646" : "1px solid #d0d0d0",
                backgroundColor: selectedContinent === continent ? "#464646" : "#ffffff",
                color: selectedContinent === continent ? "#ffffff" : "#1a1a1a",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: selectedContinent === continent ? "600" : "500",
              }}
            >
              {continent}
            </button>
          ))}
        </div>

        {/* Sort Buttons */}
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "center" }}>
          <button
            onClick={() => setSortBy("value-desc")}
            style={{
              padding: "10px 18px",
              borderRadius: "8px",
              border: sortBy === "value-desc" ? "2px solid #464646" : "1px solid #d0d0d0",
              backgroundColor: sortBy === "value-desc" ? "#464646" : "#ffffff",
              color: sortBy === "value-desc" ? "#ffffff" : "#1a1a1a",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: sortBy === "value-desc" ? "600" : "500",
            }}
          >
            Value (High to Low)
          </button>
          <button
            onClick={() => setSortBy("value-asc")}
            style={{
              padding: "10px 18px",
              borderRadius: "8px",
              border: sortBy === "value-asc" ? "2px solid #464646" : "1px solid #d0d0d0",
              backgroundColor: sortBy === "value-asc" ? "#464646" : "#ffffff",
              color: sortBy === "value-asc" ? "#ffffff" : "#1a1a1a",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: sortBy === "value-asc" ? "600" : "500",
            }}
          >
            Value (Low to High)
          </button>
          <button
            onClick={() => setSortBy("alphabetical")}
            style={{
              padding: "10px 18px",
              borderRadius: "8px",
              border: sortBy === "alphabetical" ? "2px solid #4682b4" : "1px solid #d0d0d0",
              backgroundColor: sortBy === "alphabetical" ? "#4682b4" : "#ffffff",
              color: sortBy === "alphabetical" ? "#ffffff" : "#1a1a1a",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: sortBy === "alphabetical" ? "600" : "500",
            }}
          >
            Alphabetical
          </button>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "center", marginBottom: "40px" }}>
        <Barplot data={filteredData} hoveredContinent={hoveredContinent} />
      </div>
    </>
  )
}

export default App
