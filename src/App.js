import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import './App.css';
import SignIn from "./SignIn";
import SignUp from "./SignUp";

import Home from "./dashboard/Home";
import Users from "./dashboard/Users";
import Hostuser from "./dashboard/Hostuser";


const PrivateRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem("isAuthenticated");
  return isAuthenticated ? children : <Navigate to="/" />;
};

const PublicRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem("isAuthenticated");
  return isAuthenticated ? <Navigate to="/dashboard" /> : children;
};

function App() {
  return (
     <Router>
      <Routes>
        <Route path="/" element={<PublicRoute><SignIn /></PublicRoute>} />
        <Route path="/signup" element={<PublicRoute><SignUp /></PublicRoute>} />
        <Route path="/dashboard" element={<PrivateRoute><Home /></PrivateRoute>} />
        <Route path="/users" element={<PrivateRoute><Users /></PrivateRoute>} />
        <Route path="/hostuser" element={<PrivateRoute><Hostuser /></PrivateRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
