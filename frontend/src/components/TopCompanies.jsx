import {
  FaGoogle,
  FaMicrosoft,
  FaAmazon,
} from "react-icons/fa";
import { SiInfosys, SiTcs } from "react-icons/si";

import "../styles/topcompanies.css";

function TopCompanies() {
  return (
    <section className="companies-section">

      <div className="container">

        <h2 className="text-center fw-bold mb-3">
          Trusted by Top Companies
        </h2>

        <p className="text-center text-muted mb-5">
          Thousands of recruiters trust CareerConnect to hire talented professionals.
        </p>

        <div className="row g-4">

          <div className="col-6 col-md-4 col-lg-2">
            <div className="company-card">
              <FaGoogle className="company-icon google" />
              <h6>Google</h6>
            </div>
          </div>

          <div className="col-6 col-md-4 col-lg-2">
            <div className="company-card">
              <FaMicrosoft className="company-icon microsoft" />
              <h6>Microsoft</h6>
            </div>
          </div>

          <div className="col-6 col-md-4 col-lg-2">
            <div className="company-card">
              <FaAmazon className="company-icon amazon" />
              <h6>Amazon</h6>
            </div>
          </div>

          <div className="col-6 col-md-4 col-lg-2">
            <div className="company-card">
              <SiInfosys className="company-icon infosys" />
              <h6>Infosys</h6>
            </div>
          </div>

          <div className="col-6 col-md-4 col-lg-2">
            <div className="company-card">
              <SiTcs className="company-icon tcs" />
              <h6>TCS</h6>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}

export default TopCompanies;