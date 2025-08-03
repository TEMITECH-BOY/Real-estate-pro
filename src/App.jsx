
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


import Home from "./pages/Home.jsx"; 
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard.jsx"; // <- ✅ ADD THIS
import Success from "./pages/Success";


const App = () => (
  <Router>;
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} /> {/* <- ✅ ADD THIS */}
      <Route path="/success" element={<Success />} />
      
      {/* Optional: default fallback route */}
      <Route
        path="*"
        element={
          <h1 className="text-center mt-10 text-red-500">404 Not Found</h1>
        }
      />
      {/* More routes for details, profile, dashboard */}
    </Routes>
  </Router>
);
export default App;

