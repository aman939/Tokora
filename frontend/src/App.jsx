import { useState } from "react";

import Login from "./components/Login";
import Signup from "./components/Signup";
import Dashboard from "./pages/Dashboard";

function App() {

  // temporary login
  const params = new URLSearchParams(window.location.search);

  const [page, setPage] = useState(
    params.get("page") === "dashboard" ? "dashboard" : "login"
  );

  if (page === "dashboard") {
    return <Dashboard />;
  }

  if (page === "signup") {
    return <Signup onLogin={() => setPage("login")} />;
  }

  return (
    <Login
      onSignup={() => setPage("signup")}
    />
  );
}

export default App;