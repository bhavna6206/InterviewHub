import { useAuth } from "../context/AuthContext";


const HomePage = () => {


  const {
    user
  } = useAuth();



  return (

    <div className="min-h-screen flex flex-col items-center justify-center">


      <h1 className="text-4xl font-bold text-blue-600">

        Interview Platform

      </h1>


      <p className="mt-4 text-gray-600">

        {
          user
            ? `Welcome ${user.name}`
            : "Prepare smarter for interviews"
        }

      </p>


    </div>

  );

};


export default HomePage;