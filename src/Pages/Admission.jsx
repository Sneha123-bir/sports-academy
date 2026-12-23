
import { useState } from "react";
import FormInput from "../components/FormInput";
import FormSection from "../components/FormSection";

function Admission() {
  const [form, setForm] = useState({
    studentName: "",
    dob: "",
    gender: "",
    aadhaar: "",
    parentName: "",
    motherName: "",
    fatherMobile: "",
    alternateMobile: "",
    address: "",
    schoolName: "",
    standard: "",
    bloodGroup: "",
    sport: "",
    experience: "",
    experienceDetails: "",
    healthIssue: "",
    admissionFees: "",
    monthlyFees: "",
    admissionDate: "",
    emergencyName: "",
    emergencyMobile: "",
    studentPhoto: null,
    parentPhoto: null,
    dobProof: null,
    aadhaarCopy: null,
    parentSignature: null,
    studentSignature: null,
    parentConsent: false,
    disciplineConsent: false
  });

  // Calculate age automatically from Date of Birth
  function calculateAge(dob) {
    if (!dob) return "";

    const birthDate = new Date(dob);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const monthDifference =
      today.getMonth() - birthDate.getMonth();

    if (
      monthDifference < 0 ||
      (monthDifference === 0 &&
        today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    return age >= 0 ? age : "";
  }

  const age = calculateAge(form.dob);

  // Handle all form fields
  function handleChange(e) {
    const { name, value, type, checked, files } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]:
        type === "file"
          ? files[0] || null
          : type === "checkbox"
          ? checked
          : value
    }));
  }

  // Submit form
  function handleSubmit(e) {
    e.preventDefault();

    console.log("Admission Details:", {
      ...form,
      age
    });

    alert(
      "Admission form submitted! Backend connection is required to save the application."
    );
  }

  return (
    <div className="admission-page">

      {/* Page Header */}
      <div className="admission-banner">
        <span>OM SAI SPORTS ACADEMY</span>
        <h1>Admission Registration</h1>
        <p>
          Register today and begin your sports journey.
        </p>
      </div>

      <div className="admission-container">

        <div className="form-top">
          <h2>Student Admission Form</h2>
          <p>
            Please provide accurate information.
            Fields marked with * are mandatory.
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          {/* 01 STUDENT DETAILS */}
          <FormSection
            title="01. Student Personal Information"
            description="Enter the student's basic information."
          >
            <div className="form-grid">

              <FormInput
                label="Student Full Name"
                name="studentName"
                value={form.studentName}
                onChange={handleChange}
                placeholder="Enter student's full name"
                required
              />

              <FormInput
                label="Date of Birth"
                name="dob"
                type="date"
                value={form.dob}
                onChange={handleChange}
                required
              />

              <div className="form-group">
                <label>Age</label>
                <input
                  type="text"
                  value={age === "" ? "" : `${age} Years`}
                  placeholder="Automatically calculated"
                  readOnly
                />
              </div>

              <FormInput
                label="Gender"
                name="gender"
                type="select"
                value={form.gender}
                onChange={handleChange}
                options={["Male", "Female", "Other"]}
                required
              />

              <div className="form-group">
                <label>Aadhaar Card Number</label>
                <input
                  type="password"
                  name="aadhaar"
                  value={form.aadhaar}
                  onChange={handleChange}
                  placeholder="Enter 12 digit Aadhaar number"
                  inputMode="numeric"
                  pattern="[0-9]{12}"
                  maxLength="12"
                  autoComplete="off"
                />
                <small>Optional. Collect only if required.</small>
              </div>

            </div>
          </FormSection>

          {/* 02 PARENT DETAILS */}
          <FormSection
            title="02. Parent / Guardian Information"
            description="Enter parent and guardian contact details."
          >
            <div className="form-grid">

              <FormInput
                label="Parent / Guardian Full Name"
                name="parentName"
                value={form.parentName}
                onChange={handleChange}
                placeholder="Enter parent full name"
                required
              />

              <FormInput
                label="Mother's Full Name"
                name="motherName"
                value={form.motherName}
                onChange={handleChange}
                placeholder="Enter mother's name"
                required
              />

              <FormInput
                label="Father's Mobile Number"
                name="fatherMobile"
                type="tel"
                value={form.fatherMobile}
                onChange={handleChange}
                placeholder="10 digit mobile number"
                required
              />

              <FormInput
                label="Alternative Mobile Number"
                name="alternateMobile"
                type="tel"
                value={form.alternateMobile}
                onChange={handleChange}
                placeholder="Alternative contact number"
              />

            </div>
          </FormSection>

          {/* 03 EDUCATION DETAILS */}
          <FormSection
            title="03. Educational Information"
            description="Enter the student's current school details."
          >
            <div className="form-grid">

              <FormInput
                label="School Name"
                name="schoolName"
                value={form.schoolName}
                onChange={handleChange}
                placeholder="Enter school name"
                required
              />

              <FormInput
                label="Standard / Class"
                name="standard"
                type="select"
                value={form.standard}
                onChange={handleChange}
                options={[
                  "Nursery",
                  "Junior KG",
                  "Senior KG",
                  "1st Standard",
                  "2nd Standard",
                  "3rd Standard",
                  "4th Standard",
                  "5th Standard",
                  "6th Standard",
                  "7th Standard",
                  "8th Standard",
                  "9th Standard",
                  "10th Standard",
                  "11th Standard",
                  "12th Standard",
                  "Other"
                ]}
                required
              />

            </div>
          </FormSection>

          {/* 04 CONTACT AND HEALTH */}
          <FormSection
            title="04. Contact & Health Information"
            description="Provide residential address and health details."
          >
            <div className="form-grid">

              <FormInput
                label="Complete Residential Address"
                name="address"
                type="textarea"
                value={form.address}
                onChange={handleChange}
                placeholder="House number, street, city, district, PIN code"
                required
              />

              <FormInput
                label="Blood Group"
                name="bloodGroup"
                type="select"
                value={form.bloodGroup}
                onChange={handleChange}
                options={[
                  "A+",
                  "A-",
                  "B+",
                  "B-",
                  "AB+",
                  "AB-",
                  "O+",
                  "O-",
                  "Unknown"
                ]}
                required
              />

              <FormInput
                label="Health Problems / Previous Injuries"
                name="healthIssue"
                type="textarea"
                value={form.healthIssue}
                onChange={handleChange}
                placeholder="Mention any medical condition, allergy or previous injury. Write None if not applicable."
              />

            </div>
          </FormSection>

          {/* 05 SPORTS DETAILS */}
          <FormSection
            title="05. Sports Information"
            description="Select the sport and provide previous experience."
          >
            <div className="form-grid">

              <FormInput
                label="Select Sport"
                name="sport"
                type="select"
                value={form.sport}
                onChange={handleChange}
                options={[
                  "Cricket",
                  "Football",
                  "Other"
                ]}
                required
              />

              <FormInput
                label="Previous Sports Experience"
                name="experience"
                type="select"
                value={form.experience}
                onChange={handleChange}
                options={["Yes", "No"]}
                required
              />

              {form.experience === "Yes" && (
                <FormInput
                  label="Experience Details"
                  name="experienceDetails"
                  type="textarea"
                  value={form.experienceDetails}
                  onChange={handleChange}
                  placeholder="Mention sport, duration and achievements"
                  required
                />
              )}

            </div>
          </FormSection>

          {/* 06 FEES DETAILS */}
          <FormSection
            title="06. Admission & Fees Details"
            description="Enter the applicable academy fees."
          >
            <div className="form-grid">

              <FormInput
                label="Admission Fees (₹)"
                name="admissionFees"
                type="number"
                value={form.admissionFees}
                onChange={handleChange}
                placeholder="Enter admission fees"
                required
              />

              <FormInput
                label="Monthly Fees (₹)"
                name="monthlyFees"
                type="number"
                value={form.monthlyFees}
                onChange={handleChange}
                placeholder="Enter monthly fees"
                required
              />

              <FormInput
                label="Admission Date"
                name="admissionDate"
                type="date"
                value={form.admissionDate}
                onChange={handleChange}
                required
              />

            </div>
          </FormSection>

          {/* 07 DOCUMENTS */}
          <FormSection
            title="07. Photo & Document Upload"
            description="Upload the required photographs and documents."
          >
            <div className="form-grid">

              <FormInput
                label="Student Passport Size Photo"
                name="studentPhoto"
                type="file"
                value=""
                onChange={handleChange}
                accept="image/png,image/jpeg"
                required
              />

              <FormInput
                label="Parent Photograph"
                name="parentPhoto"
                type="file"
                value=""
                onChange={handleChange}
                accept="image/png,image/jpeg"
              />

              <FormInput
                label="Date of Birth Proof"
                name="dobProof"
                type="file"
                value=""
                onChange={handleChange}
                accept="image/*,.pdf"
                required
              />

              <FormInput
                label="Aadhaar Card Copy (If Required)"
                name="aadhaarCopy"
                type="file"
                value=""
                onChange={handleChange}
                accept="image/*,.pdf"
              />

              <FormInput
                label="Parent / Guardian Signature"
                name="parentSignature"
                type="file"
                value=""
                onChange={handleChange}
                accept="image/*"
                required
              />

              <FormInput
                label="Student Signature"
                name="studentSignature"
                type="file"
                value=""
                onChange={handleChange}
                accept="image/*"
              />

            </div>

            <p className="upload-note">
              Accepted formats: JPG, JPEG, PNG and PDF where applicable.
            </p>
          </FormSection>

          {/* 08 EMERGENCY CONTACT */}
          <FormSection
            title="08. Emergency Contact Information"
            description="Details to contact in case of an emergency."
          >
            <div className="form-grid">

              <FormInput
                label="Emergency Contact Person"
                name="emergencyName"
                value={form.emergencyName}
                onChange={handleChange}
                placeholder="Enter contact person's name"
                required
              />

              <FormInput
                label="Emergency Mobile Number"
                name="emergencyMobile"
                type="tel"
                value={form.emergencyMobile}
                onChange={handleChange}
                placeholder="Enter emergency contact number"
                required
              />

            </div>
          </FormSection>

          {/* 09 DECLARATION */}
          <FormSection
            title="09. Parent Consent & Declaration"
            description="Please read and accept the following declarations."
          >

            <div className="consent-item">
              <input
                type="checkbox"
                id="parentConsent"
                name="parentConsent"
                checked={form.parentConsent}
                onChange={handleChange}
                required
              />

              <label htmlFor="parentConsent">
                I give my consent for my child to participate
                in training and sports activities organized
                by Om Sai Sports Academy.
              </label>
            </div>

            <div className="consent-item">
              <input
                type="checkbox"
                id="disciplineConsent"
                name="disciplineConsent"
                checked={form.disciplineConsent}
                onChange={handleChange}
                required
              />

              <label htmlFor="disciplineConsent">
                I agree that my child will follow the academy's
                rules, regulations and discipline during training.
              </label>
            </div>

            <p className="declaration-note">
              I confirm that the information provided in this
              admission form is accurate and complete.
            </p>

          </FormSection>

          {/* SUBMIT */}
          <button type="submit" className="form-submit">
            Submit Admission Application
          </button>

        </form>
      </div>
    </div>
  );
}

export default Admission;
