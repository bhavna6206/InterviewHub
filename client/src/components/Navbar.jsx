import { Link, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import toast from "react-hot-toast";

import { useAuth } from "../context/AuthContext";


const Navbar = () => {

  const {
    user,
    logout,
  } = useAuth();


  const navigate = useNavigate();



  const handleLogout = async () => {

    try {

      await logout();

      toast.success(
        "Logged out successfully"
      );

      navigate("/login");


    } catch (error) {

      toast.error(
        "Logout failed"
      );

    }

  };



  return (

    <nav className="bg-white shadow px-6 py-4 flex justify-between items-center">


      <Link
        to="/"
        className="text-xl font-bold text-blue-600"
      >
        Interview Platform
      </Link>



      <div className="flex items-center gap-5">


        {
          user ? (

            <>

              <span className="text-gray-700">

                {user.name}

              </span>


              <button

                onClick={handleLogout}

                className="flex items-center gap-2 text-red-600"

              >

                <LogOut size={18}/>

                Logout

              </button>

            </>


          ) : (

            <>

              <Link
                to="/login"
                className="text-blue-600"
              >
                Login
              </Link>


              <Link
                to="/register"
                className="text-blue-600"
              >
                Register
              </Link>

            </>

          )

        }


      </div>


    </nav>

  );

};


export default Navbar;