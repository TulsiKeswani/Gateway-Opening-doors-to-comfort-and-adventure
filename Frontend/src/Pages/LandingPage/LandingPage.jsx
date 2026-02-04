import { useState,useEffect } from "react";
import Splash from './Splash';
import MainPage from './MainPage/MainPage';

function LandingPage() {
  const [splashOn, setSplashOn] = useState(true);


  return(
    <>
    {
        splashOn ? 
            <Splash setSplashOn = {setSplashOn}></Splash>
        : 
            <MainPage></MainPage>
    }
    </>
  )
}

export default LandingPage;
