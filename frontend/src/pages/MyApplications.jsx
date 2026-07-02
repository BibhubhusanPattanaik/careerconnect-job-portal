import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";

function MyApplications() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    api
      .get("/applications/my/")
      .then((res) => {
        setApplications(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div>
      <Navbar />

      <div className="container mt-4">
        <h2>My Applications</h2>

        {applications.length === 0 ? (
          <p>No applications yet</p>
        ) : (
          applications.map((app) => (
            <div key={app.id} className="card p-3 mb-3 shadow-sm">

              <h5>{app.job_title || app.job}</h5>

              <p>
                <strong>Status:</strong>{" "}
                <span
                  className={
                    app.status === "Accepted"
                      ? "text-success"
                      : app.status === "Rejected"
                      ? "text-danger"
                      : "text-warning"
                  }
                >
                  {app.status || "Pending"}
                </span>
              </p>

              <small>
                Applied on: {new Date(app.applied_at).toLocaleDateString()}
              </small>

            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default MyApplications;