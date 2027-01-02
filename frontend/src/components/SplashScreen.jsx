
import { useEffect, useRef } from "react";
import * as lottie from "lottie-web";

import tokoraAnimation from "../assets/tokora-intro.json";
import "../styles/SplashScreen.css";

function SplashScreen({ onComplete }) {
  const animationContainer = useRef(null);

  useEffect(() => {
    const animation = lottie.loadAnimation({
      container: animationContainer.current,
      renderer: "svg",
      loop: false,
      autoplay: true,
      animationData: tokoraAnimation,
    });

    animation.addEventListener("complete", onComplete);

    return () => animation.destroy();
  }, [onComplete]);

  return (
    <main className="tokora-splash">
      <div
        ref={animationContainer}
        className="splash-logo-animation"
      />
    </main>
  );
}

export default SplashScreen;
