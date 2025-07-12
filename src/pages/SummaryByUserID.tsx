import { useGetUserSummariesQuery } from "../services/summary";
import { Box, Typography, Container, Paper, Stack } from "@mui/material";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import { Quiz, Score } from "@mui/icons-material";
import dayjs from "dayjs";

const UserSummaryView = () => {
  const { data: summaries, isLoading } = useGetUserSummariesQuery();

  const columns: GridColDef[] = [
    {
      field: "quiz.title",
      headerName: "Quiz Name",
      minWidth: 200,
      renderCell: (params) => (
        <Stack direction="row" alignItems="center" spacing={1}>
          <Quiz color="primary" />
          <Typography>{params.row.quiz.title}</Typography>
        </Stack>
      ),
    },
    {
      field: "quiz.correctAnswers",
      headerName: "Correct Answers",
      minWidth: 200,
      renderCell: (params) => {
        return (
          <Typography>{`${params.row.correctAnswers}/${params.row.totalQuestions}`}</Typography>
        );
      },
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
          <Score fontSize="large" color="primary" />
          <Typography variant="h4">Your Quiz Results</Typography>
        </Stack>

        {summaries?.data?.length === 0 ? (
          <Typography variant="body1" color="text.secondary">
            You haven't completed any quizzes yet.
          </Typography>
        ) : (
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
        )}
      </Paper>
    </Container>
  );
};

export default UserSummaryView;
