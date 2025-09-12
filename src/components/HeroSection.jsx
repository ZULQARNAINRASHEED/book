import { Box, Typography, Button, useTheme, useMediaQuery } from "@mui/material";
import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar"; // 🔍

export default function HeroSection({ onSearch }) {
  const heroImg = "https://pngimg.com/uploads/book/book_PNG2111.png";
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const handleScroll = () => {
    const section = document.getElementById("book-list");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const [fadeIn, setFadeIn] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setFadeIn(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        alignItems: "center",
        justifyContent: "space-between",
        bgcolor: "#1976d2",
        color: "white",
        px: { xs: 3, md: 6 },
        py: { xs: 6, md: 0 },
        height: { xs: "auto", md: "100vh" },
        gap: { xs: 4, md: 0 },
      }}
    >
      {/* Left Content */}
      <Box
        sx={{
          maxWidth: { xs: "100%", md: "50%" },
          opacity: fadeIn ? 1 : 0,
          transform: fadeIn ? "translateY(0)" : "translateY(20px)",
          transition: "all 0.8s ease-out",
          textAlign: { xs: "center", md: "left" },
        }}
      >
        <Typography
          variant={isMobile ? "h4" : "h2"}
          fontWeight="bold"
          gutterBottom
        >
          Discover Your Next Favorite Book
        </Typography>
        <Typography variant={isMobile ? "body1" : "h6"} sx={{ mb: 3 }}>
          Search from thousands of books with Google Books API.
        </Typography>

        {/* 🔍 SearchBar + Explore Button */}
        <Box
          sx={{
            display: "flex",
            gap: 2,
            flexDirection: { xs: "column", sm: "row" },
            alignItems: "center",
            justifyContent: { xs: "center", md: "flex-start" },
            mb: 3,
          }}
        >
          <SearchBar onSearch={onSearch} />

          <Button
            onClick={handleScroll}
            variant="contained"
            sx={{
              bgcolor: "white",
              color: "#1976d2",
              fontWeight: "bold",
              px: 4,
              py: 1.5,
              fontSize: "1rem",
              transition: "all 0.3s ease",
              "&:hover": {
                bgcolor: "#f5f5f5",
                transform: "scale(1.05)",
              },
            }}
          >
            Explore Now
          </Button>
        </Box>
      </Box>

      {/* Right Image */}
      {!isMobile && (
        <Box
          component="img"
          src={heroImg}
          alt="Books"
          sx={{
            width: "35%",
            maxWidth: 400,
            animation: `${fadeIn ? "fadeInRight 1s ease-out" : ""}`,
          }}
        />
      )}

      <style>
        {`
          @keyframes fadeInRight {
            0% { opacity: 0; transform: translateX(20px); }
            100% { opacity: 1; transform: translateX(0); }
          }
        `}
      </style>
    </Box>
  );
}
