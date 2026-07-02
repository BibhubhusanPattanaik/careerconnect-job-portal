import api from "../api/axios";
import "../styles/jobcard.css";
import { Link } from "react-router-dom";

import {
  FaBuilding,
  FaMapMarkerAlt,
  FaBolt,
  FaEye
} from "react-icons/fa";

function JobCard(props) {
  const handleApply = () => {
    api
      .post(`/applications/apply/${props.id}/`)
      .then((response) => {
        alert(response.data.message);
      })
      .catch(() => {
        alert("Application Failed!");
      });
  };

  return (
    <div className="card shadow job-card">

      <div className="card-body">

        <h4>{props.title}</h4>

        <p>
          <FaBuilding className="me-2 text-primary" />
          {props.company}
        </p>

        <p>
          <FaMapMarkerAlt className="me-2 text-danger" />
          {props.location}
        </p>

        <p className="description">
          {props.description}
        </p>

        <div className="badges">

          <span className="badge bg-primary">
            Full Time
          </span>

          <span className="badge bg-success">
            ₹6-10 LPA
          </span>

          <span className="badge bg-warning text-dark">
            Remote
          </span>

        </div>

        <Link to={`/jobs/${props.id}`}>
          <button className="btn btn-outline-primary w-100 mb-2">
            <FaEye className="me-2" />
            View Details
          </button>
        </Link>

        <button
          className="btn apply-btn"
          onClick={handleApply}
        >
          <FaBolt className="me-2" />
          Apply Now
        </button>

      </div>

    </div>
  );
}

export default JobCard;