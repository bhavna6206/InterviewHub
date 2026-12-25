import {
  Routes,
  Route,
} from "react-router-dom";


import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";


import ProtectedRoute from "./ProtectedRoute";



const AppRoutes = () => {


  return (

    <Routes>


      <Route

        path="/"

        element={

          <ProtectedRoute>

            <HomePage />

          </ProtectedRoute>

        }

      />



      <Route

        path="/login"

        element={<LoginPage />}

      />



      <Route

        path="/register"

        element={<RegisterPage />}

      />


    </Routes>

  );


};


export default AppRoutes;