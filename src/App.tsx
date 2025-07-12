import Router from "./Router";
import { useLoggedUserQuery } from "./services/auth";
import AppDrawer from "./layouts/AppDrawer/AppDrawer";
import SnackBarProvider from "./components/SnackBarProvider/SnackBarProvider";

function App() {
  const { data: loggedUser, isError } = useLoggedUserQuery(undefined);

  return (
    <>
      <SnackBarProvider />
      {!!loggedUser && !isError && <AppDrawer />}
      <Router />
    </>
  );
}

export default App;
