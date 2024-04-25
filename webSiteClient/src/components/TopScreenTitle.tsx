import React from "react";
import LoginRout from "./NavigationRout";

function TopScreenTitle(props: { displayText: string }) {
  const { displayText } = props;
  return (
    <div className="top-Map-Screen-titel">
      <div className="map-image-container">
        <img
          className="Bamza_108_icon"
          src="src/components/images/Bamza_108.png"
          alt="Bamza_108_icon"
        />
        <img
          className="IAF_icon"
          src="src/components/images/IAF.png"
          alt="IAF_icon"
        />
      </div>
      <div className="map-text-container">
        <h1 className="map-text-title">{displayText}</h1>
      </div>
      <LoginRout />
    </div>
  );
}

export default TopScreenTitle;
