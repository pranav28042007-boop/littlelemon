import React, { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    guests: 1,
    occasion: "Birthday",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const times = ["17:00", "18:00", "19:00", "20:00", "21:00"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.date) newErrors.date = "Please select a date";
    if (!formData.time) newErrors.time = "Please select a time";
    if (formData.guests < 1 || formData.guests > 10) {
      newErrors.guests = "Guests must be between 1 and 10";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
      setErrors({});
    } else {
      setErrors(validationErrors);
      setSubmitted(false);
    }
  };

  return (
    <>
      {/* Inline CSS */}
      <style>{`
        body {
          font-family: Arial, sans-serif;
          background: #f4f4f4;
        }
        .container {
          max-width: 400px;
          margin: 40px auto;
          padding: 20px;
          background: white;
          border-radius: 10px;
          box-shadow: 0 0 10px rgba(0,0,0,0.1);
        }
        h1 {
          text-align: center;
        }
        .form {
          display: flex;
          flex-direction: column;
        }
        label {
          margin-top: 10px;
        }
        input, select, button {
          padding: 8px;
          margin-top: 5px;
        }
        button {
          margin-top: 15px;
          background: #f4ce14;
          border: none;
          cursor: pointer;
          font-weight: bold;
        }
        .error {
          color: red;
          font-size: 12px;
        }
        .success {
          color: green;
          text-align: center;
        }
      `}</style>

      <main className="container">
        <h1>Little Lemon 🍋 Table Booking</h1>

        {submitted && (
          <p className="success">Booking submitted successfully!</p>
        )}

        <form onSubmit={handleSubmit} className="form">
          <label htmlFor="date">Choose date</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
          />
          {errors.date && <span className="error">{errors.date}</span>}

          <label htmlFor="time">Choose time</label>
          <select
            id="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
          >
            <option value="">Select time</option>
            {times.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          {errors.time && <span className="error">{errors.time}</span>}

          <label htmlFor="guests">Number of guests</label>
          <input
            type="number"
            id="guests"
            name="guests"
            min="1"
            max="10"
            value={formData.guests}
            onChange={handleChange}
          />
          {errors.guests && <span className="error">{errors.guests}</span>}

          <label htmlFor="occasion">Occasion</label>
          <select
            id="occasion"
            name="occasion"
            value={formData.occasion}
            onChange={handleChange}
          >
            <option>Birthday</option>
            <option>Anniversary</option>
          </select>

          <button type="submit">Reserve Table</button>
        </form>
      </main>
    </>
  );
}

export default App;