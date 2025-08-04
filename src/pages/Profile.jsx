import React, { useEffect, useState } from "react";
import axios from "axios";

function Profile() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    specialization: "",
    phone: "",
    bio: "",
  });

  useEffect(() => {
    axios.get("http://localhost:5000/api/profile")
      .then((res) => {
        if (res.data) setForm(res.data);
      })
      .catch((err) => console.error("Fetch profile error:", err));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/profile", form);
      alert("Profile saved!");
    } catch (err) {
      console.error("Save profile error:", err);
    }
  };

  return (
    <div>
      <h2>Doctor Profile</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <input
          name="specialization"
          placeholder="Specialization"
          value={form.specialization}
          onChange={handleChange}
        />
        <input
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
        />
        <textarea
          name="bio"
          placeholder="Short Bio"
          value={form.bio}
          onChange={handleChange}
        />
        <button type="submit">Save Profile</button>
      </form>
    </div>
  );
}

export default Profile;
