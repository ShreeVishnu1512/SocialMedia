import 'bootstrap/dist/css/bootstrap.min.css';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    // Add signup logic here (API call, validation, etc.)
    alert(`Username: ${username}\nEmail: ${email}\nPassword: ${password}`);
    navigate("/login");
  };

  return (
    <div className="d-flex justify-content-end align-items-center min-vh-100 p-5">
      <div
        className="login-container bg-white p-5 rounded shadow"
        style={{ maxWidth: "400px", width: "100%", minHeight: "650px" }}
      >
        <h2 className="mb-5 text-center">Create your Listopick account</h2>
        <form onSubmit={handleSubmit}>
          <label htmlFor="username" className="form-label">
            Username
          </label>
          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              id="username"
              placeholder="Username"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <div className="mb-3">
            <input
              type="email"
              className="form-control"
              id="email"
              placeholder="Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <label htmlFor="password" className="form-label">
            Password
          </label>
          <div className="mb-3">
            <input
              type="password"
              className="form-control"
              id="password"
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <label htmlFor="confirmPassword" className="form-label">
            Confirm Password
          </label>
          <div className="mb-4">
            <input
              type="password"
              className="form-control"
              id="confirmPassword"
              placeholder="Confirm Password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>
          <p className="text-center">
            Already have an account?{" "}
            <a href="/login" className="signup-link">
              Log In
            </a>
          </p>
          <button
            type="submit"
            className="btn btn-primary w-100 mb-3">
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
