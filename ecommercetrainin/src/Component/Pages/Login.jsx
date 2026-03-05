import React, { useState } from "react";
import {
    Box,
    Button,
    Container,
    TextField,
    Typography,
    Paper
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleLogin = async () => {
        try {
            const response = await fetch("http://localhost:3000/users/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            });

            const result = await response.json();

            if (!response.ok) {
                setMessage("Login failed ❌");
                return;
            }
            localStorage.setItem("token", result.token);
            localStorage.setItem("user", JSON.stringify(result.user));
            navigate("/");  
        } catch (error) {
            console.error(error);
            setMessage("Server error ❌");
        }
    };
    return (
        <Container maxWidth="sm" sx={{ mt: 12 }}>
            <Paper elevation={3} sx={{ p: 4 }}>
                <Typography variant="h5" align="center" gutterBottom>
                    Login
                </Typography>

                <Box display="flex" flexDirection="column" gap={2}>
                    <TextField
                        label="Email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        fullWidth
                    />

                    <TextField
                        label="Password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        fullWidth
                    />

                    <Button
                        variant="contained"
                        sx={{ background: "#1a559e" }}
                        onClick={handleLogin}
                    >
                        Login
                    </Button>

                    {message && (
                        <Typography
                            align="center"
                            color={message.includes("successful") ? "green" : "error"}
                        >
                            {message}
                        </Typography>
                    )}

                    <Typography align="center" variant="body2">
                        Don’t have an account?{" "}
                        <span
                            style={{ color: "#1a559e", cursor: "pointer" }}
                            onClick={() => navigate("/signup")}
                        >
                            Sign up
                        </span>
                    </Typography>
                </Box>
            </Paper>
        </Container>
    );
}
