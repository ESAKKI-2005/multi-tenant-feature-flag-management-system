import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function SuperAdminDashboard() {
  const navigate = useNavigate();

  const [organizations, setOrganizations] = useState([]);
  const [search, setSearch] = useState("");

  const [stats, setStats] = useState({
    totalOrganizations: 0,
    totalFeatures: 0,
    enabledFeatures: 0,
    disabledFeatures: 0,
  });

  useEffect(() => {
    fetchOrganizations();
    fetchStatistics();
  }, []);

  const fetchOrganizations = async () => {
    try {
      const res = await api.get("/organizations");
      setOrganizations(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchStatistics = async () => {
    try {
      const res = await api.get("/dashboard/statistics");
      setStats(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteOrganization = async (id) => {
    try {
      await api.delete(`/organizations/${id}`);

      alert("Organization Deleted Successfully");

      fetchOrganizations();
      fetchStatistics();
    } catch (err) {
      console.log(err);
      alert("Delete Failed");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-dark bg-dark px-4">
        <span className="navbar-brand">
          🚩 Feature Flag Management System
        </span>

        <div>
          <button
            className="btn btn-outline-light me-2"
            onClick={() => navigate("/org-login")}
          >
            Organization Login
          </button>

          <button
            className="btn btn-danger"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="container mt-4">

        <h2 className="text-center mb-4">
          Super Admin Dashboard
        </h2>

        {/* Statistics */}
        <div className="row text-center mb-4">

          <div className="col-md-3">
            <div className="card shadow">
              <div className="card-body">
                <h5>Total Organizations</h5>
                <h2>{stats.totalOrganizations}</h2>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow">
              <div className="card-body">
                <h5>Total Features</h5>
                <h2>{stats.totalFeatures}</h2>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow">
              <div className="card-body">
                <h5>Enabled Features</h5>
                <h2>{stats.enabledFeatures}</h2>
              </div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="card shadow">
              <div className="card-body">
                <h5>Disabled Features</h5>
                <h2>{stats.disabledFeatures}</h2>
              </div>
            </div>
          </div>

        </div>

        {/* Search */}
        <div className="mb-4">
          <input
            type="text"
            className="form-control"
            placeholder="🔍 Search Organization"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Organization List */}
        <h3 className="mb-3">Organizations</h3>

        {organizations
          .filter((org) =>
            org.name.toLowerCase().includes(search.toLowerCase())
          )
          .map((org) => (
            <div
              key={org._id}
              className="card shadow mb-3"
            >
              <div className="card-body">

                <h5>{org.name}</h5>

                <p>{org.email}</p>

                <button
                  className="btn btn-danger"
                  onClick={() => deleteOrganization(org._id)}
                >
                  Delete
                </button>

              </div>
            </div>
          ))}

      </div>
    </>
  );
}

export default SuperAdminDashboard;