import { useContext, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [redirect, setRedirect] = useState(false);

  const { login } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!email.trim() || !password) {
      setError("Please fill in email and password");
      setLoading(false);
      return;
    }

    const success = await login(email.trim(), password);
    setLoading(false);
    if (success) {
      setRedirect(true);
    } else {
      setError("Invalid email or password. Check your credentials or register first.");
    }
  };

  if (redirect) {
    return <Navigate to="/blogverse" />;
  }

  return (
    <div className="login-container">
      <div className="login-wrapper">
        {/* Header Section */}
        <div className="login-header">
          <div className="login-icon">
          <i className="fas fa-rocket me-3"></i>
          </div>
          <h1 className="login-title">BlogVerse</h1>
        </div>

        {/* Form Section */}
        <form onSubmit={handleSubmit} className="login-form">
          {error && (
            <div className="alert alert-danger alert-dismissible fade show" role="alert">
              <i className="fas fa-exclamation-circle me-2"></i>
              {error}
              <button
                type="button"
                className="btn-close"
                onClick={() => setError("")}
              ></button>
            </div>
          )}

          <div className="form-group mb-4">
            <label htmlFor="email" className="form-label">
              <i className="fas fa-envelope me-2"></i>Email
            </label>
            <input
              id="email"
              type="email"
              className="form-control form-control-lg"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              required
            />
          </div>

          <div className="form-group mb-4">
            <label htmlFor="password" className="form-label">
              <i className="fas fa-lock me-2"></i>Password
            </label>
            <input
              id="password"
              type="password"
              className="form-control form-control-lg"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-lg w-100 login-btn"
            disabled={loading}
          >
            {loading ? (
              <>
                <span
                  className="spinner-border spinner-border-sm me-2"
                  role="status"
                  aria-hidden="true"
                ></span>
                Logging in...
              </>
            ) : (
              <>
                <i className="fas fa-sign-in-alt me-2"></i>Sign In
              </>
            )}
          </button>

          <p className="mt-3 text-center text-muted">
            Don&apos;t have an account? <Link to="/register">Register</Link>
          </p>
        </form>

      </div>
    </div>
  );
}

export default Login;
