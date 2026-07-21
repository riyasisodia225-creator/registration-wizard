import { useState } from "react";
import StepOne from "./StepOne";
import StepTwo from "./StepTwo";
import StepThree from "./StepThree";

function App() {
  // Ye "master" state hai — sara form data yahin rehta hai
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    dob: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [submitted, setSubmitted] = useState(false);

  // Ye function child components ko milega, jisse wo formData update kar sakein
  function updateFormData(fields) {
    setFormData((prev) => ({ ...prev, ...fields }));
  }

  function handleSubmit() {
    console.log("Final Form Data:", formData);
    setSubmitted(true);
  }

  if (submitted) {
    return <h1>✅ Registration Successful!</h1>;
  }

  return (
    <div style={{ maxWidth: 400, margin: "40px auto" }}>
      <p>Step {step} of 3</p>

      {step === 1 && (
        <StepOne
          formData={formData}
          updateFormData={updateFormData}
          onNext={() => setStep(2)}
        />
      )}

      {step === 2 && (
        <StepTwo
          formData={formData}
          updateFormData={updateFormData}
          onNext={() => setStep(3)}
          onBack={() => setStep(1)}
        />
      )}

      {step === 3 && (
        <StepThree
          formData={formData}
          onBack={() => setStep(2)}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
}

export default App;
        
          