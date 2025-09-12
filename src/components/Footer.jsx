import React from "react";
import { Box, Typography, IconButton, Divider } from "@mui/material";
import { Facebook, Instagram, Twitter, YouTube } from "@mui/icons-material";

export default function Footer() {
  return (
    <Box
      sx={{
        backgroundColor: "#0d47a1",
        color: "white",
        mt: 6,
        pt: 4,
        pb: 2,
      }}
    >
      <Divider sx={{ bgcolor: "rgba(255,255,255,0.2)", mb: 2 }} />

      <Typography variant="h6" align="center" gutterBottom>
        BookStore
      </Typography>
      <Typography variant="body2" align="center" sx={{ mb: 2 }}>
        © {new Date().getFullYear()} All rights reserved.
      </Typography>

      <Box sx={{ display: "flex", justifyContent: "center", gap: 2 }}>
        <IconButton color="inherit">
          <Facebook />
        </IconButton>
        <IconButton color="inherit">
          <Instagram />
        </IconButton>
        <IconButton color="inherit">
          <Twitter />
        </IconButton>
        <IconButton color="inherit">
          <YouTube />
        </IconButton>
      </Box>
    </Box>
  );
}
