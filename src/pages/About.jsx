import { Container, Typography, Paper, Box } from "@mui/material";

export default function About() {
  return (
    <Container sx={{ mt: 6, mb: 6 }}>
      <Paper
        elevation={4}
        sx={{
          p: 4,
          borderRadius: 4,
        }}
      >
        <Typography
          variant="h3"
          gutterBottom
          align="center"
          sx={{
            fontWeight: "bold",
            color: "primary.main",
          }}
        >
          About Us
        </Typography>

        <Typography
          variant="body1"
          align="center"
          sx={{ mb: 3, color: "text.secondary" }}
        >
          Learn more about our project and what we do 🚀
        </Typography>

        <Box sx={{ mt: 2 }}>
          <Typography variant="h6" gutterBottom>
            📚 Our Mission
          </Typography>
          <Typography variant="body1" sx={{ mb: 3 }}>
            Our mission is to make discovering and exploring books simple and
            enjoyable. Using the Google Books API, we bring thousands of books
            right at your fingertips so you can explore, learn, and grow.
          </Typography>

          <Typography variant="h6" gutterBottom>
            🌍 Why We Built This
          </Typography>
          <Typography variant="body1" sx={{ mb: 3 }}>
            We believe books are gateways to knowledge and creativity. This
            website is designed to help readers easily search, find, and read
            details about books from around the world.
          </Typography>

          <Typography variant="h6" gutterBottom>
            💡 Technology
          </Typography>
          <Typography variant="body1">
            This website is built using <b>React + Vite</b> with <b>Material UI</b>{" "}
            for modern design. The data comes directly from the{" "}
            <b>Google Books API</b>.
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}
