import { useState } from "react";

function StepTwo({ formData, updateFormData, onNext, onBack }) {
  // Ye local states sirf UI ke liye hain (error messages, show/hide toggle) —
  // actual form data (email/password) parent mein hi rehta hai
  const [showPassword, setShowPassword] = useState(false);

  function handleChange(e) {
    updateFormData({ [e.target.name]: e.target.value });
  }

  // Real-time validation checks — ye har render pe chalte hain,
  // submit ka wait nahi karte
  const emailError =
    formData.email && !formData.email.includes("@")
      ? "Email must contain @"
      : "";

  const passwordError =
    formData.password && formData.password.length < 8
      ? "Password must be at least 8 characters"
      : "";

  const confirmError =
    formData.confirmPassword &&
    formData.confirmPassword !== formData.password
      ? "Passwords do not match"
      : "";

  // Next button tabhi enable hoga jab teeno fields bhari ho aur koi error na ho
  const isNextDisabled =
    !formData.email ||
    !formData.password ||
    !formData.confirmPassword ||
    emailError ||
    passwordError ||
    confirmError;

  return (
    <div>
      <h2>Step 2: Account Details</h2>

      <label>Email</label>
      <input
        type="text"
        name="email"
        value={formData.email}
        onChange={handleChange}
      />
      {emailError && <p style={{ color: "red" }}>{emailError}</p>}

      <label>Password</label>
      <input
        type={showPassword ? "text" : "password"}
        name="password"
        value={formData.password}
        onChange={handleChange}
      />
      {passwordError && <p style={{ color: "red" }}>{passwordError}</p>}

      <label>Confirm Password</label>
      <input
        type={showPassword ? "text" : "password"}
        name="confirmPassword"
        value={formData.confirmPassword}
        onChange={handleChange}
      />
      {confirmError && <p style={{ color: "red" }}>{confirmError}</p>}

      <button type="button" onClick={() => setShowPassword(!showPassword)}>
        {showPassword ? "🙈 Hide" : "👁️ Show"} Password
      </button>

      <div>
        <button type="button" onClick={onBack}>
          Back
        </button>
        <button type="button" onClick={onNext} disabled={isNextDisabled}>
          Next
        </button>
      </div>
    </div>
  );
}

export default  StepTwo;