import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="card">
      <h1>BMI Calculator</h1>
      <p>
        Check your Body Mass Index using your height (in cm or m) and weight
        (in kg) to see your standard weight category.
      </p>
      <Link to="/bmi" className="btn">
        Start Calculation
      </Link>
    </div>
  );
}