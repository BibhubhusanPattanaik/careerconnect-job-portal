import { useState, useEffect } from "react";
import api from "../api/axios";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { toast } from "react-toastify";

function EditJob() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");

  useEffect(() => {
    api
      .get("/jobs/my/", )
      .then((response) => {
        const job = response.data.find((j) => j.id === Number(id));

        if (job) {
          setTitle(job.title);
          setDescription(job.description);
          setCompany(job.company);
          setLocation(job.location);
        }
      });
  }, [id]);

  const handleUpdate = () => {
    api
      .put(
        `/jobs/update/${id}/`,
        {
          title,
          description,
          company,
          location,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
        }
      )
      .then(() => {
        alert("Job Updated Successfully");
        navigate("/my-jobs");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div>
      <Navbar />

      <h1>Edit Job</h1>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br /><br />

      <input
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />

      <br /><br />

      <input
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />

      <br /><br />

      <button onClick={handleUpdate}>
        Update Job
      </button>
    </div>
  );
}

export default EditJob;