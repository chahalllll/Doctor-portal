import React, { useEffect, useState } from "react";
import axios from "axios";

function Affiliate() {
  const doctorId = "doc123"; // replace with dynamic ID if using auth
  const [affiliate, setAffiliate] = useState(null);
  const [form, setForm] = useState({
    referralCode: "",
    name: "",
    email: "",
  });

  useEffect(() => {
    axios.get(`http://localhost:5000/api/affiliate/${doctorId}`)
      .then(res => {
        setAffiliate(res.data);
        if (res.data?.referralCode) {
          setForm(prev => ({ ...prev, referralCode: res.data.referralCode }));
        }
      })
      .catch(err => console.error("Affiliate fetch failed:", err));
  }, []);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post(`http://localhost:5000/api/affiliate/${doctorId}`, form);
      setAffiliate(res.data);
      setForm({ ...form, name: "", email: "" });
    } catch (err) {
      console.error("Referral submit failed:", err);
    }
  };

  return (
    <div>
      <h2>Affiliate Program</h2>
      <p><strong>Your Referral Code:</strong> {affiliate?.referralCode || "N/A"}</p>

      <h4>Add Referred User</h4>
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
        <button type="submit">Add Referral</button>
      </form>

      <h4>Referred Users</h4>
      <ul>
        {affiliate?.referredUsers?.map((u, i) => (
          <li key={i}>
            {u.name} ({u.email}) — Joined {new Date(u.joinedAt).toLocaleDateString()}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Affiliate;
