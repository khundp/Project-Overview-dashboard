import React from "react";
import { Paper, Typography } from "@mui/material";

export default function NotesPanel() {
  return (
    <Paper style={{ marginTop: 30, padding: 20 }}>
      <Typography variant="h6">Notes & Highlights</Typography>
      <Typography variant="body1">
        This panel can display important comments, key achievements, or report highlights. You can also add dynamic insights or KPI comparisons here.
      </Typography>
    </Paper>
  );
}
