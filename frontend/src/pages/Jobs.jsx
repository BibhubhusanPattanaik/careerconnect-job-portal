import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import JobCard from "../components/JobCard";

function Jobs() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    api
      .get("/jobs/")
      .then((response) => {
        setJobs(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div>
      <Navbar />

      <h1>All Jobs</h1>

      {jobs.map((job) => (
        <JobCard
          key={job.id}
          id={job.id}
          title={job.title}
          company={job.company}
          location={job.location}
        />
      ))}
    </div>
  );
}

export default Jobs;