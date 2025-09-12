import React from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Box,
} from "@mui/material";
import { Link } from "react-router-dom";

export default function BookCard({ book, sx }) {
  const thumbnail = book.volumeInfo.imageLinks?.thumbnail;

  // safe id banane ke liye
  const cardId = book.volumeInfo.title?.toLowerCase().replace(/\s+/g, "-");

  return (
    <Card
      id={cardId}
      sx={{
        height: "100%", // ✅ parent Grid ke sath equal height
        display: "flex",
        flexDirection: "column",
        borderRadius: 2,
        boxShadow: 3,
        ...sx,
      }}
    >
      {/* Thumbnail section */}
      <Box sx={{ flex: "0 0 180px" }}>
        <CardMedia
          component="img"
          image={thumbnail}
          alt={book.volumeInfo.title}
          sx={{
            height: 180,
            width: "100%",
            objectFit: "contain",
            p: 1,
            bgcolor: "#fafafa", // ✅ consistent background
          }}
        />
      </Box>

      {/* Content section */}
      <CardContent
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          gap: 1,
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontSize: "1rem",
            fontWeight: 600,
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 2, // ✅ 2 lines wrap allowed
            WebkitBoxOrient: "vertical",
          }}
        >
          {book.volumeInfo.title}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 1, // ✅ single line for authors
            WebkitBoxOrient: "vertical",
          }}
        >
          {book.volumeInfo.authors?.join(", ")}
        </Typography>
      </CardContent>

      {/* Button bottom */}
      <Box sx={{ mt: "auto", p: 1 }}>
        <Button
          fullWidth
          component={Link}
          to={`/book/${book.id}`}
          variant="contained"
          sx={{ borderRadius: 1 }}
        >
          Details
        </Button>
      </Box>
    </Card>
  );
}
