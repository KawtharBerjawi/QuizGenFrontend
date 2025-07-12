import "./Container.css";
import Box from "@mui/material/Box";
import { useAppSelector } from "../../store/store";
import { useLoggedUserQuery } from "../../services/auth";

const Container = ({ children }: { children: React.ReactNode }) => {
  let className = "";
  const { data: loggedUser, isError } = useLoggedUserQuery(undefined);
  const { drawerOpen } = useAppSelector((state) => state.app);
  if (loggedUser && drawerOpen && !isError) className = "smallContainer";
  else if (loggedUser && !drawerOpen && !isError) className = "mediumContainer";
  else className = "largeContainer";
  return <Box className={className}>{children}</Box>;
};

export default Container;
