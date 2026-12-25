import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { useAuth } from "../context/AuthContext";


const loginSchema = z.object({

  email: z
    .string()
    .email("Enter a valid email"),

  password: z
    .string()
    .min(1, "Password is required"),

});



const LoginPage = () => {


  const {
    login
  } = useAuth();



  const navigate = useNavigate();



  const {
    register,
    handleSubmit,
    formState: {
      errors
    }

  } = useForm({

    resolver: zodResolver(loginSchema),

  });



  const onSubmit = async (data) => {


    try {


      await login(data);


      toast.success(
        "Login successful"
      );


      navigate("/");



    } catch (error) {


      toast.error(

        error.response?.data?.message ||
        "Login failed"

      );


    }


  };




  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-50">


      <form

        onSubmit={handleSubmit(onSubmit)}

        className="bg-white p-8 rounded-xl shadow-md w-full max-w-md"


      >


        <h1 className="text-3xl font-bold mb-6 text-center text-blue-600">

          Login

        </h1>



        <input

          {...register("email")}

          placeholder="Email"

          className="w-full border p-3 rounded mb-2"

        />


        {
          errors.email && (

            <p className="text-red-500 text-sm mb-3">

              {errors.email.message}

            </p>

          )
        }




        <input

          {...register("password")}

          type="password"

          placeholder="Password"

          className="w-full border p-3 rounded mb-2"

        />



        {
          errors.password && (

            <p className="text-red-500 text-sm mb-3">

              {errors.password.message}

            </p>

          )
        }




        <button

          className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700"

        >

          Login

        </button>



        <p className="text-center mt-4 text-gray-600">

          Don't have an account?


          <Link

            to="/register"

            className="text-blue-600 ml-2"

          >

            Register

          </Link>


        </p>



      </form>


    </div>

  );


};


export default LoginPage;