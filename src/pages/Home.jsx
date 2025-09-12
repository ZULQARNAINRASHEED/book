import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Grid, Typography } from "@mui/material";
import BookCard from "../components/BookCard";
import HeroSection from "../components/HeroSection";

export default function Home() {
  const [books, setBooks] = useState([]);

  // Fetch books function
  const fetchBooks = async (query) => {
    try {
      const res = await axios.get(
        `https://www.googleapis.com/books/v1/volumes?q=${query}`
      );
      setBooks(res.data.items || []);

      // ✅ Scroll to book-list after fetching
      setTimeout(() => {
        const listSection = document.getElementById("book-list");
        if (listSection) {
          listSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 400);
    } catch (err) {
      console.error(err);
    }
  };

  // Default load
  useEffect(() => {
    fetchBooks("harry potter");
  }, []);

  return (
    <>
      {/* Hero Section with SearchBar inside */}
      <HeroSection onSearch={fetchBooks} />

      {/* Book List */}
      <Container sx={{ mt: 6, mb: 6 }}>
        <Typography
          id="book-list"
          variant="h4"
          gutterBottom
          sx={{ fontWeight: "bold", mb: 3 }}
        >
          📚 Book List
        </Typography>

        {/* Responsive Grid */}
        <Grid container spacing={3} alignItems="stretch">
          {books.map((book) => (
            <Grid
              item
              key={book.id}
              xs={12}
              sm={6}
              md={4}
              lg={3}
              sx={{ display: "flex" }}
            >
              
               <BookCard book={book} sx={{ flex: 1, display: "flex", flexDirection: "column" }} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  );
}
