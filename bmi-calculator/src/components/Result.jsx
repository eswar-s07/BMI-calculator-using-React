import { useLocation, useNavigate, Link } from "react-router-dom";

function getBmiCategory(bmi) {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal";
  if (bmi < 30) return "Overweight";
  return "Obese";
}

export default function Result() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state;

  if (!state || !state.height || !state.weight) {
    return (
      <div className="card">
        <h2>No BMI Data Found</h2>
        <p>Enter your height and weight first to calculate your BMI.</p>
        <Link to="/bmi" className="btn">
          Go to BMI Calculator
        </Link>
      </div>
    );
  }

  const heightInMeters = state.unit === "cm" ? state.height / 100 : state.height;
  const bmi = state.weight / (heightInMeters * heightInMeters);
  const category = getBmiCategory(bmi);

  return (
    <div className="card">
      <h2>Your BMI Result</h2>
      <p className="bmi-value">{bmi.toFixed(2)}</p>
      <p className="bmi-category">
        Category: <strong>{category}</strong>
      </p>
      <p className="meta">
        Height: {state.height} {state.unit} | Weight: {state.weight} kg
      </p>

      <button type="button" className="btn" onClick={() => navigate("/bmi")}>
        Calculate Again
      </button>
    </div>
  );
}