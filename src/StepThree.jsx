function StepThree({ formData, onBack, onSubmit }) {
  return (
    <div>
      <h2>Step 3: Review & Submit</h2>

      <p><strong>First Name:</strong> {formData.firstName}</p>
      <p><strong>Last Name:</strong> {formData.lastName}</p>
      <p><strong>Date of Birth:</strong> {formData.dob}</p>
      <p><strong>Email:</strong> {formData.email}</p>

      <div>
        <button type="button" onClick={onBack}>
          Back
        </button>
        <button type="button" onClick={onSubmit}>
          Submit
        </button>
      </div>
    </div>
  );
}

export default StepThree;