/* eslint-disable @typescript-eslint/no-explicit-any */
import { useParams } from "react-router-dom";
import { useGetQuizSummariesQuery } from "../services/summary";
import { Box, Typography, Container, Paper, Stack, Chip } from "@mui/material";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import { Person, Schedule, Quiz } from "@mui/icons-material";
import dayjs from "dayjs";

const QuizSummaryView = () => {
  const { quizId } = useParams();
  const { data: summaries, isLoading } = useGetQuizSummariesQuery(quizId!);

  const columns: GridColDef[] = [
    {
      field: "student.userName",
      headerName: "Student",
      minWidth: 300,
      renderCell: (params) => (
        <Stack direction="row" alignItems="center" spacing={1}>
          <Person color="primary" />
          <Typography>{params.row.student.userName}</Typography>
        </Stack>
      ),
    },
    {
      field: "correctAnswers",
      headerName: "Correct Answers",
      minWidth: 200,
      renderCell: (params: any) => (
        <Typography>
          {params.row.correctAnswers}/{params.row.totalQuestions}
        </Typography>
      ),
    },
    {
      field: "createdAt",
      headerName: "Completed At",
      minWidth: 200,
      renderCell: (params) => {
        return (
          <Typography>
            {dayjs(params.row.createdAt).format("DD/MM/YYYY HH:mm")}
          </Typography>
        );
      },
    },
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 4 }}>
          <Quiz fontSize="large" color="primary" />
          <Typography variant="h4">Quiz Attempts Summary</Typography>
          <Chip
            label={`${summaries?.data?.length || 0} attempts`}
            color="primary"
            icon={<Schedule />}
            sx={{ ml: "auto" }}
          />
        </Stack>

        <Box sx={{ height: 500, width: "100%" }}>
          <DataGrid
            rows={summaries?.data || []}
            columns={columns}
            loading={isLoading}
            disableRowSelectionOnClick
            disableColumnMenu
            hideFooter
            getRowId={(row) => row.id}
            sx={{
              "& .MuiDataGrid-cell": {
                borderBottom: "none",
                py: 1,
              },
              "& .MuiDataGrid-columnHeaders": {
                backgroundColor: "background.paper",
                borderBottom: "none",
              },
            }}
          />
        </Box>
      </Paper>
    </Container>
  );
};

export default QuizSummaryView;
