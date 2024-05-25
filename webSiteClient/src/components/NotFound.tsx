import React from "react";
import { Link } from "react-router-dom";
import "../css/NotFound.css";
import { useNavigate } from "react-router-dom";
import { useNotification } from "./AlertFile";
{
  /* <div className="AllPageContainer">
<div className="not-found-container">
  <h1>404 - Not Found</h1>
  <p>Sorry, the page you are looking for does not exist.</p>
  <Link to="/login">Go To Login</Link>
</div>
</div> */
}

function NotFound() {
  const navigate = useNavigate();
  const notify = useNotification();
  const refreshPage = (nav: string) => {
    notify("rerouted to login", {
      variant: "success",
      actionText: "done!",
    });
    navigate(nav);
  };
  return (
    <>
      <head>
        <meta charSet="UTF-8" />
        <meta http-equiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Error Page</title>
        <link rel="stylesheet" href="./error_page.css" />
        <script
          src="https://kit.fontawesome.com/66aa7c98b3.js"
          crossOrigin="anonymous"
        ></script>
      </head>
      <body>
        <div className="container">
          <div className="gif">
            <img
              className="notFound-img"
              src="src\components\images\notFoundAnimatedGif.GIF"
              alt="gif_ing"
            />
          </div>
          <div className="content">
            <h1 className="main-heading"> 404 This page is gone</h1>
            <p className="notFound-p">
              The page you're looking for is not found or never existed...
            </p>

            <button
              className="notFound-button"
              onClick={() => {
                refreshPage("/login");
              }}
            >
              Back to Login <i className="far fa-hand-point-right"></i>
            </button>
          </div>
        </div>
      </body>
    </>
  );
}

export default NotFound;
