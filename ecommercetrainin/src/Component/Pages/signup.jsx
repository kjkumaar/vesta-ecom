import React, { useState } from "react";
import { Box, Button, Container, TextField, Typography, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    contact: "",
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async () => {
    try {
      const response = await fetch("http://localhost:3000/users/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const result = await response.json();

      if (response.ok) {
        setMessage("Account created successfully ✅");
        setTimeout(() => navigate("/login"), 1500);
      } else {
        setMessage(result.message || "Signup failed ❌");
      }
    } catch (err) {
      setMessage("Server error ❌");
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 12 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h5" align="center" gutterBottom>
          Create Account
        </Typography>

        <Box display="flex" flexDirection="column" gap={2}>
          <TextField label="Name" name="name" onChange={handleChange} />
          <TextField label="Contact" name="contact" onChange={handleChange} />
          <TextField label="Email" name="email" onChange={handleChange} />
          <TextField label="Password" type="password" name="password" onChange={handleChange} />

          <Button variant="contained" onClick={handleSignup}>
            Sign Up
          </Button>

          {message && (
            <Typography align="center" color="primary">
              {message}
            </Typography>
          )}
        </Box>
      </Paper>
    </Container>
  );
}