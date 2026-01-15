'use client'
import React, { useState } from 'react'
import Welcome from './_components/Welcome'
import RegisterForm from './_components/RegisterForm'

const Register = () => {
  const [step, setStep] = useState(1)
  return (
    <div className="overflow-hidden">
      {step === 1 ? <Welcome setStep={setStep} /> : <RegisterForm setStep={setStep} />}
    </div>
  )
}

export default Register
