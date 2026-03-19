import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Register.css";

const COURSES = [
  "Web & Mobile App Development",
  "Artificial Intelligence",
  "Graphic Design",
  "Cybersecurity",
  "Cloud Computing",
  "Data Science",
];

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    fullName: "", email: "", password: "", confirmPassword: "",
    phone: "", cnic: "", course: "", gender: "", dob: "", address: "", avatar: null,
  });

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "avatar" && files[0]) {
      setForm((f) => ({ ...f, avatar: files[0] }));
      setAvatarPreview(URL.createObjectURL(files[0]));
    } else {
      setForm((f) => ({ ...f, [name]: value }));
    }
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateStep1 = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = "Full name required";
    if (!form.email.match(/^\S+@\S+\.\S+$/)) e.email = "Valid email required";
    if (form.password.length < 6) e.password = "Min 6 characters";
    if (form.password !== form.confirmPassword) e.confirmPassword = "Passwords don't match";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep2 = () => {
    const e = {};
    if (!form.phone.match(/^(\+92|0)[0-9]{10}$/)) e.phone = "Valid Pakistani phone (e.g. 03001234567)";
    if (!form.cnic.match(/^[0-9]{5}-[0-9]{7}-[0-9]$/)) e.cnic = "Format: 00000-0000000-0";
    if (!form.course) e.course = "Please select a course";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) setStep(2);
    else if (step === 2 && validateStep2()) setStep(3);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => {
        if (v && k !== "confirmPassword") fd.append(k, v);
      });
      await register(fd);
      showToast("Registration successful! Welcome to Saylani 🎉");
      setTimeout(() => navigate("/dashboard"), 1500);
    } catch (err) {
      showToast(err.response?.data?.message || "Registration failed. Try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  const stepLabels = ["Personal Info", "Course Details", "Upload & Finish"];

  return (
    <div className="register-page">
      <div className="register-left">
        <div className="brand">
          <div className="brand-logo">
            <i className="fas fa-graduation-cap"></i>
          </div>
          <h1>Saylani Mass IT Training</h1>
          <p>Empowering youth with free, world-class technology education</p>
        </div>
        <div className="features">
          {[
            { icon: "fa-laptop-code", text: "Industry-relevant curriculum" },
            { icon: "fa-certificate", text: "Free certification programs" },
            { icon: "fa-users", text: "50,000+ trained professionals" },
            { icon: "fa-briefcase", text: "Job placement assistance" },
          ].map((f) => (
            <div className="feature-item" key={f.text}>
              <i className={`fas ${f.icon}`}></i>
              <span>{f.text}</span>
            </div>
          ))}
        </div>
        <div className="left-circle c1"></div>
        <div className="left-circle c2"></div>
      </div>

      <div className="register-right">
        <div className="register-card">
          <div className="reg-header">
            <h2>Create Account</h2>
            <p>Step {step} of 3 — <strong>{stepLabels[step - 1]}</strong></p>
          </div>

          <div className="step-indicator">
            {[1, 2, 3].map((s, i) => (
              <React.Fragment key={s}>
                <div className={`step-dot ${s === step ? "active" : s < step ? "done" : ""}`}>
                  {s < step ? <i className="fas fa-check"></i> : s}
                </div>
                {i < 2 && (
                  <div className="step-line">
                    <div className="step-line-fill" style={{ width: step > s ? "100%" : "0%" }}></div>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            {step === 1 && (
              <div className="form-step">
                <div className="form-group">
                  <label>Full Name</label>
                  <input className={`form-control ${errors.fullName ? "error" : ""}`}
                    name="fullName" value={form.fullName} onChange={handleChange}
                    placeholder="Muhammad Ali" />
                  {errors.fullName && <span className="err-msg"><i className="fas fa-exclamation-circle"></i> {errors.fullName}</span>}
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input className={`form-control ${errors.email ? "error" : ""}`}
                    name="email" type="email" value={form.email} onChange={handleChange}
                    placeholder="you@example.com" />
                  {errors.email && <span className="err-msg"><i className="fas fa-exclamation-circle"></i> {errors.email}</span>}
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Password</label>
                    <input className={`form-control ${errors.password ? "error" : ""}`}
                      name="password" type="password" value={form.password} onChange={handleChange}
                      placeholder="Min 6 characters" />
                    {errors.password && <span className="err-msg"><i className="fas fa-exclamation-circle"></i> {errors.password}</span>}
                  </div>
                  <div className="form-group">
                    <label>Confirm Password</label>
                    <input className={`form-control ${errors.confirmPassword ? "error" : ""}`}
                      name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange}
                      placeholder="Repeat password" />
                    {errors.confirmPassword && <span className="err-msg"><i className="fas fa-exclamation-circle"></i> {errors.confirmPassword}</span>}
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="form-step">
                <div className="form-row">
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input className={`form-control ${errors.phone ? "error" : ""}`}
                      name="phone" value={form.phone} onChange={handleChange}
                      placeholder="03001234567" />
                    {errors.phone && <span className="err-msg"><i className="fas fa-exclamation-circle"></i> {errors.phone}</span>}
                  </div>
                  <div className="form-group">
                    <label>CNIC</label>
                    <input className={`form-control ${errors.cnic ? "error" : ""}`}
                      name="cnic" value={form.cnic} onChange={handleChange}
                      placeholder="00000-0000000-0" />
                    {errors.cnic && <span className="err-msg"><i className="fas fa-exclamation-circle"></i> {errors.cnic}</span>}
                  </div>
                </div>
                <div className="form-group">
                  <label>Select Course</label>
                  <select className={`form-control ${errors.course ? "error" : ""}`}
                    name="course" value={form.course} onChange={handleChange}>
                    <option value="">-- Choose your course --</option>
                    {COURSES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                  {errors.course && <span className="err-msg"><i className="fas fa-exclamation-circle"></i> {errors.course}</span>}
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Gender</label>
                    <select className="form-control" name="gender" value={form.gender} onChange={handleChange}>
                      <option value="">Select gender</option>
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Date of Birth</label>
                    <input className="form-control" name="dob" type="date"
                      value={form.dob} onChange={handleChange} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Address</label>
                  <textarea className="form-control" name="address" value={form.address}
                    onChange={handleChange} placeholder="Your full address" rows={2}></textarea>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="form-step">
                <div className="avatar-upload-area">
                  <div className="avatar-preview-circle">
                    {avatarPreview
                      ? <img src={avatarPreview} alt="Preview" />
                      : <i className="fas fa-user"></i>}
                  </div>
                  <label className="avatar-upload-btn">
                    <i className="fas fa-camera"></i> Upload Profile Photo
                    <input type="file" name="avatar" accept="image/*" onChange={handleChange} hidden />
                  </label>
                  <p className="upload-hint">Optional · Max 5MB · JPG, PNG, WebP</p>
                </div>
                <div className="summary-box">
                  <h4><i className="fas fa-clipboard-check"></i> Registration Summary</h4>
                  <div className="summary-grid">
                    {[
                      { label: "Name", value: form.fullName },
                      { label: "Email", value: form.email },
                      { label: "Phone", value: form.phone },
                      { label: "CNIC", value: form.cnic },
                      { label: "Course", value: form.course },
                      { label: "Gender", value: form.gender || "—" },
                    ].map((item) => (
                      <div className="summary-row" key={item.label}>
                        <span className="summary-label">{item.label}</span>
                        <span className="summary-value">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="form-actions">
              {step > 1 && (
                <button type="button" className="btn btn-outline" onClick={() => setStep((s) => s - 1)}>
                  <i className="fas fa-arrow-left"></i> Back
                </button>
              )}
              {step < 3 ? (
                <button type="button" className="btn btn-primary" onClick={handleNext}>
                  Next <i className="fas fa-arrow-right"></i>
                </button>
              ) : (
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading
                    ? <><div className="btn-spinner"></div> Registering...</>
                    : <><i className="fas fa-check-circle"></i> Complete Registration</>}
                </button>
              )}
            </div>
          </form>

          <p className="auth-switch">
            Already registered? <Link to="/login">Sign in here</Link>
          </p>
        </div>
      </div>

      {toast && (
        <div className={`toast ${toast.type}`}>
          <i className={`fas fa-${toast.type === "success" ? "check-circle" : "times-circle"}`}></i>
          {toast.msg}
        </div>
      )}
    </div>
  );
}