// src/components/HistoryPanel.jsx
import React from "react";
import { Paper, Typography, List, ListItem, ListItemText, Button, Box } from "@mui/material";

export default function HistoryPanel({ history = [], onLoad, onClear }) {
  return (
    <Paper elevation={3} sx={{ p: 2, position: "sticky", top: 24 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
        <Typography variant="h6">Recent Analyses</Typography>
        <Button size="small" onClick={onClear}>Clear</Button>
      </Box>
      {!history.length && <Typography color="text.secondary">No previous analyses yet — run ARGUS to populate history.</Typography>}
      <List dense>
        {history.map((h) => (
          <ListItem key={h.id} sx={{ mb: 1 }}>
            <ListItemText
              primary={`${h.fileName} — ${h.assistant}`}
              secondary={new Date(h.timestamp).toLocaleString()}
            />
            <Button variant="text" onClick={() => onLoad(h)}>Load</Button>
          </ListItem>
        ))}
      </List>
    </Paper>
  );
}
