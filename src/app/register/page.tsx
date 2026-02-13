
"use client"
import React,{useState} from 'react'
import Welcome from '@/components/Welcome'
import RegisterForm from '@/components/RegisterForm'

function Register(){
    const[step,setStep] = useState(1)
//      const nextStep = (num: number) => setStep(num);
//   const previousStep = (num: number) => setStep(num);
//   function nextStep(stepNumber: number) {
//     setStep(stepNumber);
//   }


    return(
        <div>
            {step==1? <Welcome nextStep={setStep}/>:<RegisterForm previousStep={setStep}/>}
           
        </div>
    )

    // <>
    //   {step === 1 && <Welcome nextStep={setStep} />}
    //   {step === 2 && <RegisterForm />}
    // </>

}

export default Register 