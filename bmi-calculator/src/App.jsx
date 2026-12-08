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