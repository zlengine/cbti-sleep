import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import Principles from "@/pages/Principles";
import Treatments from "@/pages/Treatments";
import Effectiveness from "@/pages/Effectiveness";
import Tools from "@/pages/Tools";
import StarryBackground from "@/components/StarryBackground";

export default function App() {
  return (
    <Router>
      <StarryBackground />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/principles" element={<Principles />} />
          <Route path="/treatments" element={<Treatments />} />
          <Route path="/effectiveness" element={<Effectiveness />} />
          <Route path="/tools" element={<Tools />} />
        </Route>
      </Routes>
    </Router>
  );
}
