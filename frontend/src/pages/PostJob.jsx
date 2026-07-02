import { useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import "../styles/postjob.css";

function PostJob() {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [salary, setSalary] = useState("");
  const [jobType, setJobType] = useState("Full Time");
  const [workMode, setWorkMode] = useState("On-site");
  const [experience, setExperience] = useState("");
  const [skills, setSkills] = useState("");
  const [deadline, setDeadline] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    api
      .post(
        "/jobs/create/",
        {
          title,
          description,
          company,
          location,
          salary,
          job_type: jobType,
          work_mode: workMode,
          experience,
          skills,
          deadline,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
        }
      )
      .then((response) => {
        console.log("Success:", response.data);
        alert("Job Posted Successfully!");

        // Clear Form
        setTitle("");
        setCompany("");
        setLocation("");
        setDescription("");
        setSalary("");
        setJobType("Full Time");
        setWorkMode("On-site");
        setExperience("");
        setSkills("");
        setDeadline("");
      })
      .catch((error) => {
        console.log("Error:", error.response?.data);
        alert("Failed to Post Job");
      });
  };

  return (
    <>
      <Navbar />

      <div className="post-job-page">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">

              <form className="post-job-card" onSubmit={handleSubmit}>

                <h2>Post a New Job</h2>

                <p>
                  Fill in the details below to publish a new job opening.
                </p>

                <div className="mb-3">
                  <label className="form-label">Job Title</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter Job Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Company</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Company Name"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Location</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Job Location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Salary</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. ₹6-10 LPA"
                    value={salary}
                    onChange={(e) => setSalary(e.target.value)}
                  />
                </div>

                <div className="row">

                  <div className="col-md-6 mb-3">
                    <label className="form-label">Job Type</label>

                    <select
                      className="form-select"
                      value={jobType}
                      onChange={(e) => setJobType(e.target.value)}
                    >
                      <option>Full Time</option>
                      <option>Part Time</option>
                      <option>Internship</option>
                      <option>Contract</option>
                    </select>
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">Work Mode</label>

                    <select
                      className="form-select"
                      value={workMode}
                      onChange={(e) => setWorkMode(e.target.value)}
                    >
                      <option>On-site</option>
                      <option>Remote</option>
                      <option>Hybrid</option>
                    </select>
                  </div>

                </div>

                <div className="mb-3">
                  <label className="form-label">Experience</label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Fresher / 2 Years"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Skills</label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="React, Django, SQL"
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Application Deadline</label>

                  <input
                    type="date"
                    className="form-control"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label">Description</label>

                  <textarea
                    className="form-control"
                    rows="5"
                    placeholder="Enter complete job description..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-post"
                >
                  Post Job
                </button>

              </form>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default PostJob;