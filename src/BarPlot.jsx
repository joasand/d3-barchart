import { scaleBand, scaleLinear } from 'd3';

// All data for calculating the max value
const allData = [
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

const continentColors = {
//   "Europe": "#4682b4",
//   "Asia": "#50c878",
//   "North America": "#ff6b6b",
//   "South America": "#ffa500",
//   "Oceania": "#9b59b6",
  "Europe": "#cea567",
  "Asia": "#dc421c",
  "North America": "#424436",
  "South America": "#3da38d",
  "Oceania": "#4682b4",
};

function Barplot({ data, hoveredContinent }) {
  const barHeight = 16;
  const barPadding = 3;
  const margin = { top: 20, right: 20, bottom: 20, left: 150 };
  const width = 700;
  const totalHeight = data.length * (barHeight + barPadding) + margin.top + margin.bottom;
  const height = Math.max(totalHeight, 600);
  
  const innerWidth = width - margin.left - margin.right;

  // Fixed bar positions based on index
  const getYPosition = (index) => margin.top + index * (barHeight + barPadding);

  // Use max from all data, not just filtered data
  const maxStudents = Math.max(...allData.map(d => d.students), 1);

  const xScale = scaleLinear()
    .domain([0, maxStudents])
    .range([0, innerWidth]);

  return (
    <svg width={width} height={height}>
      {/* Country names */}
      {data.map((d, i) => (
        <text
          key={`label-${i}`}
          x={margin.left - 10}
          y={getYPosition(i) + barHeight / 2}
          textAnchor="end"
          dominantBaseline="middle"
          fontSize="12"
        >
          {d.country}
        </text>
      ))}

      {/* Bars */}
      {data.map((d, i) => {
        let barColor = continentColors[d.continent] || "#ccc";
        if (hoveredContinent && d.continent !== hoveredContinent) {
          barColor = "#ccc";
        }
        return (
          <rect
            key={`bar-${i}`}
            x={margin.left}
            y={getYPosition(i)}
            width={xScale(d.students)}
            height={barHeight}
            fill={barColor}
            opacity="0.8"
            ry="2"
          />
        );
      })}

      {/* Value labels on bars */}
      {data.map((d, i) => (
        <text
          key={`value-${i}`}
          x={margin.left + xScale(d.students) + 5}
          y={getYPosition(i) + barHeight / 2}
          dominantBaseline="middle"
          fontSize="12"
          fill="#333"
        >
          {d.students}
        </text>
      ))}

      {/* Annotation for Norway */}
      {data.some(d => d.country === "Norway") && (
        <>
          {/* Arrow */}
          <line
            x1={margin.left + xScale(data.find(d => d.country === "Norway").students) + 50}
            y1={getYPosition(data.findIndex(d => d.country === "Norway")) + barHeight / 2 - 15}
            x2={margin.left + xScale(data.find(d => d.country === "Norway").students) + 20}
            y2={getYPosition(data.findIndex(d => d.country === "Norway")) + barHeight / 2}
            stroke="#333"
            strokeWidth="2"
            markerEnd="url(#arrowhead)"
          />
          {/* Arrow marker definition */}
          <defs>
            <marker
              id="arrowhead"
              markerWidth="10"
              markerHeight="10"
              refX="9"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 10 3, 0 6" fill="#333" />
            </marker>
          </defs>
          {/* Text annotation */}
          <text
            x={margin.left + xScale(data.find(d => d.country === "Norway").students) + 52}
            y={getYPosition(data.findIndex(d => d.country === "Norway")) + barHeight / 2 - 15}
            fontSize="12"
            fill="#333"
            fontWeight="bold"
          >
            This is me!
          </text>
        </>
      )}
    </svg>
  );
}

export default Barplot;
