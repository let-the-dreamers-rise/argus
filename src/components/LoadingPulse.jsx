// src/components/LoadingPulse.jsx
import React from "react";
import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";

export default function LoadingPulse() {
  return (
    <Box sx={{ textAlign: "center", mt: 3 }}>
      <motion.div
        animate={{ scale: [1, 1.25, 1] }}
        transition={{ duration: 1.2, repeat: Infinity }}
        style={{
          width: 72,
          height: 72,
          borderRadius: "50%",
          margin: "auto",
          background: "linear-gradient(135deg,#2E86AB,#F6C90E)"
        }}
      />
      <Typography sx={{ mt: 2 }}>ARGUS is analyzing the tender — this may take a few seconds</Typography>
    </Box>
  );
}
