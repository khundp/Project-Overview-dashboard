import React from "react";
import { Typography } from "@mui/material";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  ResponsiveContainer,
} from "recharts";

const COLORS = [
  "#0088FE",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#AA336A",
  "#FF3366",
  "#33CC99",
  "#FF6633",
];

export default function Charts({ data }) {
  if (!data || data.length === 0) return <div>No data available</div>;

  const parseNumber = (value) => {
    if (!value) return 0;
    return parseFloat(value.toString().replace(/[^0-9.-]+/g, "")) || 0;
  };

  // Top 10 projects by funding
  const topFunding = [...data]
    .map((d) => ({
      name: d["Project Name"],
      funding: parseNumber(d["UNDP Contribution (USD)"]),
    }))
    .filter((d) => d.name && d.funding > 0)
    .sort((a, b) => b.funding - a.funding)
    .slice(0, 10);

  // Beneficiaries by Thematic Area
  const thematicBeneficiaries = Object.values(
    data.reduce((acc, d) => {
      const area = d["Thematic Area"] || d["Thematic Area (If Other)"];
      if (!area) return acc;
      if (!acc[area]) acc[area] = { area, Male: 0, Female: 0 };
      acc[area].Male += parseNumber(d["Male Beneficiaries"]);
      acc[area].Female += parseNumber(d["Female Beneficiaries"]);
      return acc;
    }, {})
  );

  // Projects by Status
  const statusData = Object.values(
    data.reduce((acc, d) => {
      const status = (d.Status || "Unknown").trim();
      if (!acc[status]) acc[status] = { name: status, value: 0 };
      acc[status].value += 1;
      return acc;
    }, {})
  );

  // Funding trend over time
  const fundingTrend = Object.values(
    data.reduce((acc, d) => {
      if (!d["Start Date"]) return acc;
      const month = new Date(d["Start Date"]).toLocaleString("default", {
        month: "short",
        year: "numeric",
      });
      if (!acc[month]) acc[month] = { month, Funding: 0 };
      acc[month].Funding += parseNumber(d["UNDP Contribution (USD)"]);
      return acc;
    }, {})
  );

  const truncateText = (text, maxLength = 20) =>
    text?.length > maxLength ? text.slice(0, maxLength - 3) + "..." : text;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "30px",
        width: "100%",
      }}
    >
      {/* Row 1: Top Funding & Beneficiaries */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          width: "100%",
        }}
      >
        {/* Top Funding */}
        <div
          style={{
            flex: "1 1 49%",
            minWidth: "450px",
            height: 400,
          }}
        >
          <Typography variant="h6" gutterBottom>
            Top 10 Projects by Funding
          </Typography>
          <ResponsiveContainer width="100%" height="90%">
            <BarChart data={topFunding} margin={{ bottom: 80 }}>
              <XAxis
                dataKey="name"
                angle={-45}
                textAnchor="end"
                tickFormatter={(t) => truncateText(t, 25)}
                height={80}
              />
              <YAxis />
              <Tooltip formatter={(v) => v.toLocaleString()} />
              <Bar dataKey="funding" fill="#0088FE" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Beneficiaries */}
        <div
          style={{
            flex: "1 1 48%",
            minWidth: "350px",
            height: 400,
          }}
        >
          <Typography variant="h6" gutterBottom>
            Beneficiaries by Thematic Area (Male vs Female)
          </Typography>
          <ResponsiveContainer width="100%" height="90%">
            <BarChart
              data={thematicBeneficiaries}
              layout="vertical"
              margin={{ left: 100 }}
            >
              <XAxis type="number" />
              <YAxis
                dataKey="area"
                type="category"
                 width={200} // increase Y-axis width
                tickFormatter={(t) => truncateText(t, 25)}
                
              />
              <Tooltip />
              <Legend />
              <Bar dataKey="Male" stackId="a" fill="#0088FE" />
              <Bar dataKey="Female" stackId="a" fill="#FF8042" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row 2: Projects by Status & Funding Trend */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          width: "100%",
        }}
      >
        {/* Projects by Status */}
        <div
          style={{
            flex: "1 1 48%",
            minWidth: "350px",
            height: 350,
            
          }}
        >
          <Typography variant="h6" gutterBottom>
            Projects by Status
          </Typography>
          <ResponsiveContainer width="100%" height="90%">
            <PieChart>
              <Pie
                data={statusData}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
                label
              >
                {statusData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Funding Trend */}
        <div
          style={{
            flex: "1 1 48%",
            minWidth: "350px",
            height: 350,
          }}
        >
          <Typography variant="h6" gutterBottom>
            Funding Trend Over Time
          </Typography>
          <ResponsiveContainer width="100%" height="90%">
            <LineChart data={fundingTrend}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(v) => v.toLocaleString()} />
              <Line type="monotone" dataKey="Funding" stroke="#82ca9d" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
