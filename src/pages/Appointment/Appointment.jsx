import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import AppointmentCard from "../../components/AppointmentCard/AppointmentCard";
import "./Appointment.css";

function Appointment() {

  const location = useLocation();
  const patient = JSON.parse(localStorage.getItem("patient"));

  const [appointments, setAppointments] = useState(() => {
    const saved = localStorage.getItem("appointments");
    return saved ? JSON.parse(saved) : [];
  });
  const [type, setType] = useState("");

  const [form, setForm] = useState({
    name: patient?.name || "",
    hospital: location.state?.hospital || "",
    date: "",
    time: "",
    patientId: ""
  });

  // 🔥 Save to localStorage
  useEffect(() => {
    localStorage.setItem("appointments", JSON.stringify(appointments));
  }, [appointments]);

  // 🔥 Generate ID
  const generateId = () => {
    return "PAT" + Math.floor(100000 + Math.random() * 900000);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {

    if (!form.hospital || !form.date) {
      alert("Please fill required fields");
      return;
    }

    let newAppointment;

    if (type === "new") {
      if (!form.name) {
        alert("Enter patient name");
        return;
      }

      const newId = generateId();

      newAppointment = {
        ...form,
        patientId: newId
      };

      alert("Your Patient ID: " + newId);

    } else if (type === "followup") {
      if (!form.patientId) {
        alert("Enter Patient ID");
        return;
      }

      newAppointment = form;
    }

    setAppointments([...appointments, newAppointment]);

    // Reset form but keep hospital
    setForm({
      name: "",
      hospital: location.state?.hospital || "",
      date: "",
      time: "",
      patientId: ""
    });
  };

  const handleDelete = (index) => {
    setAppointments(appointments.filter((_, i) => i !== index));
  };

  return (
    <div className="appointment-container">

      <h2>📅 Book Appointment</h2>

      {/* TYPE */}
      <div className="type-box">

        <div className="type-card" onClick={() => setType("new")}>
          <h3>New Appointment</h3>
        </div>

        <div className="type-card" onClick={() => setType("followup")}>
          <h3>Follow-up</h3>
        </div>

      </div>

      {/* FORM */}
      {type && (
        <div className="appointment-card-box">

          {type === "new" && (
            <input
              type="text"
              name="name"
              placeholder="👤 Patient Name"
              value={form.name}
              onChange={handleChange}
            />
          )}

          {type === "followup" && (
            <input
              type="text"
              name="patientId"
              placeholder="🔑 Patient ID"
              value={form.patientId}
              onChange={handleChange}
            />
          )}

          <input
            type="text"
            name="hospital"
            value={form.hospital}
            readOnly
          />

          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
          />

          <input
            type="time"
            name="time"
            value={form.time}
            onChange={handleChange}
          />

          <button onClick={handleSubmit}>
            Confirm Appointment
          </button>

        </div>
      )}

      {/* LIST */}
      <div className="appointment-list">
       {appointments.map((item, index) => (
  <AppointmentCard
    key={index}
    name={item.name}
    hospital={item.hospital}
    date={item.date}
    time={item.time}
    patientId={item.patientId}
    onDelete={() => handleDelete(index)}
  />
))}
      </div>

    </div>
  );
}

export default Appointment;