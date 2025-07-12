/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCreateQuizMutation } from "../services/quiz";
import { useCreateQuestionMutation } from "../services/question";
import { useCreateAnswerMutation } from "../services/answer";
import {
     Box,
     Button,
     TextField,
     Typography,
     Container,
     Paper,
     Stack,
     FormControlLabel,
     Divider,
     CircularProgress,
     Alert,
     IconButton,
     List,
     ListItem,
     ListItemText,
     Checkbox,
     Dialog,
     DialogTitle,
     DialogContent,
     DialogActions,
} from "@mui/material";
import { Save, Cancel, Add, Delete, RadioButtonChecked, RadioButtonUnchecked } from "@mui/icons-material";
import AssistantIcon from "@mui/icons-material/Assistant";
import { useCreateQuizWithAIMutation } from "../services/ai";

const QuizCreateForm = () => {
     const navigate = useNavigate();
     const [createQuiz, { isLoading: isCreatingQuiz }] = useCreateQuizMutation();
     const [createQuestion] = useCreateQuestionMutation();
     const [createAnswer] = useCreateAnswerMutation();
     const [createQuizWithAI, { isLoading: isCreatingQuizWithAI }] = useCreateQuizWithAIMutation();

     const [quizTopic, setQuizTopic] = useState("");
     const [openCreateWithAI, setOpenCreateWithAI] = useState(false);

     // Form State
     const [quizData, setQuizData] = useState({
          title: "",
          description: "",
     });

     // Questions & Answers State
     const [questions, setQuestions] = useState<
          Array<{
               id?: string;
               text: string;
               points: number;
               answers: Array<{
                    id?: string;
                    text: string;
                    isCorrect: boolean;
               }>;
               isExpanded?: boolean;
          }>
     >([]);

     const [currentQuestion, setCurrentQuestion] = useState({
          text: "",
          points: 1,
     });

     const [currentAnswer, setCurrentAnswer] = useState({
          text: "",
          isCorrect: false,
          questionIndex: -1,
     });

     const [error, setError] = useState<string | null>(null);

     const handleQuizChange = (e: React.ChangeEvent<HTMLInputElement>) => {
          const { name, value, type, checked } = e.target;
          setQuizData((prev) => ({
               ...prev,
               [name]: type === "checkbox" ? checked : value,
          }));
     };

     const handleQuestionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
          const { name, value } = e.target;
          setCurrentQuestion((prev) => ({
               ...prev,
               [name]: name === "points" ? Math.max(1, parseInt(value) || 1) : value,
          }));
     };

     const handleAnswerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
          const { name, value, type, checked } = e.target;
          setCurrentAnswer((prev) => ({
               ...prev,
               [name]: type === "checkbox" ? checked : value,
          }));
     };

     const addQuestion = () => {
          if (!currentQuestion.text.trim()) return;

          setQuestions((prev) => [
               ...prev,
               {
                    text: currentQuestion.text,
                    points: currentQuestion.points,
                    answers: [],
                    isExpanded: true,
               },
          ]);
          setCurrentQuestion({ text: "", points: 1 });
     };

     const addAnswer = (questionIndex: number) => {
          if (!currentAnswer.text.trim()) return;

          setQuestions((prev) =>
               prev.map((q, idx) =>
                    idx === questionIndex
                         ? {
                                ...q,
                                answers: [
                                     ...q.answers,
                                     {
                                          text: currentAnswer.text,
                                          isCorrect: currentAnswer.isCorrect,
                                     },
                                ],
                           }
                         : q
               )
          );
          setCurrentAnswer({ text: "", isCorrect: false, questionIndex: -1 });
     };

     const removeQuestion = (index: number) => {
          setQuestions((prev) => prev.filter((_, i) => i !== index));
     };

     const removeAnswer = (questionIndex: number, answerIndex: number) => {
          setQuestions((prev) =>
               prev.map((q, idx) =>
                    idx === questionIndex
                         ? {
                                ...q,
                                answers: q.answers.filter((_, i) => i !== answerIndex),
                           }
                         : q
               )
          );
     };

     const toggleQuestionExpanded = (index: number) => {
          setQuestions((prev) => prev.map((q, idx) => (idx === index ? { ...q, isExpanded: !q.isExpanded } : q)));
     };

     const handleSubmit = async (e: React.FormEvent) => {
          e.preventDefault();
          setError(null);

          if (!quizData.title.trim()) {
               setError("Quiz title is required");
               return;
          }

          if (questions.length === 0) {
               setError("Please add at least one question");
               return;
          }

          for (const q of questions) {
               if (q.answers.length === 0) {
                    setError("Each question must have at least one answer");
                    return;
               }
               if (!q.answers.some((a) => a.isCorrect)) {
                    setError("Each question must have at least one correct answer");
                    return;
               }
          }

          try {
               // Create the quiz first
               const quiz = await createQuiz(quizData).unwrap();

               // Then create all questions and answers
               for (const question of questions) {
                    const createdQuestion = await createQuestion({
                         text: question.text,
                         quizId: quiz.data.id,
                    }).unwrap();

                    for (const answer of question.answers) {
                         await createAnswer({
                              text: answer.text,
                              isCorrect: answer.isCorrect,
                              questionId: createdQuestion.data.id,
                         });
                    }
               }

               navigate("/quizzes");
          } catch (err) {
               setError((err as any).data?.message || "Failed to create quiz");
               console.error("Error creating quiz:", err);
          }
     };

     const handleCreateQuizWithAI = async () => {
          try {
               await createQuizWithAI({ text: quizTopic }).unwrap();
               navigate(`/quizzes`);
          } catch (err) {
               setError((err as any).data?.message || "Failed to create quiz");
               console.error("Error creating quiz:", err);
          }
     };

     return (
          <Container maxWidth="md" sx={{ py: 4 }}>
               <Paper elevation={3} sx={{ p: 4 }}>
                    <Typography variant="h4" component="h1" sx={{ mb: 3 }}>
                         Create New Quiz{" "}
                         <Button
                              color="secondary"
                              variant="contained"
                              startIcon={<AssistantIcon />}
                              onClick={() => setOpenCreateWithAI(true)}
                              sx={{
                                   letterSpacing: "3px",
                                   borderRadius: "50px !important",
                                   textTransform: "uppercase !important",
                              }}
                         >
                              create with AI
                         </Button>
                    </Typography>

                    {error && (
                         <Alert severity="error" sx={{ mb: 3 }}>
                              {error}
                         </Alert>
                    )}

                    <Box component="form" onSubmit={handleSubmit} noValidate>
                         <Stack spacing={3}>
                              <TextField fullWidth required label="Quiz Title" name="title" value={quizData.title} onChange={handleQuizChange} />

                              <TextField
                                   fullWidth
                                   multiline
                                   rows={4}
                                   label="Description"
                                   name="description"
                                   value={quizData.description}
                                   onChange={handleQuizChange}
                              />

                              <Divider sx={{ my: 2 }} />
                              <Typography variant="h6">Questions</Typography>

                              {/* Question Input */}
                              <Stack spacing={2}>
                                   <TextField
                                        fullWidth
                                        required
                                        label="Question Text"
                                        name="text"
                                        value={currentQuestion.text}
                                        onChange={handleQuestionChange}
                                   />

                                   <Button variant="contained" startIcon={<Add />} onClick={addQuestion} disabled={!currentQuestion.text.trim()}>
                                        Add Question
                                   </Button>
                              </Stack>

                              {/* Questions List */}
                              {questions.map((question, qIndex) => (
                                   <Paper key={qIndex} elevation={2} sx={{ p: 2, mt: 2 }}>
                                        <Stack direction="row" alignItems="center" spacing={2}>
                                             <Typography sx={{ flexGrow: 1, fontWeight: "bold" }}>{question.text}</Typography>
                                             <IconButton onClick={() => toggleQuestionExpanded(qIndex)} size="small">
                                                  {question.isExpanded ? "▲" : "▼"}
                                             </IconButton>
                                             <IconButton onClick={() => removeQuestion(qIndex)} size="small" color="error">
                                                  <Delete />
                                             </IconButton>
                                        </Stack>

                                        {question.isExpanded && (
                                             <Box sx={{ mt: 2, pl: 2 }}>
                                                  <Typography variant="subtitle2" sx={{ mb: 1 }}>
                                                       Answers:
                                                  </Typography>

                                                  {/* Answer Input */}
                                                  <Stack spacing={2} sx={{ mb: 2 }}>
                                                       <TextField
                                                            fullWidth
                                                            size="small"
                                                            label="Answer Text"
                                                            name="text"
                                                            value={currentAnswer.questionIndex === qIndex ? currentAnswer.text : ""}
                                                            onChange={handleAnswerChange}
                                                            onFocus={() =>
                                                                 setCurrentAnswer((prev) => ({
                                                                      ...prev,
                                                                      questionIndex: qIndex,
                                                                 }))
                                                            }
                                                       />
                                                       <FormControlLabel
                                                            control={
                                                                 <Checkbox
                                                                      checked={
                                                                           currentAnswer.questionIndex === qIndex ? currentAnswer.isCorrect : false
                                                                      }
                                                                      onChange={handleAnswerChange}
                                                                      name="isCorrect"
                                                                      icon={<RadioButtonUnchecked />}
                                                                      checkedIcon={<RadioButtonChecked color="primary" />}
                                                                 />
                                                            }
                                                            label="Correct Answer"
                                                       />
                                                       <Button
                                                            variant="outlined"
                                                            size="small"
                                                            startIcon={<Add />}
                                                            onClick={() => addAnswer(qIndex)}
                                                            disabled={!currentAnswer.text.trim() || currentAnswer.questionIndex !== qIndex}
                                                            sx={{ alignSelf: "flex-start" }}
                                                       >
                                                            Add Answer
                                                       </Button>
                                                  </Stack>

                                                  {/* Answers List */}
                                                  <List dense>
                                                       {question.answers.map((answer, aIndex) => (
                                                            <ListItem
                                                                 key={aIndex}
                                                                 secondaryAction={
                                                                      <IconButton
                                                                           edge="end"
                                                                           onClick={() => removeAnswer(qIndex, aIndex)}
                                                                           color="error"
                                                                           size="small"
                                                                      >
                                                                           <Delete fontSize="small" />
                                                                      </IconButton>
                                                                 }
                                                            >
                                                                 <ListItemText
                                                                      primary={answer.text}
                                                                      primaryTypographyProps={{
                                                                           color: answer.isCorrect ? "primary" : "inherit",
                                                                           fontWeight: answer.isCorrect ? "bold" : "normal",
                                                                      }}
                                                                 />
                                                            </ListItem>
                                                       ))}
                                                  </List>
                                             </Box>
                                        )}
                                   </Paper>
                              ))}

                              <Divider sx={{ my: 2 }} />

                              <Stack direction="row" spacing={2} justifyContent="flex-end">
                                   <Button variant="outlined" startIcon={<Cancel />} onClick={() => navigate("/quizzes")}>
                                        Cancel
                                   </Button>
                                   <Button type="submit" variant="contained" startIcon={<Save />} disabled={isCreatingQuiz || questions.length === 0}>
                                        {isCreatingQuiz ? (
                                             <>
                                                  <CircularProgress size={20} sx={{ mr: 1 }} />
                                                  Creating...
                                             </>
                                        ) : (
                                             "Create Quiz"
                                        )}
                                   </Button>
                              </Stack>
                         </Stack>
                    </Box>
               </Paper>

               <Dialog fullWidth maxWidth="md" open={openCreateWithAI} onClose={() => setOpenCreateWithAI(false)}>
                    <DialogTitle>Create Quiz with AI</DialogTitle>
                    <DialogContent>
                         <TextField
                              multiline
                              rows={4}
                              fullWidth
                              placeholder="Enter quiz topic ..."
                              value={quizTopic}
                              onChange={(e) => setQuizTopic(e.target.value)}
                         />
                    </DialogContent>
                    <DialogActions sx={{ p: "0 24px 24px 24px" }}>
                         <Button startIcon={<Cancel />} variant="outlined" onClick={() => setOpenCreateWithAI(false)}>
                              Cancel
                         </Button>
                         <Button
                              variant="contained"
                              color="primary"
                              startIcon={<Save />}
                              onClick={handleCreateQuizWithAI}
                              disabled={isCreatingQuizWithAI || !quizTopic.trim()}
                         >
                              {isCreatingQuizWithAI ? (
                                   <>
                                        <CircularProgress size={20} sx={{ mr: 1 }} />
                                        Creating...
                                   </>
                              ) : (
                                   "Create Quiz"
                              )}
                         </Button>
                    </DialogActions>
               </Dialog>
          </Container>
     );
};

export default QuizCreateForm;
