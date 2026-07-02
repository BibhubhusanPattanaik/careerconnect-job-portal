import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import { toast } from "react-toastify";

function Profile() {
  const [user, setUser] = useState({});

  useEffect(() => {
    api
      .get("/profile/", )
      .then((response) => {
        setUser(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div>
      <Navbar />

      <h1>Profile</h1>

      <h3>Username: {user.username}</h3>
      <h3>Employer: {user.is_employer ? "Yes" : "No"}</h3>
      <h3>Job Seeker: {user.is_jobseeker ? "Yes" : "No"}</h3>
    </div>
  );
}

export default Profile;