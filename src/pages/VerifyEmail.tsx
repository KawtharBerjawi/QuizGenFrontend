import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useVerifyEmailMutation } from "../services/auth";
import {
  Container,
  Paper,
  Typography,
  CircularProgress,
  Button,
  Stack,
  Alert,
} from "@mui/material";
import { Error, Email } from "@mui/icons-material";

const VerifyEmailPage = () => {
  const { token } = useParams<{ token: string }>();
  const navigate = useNavigate();
  const [verifyEmail, { isLoading, isError }] = useVerifyEmailMutation();
  const [hasAttempted, setHasAttempted] = useState(false);

  const handleVerify = async () => {
    if (token) {
      setHasAttempted(true);
      try {
        await verifyEmail({ token }).unwrap();
        navigate("/login");
      } catch (error) {
        console.log(error);
      }
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Paper elevation={3} sx={{ p: 4, textAlign: "center" }}>
        {!hasAttempted && (
          <>
            <Email color="primary" sx={{ fontSize: 60, mb: 2 }} />
            <Typography variant="h5" gutterBottom>
              Verify Your Email Address
            </Typography>
            <Typography sx={{ mb: 3 }}>
              Click the button below to verify your email address.
            </Typography>
            <Button
              variant="contained"
              onClick={handleVerify}
              disabled={!token}
              size="large"
            >
              Verify Email
            </Button>
            {!token && (
              <Alert severity="error" sx={{ mt: 3 }}>
                The verification link appears to be incomplete. Please check
                your email for the full link.
              </Alert>
            )}
          </>
        )}

        {isLoading && (
          <>
            <CircularProgress size={60} sx={{ mb: 3 }} />
            <Typography variant="h5" gutterBottom>
              Verifying your email...
            </Typography>
          </>
        )}

        {isError && (
          <>
            <Error color="error" sx={{ fontSize: 60, mb: 2 }} />
            <Typography variant="h5" gutterBottom>
              Verification Failed
            </Typography>
            <Alert severity="error" sx={{ mb: 3 }}>
              The verification link is invalid or has expired.
            </Alert>
            <Stack direction="row" spacing={2} justifyContent="center">
              <Button variant="contained" onClick={() => navigate("/login")}>
                Go to Login
              </Button>
            </Stack>
          </>
        )}
      </Paper>
    </Container>
  );
};

export default VerifyEmailPage;
