import Avatar from "@mui/material/Avatar";
import { enqueueSnackbar } from "notistack";
import { Fragment, useRef, useState } from "react";
import LogoutIcon from "@mui/icons-material/Logout";
import { IconButton, Menu, MenuItem } from "@mui/material";
import authApi, { useLazyLogoutQuery } from "../../../../services/auth";
import { useAppDispatch, useAppSelector } from "../../../../store/store";

const UserMenu = () => {
     const userMenuRef = useRef(null);
     const dispatch = useAppDispatch();
     const [logout] = useLazyLogoutQuery();
     const loggedUser = useAppSelector((state) => state.auth);
     const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

     const handleToggleUserMenu = () => {
          setIsUserMenuOpen(!isUserMenuOpen);
     };

     const handleLogout = async () => {
          const { message } = await logout(undefined).unwrap();
          enqueueSnackbar({ variant: "success", message });
          dispatch(authApi.util.invalidateTags(["loggedUser"]));
          window.location.href = "/login";
     };

     return (
          <Fragment>
               <IconButton onClick={handleToggleUserMenu} ref={userMenuRef}>
                    <Avatar {...stringAvatar(`${loggedUser?.firstName} ${loggedUser?.lastName}`)} />
               </IconButton>
               <Menu open={isUserMenuOpen} anchorEl={userMenuRef.current} onClose={handleToggleUserMenu} sx={{ marginTop: "0.25rem" }}>
                    <MenuItem onClick={handleLogout}>
                         <LogoutIcon fontSize="small" sx={{ marginRight: "0.5rem" }} /> Logout
                    </MenuItem>
               </Menu>
          </Fragment>
     );
};

export default UserMenu;

function stringAvatar(name: string) {
     return {
          children: `${name.split(" ")[0][0]}${name.split(" ")[1][0]}`,
     };
}
