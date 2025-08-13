// src/components/AnalysisResults.jsx
import React from "react";
import { Card, CardContent, Typography, Box, Avatar, Chip } from "@mui/material";
import { motion } from "framer-motion";

function RiskGauge({ value = 0 }) {
  const color = value < 40 ? "success.main" : value < 70 ? "warning.main" : "error.main";
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
      <Box sx={{ position: "relative", width: 120, height: 120 }}>
        <svg viewBox="0 0 36 36" style={{ width: "100%", height: "100%" }}>
          <path
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            fill="none"
            stroke="#eee"
            strokeWidth="3"
          />
          <path
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831"
            fill="none"
            stroke={color}
            strokeWidth="3"
            strokeDasharray={`${value},100`}
            strokeLinecap="round"
            transform="rotate(-90 18 18)"
          />
        </svg>
        <Box sx={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Typography variant="h6">{value}%</Typography>
        </Box>
      </Box>
      <Box>
        <Typography variant="subtitle1">Risk Score</Typography>
        <Typography variant="body2" color="text.secondary">Higher means more risk flagged by ARGUS</Typography>
      </Box>
    </Box>
  );
}

export default function AnalysisResults({ data = {}, assistant }) {
  const summary = data.summary || "No summary provided";
  const score = typeof data.riskScore === "number" ? data.riskScore : 0;
  const flags = data.flags || [];
  const details = data.details || [];

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <Card sx={{ mt: 2, p: 1 }}>
        <CardContent>
          <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
            <Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Avatar sx={{ bgcolor: "primary.main" }}>{assistant ? assistant[0].toUpperCase() : "A"}</Avatar>
                <Box>
                  <Typography variant="h6">ARGUS — {assistant ? assistant.replace(/^\w/, (c) => c.toUpperCase()) : "Assistant"}</Typography>
                  <Typography variant="body2" color="text.secondary">{new Date().toLocaleString()}</Typography>
                </Box>
              </Box>
              <Typography sx={{ mt: 2 }} variant="body1">{summary}</Typography>
              {flags.length > 0 && (
                <Box sx={{ mt: 2, display: "flex", gap: 1, flexWrap: "wrap" }}>
                  {flags.map((f, i) => <Chip key={i} label={f} color="warning" />)}
                </Box>
              )}
            </Box>
            <RiskGauge value={score} />
          </Box>
          <Box sx={{ mt: 3 }}>
            <Typography variant="subtitle1" gutterBottom>Details</Typography>
            {details.length === 0 && <Typography color="text.secondary">No extra details returned.</Typography>}
            {details.map((d, i) => (
              <Box key={i} sx={{ mb: 2, p: 2, borderRadius: 1, background: (t) => t.palette.mode === "light" ? "#fbfdff" : "#071429" }}>
                <Typography variant="subtitle2">{d.title}</Typography>
                <Typography variant="body2" color="text.secondary">{d.text}</Typography>
              </Box>
            ))}
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );
}
