
import { useState, useCallback } from "react";

import SplashScreen from "./components/SplashScreen";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Dashboard from "./pages/Dashboard";

import "./App.css";

function App() {

  // Check whether dashboard was requested
  const params = new URLSearchParams(window.location.search);

  // Initial page
  const [page, setPage] = useState(() => {
    return params.get("page") === "dashboard"
      ? "dashboard"
      : "intro";
  });

  // Called when introduction animation finishes
  const handleIntroComplete = useCallback(() => {
    setPage("login");
  }, []);

  // 1. INTRODUCTION PAGE
  if (page === "intro") {
    return (
      <SplashScreen
        onComplete={handleIntroComplete}
      />
    );
  }

  // 2. LOGIN PAGE
  if (page === "login") {
    return (
      <Login
        onSignup={() => setPage("signup")}
      />
    );
  }

  // 3. SIGNUP PAGE
  if (page === "signup") {
    return (
      <Signup
        onLogin={() => setPage("login")}
      />
    );
  }

  // 4. DASHBOARD PAGE
  if (page === "dashboard") {
    return <Dashboard />;
  }

  return null;
}

export default App;
