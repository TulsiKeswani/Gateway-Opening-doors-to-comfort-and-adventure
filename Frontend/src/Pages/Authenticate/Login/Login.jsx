import styles from "../CenterCard/CenterCard.module.css"
import CenterCard from './../CenterCard/CenterCard';
import { useNavigate } from 'react-router-dom';

export default function Login({changeStage}) {
  const navigate = useNavigate();
  return (
    
       
    <CenterCard>
          <div>
              <h2>Welcome Back To Gateway :)</h2>
              <p>Please Enter Login Details Below</p>
          </div>

          <div className={styles.input}> 
              <input type="text" placeholder="Enter Registered Phone Or Email"/>
              <input type="Password" placeholder="Enter Your Password"/>
          </div>
          <p onClick={() => navigate("/authenticate/resetPassword")} className={styles.forgotpassword}>Forgot Password?</p>

          <button>Sign in</button>

          <p>Don't Have an account? <span style={{color : "blue",cursor:"pointer"}} onClick={() => changeStage()}>Signup</span></p>
       
       </CenterCard>
 
  )
}
