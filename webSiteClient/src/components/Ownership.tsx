import React from "react";
import "C:/misha/reactNodeJsWorks/ArmyProjectDroneRecognition/webSiteClient/src/css/MainInfoScreen.css";
function Ownership(props: { colorcondition: string }) {
  const { colorcondition } = props;
  return (
    <div className={"footer-content-" + colorcondition}>
      <p className={"textContant" + colorcondition}>
        Created By Michael Banker Project 2024.
      </p>
    </div>
  );
}

export default Ownership;
