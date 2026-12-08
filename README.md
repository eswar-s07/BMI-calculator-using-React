# Ex06 BMI Calculator
## Date:08/12/2026

## AIM
To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that allows users to input their height and weight, and calculates their BMI to categorize their health status (e.g., Underweight, Normal, Overweight, Obese).

## DESIGN STEPS

### STEP 1: Initialize React Project

<li>Create a new React app using create-react-app.</li>
<li>Install React Router using:</li>
npm install react-router-dom

### STEP 2: Set Up Routing

Create routing structure with react-router-dom:

<li>Home route (/) – Intro or Navigation</li>

<li>BMI Calculator route (/bmi)</li>

<li>Result route (/result)</li>

### STEP 3: Design the BMI Form Page

<li>Create a form to accept Height (in cm or m) and Weight (in kg).</li>

<li>On form submit, navigate to the result page with entered values via URL query params or context/state.</li>

## STEP 4: Handle Input Validation

<li>Check if height and weight are valid numbers.</li>

<li>Optionally, show error messages for invalid inputs.</li>

### STEP 5: Perform BMI Calculation

<li>In the result component:

<li>Extract height and weight from the route (URL or passed state).</li>

<li>Apply the BMI formula:</li>

![image](https://github.com/user-attachments/assets/ec785506-c96b-489e-8783-fb1a5d36101a)
​
 
<li>Convert height from cm to m if needed.</li></li>

### STEP 6: Display Result

<li>Show calculated BMI.</li>

<li>Show category based on BMI range:

<li>Underweight, Normal, Overweight, Obese, etc.</li></li>

### STEP 7: Navigation Options

<li>Provide a button to go back to the BMI form to calculate again.</li>

### STEP 8: Enhancements

<li>Add styling using CSS or Tailwind.</li>

## PROGRAM
**App.jsx**
```
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import BmiForm from "./components/BmiForm";
import Result from "./components/Result";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/bmi">BMI Calculator</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bmi" element={<BmiForm />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </BrowserRouter>
  );
}
```
**Home.jsx**
```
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
```
**BmiForm.jsx**
```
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
```
**Result.jsx**
```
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
```

## OUTPUT
![alt text](image-3.png)
![alt text](image-1.png)
![alt text](image-2.png)

## RESULT
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation in real-time using React state and event handling, and displays the BMI value along with the corresponding health category.