// src/components/AvatarPulse.jsx
import React from "react";
import { Avatar } from "@mui/material";
import { motion } from "framer-motion";

export default function AvatarPulse() {
  return (
    <motion.div animate={{ rotate: [0, 6, -6, 0] }} transition={{ repeat: Infinity, duration: 6 }}>
      <Avatar sx={{ bgcolor: "primary.main" }}>A</Avatar>
    </motion.div>
  );
}
