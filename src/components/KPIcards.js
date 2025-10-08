import React from "react";
import { Grid, Card, CardContent, Typography } from "@mui/material";

export default function KPIcards({ data }) {
  const parseNumber = (value) => {
    if (!value) return 0;
    // remove commas, spaces, and non-numeric symbols before converting
    const cleaned = value.toString().replace(/[^0-9.-]+/g, "");
    return parseFloat(cleaned) || 0;
  };

  const totalProjects = data.length;

  const totalFunding = data.reduce(
    (acc, d) => acc + parseNumber(d["UNDP Contribution (USD)"]),
    0
  );

  const maleBeneficiaries = data.reduce(
    (acc, d) => acc + parseNumber(d["Male Beneficiaries"]),
    0
  );

  const femaleBeneficiaries = data.reduce(
    (acc, d) => acc + parseNumber(d["Female Beneficiaries"]),
    0
  );

  const totalBeneficiaries = maleBeneficiaries + femaleBeneficiaries;

  return (
    <Grid container spacing={3} style={{ marginTop: 20 }}>
      {[
        { title: "Total Projects", value: totalProjects },
        { title: "Total Funding (USD)", value: totalFunding.toLocaleString() },
        { title: "Total Beneficiaries", value: totalBeneficiaries.toLocaleString() },
        { title: "Male Beneficiaries", value: maleBeneficiaries.toLocaleString() },
        { title: "Female Beneficiaries", value: femaleBeneficiaries.toLocaleString() },
      ].map((kpi, i) => (
        <Grid item xs={12} md={2.4} key={i}>
          <Card>
            <CardContent>
              <Typography variant="h6">{kpi.title}</Typography>
              <Typography variant="h5">{kpi.value}</Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

