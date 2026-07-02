import { Link, useNavigate } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("access_token");
  const isEmployer = localStorage.getItem("is_employer") === "true";
  const isJobSeeker = localStorage.getItem("is_jobseeker") === "true";

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg shadow">
      <div className="container">

        <Link className="navbar-brand" to="/">
           Career Connect
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/jobs">
                Jobs
              </Link>
            </li>

            {!token ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">
                    Login
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/register">
                    Register
                  </Link>
                </li>
              </>
            ) : (
              <>
                {isEmployer && (
                  <>
                    <li className="nav-item">
                      <Link className="nav-link" to="/post-job">
                        Post Job
                      </Link>
                    </li>

                    <li className="nav-item">
                      <Link className="nav-link" to="/my-jobs">
                        My Jobs
                      </Link>
                    </li>

                    <li className="nav-item">
                      <Link className="nav-link" to="/employer-dashboard">
                        Dashboard
                      </Link>
                    </li>
                  </>
                )}

               {isJobSeeker && (
  <>
    <li className="nav-item">
      <Link className="nav-link" to="/my-applications">
        My Applications
      </Link>
    </li>

    <li className="nav-item">
      <Link className="nav-link" to="/resume">
        Resume
      </Link>
    </li>
  </>
)}

<li className="nav-item">
  <Link className="nav-link" to="/profile">
    Profile
  </Link>
</li>

                <li className="nav-item">
                  <button
                    className="btn btn-danger logout-btn"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </li>
              </>
            )}

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;