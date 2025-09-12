import {
  Container,
  Typography,
  TextField,
  Button,
  Box,
  Snackbar,
  Alert,
  Paper,
} from "@mui/material";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [open, setOpen] = useState(false); // snackbar state
  const [error, setError] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setSubmitted(false);
    setError(false);

    console.log("Form Submitted:", formData);

    // Fake API call delay
    setTimeout(() => {
      setLoading(false);

      const success = Math.random() > 0.2; // 80% success
      if (success) {
        setSubmitted(true);
        setOpen(true);
        setFormData({ name: "", email: "", message: "" });
      } else {
        setError(true);
        setOpen(true);
      }
    }, 2000);
  };

  const handleClose = (event, reason) => {
    if (reason === "clickaway") return;
    setOpen(false);
  };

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
            color: "primary.main", // simple color instead of gradient
          }}
        >
          Contact Us
        </Typography>

        <Typography
          variant="body1"
          align="center"
          sx={{ mb: 3, color: "text.secondary" }}
        >
          Have questions or feedback? Fill out the form below and we'll get back
          to you soon.
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <TextField
            label="Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            variant="outlined"
            fullWidth
            required
          />
          <TextField
            label="Email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            type="email"
            variant="outlined"
            fullWidth
            required
          />
          <TextField
            label="Message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            variant="outlined"
            fullWidth
            multiline
            rows={4}
            required
          />

          <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={loading}
            sx={{
              mt: 2,
              borderRadius: "30px",
              fontWeight: "bold",
              transition: "0.3s",
              "&:hover": {
                transform: "scale(1.05)",
              },
            }}
          >
            {loading
              ? "Sending..."
              : submitted
              ? "Submitted ✅"
              : "Send Message"}
          </Button>
        </Box>
      </Paper>

      {/* ✅ Snackbar notification */}
      <Snackbar
        open={open}
        autoHideDuration={3000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleClose}
          severity={error ? "error" : "success"}
          sx={{ width: "100%" }}
        >
          {error
            ? "❌ Failed to send message. Try again!"
            : "✅ Your message has been sent successfully!"}
        </Alert>
      </Snackbar>
    </Container>
  );
}
