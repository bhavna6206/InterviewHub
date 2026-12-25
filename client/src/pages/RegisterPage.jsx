import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { useAuth } from "../context/AuthContext";



const registerSchema = z.object({

  name: z
    .string()
    .min(2, "Name is required"),


  email: z
    .string()
    .email("Enter a valid email"),


  password: z
    .string()
    .min(6, "Password must contain 6 characters"),


});



const RegisterPage = () => {


  const {
    register: registerUser
  } = useAuth();



  const navigate = useNavigate();



  const {

    register,

    handleSubmit,

    formState: {
      errors
    }

  } = useForm({

    resolver: zodResolver(registerSchema),

  });




  const onSubmit = async (data) => {


    try {


      await registerUser(data);



      toast.success(
        "Registration successful"
      );



      navigate("/");



    } catch(error) {


      toast.error(

        error.response?.data?.message ||
        "Registration failed"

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

          Register

        </h1>




        <input

          {...register("name")}

          placeholder="Name"

          className="w-full border p-3 rounded mb-2"

        />

        {
          errors.name && (

            <p className="text-red-500 text-sm mb-3">

              {errors.name.message}

            </p>

          )
        }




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

          Register

        </button>




        <p className="text-center mt-4 text-gray-600">


          Already have an account?


          <Link

            to="/login"

            className="text-blue-600 ml-2"

          >

            Login

          </Link>


        </p>



      </form>


    </div>

  );


};


export default RegisterPage;