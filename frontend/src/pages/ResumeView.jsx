import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import Navbar from "../components/Navbar";

function ResumeView() {
  const { userId } = useParams();

  const [resume, setResume] = useState(null);

  useEffect(() => {
    api
      .get(`/resume/user/${userId}/`)
      .then((res) => {
        setResume(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [userId]);

  return (
    <div>
      <Navbar />

      <div className="container mt-5">

        <h2 className="text-center mb-4">
          Applicant Resume
        </h2>

        {!resume ? (
          <div className="alert alert-warning text-center">
            Resume not found.
          </div>
        ) : (
          <div
            className="card shadow p-5 mx-auto"
            style={{ maxWidth: "600px" }}
          >
            <div className="text-center">

              <h3 className="mb-3">{resume.username}</h3>

              <p className="text-muted mb-4">
                Resume uploaded on{" "}
                {new Date(resume.uploaded_at).toLocaleDateString()}
              </p>

              <a
                href={`http://127.0.0.1:8000${resume.resume}`}
                download
                className="btn btn-success btn-lg"
              >
                📄 Download Resume
              </a>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default ResumeView;