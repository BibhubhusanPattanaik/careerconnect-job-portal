import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

import "../styles/footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="container">

        <div className="row">

          <div className="col-md-4 mb-4">

            <h3>CareerConnect</h3>

            <p>
              Connecting talented professionals with trusted companies.
              Find your dream job and grow your career.
            </p>

          </div>

          <div className="col-md-4 mb-4">

            <h5>Quick Links</h5>

            <ul className="footer-links">

              <li>Home</li>
              <li>Jobs</li>
              <li>About</li>
              <li>Contact</li>

            </ul>

          </div>

          <div className="col-md-4 mb-4">

            <h5>Connect With Us</h5>

            <div className="social-icons">

              <FaGithub />

              <FaLinkedin />

              <FaEnvelope />

            </div>

          </div>

        </div>

        <hr />

        <p className="copyright">
          © 2026 CareerConnect. All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;