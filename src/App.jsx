import React, { useState, useMemo, useEffect } from "react";
import {
  ThemeProvider,
  CssBaseline,
  Container,
  Box,
  IconButton,
  Button,
  Typography,
  Grid,
  Paper,
  Chip,
} from "@mui/material";
import { Brightness4, Brightness7, CloudUpload } from "@mui/icons-material";
import { getTheme } from "./theme";
import { analyzeTender } from "./api";
import { motion } from "framer-motion";
import AvatarPulse from "./components/AvatarPulse";
import FileUploader from "./components/FileUploader";
import AssistantSelector from "./components/AssistantSelector";
import LoadingPulse from "./components/LoadingPulse";
import ProgressSidebar from "./components/ProgressSidebar";
import HistoryPanel from "./components/HistoryPanel";
import AnalysisResults from "./components/AnalysisResults";

export default function App() {
  const [mode, setMode] = useState(() => localStorage.getItem("theme") || "light");
  const theme = useMemo(() => getTheme(mode), [mode]);

  const [file, setFile] = useState(null);
  const [assistant, setAssistant] = useState(null);
  const [step, setStep] = useState(0); // 0: upload, 1: select, 2: analyze, 3: results
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("argus_history_v1") || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("theme", mode);
  }, [mode]);

  useEffect(() => {
    localStorage.setItem("argus_history_v1", JSON.stringify(history));
  }, [history]);

  const handleUpload = (f) => {
    setFile(f);
    setResults(null);
    setStep(1);
  };

  const handleAssistantSelect = (assistantKey) => {
    setAssistant(assistantKey);
    setStep(2);
  };

  const handleAnalyze = async () => {
    if (!file || !assistant) return alert("Please upload a file and select an assistant.");
    setLoading(true);
    setResults(null);
    try {
      const res = await analyzeTender(file, assistant);
      const record = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        assistant,
        fileName: file.name,
        result: res,
      };
      setHistory((h) => [record, ...h].slice(0, 20));
      setResults(res);
      setStep(3);
    } catch (err) {
      console.error(err);
      alert("Error analyzing document. Check backend or network.");
    }
    setLoading(false);
  };

  const handleLoadHistory = (rec) => {
    setResults(rec.result);
    setAssistant(rec.assistant);
    setFile({ name: rec.fileName });
    setStep(3);
  };

  const handleClearHistory = () => setHistory([]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: "flex" }}>
        <ProgressSidebar step={step} mode={mode} />
        <Box sx={{ flex: 1, ml: "260px", p: { xs: 2, md: 4 } }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
            <Typography variant="h4" component="h1" gutterBottom>
              ARGUS <span style={{ color: theme.palette.primary.main }}>AI Co‑Pilot</span>
            </Typography>

            <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
              <AvatarPulse />
              <IconButton
                color="inherit"
                onClick={() => setMode((m) => (m === "light" ? "dark" : "light"))}
                aria-label="toggle theme"
              >
                {mode === "light" ? <Brightness4 /> : <Brightness7 />}
              </IconButton>
            </Box>
          </Box>

          <Container maxWidth="lg" sx={{ p: 0 }}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={8}>
                <FileUploader onUpload={handleUpload} file={file} />
                <AssistantSelector onSelect={handleAssistantSelect} selected={assistant} />
                <Box sx={{ mt: 2, display: "flex", gap: 2 }}>
                  <Button
                    startIcon={<CloudUpload />}
                    variant="contained"
                    onClick={() => document.querySelector('input[type="file"]')?.click()}
                  >
                    Replace File
                  </Button>
                  <Button
                    variant="outlined"
                    onClick={handleAnalyze}
                    disabled={loading || !file || !assistant}
                  >
                    {loading ? "Analyzing..." : "Analyze with ARGUS"}
                  </Button>
                </Box>

                <Box sx={{ mt: 3 }}>
                  {loading && <LoadingPulse />}
                  {results && !loading && <AnalysisResults data={results} assistant={assistant} />}
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <HistoryPanel history={history} onLoad={handleLoadHistory} onClear={handleClearHistory} />
              </Grid>
            </Grid>
          </Container>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
