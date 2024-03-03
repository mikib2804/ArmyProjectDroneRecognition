import React, { useState } from "react";
import "../Login.css";
import { AiOutlineUserAdd } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Dispatch, SetStateAction } from "react";
import Ownership from "./Ownership";
// interface IProps {
//     user:any;
//     setUser?: Dispatch<SetStateAction<any>>;
//   }
function Login() {
  const navigate = useNavigate();
  const API_URL = "http://localhost:8000/zzz/clients/isIn";
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [ipInputStr, setipInputStr] = useState("");
  const refreshPage = (nav: string) => {
    navigate(nav);
  };
  const connecttoArduino = async () => {
    if (ipInputStr) {
      try {
        const argument = { command: "connect", params: "" };
        console.log(ipInputStr);
        const response = await axios.post(
          `http://localhost:5173/api/setMethods`,
          argument
        );
        console.log(await response.data);
        if ((await response.data) === "success") {
          refreshPage("/arduinoController");
        }
      } catch (error) {
        console.error("Error connecting to the server:", error);
        alert("Error connecting to the server !!!");
      }
    } else {
      alert("incorrect input!!!");
    }
  };
  return (
    <>
      <div className="AllLog">
        <div className="login-container">
          <h2>ESP32 Connection</h2>
          <form className="login-form">
            <div className="form-group">
              <label htmlFor="username">Arduino Ip Address:</label>
              <input
                className="TextInfo"
                type="text"
                id="username"
                name="username"
                required
                value={ipInputStr}
                onChange={(e) => setipInputStr(e.target.value)}
              />
            </div>
            <button
              className="submitBtn"
              type="button"
              onClick={() => {
                connecttoArduino();
              }}
            >
              Connect
            </button>
          </form>
        </div>
      </div>
      <Ownership />
    </>
  );
}

export default Login;
