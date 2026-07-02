import api from "../api/axios";
import { useState } from "react";
import { toast } from "react-toastify";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

const handleSubmit = () => {
  api
    .post("/login/", {
      email,
      password,
    })
    .then((response) => {
      localStorage.setItem("access_token", response.data.access);
      localStorage.setItem("is_employer", response.data.is_employer);
      localStorage.setItem("is_jobseeker", response.data.is_jobseeker);
      localStorage.setItem("username", response.data.username);

      alert("Login Successful!");
      window.location.href = "/";
    })
    .catch((error) => {
      console.log(error.response.data);
      alert("Invalid Email or Password");
    });
};

  return (
    <div>
      <h1>Login</h1>

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

    <button onClick={handleSubmit}>Login</button>
    </div>
  );
}

export default Login;
