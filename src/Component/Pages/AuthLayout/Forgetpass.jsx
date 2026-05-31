
import { useForm } from "react-hook-form";
import useAuth from "../../../Hooks/useAuth";
import Swal from "sweetalert2";


const Forgetpass = () => {

const {
    register,
    handleSubmit,
    formState: { errors }}=useForm()
const {forgetPassword}=useAuth()

    const resetPassword=(data)=>{
    console.log(data.email)
    forgetPassword(data.email)
    .then(()=>{
         Swal.fire(
        "Success",
        "Password reset email sent! Check your inbox",
        "success"
      ); 
    })
    .catch(error=>{
       Swal.fire("Error", error.message, "error");  
    })
    }

    return (
    <> 
    
<div className="min-h-screen mb-20 mt-10 rounded-2xl flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-blue-200 px-4">
  <div className="w-full max-w-md bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-xl border">

    <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
      Forgot Password
    </h2>

    <p className="text-center text-gray-500 mb-6 text-sm">
      Enter your email to receive a reset link
    </p>

    <form onSubmit={handleSubmit(resetPassword)} className="space-y-5">

      <input
        type="email"
        {...register("email", { required: "Email is required" })}
        placeholder="Email address"
        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
      />
      {errors.name?.type === "required" && (
            <p className="text-red-500 text-sm">
             We couldn’t find any account associated with this email address.
            </p>
          )}
      <button
        type="submit"
        className="w-full py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition shadow-md"
      >
        Send Reset Email
      </button>

    </form>

    <p className="text-xs text-center text-gray-400 mt-5">
      We’ll send a secure link to reset your password
    </p>

  </div>
</div>


   </>     
    );
};

export default Forgetpass;