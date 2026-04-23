import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../../services/api";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    city: "",
    income: "",
    treatment: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔄 handle input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 📧 email validation
  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  // 🚀 register
  const handleRegister = async () => {
    try {
      setError("");

      if (!form.name || !form.email || !form.password) {
        setError("Please fill all required fields");
        return;
      }

      if (!validateEmail(form.email)) {
        setError("Invalid email");
        return;
      }

      if (form.password.length < 6) {
        setError("Password must be at least 6 characters");
        return;
      }

      if (form.password !== form.confirmPassword) {
        setError("Passwords do not match");
        return;
      }

      setLoading(true);

      console.log("REGISTER DATA:", form); // ✅ DEBUG

      const res = await registerUser({
        name: form.name,
        email: form.email,
        password: form.password,
        city: form.city,
        income: form.income,
        treatment: form.treatment,
      });


      // ✅ save user
      localStorage.setItem("patient", JSON.stringify(res.data));

      alert("Registration Successful ✅");

      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <div className="register-box">
        <h2>Create Account 📝</h2>

        {error && <p className="error">{error}</p>}

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          onChange={handleChange}
        />

        <input
          type="text"
          name="city"
          placeholder="City"
          onChange={handleChange}
        />

        <select name="income" onChange={handleChange}>
          <option value="">Select Income</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <select name="treatment" onChange={handleChange}>
          <option value="">Select Treatment</option>
          <option value="Chemotherapy">Chemotherapy</option>
          <option value="Radiation">Radiation</option>
          <option value="Surgery">Surgery</option>
        </select>

        <button onClick={handleRegister} disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>

        <p className="login-link">
          Already have an account?{" "}
          <span onClick={() => navigate("/")}>Login</span>
        </p>
      </div>
    </div>
  );
}

export default Register;