import React from 'react'
import { useState } from 'react';
import Login from './../Login/Login';
import Signup from './../Signup/Signup';
import styles from "./Register.module.css"
import { useSearchParams } from 'react-router-dom';
import { useEffect } from 'react';

export default function Register() {
  const [searchParams] = useSearchParams();
  const val = searchParams.get("value") || 0;
  const [stage,setStage] = useState(val);
  useEffect(() => {
      setStage(searchParams.get("value") || 1);
  },[searchParams]);

  const changeState = () => {
          (stage == 0) ? setStage(1) : setStage(0);
  }
  return (
    <div className={styles.formContainer}>
        <div className={styles.img}>
            <img src="/images/logo.png" alt="Logo Image" />
        </div>
        
        <div className={styles.button}>
            <button onClick={() => setStage(0)} style = {{ backgroundColor: stage == 0 ? "#f95f0c" : "rgba(2, 6, 23, 0.9)" }}>Login</button>
            <button onClick={() => setStage(1)} style = {{ backgroundColor: stage == 1 ? "#f95f0c" : "rgba(2, 6, 23, 0.9)" }}>Signup</button>
        </div>
          {stage == 0 ? <Login changeStage={changeState}/> : <Signup changeStage={changeState}/>}
    </div>
      
  )
}
