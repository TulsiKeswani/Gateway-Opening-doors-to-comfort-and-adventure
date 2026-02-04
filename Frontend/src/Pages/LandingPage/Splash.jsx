import styles from "./LandingPage.module.css";
import {useEffect } from "react";


export default function Splash({setSplashOn}) {
  useEffect(() => {
    // 3 sec baad greet hide ho jaaye
    const timer = setTimeout(() => {
      setSplashOn(false);
    }, 3000);

    return () => clearTimeout(timer); // cleanup
  }, []);

  return (
    <div className={styles.greeting_div}>
      <img src="/images/Splash.png" alt="Greeting Image" />
    </div>
  );
}
