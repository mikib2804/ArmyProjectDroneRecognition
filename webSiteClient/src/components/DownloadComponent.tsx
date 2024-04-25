import React from "react";
import { IoMdDownload } from "react-icons/io";
import DataOfDrone from "./DataOfInterface/DataOfDrone";

function DownloadComponent(props: {
  droneData: DataOfDrone[];
  basename: string;
}) {
  let { droneData, basename } = props;
  const handleDownload = () => {
    console.log("dataaaaa", droneData);
    const currentDateTime = getDate();
    const dataWithoutBuffer = droneData.map(({ imgBuffer, ...rest }) => rest);
    const json = JSON.stringify(dataWithoutBuffer, null, 2); // Use null and 2 for pretty printing
    const blob = new Blob([json], { type: "application/json" });
    const url = window.URL.createObjectURL(blob);
    // Create a temporary link element
    const link = document.createElement("a");
    link.href = url;
    link.download = `${basename}_${currentDateTime}.txt`; // Specify the filename
    // Simulate a click on the link to trigger the download
    document.body.appendChild(link);
    link.click();
    // Clean up
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };
  const getDate = () => {
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, "0"); // Month is zero-based, so we add 1
    const day = String(currentDate.getDate()).padStart(2, "0");
    const hours = String(currentDate.getHours()).padStart(2, "0");
    const minutes = String(currentDate.getMinutes()).padStart(2, "0");
    const seconds = String(currentDate.getSeconds()).padStart(2, "0");
    const formattedDateTime = `${year}-${month}-${day}_${hours}:${minutes}:${seconds}`;
    return formattedDateTime;
  };
  return (
    <div className="popup-Title-download-Icon">
      <IoMdDownload onClick={handleDownload} />
    </div>
  );
}

export default DownloadComponent;
