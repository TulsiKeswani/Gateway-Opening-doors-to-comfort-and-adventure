import styles from './ForgotPassword.module.css'
import { useNavigate } from 'react-router-dom';

export default function StepOtp() {
  const navigate = useNavigate();
  return (
    <div className={styles.Container}>
        <div className={styles.Icon}><i class="fa-solid fa-lock"></i></div>
        <div className={styles.heading}>
             <h2>Verify OTP</h2>
            <p>Please enter the OTP we just sent you. <br /> It’s valid for 1 second only</p>
        </div>

        <div className={styles.inputBox}>
            <input type="text" placeholder="XXXX" maxLength="4"/>
        </div>
        <p>Don't receive the OTP? <span style={{color:"blue",cursor:"pointer"}}>Send Again</span></p>
        <button className={styles.sendOtp} >Verify OTP</button>
    </div>
  )
}
