"use client";

import OsunMap from "./components/OsunMap";
import dynamic from "next/dynamic";
import { useState } from "react";
const Plot = dynamic(() => import("react-plotly.js"), {
  ssr: false,
});
import data from "../data/electionData.json";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell
} from "recharts";

export default function Home() {
  const [year, setYear] = useState(2022);
  const [pdpBoost, setPdpBoost] = useState(0.05);
  const [turnoutBoost, setTurnoutBoost] =
  useState(0);
  const [targetLga, setTargetLga] =
  useState("OSOGBO");

const [lgaBoosts, setLgaBoosts] =
  useState<any>({});

  const [apcBoost, setApcBoost] = useState(0);
  const filtered = data.filter(
    (d: any) => Number(d.year) === Number(year)
  );

  // CALCULATE PARTY TOTALS
  const partyTotals: any = {};

  filtered.forEach((item: any) => {
    partyTotals[item.party] =
      (partyTotals[item.party] || 0) + Number(item.votes);
  });

  const chartData = Object.keys(partyTotals).map((party) => ({
    party,
    votes: partyTotals[party],
  }));

  // BUILD LGA RESULTS
  const lgaResults: any = {};

  filtered.forEach((item: any) => {
    if (!item.lga || !item.party) return;

    if (!lgaResults[item.lga]) {
      lgaResults[item.lga] = {};
    }

    lgaResults[item.lga][item.party] =
      (lgaResults[item.lga][item.party] || 0) + Number(item.votes);
  });

  // BUILD TABLE DATA
  const lgaTable = Object.keys(lgaResults).map((lga) => {
    const pdp = Number(lgaResults[lga]["PDP"] || 0);
    const apc = Number(lgaResults[lga]["APC"] || 0);

    let winner = "Tie";
    if (pdp > apc) winner = "PDP";
    if (apc > pdp) winner = "APC";

    const margin = Math.abs(pdp - apc);

    const isBattleground = margin < 1000;

    return { lga, pdp, apc, winner, margin, isBattleground };
  });

  // 🔮 PREDICTION ENGINE

const predictionTable = lgaTable.map((row: any) => {

  const accordProjected = Math.round(
  row.pdp *
  (
    1 +
    pdpBoost +
    turnoutBoost +

    (
  lgaBoosts[
    row.lga.toUpperCase()
  ] || 0
)
  )
);

  const apcProjected = Math.round(
  row.apc *
  (
    1 +
    apcBoost +
    turnoutBoost +

    (
  lgaBoosts[
    row.lga.toUpperCase()
  ] || 0
)
  )
);

  let predictedWinner = "Tie";

  if (accordProjected > apcProjected)
    predictedWinner = "ACCORD";

  if (apcProjected > accordProjected)
    predictedWinner = "APC";

  return {
    lga: row.lga,
    accordProjected,
    apcProjected,
    predictedWinner,
  };

});

const statewideTotals = predictionTable.reduce(
  (acc: any, row: any) => {

    acc.accord += row.accordProjected || 0;

    acc.apc += row.apcProjected || 0;

    return acc;

  },
  {
    accord: 0,
    apc: 0,
  }
);

const statewideWinner =
  statewideTotals.accord >
  statewideTotals.apc
    ? "ACCORD"
    : statewideTotals.apc >
      statewideTotals.accord
    ? "APC"
    : "TIE";

const statewideMargin = Math.abs(
  statewideTotals.accord -
  statewideTotals.apc
);



  // 📊 STRATEGIC INSIGHTS

  const summary = predictionTable.reduce(
    (acc: any, row: any) => {
      if (row.predictedWinner === "ACCORD")
  acc.accordWins++;
      if (row.predictedWinner === "APC") acc.apcWins++;
      return acc;
    },
    { accordWins: 0, apcWins: 0 }
  );

  const leadingParty =
    summary.accordWins > summary.apcWins
      ? "ACCORD"
      : summary.apcWins > summary.accordWins
        ? "APC"
        : "Tie";

  const battlegroundCount = lgaTable.filter(
    (row: any) => row.isBattleground
  ).length;
const totalVotes =
  statewideTotals.accord +
  statewideTotals.apc;

const accordShare =
  statewideTotals.accord /
  totalVotes;

const apcShare =
  statewideTotals.apc /
  totalVotes;

// Probability model
const accordProbability = Math.min(
  95,
  Math.max(
    5,
    Math.round(
      accordShare * 100 +
      (summary.accordWins * 0.5)
    )
  )
);
const apcProbability =
  100 - accordProbability;

const stateResults: any = {
  Osun: "PDP",
  Lagos: "APC",
  Oyo: "PDP",
  Ogun: "APC",
  Kano: "APC",
};

console.log(predictionTable);


  return (
    <div className="container">

      {/* HEADER */}
      <div style={{
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "20px",
  paddingBottom: "10px",
  borderBottom: "2px solid #eee",
}}>

<div className="card">

  <h2>2026 Statewide Projection</h2>

  <div
    style={{
      display: "grid",
      gridTemplateColumns:
        "repeat(auto-fit, minmax(180px, 1fr))",
      gap: "20px",
      marginTop: "20px",
    }}
  >

    <div>
      <small>Projected Winner</small>
      <h2
  style={{
    color:
      statewideWinner === "ACCORD"
        ? "#2ecc71"
        : "#e74c3c",
  }}
>
  {statewideWinner}
</h2>
    </div>

    <div>
      <small>Accord Votes</small>
      <h2>
        {statewideTotals.accord.toLocaleString()}
      </h2>
    </div>

    <div>
      <small>APC Votes</small>
      <h2>
        {statewideTotals.apc.toLocaleString()}
      </h2>
    </div>

    <div>
      <small>Victory Margin</small>
      <h2>
        {statewideMargin.toLocaleString()}
      </h2>
    </div>

    <div>
      <small>Battleground LGAs</small>
      <h2>{battlegroundCount}</h2>
    </div>
<div>
  <small>Accord Win Probability</small>

  <h2 style={{ color: "#2ecc71" }}>
  {accordProbability}%
</h2>
</div>

<div>
  <small>APC Win Probability</small>
    <h2 style={{ color: "#e74c3c" }}>
  {apcProbability}%
  </h2>
</div>
  </div>
</div>

        <div>
          <h1 style={{ margin: 0 }}>Osun Election Intelligence Dashboard</h1>
          <small style={{ color: "#666" }}>
            Data-driven insights and simulation model
          </small>
        </div>

        <div>

  <button
    style={{
      background:
        year === 2018
          ? "#145a32"
          : "#2ecc71",
    }}
    onClick={() => setYear(2018)}
  >
    2018
  </button>

  <button
    style={{
      background:
        year === 2022
          ? "#145a32"
          : "#2ecc71",
    }}
    onClick={() => setYear(2022)}
  >
    2022
  </button>

</div>
</div>
      {/* CONTROL PANEL */}
      <div className="card">
        <h2>Simulation Panel</h2>

        <div style={{ display: "flex", gap: "40px", marginTop: "15px" }}>
          <div>
            <strong>PDP Advantage</strong><br />
            <input
              type="range"
              min="0"
              max="0.3"
              step="0.01"
              value={pdpBoost}
              onChange={(e) => setPdpBoost(Number(e.target.value))}
            />
            <div>{Math.round(pdpBoost * 100)}%</div>
          </div>

          <div>
            <strong>APC Advantage</strong><br />
            <input
              type="range"
              min="0"
              max="0.3"
              step="0.01"
              value={apcBoost}
              onChange={(e) => setApcBoost(Number(e.target.value))}
            />
            <div>{Math.round(apcBoost * 100)}%</div>
          </div>
        </div>
      </div>
<div>
  <strong>Statewide Turnout</strong>
  <br />

<div>

  <strong>Target LGA</strong>

  <br />

  <select
    value={targetLga}
    onChange={(e) =>
      setTargetLga(e.target.value)
    }
  >

    {predictionTable.map((row: any) => (
      <option
        key={row.lga}
        value={row.lga}
      >
        {row.lga}
      </option>
    ))}
  </select>
</div>

<div>

  <strong>Target LGA Boost</strong>

  <br />

  <input
    type="range"
    min="-0.3"
    max="0.3"
    step="0.01"
    value={
  lgaBoosts[
    targetLga.toUpperCase()
  ] || 0
}
    onChange={(e) =>

  setLgaBoosts({

    ...lgaBoosts,

    [targetLga.toUpperCase()]:
      Number(e.target.value),

  })

}
  />

  <div>
    {
  Math.round(
    (
      lgaBoosts[
        targetLga.toUpperCase()
      ] || 0
    ) * 100
  )
}%
  </div>

</div>

  <input
    type="range"
    min="-0.2"
    max="0.3"
    step="0.01"
    value={turnoutBoost}
    onChange={(e) =>
      setTurnoutBoost(
        Number(e.target.value)
      )
    }    
  />
  <div>
    {Math.round(turnoutBoost * 100)}%
  </div>
</div>
      {/* GRID LAYOUT */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "2fr 1fr",
        gap: "20px",
        marginTop: "20px"
      }}>

        {/* LEFT */}
        <div>

          {/* CHART */}
          <div className="card">
            <h2>Vote Distribution</h2>

            <div style={{ width: "100%", height: 300 }}>
              <ResponsiveContainer>
                <BarChart data={chartData}>
                  <XAxis dataKey="party" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="votes">
                    {chartData.map((entry, index) => (
                      <Cell
                        key={index}
                        fill={entry.party === "PDP" ? "#2ecc71" : "#e74c3c"}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* RIGHT */}
        <div>
          <div className="card">
            <h2>Strategic Overview</h2>

            <p><strong>Leading Party:</strong> {leadingParty}</p>
            <p>ACCORD LGAs: {summary.accordWins}</p>
            <p>APC LGAs: {summary.apcWins}</p>
            <p>Battleground LGAs: {battlegroundCount}</p>

            <p style={{ marginTop: "10px", color: "#555" }}>
              {leadingParty === "ACCORD" &&
                "ACCORD leads. Maintain dominance in strongholds."}
              {leadingParty === "APC" &&
                "APC must flip battleground LGAs."}
              {leadingParty === "Tie" &&
                "The race is tight."}
            </p>
          </div>
        </div>

      </div>

      {/* MAP */}
      <OsunMap predictionTable={predictionTable} />

      {/* LGA TABLE */}
      <div style={{ marginTop: "30px" }}>
        <div className="card">
          <h2>LGA Breakdown</h2>
          <table border={1} cellPadding={5}>
            <thead>
              <tr>
                <th style={{ backgroundColor: "#222", color: "white" }}>LGA</th>
                <th style={{ backgroundColor: "#222", color: "white" }}>PDP</th>
                <th style={{ backgroundColor: "#222", color: "white" }}>APC</th>
                <th style={{ backgroundColor: "#222", color: "white" }}>Winner</th>
                <th style={{ backgroundColor: "#222", color: "white" }}>Margin</th>
                <th style={{ backgroundColor: "#222", color: "white" }}>Battleground</th>
              </tr>
            </thead>
            <tbody>
              {lgaTable.map((row: any) => (
                <tr key={row.lga}>
                  <td>{row.lga}</td>
                  <td>{row.pdp}</td>
                  <td>{row.apc}</td>
                  <td>{row.winner}</td>
                  <td>{row.margin}</td>
                  <td>{row.isBattleground ? "YES" : "NO"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* PREDICTION */}
      <div style={{ marginTop: "30px" }}>
        <div className="card">
          <h2>2026 Prediction</h2>

          <table border={1} cellPadding={5}>
            <thead>
              <tr>
                <th style={{ backgroundColor: "#222", color: "white" }}>LGA</th>
                <th style={{ backgroundColor: "#222", color: "white" }}>ACCORD</th>
                <th style={{ backgroundColor: "#222", color: "white" }}>APC</th>
                <th style={{ backgroundColor: "#222", color: "white" }}>Winner</th>
              </tr>
            </thead>
            <tbody>
              {predictionTable.map((row: any) => (
                <tr key={row.lga}>
                  <td>{row.lga}</td>
                  <td>{row.accordProjected}</td>
                  <td>{row.apcProjected}</td>
                  <td>{row.predictedWinner}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}