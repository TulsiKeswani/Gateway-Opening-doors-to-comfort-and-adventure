import styles from "../CenterCard/CenterCard.module.css"
import CenterCard from './../CenterCard/CenterCard';

export default function Signup({changeStage}) {
  return (
    
       
    <CenterCard>
          <div>
              <h2>Welcome To Gateway :)</h2>
              <p>Please Enter Your Details</p>
          </div>

          <div className={styles.input}> 
              <input type="text" placeholder="Enter Your FullName"/>
              <input type="email" placeholder="Enter Your Email"/>
              <input type="text" placeholder="Enter Your Phone"/>
              <input type="Password" placeholder="Enter Your Password"/>
          </div>
          <button>Sign Up</button>

          <p>Already Have an account? <span style={{color : "blue",cursor:"pointer"}} onClick={() => changeStage()}>Signin</span></p>
       
       </CenterCard>
 
  )
}
