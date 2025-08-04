import React, { useEffect, useState } from "react";
import axios from "axios";

function Consultation() {
  const [consultations, setConsultations] = useState([]);
  const [form, setForm] = useState({
    patientName: "",
    doctorName: "",
    date: "",
    summary: "",
    prescription: "",
  });

  useEffect(() => {
    fetchConsultations();
  }, []);

  const fetchConsultations = () => {
    axios.get("http://localhost:5000/api/consultation")
      .then((res) => setConsultations(res.data))
      .catch((err) => console.error("Error fetching consultations:", err));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/consultation", form);
      setForm({
        patientName: "",
        doctorName: "",
        date: "",
        summary: "",
        prescription: "",
      });
      fetchConsultations();
    } catch (err) {
      console.error("Error saving consultation:", err);
    }
  };

  return (
    <div>
      <h2>Consultation</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="patientName"
          placeholder="Patient Name"
          value={form.patientName}
          onChange={handleChange}
        />
        <input
          name="doctorName"
          placeholder="Doctor Name"
          value={form.doctorName}
          onChange={handleChange}
        />
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
        />
        <textarea
          name="summary"
          placeholder="Consultation Summary"
          value={form.summary}
          onChange={handleChange}
        />
        <textarea
          name="prescription"
          placeholder="Prescription"
          value={form.prescription}
          onChange={handleChange}
        />
        <button type="submit">Save</button>
      </form>

      <ul>
        {consultations.map((c) => (
          <li key={c._id}>
            <strong>{c.patientName} with {c.doctorName}</strong> on {c.date}
            <br />
            Summary: {c.summary}
            <br />
            Prescription: {c.prescription}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Consultation;


