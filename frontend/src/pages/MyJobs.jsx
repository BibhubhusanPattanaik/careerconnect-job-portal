import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function MyJobs() {
  const [jobs, setJobs] = useState([]);

  const navigate = useNavigate();

  // Fetch Jobs
  const fetchJobs = () => {
    api
      .get("/jobs/my/")
      .then((response) => {
        setJobs(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Delete Job
  const handleDelete = (id) => {
    api
      .delete(`/jobs/delete/${id}/`)
      .then((response) => {
        alert(response.data.message);

        setJobs((prevJobs) =>
          prevJobs.filter((job) => job.id !== id)
        );
      })
      .catch((error) => {
        console.log(error);
        alert("Delete Failed");
      });
  };

  return (
    <div>
      <Navbar />

      <div className="container mt-4">
        <h2>My Posted Jobs</h2>

        {jobs.length === 0 ? (
          <p>No jobs posted yet</p>
        ) : (
          jobs.map((job) => (
            <div key={job.id} className="job-card p-3 mb-3 shadow-sm">

              <h3>{job.title}</h3>
              <p>{job.company}</p>
              <p>{job.location}</p>

              <div className="d-flex gap-2 mt-3">

                <button
                  className="btn btn-primary"
                  onClick={() =>
                    navigate(`/job-applications/${job.id}`)
                  }
                >
                  View Applicants
                </button>

                <button
                  className="btn btn-warning"
                  onClick={() =>
                    navigate(`/edit-job/${job.id}`)
                  }
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger"
                  onClick={() => handleDelete(job.id)}
                >
                  Delete
                </button>

              </div>

            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default MyJobs;