import { useState } from "react";
import api from "../services/api";

function EndUserDashboard() {
  const [featureKey, setFeatureKey] = useState("");
  const [result, setResult] = useState("");

  const checkFeature = async () => {
    try {
      const res = await api.post("/features/check", {
        featureKey,
      });

      if (res.data.enabled) {
        setResult("✅ Feature Enabled");
      } else {
        setResult("❌ Feature Disabled");
      }
    } catch (err) {
      setResult("Feature Not Found");
    }
  };

  return (
    <div className="container mt-5">

      <div className="card shadow p-4">

        <h2 className="text-center mb-4">
          End User Dashboard
        </h2>

        <input
          className="form-control mb-3"
          placeholder="Enter Feature Key"
          value={featureKey}
          onChange={(e) => setFeatureKey(e.target.value)}
        />

        <button
          className="btn btn-primary w-100"
          onClick={checkFeature}
        >
          Check Feature
        </button>

        <h3 className="text-center mt-4">
          {result}
        </h3>

      </div>

    </div>
  );
}

export default EndUserDashboard;