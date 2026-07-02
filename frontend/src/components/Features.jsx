import { FaBriefcase, FaUsers, FaRocket } from "react-icons/fa";

function Features() {
  return (
    <section className="container my-5">

      <h2 className="text-center fw-bold mb-5">
        Why Choose CareerConnect?
      </h2>

      <div className="row">

        <div className="col-md-4">
          <div className="card shadow-sm p-4 text-center h-100">

            <FaBriefcase
              size={50}
              className="text-primary mx-auto mb-3"
            />

            <h4>Thousands of Jobs</h4>

            <p>
              Explore opportunities from top companies across India.
            </p>

          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm p-4 text-center h-100">

            <FaUsers
              size={50}
              className="text-success mx-auto mb-3"
            />

            <h4>Verified Companies</h4>

            <p>
              Apply only to trusted employers and verified recruiters.
            </p>

          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm p-4 text-center h-100">

            <FaRocket
              size={50}
              className="text-danger mx-auto mb-3"
            />

            <h4>Grow Your Career</h4>

            <p>
              Build your future with better jobs and exciting opportunities.
            </p>

          </div>
        </div>

      </div>

    </section>
  );
}

export default Features;