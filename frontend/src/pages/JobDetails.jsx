import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import Navbar from "../components/Navbar";

function JobDetails() {
  const { id } = useParams();

  const [job, setJob] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get(`/jobs/${id}/`)
      .then((res) => {
        setJob(res.data);
        setError("");
      })
      .catch((err) => {
        console.log(err);
        setError("Job not found");
      });
  }, [id]);

  if (error) {
    return (
      <div>
        <Navbar />
        <div className="container mt-5">
          <h2 className="text-danger">{error}</h2>
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div>
        <Navbar />
        <h2 className="container mt-5">Loading...</h2>
      </div>
    );
  }

  return (
    <div>
      <Navbar />

      <div className="container mt-5">
        <div className="card p-4 shadow">

          <h2>{job.title}</h2>

          <p><strong>Company:</strong> {job.company}</p>
          <p><strong>Location:</strong> {job.location}</p>
          <p><strong>Salary:</strong> {job.salary}</p>
          <p><strong>Job Type:</strong> {job.job_type}</p>
          <p><strong>Work Mode:</strong> {job.work_mode}</p>
          <p><strong>Experience:</strong> {job.experience}</p>
          <p><strong>Skills:</strong> {job.skills}</p>

          <p className="text-danger">
            <strong>Deadline:</strong> {job.deadline}
          </p>

          <hr />

          <p>{job.description}</p>

          <button className="btn btn-primary">
            Apply Now
          </button>

        </div>
      </div>
    </div>
  );
}

export default JobDetails;