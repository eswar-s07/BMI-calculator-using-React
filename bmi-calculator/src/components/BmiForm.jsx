import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function BmiForm() {
  const [height, setHeight] = useState("");
  const [unit, setUnit] = useState("cm");
  const [weight, setWeight] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const h = parseFloat(height);
    const w = parseFloat(weight);

    if (Number.isNaN(h) || Number.isNaN(w) || h <= 0 || w <= 0) {
      setError("Please enter valid positive numbers for both height and weight.");
      return;
    }

    const heightInMeters = unit === "cm" ? h / 100 : h;
    if (heightInMeters < 0.5 || heightInMeters > 3) {
      setError(
        unit === "cm"
          ? "Please enter height in cm between 50 and 300."
          : "Please enter height in meters between 0.5 and 3.0."
      );
      return;
    }

    setError("");
    navigate("/result", {
      state: { height: h, unit, weight: w },
    });
  };

  return (
    <div className="card">
      <h2>Enter Height & Weight</h2>
      <form onSubmit={handleSubmit} className="bmi-form">
        <label>
          Height
          <div className="row">
            <input
              type="number"
              step="any"
              placeholder={unit === "cm" ? "e.g., 170" : "e.g., 1.70"}
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />
            <select value={unit} onChange={(e) => setUnit(e.target.value)}>
              <option value="cm">cm</option>
              <option value="m">m</option>
            </select>
          </div>
        </label>

        <label>
          Weight (kg)
          <input
            type="number"
            step="any"
            placeholder="e.g., 65"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
        </label>

        {error && <p className="error">{error}</p>}

        <button type="submit" className="btn">
          Calculate BMI
        </button>
      </form>
    </div>
  );
}