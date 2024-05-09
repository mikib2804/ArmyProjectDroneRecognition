import React, { useState } from "react";
import "../css/Register.css";
import { AiOutlineUserAdd } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Ownership from "./Ownership";
function Register() {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [cinfirmPass, setcinfirmPass] = useState("");
  const [responses, setResponses] = useState("");
  // const API_URL = "http://localhost:8000/zzz/clients/addNew";
  const API_URL = process.env.NODE_JS_PATH;
  const navigate = useNavigate();
  const refreshPage = (nav: string) => {
    navigate(nav);
  };
  const addUser = () => {
    const myNewUser = { password, userName };
    axios
      .post(`${API_URL}/addNew`, myNewUser)
      .then((response) => {
        console.log("Response:", response.data);
        setResponses(response.data);
        if (response.data === "alreadyIn") {
          return false;
        }
        localStorage.clear();
        localStorage.setItem("name", JSON.stringify(myNewUser));
        refreshPage("/ioSocket");
        return true;
      })
      .catch((error) => {
        console.error("Error:", error.response?.data);
        return false;
      });
  };
  const checkIsSamePass = (checkpass: string) => {
    if (password === checkpass) {
      return true;
    } else {
      return false;
    }
  };
  return (
    <>
      <div className="AllLog">
        <div className="login-container">
          <h2>Register</h2>
          <form className="login-form">
            <div className="form-group">
              <label htmlFor="username">Username:</label>
              <input
                className="TextInfo"
                type="text"
                id="username"
                name="username"
                required
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password:</label>
              <input
                className="TextInfo"
                type="password"
                id="password"
                name="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label htmlFor="cinfirmPass">Confirm Password:</label>
              <input
                className="TextInfo"
                type="password"
                id="cinfirmPass"
                name="cinfirmPass"
                required
                value={cinfirmPass}
                onChange={(e) => setcinfirmPass(e.target.value)}
              />
            </div>
            <button
              className="submitBtn"
              type="button"
              onClick={() =>
                checkIsSamePass(cinfirmPass)
                  ? addUser()
                  : alert("u forgot to write a password")
              }
            >
              Register
            </button>
            <AiOutlineUserAdd
              className="regIcon"
              onClick={() => refreshPage("/login")}
            />
          </form>
        </div>
      </div>
      <Ownership colorcondition="white" />
    </>
  );
}

export default Register;
