import { useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSubmitQuizMutation } from "../services/summary";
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
     Radio,
     RadioGroup,
     FormControlLabel,
     FormControl,
     Divider,
     Dialog,
     DialogTitle,
     DialogContent,
     DialogActions,
     IconButton,
} from "@mui/material";
import { NavigateNext, NavigateBefore, Send, Close } from "@mui/icons-material";
import type { AxiosError } from "axios";

const QuizAttemptPage = () => {
     const { quizId } = useParams();
     const navigate = useNavigate();
     const {
          data: quiz,
          isLoading,
          error,
     } = useGetQuizQuery(quizId!, {
          skip: !quizId,
          refetchOnMountOrArgChange: true,
     });
     const [submitQuiz] = useSubmitQuizMutation();

     // State for quiz attempt
     const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
     const [answers, setAnswers] = useState<Record<string, string>>({});
     const [isSubmitting, setIsSubmitting] = useState(false);

     // State for submission dialog
     const [submissionResult, setSubmissionResult] = useState<{
          showDialog: boolean;
          feedbackMessage: string;
     }>({
          showDialog: false,
          feedbackMessage: "",
     });

     // Handle answer selection
     const handleAnswerSelect = (questionId: string, answerId: string) => {
          setAnswers((prev) => ({
               ...prev,
               [questionId]: answerId,
          }));
     };

     // Navigation between questions
     const handleNextQuestion = () => {
          if (currentQuestionIndex < (quiz?.data?.questions?.length || 0) - 1) {
               setCurrentQuestionIndex((prev) => prev + 1);
          }
     };

     const handlePrevQuestion = () => {
          if (currentQuestionIndex > 0) {
               setCurrentQuestionIndex((prev) => prev - 1);
          }
     };

     // Handle dialog close
     const handleCloseDialog = () => {
          setSubmissionResult((prev) => ({ ...prev, showDialog: false }));
          navigate("/summary/user");
     };

     // Submit quiz
     const handleSubmit = useCallback(async () => {
          if (!quizId || isSubmitting) return;

          setIsSubmitting(true);
          try {
               const submission = {
                    quizId,
                    answers: Object.entries(answers).map(([questionId, answerId]) => ({
                         questionId,
                         answerId,
                    })),
               };

               const result = await submitQuiz(submission).unwrap();

               setSubmissionResult({
                    showDialog: true,
                    feedbackMessage: result.feedbackMessage || "You completed the quiz successfully!",
               });
          } catch (err) {
               console.error("Submission failed:", err);
               setIsSubmitting(false);
          }
     }, [quizId, answers, isSubmitting, submitQuiz]);

     if (isLoading) {
          return (
               <Container maxWidth="md" sx={{ py: 4 }}>
                    <CircularProgress />
               </Container>
          );
     }

     if (error || !quiz) {
          return (
               <Container maxWidth="md" sx={{ py: 4 }}>
                    <Alert severity="error">{(error as AxiosError)?.message || "Failed to load quiz"}</Alert>
                    <Button sx={{ mt: 2 }} onClick={() => navigate("/quizzes")}>
                         Back to Quizzes
                    </Button>
               </Container>
          );
     }

     const currentQuestion = quiz.data.questions?.[currentQuestionIndex];
     const totalQuestions = quiz.data.questions?.length || 0;

     return (
          <Container maxWidth="md" sx={{ py: 4 }}>
               <Paper elevation={3} sx={{ p: 4 }}>
                    <Stack spacing={3}>
                         {/* Quiz header with timer */}
                         <Stack direction="row" justifyContent="space-between" alignItems="center">
                              <Typography variant="h5" component="h2">
                                   {quiz.data.title}
                              </Typography>
                         </Stack>

                         <Divider />

                         {/* Question progress indicator */}
                         <Typography variant="subtitle1">
                              Question {currentQuestionIndex + 1} of {totalQuestions} •{" "}
                         </Typography>

                         {/* Current question */}
                         <Typography variant="h6" sx={{ mt: 2 }}>
                              {currentQuestion?.text}
                         </Typography>

                         {/* Answers */}
                         <FormControl component="fieldset" sx={{ mt: 2 }}>
                              <RadioGroup
                                   value={answers[currentQuestion?.id] || ""}
                                   onChange={(e) => handleAnswerSelect(currentQuestion?.id, e.target.value)}
                              >
                                   {currentQuestion?.answers?.map((answer) => (
                                        <FormControlLabel
                                             key={answer.id}
                                             value={answer.id}
                                             control={<Radio />}
                                             label={answer.text}
                                             sx={{
                                                  mb: 1,
                                                  p: 1,
                                                  borderRadius: 1,
                                                  "&:hover": { backgroundColor: "action.hover" },
                                             }}
                                        />
                                   ))}
                              </RadioGroup>
                         </FormControl>

                         {/* Navigation buttons */}
                         <Stack direction="row" justifyContent="space-between" sx={{ mt: 4 }}>
                              <Button
                                   variant="outlined"
                                   startIcon={<NavigateBefore />}
                                   onClick={handlePrevQuestion}
                                   disabled={currentQuestionIndex === 0}
                              >
                                   Previous
                              </Button>

                              {currentQuestionIndex < totalQuestions - 1 ? (
                                   <Button variant="contained" endIcon={<NavigateNext />} onClick={handleNextQuestion}>
                                        Next Question
                                   </Button>
                              ) : (
                                   <Button variant="contained" color="success" endIcon={<Send />} onClick={handleSubmit} disabled={isSubmitting}>
                                        {isSubmitting ? (
                                             <>
                                                  <CircularProgress size={24} sx={{ mr: 1 }} />
                                                  Submitting...
                                             </>
                                        ) : (
                                             "Submit Quiz"
                                        )}
                                   </Button>
                              )}
                         </Stack>

                         {/* Quick navigation */}
                         <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 2 }}>
                              {quiz.data.questions?.map((_, index) => (
                                   <Button
                                        key={index}
                                        variant={currentQuestionIndex === index ? "contained" : "outlined"}
                                        onClick={() => setCurrentQuestionIndex(index)}
                                        sx={{ minWidth: 40, height: 40 }}
                                   >
                                        {index + 1}
                                   </Button>
                              ))}
                         </Box>
                    </Stack>
               </Paper>

               {/* Submission Result Dialog */}
               <Dialog open={submissionResult.showDialog} onClose={handleCloseDialog} fullWidth maxWidth="sm">
                    <DialogTitle>
                         Quiz Submitted!
                         <IconButton
                              aria-label="close"
                              onClick={handleCloseDialog}
                              sx={{
                                   position: "absolute",
                                   right: 8,
                                   top: 8,
                                   color: (theme) => theme.palette.grey[500],
                              }}
                         >
                              <Close />
                         </IconButton>
                    </DialogTitle>
                    <DialogContent dividers>
                         <Typography variant="body1" sx={{ whiteSpace: "pre-line", py: 2 }}>
                              {submissionResult.feedbackMessage}
                         </Typography>
                    </DialogContent>
                    <DialogActions>
                         <Button variant="contained" onClick={handleCloseDialog} sx={{ mr: 2, mb: 2 }}>
                              View Summary
                         </Button>
                    </DialogActions>
               </Dialog>
          </Container>
     );
};

export default QuizAttemptPage;
