import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../lib/api";

function Adminlogin() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  async function loginAction(event) {
    event.preventDefault();

    try {
      const response = await api.get("/admin/credentials");
      const adminCredentials = response.data;

      if (adminCredentials?.username === name && adminCredentials?.password === password) {
        localStorage.setItem("admin_session", "true");
        navigate("/admindashboard/orders");
        return;
      }

      setErrorMessage("Wrong username or password.");
    } catch (error) {
      console.log(error);
      setErrorMessage("Unable to sign in right now.");
    }
  }

  return (
    <div className="form-container">
      <main className="form-signin">
        <form onSubmit={loginAction}>
          <h1 className="h3 mb-3 fw-normal text-warning ms-5 ps-3">Please sign in</h1>

          <div className="form-floating">
            <input
              type="text"
              className="form-control"
              value={name}
              onChange={(event) => setName(event.target.value)}
              name="name"
              id="floatingInput"
              placeholder="Email address"
            />
            <label htmlFor="floatingInput">Username</label>
          </div>
          <div className="form-floating">
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              name="password"
              id="floatingPassword"
              placeholder="Password"
            />
            <label htmlFor="floatingPassword">Password</label>
          </div>
          {errorMessage ? <p className="text-danger mt-3">{errorMessage}</p> : null}

          <button className="w-100 btn btn-lg btn-warning text-white" type="submit">
            Sign in
          </button>
        </form>
      </main>
    </div>
  );
}

export default Adminlogin;

