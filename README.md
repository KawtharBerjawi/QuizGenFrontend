# QuizGen — Frontend

Web app for **QuizGen**, an AI-powered e-learning platform. Instructors generate multiple-choice quizzes from any text with an LLM; students take quizzes and follow their results.

> Team project by Kawthar Berjawi and Aya Mrad. Backend API: [QuizGenBackend](https://github.com/KawtharBerjawi/QuizGenBackend)

## Features

- 🤖 Generate a quiz from pasted text with AI (instructors)
- ✍️ Create and edit quizzes manually
- 📝 Take quizzes and get instant scores (students)
- 📊 Results by quiz and by student
- 🔐 Sign up, login, email verification, forgot/reset password, protected routes

## Tech stack

React 19 · TypeScript · Vite · Material UI · Redux Toolkit · React Router · React Hook Form · Axios · Docker · GitHub Actions

## Run locally

1. Install Node.js and start the [backend](https://github.com/KawtharBerjawi/QuizGenBackend)
2. Set `VITE_API_URL` to the backend address in a `.env` file
3. Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

## Deployment

Each push to the `production` branch builds a Docker image (GitHub Container Registry) and deploys it to AWS EC2 automatically with GitHub Actions.
