import { useState } from "react";
import { useForm } from "react-hook-form";
import useAuth from "../../../Hooks/useAuth";
import { Link, useLocation, useNavigate } from "react-router";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { register, handleSubmit } = useForm();
  const { signinUser, signInGoogle } = useAuth();

  const location = useLocation();
  const navigate = useNavigate();
  const googleButton = () => {
    signInGoogle()
      .then((result) => {
        console.log(result);
        navigate(location?.state || "/");
      })
      .then((error) => {
        if (error) {
          console.log(error);
        }
      });
  };

  const handleLogin = (data) => {
    signinUser(data.email, data.password)
      .then((result) => {
        console.log(result.user);
        navigate(location?.state || "/");
      })
      .then((error) => {
        console.log(error);
      });
  };

  return (
    <div>
      <div className="min-h-screen mb-20 mt-10 rounded-2xl flex items-center justify-center bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900 px-4">
        <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-8 text-white">
          <h1 className="text-3xl font-bold text-center mb-2">Welcome Back</h1>

          <p className="text-center text-gray-300 mb-6">Login to continue</p>

          <form onSubmit={handleSubmit(handleLogin)} className="space-y-4">
            <input
              type="email"
              {...register("email")}
              placeholder="Email address"
              className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />

            {/* Password Field */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                {...register("password")}
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-300 hover:text-white"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            <div className="mb-3 text-right">
              <Link to="/forgetpassword">Forgot Password?</Link>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-indigo-500 hover:bg-indigo-600 font-semibold transition"
            >
              Login
            </button>
          </form>

          <div className="flex items-center my-6">
            <div className="flex-1 h-px bg-white/20"></div>
            <span className="px-3 text-sm text-gray-300">OR</span>
            <div className="flex-1 h-px bg-white/20"></div>
          </div>

          <button
            onClick={googleButton}
            className="w-full flex items-center justify-center gap-3 bg-white text-gray-700 font-medium py-3 rounded-lg shadow-md hover:shadow-lg transition"
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              className="w-5 h-5"
              alt="google"
            />
            Continue with Google
          </button>
          <p className="text-sm text-center mt-2 text-white">
            First time here?{" "}
            <Link
              state={location.state}
              to="/registration"
              className="text-white underline font-medium"
            >
              Register now.
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
