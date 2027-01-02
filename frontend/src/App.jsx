
import { useState } from "react";

import Dashboard from "./pages/Dashboard";
import SplashScreen from "./components/SplashScreen";

import "./App.css";

function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <>
      {showIntro ? (
        <SplashScreen
          onComplete={() => setShowIntro(false)}
        />
      ) : (
        <Dashboard />
      )}
    </>
  );
}

export default App;
