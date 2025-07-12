import React, { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useLoggedUserQuery, useRegisterMutation } from "../services/auth";
import {
  Box,
  Button,
  TextField,
  Typography,
  Container,
  Paper,
  Stack,
  InputAdornment,
  IconButton,
  CircularProgress,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";

const RegisterPage = () => {
  const navigate = useNavigate();
  const [register, { isLoading }] = useRegisterMutation();
  const [showPassword, setShowPassword] = useState(false);
  const { data: loggedUser } = useLoggedUserQuery(undefined);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const { ...registrationData } = formData;
      await register(registrationData).unwrap();
      navigate("/login"); // Redirect to login after successful registration
    } catch (err) {
      console.error("Registration failed:", err);
    }
  };

  if (loggedUser) return <Navigate to="/quizzes" />;

  return (
    <Container maxWidth="sm" sx={{ mt: 4, mb: 8 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" component="h1" align="center" gutterBottom>
          Create an Account
        </Typography>

        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
          <Stack spacing={3}>
            <Stack direction="row" spacing={2}>
              <TextField
                fullWidth
                required
                label="First Name"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
              />
              <TextField
                fullWidth
                required
                label="Last Name"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
              />
            </Stack>

            <TextField
              fullWidth
              required
              label="Email Address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
            />

            <TextField
              fullWidth
              label="Phone Number (Lebanese)"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              placeholder="e.g., 70123456"
              inputProps={{ maxLength: 8 }}
            />

            <TextField
              fullWidth
              required
              label="Password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={handleChange}
              inputProps={{ minLength: 8 }}
              helperText="Minimum 8 characters with 1 uppercase, 1 lowercase, 1 number, and 1 symbol"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              sx={{ mt: 2 }}
              disabled={isLoading}
            >
              {isLoading ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                "Sign Up"
              )}
            </Button>

            <Typography variant="body1" align="center" sx={{ mt: 2 }}>
              Already have an account?{" "}
              <Button
                onClick={() => navigate("/login")}
                sx={{ textTransform: "none" }}
              >
                Log in
              </Button>
            </Typography>
          </Stack>
        </Box>
      </Paper>
    </Container>
  );
};

export default RegisterPage;
