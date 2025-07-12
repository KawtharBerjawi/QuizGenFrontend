import { Navigate, Route, Routes } from "react-router";
import Container from "./layouts/Container/Container";
import LoginPage from "./pages/Login";
import RegisterPage from "./pages/Register";
import ForgotPasswordPage from "./pages/ForgetPassword";
import QuizzesPage from "./pages/Quizses";
import QuizForm from "./pages/QuizForm";
import QuizSummaryView from "./pages/SummaryByQuizID";
import UserSummaryView from "./pages/SummaryByUserID";
import VerifyEmailPage from "./pages/VerifyEmail";
import QuizStartPage from "./pages/QuizStart";
import QuizAttemptPage from "./pages/QuizAttempt";
import ResetPasswordPage from "./pages/ResetPassword";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import AuthRedirect from "./components/AuthRedirect/AuthRedirect";

const Router = () => {
     return (
          <Container>
               <Routes>
                    <Route path="/" element={<Navigate to="/quizzes" />} />

                    {/* Auth routes with redirect if already logged in */}
                    <Route
                         path="/login"
                         element={
                              <AuthRedirect>
                                   <LoginPage />
                              </AuthRedirect>
                         }
                    />

                    <Route
                         path="/register"
                         element={
                              <AuthRedirect>
                                   <RegisterPage />
                              </AuthRedirect>
                         }
                    />

                    <Route
                         path="/forgot-password"
                         element={
                              <AuthRedirect>
                                   <ForgotPasswordPage />
                              </AuthRedirect>
                         }
                    />

                    <Route
                         path="/verify-email/:token"
                         element={
                              <AuthRedirect>
                                   <VerifyEmailPage />
                              </AuthRedirect>
                         }
                    />

                    <Route
                         path="/reset-password/:token"
                         element={
                              <AuthRedirect>
                                   <ResetPasswordPage />
                              </AuthRedirect>
                         }
                    />

                    <Route
                         path="/quizzes"
                         element={
                              <ProtectedRoute allowedRoles={["instructor", "student"]}>
                                   <QuizzesPage />
                              </ProtectedRoute>
                         }
                    />

                    <Route
                         path="/quizzes/create"
                         element={
                              <ProtectedRoute allowedRoles={["instructor"]}>
                                   <QuizForm />
                              </ProtectedRoute>
                         }
                    />

                    <Route
                         path="/quizzes/:quizId"
                         element={
                              <ProtectedRoute allowedRoles={["student"]}>
                                   <QuizStartPage />
                              </ProtectedRoute>
                         }
                    />

                    <Route
                         path="/quizzes/:quizId/attempt"
                         element={
                              <ProtectedRoute allowedRoles={["student"]}>
                                   <QuizAttemptPage />{" "}
                              </ProtectedRoute>
                         }
                    />

                    <Route
                         path="/summary/user"
                         element={
                              <ProtectedRoute allowedRoles={["student"]}>
                                   <UserSummaryView />{" "}
                              </ProtectedRoute>
                         }
                    />

                    <Route
                         path="/summary/:quizId"
                         element={
                              <ProtectedRoute allowedRoles={["instructor"]}>
                                   <QuizSummaryView />{" "}
                              </ProtectedRoute>
                         }
                    />
               </Routes>
          </Container>
     );
};

export default Router;
