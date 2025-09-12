import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { Container, Typography, Box } from "@mui/material";

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    axios
      .get(`https://www.googleapis.com/books/v1/volumes/${id}`)
      .then((res) => setBook(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!book) return <Typography>Loading...</Typography>;

  const info = book.volumeInfo;

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4">{info.title}</Typography>
      <Typography variant="h6" color="text.secondary">
        {info.authors?.join(", ")}
      </Typography>
      <Box sx={{ mt: 2 }}>
        {info.imageLinks?.thumbnail && (
          <img src={info.imageLinks.thumbnail} alt={info.title} />
        )}
      </Box>
      <Typography sx={{ mt: 2 }}>{info.description}</Typography>
      <Typography variant="body2" sx={{ mt: 1 }}>
        Published: {info.publishedDate}
      </Typography>
      <Typography variant="body2">
        Pages: {info.pageCount}
      </Typography>
    </Container>
  );
}
