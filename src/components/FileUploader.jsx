// src/components/FileUploader.jsx
import React from "react";
import { useDropzone } from "react-dropzone";
import { Paper, Typography, Box } from "@mui/material";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";

export default function FileUploader({ onUpload, file }) {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { "application/pdf": [], "application/msword": [], "text/plain": [] },
    maxFiles: 1,
    onDrop: (acceptedFiles) => {
      if (acceptedFiles && acceptedFiles[0]) onUpload(acceptedFiles[0]);
    },
  });

  return (
    <Paper {...getRootProps()} elevation={3} sx={{ p: 3, borderRadius: 2 }}>
      <input {...getInputProps()} />
      <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
        <Box sx={{ width: 72, height: 72, borderRadius: 2, bgcolor: "rgba(46,134,171,0.06)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <InsertDriveFileIcon sx={{ fontSize: 40, color: "primary.main" }} />
        </Box>
        <Box>
          <Typography variant="h6">{file ? file.name : (isDragActive ? "Drop file to upload" : "Upload tender document")}</Typography>
          <Typography variant="body2" color="text.secondary">PDF / DOCX / TXT — We’ll scan and summarize safety, budget, and sustainability.</Typography>
        </Box>
      </Box>
    </Paper>
  );
}
