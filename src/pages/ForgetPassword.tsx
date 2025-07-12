import React, { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import {
  useForgetPasswordMutation,
  useLoggedUserQuery,
} from "../services/auth";
import {
  Box,
  Button,
  TextField,
  Typography,
  Container,
  Paper,
  Alert,
  CircularProgress,
  Link,
} from "@mui/material";

const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [forgetPassword, { isLoading }] = useForgetPasswordMutation();
  const { data: loggedUser } = useLoggedUserQuery(undefined);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await forgetPassword({ email });
      setSubmitted(true);
    } catch (err) {
      console.error("Error requesting password reset:", err);
    }
  };

  if (loggedUser) return <Navigate to="/quizzes" />;

  return (
    <Container maxWidth="sm" sx={{ mt: 8, mb: 8 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" component="h1" align="center" gutterBottom>
          Forgot Password
        </Typography>

        {submitted ? (
          <>
            <Alert severity="success" sx={{ mb: 3 }}>
              If an account with that email exists, we've sent a password reset
              link.
            </Alert>
            <Typography paragraph align="center">
              Please check your email inbox.
            </Typography>
            <Button
              fullWidth
              variant="contained"
              onClick={() => navigate("/login")}
              sx={{ mt: 2 }}
            >
              Back to Login
            </Button>
          </>
        ) : (
          <>
            <Typography paragraph sx={{ mb: 3 }}>
              Enter your email address and we'll send you a link to reset your
              password.
            </Typography>

            <Box component="form" onSubmit={handleSubmit}>
              <TextField
                fullWidth
                required
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                sx={{ mb: 3 }}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                disabled={isLoading}
              >
                {isLoading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  "Send Reset Link"
                )}
              </Button>

              <Typography align="center" sx={{ mt: 2 }}>
                Remember your password?{" "}
                <Link
                  component="button"
                  onClick={() => navigate("/login")}
                  sx={{ textDecoration: "none" }}
                >
                  Log in
                </Link>
              </Typography>
            </Box>
          </>
        )}
      </Paper>
    </Container>
  );
};

export default ForgotPasswordPage;
