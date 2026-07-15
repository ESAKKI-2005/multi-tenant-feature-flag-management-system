import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {
  const [features, setFeatures] = useState([]);
  const [featureKey, setFeatureKey] = useState("");
  const [ search, setSearch ] = useState("");

  useEffect(() => {
    fetchFeatures();
  }, []);

  const fetchFeatures = async () => {
    try {
      const res = await api.get("/features");
      setFeatures(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  
  const addFeature = async () => {
    if (!featureKey.trim()) return;

    try {
      await api.post("/features", {
        featureKey,
        enabled: false,
      });

      setFeatureKey("");
      fetchFeatures();
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Failed to add feature");
    }
  };

  const toggleFeature = async (id) => {
    try {
      await api.put(`/features/${id}`);
      fetchFeatures();
    } catch (err) {
      console.log(err);
    }
  };

  const deleteFeature = async (id) => {
    try {
      await api.delete(`/features/${id}`);
      fetchFeatures();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Feature Flag Dashboard</h1>

      <input
        type="text"
        placeholder="Enter Feature Name"
        value={featureKey}
        color="white"
        onChange={(e) => setFeatureKey(e.target.value)}
      />

     <button onClick={addFeature}style={{backgroundColor:"green",color:"white"}}>Add Feature</button>

      <input
      type="text"
      placeholder="Search Features"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{ marginLeft: "10px" }}
      />

     

      <button
            onClick={() => {localStorage.removeItem("token"); window.location.href = "/";}}
            style={{ padding: "10px 15px", border: "none",borderRadius: "5px",cursor: "pointer",
               marginLeft: "10px", backgroundColor: "black", color: "white" }}
          >
            Logout
          </button>

          

      <hr />

      

      {features.filter((feature) => 
        feature.featureKey.toLowerCase().includes(search.toLowerCase())
      ).map((feature) => (
        <div
          key={feature._id}
          style={{
            border: "1px solid gray",
            fontWeight: "bold",
            margin: "10px",
            padding: "10px",
          }}
        >
          <h3>{feature.featureKey}</h3>

          <p>
            {feature.enabled ? "✅ Enabled" : "❌ Disabled"}
          </p>

          <button onClick={() => toggleFeature(feature._id)}
          style={{ 
            marginLeft: "10px", backgroundColor: feature.enabled ? "red" : "green",
            color: "white",
            border: "none",
            padding: "5px 10px",
            borderRadius: "5px",
            cursor: "pointer",
            marginRight: "10px"
          }}>
            {feature.enabled ? "Disable" : "Enable"}
          </button>
          <button onClick={() => deleteFeature(feature._id)} 
            style={{ marginLeft: "10px", backgroundColor: "red", color: "white",
            border: "none",
            padding: "5px 10px",
            borderRadius: "5px",
            cursor: "pointer"
             }}>
            Delete
          </button>
          
        </div>
      ))}
    </div>
  );
}

export default Dashboard;