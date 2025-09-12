import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Button,
  Collapse,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleMenuToggle = () => setMenuOpen(!menuOpen);

  return (
    <>
      <AppBar position="sticky" sx={{ bgcolor: "#1976d2" }}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          {/* Left: Logo */}
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{ color: "white", textDecoration: "none", fontWeight: "bold" }}
          >
            📚 BookStore
          </Typography>

          {/* Desktop Links */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" }, // ❌ Hide on mobile
              alignItems: "center",
              gap: 3,
            }}
          >
            <Button component={Link} to="/" sx={{ color: "white" }}>
              Home
            </Button>
            <Button component={Link} to="/about" sx={{ color: "white" }}>
              About
            </Button>
            <Button component={Link} to="/contact" sx={{ color: "white" }}>
              Contact
            </Button>
          </Box>

          {/* Mobile Menu Icon (Hide on desktop) */}
          <IconButton
            onClick={handleMenuToggle}
            sx={{ color: "white", display: { xs: "flex", md: "none" } }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile Menu Toggle */}
      <Collapse in={menuOpen} sx={{ display: { xs: "block", md: "none" } }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 1,
            p: 2,
            bgcolor: "#f5f5f5",
          }}
        >
          <Button component={Link} to="/" onClick={handleMenuToggle}>
            Home
          </Button>
          <Button component={Link} to="/about" onClick={handleMenuToggle}>
            About
          </Button>
          <Button component={Link} to="/contact" onClick={handleMenuToggle}>
            Contact
          </Button>
        </Box>
      </Collapse>
    </>
  );
}
