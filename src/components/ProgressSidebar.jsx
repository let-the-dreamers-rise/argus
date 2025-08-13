// src/components/ProgressSidebar.jsx
import React from "react";
import {
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
  Box,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import GavelIcon from "@mui/icons-material/Gavel";
import InsightsIcon from "@mui/icons-material/Insights";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";

export default function ProgressSidebar({ step = 0, mode = "light" }) {
  const isDark = mode === "dark";

  const steps = [
    { label: "Upload Document", icon: <CloudUploadIcon /> },
    { label: "Select Assistant", icon: <GavelIcon /> },
    { label: "Analyze", icon: <InsightsIcon /> },
    { label: "View Results", icon: <AssignmentTurnedInIcon /> },
  ];

  return (
    <Box
      sx={{
        width: 240,
        p: 2.5,
        height: "100vh",
        position: "fixed",
        left: 0,
        top: 0,
        bgcolor: isDark ? "#1a1a1a" : "#f7f9fc",
        color: isDark ? "#ffffff" : "#000000",
        borderRight: `1px solid ${isDark ? "#333" : "#e3e6f0"}`,
        zIndex: 1300,
        boxSizing: "border-box",
      }}
    >
      <Typography
        variant="h6"
        gutterBottom
        sx={{ 
          fontWeight: 600, 
          color: isDark ? "#ffffff" : "#000000",
          mb: 2
        }}
      >
        ARGUS Steps
      </Typography>
      <List>
        {steps.map((s, i) => (
          <ListItem
            key={s.label}
            sx={{
              mb: 1,
              borderRadius: 1,
              bgcolor: i === step ? (isDark ? "#333" : "#eaf1ff") : "transparent",
              color: i === step ? (isDark ? "#fff" : "#254eda") : (isDark ? "#ccc" : "#666"),
              "&:hover": {
                bgcolor: isDark ? "#2a2a2a" : "#f0f0f0",
              },
            }}
          >
            <ListItemIcon
              sx={{
                color: "inherit",
                minWidth: 36,
              }}
            >
              {s.icon}
            </ListItemIcon>
            <ListItemText 
              primary={s.label}
              sx={{ color: "inherit" }}
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );
}
