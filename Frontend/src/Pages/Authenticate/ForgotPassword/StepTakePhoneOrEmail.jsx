import styles from './ForgotPassword.module.css'
import { useNavigate } from 'react-router-dom';

export default function StepTakePhoneOrEmail({onClick}) {
  const navigate = useNavigate();
  return (
    <div className={styles.Container}>
        <div className={styles.Icon}><i class="fa-solid fa-lock"></i></div>
        <div className={styles.heading}>
             <h2>Trouble logging in?</h2>
            <p>Enter your email, phone, or username and we'll send <br /> you a OTP to get back into your account.</p>
        </div>
        <div className={styles.inputBox}>
            <input type="text" placeholder="Enter Email,Phone, Or, Username"/>
        </div>
        <button className={styles.sendOtp} onClick={onClick}>Send OTP</button>

      <div className={styles.line}>
          <div>-----------------------</div>
          <span>OR</span>
          <div>-----------------------</div>
      </div>
        
        <p style={{cursor:"pointer",marginBottom : "3rem"}} onClick={() => navigate("/authenticate?value=1")}>Create New Account</p>

        <button className={styles.backLogin} onClick={() => navigate("/authenticate?value=0")}>Back Login</button>
    </div>
  )
}
