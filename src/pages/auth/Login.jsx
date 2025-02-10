import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../../redux/authSlice"; // Adjust the path as necessary
import { useNavigate } from "react-router-dom";
import Logo from "../../images/logo.png";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { status, error } = useSelector((state) => state.auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const credentials = { email, password };
    dispatch(loginUser(credentials))
      .unwrap()
      .then(() => navigate("/")) // Redirect after login
      .catch((err) => console.error("Login failed:", err));
  };

  return (
    <div className="flex  items-center justify-between mx-auto">
      {/* Left Side - Logo & Text */}
      <div className="hidden md:flex flex-col items-center justify-center w-1/2  p-10 shadow-lg rounded-l-lg">
        <img src={Logo} alt="Logo" className="w-24 h-24 mb-4" />
        <h2 className="text-3xl font-bold">Welcome Back!</h2>
        <p className="text-gray-400 text-sm mt-2 text-center">
          Login to access your account and explore more features.
        </p>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full md:w-[40%] p-10 shadow-lg rounded-r-lg">
      <h2 className="text-3xl font-bold text-center 
         mb-6">Login</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-300 text-sm font-medium">Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-transparent p-3 mt-1 border rounded-lg bg-gray-100 focus:outline-none focus:ring-2 focus:ring-secondary"
            />
          </div>
          <div>
            <label className="block text-gray-300 text-sm font-medium">Password:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-transparent p-3 mt-1 border rounded-lg bg-gray-100 focus:outline-none focus:ring-2 focus:ring-secondary"
            />
          </div>
          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full btn btn-primary"
          >
            {status === "loading" ? "Logging in..." : "Login"}
          </button>
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        </form>
        <p className="text-center text-sm text-gray-400 mt-4">
          Don't have an account?{" "}
          <button
            onClick={() => navigate("/register")}
            className="text-secondary font-semibold"
          >
            Register
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;


