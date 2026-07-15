import { BrowserRouter, Routes, Route } from "react-router-dom";

import SuperAdminLogin from "./pages/SuperAdminLogin";
import Signup from "./pages/Signup";
import OrganizationLogin from "./pages/OrganizationLogin";
import SuperAdminDashboard from "./pages/SuperAdminDashboard";
import OrganizationDashboard from "./pages/OrganizationDashboard";
import EndUserDashboard from "./pages/EndUserDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SuperAdminLogin />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/org-login" element={<OrganizationLogin />} />
        <Route path="/admin-dashboard" element={<SuperAdminDashboard />} />
        <Route path="/dashboard" element={<OrganizationDashboard />} />
        <Route path="/user" element={<EndUserDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;