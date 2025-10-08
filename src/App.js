import React, { useEffect, useState } from "react";
import axios from "axios";
import Papa from "papaparse";

import { Container, Card, CardContent, Grid, Typography } from "@mui/material";

import Filters from "./components/Filters";
import KPIcards from "./components/KPIcards";
import Charts from "./components/Charts";
import MapChart from "./components/MapChart";
import DataTable from "./components/DataTable";
import NotesPanel from "./components/NotesPanel";

const SHEET_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQtp1WJVWbByoumFwHrAuU9QKu4nKNbjqjcFvvaSHRwMQJjMFyHDR6tVT01gjH1JoPZISQux26ddor5/pub?output=csv";

function App() {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);

  useEffect(() => {
    axios.get(SHEET_URL).then((res) => {
      const parsed = Papa.parse(res.data, {
        header: true,          // first row used as keys
        skipEmptyLines: true,  // ignore empty rows
        dynamicTyping: true,   // auto convert numbers
      }).data;

      setData(parsed);
      setFilteredData(parsed);
    });
  }, []);

  return (
    <Container maxWidth="xl" style={{ paddingTop: 20 }}>
      <Typography variant="h4" gutterBottom>
        UNDP Project Overview & Impact Dashboard
      </Typography>

      <Filters data={data} setFilteredData={setFilteredData} />
      <KPIcards data={filteredData} />

      <Grid container  style={{ marginTop: 20 }}>
        <Grid item  >
          <MapChart data={filteredData} />
        </Grid>
       
          <Charts data={filteredData} />
        
      </Grid>

      <DataTable data={filteredData} />
      <NotesPanel />
    </Container>
  );
}

export default App;
