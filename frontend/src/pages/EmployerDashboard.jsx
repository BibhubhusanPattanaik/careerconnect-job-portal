import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import {
  FaBriefcase,
  FaUsers,
  FaClock,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

function EmployerDashboard() {
  const [dashboard, setDashboard] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get("/applications/dashboard/")
      .then((response) => {
        setDashboard(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div>
      <Navbar />

      <div className="container mt-5">
        <h1 className="text-center mb-5">Employer Dashboard</h1>

        <div className="row g-4">

          <div className="col-md-4">
            <div className="card shadow border-0 text-center p-4 dashboard-card">
              <FaBriefcase size={45} className="text-primary mb-3" />
              <h5>Total Jobs</h5>
              <h2>{dashboard.total_jobs || 0}</h2>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow border-0 text-center p-4 dashboard-card">
              <FaUsers size={45} className="text-success mb-3" />
              <h5>Total Applications</h5>
              <h2>{dashboard.total_applications || 0}</h2>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow border-0 text-center p-4 dashboard-card">
              <FaClock size={45} className="text-warning mb-3" />
              <h5>Pending</h5>
              <h2>{dashboard.pending || 0}</h2>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card shadow border-0 text-center p-4 dashboard-card">
              <FaCheckCircle size={45} className="text-success mb-3" />
              <h5>Accepted</h5>
              <h2>{dashboard.accepted || 0}</h2>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card shadow border-0 text-center p-4 dashboard-card">
              <FaTimesCircle size={45} className="text-danger mb-3" />
              <h5>Rejected</h5>
              <h2>{dashboard.rejected || 0}</h2>
            </div>
          </div>

        </div>

        <hr className="my-5" />

        <h3 className="mb-4">Recent Jobs</h3>

        {dashboard.recent_jobs?.length > 0 ? (
          dashboard.recent_jobs.map((job) => (
            <div key={job.id} className="card shadow-sm mb-3">
              <div className="card-body">
                <h5>{job.title}</h5>

                <p className="mb-1">
                  <strong>Company:</strong> {job.company}
                </p>

                <p className="mb-0">
                  <strong>Location:</strong> {job.location}
                </p>

                <div className="d-flex gap-2 mt-3">


                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => navigate(`/job-applications/${job.id}`)}
                  >
                    View Applicants
                  </button>

                </div>

              </div>
            </div>
          ))
        ) : (
          <p>No jobs posted yet.</p>
        )}
      </div>
    </div>
  );
}

export default EmployerDashboard;