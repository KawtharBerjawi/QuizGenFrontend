import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import { useLocation, useNavigate } from 'react-router';
import ListItemButton from '@mui/material/ListItemButton';
import { Typography, type SvgIconTypeMap } from '@mui/material';
import type { OverridableComponent } from '@mui/material/OverridableComponent';

interface DrawerItemProps {
    text: string;
    open: boolean;
    path: string;
    Icon: OverridableComponent<SvgIconTypeMap<object, 'svg'>> & {
        muiName: string;
    };
}

const DrawerItem = ({ Icon, text, path }: DrawerItemProps) => {
    const navigate = useNavigate();
    const { pathname } = useLocation();

    const isActive = pathname === path;

    return (
        <ListItem disablePadding sx={{ padding: '0.15rem 0.3rem' }}>
            <ListItemButton onClick={() => navigate(path)}>
                <ListItemIcon>
                    <Icon color={isActive ? 'primary' : undefined} />
                </ListItemIcon>
                <ListItemText>
                    <Typography color={isActive ? 'primary' : undefined}>{text}</Typography>
                </ListItemText>
            </ListItemButton>
        </ListItem>
    );
};

export default DrawerItem;
