import AddIcon from '@mui/icons-material/Add';
import QuizIcon from '@mui/icons-material/Quiz';
import ChecklistIcon from '@mui/icons-material/Checklist';

export const instructorDrawerItems = [
    {
        text: 'Quizzes',
        Icon: QuizIcon,
        path: '/quizzes',
    },
    {
        text: 'Create Quiz',
        Icon: AddIcon,
        path: '/quizzes/create',
    },
];

export const studentDrawerItems = [
    {
        text: 'Quizzes',
        Icon: QuizIcon,
        path: '/quizzes',
    },
    {
        text: 'My Summaries',
        Icon: ChecklistIcon,
        path: '/summary/user',
    },
];

