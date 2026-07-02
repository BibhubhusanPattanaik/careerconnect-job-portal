import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function ResumeUpload() {
  const [resume, setResume] = useState(null);
  const [resumeData, setResumeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Load Resume
  const loadResume = () => {
    api
      .get("/resume/")
      .then((response) => {
        if (response.data.resume) {
          setResumeData(response.data);
        }
      })
      .catch(() => {
        setResumeData(null);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    loadResume();
  }, []);


  useEffect(() => {
  if (localStorage.getItem("is_jobseeker") !== "true") {
    navigate("/");
  }
}, [navigate]);

  // Upload / Replace Resume
  const handleUpload = async (e) => {
    e.preventDefault();

    if (!resume) {
     toast.warning("Please select a resume.");
      return;
    }

    const formData = new FormData();
    formData.append("resume", resume);



    try {
      const response = await api.post("/resume/upload/", formData);

       toast.success(response.data.message);

      setResume(null);

      loadResume();
    } catch (error) {
      console.log(error);
      alert("Upload Failed");
    }
  };

  if (loading) {
    return (
      <div>
        <Navbar />
        <h2 className="text-center mt-5">Loading...</h2>
      </div>
    );
  }

  return (
    <div>
      <Navbar />

      <div className="container mt-5">

        <h2 className="mb-4">My Resume</h2>

        {resumeData ? (
          <div className="card p-4">

            <h4>Resume Uploaded ✅</h4>

            <p className="mt-3">
              📄 {resumeData.resume.split("/").pop()}
            </p>

            <a
              href={`http://127.0.0.1:8000${resumeData.resume}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-success mt-2"
            >
              View Resume
            </a>

            <hr />

            <h5>Replace Resume</h5>

            <form onSubmit={handleUpload}>

              <input
                type="file"
                accept=".pdf,.doc,.docx"
                className="form-control my-3"
                onChange={(e) => setResume(e.target.files[0])}
              />

              <button className="btn btn-warning">
                Replace Resume
              </button>

            </form>

          </div>
        ) : (
          <div className="card p-4">

            <h4>No Resume Uploaded</h4>

            <form onSubmit={handleUpload}>

              <input
                type="file"
                accept=".pdf,.doc,.docx"
                className="form-control my-3"
                onChange={(e) => setResume(e.target.files[0])}
              />

              <button className="btn btn-primary">
                Upload Resume
              </button>

            </form>

          </div>
        )}

      </div>
    </div>
  );
}

export default ResumeUpload;