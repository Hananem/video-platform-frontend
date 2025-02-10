import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../../redux/authSlice"; // Adjust the path if necessary
import { useNavigate } from "react-router-dom";
import Logo from "../../images/logo.png";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error } = useSelector((state) => state.auth);

  const handleRegister = (e) => {
    e.preventDefault();
    dispatch(registerUser({ username, email, password }))
      .unwrap()
      .then(() => navigate("/login")) // Redirect after successful registration
      .catch(() => {});
  };

  return (
    <div className="flex  items-center justify-center">
    <div className="flex  items-center justify-between w-full">
      {/* Left Side - Logo & Welcome Text */}
      <div className="hidden md:flex flex-col items-center justify-center w-1/2  p-10 shadow-lg rounded-l-lg">
        <img src={Logo} alt="Logo" className="w-24 h-24 mb-4" />
        <h2 className="text-3xl font-bold">Welcome to Vidly</h2>
        <p className="text-gray-400 text-sm mt-2 text-center">
          Watch, upload, and explore videos from creators worldwide.
        </p>
      </div>

      {/* Right Side - Registration Form */}
      <div className="w-full md:w-[40%]  p-10 shadow-lg rounded-r-lg">
        <h2 className="text-3xl font-bold text-center 
         mb-6">
          Create Your Account
        </h2>
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-gray-300 text-sm font-medium">
              Username:
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full bg-transparent p-3 mt-1 border border-gray-700 rounded-lg bg-gray-700 focus:outline-none focus:ring-2 focus:ring-secondary"
            />
          </div>
          <div>
            <label className="block text-gray-300 text-sm font-medium">
              Email:
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-transparent p-3 mt-1 border border-gray-700 rounded-lg bg-gray-700 focus:outline-none focus:ring-2 focus:ring-secondary"
            />
          </div>
          <div>
            <label className="block text-gray-300 text-sm font-medium">
              Password:
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-transparent p-3 mt-1 border border-gray-700 rounded-lg bg-gray-700 focus:outline-none focus:ring-2 focus:ring-secondary"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full btn btn-primary"
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>
        <p className="text-center text-sm text-gray-400 mt-4">
          Already have an account?{" "}
          <a href="/login" className="text-secondary hover:underline">
            Login
          </a>
        </p>
      </div>
    </div>
    </div>
  );
};

export default Register;
