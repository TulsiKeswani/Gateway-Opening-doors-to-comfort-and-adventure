import styles from './ForgotPassword.module.css'
import StepTakePhoneOrEmail from './StepTakePhoneOrEmail';
import StepOtp from './StepOtp';
import { useState } from 'react';

export default function ForgotPassword() {
  const steps ={
        1 : StepTakePhoneOrEmail,
        2 : StepOtp
  }

  const [step,setStep] = useState(1);
  const Step = steps[step];
  function onNext(){
      setStep(step + 1);
  }
  return (
      <>
        <Step onClick={onNext}/>
      </>
  )
}
