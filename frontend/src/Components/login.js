import React, { useState, useContext } from "react";
import { AuthContext } from "../AuthContext";
import "./Navbar.css";

const LoginButton = () => {
  const [alert, setAlert] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const { login, signup, isAuthenticated, logout, user, error } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    let success = false;
    if (isSignup) {
      if (!name) return;
      success = await signup(email, password, name);
    } else {
      success = await login(email, password);
    }

    if (success) {
      setShowLoginModal(false);
      setEmail("");
      setPassword("");
      setName("");
    }
  };

  return (
    <>
      {isAuthenticated ? (
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ color: "#fff", fontWeight: "600", fontSize: "1rem" }}>{user?.name}</span>
          <img
            className="log-out"
            src={user?.picture}
            alt={user?.name}
            onClick={() => setAlert(!alert)}
            title="Click to logout"
            style={{ border: "2px solid #10b983", cursor: "pointer", borderRadius: "50%", width: "40px", height: "40px" }}
          />
        </div>
      ) : (
        <button onClick={() => setShowLoginModal(true)} className="buttons loginButtons">
          Log In
        </button>
      )}
      {alert && (
        <div style={{ position: "absolute", top: "70px", right: "20px", background: "white", padding: "15px", borderRadius: "10px", boxShadow: "0 4px 15px rgba(0,0,0,0.2)", color: "black", zIndex: 1000 }}>
          <div className="alert-text">
            Do you want to <span style={{ color: "red" }}>logout?</span>
          </div>
          <div className="alert-btn-container">
            <button className="alert-btn no" onClick={() => setAlert(false)}>
              No!
            </button>
            <button className="alert-btn" onClick={() => { logout(); setAlert(false); }}>
              Yes
            </button>
          </div>
        </div>
      )}

      {showLoginModal && (
        <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.7)", backdropFilter: "blur(5px)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 2000 }}>
          <div style={{ background: "#1a202c", padding: "40px", borderRadius: "15px", width: "90%", maxWidth: "400px", boxShadow: "0 10px 30px rgba(0,0,0,0.5)", color: "#fff", position: "relative" }}>
            <button onClick={() => setShowLoginModal(false)} style={{ position: "absolute", top: "15px", right: "20px", background: "transparent", border: "none", color: "#a0aec0", fontSize: "24px", cursor: "pointer" }}>
              &times;
            </button>
            <h2 style={{ marginBottom: "10px", textAlign: "center", color: "#10b983" }}>
              {isSignup ? "Create an Account" : "Welcome Back"}
            </h2>
            {error && <p style={{ color: "#fc8181", fontSize: "0.9rem", textAlign: "center", marginBottom: "10px" }}>{error}</p>}
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px", marginTop: "15px" }}>
              {isSignup && (
                <div>
                  <label style={{ display: "block", marginBottom: "8px", color: "#cbd5e0", fontSize: "0.9rem" }}>Full Name</label>
                  <input type="text" required value={name} onChange={(e) => setName(e.target.value)} style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #4a5568", background: "#2d3748", color: "#fff", outline: "none", fontSize: "1rem" }} placeholder="John Doe" />
                </div>
              )}
              <div>
                <label style={{ display: "block", marginBottom: "8px", color: "#cbd5e0", fontSize: "0.9rem" }}>Email Address</label>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #4a5568", background: "#2d3748", color: "#fff", outline: "none", fontSize: "1rem" }} placeholder="Enter your email" />
              </div>
              <div>
                <label style={{ display: "block", marginBottom: "8px", color: "#cbd5e0", fontSize: "0.9rem" }}>Password</label>
                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #4a5568", background: "#2d3748", color: "#fff", outline: "none", fontSize: "1rem" }} placeholder="Enter your password" />
              </div>
              <button type="submit" style={{ marginTop: "10px", background: "#10b983", color: "#fff", border: "none", padding: "14px", borderRadius: "8px", fontSize: "1rem", fontWeight: "bold", cursor: "pointer", transition: "0.3s" }}>
                {isSignup ? "Sign Up" : "Sign In"}
              </button>
            </form>
            <div style={{ textAlign: "center", marginTop: "20px", color: "#a0aec0", fontSize: "0.9rem" }}>
              {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
              <span onClick={() => { setIsSignup(!isSignup); }} style={{ color: "#10b983", cursor: "pointer", fontWeight: "bold" }}>
                {isSignup ? "Log In" : "Sign Up"}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default LoginButton;
