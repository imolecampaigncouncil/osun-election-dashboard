"use client";
import { useState } from "react";
const pulseStyle = {
  animation: "pulse 1.5s infinite",
};
export default function OsunMap({ predictionTable }: any) {

  const [hoveredLga, setHoveredLga] = useState<any>(null);
const [selectedLga, setSelectedLga] = useState<any>(null);

  const getPartyColor = (lga: string) => {

  const row = getLgaData(lga);

  if (!row) return "#bdc3c7";

  const margin = Math.abs(
    row.accordProjected -
    row.apcProjected
  );

  // BATTLEGROUND
  if (margin < 1000) {
    return "#f1c40f";
  }

  // ACCORD ZONES
  if (row.predictedWinner === "ACCORD") {

    // SAFE ACCORD
    if (margin > 5000) {
      return "#145a32";
    }

    // LEAN ACCORD
    return "#2ecc71";
  }

  // APC ZONES
  if (row.predictedWinner === "APC") {

    // SAFE APC
    if (margin > 5000) {
      return "#922b21";
    }

    // LEAN APC
    return "#e74c3c";
  }

  return "#bdc3c7";
};


  const getLgaData = (lga: string) => {
    return predictionTable.find(
      (item: any) => item.lga === lga
    );
  };

  const isBattleground = (lga: string) => {
  const row = getLgaData(lga);

  if (!row) return false;

  return (
    Math.abs(
      row.accordProjected -
      row.apcProjected
    ) < 1000
  );
};

const lgas = [
  {
    name: "OSOGBO",
    points: "310,170 380,160 400,220 340,250 290,220",
    labelX: 320,
    labelY: 210,
    textColor: "white",
  },

  {
    name: "EDE NORTH",
    points: "220,260 300,250 310,320 240,340 190,300",
    labelX: 210,
    labelY: 300,
    textColor: "black",
  },

  {
    name: "IFE CENTRAL",
    points: "470,260 560,250 590,330 500,360 450,300",
    labelX: 485,
    labelY: 310,
    textColor: "white",
  },

  {
    name: "ILESA EAST",
    points: "470,140 560,120 590,190 520,230 450,200",
    labelX: 475,
    labelY: 180,
    textColor: "white",
  },

  {
    name: "IWO",
    points: "120,170 220,160 230,240 140,250 100,210",
    labelX: 140,
    labelY: 210,
    textColor: "white",
  },

  {
    name: "EJIGBO",
    points: "170,90 260,90 270,150 190,170 140,130",
    labelX: 180,
    labelY: 130,
    textColor: "white",
  },

  {
    name: "IFELODUN",
    points: "320,80 400,70 430,130 360,150 300,120",
    labelX: 330,
    labelY: 120,
    textColor: "white",
  },

  {
    name: "ILA",
    points: "450,60 560,50 590,120 500,140 430,100",
    labelX: 470,
    labelY: 100,
    textColor: "white",
  },

  {
    name: "IFE EAST",
    points: "570,250 670,260 690,340 610,360 560,310",
    labelX: 590,
    labelY: 310,
    textColor: "white",
  },

  {
    name: "BORIPE",
    points: "350,120 430,110 450,180 380,200 330,170",
    labelX: 360,
    labelY: 160,
    textColor: "white",
  },

  {
  name: "EDE SOUTH",
  points: "180,320 260,320 280,390 210,420 150,380",
  labelX: 180,
  labelY: 370,
  textColor: "white",
},

{
  name: "AYEDIRE",
  points: "80,250 160,240 170,320 100,340 60,290",
  labelX: 90,
  labelY: 290,
  textColor: "white",
},

{
  name: "OLA OLUWA",
  points: "70,120 140,110 160,180 100,200 50,160",
  labelX: 75,
  labelY: 160,
  textColor: "white",
},

{
  name: "ATAKUMOSA EAST",
  points: "560,170 650,170 680,250 610,280 540,230",
  labelX: 560,
  labelY: 230,
  textColor: "white",
},

{
  name: "ATAKUMOSA WEST",
  points: "490,180 570,170 590,240 520,260 470,220",
  labelX: 490,
  labelY: 225,
  textColor: "white",
},

{
  name: "IFE NORTH",
  points: "560,330 670,340 700,420 610,440 540,390",
  labelX: 575,
  labelY: 390,
  textColor: "white",
},

{
  name: "IFE SOUTH",
  points: "470,360 570,350 600,440 500,470 430,420",
  labelX: 490,
  labelY: 420,
  textColor: "white",
},

{
  name: "OBOKUN",
  points: "580,70 700,80 730,160 650,180 570,130",
  labelX: 610,
  labelY: 130,
  textColor: "white",
},

{
  name: "ORIADE",
  points: "650,180 740,200 760,300 680,320 620,260",
  labelX: 670,
  labelY: 260,
  textColor: "white",
},

{
  name: "IREPODUN",
  points: "420,20 520,20 560,70 480,90 410,60",
  labelX: 440,
  labelY: 55,
  textColor: "white",
},

{
  name: "BOLUWADURO",
  points: "360,70 440,70 460,120 390,140 340,100",
  labelX: 390,
  labelY: 95,
  textColor: "white",
},

{
  name: "IREWOLE",
  points: "120,300 200,290 220,360 150,390 90,350",
  labelX: 120,
  labelY: 350,
  textColor: "white",
},

{
  name: "ISOKAN",
  points: "230,90 320,90 340,150 260,170 210,130",
  labelX: 250,
  labelY: 130,
  textColor: "white",
},

{
  name: "AYEDAADE",
  points: "620,120 700,130 720,210 650,230 590,180",
  labelX: 630,
  labelY: 180,
  textColor: "white",
},

{
  name: "ODO OTIN",
  points: "320,0 420,0 450,50 380,80 300,40",
  labelX: 350,
  labelY: 30,
  textColor: "white",
},

{
  name: "OROLU",
  points: "40,160 110,150 130,220 70,240 20,200",
  labelX: 40,
  labelY: 200,
  textColor: "white",
},

{
  name: "OLORUNDA",
  points: "260,140 340,130 360,200 300,220 240,180",
  labelX: 270,
  labelY: 180,
  textColor: "white",
},

{
  name: "EGBEDORE",
  points: "300,40 380,40 400,90 340,110 280,80",
  labelX: 310,
  labelY: 80,
  textColor: "white",
},

{
  name: "IFEDAYO",
  points: "540,0 640,0 670,60 580,90 520,40",
  labelX: 550,
  labelY: 40,
  textColor: "white",
},

{
  name: "ILESA WEST",
  points: "570,70 690,70 720,140 620,170 540,120",
  labelX: 570,
  labelY: 110,
  textColor: "white",
},

];

  return (
    <div
      className="card"
      style={{
        marginTop: "20px",
      }}
    >
      <h2>Osun State Political Map</h2>

      <svg
        viewBox="0 0 800 500"
        style={{
          width: "100%",
          height: "650px",
          background: "#f8f9fa",
          borderRadius: "12px",
        }}
      >
        {/* OUTER OSUN SHAPE */}
        <polygon
          points="120,80 650,60 720,180 700,380 500,450 220,420 100,300"
          fill="#ecf0f1"
          stroke="#bdc3c7"
          strokeWidth="4"
        />

    {lgas.map((lga) => (
  <g key={lga.name}>

    <polygon
      points={lga.points}

      fill={getPartyColor(lga.name)}

      style={{
  ...(isBattleground(lga.name)
    ? pulseStyle
    : {}),

  cursor: "pointer",

  transition: "0.3s",
}}

      onMouseEnter={() =>
        setHoveredLga(getLgaData(lga.name))
      }

      onMouseLeave={() =>
        setHoveredLga(null)
      }

      onClick={() =>
        setSelectedLga(getLgaData(lga.name))
      }

      stroke="white"
      strokeWidth="3"
      opacity={
  hoveredLga?.lga === lga.name
    ? 0.8
    : 1
}
    />

    <text
      x={lga.labelX}
      y={lga.labelY}
      fill={lga.textColor}
      fontSize="12"
    >
      {lga.name}
    </text>

  </g>
))}
        </svg>
        

      {hoveredLga && (
        <div
          style={{
            marginTop: "15px",
            padding: "15px",
            background: "#f8f9fa",
            borderRadius: "10px",
            border: "1px solid #ddd",
          }}
        >
          <h3>{hoveredLga.lga}</h3>

          <p>
            <strong>ACCORD:</strong>{" "}
            {hoveredLga.accordProjected}
          </p>

          <p>
            <strong>APC:</strong>{" "}
            {hoveredLga.apcProjected}
          </p>

          <p>
            <strong>Winner:</strong>{" "}
            {hoveredLga.predictedWinner}
          </p>
        </div>
      )}
      {selectedLga && (
  <div
    style={{
      marginTop: "20px",
      padding: "20px",
      background: "white",
      borderRadius: "12px",
      border: "2px solid #ddd",
    }}
  >
    <h2>
      {selectedLga.lga} Intelligence Report
    </h2>

    <p>
      <strong>Projected ACCORD:</strong>{" "}
      {selectedLga.accordProjected}
    </p>

    <p>
      <strong>Projected APC:</strong>{" "}
      {selectedLga.apcProjected}
    </p>

    <p>
      <strong>Predicted Winner:</strong>{" "}
      {selectedLga.predictedWinner}
    </p>

    <p>
      <strong>Victory Margin:</strong>{" "}
      {Math.abs(
        selectedLga.accordProjected -
        selectedLga.apcProjected
      )}
    </p>

    <hr style={{ margin: "15px 0" }} />

    <h3>Strategic Assessment</h3>

    <p>
      {Math.abs(
        selectedLga.accordProjected -
        selectedLga.apcProjected
      ) < 1000
        ? "Highly competitive battleground requiring intensive mobilization."
        : selectedLga.predictedWinner === "ACCORD"
        ? "PDP stronghold. Focus on turnout protection."
        : "APC advantage area. Requires aggressive voter conversion."}
    </p>
  </div>
)}
    </div>
  );
}