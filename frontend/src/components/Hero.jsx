import { useState } from "react";
import "../styles/hero.css";
import { FaSearch } from "react-icons/fa";

function Hero({ onSearch }) {
  const [search, setSearch] = useState("");

  const handleSearch = () => {
    onSearch(search);
  };

  return (
    <section className="hero">
      <div className="container">
       <h1 className="display-4 fw-bold">
         Find Your Dream Job
       </h1>

       <p className="lead mt-3">
       Search thousands of jobs from top companies and start your career today.
       </p>

        <div className="search-box">
          <div className="search-input">
            <FaSearch className="search-icon" />

            <input
              type="text"
              placeholder="Search jobs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch();
                }
              }}
            />

            <button onClick={handleSearch}>
              Search
              </button>
          </div>
        </div>

        <div className="hero-stats">
          <div>
            <h2>1000+</h2>
            <span>Jobs</span>
          </div>

          <div>
            <h2>500+</h2>
            <span>Companies</span>
          </div>

          <div>
            <h2>2500+</h2>
            <span>Candidates</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;