import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function SuperAdminLogin() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {

    try {

      const res = await api.post("/superadmin/login", {
        username,
        password,
      });

      localStorage.setItem("token", res.data.token);

      alert("Login Successful");

      navigate("/admin-dashboard");

    } catch (err) {
      alert(err.response?.data?.message);
    }

  };

  return (

    <div style={{ textAlign: "center", marginTop: "100px" }}>

      <h1>Super Admin Login</h1>

      <input
        type="text"
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={handleLogin}>
        Login
      </button>

    </div>

  );
}

export default SuperAdminLogin;