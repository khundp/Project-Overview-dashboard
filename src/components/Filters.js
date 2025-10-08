import React, { useState, useEffect } from "react";
import { Grid, FormControl, InputLabel, Select, MenuItem, TextField } from "@mui/material";
import { DatePicker } from "@mui/lab";

export default function Filters({ data, setFilteredData }) {
  const [stateFilter, setStateFilter] = useState("");
  const [areaFilter, setAreaFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [dateRange, setDateRange] = useState([null, null]);

  const states = [...new Set(data.map((d) => d.State))];
  const areas = [...new Set(data.map((d) => d["Thematic Area"] || d["Thematic Area (If Other)"]))];
  const statuses = [...new Set(data.map((d) => d.Status))];

  useEffect(() => {
    let filtered = data;
    if (stateFilter) filtered = filtered.filter((d) => d.State === stateFilter);
    if (areaFilter) filtered = filtered.filter((d) => (d["Thematic Area"] || d["Thematic Area (If Other)"]) === areaFilter);
    if (statusFilter) filtered = filtered.filter((d) => d.Status === statusFilter);
    if (dateRange[0] && dateRange[1])
      filtered = filtered.filter((d) => {
        const start = new Date(d["Start Date"]);
        return start >= dateRange[0] && start <= dateRange[1];
      });
    setFilteredData(filtered);
  }, [stateFilter, areaFilter, statusFilter, dateRange, data]);

  return (
    <Grid container spacing={2}>
      <Grid item>
        <FormControl style={{ minWidth: 150 }}>
          <InputLabel>State</InputLabel>
          <Select value={stateFilter} onChange={(e) => setStateFilter(e.target.value)}>
            <MenuItem value="">All</MenuItem>
            {states.map((s, i) => (
              <MenuItem key={i} value={s}>{s}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>
      <Grid item>
        <FormControl style={{ minWidth: 150 }}>
          <InputLabel>Thematic Area</InputLabel>
          <Select value={areaFilter} onChange={(e) => setAreaFilter(e.target.value)}>
            <MenuItem value="">All</MenuItem>
            {areas.map((s, i) => (
              <MenuItem key={i} value={s}>{s}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>
      <Grid item>
        <FormControl style={{ minWidth: 150 }}>
          <InputLabel>Status</InputLabel>
          <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <MenuItem value="">All</MenuItem>
            {statuses.map((s, i) => (
              <MenuItem key={i} value={s}>{s}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>
    </Grid>
  );
}
