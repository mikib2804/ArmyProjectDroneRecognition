import React, { useState } from "react";
import "../../src/css/Login.css";
import { AiOutlineUserAdd } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Ownership from "./Ownership";
import { useNotification } from "./AlertFile";
// interface IProps {
//     user:any;
//     setUser?: Dispatch<SetStateAction<any>>;
//   }
function Login() {
  const navigate = useNavigate();
  const notify = useNotification();
  const API_URL = process.env.NODE_JS_PATH;
  // const API_URL = "http://localhost:8000/zzz/clients/isIn";
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const refreshPage = (nav: string) => {
    navigate(nav);
  };
  const checkUser = () => {
    const myNewUser = { password, userName };
    console.log("my user: " + JSON.stringify(myNewUser));
    // setUser(myNewUser);
    setLoading(true);
    axios({
      method: "POST",
      data: myNewUser,
      withCredentials: false,
      url: `${API_URL}/isIn`,
    })
      // axios
      //   .post(`${API_URL}/isIn`, myNewUser)
      .then((response) => {
        console.log("Response:", response.data.message);
        if (response.data.message === "foundUser") {
          localStorage.removeItem("name");
          localStorage.setItem("name", JSON.stringify(myNewUser));
          localStorage.setItem("userId", JSON.stringify(response.data.userId));
          localStorage.setItem("role", JSON.stringify(response.data.userRole));
          notify("loggin was successful", {
            variant: "success",
            actionText: "done!",
          });
          refreshPage("/ioSocket");
          return true;
        } else {
          notify("user or password arent correct", {
            variant: "error",
            actionText: "done!",
          });
          // alert("user or password arent correct");
          return false;
        }
      })
      .catch((error) => {
        console.error("Error:", error.response?.data);
        return false;
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <>
      <div className="AllLog">
        <div className="login-container">
          <h2>Login</h2>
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
            <button
              className="submitBtn"
              type="button"
              onClick={() => checkUser()}
            >
              Login
            </button>
            <AiOutlineUserAdd
              className="regIcon"
              onClick={() => refreshPage("/reg")}
            />
          </form>
        </div>
      </div>
      <Ownership colorcondition="white" />
    </>
  );
}

export default Login;
