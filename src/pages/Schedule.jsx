import React, { useEffect, useState } from "react";
import axios from "axios";

function Schedule() {
  const [schedules, setSchedules] = useState([]);
  const [form, setForm] = useState({
    doctorName: "",
    day: "",
    startTime: "",
    endTime: "",
  });

  useEffect(() => {
    fetchSchedules();
  }, []);

  const fetchSchedules = () => {
    axios.get("http://localhost:5000/api/schedule")
      .then((res) => setSchedules(res.data))
      .catch((err) => console.error("Error fetching schedules:", err));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/schedule", form);
      setForm({
        doctorName: "",
        day: "",
        startTime: "",
        endTime: "",
      });
      fetchSchedules();
    } catch (err) {
      console.error("Error saving schedule:", err);
    }
  };

  return (
    <div>
      <h2>Doctor Schedule</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="doctorName"
          placeholder="Doctor Name"
          value={form.doctorName}
          onChange={handleChange}
        />
        <input
          name="day"
          placeholder="Day (e.g. Monday)"
          value={form.day}
          onChange={handleChange}
        />
        <input
          name="startTime"
          placeholder="Start Time"
          value={form.startTime}
          onChange={handleChange}
        />
        <input
          name="endTime"
          placeholder="End Time"
          value={form.endTime}
          onChange={handleChange}
        />
        <button type="submit">Save Schedule</button>
      </form>

      <ul>
        {schedules.map((s) => (
          <li key={s._id}>
            {s.doctorName} - {s.day} ({s.startTime} to {s.endTime})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Schedule;

