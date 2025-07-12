/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useGetQuizQuery } from "../services/quiz";
import {
  Box,
  Button,
  Typography,
  Container,
  Paper,
  Stack,
  CircularProgress,
  Alert,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
} from "@mui/material";
import {
  Quiz,
  HelpOutline,
  CheckCircle,
  ArrowForward,
} from "@mui/icons-material";

const QuizStartPage = () => {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const {
    data: quiz,
    isLoading,
    error,
  } = useGetQuizQuery(quizId!, {
    skip: !quizId,
  });
  const [isStarting, setIsStarting] = useState(false);

  const handleStartQuiz = () => {
    setIsStarting(true);
    navigate(`/quizzes/${quizId}/attempt`);
  };

  if (isLoading) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <CircularProgress />
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="error">
          {(error as any).data?.message || "Failed to load quiz details"}
        </Alert>
        <Button sx={{ mt: 2 }} onClick={() => navigate("/quizzes")}>
          Back to Quizzes
        </Button>
      </Container>
    );
  }

  if (!quiz) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="warning">Quiz not found</Alert>
        <Button sx={{ mt: 2 }} onClick={() => navigate("/quizzes")}>
          Back to Quizzes
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Stack spacing={3}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <Quiz color="primary" sx={{ fontSize: 40 }} />
            <Typography variant="h4" component="h1">
              {quiz.data.title}
            </Typography>
            {quiz.data.isActive ? (
              <Chip label="Active" color="success" size="small" />
            ) : (
              <Chip label="Inactive" color="error" size="small" />
            )}
          </Stack>

          <Typography variant="body1" color="text.secondary">
            {quiz.data.description || "No description provided"}
          </Typography>

          <Divider sx={{ my: 2 }} />

          <Typography variant="h6" gutterBottom>
            Quiz Instructions
          </Typography>

          <List dense>
            <ListItem>
              <ListItemIcon>
                <HelpOutline color="primary" />
              </ListItemIcon>
              <ListItemText
                primary={`${quiz.data.questions?.length || 0} questions`}
              />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <CheckCircle color="primary" />
              </ListItemIcon>
              <ListItemText primary="Select one correct answer per question" />
            </ListItem>
          </List>

          <Alert severity="info" sx={{ mt: 2 }}>
            Once you start the quiz, you cannot pause or restart it. Make sure
            you're ready before beginning.
          </Alert>

          <Box sx={{ mt: 4, display: "flex", justifyContent: "center" }}>
            <Button
              variant="contained"
              size="large"
              endIcon={<ArrowForward />}
              onClick={handleStartQuiz}
              disabled={isStarting || !quiz.data.isActive}
              sx={{ px: 6, py: 1.5 }}
            >
              {isStarting ? (
                <>
                  <CircularProgress size={24} sx={{ mr: 1 }} />
                  Starting...
                </>
              ) : (
                "Start Quiz"
              )}
            </Button>
          </Box>

          {!quiz.data.isActive && (
            <Alert severity="warning" sx={{ mt: 2 }}>
              This quiz is currently inactive and cannot be started.
            </Alert>
          )}
        </Stack>
      </Paper>
    </Container>
  );
};

export default QuizStartPage;
