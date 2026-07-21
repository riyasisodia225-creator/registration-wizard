function StepOne({ formData, updateFormData, onNext }) {
  function handleChange(e) {
    // e.target.name field ka naam hai (firstName/lastName/dob)
    // e.target.value jo user ne type kiya
    updateFormData({ [e.target.name]: e.target.value });
  }

  return (
    <div>
      <h2>Step 1: Personal Info</h2>

      <label>First Name</label>
      <input
        type="text"
        name="firstName"
        value={formData.firstName}
        onChange={handleChange}
      />

      <label>Last Name</label>
      <input
        type="text"
        name="lastName"
        value={formData.lastName}
        onChange={handleChange}
      />

      <label>Date of Birth</label>
      <input
        type="date"
        name="dob"
        value={formData.dob}
        onChange={handleChange}
      />

      <button type="button" onClick={onNext}>
        Next
      </button>
    </div>
  );
}

export default StepOne;