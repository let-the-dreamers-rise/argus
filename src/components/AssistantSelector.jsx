import React from "react";
import { Grid, Card, CardActionArea, CardContent, Typography } from "@mui/material";
import GavelIcon from "@mui/icons-material/Gavel";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import NatureIcon from "@mui/icons-material/Nature";  // Replaced EcoIcon with NatureIcon
import { motion } from "framer-motion";

const assistants = [
  { name: "Legal & Safety", key: "legal", icon: <GavelIcon fontSize="large" color="primary" />, desc: "Checks codes, disaster resilience & safety gaps" },
  { name: "Financial Viability", key: "financial", icon: <AttachMoneyIcon fontSize="large" color="primary" />, desc: "Analyzes budgets and long-term costs" },
  { name: "Sustainability", key: "sustainability", icon: <NatureIcon fontSize="large" color="primary" />, desc: "Verifies green claims & environmental impact" } // Changed to NatureIcon
];

export default function AssistantSelector({ onSelect, selected }) {
  return (
    <Grid container spacing={2} sx={{ mt: 1 }}>
      {assistants.map((a) => (
        <Grid item xs={12} md={4} key={a.key}>
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.99 }}>
            <Card variant="outlined" onClick={() => onSelect(a.key)} sx={{ border: a.key === selected ? "2px solid" : "1px solid", borderColor: a.key === selected ? "primary.main" : "divider", cursor: "pointer" }}>
              <CardActionArea>
                <CardContent sx={{ textAlign: "center" }}>
                  {a.icon}
                  <Typography sx={{ mt: 1 }} variant="subtitle1">{a.name}</Typography>
                  <Typography variant="body2" color="text.secondary">{a.desc}</Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </motion.div>
        </Grid>
      ))}
    </Grid>
  );
}
