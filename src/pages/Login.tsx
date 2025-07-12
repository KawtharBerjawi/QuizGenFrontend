import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useLoginMutation } from "../services/auth";
import { useForm } from "react-hook-form";
import { Box, Button, TextField, Typography, Container, Paper, Stack, InputAdornment, IconButton } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";

type LoginFormData = {
     email: string;
     password: string;
};

const LoginPage = () => {
     const navigate = useNavigate();
     const [login, { isLoading }] = useLoginMutation();
     const [showPassword, setShowPassword] = useState(false);

     const { register, handleSubmit } = useForm<LoginFormData>({});

     const onSubmit = async (data: LoginFormData) => {
          try {
               await login(data).unwrap();
               navigate("/quizzes");
          } catch (err) {
               console.error("Login failed:", err);
          }
     };

     return (
          <Container maxWidth="sm" sx={{ mt: 8 }}>
               <Paper elevation={3} sx={{ p: 4 }}>
                    <Typography variant="h4" component="h1" align="center" gutterBottom>
                         Login
                    </Typography>

                    <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                         <TextField fullWidth label="Email" variant="outlined" type="email" {...register("email")} />

                         <TextField
                              fullWidth
                              label="Password"
                              variant="outlined"
                              type={showPassword ? "text" : "password"}
                              InputProps={{
                                   endAdornment: (
                                        <InputAdornment position="end">
                                             <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                                                  {showPassword ? <VisibilityOff /> : <Visibility />}
                                             </IconButton>
                                        </InputAdornment>
                                   ),
                              }}
                              {...register("password")}
                         />

                         <Stack direction="row" justifyContent="space-between" alignItems="center">
                              <Typography variant="body2">
                                   <Link to="/forgot-password" style={{ textDecoration: "none" }}>
                                        Forgot password?
                                   </Link>
                              </Typography>

                              <Button type="submit" variant="contained" size="large" disabled={isLoading} sx={{ px: 4 }}>
                                   {isLoading ? "Logging in..." : "Login"}
                              </Button>
                         </Stack>

                         <Typography variant="body1" align="center" sx={{ mt: 2 }}>
                              Don't have an account?{" "}
                              <Link to="/register" style={{ textDecoration: "none" }}>
                                   Sign up
                              </Link>
                         </Typography>
                    </Box>
               </Paper>
          </Container>
     );
};

export default LoginPage;
