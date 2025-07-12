import { useNavigate } from "react-router-dom";
import { useGetAllQuizzesQuery } from "../services/quiz";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardActions,
  Grid,
  Typography,
  Stack,
  Chip,
  CircularProgress,
} from "@mui/material";
import { Add, Quiz, School } from "@mui/icons-material";
import { useLoggedUserQuery } from "../services/auth";

const QuizzesPage = () => {
  const navigate = useNavigate();
  const { data: loggedUser } = useLoggedUserQuery(undefined);
  const { data: quizzes, isLoading } = useGetAllQuizzesQuery();

  return (
    <Box>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mb: 4 }}
      >
        <Typography variant="h4" component="h1">
          <Quiz sx={{ verticalAlign: "middle", mr: 1 }} />
          Quizzes
        </Typography>
      </Stack>

      {isLoading && (
        <Box display="flex" justifyContent="center" sx={{ mt: 4 }}>
          <CircularProgress />
        </Box>
      )}

      <Grid container spacing={3}>
        {quizzes?.data?.map((quiz) => (
          <Grid key={quiz.id}>
            <Card
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                backgroundColor: "#dfdfdf75",
                borderRadius: "5px !important",
                minWidth: "300px",
                maxWidth: "300px",
              }}
            >
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography gutterBottom variant="h5" component="h2">
                  {quiz.title}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 2 }}
                >
                  {quiz.description || "No description available"}
                </Typography>
                <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                  <Chip
                    icon={<School fontSize="small" />}
                    label={quiz.isActive ? "Active" : "Inactive"}
                    size="small"
                    color={quiz.isActive ? "success" : "default"}
                  />
                </Stack>
              </CardContent>
              <CardActions sx={{ justifyContent: "flex-end" }}>
                {loggedUser?.role === "instructor" && (
                  <Button
                    fullWidth
                    size="small"
                    onClick={() => navigate(`/summary/${quiz.id}`)}
                  >
                    Preview
                  </Button>
                )}

                {loggedUser?.role === "student" && (
                  <Button
                    fullWidth
                    size="small"
                    variant="contained"
                    onClick={() => navigate(`/quizzes/${quiz.id}`)}
                  >
                    Start Quiz
                  </Button>
                )}
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {!isLoading && quizzes?.data?.length === 0 && (
        <Box textAlign="center" sx={{ mt: 4 }}>
          <Typography variant="h6" color="text.secondary">
            No quizzes available yet
          </Typography>
          <Button
            variant="outlined"
            startIcon={<Add />}
            onClick={() => navigate("/quizzes/create")}
            sx={{ mt: 2 }}
          >
            Create your first quiz
          </Button>
        </Box>
      )}
    </Box>
  );
};

export default QuizzesPage;
