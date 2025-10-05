import Footer from "../Pages/Shared/Footer";
import { Outlet, useLocation } from "react-router-dom";
import NavBar from "../Pages/Shared/NavBar/NavBar";

const Main = () => {
  const location = useLocation();
  console.log(location);
  const isLoginAndIsSignUp =
    location.pathname.includes("login") || location.pathname.includes("signUp"); //remove the header and fotter to the login form

  return (
    <div>
      {isLoginAndIsSignUp || <NavBar></NavBar>}
      <Outlet></Outlet>
      {isLoginAndIsSignUp || <Footer></Footer>}
    </div>
  );
};

export default Main;
