import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import JobCard from "../components/JobCard";
import api from "../api/axios";
import { useEffect, useState } from "react";
import "../styles/home.css";
import Features from "../components/Features";
import TopCompanies from "../components/TopCompanies";
import Footer from "../components/Footer";

function Home() {
  const [search, setSearch] = useState("");
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    api
      .get(`/jobs/?search=${search}`)
      .then((response) => {
        setJobs(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [search]);

  return (
    <div>
      <Navbar />

      <Hero onSearch={setSearch} />

      <div className="container my-5">
        <div className="section-title">

       <h2>Featured Jobs</h2>

       <p>
        Explore the latest opportunities from top companies.
        </p>

   </div>
   <Features></Features>
   <TopCompanies></TopCompanies>
   <Footer></Footer>  

        <div className="row">
          {jobs.map((job) => (
            <div className="col-md-6 col-lg-4 mb-4" key={job.id}>
              <JobCard
                id={job.id}
                title={job.title}
                company={job.company}
                location={job.location}
                description={job.description}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;