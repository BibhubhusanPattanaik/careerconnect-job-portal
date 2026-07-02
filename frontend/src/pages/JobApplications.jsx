import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function JobApplications() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);

  useEffect(() => {
    api
      .get(`/applications/job/${id}/`)
      .then((res) => {
        setApplications(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [id]);

  const handleAccept = (appId) => {
    api
      .put(`/applications/accept/${appId}/`)
      .then(() => {
        alert("Application Accepted");

        setApplications((prev) =>
          prev.map((app) =>
            app.id === appId ? { ...app, status: "Accepted" } : app
          )
        );
      })
      .catch((err) => console.log(err));
  };

  const handleReject = (appId) => {
    api
      .put(`/applications/reject/${appId}/`)
      .then(() => {
        alert("Application Rejected");

        setApplications((prev) =>
          prev.map((app) =>
            app.id === appId ? { ...app, status: "Rejected" } : app
          )
        );
      })
      .catch((err) => console.log(err));
  };

  return (
    <div>
      <Navbar />

      <div className="container mt-4">
        <h2 className="mb-4">Applicants</h2>

        {applications.length === 0 ? (
          <div className="alert alert-info">
            No applications received yet.
          </div>
        ) : (
          applications.map((app) => (
            <div key={app.id} className="card shadow-sm mb-3">
              <div className="card-body">

                <h5>{app.applicant_name}</h5>

                <p className="mb-1">
                  <strong>Status:</strong> {app.status}
                </p>

                <p className="text-muted">
                  Applied on{" "}
                  {new Date(app.applied_at).toLocaleDateString()}
                </p>

                <div className="d-flex gap-2 mt-3">

                  <button
                    className="btn btn-primary"
                    onClick={() =>
                   navigate(`/resume/${app.applicant_id}`)
                    }
                  >
                    View Resume
                  </button>

                  <button
                    className="btn btn-success"
                    onClick={() => handleAccept(app.id)}
                  >
                    Accept
                  </button>

                  <button
                    className="btn btn-danger"
                    onClick={() => handleReject(app.id)}
                  >
                    Reject
                  </button>

                </div>

              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default JobApplications;