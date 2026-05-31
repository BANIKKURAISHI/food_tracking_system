import { useState } from "react";
import { useForm } from "react-hook-form";
// import Swal from "sweetalert2";
import useAuth from "../../../Hooks/useAuth";
import { Link, useLocation, useNavigate } from "react-router";
import axios from "axios";

const Registration = () => {
  const location=useLocation()
  const navigate=useNavigate()
    const [showPassword, setShowPassword] = useState(false);
const [showConfirmPassword, setShowConfirmPassword] = useState(false);
const {registerUser,signInGoogle,updateUser}=useAuth()
const {register,handleSubmit,  formState: { errors }}=useForm()
const handleRegisterButton=(data)=>{
  console.log(data.photo)
  const profileImage=data.photo[0]
registerUser(data.email,data.password)
.then(result=>{
  console.log(result.user)
  // !!!store first photo imagbb 
 const formData=new FormData()
 formData.append('image',profileImage)
 const image_Api_url=`https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_host}`
 axios.post(image_Api_url,formData)
   .then((response) => {
    console.log(response.data);
    const userUpdateInfo={
      displayName:data.name ,
      photoURL:response.data.data.url
    
    }
    updateUser(userUpdateInfo)
    .then(()=>{
    console.log('user profile update')
    navigate(location?.state || "/")
    }).then((error)=>{if(error){
      console.log(error)
    }})


  })
  .catch((error) => {
    console.error(error);
  })
  .finally(() => {
    console.log("Request completed");
  });
  // *** then upload photo 

  
})
.then(error=>{
  if(error){
    console.log(error)
  }
})
    }
   
const googleButton=()=>{
  signInGoogle()
  .then(result=>{
    console.log(result)
    navigate(location?.state || "/")
  }).then(error=>{if(error){
    console.log(error)
  }})
  
}

  return (
        <div>
             <div className="min-h-screen mb-20 mt-10 rounded-2xl flex items-center justify-center bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900 px-4">
  <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-8 text-white">

    <h1 className="text-3xl font-bold text-center mb-2">
      Create Account
    </h1>

    <p className="text-center text-gray-300 mb-6">
      Sign up to get started
    </p>
   
    <form onSubmit={handleSubmit(handleRegisterButton)} className="space-y-4">

      <input
        type="text"
        {...register('name',{ required: true})}
        placeholder="Full Name"
        className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400"
      />
      {errors.name?.type === "required" && (
        <p className="text-red-700">Name is required</p>
      )}
      <input
        type="email"
         {...register('email',{ required: true})}
        placeholder="Email address"
        className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400"
      />
       {errors.email?.type === "required" && (
        <p className="text-red-700">Email is required</p>
      )}
       {/* {photo image } */}
    <input type="file" placeholder="Upload Your Photo" {...register('photo',{ required: true})} className="w-full  rounded-lg border border-white/20 text-gray-500 file-input  focus:outline-none focus:ring-2 focus:ring-indigo-400" />
    {errors.photo?.type === "required" && (
        <p className="text-red-700">Photo is required</p>
      )}



      {/* Password */}
      <div className="relative">
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
           {...register('password',{ required: true,minLength:6})}
          className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
         {errors.password?.type === "required" && (
        <p className="text-red-700">Password is required</p>
      )}
         {errors.password?.type === "minLength" && (
        <p className="text-red-700">Password must be 6 characters or longer</p>
      )}
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-300 hover:text-white"
        >
          {showPassword ? "Hide" : "Show"}
        </button>
      </div>

      {/* Confirm Password */}
      <div className="relative">
        <input
          type={showConfirmPassword ? "text" : "password"}
            {...register("confirmPassword",{ required: true})}
          placeholder="Confirm Password"
          className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <button
          type="button"
          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-300 hover:text-white"
        >
          {showConfirmPassword ? "Hide" : "Show"}
        </button>
      </div>

      <button
        type="submit"
        className="w-full py-3 rounded-lg bg-indigo-500 hover:bg-indigo-600 font-semibold transition"
      >
        Register
      </button>
    </form>

    <div className="flex items-center my-6">
      <div className="flex-1 h-px bg-white/20"></div>
      <span className="px-3 text-sm text-gray-300">OR</span>
      <div className="flex-1 h-px bg-white/20"></div>
    </div>

    <button onClick={googleButton} className="w-full flex items-center justify-center gap-3 bg-white text-gray-700 font-medium py-3 rounded-lg shadow-md hover:shadow-lg transition">
      <img
        src="https://www.svgrepo.com/show/475656/google-color.svg"
        className="w-5 h-5"
        alt="google"
      />
      Continue with Google
    </button>
        <p className="text-sm text-center mt-2 text-white">
   Already have an account?
  <Link state={location.state} to="/login" className="text-white underline font-medium">
    Login
  </Link>
</p>

  </div>
</div>

        </div>
    );
  }

export default Registration;